# 白龙司书桌宠素材与许可说明 (Assets & Licensing)

本文档说明仓库内附带的美术、Live2D 模型资产来源以及第三方运行时的许可边界。

## 1. 代码许可

本项目的源代码基于 **MIT License** 开源，保留上游版权声明，详见 [LICENSE](./LICENSE)。

## 2. 内置原创 / 衍生美术与 Live2D 资产

| 路径 | 类型 | 说明 |
| --- | --- | --- |
| `app/live2d/BaiLongSiShu/BaiLongSiShu.moc3` | Live2D Cubism 运行模型 | **白龙司书 v7 正式版**（39 参数 / 9 组物理 / 共用变形器链消除切口错位 / 8871 顶点） |
| `app/live2d/BaiLongSiShu/BaiLongSiShu.model3.json` | Live2D 模型清单 | 定义贴图、物理、显示信息、8 个表情、4 组动作及 Head/Body 点击区域 |
| `app/live2d/BaiLongSiShu/BaiLongSiShu.physics3.json` | Live2D 物理配置 | 前发、侧发、后发、呆毛、耳坠、发饰、裙摆、手臂、4 节尾巴父子链共 9 组物理 |
| `app/live2d/BaiLongSiShu/BaiLongSiShu.cdi3.json` | Live2D 参数显示信息 | 39 个模型参数的可读名称 |
| `app/live2d/BaiLongSiShu/BaiLongSiShu.2048/texture_00.png` | 贴图集（2048×2048） | 含肩部真实补画修复与全图层纹理 |
| `app/live2d/BaiLongSiShu/expressions/*.exp3.json` | 表情文件（8 个） | `Happy`、`Angry`、`Surprised`、`Shy`、`Sad`、`Confused`、`Proud`、`Sorrow` |
| `app/live2d/BaiLongSiShu/motions/*.motion3.json` | 动作文件（4 组） | `idle`、`tap_body`、`tap_head`、`greet` |
| `live2d-source/BaiLongSiShu.cmo3` | Live2D 工程源文件 | 白龙司书 v7 Cubism Editor 5.3 可编辑工程（不打包进客户端安装包，详见 `live2d-source/README.md`） |
| `live2d-source/README.md` | 工程说明文档 | 39 个参数表、导出步骤、版本演进与参考预览说明 |
| `app/src/assets/dragon/white-dragon.png` | 3D 视差透明立绘 | 白龙司书内置 3D 视差回退形态主立绘 |
| `app/src/assets/dragon/white-dragon-depth.png` | 深度图 | 为内置 3D 视差着色器提供景深数据 |
| `app/src/assets/dragon/white-dragon-blink.png` | 闭眼帧 | 为内置 3D 视差形态提供眨眼过渡 |

### 许可边界

- **白龙司书角色设定、立绘与 Live2D 模型文件**：按用户提供的原创设定图制作，仅供学习、非商业展示与在本开源项目内正常使用；未经作者明确许可，请勿将其单独打包用于商业转售或冒充他人原创。
- **上游署名**：本项目衍生自 [小龙娘桌宠 v0.1.1](https://github.com/yiziyang-bit/xiaolongniang-desktop-pet/tree/v0.1.1) 与 [Desktop-pet](https://github.com/git2968/Desktop-pet)。上游原立绘由抖音作者 **很细嘟嘟** 创作并获授权用于上游项目。

## 3. 未随仓库分发的专有运行时

- **`live2dcubismcore.min.js`** 属于 **Live2D Inc.** 的专有闭源运行时库（受 Live2D Software License Agreement / Cubism SDK Terms 约束）。
- 本仓库与安装包**均不包含** `live2dcubismcore.min.js`（已在 `.gitignore` 与 CI 检查中强制拦截）。
- 用户可通过以下任一官方合规方式自行导入：
  1. 在应用内 **右键 → 切换角色 → 下载官方 SDK** 前往 [Live2D 官方下载页](https://www.live2d.com/en/sdk/download/web/) 获取 Cubism SDK for Web，然后点击 **「导入 Cubism Core (.js / .zip)」** 一键导入。
  2. 运行开发者辅助脚本 `app/scripts/setup-cubism-core.ps1 -SourcePath "<官方 ZIP 或 JS 路径>"`。
- 在未导入 `live2dcubismcore.min.js` 时，程序会自动无报错回退至内置 **3D 景深视差白龙司书**。

第三方开源依赖清单见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
