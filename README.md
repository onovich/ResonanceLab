# Resonance Lab
Minimalist oscilloscope puzzle prototype rebuilt into a Vite and React project with a separable logic boundary for future engine migration.<br/>**一个极简示波器解谜原型，现已重建为 Vite 与 React 工程，并为未来迁移独立逻辑引擎保留了清晰边界。**
## Overview
Resonance Lab is a Lissajous-curve matching game where the player tunes X frequency, Y frequency, and phase offset until the live waveform locks onto the target signal.<br/>**Resonance Lab 是一个基于李萨如曲线的匹配游戏，玩家需要调节 X 频率、Y 频率和相位偏移，让实时波形锁定目标信号。**
The current repository no longer ships as a single HTML file only; it now includes a runnable Vite entry, a React screen layer, extracted engine helpers, and isolated game data constants.<br/>**当前仓库不再只是单个 HTML 文件；现在已经具备可运行的 Vite 入口、React 视图层、抽离出的 engine 辅助逻辑，以及独立的游戏数据常量。**
## Architecture
- src/data stores game copy, slider ranges, and project constants that can later move into Unity configuration assets.<br/>**src/data 保存游戏文案、滑杆范围和项目常量，后续可迁移为 Unity 的配置资源。**
- src/logic/engine contains target generation, score calculation, and curve construction logic that is mostly independent from React rendering.<br/>**src/logic/engine 包含目标生成、得分计算和曲线构造逻辑，基本独立于 React 渲染。**
- src/logic/hooks bridges the engine state into the browser animation loop and input updates.<br/>**src/logic/hooks 负责把 engine 状态接到浏览器动画循环和输入更新。**
- src/view keeps the screen composition, canvas host, status panel, and control components focused on presentation.<br/>**src/view 保持屏幕组装、画布宿主、状态面板和控制组件聚焦在表现层。**
This is an architecture foundation rather than a full deep refactor; the gameplay has been split by responsibility, but not every presentation detail has been further componentized or generalized yet.<br/>**这是一套架构基础，而不是夸大为完整深度重构；当前玩法已经按职责拆分，但并非每个表现细节都已进一步组件化或泛化。**
## Development
- Install dependencies with npm install.<br/>**使用 npm install 安装依赖。**
- Start the local dev server with npm run dev.<br/>**使用 npm run dev 启动本地开发服务器。**
- Build the production bundle with npm run build.<br/>**使用 npm run build 构建生产包。**
- Preview the built output with npm run preview.<br/>**使用 npm run preview 预览构建结果。**
## Deployment
The project is configured for GitHub Pages deployment through GitHub Actions and uses the repository base path /ResonanceLab/.<br/>**项目已配置为通过 GitHub Actions 部署到 GitHub Pages，并使用仓库子路径 /ResonanceLab/ 作为资源基座。**
After pushing, set the repository Pages source to GitHub Actions in the GitHub repository settings.<br/>**推送后，请在 GitHub 仓库设置中将 Pages Source 切换为 GitHub Actions。**