import { useEffect, useMemo, useState, type ReactNode } from 'react'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import { getTest, tests } from './data/tests'
import type { Answers, StoredResult, TestResult } from './data/types'
import { resultFromScores, scoreTest } from './lib/scoring'
import {
  clearProgress,
  clearResult,
  loadHistory,
  loadProgress,
  loadResult,
  saveProgress,
  saveResult,
} from './lib/storage'

type Route =
  | { name: 'home' }
  | { name: 'quiz'; testId: string }
  | { name: 'result'; testId: string }

interface QuizState {
  testId: string
  answers: Answers
  index: number
  startedAt: number
}

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '')
  const [name, id] = raw.split('/')
  if (name === 'test' && id) return { name: 'quiz', testId: id }
  if (name === 'result' && id) return { name: 'result', testId: id }
  return { name: 'home' }
}

const navigate = (path: string) => {
  window.location.hash = path
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseHash)
  const [quiz, setQuiz] = useState<QuizState | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const onHash = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (route.name !== 'quiz') return
    const test = getTest(route.testId)
    if (!test) {
      navigate('/')
      return
    }
    if (quiz?.testId === route.testId) return
    const saved = loadProgress(route.testId)
    if (saved && typeof saved.index === 'number' && saved.answers) {
      setQuiz({
        testId: route.testId,
        answers: saved.answers,
        index: Math.min(Math.max(saved.index, 0), test.questions.length - 1),
        startedAt: saved.startedAt || Date.now(),
      })
    } else {
      setQuiz({ testId: route.testId, answers: {}, index: 0, startedAt: Date.now() })
    }
  }, [route, quiz])

  const results = useMemo(() => {
    const map: Record<string, StoredResult> = {}
    for (const test of tests) {
      const stored = loadResult(test.id)
      if (stored) map[test.id] = stored
    }
    return map
  }, [tick, route])

  const progressIds = useMemo(
    () => tests.filter((test) => Boolean(loadProgress(test.id))).map((test) => test.id),
    [tick, route],
  )

  const history = useMemo(() => loadHistory(), [tick, route])

  const startTest = (testId: string) => {
    const test = getTest(testId)
    if (!test) return
    const saved = loadProgress(testId)
    if (saved) {
      setQuiz({
        testId,
        answers: saved.answers ?? {},
        index: Math.min(Math.max(saved.index, 0), test.questions.length - 1),
        startedAt: saved.startedAt || Date.now(),
      })
    } else {
      setQuiz({ testId, answers: {}, index: 0, startedAt: Date.now() })
    }
    navigate(`/test/${testId}`)
  }

  const handleSelect = (optionIndex: number) => {
    if (route.name !== 'quiz' || !quiz) return
    const test = getTest(quiz.testId)
    if (!test) return
    const question = test.questions[quiz.index]
    if (!question) return
    const nextAnswers: Answers = { ...quiz.answers, [question.id]: optionIndex }

    if (quiz.index + 1 < test.questions.length) {
      const nextIndex = quiz.index + 1
      setQuiz({ ...quiz, answers: nextAnswers, index: nextIndex })
      saveProgress(test.id, {
        answers: nextAnswers,
        index: nextIndex,
        startedAt: quiz.startedAt,
        updatedAt: Date.now(),
      })
      setTick((value) => value + 1)
      return
    }

    const computed = scoreTest(test, nextAnswers)
    const scores: Record<string, number> = {}
    computed.dims.forEach((item) => {
      scores[item.dim.id] = item.score
    })
    saveResult(
      { testId: test.id, typeId: computed.type.id, scores, answeredAt: Date.now() },
      test.title,
      computed.type.name,
    )
    clearProgress(test.id)
    setQuiz(null)
    setTick((value) => value + 1)
    navigate(`/result/${test.id}`)
  }

  const handleBack = () => {
    if (!quiz) return
    const test = getTest(quiz.testId)
    if (!test) return
    if (quiz.index === 0) return
    const nextIndex = quiz.index - 1
    setQuiz({ ...quiz, index: nextIndex })
    saveProgress(test.id, {
      answers: quiz.answers,
      index: nextIndex,
      startedAt: quiz.startedAt,
      updatedAt: Date.now(),
    })
    setTick((value) => value + 1)
  }

  const handleQuit = () => {
    if (quiz) {
      if (Object.keys(quiz.answers).length > 0) {
        saveProgress(quiz.testId, {
          answers: quiz.answers,
          index: quiz.index,
          startedAt: quiz.startedAt,
          updatedAt: Date.now(),
        })
      } else {
        clearProgress(quiz.testId)
      }
      setTick((value) => value + 1)
    }
    setQuiz(null)
    navigate('/')
  }

  const restart = (testId: string) => {
    clearProgress(testId)
    clearResult(testId)
    setQuiz({ testId, answers: {}, index: 0, startedAt: Date.now() })
    setTick((value) => value + 1)
    navigate(`/test/${testId}`)
  }

  const openResult = (testId: string) => {
    if (!loadResult(testId)) return
    navigate(`/result/${testId}`)
  }

  let content: ReactNode = null

  if (route.name === 'home') {
    content = (
      <Home
        history={history}
        results={results}
        progressIds={progressIds}
        onStart={startTest}
        onOpenResult={openResult}
      />
    )
  } else if (route.name === 'quiz') {
    const test = getTest(route.testId)
    if (test && quiz?.testId === test.id) {
      content = (
        <Quiz
          test={test}
          answers={quiz.answers}
          index={quiz.index}
          onSelect={handleSelect}
          onBack={handleBack}
          onQuit={handleQuit}
        />
      )
    }
  } else {
    const test = getTest(route.testId)
    const stored = test ? loadResult(test.id) : null
    let computed: TestResult | null = null
    if (test && stored) computed = resultFromScores(test, stored.scores)
    if (test && stored && computed) {
      content = (
        <Result
          result={computed}
          stored={stored}
          onRestart={() => restart(test.id)}
          onHome={() => navigate('/')}
        />
      )
    }
  }

  if (!content) {
    content = (
      <main className="container container-narrow result-wrap">
        <div className="disclaimer">
          <p>没有找到这项测试的结果。</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            返回测试大厅
          </button>
        </div>
      </main>
    )
  }

  return (
    <div className="app-shell">
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />
      {content}
    </div>
  )
}
