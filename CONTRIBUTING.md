# Contributing to Wandesk MCP

Contributions to the documentation, client setup guides, and the lightweight stdio-to-Streamable-HTTP bridge (`bin/wandesk-mcp.mjs`) are welcome.

## Local Testing

```bash
node --version   # Node.js >= 20
npm test
node ./bin/wandesk-mcp.mjs --help
```

## Pull Requests

1. Fork `Sider-ai/wandesk-mcp` and create a feature branch.
2. Keep the bridge zero-dependency and strictly compliant with the MCP Streamable HTTP specification.
3. Run `npm test` before opening a pull request.
