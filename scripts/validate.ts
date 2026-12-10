import { questions } from '../src/data/questions'
import { scenes } from '../src/data/scenes'
import { buildResult, scoreAll } from '../src/lib/scoring'

let failed = 0

const fail = (msg: string) => {
  failed += 1
  console.error(`✗ ${msg}`)
}

// 1. 题量
if (questions.length < 48 || questions.length > 64) {
  fail(`题量 ${questions.length} 不在 48–64 之间`)
} else {
  console.log(`✓ 题量 ${questions.length}`)
}

// 2. 每题 4 个选项、文案非空、分值全为合法类型
const allTypeIds = new Set(scenes.flatMap((s) => s.types.map((t) => t.id)))
for (const question of questions) {
  if (question.options.length !== 4) fail(`${question.id} 选项数 ${question.options.length}`)
  for (const option of question.options) {
    if (!option.label.trim()) fail(`${question.id} 有空选项`)
    if (Object.keys(option.scores).length === 0) fail(`${question.id} 选项「${option.label}」没有分值`)
    for (const typeId of Object.keys(option.scores)) {
      if (!allTypeIds.has(typeId)) fail(`${question.id} 引用了不存在的类型 ${typeId}`)
    }
  }
}

// 3. 每个场景都有 3 个以上题目，且题目标签归属正确
for (const scene of scenes) {
  const own = questions.filter((q2) => q2.sceneId === scene.id)
  if (own.length < 3) fail(`场景 ${scene.id} 只有 ${own.length} 道题`)
}

// 4. 每个类型至少被一个选项覆盖
const covered = new Map<string, number>()
for (const question of questions) {
  for (const option of question.options) {
    for (const [typeId, points] of Object.entries(option.scores)) {
      if (points > 0) covered.set(typeId, (covered.get(typeId) ?? 0) + 1)
    }
  }
}
for (const scene of scenes) {
  for (const type of scene.types) {
    const count = covered.get(type.id) ?? 0
    if (count < 2) fail(`类型 ${type.id} 只被 ${count} 个选项覆盖（建议 ≥2）`)
  }
}

// 5. 类型命名与解释长度
const nameRegex = /^[^\sA-Za-z]{2,4}$/
for (const scene of scenes) {
  if (scene.types.length < 4 || scene.types.length > 7) fail(`场景 ${scene.id} 类型数 ${scene.types.length}`)
  for (const type of scene.types) {
    if (!nameRegex.test(type.name)) fail(`类型名 ${type.name} 不是 2–4 个汉字`)
    if (type.explanation.length < 14 || type.explanation.length > 30) {
      fail(`解释长度异常：${type.name} 「${type.explanation}」(${type.explanation.length})`)
    }
    if (/MBTI|INTJ|ENFP|ISTJ|ESFJ/i.test(type.name + type.explanation)) fail(`${type.name} 出现了 MBTI 字样`)
  }
}

// 6. 全部选同一项也必须稳定出结果
for (const pick of [0, 1, 2, 3]) {
  const answers = Object.fromEntries(questions.map((q2) => [q2.id, pick]))
  const result = buildResult(answers)
  if (result.scenes.length !== scenes.length) fail(`第 ${pick} 个选项跑出的场景数不对`)
  for (const item of result.scenes) {
    if (!item.type || Number.isNaN(item.match)) fail(`场景 ${item.scene.id} 结果异常`)
  }
  if (!result.composite.name.endsWith('型') || result.composite.name.length > 9) {
    fail(`组合名异常：${result.composite.name}`)
  }
  if (result.composite.parts.length < 2) fail(`组合名只用了一个场景：${result.composite.name}`)
  console.log(`✓ 全选第 ${pick} 项 → ${result.composite.name}（${result.scenes.map((s) => s.type.name).slice(0, 4).join(' / ')}…）`)
}

// 7. 随机答案的结果分布，确认不是永远同一个结果
const randomResult = () => {
  const answers = Object.fromEntries(
    questions.map((q2) => [q2.id, Math.floor(Math.random() * 4)]),
  )
  return buildResult(answers).composite.name
}
const names = new Set(Array.from({ length: 300 }, randomResult))
console.log(`✓ 300 次随机作答产生 ${names.size} 种组合名：${[...names].slice(0, 8).join('、')}…`)
if (names.size < 8) fail('随机作答的组合名过于集中')

// 8. 场景得分可复现
const fixed = Object.fromEntries(questions.map((q2) => [q2.id, 2]))
const a = scoreAll(fixed)
const b = scoreAll(fixed)
if (JSON.stringify(a.map((s) => [s.scene.id, s.type.id])) !== JSON.stringify(b.map((s) => [s.scene.id, s.type.id]))) {
  fail('同一份答案两次结果不一致')
}

if (failed > 0) {
  console.error(`\n共 ${failed} 项校验失败`)
  process.exit(1)
}
console.log('\n全部校验通过')
