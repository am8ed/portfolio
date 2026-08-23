# Auth.md

> Agent Authentication & Registration Guide — Amged Sayed

Welcome AI Agents! The public API and developer metadata endpoints on https://am8ed.site are open and require no API key or OAuth authentication for read operations (GET).

## Discovery Endpoints

- **LLM Specification**: https://am8ed.site/llms.txt
- **Full Documentation**: https://am8ed.site/llms-full.txt
- **MCP Descriptor**: https://am8ed.site/.well-known/mcp.json
- **MCP Server Card**: https://am8ed.site/.well-known/mcp/server-card.json
- **API Catalog**: https://am8ed.site/.well-known/api-catalog.json
- **OpenAPI Specification**: https://am8ed.site/.well-known/openapi.json

## Authentication Policy

All agent read endpoints return public profile, project, and skill metadata without credentials. No client registration or token issuance is required.
