# 🐉 Bailong Sishu Desktop Pet (白龙司书桌宠)

<p align="center">
  <a href="./README.md">简体中文</a> | <a href="./README.en.md"><strong>English</strong></a>
</p>

<p align="center">
  <a href="https://github.com/yiziyang-bit/bailong-sishu-desktop-pet/releases/latest">
    <img src="https://img.shields.io/github/v/release/yiziyang-bit/bailong-sishu-desktop-pet?label=Latest%20Release&style=for-the-badge&color=2b6cb0" alt="Download Latest Release" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/Live2D-Cubism%20Core%20v7%20Model-7c3aed?style=for-the-badge" alt="Live2D v7 Model" />
  <img src="https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-4a5568?style=for-the-badge" alt="Windows x64" />
</p>

**Bailong Sishu (白龙司书)** is an open-source, ready-to-use **Windows x64 Live2D desktop pet** with a zero-dependency **3D depth-parallax fallback**. Release `v0.2.0` bundles the **BaiLongSiShu v7 Live2D model** and integrates four key desktop stability fixes: bidirectional click-through hit-testing, non-focus-stealing window sizing (friendly to Wallpaper Engine and desktop docks), a floating context menu that follows the character, and main-process crash recovery.

<p align="center">
  <img src="./docs/preview/preview-live2d-v020.png" alt="Bailong Sishu Desktop Pet v0.2.0 Live2D Preview" width="420" />
</p>

<p align="center">
  <img src="./docs/preview/preview-blink-v012.png" alt="Built-in 3D Depth Parallax Fallback Preview" width="720" />
</p>

| 💬 Streaming AI Chat & Document Reading | 🎙️ Settings & Dual-Mode ASR (API / Offline Vosk) |
| :---: | :---: |
| <img src="./docs/preview/preview-chat.png" alt="AI Streaming Rich-Text Chat Preview" width="460" /> | <img src="./docs/preview/preview-settings-asr.png" alt="Settings Panel and ASR Preview" width="460" /> |

---

## ✨ Highlights in v0.2.0

- **Built-in BaiLongSiShu v7 Live2D Model (+ Open-Source `.cmo3` Project)**:
  - 39 parameters, 9 physics groups (front/side/back hair, ahoge, earrings, hair ornament, skirt, arms, and a 4-segment chained tail), 8 expressions (`Happy`, `Angry`, `Surprised`, `Shy`, `Sad`, `Confused`, `Proud`, `Sorrow`), and 4 motion groups (`Idle`, `TapBody`, `TapHead`, `Greet`).
  - Shared warp deformer chain with an 8,871-vertex refined mesh and hand-repainted shoulder underlayers to minimize seam artifacts during head/body/arm motion.
  - Editable Cubism Editor 5.x project source is included in [`live2d-source/BaiLongSiShu.cmo3`](./live2d-source/) (kept outside `app/` so the Windows installer stays lean).

<details>
<summary>🔍 Expand Live2D Parameter & Rig Reference Previews (Head Turn / Expressions / Full Body)</summary>

| Head Turn (±30°) | Facial Expressions & FX | Full-Body Motion & Physics |
| :---: | :---: | :---: |
| <img src="./docs/preview/preview-head-turn.png" alt="Head turn parameter preview" width="280" /> | <img src="./docs/preview/preview-expressions.png" alt="Facial expressions preview" width="280" /> | <img src="./docs/preview/preview-fullbody.png" alt="Full-body motion preview" width="280" /> |

> Reference sheets were rendered at v5 to illustrate parameter ranges; v7 matches v5/v6 at rest. Editing and export notes live in [`live2d-source/README.md`](./live2d-source/README.md).

</details>
- **Compliant Cubism Core Import & Seamless Fallback**:
  - Proprietary `live2dcubismcore.min.js` is **never** bundled in this repository or installer. Import either the standalone `.js` file or the entire official Cubism SDK for Web `.zip` in one click inside the app. When absent, the app gracefully falls back to the built-in 3D depth-parallax edition with zero errors.
