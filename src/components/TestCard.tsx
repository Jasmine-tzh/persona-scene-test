import type { TestConfig, TestGroup } from '../data/types'
import { groupMeta } from '../data/tests'

const ICONS: Record<string, string> = {
  study: '📚',
  loveAttach: '🫧',
  stress: '🌪️',
  loveRole: '🧭',
  breakup: '🧊',
  friend: '🪢',
  conflict: '⚡',
  seven: '🍬',
  dark: '🌑',
  cat: '🐈',
  dog: '🐕',
  literary: '📖',
  travel: '🧳',
  groupChat: '💬',
  consume: '🛒',
  content: '🎞️',
  time: '⏳',
  ai: '🤖',
}

interface Props {
  test: TestConfig
  group: TestGroup
  recentName?: string
  hasProgress: boolean
  onStart: () => void
}

export default function TestCard({ test, group, recentName, hasProgress, onStart }: Props) {
  return (
    <article
      className="test-card"
      role="button"
      tabIndex={0}
      onClick={onStart}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onStart()
        }
      }}
    >
      <div className="test-card-top">
        <span className="emoji-icon" aria-hidden="true">
          {ICONS[test.id] ?? '✨'}
        </span>
        <span className="chip chip-soft">{groupMeta[group].title}</span>
      </div>

      <h3 className="test-card-title">{test.title}</h3>
      <p className="test-card-tagline">{test.tagline}</p>

      <div className="test-card-meta">
        <span>{test.questions.length} 题</span>
        <span className="dot" aria-hidden="true" />
        <span>约 {test.estimatedMinutes} 分钟</span>
        {test.playful && <span className="chip chip-warn">娱乐化</span>}
      </div>

      {recentName ? (
        <div className="test-card-recent">
          最近结果 <b>{recentName}</b>
        </div>
      ) : (
        <div className="test-card-recent muted">还没有结果，做一次看看</div>
      )}

      <div className="test-card-foot">
        <span className="test-card-cta">{hasProgress ? '继续作答' : '开始测试'}</span>
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </div>
    </article>
  )
}
