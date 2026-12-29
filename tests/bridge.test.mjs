import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, "../bin/wandesk-mcp.mjs");

test("CLI --version and --help exit cleanly", () => {
  const version = execFileSync(process.execPath, [BIN, "--version"], { encoding: "utf8" }).trim();
  assert.equal(version, "0.1.0");

  const help = execFileSync(process.execPath, [BIN, "--help"], { encoding: "utf8" });
  assert.match(help, /https:\/\/chatgpt\.wandesk\.ai\/mcp/);
});

test("stdio bridge forwards JSON-RPC to Streamable HTTP and preserves Mcp-Session-Id", async () => {
  const seenSessions = [];
  const server = http.createServer((req, res) => {
    seenSessions.push(req.headers["mcp-session-id"] || null);
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      const msg = JSON.parse(raw);
      res.writeHead(200, {
        "Content-Type": "application/json",
        "Mcp-Session-Id": "sess-test-123",
      });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id,
          result: { echo: msg.method },
        }),
      );
    });
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;

  try {
    const child = spawn(process.execPath, [BIN, "--endpoint", `http://127.0.0.1:${port}/mcp`], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    const lines = [];
    const done = new Promise((resolve) => {
      let buf = "";
      child.stdout.on("data", (chunk) => {
        buf += chunk.toString();
        let idx;
        while ((idx = buf.indexOf("\n")) !== -1) {
          lines.push(JSON.parse(buf.slice(0, idx)));
          buf = buf.slice(idx + 1);
          if (lines.length === 2) resolve();
        }
      });
    });

    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }) + "\n");
    await new Promise((r) => setTimeout(r, 80));
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n");
    await done;
    child.stdin.end();

    assert.equal(lines[0].result.echo, "initialize");
    assert.equal(lines[1].result.echo, "tools/list");
    assert.deepEqual(seenSessions, [null, "sess-test-123"]);
  } finally {
    server.close();
  }
});
