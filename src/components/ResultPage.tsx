import { useEffect, useState } from 'react'
import {
  CORE_SCENE_IDS,
  FUN_SCENE_IDS,
  GROUPS,
  LIFE_SCENE_IDS,
  RELATION_SCENE_IDS,
} from '../data/scenes'
import type { SceneGroup, TestResult } from '../data/types'
import { buildShareText, dimHints } from '../lib/scoring'
import type { HistoryEntry } from '../lib/storage'
import RadarChart from './RadarChart'
import SceneCard from './SceneCard'

interface Props {
  result: TestResult
  onRestart: () => void
  onHome: () => void
  history: HistoryEntry[]
  onOpenHistory: (entry: HistoryEntry) => void
}

const GROUP_SCENES: Record<SceneGroup, string[]> = {
  core: CORE_SCENE_IDS,
  relation: RELATION_SCENE_IDS,
  fun: FUN_SCENE_IDS,
  life: LIFE_SCENE_IDS,
}

const GROUP_ORDER: SceneGroup[] = ['core', 'relation', 'fun', 'life']

const formatDate = (ts: number) => {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

const copyText = async (text: string) => {
  // 先走选区复制，避免一上来就弹剪贴板权限框
  const holder = document.createElement('textarea')
  holder.value = text
  holder.setAttribute('readonly', '')
  holder.style.position = 'fixed'
  holder.style.top = '-999px'
  holder.style.opacity = '0'
  document.body.appendChild(holder)
  holder.select()
  holder.setSelectionRange(0, text.length)
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(holder)
  if (ok) return true

  try {
    if (navigator.clipboard?.writeText) {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error('clipboard timeout')), 1200)),
      ])
      return true
    }
  } catch {
    /* 权限被拒或超时，交给用户手动复制 */
  }
  return false
}

export default function ResultPage({ result, onRestart, onHome, history, onOpenHistory }: Props) {
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 1800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const shareText = buildShareText(result)

  const handleCopy = async () => {
    const ok = await copyText(shareText)
    if (ok) {
      setToast('分享文案已复制')
      return
    }
    const node = document.querySelector('.share-text')
    if (node) {
      const range = document.createRange()
      range.selectNodeContents(node)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
    }
    setToast('已选中文案，请按 Ctrl/⌘ + C 复制')
  }

  return (
    <div className="result-wrap container">
      <section className="result-hero">
        <span className="eyebrow">🧩 你的综合人格画像 · {formatDate(result.createdAt)}</span>
        <h1 className="composite-name">{result.composite.name}</h1>
        <p className="composite-sub">{result.composite.summary}</p>
        <div className="part-pills">
          {result.composite.parts.map((part) => (
            <span className="chip" key={part.id}>
              {part.name}
            </span>
          ))}
          <span className="chip chip-soft">由核心场景组合而来</span>
        </div>

        <div className="result-actions">
          <button className="btn btn-primary" type="button" onClick={handleCopy}>
            复制分享文案
          </button>
          <button className="btn btn-ghost" type="button" onClick={onRestart}>
            重新测试
          </button>
          <button className="btn-text" type="button" onClick={onHome}>
            回到首页
          </button>
        </div>

        <p className="hero-note">
          结果不是定论，只是这一刻的你。换个阶段再测，答案很可能不一样。
        </p>
      </section>

      <div className="result-top" style={{ marginTop: 16 }}>
        <div className="card" style={{ padding: 20 }}>
          <div className="panel-title">六维倾向</div>
          <RadarChart dims={result.dims} />
          <p className="group-hint" style={{ textAlign: 'center', marginBottom: 0 }}>
            相对分布，不衡量能力高低
          </p>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div className="panel-title">维度细看</div>
          <div className="dim-list">
            {result.dims.map((dim) => (
              <div className="dim-row" key={dim.key}>
                <div className="dim-head">
                  <b>{dim.label}</b>
                  <span>{dimHints.find((d) => d.key === dim.key)?.hint}</span>
                  <span>{dim.value}</span>
                </div>
                <div className="dim-bar">
                  <span style={{ width: `${dim.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {GROUP_ORDER.map((groupKey) => {
        const group = GROUPS[groupKey]
        const items = GROUP_SCENES[groupKey]
          .map((id) => result.scenes.find((r) => r.scene.id === id))
          .filter((r): r is NonNullable<typeof r> => Boolean(r))
        return (
          <section className="group-section" key={groupKey}>
            <div className="group-head">
              <h2 className="group-title">{group.title}</h2>
              <span className="section-hint">{items.length} 个场景</span>
            </div>
            <p className="group-hint">{group.hint}</p>
            <div className="card-grid">
              {items.map((item) => (
                <SceneCard item={item} key={item.scene.id} />
              ))}
            </div>
          </section>
        )
      })}

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">怎么用这份画像</h2>
          <span className="section-hint">挑一条能立刻用上的就够</span>
        </div>
        <div className="advice-grid">
          <div className="advice-card">
            <h3>💪 你的优势</h3>
            <ul>
              {result.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="advice-card">
            <h3>🪤 容易踩的坑</h3>
            <ul>
              {result.cautions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="advice-card">
            <h3>💞 相处建议</h3>
            <ul>
              {result.relationAdvice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="advice-card">
            <h3>🗂 做事建议</h3>
            <ul>
              {result.workAdvice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="share-box">
        <div className="share-head">
          <h3>分享文案</h3>
          <button className="btn btn-ghost btn-sm" type="button" onClick={handleCopy}>
            一键复制
          </button>
        </div>
        <pre className="share-text">{shareText}</pre>
          <p className="hero-note" style={{ marginBottom: 0 }}>
          只包含类型名称，不含具体解释和答题内容。
        </p>
      </div>

      {history.length > 1 && (
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">历史结果</h2>
            <span className="section-hint">最多保留最近 6 次</span>
          </div>
          <div className="history-list">
            {history.map((entry) => (
              <div className="history-row" key={entry.id}>
                <span>
                  <b>{entry.compositeName}</b>
                  <span className="date" style={{ marginLeft: 10 }}>
                    {formatDate(entry.createdAt)}
                  </span>
                </span>
                <button className="btn-text" type="button" onClick={() => onOpenHistory(entry)}>
                  查看 →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="disclaimer">
        <strong>免责声明：</strong>
        本测试仅供娱乐和自我探索，<strong>不构成心理诊断、医学建议或人格定论</strong>。
        七宗罪、黑暗人格、动物塑、分手后等场景为娱乐化表达，不代表道德评价，也不存在类型优劣。
        所有数据只保存在本机浏览器，不上传服务器。
      </div>

      <div className="footer-note" style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="btn btn-primary btn-sm" type="button" onClick={onRestart}>
          再测一次
        </button>
        <button className="btn btn-ghost btn-sm" type="button" onClick={onHome}>
          回到首页
        </button>
      </div>

      <div className={`toast${toast ? ' show' : ''}`}>{toast}</div>
    </div>
  )
}
