#!/usr/bin/env node
/**
 * Lightweight zero-dependency stdio-to-Streamable-HTTP bridge for Wandesk Cloud Desktop MCP.
 *
 * Remote endpoints (native Streamable HTTP, OAuth 2.1):
 *   Global: https://mcp.wandesk.ai/mcp
 *   China:  https://mcp.wandesk.cn/mcp
 *
 * Environment variables:
 *   WANDESK_MCP_URL    Override remote MCP endpoint (default: https://mcp.wandesk.ai/mcp)
 *   WANDESK_MCP_TOKEN  Optional Bearer token for authenticated sessions
 */
import readline from "node:readline";

const VERSION = "0.1.1";
const DEFAULT_ENDPOINT = "https://mcp.wandesk.ai/mcp";

function parseArgs(argv) {
  let endpoint = process.env.WANDESK_MCP_URL || DEFAULT_ENDPOINT;
  let token = process.env.WANDESK_MCP_TOKEN || "";

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      process.stdout.write(
        [
          `wandesk-mcp v${VERSION} — Wandesk Cloud Desktop MCP stdio-to-Streamable-HTTP bridge`,
          "",
          "Usage:",
          "  wandesk-mcp [--endpoint <url>] [--token <bearer>]",
          "",
          "Options:",
          `  --endpoint <url>   Remote Streamable HTTP MCP URL (default: ${DEFAULT_ENDPOINT})`,
          "  --token <bearer>   Optional OAuth/Bearer access token (or set WANDESK_MCP_TOKEN)",
          "  -v, --version      Print version",
          "  -h, --help         Show this help",
          "",
          "For clients with native Streamable HTTP support (Claude, ChatGPT, Cursor, Windsurf,",
          `Claude Code, ModelScope), connect directly to ${DEFAULT_ENDPOINT}.`,
        ].join("\n") + "\n",
      );
      process.exit(0);
    }
    if (arg === "-v" || arg === "--version") {
      process.stdout.write(`${VERSION}\n`);
      process.exit(0);
    }
    if (arg === "--endpoint" && argv[i + 1]) {
      endpoint = argv[++i];
    } else if (arg === "--token" && argv[i + 1]) {
      token = argv[++i];
    }
  }

  return { endpoint, token };
}

function writeMessage(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function writeJsonRpcError(id, code, message, data) {
  if (id === undefined || id === null) return;
  writeMessage({
    jsonrpc: "2.0",
    id,
    error: { code, message, ...(data !== undefined ? { data } : {}) },
  });
}

async function emitSseStream(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let sepIdx;
    while ((sepIdx = buffer.indexOf("\n\n")) !== -1) {
      const frame = buffer.slice(0, sepIdx);
      buffer = buffer.slice(sepIdx + 2);
      const dataLines = frame
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart());
      const payload = dataLines.join("\n").trim();
      if (!payload || payload === "[DONE]") continue;
      try {
        writeMessage(JSON.parse(payload));
      } catch {
        process.stderr.write(`[wandesk-mcp] Ignored non-JSON SSE payload\n`);
      }
    }
  }
}

async function main() {
  const { endpoint, token } = parseArgs(process.argv.slice(2));
  let sessionId = "";
  let queue = Promise.resolve();

  process.stdout.on("error", (err) => {
    if (err && err.code === "EPIPE") process.exit(0);
  });

  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  const handleLine = async (rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    let payload;
    try {
      payload = JSON.parse(line);
    } catch (err) {
      process.stderr.write(`[wandesk-mcp] Invalid JSON on stdin: ${err.message}\n`);
      return;
    }

    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": `wandesk-mcp-bridge/${VERSION}`,
    };
    if (sessionId) headers["Mcp-Session-Id"] = sessionId;
    if (token) headers.Authorization = `Bearer ${token}`;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      const nextSession = res.headers.get("mcp-session-id");
      if (nextSession) sessionId = nextSession;

      if (res.status === 202 || res.status === 204) return;

      const contentType = res.headers.get("content-type") || "";
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        writeJsonRpcError(
          payload.id,
          -32000,
          `Remote MCP HTTP ${res.status}`,
          {
            status: res.status,
            wwwAuthenticate: res.headers.get("www-authenticate") || undefined,
            body: text.slice(0, 500),
          },
        );
        return;
      }

      if (contentType.includes("text/event-stream") && res.body) {
        await emitSseStream(res.body);
        return;
      }

      const text = await res.text();
      if (!text.trim()) return;
      try {
        writeMessage(JSON.parse(text));
      } catch {
        writeJsonRpcError(payload.id, -32700, "Invalid JSON from remote MCP server");
      }
    } catch (err) {
      writeJsonRpcError(payload.id, -32001, `Network error: ${err.message}`);
    }
  };

  rl.on("line", (rawLine) => {
    queue = queue.then(() => handleLine(rawLine));
  });
}

main().catch((err) => {
  process.stderr.write(`[wandesk-mcp] Fatal: ${err.message}\n`);
  process.exit(1);
});
