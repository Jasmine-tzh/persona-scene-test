import { useState } from 'react'
import TestCard from '../components/TestCard'
import { groupMeta, groupOrder, tests } from '../data/tests'
import type { StoredResult, TestGroup } from '../data/types'
import type { HistoryEntry } from '../lib/storage'

interface Props {
  history: HistoryEntry[]
  results: Record<string, StoredResult>
  progressIds: string[]
  onStart: (testId: string) => void
  onOpenResult: (testId: string) => void
}

type Filter = 'all' | TestGroup

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: '全部' },
  ...groupOrder.map((group) => ({ id: group as Filter, label: groupMeta[group].title })),
]

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp)
  return `${date.getMonth() + 1} 月 ${date.getDate()} 日`
}

export default function Home({ history, results, progressIds, onStart, onOpenResult }: Props) {
  const [filter, setFilter] = useState<Filter>('all')

  const visibleGroups = filter === 'all' ? groupOrder : [filter]

  return (
    <main className="container home-wrap">
      <header className="hall-hero">
        <div className="hall-copy">
          <span className="eyebrow">
            <span aria-hidden="true">✦</span> 多场景自我探索
          </span>
          <h1 className="hall-title">
            映境
            <span className="grad">· 心象侧写</span>
          </h1>
          <p className="hall-lead">选择一条路径，照见当下的自己。</p>
          <div className="hall-meta">
            <span className="chip">不用登录</span>
            <span className="chip chip-soft">本地保存</span>
            <span className="chip chip-soft">单项独立计分</span>
          </div>
          <p className="hall-note">进度和最近结果只留在你的浏览器里，不上传、不收集。</p>
        </div>
        <div className="hall-visual" aria-hidden="true">
          <div className="stack-card stack-a">
            <span>学习工作</span>
            <b>疾冲型</b>
          </div>
          <div className="stack-card stack-b">
            <span>旅行人格</span>
            <b>随风旅人</b>
          </div>
          <div className="stack-card stack-c">
            <span>压力应对</span>
            <b>拆局者</b>
          </div>
          <div className="stack-orbit" />
        </div>
      </header>

      <section className="hall-alert">
        <span aria-hidden="true">🔎</span>
        <p>每条路径单独计分，做完只得到这一项的结果，不会和其它场景混在一起。</p>
      </section>

      {history.length > 0 && (
        <section className="section history-section">
          <div className="section-head">
            <h2 className="section-title">最近的独立结果</h2>
            <span className="section-hint">各自保存，并列显示</span>
          </div>
          <div className="history-list">
            {history.slice(0, 6).map((entry) => (
              <button
                key={`${entry.testId}-${entry.answeredAt}`}
                className="history-row"
                onClick={() => onOpenResult(entry.testId)}
              >
                <span>
                  <b>{entry.typeName}</b>
                  <span className="history-test"> · {entry.testTitle}</span>
                </span>
                <span className="date">{formatDate(entry.answeredAt)}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head filter-head">
          <h2 className="section-title">选择一条探索路径</h2>
          <span className="section-hint">每张卡片是一套独立的题</span>
        </div>
        <div className="filter-bar" role="tablist" aria-label="按分组筛选测试">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={filter === item.id}
              className={`filter-pill${filter === item.id ? ' active' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {visibleGroups.map((group) => {
          const groupTests = tests.filter((item) => item.group === group)
          if (groupTests.length === 0) return null
          return (
            <div className="group-section" key={group}>
              <div className="group-head">
                <h3 className="group-title">{groupMeta[group].title}</h3>
                <span className="group-hint">{groupMeta[group].hint}</span>
              </div>
              <div className="card-grid test-grid">
                {groupTests.map((test) => {
                  const stored = results[test.id]
                  return (
                    <TestCard
                      key={test.id}
                      test={test}
                      group={group}
                      recentName={stored ? test.types.find((type) => type.id === stored.typeId)?.name : undefined}
                      hasProgress={progressIds.includes(test.id)}
                      onStart={() => onStart(test.id)}
                    />
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>

      <section className="disclaimer">
        <p>
          <strong>隐私说明：</strong>网站纯前端运行，没有账号和后端，不收集、不上传你的答题内容。进度与最近结果只写入本机
          localStorage，清除浏览器数据即可删除。
        </p>
        <p>
          <strong>免责声明：</strong>本测试仅供娱乐和自我探索，不构成心理诊断、医学建议或人格定论。娱乐化场景的标注只用于轻量表达，不评价人的优劣。
        </p>
      </section>

      <p className="footer-note">映境 · 多场景自我探索 · 纯前端 · 数据不出本机</p>
    </main>
  )
}
