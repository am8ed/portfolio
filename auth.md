# Auth.md

> Agent Authentication & Registration Specification for am8ed.site

## Agent Registration

This site provides open, unauthenticated public read access (`GET`) for all AI agents to inspect developer profile metadata, skills, and portfolio projects. No prior registration or API key is required for public discovery endpoints.

### Supported Identity Types
- `agent`: AI Agents, LLM crawlers, and automated assistants.
- `user`: Human users browsing via web interfaces.

### Credential Types
- `none`: Unauthenticated public read access.
- `bearer_token`: Bearer tokens for OAuth 2.0 endpoints.

## Authentication & Discovery Endpoints

| Endpoint | Type | Auth Required | Description |
| --- | --- | --- | --- |
| `https://am8ed.site/llms.txt` | LLM Summary | None | Lightweight LLM markdown summary |
| `https://am8ed.site/llms-full.txt` | LLM Full Spec | None | Full developer profile and project docs |
| `https://am8ed.site/.well-known/mcp.json` | MCP Server | None | Model Context Protocol descriptor |
| `https://am8ed.site/.well-known/mcp/server-card.json` | MCP Card | None | SEP-1649 MCP Server Card |
| `https://am8ed.site/.well-known/api-catalog.json` | API Catalog | None | RFC 9727 API Linkset Catalog |
| `https://am8ed.site/.well-known/openapi.json` | OpenAPI | None | OpenAPI v3 specification |
| `https://am8ed.site/.well-known/openid-configuration` | OIDC | None | OpenID Connect Discovery metadata |
| `https://am8ed.site/.well-known/oauth-authorization-server` | OAuth | None | RFC 8414 OAuth Authorization Server metadata |
| `https://am8ed.site/.well-known/oauth-protected-resource` | OAuth | None | RFC 9728 OAuth Protected Resource metadata |

## Dynamic Registration Procedure

To register an agent or request client credentials for custom rate limits:
1. Contact: amgedsayed2001@gmail.com
2. Registration URI: `https://am8ed.site/auth.md`
