项目交接文档：谐振实验室 (Resonance Lab)

1. 项目概览 (Project Overview)

项目名称: 谐振实验室 (Resonance Lab)

类型: 极简主义数学解谜游戏 (Geometry Puzzle)

核心机制: 基于李萨如图形 (Lissajous Curve) 的参数调节与形状匹配。

视觉风格: 复古 CRT 示波器美学 (琥珀色/荧光绿、扫描线、粒子辉光)。

2. 需求设计文档 (SRS)

2.1 核心玩法

玩家作为示波器调校员，需通过调整三个核心变量，使当前波形（实线）与目标波形（虚线）完全重合。

变量 A (Freq X): 水平频率，控制图形水平方向的复杂程度。

变量 B (Freq Y): 垂直频率，控制图形垂直方向的复杂程度。

变量 δ (Phase): 相位差，决定图形在空间中的旋转感和闭合形态。

2.2 成功判定

计算模型: 采用参数接近度启发式算法。

阈值: 当 Match Score >= 98% 时触发“信号锁定”状态，开启下一关。

视觉反馈: 锁定后屏幕闪烁，弹出过关 UI。

2.3 目标用户

数学/几何爱好者、解谜游戏玩家、追求极简审美的玩家。

3. 开发文档 (Technical Documentation)

3.1 技术栈

前端渲染: HTML5 Canvas API (用于高性能曲线绘制)。

样式框架: Tailwind CSS (用于响应式布局和 UI 组件样式)。

核心逻辑: 原生 JavaScript (ES6+)。

外部依赖:

Google Fonts (JetBrains Mono)

Tailwind CDN

3.2 数学原理

核心绘图逻辑基于以下参数方程：

x = centerX + radius * Math.sin(a * t + delta);
y = centerY + radius * Math.sin(b * t);


t 的取值范围为 [0, 2π]。

渲染循环中使用 requestAnimationFrame 保证流畅度。

3.3 关键函数说明

drawCurve(a, b, d, color, width, isDashed): 通用绘图函数，支持绘制实线和虚线。

update(): 渲染主循环，负责清除画布、绘制目标、绘制当前图形并计算匹配得分。

generateLevel(lv): 关卡生成器，随机生成目标参数（a, b 为 1-10 整数，d 为 0-π 弧度）。

3.4 待优化/扩展方向

匹配算法优化: 当前基于参数对比，未来可改为基于 Canvas 像素重合度 (Pixel-wise comparison) 的精确检测。

音频反馈: 增加基于 Web Audio API 的周相正弦波合成，频率随参数调整而变化。

障碍机制: 增加“背景噪声”，玩家需先通过滤波器（特定操作）去除干扰线。

4. 项目启动指南 (Startup Guide)

4.1 环境要求

现代浏览器 (Chrome, Edge, Firefox, Safari)。

无需后端服务器，支持以 file:// 协议直接运行。

4.2 部署步骤

保存 lissajous_puzzle.html 到本地。

使用浏览器打开该文件。

(可选) 若需修改样式，确保处于有网络连接的环境以加载 Tailwind CSS。

4.3 调试说明

在控制台输入 target 可查看当前关卡的预设目标参数。

修改 update() 函数中的 finalScore 判定逻辑可调整游戏难度。

备注: 此项目为单文件架构，所有样式、结构与逻辑均耦合在 lissajous_puzzle.html 中，便于快速迭代。