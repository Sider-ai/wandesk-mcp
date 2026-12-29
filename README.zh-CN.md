# Wandesk 云桌面 MCP Server

[English](./README.md) · [国内网页版](https://wandesk.cn) · [海外网页版](https://wandesk.ai) · [魔搭 MCP 广场](https://www.modelscope.cn/mcp/servers/oncetalk/wandesk) · [Glama 目录](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop)

[![Wandesk Cloud Desktop on Glama](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop/badges/score.svg)](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-sider-ai-wandesk-mcp-1d2b603d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-sider-ai-wandesk-mcp-1d2b603d)


**[Wandesk 云桌面](https://wandesk.cn)** 官方 Model Context Protocol (MCP) 接入文档与零依赖轻量 `stdio → Streamable HTTP` 桥接工具。

接入 Wandesk MCP 后，你的 AI 助理将直接拥有一台持久化个人云桌面：云端文件系统、完整办公套件（Word 文档、电子表格、PPT 演示文稿、白板）、独立隔离 SQLite 数据库、KV 存储以及即时可交互网页小应用。

---

## 托管 Streamable HTTP 端点

支持原生 Streamable HTTP 的客户端（Claude、ChatGPT、Cursor、Windsurf、Claude Code、魔搭等）可直接填 URL 接入，采用标准 **OAuth 2.1 (PKCE)** 授权，无需本地部署：

| 区域 | Streamable HTTP 地址 | 元数据发现地址 |
| --- | --- | --- |
| **国内节点** | `https://mcp.wandesk.cn/mcp` | `https://mcp.wandesk.cn/.well-known/mcp-server-card.json` |
| **海外节点** | `https://mcp.wandesk.ai/mcp` | `https://mcp.wandesk.ai/.well-known/mcp-server-card.json` |

---

## 客户端接入示例

### Claude Code

```bash
claude mcp add --transport http wandesk https://mcp.wandesk.cn/mcp
```

### Cursor / Windsurf / VS Code (`mcp.json`)

```json
{
  "mcpServers": {
    "wandesk": {
      "url": "https://mcp.wandesk.cn/mcp"
    }
  }
}
```

### 魔搭 MCP 广场

直接在 [魔搭 MCP 广场（`oncetalk/wandesk`）](https://www.modelscope.cn/mcp/servers/oncetalk/wandesk) 一键连接使用。

### 仅支持 stdio 的客户端（本地轻量桥接）

```bash
git clone https://github.com/Sider-ai/wandesk-mcp.git
cd wandesk-mcp
node ./bin/wandesk-mcp.mjs --endpoint https://mcp.wandesk.cn/mcp
```

---

## 核心工具一览（共 24 个）

- **工作区与文件**：`get_profile`、`wandesk_home`、`list_files`、`read_file`、`save_file`、`delete_file`、`desktop`、`app_help`、`app_screenshot`
- **办公套件（Word / Excel / PPT / 白板）**：`doc_read`、`doc_write`、`doc_edit`、`sheet_read`、`sheet_write`、`sheet_format_and_chart`、`slide_read`、`slide_add`、`slide_add_chart`、`board_read`、`board_create`、`board_add_elements`
- **数据库与键值存储**：`db_list`、`db_sql`、`kv`

---

## 全端下载与体验

- **网页版（国内）**：https://wandesk.cn
- **网页版（海外）**：https://wandesk.ai
- **macOS 客户端（Apple Silicon 公证版）**：https://wandesk.ai/download/mac
- **Windows 客户端（x64 签名版）**：https://wandesk.ai/download/win

## 开源协议

MIT © 2026 Sider Labs (Wandesk)
