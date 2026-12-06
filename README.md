# 408 实践学习平台（408 Lab）· 栈单元原型

面向中国计算机考研 **408**（数据结构、计算机组成原理、操作系统、计算机网络）的「做中学（learn by building）」开源学习平台。核心理念：每个知识点都是一个**学习单元**，固定四层结构：

> **讲解（含考纲映射） → 可视化动画 → 代码实践（自动校验） → 考点自测**

本仓库当前是 **M1 增量 1 的可运行垂直切片**：完整打通「数据结构 · 栈」单元的端到端闭环，用于验证整体形态与交互效果。

## 快速开始（3 步）

```bash
npm install
npm run dev
```

浏览器打开终端输出的地址（默认 http://localhost:5173 ）。即为「5 分钟首个练习」路径：

1. 阅读「讲解」层，点「标记已读，进入可视化」；
2. 在「可视化」层点「播放」看入栈/出栈动画（可调速度、单步、或用键盘 Space/←/→/Home）；
3. 到「代码实践」层实现 `createStack`，点「运行判题」；
4. 全部用例通过后进入「考点自测」，提交查看得分；
5. 刷新页面，左侧进度仍在（本地 `localStorage` 持久化）。

## 已实现的能力

- ✅ 四层学习单元装配与层级导航、完成度进度条；
- ✅ 栈可视化：帧模型驱动的入栈/出栈动画，播放/暂停/单步/重置/调速、键盘操作、`aria-live` 文字状态；
- ✅ 浏览器内 JS 判题：多组用例自动校验，区分 通过 / 未通过 / 编译错误 / 运行时错误，展示「期望 vs 实际」；
- ✅ 考点自测：客观题选择、评分与解析；
- ✅ 本地进度持久化（`localStorage`）。

## 目录结构

```
.
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx              # 入口
    ├── App.tsx               # 顶部栏 + 单元页
    ├── pages/UnitPage.tsx    # 四层装配与交互（讲解/可视化/实践/自测）
    ├── components/
    │   ├── visual/           # 栈可视化：StackVisual + stackModel（帧模型）
    │   └── editor/           # 代码编辑器
    ├── viz/
    │   ├── frame.ts          # Frame / VisualModel 类型
    │   └── useAnimationPlayer.ts  # 播放内核
    ├── judge/browserJudge.ts # 浏览器内判题
    ├── progress/store.ts     # 本地进度存储
    ├── content/stackUnit.ts  # 栈单元内容（讲解/练习/自测/考纲映射）
    └── styles/global.css
```

## 与完整设计的关系（范围说明）

完整项目按 `.codeartsdoer/specs/cs408_lab/` 下的 `spec.md`（需求）、`design.md`（设计）、`tasks.md`（86 个任务）推进。本原型为其中的**增量 1**，为优先交付「可运行、可看到效果」做了如下简化，后续任务将逐步补齐：

| 完整设计 | 本原型现状 |
| --- | --- |
| pnpm workspace monorepo（packages/、platform/） | 单包 Vite 工程 |
| MDX + KaTeX 内容管线 | TSX 组件化内容 |
| CodeMirror 6 编辑器 | 原生 textarea（可聚焦、无障碍） |
| 本地守护进程 / Docker 沙箱判题 | 页面内 JS 判题（无隔离，仅演示） |
| Playwright e2e / CI / Pages 部署 | 待补齐（见 tasks T-024/T-025/T-057） |

> 说明：本项目文档口径以实际实现为准；未实现的能力不宣称可用。

## 后续路线（对接 tasks.md）

- 增量 2：补齐 ALU / FCFS / 三次握手三个单元与浏览器判题（Pyodide）；
- M0 工程化：monorepo、content-schema、CLI、CI 六门禁、GitHub Pages 部署；
- M3：C/C++ 判题与 Docker 沙箱，CPU 模拟器 / mini OS / 协议栈等硬核单元。
## 内容知识库（知识点与题库）

- `docs/syllabus/`：四门课 **408 考纲知识点全集**（354 个考点，26 章），含掌握要求/难度/考频/实践建议。
- `docs/exam/`：四门课 **真题考法与培训班习题训练**（按章：真题考查方式 + 代表性真题考法 + 王道/天勤习题 + 力扣/牛客练习）。
- `platform/data/syllabus/2026.json`：由知识点 Markdown 自动生成的机读考纲索引（`node scripts/build-syllabus-index.mjs`）。- `public/data/anki/26408-cards.json`：由 Anki 牌组 `26408.apkg` 解析出的知识卡片（`scripts/import-anki.py`）。
- `public/data/coverage/latest.json`：卡片→考纲章节覆盖统计（`scripts/pipeline.mjs map`）。

## 内容数据自动化（一条命令重跑所有重复加工）

```bash
npm run data            # 全流程：考纲索引 -> Anki 卡片 -> 卡片覆盖 -> 校验
npm run data:syllabus   # 仅：知识点 Markdown -> 2026.json
npm run data:anki       # 仅：26408.apkg -> 卡片 JSON
npm run data:map        # 仅：卡片 -> 考纲章节覆盖 latest.json
npm run data:validate   # 仅：校验考点/卡片/覆盖完整性（失败非零退出）
```

> 数据管道脚本：`scripts/pipeline.mjs`、`scripts/build-syllabus-index.mjs`、`scripts/import-anki.py`。改动 `docs/syllabus/` 或 `26408.apkg` 后重跑 `npm run data` 即可同步。