# 安全政策 (Security Policy)

## 支持的版本

| 版本 | 是否接收安全修复 |
| --- | --- |
| `0.2.x` | ✅ 是 |
| `0.1.x` | ❌ 建议升级至 `0.2.x` |

## 漏洞上报

如果你发现了安全漏洞（例如 XSS、路径穿越、SSRF、IPC 权限越界或本地凭据泄露风险），**请勿在公开 Issue 中披露可复现的攻击细节**。

请通过 GitHub 仓库的 **Security Advisories（私密漏洞报告）** 提交，或者简要说明问题类型后请求维护者提供私密联系渠道。我们会在确认后尽快评估并发布修复版本。

## 本项目内置的安全设计

- **API Key 加密存储**：通过 Electron `safeStorage`（Windows DPAPI）加密保存模型与语音识别密钥，不以明文落盘。
- **渲染层隔离**：启用 `contextIsolation: true`、`nodeIntegration: false`、`sandbox: true`，并严格限制 `pet://` 自定义协议路径及 `realpath` 越界防护。
- **外部链接与请求安全**：外部链接仅允许 `http://` 与 `https://` 协议；`http_fetch` 内置私网/回环/DNS 重绑定 SSRF 防护与解压上限。
- **富文本与图表消毒**：Markdown 渲染清洗危险 HTML/SVG 标签与事件属性，Mermaid 使用 `strict` 安全级别。
- **MCP 写操作二次确认**：内置文件系统 MCP 工具默认对写入、修改、删除等操作弹窗征求用户确认。
- **Cubism Core 合规导入**：应用内导入 `.js` / `.zip` 运行时时强制校验体积上限、路径穿越与标识合法性。
