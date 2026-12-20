# 🐉 白龙司书桌宠 (Bailong Sishu Desktop Pet)

<p align="center">
  <a href="./README.md"><strong>简体中文</strong></a> | <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/yiziyang-bit/bailong-sishu-desktop-pet/releases/latest">
    <img src="https://img.shields.io/github/v/release/yiziyang-bit/bailong-sishu-desktop-pet?label=%E4%B8%8B%E8%BD%BD%E6%9C%80%E6%96%B0%E5%AE%89%E8%A3%85%E5%8C%85&style=for-the-badge&color=2b6cb0" alt="Download Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/Live2D-Cubism%20Core%20v7%20Model-7c3aed?style=for-the-badge" alt="Live2D v7 Model" />
  <img src="https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-4a5568?style=for-the-badge" alt="Windows x64" />
</p>

**白龙司书**是一款开箱即用的开源 **Windows 64 位 Live2D 桌面宠物**（未导入官方 Cubism Core 时自动零报错回退为 **3D 景深视差立绘**）。v0.2.0 正式内置 **白龙司书 v7 Live2D 模型**，并完整合入鼠标穿透防锁屏、不抢焦点/不误判全屏（兼容 Wallpaper Engine 与 Nexus 停靠栏）、贴身右键工具栏跟随以及主进程崩溃自恢复等桌面体验修复。

<p align="center">
  <img src="./docs/preview/preview-live2d-v020.png" alt="白龙司书桌宠 v0.2.0 Live2D 实机预览" width="420" />
</p>

<p align="center">
  <img src="./docs/preview/preview-blink-v012.png" alt="内置 3D 视差回退形态眨眼去重影对比" width="720" />
</p>

| 💬 AI 富文本流式对话与文档识图 | 🎙️ 设置面板与双模语音识别（API 接口 / 本地 Vosk） |
| :---: | :---: |
| <img src="./docs/preview/preview-chat.png" alt="白龙司书 AI 流式富文本对话预览" width="460" /> | <img src="./docs/preview/preview-settings-asr.png" alt="白龙司书设置面板与语音识别预览" width="460" /> |

---

## ✨ v0.2.0 核心亮点

- **内置白龙司书 v7 Live2D 正式模型（含开源 `.cmo3` 工程源文件）**：
  - 39 个参数、9 组物理（前发 / 侧发 / 后发 / 呆毛 / 耳坠 / 发饰 / 裙摆 / 手臂 / 4 节尾巴父子链）、8 种表情（`Happy` / `Angry` / `Surprised` / `Shy` / `Sad` / `Confused` / `Proud` / `Sorrow`）、4 组动作（`Idle` / `TapBody` / `TapHead` / `Greet`）。
  - 共用弯曲变形器链 + 8871 顶点加密网格，配合肩部真实补画修复，转头、转身、摆臂更自然连贯。
  - 可编辑工程源文件已一并开源至 [`live2d-source/BaiLongSiShu.cmo3`](./live2d-source/)（独立存放于仓库根目录，不膨胀客户端安装包体积），欢迎用 Cubism Editor 5.x 学习与二创。

<details>
<summary>🔍 展开查看 Live2D 参数与绑定参考预览图（转头 / 五官表情 / 全身动作）</summary>

| 转头 ±30° 组合 | 五官与特效表情 | 全身动作与物理摇动 |
| :---: | :---: | :---: |
| <img src="./docs/preview/preview-head-turn.png" alt="白龙司书转头参数预览" width="280" /> | <img src="./docs/preview/preview-expressions.png" alt="白龙司书五官表情预览" width="280" /> | <img src="./docs/preview/preview-fullbody.png" alt="白龙司书全身动作预览" width="280" /> |

> 参数参考图生成于 v5 阶段，用于展示绑定范围与结构；v7 静止画面与 v5/v6 一致，导出与编辑说明见 [`live2d-source/README.md`](./live2d-source/README.md)。

</details>
- **零门槛合规开启 Live2D**：
  - 仓库与安装包**不包含**专有闭源的 `live2dcubismcore.min.js`，但应用内提供一键打开官方下载页与直接导入 `.js` 或整个官方 `.zip` 压缩包的能力；未导入时自动优雅回退为内置 **3D 景深视差白龙司书**。
- **深度打磨的桌面常驻体验**：
  - **双向像素穿透**：实时同步主/渲染端穿透状态，彻底解决 Live2D 透明窗口锁住屏幕鼠标的问题。
  - **不抢焦点 & 兼容动态壁纸/停靠栏**：窗口高度留出 1 像素安全边且默认 `focusable: false`，点击角色不打断前台窗口、不触发 `QUNS_BUSY` 全屏误判；只有点击或聚焦对话框输入框时才自动拿焦点。
  - **贴身右键工具栏**：右键菜单紧贴白龙司书左右两侧（靠边自动翻面），拖动角色时全程平滑跟随，单击关闭、拖动保持打开。
  - **EPIPE 防护与崩溃自恢复**：屏蔽断开管道导致的错误弹窗，异常日志轮换写入 `logs/main-error.log`，渲染进程意外退出时立刻恢复穿透并自动重载。

