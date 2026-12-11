import { tests, groupMeta } from '../src/data/tests'
import { scoreTest } from '../src/lib/scoring'
import type { Answers, TestConfig } from '../src/data/types'

const EXPECTED: Record<string, { names: string[]; minQ: number; maxQ: number; playful: boolean }> = {
  study: { names: ['疾冲型', '磐石型', '共筑型', '探路型', '秩序型', '灵光型'], minQ: 30, maxQ: 32, playful: false },
  loveAttach: { names: ['趋光型', '回响型', '独岛型', '潮汐型', '稳泊型'], minQ: 30, maxQ: 32, playful: false },
  seven: { names: ['锋芒欲', '对标欲', '烈焰欲', '躺平欲', '囤积欲', '饕餮欲', '心动欲'], minQ: 28, maxQ: 30, playful: true },
  dark: { names: ['棋手型', '锋刃型', '静观型', '试探型', '掌局型', '疏离型'], minQ: 28, maxQ: 30, playful: true },
  cat: { names: ['云绒猫', '狸影猫', '暖橘猫', '暹罗猫', '夜瞳猫'], minQ: 28, maxQ: 30, playful: true },
  dog: { names: ['牧云犬', '暖阳犬', '柴风犬', '乡野犬', '守望犬'], minQ: 28, maxQ: 30, playful: true },
  breakup: { names: ['清空型', '复盘型', '封存型', '生长型', '转移型', '慢回弹型'], minQ: 28, maxQ: 30, playful: true },
  loveRole: { names: ['掌舵者', '暖巢者', '同游者', '观星者', '独行者', '回音者'], minQ: 28, maxQ: 30, playful: false },
  literary: { names: ['孤岛侦探', '旅店说书', '荒原骑士', '花园观察', '城市漫游', '旧信收藏'], minQ: 28, maxQ: 30, playful: true },
  travel: { names: ['蓝图旅人', '随风旅人', '印记旅人', '沉浸旅人', '精算旅人', '体验旅人'], minQ: 28, maxQ: 30, playful: false },
  groupChat: { names: ['点火者', '潜水员', '表情客', '长文官', '私聊派', '静退者'], minQ: 28, maxQ: 30, playful: false },
  stress: { names: ['拆局者', '避风者', '倾诉者', '硬撑者', '转移者', '重启者'], minQ: 30, maxQ: 32, playful: false },
  consume: { names: ['考据派', '心动派', '精算派', '氛围派', '囤积派', '极简派'], minQ: 28, maxQ: 30, playful: false },
  conflict: { names: ['直球派', '缓冲派', '避锋派', '协商派', '留痕派', '冷却派'], minQ: 28, maxQ: 30, playful: false },
  time: { names: ['先行者', '压线者', '整块者', '碎片者', '重置者', '随机者'], minQ: 28, maxQ: 30, playful: false },
  content: { names: ['考据党', '共鸣党', '爽感党', '收藏党', '实用党', '围观党'], minQ: 28, maxQ: 30, playful: false },
  friend: { names: ['召集人', '树洞', '救场员', '吐槽官', '边界者', '长伴者'], minQ: 28, maxQ: 30, playful: false },
  ai: { names: ['指令师', '迭代客', '方案派', '开跑派', '审稿官', '实验家'], minQ: 28, maxQ: 30, playful: false },
}

const errors: string[] = []
const fail = (message: string) => errors.push(message)

const charCount = (text: string) => Array.from(text).length
const isHan = (text: string) => /^[\u4e00-\u9fff]{2,4}$/.test(text)

const randomAnswers = (test: TestConfig): Answers => {
  const answers: Answers = {}
  for (const question of test.questions) {
    answers[question.id] = Math.floor(Math.random() * question.options.length)
  }
  return answers
}

if (tests.length !== 18) fail(`测试数量应为 18，实际 ${tests.length}`)
if (new Set(tests.map((test) => test.id)).size !== tests.length) fail('测试 id 有重复')

