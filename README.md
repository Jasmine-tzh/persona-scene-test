# 人格切片 · Persona Scene Test

一个纯前端的多场景人格测试网站。18 个贴近日常的场景（学习工作、恋爱、压力、旅行、群聊、消费……），63 道生活化选择题，生成「综合人格画像 + 分组场景卡片 + 六维雷达 + 解读与建议 + 分享文案」。

结果类型全部原创，不使用 MBTI 四字母代码，也不与 MBTI 类型同名；不做心理诊断、医学建议或人格定论。

- 线上地址：https://jasmine-tzh.github.io/persona-scene-test/
- 代码仓库：https://github.com/Jasmine-tzh/persona-scene-test

## 技术栈

- React 19 + Vite 7 + TypeScript
- Tailwind CSS v4（`@tailwindcss/vite`），页面主题样式在 `src/index.css`
- 纯前端：无后端、无账号、无统计；进度与历史只写入 `localStorage`

## 本地运行

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # tsc --noEmit + vite build，产物在 dist/
npm run preview    # 预览构建产物
npm run validate   # 校验题库覆盖率、计分稳定性、命名规则
```

Node 版本要求 ≥ 20。

## 目录结构

```text
persona-scene-test/
├─ index.html
├─ vite.config.ts
├─ tsconfig.json
├─ package.json
├─ scripts/
│  └─ validate.ts          # 题库与计分自检脚本
└─ src/
   ├─ main.tsx
   ├─ App.tsx              # 页面路由（hash：#/ 、#/quiz 、#/result）与状态
   ├─ index.css            # 设计系统：渐变、卡片、雷达、动效
   ├─ data/
   │  ├─ types.ts          # Scene / ProfileType / Question / Result 类型
   │  ├─ scenes.ts         # 18 个场景、107 个类型的名称、解释、六维值
   │  └─ questions.ts      # 63 道题，每题 4 个口语化选项与多场景分值映射
   ├─ lib/
   │  ├─ scoring.ts        # 计分、同分兜底、组合名、六维、分享文案
   │  └─ storage.ts        # localStorage：进度、最近结果、历史
   └─ components/
      ├─ HomePage.tsx
      ├─ QuizPage.tsx      # 一次一题、自动下一题、上一题、键盘 1–4
      ├─ ResultPage.tsx    # 综合画像、雷达、分组卡片、建议、分享
      ├─ SceneCard.tsx     # 名称 + 小字解释（可展开）+ 匹配度 + 建议
      └─ RadarChart.tsx    # SVG 六维雷达
```

## 数据模型

每个场景类型统一为：

```ts
{ id, name, explanation, artistic }
// id: 'study.rush'（全局唯一）
// name: 2–4 字显示名，结果卡片标题只显示它
// explanation: 15–25 字一句话解释，卡片名下方小字展示
// artistic: 是否经过艺术化命名
```

题目选项的分值映射可以同时影响多个场景、多个类型：

```ts
{
  label: '直接开干，冲刺到最后',
  scores: { 'study.rush': 2, 'time.last': 1 }
}
```

## 计分规则

1. 汇总每个场景下所有类型的得分；
2. 取最高分类型作为该场景结果；同分时按类型在 `scenes.ts` 中的定义顺序兜底，保证同一份答案永远得到同一结果；
3. `匹配度 = 该类型得分 / 该场景总分`，用于卡片进度条与前三分排名；
4. 综合人格名由核心场景（学习工作、压力应对、时间管理、AI 协作）的最高类型词根拼接，如「疾冲拆局重置型」，总长 ≤ 8 字；
5. 六维倾向由所选类型的向量按匹配度加权汇总，映射到 0–100 用于雷达图。

## 隐私

- 不收集任何用户数据，不上传答题结果；
- 答题进度、最近结果、历史记录只保存在当前浏览器 `localStorage`；
- 首页与结果页均有隐私与免责声明。

## 部署

### GitHub Pages（需要公开仓库）

1. `npm run build`；
2. 将 `dist/` 发布到 Pages 分支，或使用 GitHub Actions；
3. `vite.config.ts` 已设置 `base: './'`，静态托管在子路径下也能正常加载。

### Vercel / Netlify（可用私有仓库）

- Vercel：导入 GitHub 仓库，Framework 选 Vite，Build Command `npm run build`，Output `dist`；
- Netlify：Build `npm run build`，Publish `dist`。

## 扩展方式

- 新增场景：在 `src/data/scenes.ts` 里加一个 `Scene`（4–6 个类型），并在 `GROUPS` / 分组 ID 常量里登记；
- 新增题目：在 `src/data/questions.ts` 里追加 `q(...)`，选项 `scores` 指向已存在的类型 id；
- 改完执行 `npm run validate && npm run build`，脚本会检查题量、选项数、类型覆盖、解释长度和结果稳定性。

## 免责声明

本测试仅供娱乐和自我探索，不构成心理诊断、医学建议或人格定论。七宗罪、黑暗人格、动物塑、分手后等场景为娱乐化表达，不代表道德评价，也不存在类型优劣。
