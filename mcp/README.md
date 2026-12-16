# Skill Demo MCP server

Look up blind before/after test results for popular AI agent skills (SKILL.md) from inside Claude, ChatGPT, Cursor or any MCP client. Each skill runs on the same tasks with and without it, and judges pick the better output without knowing which is which. Results: [skilldemo.ai](https://skilldemo.ai/).

- **Endpoint:** `https://skilldemo.ai/mcp` (Streamable HTTP, no sign-in, read-only)
- **Registry name:** `ai.skilldemo/skill-demo` in the official MCP registry

## Tools

| Tool | What it does |
|---|---|
| `search_skills` | Find tested skills by name, GitHub repo, task or use case: verdict, blind win rate, install command, plus popular skills not tested yet |
| `get_skill` | One skill's full result by id, with a link to the side-by-side outputs |
| `best_skills` | Top tested skills for a use case (call with no use case to list them) |
| `recommend_skill` | Describe a task in plain words; get the best tested skill for it, or advice to skip because no tested skill beats the bare model yet |
| `compare_skills` | Two skills side by side (id, name or GitHub repo): verdict, win rate, test tier, and which tested better |

All five are read-only and annotated `readOnlyHint: true`, `destructiveHint: false`.

## Connect

- **Claude:** Settings > Connectors > Add custom connector, paste `https://skilldemo.ai/mcp`.
- **ChatGPT:** Settings > Apps > Advanced (developer mode) > Create, paste the URL, choose "No authentication".
- **Claude Code:** `claude mcp add --transport http skilldemo https://skilldemo.ai/mcp`
- **Config file (Cursor, Windsurf and others):**

```json
{ "mcpServers": { "skilldemo": { "type": "http", "url": "https://skilldemo.ai/mcp" } } }
```

- **Clients that only run local (stdio) servers:** `node mcp/index.js` from this repo is a small bridge to the same endpoint (Node 18+, no dependencies).

## Try asking

- "Does the humanizer skill actually work?"
- "What's the best skill for slide decks?"
- "Is anthropics/skills frontend-design worth installing?"
- "Which skill should I use to make a pitch deck?"
- "Compare humanizer and sepia."

## Data and privacy

The server stores no queries and no personal data, only a daily count of calls per tool. Results data is CC BY 4.0. Payment never changes a verdict or a ranking. Support: hello@skilldemo.ai.
