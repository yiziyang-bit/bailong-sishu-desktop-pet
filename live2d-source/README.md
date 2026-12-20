# 白龙司书 · Live2D 工程源文件（Cubism 5.3 / v7）

本目录存放 **白龙司书 v7 正式版** 的可编辑 Live2D Cubism 工程文件 `BaiLongSiShu.cmo3`，方便创作者学习绑定结构、调整参数或二次创作。它**位于仓库根目录而非 `app/` 内**，不会膨胀桌面客户端安装包体积。

> 若只需直接运行桌宠，无需手动操作本目录——导出好的运行时模型已内置在 [`app/live2d/BaiLongSiShu/`](../app/live2d/BaiLongSiShu/)。

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `BaiLongSiShu.cmo3` | Cubism Editor 5.3 可编辑工程源文件（v7 结构修复版，8871 顶点、共用弯曲变形器链） |
| `../app/live2d/BaiLongSiShu/` | 由该 `.cmo3` 导出的运行时包（`.moc3`、2048 贴图、physics3、cdi3、8 表情、4 动作） |

## 标准参数一览（39 个 + `ParamOpacity`）

命名遵循 Live2D 标准，`L` 为角色自身左侧（即画面右侧）：

| 分类 | 参数 | 说明 |
| --- | --- | --- |
| **头部** | `ParamAngleX / Y / Z`（±30） | 按真实 3D 头部旋转计算，脸部中心幅度大于轮廓，刘海与五官按深度产生视差；后发、鬓发、衣身、双臂与尾巴共用弯曲变形器链（`W_Body → W_Follow → W_Sway → W_Arms`），减少拆层切口错位；抬头时可见脖子垫底 |
| **眼部** | `ParamEyeLOpen / ROpen`、`ParamEyeLSmile / RSmile`、`ParamEyeBallX / Y` | 睁闭眼支持 `0 / 0.3 / 1` 三段（半闭收窄眼白，全闭切换闭眼睫毛）；闭眼 + Smile 为 `^^` 笑眼，睁眼 + Smile 上推下眼睑；眼珠按眼白裁切 |
| **眉毛** | `ParamBrowLY / RY`、`Angle`、`Form` | `Angle` 正值为内端上扬，`Form` 正值为眉形拱起 |
| **嘴部** | `ParamMouthOpenY`、`ParamMouthForm`（±1） | 张口支持 `0 / 0.3 / 1` 三段，已绑定 `LipSync` 口型组 |
| **身体与手臂** | `ParamBodyAngleX / Y / Z`（±10）、`ParamBreath`、`ParamArmLA / RA`（±1） | 手臂绕肩部枢轴摆动，肩头区域与衣身共用变形场并配有真实补画图层 |
| **物理摇动（9 组）** | `HairFront`、`HairSide`、`HairBack`、`Ahoge`、`Earring`、`Ornament`、`Skirt`、`Tail1~4` | 鞋子保持接地固定；尾巴为 4 节父子链物理驱动 |
| **特效** | `Cheek`、`Shy`、`Tear`、`Sweat`、`Anger` | 腮红、害羞线、泪滴、汗滴与怒符开关 |

## 导出配置与二次编辑步骤

1. 使用 **Live2D Cubism Editor 5.x**（本工程由 5.3 制作）打开 `BaiLongSiShu.cmo3`。
2. 调整网格、变形器、物理或贴图后，按 **`Ctrl + T`** 生成 / 更新 `2048×2048` 纹理集。
3. 按 **`Ctrl + Alt + S`** 导出运行时 `.moc3`（推荐 Cubism 3.0/3.2+ 兼容格式，勾选导出 `physics3.json` 与 `cdi3.json`）。
4. 将导出的 `.moc3`、`texture_00.png`、`.physics3.json`、`.cdi3.json` 覆盖至 `app/live2d/BaiLongSiShu/`（或复制到用户目录 `%APPDATA%\BailongSishuDesktopPet\live2d\BaiLongSiShu\` 以直接覆盖测试）。
5. 表情（`Happy` / `Angry` / `Surprised` / `Shy` / `Sad` / `Confused` / `Proud` / `Sorrow`）、动作（`Idle` / `TapBody` / `TapHead` / `Greet`）、眨眼/口型组与 `Head` / `Body` 点击区域均保留在 `BaiLongSiShu.model3.json` 中，导出后请留意保留这些字段。

## 模型版本演进

- **v7（2026-12-14）**：结构修复。后发、鬓发、衣身、双臂与尾巴改为共用一条弯曲变形器链，耳朵、角、耳坠、刘海与呆毛共用统一头部深度场；7 层网格加密（总顶点 `3847 → 8871`），显著消除小幅转头/转身/摆臂时的切口错位。
- **v6（2026-12-12）**：肩部真实补画。补全手臂下方遮挡处的衣身侧缝、袖窿与后发，并修正手臂内缘浅色边线；移除旧版模糊补色与垫层。
- **v5（2026-12-11）**：首个正式导出版本。

## 参考预览图

- [转头组合参考图](../docs/preview/preview-head-turn.png)
- [五官与表情参考图](../docs/preview/preview-expressions.png)
- [全身动作与摇动参考图](../docs/preview/preview-fullbody.png)

> 注：以上三张参数参考图生成于 v5 阶段，用于展示参数范围与绑定结构；v7 静止画面与 v5/v6 保持一致，实际运行时预览请见 [`docs/preview/preview-live2d-v020.png`](../docs/preview/preview-live2d-v020.png)。

## 许可边界

- `BaiLongSiShu.cmo3` 按原创设定制作，仅供学习、非商业展示与在本开源项目内正常使用；未经作者明确许可，请勿单独用于商业转售或冒充他人原创。
- 本目录**不包含** Live2D Inc. 专有闭源库 `live2dcubismcore.min.js`，详见仓库根目录 [ASSETS.md](../ASSETS.md) 与 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。
