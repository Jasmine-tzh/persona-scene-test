import { useState } from 'react'
import type { SceneResult } from '../data/types'
import { topAlternatives } from '../lib/scoring'

interface Props {
  item: SceneResult
}

export default function SceneCard({ item }: Props) {
  const [open, setOpen] = useState(false)
  const { scene, type, match } = item
  const alts = topAlternatives(item)

  return (
    <article
      className={`scene-card${open ? ' open' : ''}`}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${scene.title}：${type.name}，点开查看解读`}
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          setOpen((v) => !v)
        }
      }}
    >
      <div className="scene-top">
        <div>
          <span className="scene-scene">{scene.title}</span>
          <span className="scene-name">{type.name}</span>
        </div>
        <span className="help-btn" aria-hidden="true">
          {open ? '−' : '?'}
        </span>
      </div>

      <div className={`scene-desc${open ? '' : ' clamp'}`}>
        <p>{type.explanation}</p>
      </div>

      {scene.playful && <span className="badge-playful">娱乐化表达，仅供自我探索</span>}

      <div className="match-line">
        <span>匹配度</span>
        <span className="bar">
          <i style={{ width: `${Math.max(8, match)}%` }} />
        </span>
        <span>{match}%</span>
      </div>

      {open && (
        <div className="scene-detail">
          <div className="detail-block">
            <h5>为什么是这个类型</h5>
            <div className="rank-list">
              {alts.map((alt) => (
                <div className="rank-row" key={alt.type.id}>
                  <b>{alt.type.name}</b>
                  <span className="rank-bar">
                    <i style={{ width: `${Math.round(alt.share * 100)}%` }} />
                  </span>
                  <span>{Math.round(alt.share * 100)}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <h5>优势</h5>
            <p>{type.plus}</p>
          </div>

          <div className="detail-block">
            <h5>注意点</h5>
            <p>{type.minus}</p>
          </div>

          <div className="detail-block">
            <h5>相处建议</h5>
            <p>{scene.relationTip}</p>
          </div>

          <div className="detail-block">
            <h5>做事建议</h5>
            <p>{scene.workTip}</p>
          </div>
        </div>
      )}
    </article>
  )
}
