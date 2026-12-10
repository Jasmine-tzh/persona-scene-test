import type { HistoryEntry } from '../lib/storage'

interface Props {
  total: number
  answeredCount: number
  onStart: () => void
  onContinue: () => void
  history: HistoryEntry[]
  onOpenHistory: (entry: HistoryEntry) => void
}

const formatDate = (ts: number) => {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function HomePage({ total, answeredCount, onStart, onContinue, history, onOpenHistory }: Props) {
  return (
    <div className="container">
      <header className="hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">🧩 多场景人格测试 · 不是 MBTI</span>
            <h1 className="hero-title">
              人格<span className="grad">切片</span>
            </h1>
            <p className="hero-lead">
              18 个日常场景，{total} 道生活里的小选择，切出你的多面人格。
              它不给四字母标签，只把你做事、恋爱、社交、扛压的样子，摊开成一张可以慢慢看的自画像。
            </p>

            <div className="hero-meta">
              <span className="chip">⏱ 约 {Math.max(4, Math.round(total / 9))} 分钟</span>
              <span className="chip chip-soft">{total} 道题</span>
              <span className="chip chip-soft">18 个场景</span>
              <span className="chip chip-soft">4 个选项 / 题</span>
            </div>

            <div className="hero-actions">
              <button className="btn btn-primary" type="button" onClick={onStart}>
                开始测试 →
              </button>
              {answeredCount > 0 && (
                <button className="btn btn-ghost" type="button" onClick={onContinue}>
                  继续上次（已答 {answeredCount} 题）
                </button>
              )}
            </div>

            <p className="hero-note">
              答题进度和最近结果只保存在当前浏览器的 localStorage，不上传、不留痕，换设备不会同步。
            </p>
          </div>

          <aside className="preview-card" aria-label="结果页示例">
            <div className="preview-head">
              <div>
                <span className="scene-scene">综合人格画像 · 示意</span>
                <div className="preview-name">疾冲独岛型</div>
              </div>
              <div className="preview-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="preview-list">
              {[
                ['学习工作', '疾冲型', 72],
                ['恋爱依恋', '独岛型', 64],
                ['压力应对', '拆局者', 58],
                ['旅行人格', '随风旅人', 61],
              ].map(([label, name, value]) => (
                <div className="preview-row" key={String(label)}>
                  <span>{label}</span>
                  <b>{name}</b>
                  <span className="preview-bar" style={{ width: 84 }}>
                    <span style={{ width: `${value}%` }} />
                  </span>
                </div>
              ))}
            </div>
            <p className="hero-note" style={{ marginTop: 14 }}>
              示意数据，真实结果由你的选择生成。
            </p>
          </aside>
        </div>
      </header>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">它会怎么读你</h2>
          <span className="section-hint">题库贴近日常，不玩抽象量表</span>
        </div>
        <div className="feature-grid">
          <div className="feature">
            <span className="emoji">🎯</span>
            <h4>场景先于标签</h4>
            <p>赶 deadline、被抢功、群聊已读不回、旅行打包……每个选择都发生在具体的情境里。</p>
          </div>
          <div className="feature">
            <span className="emoji">🧬</span>
            <h4>原创类型，不套 MBTI</h4>
            <p>18 套独立类型命名，从「疾冲型」到「夜瞳猫」，没有四字母代码，也不和心理诊断挂钩。</p>
          </div>
          <div className="feature">
            <span className="emoji">📊</span>
            <h4>六维倾向雷达</h4>
            <p>行动力、秩序感、探索欲、社交能量、情绪浓度、独立边界，一眼看到自己的形状。</p>
          </div>
          <div className="feature">
            <span className="emoji">🔒</span>
            <h4>纯本地运行</h4>
            <p>没有账号、没有后端、没有统计脚本。刷新不丢进度，清空浏览器就彻底消失。</p>
          </div>
        </div>
      </section>

      {history.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2 className="section-title">最近的结果</h2>
            <span className="section-hint">只保存在这台设备的浏览器里</span>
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
        <strong>隐私与免责声明：</strong>
        本测试为纯前端页面，所有答题数据只写入你浏览器的 localStorage，不会上传服务器，也不收集任何个人信息。
        结果用于自我探索和娱乐，<strong>不构成心理诊断、医学建议或人格定论</strong>；
        其中七宗罪、黑暗人格、动物塑、分手后等场景均为娱乐化表达，请勿据此评价自己或他人。
      </div>

      <p className="footer-note">
        人格切片 · Scene Self · 结果仅供娱乐与自我探索
      </p>
    </div>
  )
}
