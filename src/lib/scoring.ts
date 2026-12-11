import type { Answers, TestConfig, TestResult, TypeScore } from '../data/types'

/** 每个维度在整套题里最多能拿到多少分，用来消除“某些类型题少”的偏差 */
function buildCapacity(test: TestConfig): Record<string, number> {
  const capacity: Record<string, number> = {}
  for (const dim of test.dimensions) capacity[dim.id] = 0
  for (const question of test.questions) {
    for (const option of question.options) {
      for (const [dimId, value] of Object.entries(option.scores)) {
        if (dimId in capacity) capacity[dimId] += value
      }
    }
  }
  return capacity
}

function buildFromTotals(test: TestConfig, totals: Record<string, number>): TestResult {
  const capacity = buildCapacity(test)
  const normalized = test.types.map((type, orderIndex) => ({
    type,
    orderIndex,
    value: capacity[type.id] > 0 ? (totals[type.id] ?? 0) / capacity[type.id] : 0,
  }))

  const sorted = [...normalized].sort((a, b) => {
    if (b.value !== a.value) return b.value - a.value
    return a.orderIndex - b.orderIndex
  })
  const topValue = Math.max(sorted[0].value, 0.0001)
  const sum = normalized.reduce((acc, item) => acc + item.value, 0)

  const dims = test.dimensions.map((dim) => ({
    dim,
    score: Math.round((normalized.find((item) => item.type.id === dim.id)?.value ?? 0) * 100),
    percent: Math.round(
      ((normalized.find((item) => item.type.id === dim.id)?.value ?? 0) / topValue) * 100,
    ),
  }))

  const ranking: TypeScore[] = normalized.map((item) => ({
    type: item.type,
    score: Math.round(item.value * 100),
    share: sum > 0 ? Math.round((item.value / sum) * 100) : 0,
  }))
  const rankingSorted = [...ranking].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return test.types.findIndex((x) => x.id === a.type.id) - test.types.findIndex((x) => x.id === b.type.id)
  })

  return {
    test,
    type: sorted[0].type,
    dims,
    ranking: rankingSorted,
    totals,
    match: sum > 0 ? Math.round((sorted[0].value / sum) * 100) : 0,
  }
}

/** 只累加当前测试内的维度，不做任何跨测试合并；每个维度按自身满分归一化 */
export function scoreTest(test: TestConfig, answers: Answers): TestResult {
  const totals: Record<string, number> = {}
  for (const dim of test.dimensions) totals[dim.id] = 0

  for (const question of test.questions) {
    const picked = answers[question.id]
    if (picked === undefined) continue
    const option = question.options[picked]
    if (!option) continue
    for (const [dimId, value] of Object.entries(option.scores)) {
      if (dimId in totals) totals[dimId] += value
    }
  }

  return buildFromTotals(test, totals)
}

export function resultFromScores(test: TestConfig, scores: Record<string, number>): TestResult {
  return buildFromTotals(test, scores)
}

export function formatShareText(test: TestConfig, typeName: string): string {
  return `我在「${test.displayName}」里的结果是「${typeName}」。#映境`
}
