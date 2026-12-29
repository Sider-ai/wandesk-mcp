# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in the Wandesk Cloud Desktop MCP server or this bridge repository, please report it privately rather than opening a public issue.

- **Email:** security@wandesk.ai
- **Privacy Policy:** https://chatgpt.wandesk.ai/privacy

We aim to acknowledge reports within 48 hours and provide a remediation timeline once reproduced.

## Authentication & Isolation

- The hosted Wandesk MCP endpoints use **OAuth 2.1 with PKCE** (`desk.read`, `desk.write` scopes) and standard RFC 9728 Protected Resource Metadata (`/.well-known/oauth-protected-resource/mcp`).
- Each user's cloud files, Office documents, SQLite databases, KV namespaces, and mini-apps are strictly isolated per account.
- Never commit OAuth tokens or personal credentials to this repository.