---

## ⚡ 安装与 2 步启用 Live2D

1. **安装程序**：Windows 10 / 11（x64）用户前往 [Releases](https://github.com/yiziyang-bit/bailong-sishu-desktop-pet/releases/latest) 下载最新的 `BailongSishuDesktopPet-*-Windows-x64-Setup.exe` 双击安装（零额外环境依赖，安装后即可体验 3D 视差回退形态）。
   > 若出现 Windows SmartScreen 提示框（个人开源软件未附带商业签名证书），点击 **「更多信息」→「仍要运行」** 即可。
2. **启用 Live2D 白龙司书（仅需一次）**：
   - 在桌宠上 **右键 → 切换角色**；
   - 点击 **「下载官方 SDK」** 从 [Live2D 官方网站](https://www.live2d.com/en/sdk/download/web/) 免费获取 Cubism SDK for Web 压缩包；
   - 点击 **「导入 Cubism Core (.js / .zip)」** 直接选中下载的 `.zip`（或解压后的 `live2dcubismcore.min.js`），导入完成后自动启用内置 Live2D 白龙司书！
   - *(开发者也可用命令行脚本：`.\app\scripts\setup-cubism-core.ps1 -SourcePath "<SDK ZIP 或 JS 路径>"`)*

日常交互：
- **视线跟随**：眼神与头部随全屏鼠标自然转动。
- **摸头 / 点身体**：短按头部循环切换 8 种表情，短按身体触发动作与情绪互动，长按拖动自由摆放位置。
- **右键工具栏**：贴身弹出，支持切换角色、调整大小（30%–300%）、AI 对话、设置与隐藏。
- **全屏免打扰**：全屏游戏 / 看剧时自动收起，退出全屏自动恢复；闲置 5 分钟进入困倦待机。

---

## 🧩 AI 与扩展能力

- **AI 对话与读文档**：支持任意 OpenAI 兼容接口（DeepSeek、硅基流动、智谱 GLM、通义千问、Kimi、OpenAI、OpenRouter、本地 Ollama），支持流式响应、随时中断、LaTeX 公式、Mermaid 图表、全屏截屏识图以及 PDF / Word / Excel / 代码文件解读。API Key 通过 Windows `safeStorage` 加密存储。
- **双模语音输入 & 朗读**：支持 OpenAI `/audio/transcriptions` 语音识别 API（推荐 `SenseVoiceSmall`、`whisper-1`、`gpt-4o-mini-transcribe`）与本地离线 Vosk 模型 ZIP；默认启用 Windows 系统语音朗读，可选接本机 F5-TTS 克隆声。
- **MCP 工具、长期记忆与编程陪伴**：内置免装 Node.js 的本地文件系统工具（写操作默认二次确认）、可视化长期记忆管理、主动问候与可选 Codex 编程陪伴。
- **自定义角色扩展**：支持导入 **Hatch-Pet**（`pet.json` + `spritesheet.webp`）与任意其他 **Live2D**（`.model3.json`）模型，用户同名模型会优先覆盖内置模型。

所有配置、导入模型与记忆数据均保存在 `%APPDATA%\BailongSishuDesktopPet`。更多细节请查阅离线《[使用说明与功能介绍](./使用说明与功能介绍.md)》及 [CHANGELOG.md](./CHANGELOG.md)。

---

## 🛠️ 从源码构建

需要 Windows x64 与 Node.js 22 或 24（PowerShell 若禁用了 `.ps1` 执行策略，请将 `npm` 换为 `npm.cmd`）：

```powershell
cd app
npm ci --registry https://registry.npmjs.org
npm run typecheck
npm test
npm run build:public
```

安装包与解压产物输出到 `app/dist-app/`。开发模式可运行 `npm run dev`。提交代码前请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)，安全问题上报请参见 [SECURITY.md](./SECURITY.md)。

---

## 📜 许可与致谢

- **代码许可**：MIT License，见 [LICENSE](./LICENSE)。
- **美术与模型说明**：内置白龙司书 v7 Live2D 模型与 3D 视差立绘详情见 [ASSETS.md](./ASSETS.md)。
- **第三方组件与专有运行时声明**：见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。`live2dcubismcore.min.js` 版权归 Live2D Inc. 所有，不随本仓库分发。
- **上游致谢**：衍生自 [小龙娘桌宠](https://github.com/yiziyang-bit/xiaolongniang-desktop-pet)（原立绘作者：**很细嘟嘟**）与 [Desktop-pet](https://github.com/git2968/Desktop-pet)。
