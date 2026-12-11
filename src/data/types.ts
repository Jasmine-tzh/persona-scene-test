export type TestGroup = 'core' | 'relation' | 'fun' | 'life'

export interface Advice {
  relation: string
  work: string
  life: string
}

export interface TestType {
  /** 测试内唯一 id，同时作为维度 id */
  id: string
  /** 2-4 字显示名，结果页只突出这个 */
  name: string
  /** 15-25 字一句话解释 */
  explanation: string
  /** 优势一句话 */
  plus: string
  /** 注意点一句话 */
  minus: string
  /** 是否经过艺术化命名 */
  artistic: boolean
  /** 该类型专属的相处 / 工作 / 生活建议 */
  tips?: Advice
}

export interface Dimension {
  id: string
  label: string
  hint: string
}

export interface Option {
  id: string
  text: string
  /** 只影响本测试内的维度 */
  scores: Record<string, number>
}

export interface Question {
  id: string
  text: string
  options: Option[]
}

export interface TestConfig {
  id: string
  group: TestGroup
  /** 短标题，用于卡片、题目页标签 */
  title: string
  /** 完整名称，用于结果页与分享 */
  displayName: string
  /** 一句话说明 */
  tagline: string
  /** 首页卡片补充说明 */
  intro: string
  artistic: boolean
  /** 娱乐化场景：需要标注“娱乐化表达，仅供自我探索” */
  playful: boolean
  /** 展示用预计用时 */
  estimatedMinutes: number
  /** 类型顺序即同分兜底优先级 */
  types: TestType[]
  dimensions: Dimension[]
  questions: Question[]
  advice: Advice
}

export type Answers = Record<string, number>

export interface DimScore {
  dim: Dimension
  score: number
  /** 相对最高维度的百分比（最高为 100） */
  percent: number
}

export interface TypeScore {
  type: TestType
  score: number
  /** 占总分比例 */
  share: number
}

export interface TestResult {
  test: TestConfig
  type: TestType
  dims: DimScore[]
  ranking: TypeScore[]
  /** 各维度原始累加分，用于写入 localStorage 后重建结果 */
  totals: Record<string, number>
  /** 最高类型得分 / 总分 */
  match: number
}

/** localStorage 中保存的单个测试结果快照 */
export interface StoredResult {
  testId: string
  typeId: string
  scores: Record<string, number>
  answeredAt: number
}
