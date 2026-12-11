import type { Advice, Dimension, Option, Question, TestType } from './types'

export const t = (
  id: string,
  name: string,
  explanation: string,
  plus: string,
  minus: string,
  artistic = false,
  tips?: Advice,
): TestType => ({ id, name, explanation, plus, minus, artistic, tips })

export const d = (id: string, label: string, hint: string): Dimension => ({ id, label, hint })

export const o = (id: string, text: string, scores: Record<string, number>): Option => ({
  id,
  text,
  scores,
})

export const q = (id: string, text: string, options: Option[]): Question => ({ id, text, options })
