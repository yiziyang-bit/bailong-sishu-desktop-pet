# 第三方组件与许可声明 (Third-Party Notices)

白龙司书桌宠（Bailong Sishu Desktop Pet）使用或兼容以下第三方开源项目与专有组件。完整许可证文本可参见各依赖包在 `node_modules` 或其官方仓库中的声明。

## 开源上游项目

- **[xiaolongniang-desktop-pet](https://github.com/yiziyang-bit/xiaolongniang-desktop-pet)**（MIT License）— 上游衍生基础版本，原立绘作者 **很细嘟嘟**（抖音）。
- **[Desktop-pet](https://github.com/git2968/Desktop-pet)**（MIT License）— 桌面宠物交互框架上游。

## 主要开源运行依赖

| 组件 | 许可证 | 用途 |
| --- | --- | --- |
| Electron | MIT | 桌面应用容器与透明置顶窗口 |
| React / React DOM | MIT | UI 界面渲染 |
| Zustand | MIT | 状态管理 |
| PixiJS (`pixi.js` / `@pixi/*`) | MIT | WebGL2 渲染管线 |
| `pixi-live2d-display-lipsyncpatch` | MIT | Live2D Cubism 模型加载与口型驱动 |
| `@modelcontextprotocol/sdk` & `server-filesystem` | MIT | MCP 工具协议与内置本地文件系统工具 |
| `vosk-browser` | Apache-2.0 | 浏览器端离线语音识别（用户自备模型 ZIP） |
| `react-markdown` / `remark-*` / `rehype-*` | MIT / ISC | Markdown 与安全 HTML 渲染 |
| KaTeX | MIT | LaTeX 数学公式渲染 |
| Mermaid | MIT | 流程图与图表渲染 |
| `react-syntax-highlighter` | MIT | 代码高亮显示 |
| `mammoth` | BSD-2-Clause | `.docx` Word 文档解析 |
| `pdf-parse` | MIT | PDF 文档文本提取 |
| `xlsx` (SheetJS) | Apache-2.0 | Excel 表格解析 |
| `electron-store` | MIT | 本地配置持久化 |
| `get-windows` | MIT | 前台窗口探测依赖 |

## 非随包分发的专有运行时

- **Live2D Cubism Core (`live2dcubismcore.min.js`)**
  - 版权归 **Live2D Inc.** 所有，受 Live2D Cubism SDK 许可条款约束。
  - 本项目**不随源码或安装包再分发**该文件。用户应从 [Live2D 官方网站](https://www.live2d.com/en/sdk/download/web/) 自行下载并遵守其使用条款，再通过应用内导入功能本地启用。

## 可选本地扩展

- **Vosk 模型文件（ZIP）**：需用户自行获取并导入，遵循对应模型自身的许可（通常为 Apache-2.0）。
- **F5-TTS 本地克隆声环境**：未随包分发，用户自行安装时遵循对应项目与权重许可。
- **第三方 Live2D / Hatch-Pet 角色模型**：请仅导入自己拥有合法使用权的模型资产。
