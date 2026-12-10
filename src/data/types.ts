export type SceneGroup = 'core' | 'relation' | 'fun' | 'life'

/** 六维倾向：[行动力, 秩序感, 探索欲, 社交能量, 情绪浓度, 独立边界]，取值 -2 ~ 2 */
export type Vec6 = [number, number, number, number, number, number]

export interface ProfileType {
  /** 全局唯一 id，格式 `<sceneId>.<key>` */
  id: string
  /** 2-4 字显示名，结果卡片标题只显示它 */
  name: string
  /** 15-25 字一句话解释，卡片名下方小字展示 */
  explanation: string
  /** 优势一句话 */
  plus: string
  /** 注意点一句话 */
  minus: string
  /** 六维倾向量 */
  v: Vec6
}

export interface Scene {
  id: string
  group: SceneGroup
  /** 场景中文标题，如「学习工作人格」 */
  title: string
  /** 场景一句话说明 */
  subtitle: string
  /** 是否经过艺术化命名 */
  artistic: boolean
  /** 是否娱乐化表达，卡片需要标注免责提示 */
  playful: boolean
  types: ProfileType[]
  /** 该场景给关系相处的建议 */
  relationTip: string
  /** 该场景给工作学习的建议 */
  workTip: string
}

export interface OptionDef {
  /** 日常口语选项文案 */
  label: string
  /** 分值映射：可同时影响多个场景的多个类型 */
  scores: Record<string, number>
}

export interface Question {
  id: string
  /** 主场景，用于结果页归属与题目标签 */
  sceneId: string
  /** 测试页展示的场景标签 */
  tag: string
  prompt: string
  options: OptionDef[]
}

export type Answers = Record<string, number>

export interface TypeScore {
  type: ProfileType
  score: number
  share: number
}

export interface SceneResult {
  scene: Scene
  type: ProfileType
  match: number
  ranking: TypeScore[]
}

export interface DimensionScore {
  key: string
  label: string
  value: number
}

export interface Composite {
  name: string
  parts: ProfileType[]
  summary: string
}

export interface TestResult {
  answers: Answers
  scenes: SceneResult[]
  composite: Composite
  dims: DimensionScore[]
  strengths: string[]
  cautions: string[]
  relationAdvice: string[]
  workAdvice: string[]
  createdAt: number
}
