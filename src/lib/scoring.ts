import type { Answers, TestConfig, TestResult, TypeScore } from '../data/types'

function buildFromTotals(test: TestConfig, totals: Record<string, number>): TestResult {
  const typed = test.types.map((type, orderIndex) => ({
    type,
    orderIndex,
    score: totals[type.id] ?? 0,
  }))

  const total = typed.reduce((sum, item) => sum + item.score, 0)
  const sorted = [...typed].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return a.orderIndex - b.orderIndex
  })
  const topScore = Math.max(sorted[0].score, 1)

  const dims = test.dimensions.map((dim) => ({
    dim,
    score: totals[dim.id] ?? 0,
    percent: Math.round(((totals[dim.id] ?? 0) / topScore) * 100),
  }))

  const ranking: TypeScore[] = typed.map((item) => ({
    type: item.type,
    score: item.score,
    share: total > 0 ? Math.round((item.score / total) * 100) : 0,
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
    match: total > 0 ? Math.round((sorted[0].score / total) * 100) : 0,
  }
}

/** 只累加当前测试内的维度，不做任何跨测试合并 */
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
  return `我在「${test.displayName}」里的结果是「${typeName}」。每个测试各自独立，#人格切片 只做自我探索。`
}
