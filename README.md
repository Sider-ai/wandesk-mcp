# Wandesk Cloud Desktop MCP Server

[中文文档](./README.zh-CN.md) · [Web App](https://wandesk.ai) · [Glama Directory](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop) · [ModelScope MCP](https://www.modelscope.cn/mcp/servers/oncetalk/wandesk)

[![Wandesk Cloud Desktop on Glama](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop/badges/score.svg)](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop) [![Sider-ai/wandesk-mcp MCP server](https://glama.ai/mcp/servers/Sider-ai/wandesk-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Sider-ai/wandesk-mcp)

Official Model Context Protocol (MCP) server documentation and lightweight zero-dependency stdio-to-Streamable-HTTP bridge for **[Wandesk Cloud Desktop](https://wandesk.ai)**.

Wandesk gives your AI assistant a persistent personal cloud desktop: cloud files, full Office suite (Word, Excel, PowerPoint, Whiteboard), isolated SQLite databases, KV storage, and instant interactive web mini-apps — all accessible directly inside your AI client.

---

## Hosted Streamable HTTP Endpoints

Most modern MCP clients connect directly to the hosted **Streamable HTTP** endpoint with built-in **OAuth 2.1 (PKCE)** — no local installation required:

| Region | Streamable HTTP Endpoint | Discovery Metadata |
| --- | --- | --- |
| **Global** | `https://mcp.wandesk.ai/mcp` | `https://mcp.wandesk.ai/.well-known/mcp-server-card.json` |
| **China** | `https://mcp.wandesk.cn/mcp` | `https://mcp.wandesk.cn/.well-known/mcp-server-card.json` |

---

## Quick Start by Client

### Claude Code

```bash
claude mcp add --transport http wandesk https://mcp.wandesk.ai/mcp
```

### Cursor / Windsurf / VS Code (`mcp.json`)

```json
{
  "mcpServers": {
    "wandesk": {
      "url": "https://mcp.wandesk.ai/mcp"
    }
  }
}
```

### ChatGPT / Claude Web

Add a new remote MCP connector using the URL:

```text
https://mcp.wandesk.ai/mcp
```

Authenticate via the OAuth 2.1 sign-in flow (`desk.read`, `desk.write`).

### ModelScope MCP Plaza

Connect directly via [ModelScope MCP Plaza (`oncetalk/wandesk`)](https://www.modelscope.cn/mcp/servers/oncetalk/wandesk) or use `https://mcp.wandesk.cn/mcp`.

### Local stdio Bridge (for stdio-only clients)

If your MCP host only supports `stdio` transport, run the included zero-dependency bridge (`Node.js >= 20`):

```bash
git clone https://github.com/Sider-ai/wandesk-mcp.git
cd wandesk-mcp
node ./bin/wandesk-mcp.mjs --endpoint https://mcp.wandesk.ai/mcp
```

Or via Docker:

```bash
docker build -t wandesk-mcp .
docker run -i --rm -e WANDESK_MCP_TOKEN="YOUR_TOKEN" wandesk-mcp
```

Example `stdio` client config:

```json
{
  "mcpServers": {
    "wandesk": {
      "command": "node",
      "args": ["/path/to/wandesk-mcp/bin/wandesk-mcp.mjs"],
      "env": {
        "WANDESK_MCP_URL": "https://mcp.wandesk.ai/mcp",
        "WANDESK_MCP_TOKEN": "YOUR_BEARER_TOKEN"
      }
    }
  }
}
```

---

## Available Tools (24)

### Workspace & Files
| Tool | Description |
| --- | --- |
| `get_profile` | Get the connected Wandesk user profile |
| `wandesk_home` | Open the interactive Wandesk Cloud Desktop widget |
| `list_files` | List or search persistent cloud files and folders |
| `read_file` | Read text or structured files from the cloud workspace |
| `save_file` | Create or update files in the cloud drive |
| `delete_file` | Move a cloud file to Trash |
| `desktop` | Open, switch, or manage desktop apps, windows, and custom mini-apps |
| `app_help` | Read usage documentation for a built-in desktop app |
| `app_screenshot` | Capture a screenshot of an open desktop application |

### Office Suite (Word, Excel, PowerPoint, Whiteboard)
| Tool | Description |
| --- | --- |
| `doc_read` | Read the currently open Word document (`.docx`) |
| `doc_write` | Write or replace a Word document from Markdown |
| `doc_edit` | Edit or format sections of a Word document |
| `sheet_read` | Read spreadsheet sheets, cell values, and overview (`.xlsx`) |
| `sheet_write` | Write spreadsheet cells and formulas |
| `sheet_format_and_chart` | Format cells and insert charts in a spreadsheet |
| `slide_read` | Read presentation overview and slide objects (`.pptx`) |
| `slide_add` | Add a slide and configure presentation theme |
| `slide_add_chart` | Insert a chart into a presentation slide |
| `board_read` | List or inspect visual whiteboards |
| `board_create` | Create a new whiteboard with structured items |
| `board_add_elements` | Add nodes, shapes, and connectors to a whiteboard |

### Isolated Databases & Storage
| Tool | Description |
| --- | --- |
| `db_list` | List available isolated SQLite databases |
| `db_sql` | Execute SQLite queries against a workspace or mini-app database |
| `kv` | Read or write per-app key-value storage |

---

## Glama MCP Listing

Wandesk Cloud Desktop is verified and listed on [Glama MCP Directory](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop). On the Glama listing page, you can:

- Browse all exposed MCP tools and inspect server metadata & quality score
- Test the live remote endpoint online using [MCP Inspector](https://glama.ai/mcp/inspector)

[![Wandesk Cloud Desktop on Glama](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop/badges/score.svg)](https://glama.ai/mcp/connectors/ai.wandesk.chatgpt/wandesk-cloud-desktop) [![Sider-ai/wandesk-mcp MCP server](https://glama.ai/mcp/servers/Sider-ai/wandesk-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Sider-ai/wandesk-mcp)

---

## Downloads & Links

- **Web Desktop (Global):** https://wandesk.ai
- **Web Desktop (China):** https://wandesk.cn
- **macOS App (Apple Silicon, Notarized):** https://wandesk.ai/download/mac
- **Windows App (x64, Signed):** https://wandesk.ai/download/win
- **Privacy Policy:** https://mcp.wandesk.ai/privacy

## License

MIT © 2026 Sider Labs (Wandesk). See [LICENSE](./LICENSE).
