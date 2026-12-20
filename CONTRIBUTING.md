# 贡献指南 (Contributing)

感谢你关注并愿意参与 **白龙司书桌宠 (Bailong Sishu Desktop Pet)** 的开源建设！

## ⚠️ 提交前必读（合规与安全红线）

- **严禁提交 `live2dcubismcore.min.js`**：该文件属于 Live2D Inc. 专有闭源运行时，仓库与 CI 会强制拦截。
- **严禁提交任何敏感信息**：请勿在代码、测试、截图或 Issue 中包含 API Key、Token、个人本地绝对路径或用户隐私聊天记录。
- **第三方角色资产**：请勿向主仓库提交未经授权的第三方 Live2D / Hatch-Pet 模型。

## 开发环境

- **操作系统**：Windows 10 / 11（x64）
- **Node.js**：22 LTS 或 24
- **可选调试 Live2D**：从 [Live2D 官方下载页](https://www.live2d.com/en/sdk/download/web/) 获取 `Cubism SDK for Web`，使用辅助脚本本地安装（不会污染仓库）：

```powershell
.\app\scripts\setup-cubism-core.ps1 -SourcePath "C:\path\to\CubismSdkForWeb-5-r.x.zip"
```

## 常用开发命令

进入 `app` 目录后执行（PowerShell 若禁用了 `.ps1` 执行策略，请改用 `npm.cmd`）：

```powershell
cd app
npm ci --registry https://registry.npmjs.org
npm run dev         # 启动开发模式
npm run typecheck   # TypeScript 渲染层 + 主进程双检查
npm test            # 运行全部单元测试（node --test）
npm run build:public # 构建 Windows x64 安装包（输出到 app/dist-app/）
```

## Pull Request 流程

1. Fork 本仓库并从 `main` 创建功能或修复分支（如 `feat/xxx`、`fix/xxx`）。
2. 修改代码后，确保 `npm run typecheck` 和 `npm test` 全部通过；若改动了 Live2D 交互、穿透或窗口焦点逻辑，请在 Windows 实机验证后附简短说明或截图。
3. 保持提交粒度清晰，遵循现有代码风格与 TypeScript 类型约束。
4. 提交 PR 时说明改动动机、验证方式与是否影响兼容性。
