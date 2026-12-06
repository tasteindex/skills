#!/usr/bin/env node
// Skill Demo MCP over stdio: a thin bridge to the hosted server at https://skilldemo.ai/mcp
// (Streamable HTTP, no auth, read-only). Use the URL directly if your client supports remote servers.
const ENDPOINT = process.env.SKILLDEMO_MCP_URL || "https://skilldemo.ai/mcp";
const rl = require("readline").createInterface({ input: process.stdin });
const send = m => process.stdout.write(JSON.stringify(m) + "\n");
rl.on("line", async line => {
  if (!line.trim()) return;
  let msg; try { msg = JSON.parse(line); } catch (e) { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  try {
    const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" }, body: JSON.stringify(msg), signal: AbortSignal.timeout(20000) });
    if (r.status === 202 || msg.id === undefined) return;
    const out = await r.json();
    (Array.isArray(out) ? out : [out]).forEach(send);
  } catch (e) {
    if (msg.id !== undefined) send({ jsonrpc: "2.0", id: msg.id, error: { code: -32603, message: "Could not reach " + ENDPOINT + ": " + (e.message || e) } });
  }
});
