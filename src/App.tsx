import { useEffect, useState } from 'react'
import HomePage from './components/HomePage'
import QuizPage from './components/QuizPage'
import ResultPage from './components/ResultPage'
import { questions } from './data/questions'
import type { Answers, TestResult } from './data/types'
import { buildResult } from './lib/scoring'
import {
  clearProgress,
  loadHistory,
  loadLastAnswers,
  loadProgress,
  pushHistory,
  saveLastAnswers,
  saveProgress,
  type HistoryEntry,
} from './lib/storage'

type View = 'home' | 'quiz' | 'result'

const TOTAL = questions.length

const parseView = (): View => {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash.startsWith('quiz')) return 'quiz'
  if (hash.startsWith('result')) return 'result'
  return 'home'
}

const navigate = (view: View) => {
  if (window.location.hash !== `#/${view}`) window.location.hash = `#/${view}`
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function App() {
  const saved = loadProgress()
  const [view, setView] = useState<View>(parseView)
  const [answers, setAnswers] = useState<Answers>(saved?.answers ?? {})
  const [index, setIndex] = useState<number>(Math.min(saved?.index ?? 0, TOTAL - 1))
  const [startedAt, setStartedAt] = useState<number>(saved?.startedAt ?? Date.now())
  const [result, setResult] = useState<TestResult | null>(null)
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory)

  useEffect(() => {
    const onHash = () => setView(parseView())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (view !== 'result' || result) return
    const last = loadLastAnswers()
    if (last) {
      setResult(buildResult(last))
    } else {
      navigate('home')
    }
  }, [view, result])

  const startNew = () => {
    clearProgress()
    setAnswers({})
    setIndex(0)
    setStartedAt(Date.now())
    setResult(null)
    navigate('quiz')
  }

  const continueSaved = () => {
    const progress = loadProgress()
    if (!progress) {
      startNew()
      return
    }
    setAnswers(progress.answers)
    setIndex(Math.min(progress.index, TOTAL - 1))
    setStartedAt(progress.startedAt)
    navigate('quiz')
  }

  const finish = (finalAnswers: Answers) => {
    const computed = buildResult(finalAnswers)
    setResult(computed)
    saveLastAnswers(finalAnswers)
    clearProgress()
    setAnswers({})
    setIndex(0)
    const entry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: computed.createdAt,
      compositeName: computed.composite.name,
      answers: finalAnswers,
    }
    pushHistory(entry)
    setHistory(loadHistory())
    navigate('result')
  }

  const handleSelect = (optionIndex: number) => {
    const question = questions[index]
    if (!question) return
    const next: Answers = { ...answers, [question.id]: optionIndex }
    setAnswers(next)
    if (index + 1 < TOTAL) {
      setIndex(index + 1)
      saveProgress(next, index + 1, startedAt)
    } else {
      finish(next)
    }
  }

  const handleBack = () => {
    if (index === 0) return
    const next = index - 1
    setIndex(next)
    if (Object.keys(answers).length > 0) saveProgress(answers, next, startedAt)
  }

  const handleQuit = () => {
    if (Object.keys(answers).length > 0) saveProgress(answers, index, startedAt)
    navigate('home')
  }

  const openHistory = (entry: HistoryEntry) => {
    setResult(buildResult(entry.answers))
    navigate('result')
  }

  return (
    <div className="app-shell">
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      {view === 'home' && (
        <HomePage
          total={TOTAL}
          answeredCount={Object.keys(answers).length}
          onStart={startNew}
          onContinue={continueSaved}
          history={history}
          onOpenHistory={openHistory}
        />
      )}

      {view === 'quiz' && questions[index] && (
        <QuizPage
          question={questions[index]}
          index={index}
          total={TOTAL}
          selected={answers[questions[index].id]}
          answeredCount={Object.keys(answers).length}
          onSelect={handleSelect}
          onBack={handleBack}
          onQuit={handleQuit}
        />
      )}

      {view === 'result' && result && (
        <ResultPage
          result={result}
          onRestart={startNew}
          onHome={() => navigate('home')}
          history={history}
          onOpenHistory={openHistory}
        />
      )}
    </div>
  )
}
