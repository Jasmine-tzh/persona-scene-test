# 人格切片 · 18 个独立人格测试

一个纯前端的「人格测试大厅」。首页并列展示 18 个场景测试，你选一个进入它专属的题库，答完只得到该场景的独立结果。**所有测试相互独立：不合并分数、不生成跨场景综合人格、不出现其他场景的类型。**

- 线上地址：https://jasmine-tzh.github.io/persona-scene-test/
- 代码仓库：https://github.com/Jasmine-tzh/persona-scene-test

结果类型全部原创，不使用 MBTI 四字母代码，不与 MBTI 类型同名；不做心理诊断、医学建议或人格定论。

## 技术栈

- React 19 + Vite 7 + TypeScript（strict）
- Tailwind CSS v4（`@tailwindcss/vite`），主题与组件样式集中在 `src/index.css`
- 纯前端：无后端、无账号、无埋点；进度与结果只写入本机 `localStorage`

## 本地运行

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # tsc --noEmit + vite build，产物在 dist/
npm run preview    # 预览构建产物
npm run validate   # 校验 18 个测试的题库、维度、可达性、计分稳定性
```

Node 版本要求 ≥ 20。

## 产品结构

首页是「测试大厅」：

- 18 张测试卡片，支持按 核心画像 / 关系场景 / 娱乐倾向 / 生活场景 四组筛选
- 卡片显示分组、标题、一句话说明、题量、预计用时、最近结果、开始/继续入口
- 没有「一键开始全部测试」；每张卡片只进入它自己的测试
- 最近结果按测试并列记录，不做合并、不做总人格

测试页一次一题，有进度条、题号、场景标签；选择后自动下一题，支持上一题、保存退出、键盘 1–4 作答。

结果页只展示当前测试：

- 当前场景类型名 + 一句话解释（默认一行，点击卡片或「?」展开）
- 当前测试的维度雷达图 + 倾向进度条
- 本测试内的倾向排序卡片（前三）
- 优势、注意点、相处 / 工作学习 / 生活建议
- 分享文案（只含当前场景与当前类型名称）
- 重新测试（只重置本测试）、返回大厅
- 隐私说明与免责声明

## 18 个独立测试

| 分组 | 测试 | 题量 | 类型数 |
| --- | --- | --- | --- |
| 核心画像 | 学习工作人格 | 10 | 6 |
| 核心画像 | 恋爱依恋倾向 | 10 | 5 |
| 核心画像 | 压力应对人格 | 10 | 6 |
| 关系场景 | 恋爱中角色 | 8 | 6 |
| 关系场景 | 分手后倾向 | 8 | 6 |
| 关系场景 | 朋友角色 | 8 | 6 |
| 关系场景 | 冲突处理人格 | 8 | 6 |
| 娱乐倾向 | 七宗罪娱乐化倾向 | 8 | 7 |
| 娱乐倾向 | 黑暗人格娱乐化倾向 | 8 | 6 |
| 娱乐倾向 | 动物塑·猫系 | 8 | 5 |
| 娱乐倾向 | 动物塑·犬系 | 8 | 5 |
| 娱乐倾向 | 文学小说角色原型 | 8 | 6 |
| 生活场景 | 旅行人格 | 8 | 6 |
| 生活场景 | 群聊/社交人格 | 8 | 6 |
| 生活场景 | 消费决策人格 | 8 | 6 |
| 生活场景 | 内容审美/消费人格 | 8 | 6 |
| 生活场景 | 时间管理人格 | 8 | 6 |
| 生活场景 | AI 协作人格 | 8 | 6 |

共 150 道题，每题 4 个日常口语选项；每个测试 4–7 个维度，维度与类型一一对应。

## 计分规则

- 每个选项只给**本测试内**的维度加分，绝不跨测试累加
- 结果 = 本测试维度得分最高的类型
- 同分按 `types` 数组的预设顺序取第一个，保证结果稳定可复现
- 匹配度 = 最高类型得分 / 本测试总分
- 维度图百分比 = 该维度得分 / 本测试最高维度得分
- 不做任何跨场景加权、拼接或综合命名

## 数据结构

```ts
TestConfig = {
  id, group, title, displayName, tagline, intro,
  artistic, playful, estimatedMinutes,
  types,        // { id, name, explanation, plus, minus, artistic }
  dimensions,   // { id, label, hint }
  questions,    // { id, text, options: [{ id, text, scores }] }
  advice,       // { relation, work, life }
}
```

- `src/data/tests/*.ts`：18 个测试各自一份完整配置（题库、类型、维度、建议）
- `src/data/tests/index.ts`：注册表、分组元信息、按 id 查询
- `src/lib/scoring.ts`：单测试计分、结果重建、分享文案
- `src/lib/storage.ts`：每测试独立的进度与结果存取
- `src/pages/Home.tsx`、`Quiz.tsx`、`Result.tsx`：大厅、答题、结果
- `src/components/TestCard.tsx`、`DimensionChart.tsx`：测试卡片与维度雷达

## 本地存储键

- 进度：`persona-scene-test:progress:<testId>`
- 最近结果：`persona-scene-test:result:<testId>`
- 结果索引（大厅展示）：`persona-scene-test:history:v1`

刷新只恢复当前测试的进度；重新测试只清除当前测试的进度与结果；返回大厅不会删除其他测试的记录。

## 目录结构

```text
persona-scene-test/
├─ index.html
├─ vite.config.ts            # base: './'，适配 GitHub Pages 子路径
├─ tsconfig.json
├─ package.json
├─ scripts/
│  └─ validate.ts            # 18 测试题库/维度/计分自检
├─ .github/workflows/deploy.yml
└─ src/
   ├─ main.tsx
   ├─ App.tsx                # hash 路由：#/ 、#/test/<id> 、#/result/<id>
   ├─ index.css
   ├─ components/
   │  ├─ TestCard.tsx
   │  └─ DimensionChart.tsx
   ├─ data/
   │  ├─ types.ts
   │  ├─ builder.ts
   │  └─ tests/               # 18 份独立测试配置 + index.ts
   ├─ lib/
   │  ├─ scoring.ts
   │  ├─ storage.ts
   │  └─ clipboard.ts
   └─ pages/
      ├─ Home.tsx
      ├─ Quiz.tsx
      └─ Result.tsx
```

## 校验脚本覆盖内容

`npm run validate` 会检查：

- 18 个测试、4 个分组、分组内题量与类型数量
- 每测试 8–12 题（核心 10 题）、每题恰好 4 个选项
- 每测试 4–7 个维度，且与类型一一对应
- 每个类型至少有 2 个高相关选项，结果可达
- 解释 15–25 字、名称 2–4 汉字、娱乐化标记正确
- 全选同一项、重复计分结果稳定；400 次随机答题有足够区分度

## 部署

仓库推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并发布到 GitHub Pages：

1. `npm ci`
2. `npm run build`
3. 上传 `dist` 并部署 Pages

`vite.config.ts` 使用 `base: './'`，因此子路径部署无需改配置。若改用 Vercel/Netlify，构建命令 `npm run build`、输出目录 `dist` 即可。

## 隐私与免责

网站纯前端运行，不收集、不上传答题内容；进度和结果只存在本机 `localStorage`，清除浏览器数据即可删除。所有测试仅供娱乐和自我探索，不构成心理诊断、医学建议或人格定论。七宗罪、黑暗人格、动物塑、分手后倾向等场景均为娱乐化表达。

## 后续扩展

- 新增测试：在 `src/data/tests/` 增加一个 `TestConfig` 文件并注册到 `index.ts` 即可
- 新增维度/类型：保持维度 id 与类型 id 一一对应，计分与雷达图会自动适配
- 可扩展：结果图片分享、题目随机顺序、更多分组筛选、导出本地记录
