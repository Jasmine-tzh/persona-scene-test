import type { Answers, StoredResult } from '../data/types'

const PREFIX = 'persona-scene-test'
const SCHEMA = 'v2'
const HISTORY_KEY = `${PREFIX}:history:${SCHEMA}`

export interface Progress {
  answers: Answers
  index: number
  startedAt: number
  updatedAt: number
}

export interface HistoryEntry {
  testId: string
  testTitle: string
  typeName: string
  answeredAt: number
}

const progressKey = (testId: string) => `${PREFIX}:progress:${SCHEMA}:${testId}`
const resultKey = (testId: string) => `${PREFIX}:result:${SCHEMA}:${testId}`

const safeParse = <T,>(raw: string | null): T | null => {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

const storage = (): Storage | null => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    return window.localStorage
  } catch {
    return null
  }
}

export function loadProgress(testId: string): Progress | null {
  const store = storage()
  if (!store) return null
  const parsed = safeParse<Progress>(store.getItem(progressKey(testId)))
  if (!parsed || !parsed.answers || typeof parsed.index !== 'number') return null
  if (parsed.index < 0) return null
  return parsed
}

export function saveProgress(testId: string, progress: Progress): void {
  const store = storage()
  if (!store) return
  store.setItem(progressKey(testId), JSON.stringify(progress))
}

export function clearProgress(testId: string): void {
  const store = storage()
  if (!store) return
  store.removeItem(progressKey(testId))
}

export function loadResult(testId: string): StoredResult | null {
  const store = storage()
  if (!store) return null
  const parsed = safeParse<StoredResult>(store.getItem(resultKey(testId)))
  if (!parsed || parsed.testId !== testId || !parsed.typeId) return null
  return parsed
}

export function saveResult(result: StoredResult, testTitle: string, typeName: string): void {
  const store = storage()
  if (!store) return
  store.setItem(resultKey(result.testId), JSON.stringify(result))
  const history = loadHistory()
  const next: HistoryEntry[] = [
    { testId: result.testId, testTitle, typeName, answeredAt: result.answeredAt },
    ...history.filter((item) => item.testId !== result.testId),
  ].slice(0, 8)
  store.setItem(HISTORY_KEY, JSON.stringify(next))
}

export function clearResult(testId: string): void {
  const store = storage()
  if (!store) return
  store.removeItem(resultKey(testId))
  const history = loadHistory().filter((item) => item.testId !== testId)
  store.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function loadHistory(): HistoryEntry[] {
  const store = storage()
  if (!store) return []
  const parsed = safeParse<HistoryEntry[]>(store.getItem(HISTORY_KEY))
  if (!Array.isArray(parsed)) return []
  return parsed.filter((item) => item && typeof item.testId === 'string')
}

export function clearAll(): void {
  const store = storage()
  if (!store) return
  const keys: string[] = []
  for (let i = 0; i < store.length; i += 1) {
    const key = store.key(i)
    if (key && key.startsWith(PREFIX)) keys.push(key)
  }
  keys.forEach((key) => store.removeItem(key))
}
