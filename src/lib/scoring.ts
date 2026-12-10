import { CORE_SCENE_IDS, RELATION_SCENE_IDS, scenes } from '../data/scenes'
import { questions } from '../data/questions'
import type {
  Answers,
  Composite,
  DimensionScore,
  ProfileType,
  Scene,
  SceneResult,
  TestResult,
  TypeScore,
} from '../data/types'

const DIMS: { key: string; label: string; hint: string }[] = [
  { key: 'act', label: '行动力', hint: '先动起来，还是先想清楚' },
  { key: 'ord', label: '秩序感', hint: '计划和清单在你生活里的比重' },
  { key: 'exp', label: '探索欲', hint: '对没试过的东西有多大兴趣' },
  { key: 'soc', label: '社交能量', hint: '人群里你是充电还是耗电' },
  { key: 'emo', label: '情绪浓度', hint: '情绪起伏的幅度与速度' },
  { key: 'bnd', label: '独立边界', hint: '你需要留多少自己的空间' },
]

export const dimHints = DIMS.map(({ key, label, hint }) => ({ key, label, hint }))

const STEM_SUFFIX = ['型', '者', '师', '派', '客', '家', '官']

export const stemOf = (name: string): string => {
  const last = name.slice(-1)
  if (STEM_SUFFIX.includes(last) && name.length > 2) return name.slice(0, -1)
  return name
}

/** 统计某个场景下所有类型的原始得分 */
const rawScoresFor = (scene: Scene, answers: Answers): Record<string, number> => {
  const scores: Record<string, number> = {}
  for (const sceneType of scene.types) scores[sceneType.id] = 0

  for (const question of questions) {
    const optionIndex = answers[question.id]
    if (optionIndex === undefined) continue
    const option = question.options[optionIndex]
    if (!option) continue
    for (const [typeId, points] of Object.entries(option.scores)) {
      if (typeId in scores) scores[typeId] += points
    }
  }
  return scores
}

const rankScene = (scene: Scene, scores: Record<string, number>): SceneResult => {
  const total = scene.types.reduce((sum, type) => sum + Math.max(0, scores[type.id] ?? 0), 0)

  // 分值降序；同分时按类型定义顺序，保证每次结果稳定一致
  const ranking: TypeScore[] = scene.types
    .map((type, order) => ({
      type,
      score: Math.max(0, scores[type.id] ?? 0),
      share: total > 0 ? Math.max(0, scores[type.id] ?? 0) / total : 0,
      order,
    }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(({ type, score, share }) => ({ type, score, share }))

  const top = ranking[0]
  return {
    scene,
    type: top.type,
    match: Math.round(top.share * 100),
    ranking,
  }
}

export const scoreAll = (answers: Answers): SceneResult[] =>
  scenes.map((scene) => rankScene(scene, rawScoresFor(scene, answers)))

const buildComposite = (results: SceneResult[]): Composite => {
  const core = CORE_SCENE_IDS.map((id) => results.find((r) => r.scene.id === id)).filter(
    (r): r is SceneResult => Boolean(r),
  )
  const parts: ProfileType[] = []
  let length = 1 // 结尾的「型」
  for (const item of core) {
    if (parts.length >= 3) break
    const stem = stemOf(item.type.name)
    if (length + stem.length > 8) continue
    parts.push(item.type)
    length += stem.length
  }
  const name = `${parts.map((p) => stemOf(p.name)).join('')}型`
  const [a, b, c] = parts
  const summary =
    c && core[2]
      ? `做事像${a.name}，压力来了像${b.name}，节奏上像${c.name}。`
      : `做事像${a.name}，关系里像${(b ?? a).name}。`
  return { name, parts, summary }
}

const computeDims = (results: SceneResult[]): DimensionScore[] =>
  DIMS.map((dim, index) => {
    let raw = 0
    for (const item of results) {
      for (const entry of item.ranking) raw += entry.share * entry.type.v[index]
    }
    const value = Math.round(Math.max(4, Math.min(96, 50 + raw * 24)))
    return { key: dim.key, label: dim.label, value }
  })

export const buildResult = (answers: Answers): TestResult => {
  const sceneResults = scoreAll(answers)
  const composite = buildComposite(sceneResults)
  const pick = (ids: string[], list: SceneResult[]) =>
    ids
      .map((id) => list.find((r) => r.scene.id === id))
      .filter((r): r is SceneResult => Boolean(r))

  const core = pick(CORE_SCENE_IDS, sceneResults)
  const relation = pick(RELATION_SCENE_IDS, sceneResults)

  return {
    answers,
    scenes: sceneResults,
    composite,
    dims: computeDims(sceneResults),
    strengths: core.slice(0, 3).map((r) => `${r.type.name} · ${r.type.plus}`),
    cautions: core.slice(0, 3).map((r) => `${r.type.name} · ${r.type.minus}`),
    relationAdvice: relation.slice(0, 3).map((r) => r.scene.relationTip),
    workAdvice: core.slice(0, 3).map((r) => r.scene.workTip),
    createdAt: Date.now(),
  }
}

export const topAlternatives = (sceneResult: SceneResult): TypeScore[] => sceneResult.ranking.slice(0, 3)

export const buildShareText = (result: TestResult): string => {
  const group = (ids: string[]) =>
    ids
      .map((id) => result.scenes.find((r) => r.scene.id === id)?.type.name)
      .filter((name): name is string => Boolean(name))
      .join(' · ')
  return [
    `我的场景人格：${result.composite.name}`,
    `核心：${group(['study', 'stress', 'time', 'ai'])}`,
    `关系：${group(['loveAttach', 'loveRole', 'breakup', 'friend', 'conflict'])}`,
    `娱乐：${group(['seven', 'dark', 'cat', 'dog', 'literary'])}`,
    `生活：${group(['travel', 'groupChat', 'consume', 'content'])}`,
    '#人格切片 #多场景人格测试',
  ].join('\n')
}