for (const test of tests) {
  const expected = EXPECTED[test.id]
  if (!expected) {
    fail(`多余或未登记的测试：${test.id}`)
    continue
  }

  if (!groupMeta[test.group]) fail(`${test.id} 的分组 ${test.group} 未定义`)
  if (test.questions.length < 28 || test.questions.length > 32) {
    fail(`${test.id} 题量为 ${test.questions.length}，应在 28-32 之间`)
  }
  if (test.questions.length < expected.minQ || test.questions.length > expected.maxQ) {
    fail(`${test.id} 题量为 ${test.questions.length}，期望 ${expected.minQ}-${expected.maxQ}`)
  }
  if (test.types.length < 4 || test.types.length > 7) fail(`${test.id} 类型数为 ${test.types.length}，应为 4-7`)
  if (test.dimensions.length < 4 || test.dimensions.length > 7) {
    fail(`${test.id} 维度数为 ${test.dimensions.length}，应为 4-7`)
  }
  if (test.types.length !== test.dimensions.length) {
    fail(`${test.id} 类型与维度数量不一致`)
  }
  if (test.playful !== expected.playful) fail(`${test.id} playful 标记错误`)

  const names = test.types.map((type) => type.name)
  if (JSON.stringify(names) !== JSON.stringify(expected.names)) {
    fail(`${test.id} 类型顺序/名称与保留表不一致：${names.join('、')}`)
  }

  for (const type of test.types) {
    if (!isHan(type.name)) fail(`${test.id}.${type.id} 名称「${type.name}」不是 2-4 个汉字`)
    const len = charCount(type.explanation)
    if (len < 15 || len > 25) fail(`${test.id}.${type.id} 解释长度 ${len}，应为 15-25 字：${type.explanation}`)
    if (!type.plus || !type.minus) fail(`${test.id}.${type.id} 缺少优势或注意点`)
    if (!type.tips) fail(`${test.id}.${type.id} 缺少该类型专属建议`)
    if (type.tips) {
      for (const key of ['relation', 'work', 'life'] as const) {
        if (type.tips[key].trim().length < 10) fail(`${test.id}.${type.id} 的 ${key} 建议过短`)
      }
    }
    const dim = test.dimensions.find((item) => item.id === type.id)
    if (!dim) fail(`${test.id}.${type.id} 没有对应维度`)
    if (dim && dim.label.length > 6) fail(`${test.id}.${type.id} 维度标签过长：${dim.label}`)
  }

  for (const dim of test.dimensions) {
    if (!test.types.some((type) => type.id === dim.id)) fail(`${test.id} 维度 ${dim.id} 没有对应类型`)
    const used = test.questions.some((question) =>
      question.options.some((option) => (option.scores[dim.id] ?? 0) > 0),
    )
    if (!used) fail(`${test.id} 维度 ${dim.id} 没有任何选项加分`)
  }

  const seenQuestions = new Set<string>()
  const seenOptions = new Set<string>()
  for (const question of test.questions) {
    if (seenQuestions.has(question.id)) fail(`${test.id} 题目 id 重复：${question.id}`)
    seenQuestions.add(question.id)
    if (question.options.length !== 4) fail(`${test.id}.${question.id} 选项数为 ${question.options.length}`)
    if (charCount(question.text) < 6) fail(`${test.id}.${question.id} 题干过短`)
    for (const option of question.options) {
      if (seenOptions.has(`${test.id}.${question.id}.${option.id}`)) fail(`${test.id} 选项 id 重复`)
      seenOptions.add(`${test.id}.${question.id}.${option.id}`)
      if (!option.text.trim()) fail(`${test.id}.${question.id}.${option.id} 选项为空`)
      const keys = Object.keys(option.scores)
      if (keys.length === 0) fail(`${test.id}.${question.id}.${option.id} 没有任何维度分值`)
      for (const key of keys) {
        if (!test.dimensions.some((dim) => dim.id === key)) {
          fail(`${test.id}.${question.id}.${option.id} 使用了外部维度 ${key}`)
        }
      }
    }
  }

  for (const type of test.types) {
    const hits = test.questions.filter((question) =>
      question.options.some((option) => (option.scores[type.id] ?? 0) >= 3),
    ).length
    if (hits < 2) fail(`${test.id}.${type.id} 只有 ${hits} 个高相关选项，结果可能不可达`)
  }

  const allFirst: Answers = {}
  test.questions.forEach((question) => {
    allFirst[question.id] = 0
  })
  const first = scoreTest(test, allFirst)
  if (!test.types.some((type) => type.id === first.type.id)) fail(`${test.id} 全选同一项未得到本测试类型`)

  const repeat = scoreTest(test, allFirst)
  if (repeat.type.id !== first.type.id) fail(`${test.id} 计分不稳定`)

  const randomTypes = new Set<string>()
  for (let i = 0; i < 400; i += 1) {
    randomTypes.add(scoreTest(test, randomAnswers(test)).type.id)
  }
  if (randomTypes.size < Math.min(4, test.types.length)) {
    fail(`${test.id} 400 次随机只出现 ${randomTypes.size} 种结果，区分度不足`)
  }
  if (randomTypes.size < test.types.length - 1) {
    fail(`${test.id} 随机结果只覆盖 ${randomTypes.size}/${test.types.length} 种类型`)
  }

  const sum = first.dims.reduce((acc, item) => acc + item.score, 0)
  if (sum <= 0) fail(`${test.id} 总分为 0`)
  if (first.match < 10 || first.match > 100) fail(`${test.id} 匹配度异常：${first.match}`)
}

const playfulNames = tests.filter((test) => test.playful).map((test) => test.id)
const expectedPlayful = ['breakup', 'seven', 'dark', 'cat', 'dog', 'literary']
if (JSON.stringify(playfulNames) !== JSON.stringify(expectedPlayful)) {
  fail(`娱乐化场景标记应为 ${expectedPlayful.join(',')}，实际 ${playfulNames.join(',')}`)
}

const totalQuestions = tests.reduce((sum, test) => sum + test.questions.length, 0)
const totalTypes = tests.reduce((sum, test) => sum + test.types.length, 0)

if (errors.length > 0) {
  console.error(`校验失败，共 ${errors.length} 项：`)
  errors.slice(0, 80).forEach((error) => console.error(` - ${error}`))
  if (errors.length > 80) console.error(` ... 其余 ${errors.length - 80} 项省略`)
  process.exit(1)
}

console.log('校验通过')
console.log(`- 独立测试：${tests.length} 个（${Object.keys(groupMeta).length} 个分组）`)
console.log(`- 题目总数：${totalQuestions} 题，每题 4 个选项`)
console.log(`- 类型总数：${totalTypes} 个`)
console.log(`- 题量区间：${Math.min(...tests.map((item) => item.questions.length))}-${Math.max(...tests.map((item) => item.questions.length))}`)
console.log('- 每个测试维度与类型一一对应，同分按类型顺序兜底')
console.log('- 解释长度、命名、可达性、随机区分度、结果可复现均通过')
