import { useEffect, useState } from 'react'
import type { Answers, TestConfig } from '../data/types'

interface Props {
  test: TestConfig
  answers: Answers
  index: number
  onSelect: (optionIndex: number) => void
  onBack: () => void
  onQuit: () => void
}

const KEYS = ['1', '2', '3', '4']

export default function Quiz({ test, answers, index, onSelect, onBack, onQuit }: Props) {
  const question = test.questions[index]
  const [pending, setPending] = useState<number | null>(null)
  const total = test.questions.length
  const progress = Math.round(((index + 1) / total) * 100)

  useEffect(() => {
    setPending(answers[question.id] ?? null)
  }, [answers, question.id])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const key = event.key
      const at = KEYS.indexOf(key)
      if (at >= 0 && question.options[at]) {
        setPending(at)
        window.setTimeout(() => onSelect(at), 180)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [question, onSelect])

  const pick = (optionIndex: number) => {
    setPending(optionIndex)
    window.setTimeout(() => onSelect(optionIndex), 200)
  }

  return (
    <main className="container container-narrow quiz-wrap">
      <div className="quiz-top">
        <button className="btn-text" onClick={onQuit} aria-label="退出并返回探索入口">
          ← 探索
        </button>
        <span className="quiz-counter">
          {index + 1} / {total}
        </span>
      </div>

      <div className="quiz-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="quiz-tags">
        <span className="q-tag">{test.title}</span>
        <span className="chip chip-soft">单项计分</span>
        {test.playful && <span className="chip chip-warn">娱乐化表达</span>}
      </div>

      <article className="question-card" key={question.id}>
        <div className="question-meta">
          <span className="q-index">第 {index + 1} 题</span>
          <span className="section-hint">按 1–4 也可以作答</span>
        </div>
        <h1 className="q-text">{question.text}</h1>
        <div className="options">
          {question.options.map((option, optionIndex) => (
            <button
              key={option.id}
              className={`option${pending === optionIndex ? ' selected' : ''}`}
              onClick={() => pick(optionIndex)}
            >
              <span className="option-key">{optionIndex + 1}</span>
              <span className="option-label">{option.text}</span>
            </button>
          ))}
        </div>
      </article>

      <div className="quiz-foot">
        <button className="btn-text" onClick={onBack} disabled={index === 0}>
          ← 上一题
        </button>
        <span className="quiz-hint">选择后自动进入下一题，进度已自动保存</span>
        <button className="btn-text" onClick={onQuit}>
          保存并退出
        </button>
      </div>

      <div className="disclaimer quiz-disclaimer">
        本测试仅供娱乐和自我探索，不构成心理诊断、医学建议或人格定论。
      </div>
    </main>
  )
}
