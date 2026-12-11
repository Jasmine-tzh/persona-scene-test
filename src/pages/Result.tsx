import { useEffect, useRef, useState } from 'react'
import DimensionChart from '../components/DimensionChart'
import type { StoredResult, TestResult } from '../data/types'
import { copyText } from '../lib/clipboard'
import { formatShareText } from '../lib/scoring'

interface Props {
  result: TestResult
  stored: StoredResult
  onRestart: () => void
  onHome: () => void
}

export default function Result({ result, stored, onRestart, onHome }: Props) {
  const { test, type } = result
  const [expanded, setExpanded] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef<number | null>(null)
  const shareText = formatShareText(test, type.name)

  useEffect(() => {
    setExpanded(false)
    setToast('')
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [stored.testId, stored.typeId])

  const showToast = (message: string) => {
    setToast(message)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(''), 2200)
  }

  const handleCopy = async () => {
    showToast('正在复制…')
    const ok = await copyText(shareText)
    if (ok) {
      showToast('已复制分享文案')
      return
    }
    const node = document.querySelector('.share-text')
    if (node) {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(node)
      selection?.removeAllRanges()
      selection?.addRange(range)
    }
    showToast('已选中文案，请按 Ctrl / ⌘ + C 复制')
  }

  const topThree = result.ranking.slice(0, 3)
  const tips = type.tips ?? test.advice
  const dateText = new Date(stored.answeredAt).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <main className="container container-narrow result-wrap">
      <div className="result-topbar">
        <button className="btn-text" onClick={onHome}>
          ← 返回探索入口
        </button>
        <span className="chip chip-soft">单项结果</span>
      </div>

      <header className="result-hero">
        <span className="eyebrow">
          <span aria-hidden="true">✦</span> {test.displayName}
        </span>

        <div
          className={`result-type-card${expanded ? ' open' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => setExpanded((value) => !value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setExpanded((value) => !value)
            }
          }}
        >
          <div className="type-head">
            <h1 className="result-name">{type.name}</h1>
            <button
              className="help-btn"
              aria-label={expanded ? '收起解释' : '展开完整解释'}
              onClick={(event) => {
                event.stopPropagation()
                setExpanded((value) => !value)
              }}
            >
              ?
            </button>
          </div>
          <p className={`type-desc${expanded ? '' : ' clamp'}`}>{type.explanation}</p>
          {test.playful && <span className="badge-playful">娱乐化表达，仅供自我探索</span>}
        </div>

        <div className="result-meta">
          <span className="chip">匹配度 {result.match}%</span>
          <span className="chip chip-soft">{test.questions.length} 题 · 约 {test.estimatedMinutes} 分钟</span>
          <span className="chip chip-soft">完成于 {dateText}</span>
        </div>

        <p className="result-note">
          这是「{test.title}」这一条路径的结果，只由本套题的 {test.dimensions.length} 个维度计分。
        </p>
      </header>

      <section className="result-top">
        <div className="panel">
          <h2 className="panel-title">当前测试维度</h2>
          <DimensionChart dims={result.dims} />
        </div>

        <div className="panel">
          <h2 className="panel-title">倾向分布</h2>
          <div className="dim-list">
            {result.dims.map((item) => (
              <div className="dim-row" key={item.dim.id}>
                <div className="dim-head">
                  <b>{item.dim.label}</b>
                  <span>
                    {item.percent}% · {item.dim.hint}
                  </span>
                </div>
                <div className="dim-bar">
                  <span style={{ width: `${Math.max(6, item.percent)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">这项测试里的倾向排序</h2>
          <span className="section-hint">只属于「{test.title}」</span>
        </div>
        <div className="card-grid rank-cards">
          {topThree.map((item, rankIndex) => (
            <article
              key={item.type.id}
              className={`rank-card${item.type.id === type.id ? ' current' : ''}`}
            >
              <div className="rank-card-top">
                <span className="rank-no">#{rankIndex + 1}</span>
                {item.type.id === type.id && <span className="chip chip-soft">当前结果</span>}
              </div>
              <h3 className="scene-name">{item.type.name}</h3>
              <p className="scene-desc clamp">{item.type.explanation}</p>
              <div className="match-line">
                <span>{item.share}%</span>
                <span className="bar">
                  <i style={{ width: `${item.share}%` }} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="advice-grid">
          <article className="advice-card">
            <h3>
              <span aria-hidden="true">🌱</span> 优势
            </h3>
            <p className="advice-text">{type.plus}</p>
          </article>
          <article className="advice-card">
            <h3>
              <span aria-hidden="true">🪞</span> 注意点
            </h3>
            <p className="advice-text">{type.minus}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">带走一点建议</h2>
          <span className="section-hint">针对这个场景，不评价你这个人</span>
        </div>
        <div className="advice-grid">
          <article className="advice-card">
            <h3>
              <span aria-hidden="true">💞</span> 相处
            </h3>
            <p className="advice-text">{tips.relation}</p>
          </article>
          <article className="advice-card">
            <h3>
              <span aria-hidden="true">🧩</span> 工作学习
            </h3>
            <p className="advice-text">{tips.work}</p>
          </article>
          <article className="advice-card">
            <h3>
              <span aria-hidden="true">🌤️</span> 生活
            </h3>
            <p className="advice-text">{tips.life}</p>
          </article>
        </div>
      </section>

      <section className="share-box">
        <div className="share-head">
          <h3>分享文案</h3>
          <button className="btn btn-ghost btn-sm" onClick={handleCopy}>
            复制文案
          </button>
        </div>
        <p className="share-text">{shareText}</p>
        <p className="share-hint">只包含当前场景与当前类型名称，不包含解释，也不包含其他场景。</p>
      </section>

      <div className="result-actions">
        <button className="btn btn-primary" onClick={onRestart}>
          重新探索这一项
        </button>
        <button className="btn btn-ghost" onClick={onHome}>
          返回探索入口
        </button>
      </div>

      <div className="disclaimer">
        本测试仅供娱乐和自我探索，不构成心理诊断、医学建议或人格定论。结果只是这一刻的倾向，不是对你的定义。
      </div>

      <div className={`toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </main>
  )
}
