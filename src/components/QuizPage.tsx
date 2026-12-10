import { useEffect } from 'react'
import type { Question } from '../data/types'

interface Props {
  question: Question
  index: number
  total: number
  selected?: number
  onSelect: (optionIndex: number) => void
  onBack: () => void
  onQuit: () => void
  answeredCount: number
}

const KEYS = ['1', '2', '3', '4']

export default function QuizPage({ question, index, total, selected, onSelect, onBack, onQuit, answeredCount }: Props) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return
      if (KEYS.includes(event.key)) {
        event.preventDefault()
        onSelect(Number(event.key) - 1)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onBack()
      }
      if (event.key === 'Escape') {
        onQuit()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onSelect, onBack, onQuit])

  const progress = total > 0 ? Math.round(((index + 1) / total) * 100) : 0

  return (
    <div className="container container-narrow quiz-wrap">
      <div className="quiz-top">
        <button className="btn-text" type="button" onClick={onQuit}>
          ← 退出
        </button>
        <div className="quiz-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="quiz-counter">
          {index + 1} / {total}
        </span>
      </div>

      <div className="question-card">
        <div className="question-meta">
          <span className="q-index">第 {index + 1} 题</span>
          <span className="q-tag">#{question.tag}</span>
        </div>
        <h2 className="q-text">{question.prompt}</h2>

        <div className="options" role="group" aria-label="选项">
          {question.options.map((option, optionIndex) => (
            <button
              key={option.label}
              type="button"
              className={`option${selected === optionIndex ? ' selected' : ''}`}
              aria-pressed={selected === optionIndex}
              onClick={() => onSelect(optionIndex)}
            >
              <span className="option-key">{optionIndex + 1}</span>
              <span className="option-label">{option.label}</span>
            </button>
          ))}
        </div>

        <div className="quiz-foot">
          <button className="btn-text" type="button" onClick={onBack} disabled={index === 0}>
            ← 上一题
          </button>
          <span className="quiz-hint">选择后自动进入下一题 · 键盘 1–4 也可以选</span>
          <span className="quiz-hint">已答 {answeredCount} 题</span>
        </div>
      </div>

      <p className="footer-note">进度自动保存在本机浏览器，随时可以回来继续</p>
    </div>
  )
}
