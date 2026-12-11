import type { TestConfig } from '../types'
import { d, o, q, t } from '../builder'

export const aiTest: TestConfig = {
  id: 'ai',
  group: 'life',
  title: 'AI 协作人格',
  displayName: 'AI 协作人格测试',
  tagline: '把任务交给 AI 时，你是哪种搭档',
  intro: '从写需求、改结果到多模型对比，看你的 AI 协作习惯。',
  artistic: false,
  playful: false,
  estimatedMinutes: 3,
  types: [
    t('commander', '指令师', '习惯把要求写得很精确，一次说清再让它做。', '需求清楚，返工少', '要求太细，可能限制它的发挥'),
    t('iterater', '迭代客', '边聊边改，靠一轮轮对话磨出结果。', '会打磨，结果更贴自己的意思', '来回太多，时间悄悄溜走'),
    t('planner', '方案派', '先看方案和思路，确认方向再动手。', '方向感强，不容易跑偏', '方案看太多，迟迟不开始'),
    t('runner', '开跑派', '不太多想，先让它跑起来再边跑边看。', '启动快，能迅速拿到第一版', '方向错了，跑得越快越费'),
    t('reviewer', '审稿官', '会检查修正，对细节和事实不放心。', '质量把关严，交付更可靠', '查得太细，容易陷进小问题'),
    t('experimenter', '实验家', '喜欢多试多比，用不同版本找最优解。', '探索欲强，常能找到意外的好结果', '试得太多，反而难收口'),
  ],
  dimensions: [
    d('commander', '指令', '需求写得精确'),
    d('iterater', '迭代', '边聊边改'),
    d('planner', '方案', '先看思路'),
    d('runner', '开跑', '先跑起来'),
    d('reviewer', '审稿', '检查修正'),
    d('experimenter', '实验', '多试多比'),
  ],
  questions: [
    q('q1', '让 AI 帮你写东西，你通常：', [
      o('a', '把格式、字数、风格一次写清', { commander: 3 }),
      o('b', '先聊几轮，边看边改', { iterater: 3 }),
      o('c', '先让它给几个方案再选', { planner: 3 }),
      o('d', '直接说个大概，先让它写', { runner: 3 }),
    ]),
    q('q2', '它给的结果不对，你会：', [
      o('a', '指出具体问题，让它重写', { reviewer: 3 }),
      o('b', '换个说法再试一次', { iterater: 3 }),
      o('c', '多开几个版本对比', { experimenter: 3 }),
      o('d', '自己改，懒得再解释', { reviewer: 1, runner: 2 }),
    ]),
    q('q3', '你用 AI 更接近哪种方式：', [
      o('a', '一次把需求说清', { commander: 3 }),
      o('b', '先看它的方案再决定', { planner: 3 }),
      o('c', '同时开几个对比', { experimenter: 3 }),
      o('d', '每一步都检查一遍', { reviewer: 3 }),
    ]),
    q('q4', '一个比较长的任务，你会：', [
      o('a', '先拆步骤，分阶段交给它', { commander: 2, planner: 1 }),
      o('b', '边做边调，不一次定死', { iterater: 3 }),
      o('c', '先让它做个小样试试', { experimenter: 3 }),
      o('d', '一口气跑完，再看结果', { runner: 3 }),
    ]),
    q('q5', '你更信任哪一种产出：', [
      o('a', '自己写清需求后得到的', { commander: 3 }),
      o('b', '反复打磨过几轮的', { iterater: 2 }),
      o('c', '多个方案里选出来的', { planner: 3 }),
      o('d', '多次实验后稳定的', { experimenter: 3 }),
    ]),
    q('q6', 'AI 说了一段很有道理但你不确定的话，你会：', [
      o('a', '找来源核对', { reviewer: 4 }),
      o('b', '让它换个说法再讲一遍', { iterater: 2 }),
      o('c', '再问另一个模型对比', { experimenter: 3 }),
      o('d', '先用着，之后再说', { runner: 2 }),
    ]),
    q('q7', '写报告或论文时，你会：', [
      o('a', '先列提纲，再分段让它写', { planner: 3 }),
      o('b', '先让它出整篇草稿', { runner: 3 }),
      o('c', '逐段改，直到像自己写的', { iterater: 3 }),
      o('d', '最后统一检查事实和格式', { reviewer: 3 }),
    ]),
    q('q8', '用 AI 时你最怕：', [
      o('a', '自己需求没说清', { commander: 3 }),
      o('b', '反复改一直没完', { iterater: 3 }),
      o('c', '方向从一开始就错', { planner: 3 }),
      o('d', '细节和事实出错', { reviewer: 3 }),
    ]),
  ],
  advice: {
    relation: '别把和 AI 的沟通习惯带进人际关系，人不是靠一句指令就能改的。',
    work: '把需求、方案、验收分开，你的 AI 协作会更快也更稳。',
    life: '让 AI 处理重复劳动，把省下的时间留给真正想做的事。',
  },
}
