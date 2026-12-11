# 映境 · 多场景自我探索

「映境」是一个纯前端的多场景自我探索站点。首页列出 18 条探索路径，你选一条进入它专属的题库，答完只看这一条路径的结果。**每条路径相互独立：不合并分数、不生成跨场景综合人格、不出现其他路径的类型。**

- 线上地址：https://jasmine-tzh.github.io/persona-scene-test/
- 代码仓库：https://github.com/Jasmine-tzh/persona-scene-test

结果类型全部原创，不使用四字母类型代码；不做心理诊断、医学建议或人格定论。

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
npm run validate   # 校验 18 套题库、维度、可达性、计分稳定性
```

Node 版本要求 ≥ 20。

## 产品结构

首页是探索入口：

- 18 张路径卡片，支持按 核心画像 / 关系场景 / 娱乐倾向 / 生活场景 四组筛选
- 卡片显示分组、标题、一句话说明、题量、预计用时、最近结果、开始/继续入口
- 没有「一键开始全部测试」；每张卡片只进入它自己的题库
- 最近结果按测试并列记录，不做合并、不做总人格

答题页一次一题，有进度条、题号、场景标签；选择后自动下一题，支持上一题、保存退出、键盘 1–4 作答。

结果页只展示当前这一条路径：

- 当前类型名 + 一句话解释（默认收起，点击卡片或「?」展开）
- 当前测试的维度雷达图 + 倾向进度条
- 本测试内的倾向排序卡片（前三）
- 优势、注意点，以及该类型专属的相处 / 工作学习 / 生活建议
- 分享文案（只含当前路径与当前类型名称）
- 重新探索这一项（只重置本测试）、返回探索入口
- 隐私说明与免责声明

## 18 条探索路径

| 分组 | 路径 | 题量 | 类型数 |
| --- | --- | --- | --- |
| 核心画像 | 学习工作人格 | 30 | 6 |
| 核心画像 | 恋爱依恋倾向 | 30 | 5 |
| 核心画像 | 压力应对人格 | 30 | 6 |
| 关系场景 | 恋爱中角色 | 30 | 6 |
| 关系场景 | 分手后倾向 | 30 | 6 |
| 关系场景 | 朋友角色 | 30 | 6 |
| 关系场景 | 冲突处理人格 | 30 | 6 |
| 娱乐倾向 | 七宗罪娱乐化倾向 | 30 | 7 |
| 娱乐倾向 | 黑暗人格娱乐化倾向 | 30 | 6 |
| 娱乐倾向 | 动物塑·猫系 | 30 | 5 |
| 娱乐倾向 | 动物塑·犬系 | 30 | 5 |
| 娱乐倾向 | 文学小说角色原型 | 30 | 6 |
| 生活场景 | 旅行人格 | 30 | 6 |
| 生活场景 | 群聊/社交人格 | 30 | 6 |
| 生活场景 | 消费决策人格 | 30 | 6 |
| 生活场景 | 内容审美/消费人格 | 30 | 6 |
| 生活场景 | 时间管理人格 | 30 | 6 |
| 生活场景 | AI 协作人格 | 30 | 6 |

共 540 道题，每题 4 个日常口语选项；每套 5–7 个维度，维度与类型一一对应；每个类型都有自己的一套建议文案。

## 计分规则

- 每个选项只给**本测试内**的维度加分，绝不跨测试累加
- 每个维度先按自己在这套题里的可得满分归一化，再比较，避免「某个类型题目少就永远赢不了」的偏差
- 结果 = 归一化后倾向最高的类型
- 同分按 `types` 数组的预设顺序取第一个，保证结果稳定可复现
- 匹配度 = 最高类型归一化倾向 / 全部归一化倾向之和
- 维度图百分比 = 该维度归一化倾向 / 本测试最高维度归一化倾向
- 不做任何跨场景加权、拼接或综合命名

## 数据结构

```ts
TestConfig = {
  id, group, title, displayName, tagline, intro,
  artistic, playful, estimatedMinutes,
  types,        // { id, name, explanation, plus, minus, artistic, tips }
  dimensions,   // { id, label, hint }
  questions,    // { id, text, options: [{ id, text, scores }] }
  advice,       // { relation, work, life }，类型没有专属建议时的兜底
}
```

- `src/data/tests/*.ts`：18 套独立配置（题库、类型、维度、建议）
- `src/data/tests/index.ts`：注册表、分组元信息、按 id 查询
- `src/lib/scoring.ts`：单测试计分、维度归一化、结果重建、分享文案
- `src/lib/storage.ts`：每测试独立的进度与结果存取
- `src/pages/Home.tsx`、`Quiz.tsx`、`Result.tsx`：入口、答题、结果
- `src/components/TestCard.tsx`、`DimensionChart.tsx`：路径卡片与维度雷达

## 本地存储键

- 进度：`persona-scene-test:progress:v2:<testId>`
- 最近结果：`persona-scene-test:result:v2:<testId>`
- 结果索引（入口展示）：`persona-scene-test:history:v2`

刷新只恢复当前测试的进度；重新探索只清除当前测试的进度与结果；返回入口不会删除其他测试的记录。`v2` 与上一版题库不兼容，升级后旧记录会被忽略。

## 目录结构

```text
persona-scene-test/
├─ index.html
├─ vite.config.ts            # base: './'，适配 GitHub Pages 子路径
├─ tsconfig.json
├─ package.json
├─ scripts/
│  └─ validate.ts            # 18 套题库/维度/计分自检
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
   │  └─ tests/               # 18 份独立配置 + index.ts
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

- 18 套测试、4 个分组、每套题量与类型数量
- 每套 30 题（核心三套 30 题），每题恰好 4 个选项
- 每套 4–7 个维度，且与类型一一对应
- 每个类型至少有 2 个高相关选项，结果可达
- 每个类型必须有专属建议，且每条建议不少于 10 字
- 解释 15–25 字、名称 2–4 汉字、娱乐化标记正确
- 全选同一项、重复计分结果稳定；400 次随机答题覆盖足够多的类型

## 部署

仓库推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并发布到 GitHub Pages：

1. `npm ci`
2. `npm run build`
3. 上传 `dist` 并部署 Pages

`vite.config.ts` 使用 `base: './'`，因此子路径部署无需改配置。若改用 Vercel/Netlify，构建命令 `npm run build`、输出目录 `dist` 即可。

## 隐私与免责

网站纯前端运行，不收集、不上传答题内容；进度和结果只存在本机 `localStorage`，清除浏览器数据即可删除。所有测试仅供娱乐和自我探索，不构成心理诊断、医学建议或人格定论。七宗罪、黑暗人格、动物塑、分手后倾向等场景均为娱乐化表达。

## 后续扩展

- 新增路径：在 `src/data/tests/` 增加一个 `TestConfig` 文件并注册到 `index.ts` 即可
- 新增维度/类型：保持维度 id 与类型 id 一一对应，计分与雷达图会自动适配
- 可扩展：结果图片分享、题目随机顺序、更多分组筛选、导出本地记录
