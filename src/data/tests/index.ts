import type { TestConfig, TestGroup } from '../types'
import { studyTest } from './study'
import { loveAttachTest } from './loveAttach'
import { stressTest } from './stress'
import { loveRoleTest } from './loveRole'
import { breakupTest } from './breakup'
import { friendTest } from './friend'
import { conflictTest } from './conflict'
import { sevenTest } from './seven'
import { darkTest } from './dark'
import { catTest } from './cat'
import { dogTest } from './dog'
import { literaryTest } from './literary'
import { travelTest } from './travel'
import { groupChatTest } from './groupChat'
import { consumeTest } from './consume'
import { contentTest } from './content'
import { timeTest } from './time'
import { aiTest } from './ai'

export const groupMeta: Record<TestGroup, { title: string; hint: string }> = {
  core: { title: '核心画像', hint: '先看看自己怎么扛事、怎么靠近人' },
  relation: { title: '关系场景', hint: '亲密关系、朋友与冲突里的你' },
  fun: { title: '娱乐倾向', hint: '轻松一点，只当自我探索' },
  life: { title: '生活场景', hint: '旅行、群聊、消费与日常选择' },
}

export const groupOrder: TestGroup[] = ['core', 'relation', 'fun', 'life']

/** 顺序即大厅展示顺序，也决定同分兜底之外的测试优先级 */
export const tests: TestConfig[] = [
  studyTest,
  loveAttachTest,
  stressTest,
  loveRoleTest,
  breakupTest,
  friendTest,
  conflictTest,
  sevenTest,
  darkTest,
  catTest,
  dogTest,
  literaryTest,
  travelTest,
  groupChatTest,
  consumeTest,
  contentTest,
  timeTest,
  aiTest,
]

export const testById = new Map(tests.map((item) => [item.id, item]))

export function getTest(id: string | undefined): TestConfig | undefined {
  return id ? testById.get(id) : undefined
}

export function testsByGroup(group: TestGroup): TestConfig[] {
  return tests.filter((item) => item.group === group)
}
