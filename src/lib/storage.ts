import type { Answers } from '../data/types'

const PROGRESS_KEY = 'persona-scene-test:progress:v1'
const HISTORY_KEY = 'persona-scene-test:history:v1'
const LAST_KEY = 'persona-scene-test:last-answers:v1'

export interface Progress {
  answers: Answers
  index: number
  startedAt: number
  updatedAt: number
}

export interface HistoryEntry {
  id: string
  createdAt: number
  compositeName: string
  answers: Answers
}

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
    const probe = '__pst_probe__'
    window.localStorage.setItem(probe, '1')
    window.localStorage.removeItem(probe)
    return window.localStorage
  } catch {
    return null
  }
}

export const loadProgress = (): Progress | null => {
  const store = storage()
  if (!store) return null
  const data = safeParse<Progress>(store.getItem(PROGRESS_KEY))
  if (!data || typeof data !== 'object' || !data.answers) return null
  if (Object.keys(data.answers).length === 0) return null
  return data
}

export const saveProgress = (answers: Answers, index: number, startedAt: number) => {
  const store = storage()
  if (!store) return
  const payload: Progress = { answers, index, startedAt, updatedAt: Date.now() }
  store.setItem(PROGRESS_KEY, JSON.stringify(payload))
}

export const clearProgress = () => {
  storage()?.removeItem(PROGRESS_KEY)
}

export const saveLastAnswers = (answers: Answers) => {
  storage()?.setItem(LAST_KEY, JSON.stringify(answers))
}

export const loadLastAnswers = (): Answers | null => {
  const store = storage()
  if (!store) return null
  const data = safeParse<Answers>(store.getItem(LAST_KEY))
  if (!data || Object.keys(data).length === 0) return null
  return data
}

export const loadHistory = (): HistoryEntry[] => {
  const store = storage()
  if (!store) return []
  const data = safeParse<HistoryEntry[]>(store.getItem(HISTORY_KEY))
  if (!Array.isArray(data)) return []
  return data.slice(0, 6)
}

export const pushHistory = (entry: HistoryEntry) => {
  const store = storage()
  if (!store) return
  const next = [entry, ...loadHistory().filter((item) => item.id !== entry.id)].slice(0, 6)
  store.setItem(HISTORY_KEY, JSON.stringify(next))
}

export const clearHistory = () => {
  storage()?.removeItem(HISTORY_KEY)
}