- **Hardened Windows Desktop Experience**:
  - **Bidirectional click-through**: main-process bounds tracking plus synchronized `app.render()` before `gl.readPixels` eliminates full-screen click blocking in Live2D mode.
  - **No focus stealing / no false fullscreen**: window height is kept 1 px below display height and defaults to `focusable: false`, avoiding Windows `QUNS_BUSY` triggers so Wallpaper Engine and docks continue working normally. Focus is granted only when interacting with editable inputs.
  - **Character-attached context menu**: right-click toolbar anchors beside the character (auto-flipping near screen edges) and tracks smoothly during dragging.
  - **EPIPE protection & crash auto-recovery**: broken stdio pipes no longer trigger Electron error dialogs; unhandled errors rotate to `logs/main-error.log`; renderer crashes clear interactive bounds and reload up to 3 times per minute.

---

## ⚡ Quick Start (2 Steps to Enable Live2D)

1. **Install**: Download the latest `BailongSishuDesktopPet-*-Windows-x64-Setup.exe` from [Releases](https://github.com/yiziyang-bit/bailong-sishu-desktop-pet/releases/latest) and run it on Windows 10/11 x64. (Since the installer is unsigned, click **More info → Run anyway** if SmartScreen prompts.)
2. **Import Cubism Core (one-time)**:
   - Right-click the pet → **切换角色 (Characters)**.
   - Click **下载官方 SDK (Download Official SDK)** to fetch Cubism SDK for Web from [Live2D's official page](https://www.live2d.com/en/sdk/download/web/).
   - Click **导入 Cubism Core (.js / .zip)** and select the downloaded `.zip` (or extracted `live2dcubismcore.min.js`). Live2D activates immediately!
   - *(Developers may also run `.\app\scripts\setup-cubism-core.ps1 -SourcePath "<SDK zip or js path>"`.)*

---

## 🧩 Optional AI & Extension Features

- **OpenAI-compatible AI Chat**: DeepSeek, SiliconFlow, GLM, Qwen, Kimi, OpenAI, OpenRouter, Ollama, with streaming, instant abort, LaTeX, Mermaid, screenshot vision, and PDF/Word/Excel/code reading. API keys are encrypted via Electron `safeStorage`.
- **Voice Input & TTS**: OpenAI `/audio/transcriptions`-compatible API mode or offline Vosk ZIP models; Windows system TTS by default, optional local F5-TTS voice cloning.
- **MCP Tools, Memory & Coding Companion**: built-in Node-free filesystem MCP server (write confirmation enabled by default), transparent memory editor, proactive greetings, and optional Codex companion.
- **Custom Characters**: import **Hatch-Pet** directories or additional **Live2D** (`.model3.json`) models. User models with the same ID override built-in ones.

All settings and user-imported assets are stored under `%APPDATA%\BailongSishuDesktopPet`.

---

## 🛠️ Build from Source

Requires Windows x64 and Node.js 22 or 24 (use `npm.cmd` if PowerShell blocks `npm.ps1`):

```powershell
cd app
npm ci --registry https://registry.npmjs.org
npm run typecheck
npm test
npm run build:public
```

Installers are emitted to `app/dist-app/`. See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md) before opening pull requests or reporting vulnerabilities.

---

## 📜 License & Credits

- **Code**: MIT License ([LICENSE](./LICENSE)).
- **Built-in Assets**: See [ASSETS.md](./ASSETS.md).
- **Third-Party & Proprietary Notices**: See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). `live2dcubismcore.min.js` belongs to Live2D Inc. and is not redistributed here.
- **Upstream Projects**: Derived from [xiaolongniang-desktop-pet](https://github.com/yiziyang-bit/xiaolongniang-desktop-pet) (original upstream artwork by **很细嘟嘟**) and [Desktop-pet](https://github.com/git2968/Desktop-pet).
