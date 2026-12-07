---
name: skill-demo-try
description: Try an agent skill on the user's own task before installing it. Runs the task twice, once with the skill and once without, judges the two outputs blind, and shows them side by side. Use when someone asks "is this skill worth it?", "does X skill actually help?", "try this skill on my task" or "compare with and without the skill". Can send the result to Skill Demo (skilldemo.ai) as a community run, only if the user agrees.
license: CC-BY-4.0
metadata:
  source: https://skilldemo.ai/
  version: "0.1"
---

# Skill Demo: try a skill on your own task

Many popular skills don't clearly beat the plain model. Skill Demo publishes the current count on its home page (https://skilldemo.ai/), updated with every nightly test run. This skill lets the user see for themselves, on their own task, before they install anything.

## When to use
- The user names a skill (repo URL, `owner/repo`, skills.sh link, or a folder with a SKILL.md) and wants to know if it helps.
- The user is about to install a skill and asks whether it is worth it.
- Not for comparing two different skills. Use the Skill Demo MCP's `compare_skills` instead (https://skilldemo.ai/mcp).

## Step 1: check what is already known
Call the Skill Demo MCP (`get_skill`) if it is connected, or fetch https://skilldemo.ai/skills/index.json and find the skill. Tell the user the existing verdict in one line (for example "Skill Demo: 9 of 20 blind wins, verdict Skip"). If the user still wants to try it on their own task, go on.

## Step 2: get the skill and the task
1. Get the skill's SKILL.md and any files it references. Record the repo, the skill name and the commit (`git rev-parse HEAD` if cloned).
2. Read the skill before you run anything. If it runs scripts, installs packages, asks for secrets or sends data anywhere, tell the user and stop unless they say to go ahead. Never run a skill's scripts without the user's yes.
3. Ask the user for the task, or use the task they already gave. Keep it the same, word for word, in both runs.

## Step 3: run it twice, in clean contexts
The two runs must not see each other. Pick the first option that works:

**A. Claude Code CLI available** (`claude --version` works):
```
mkdir -p /tmp/sd-try/without /tmp/sd-try/with/.claude/skills
cp -r <skill folder> /tmp/sd-try/with/.claude/skills/
cd /tmp/sd-try/without && claude -p "<task>" --setting-sources project --disallowedTools "Skill" > out.md
cd /tmp/sd-try/with    && claude -p "Use the <skill name> skill. <task>" --setting-sources project > out.md
```
Name the skill in the "with" run, so the test measures whether the skill helps, not whether it fires on its own.

**B. Subagents available** (Task/Agent tool): start two fresh subagents with the same task. Give one the full SKILL.md text as instructions and give the other nothing extra. Neither may see the other's output.

**C. Neither:** say the test will be weaker. Do the task first without reading the skill. Only then read the skill and do the task again. Report this as "same context" in the result.

If the output is a page, a deck or an image, save both files and take a screenshot of each (scroll through first, since animations can render blank).

## Step 4: judge blind
1. Randomly label the outputs A and B, and keep the mapping hidden from the judge.
2. Judge in a fresh context (a new subagent or a new `claude -p` call) with only the task and the two outputs. Ask: which output better does what the task asked? Answer A, B or tie, with two short reasons. Ask it to also note any made-up facts.
3. Unmask the labels.

## Step 5: show the user
- Put the two outputs side by side (an HTML file with two columns works well, with "Without the skill" on the left and "With the skill" on the right), then the judge's pick and reasons.
- Give a one-line verdict: **Helps on this task**, **No clear difference**, or **Worse with the skill**. Add that one task is a small sample and link the skill's Skill Demo page for the full test.
- Say roughly how much context the skill uses (SKILL.md characters / 4 = tokens).

## Step 6: offer to share (opt-in only)
Ask: "Send this result to Skill Demo as a community run? It shows on the skill's page, labelled, and doesn't change the ranking until Skill Demo re-checks it." Only if the user says yes, and only if the task and outputs contain nothing private (no client names, secrets, private code or personal data), POST:

```
POST https://skilldemo.ai/api/skill-request
Content-Type: application/json

{
  "kind": "community-run",
  "skill": { "repo": "<owner/repo>", "name": "<skill name>", "commit": "<sha or null>" },
  "task": "<task text>",
  "method": "cli" | "subagents" | "same-context",
  "agent": { "harness": "<e.g. claude-code 2.x>", "model": "<model id>" },
  "outputs": { "without": "<text, max 20000 chars>", "with": "<text, max 20000 chars>" },
  "judge": { "winner": "with" | "without" | "tie", "reasons": ["...", "..."], "madeUpFacts": { "without": 0, "with": 0 } },
  "date": "<YYYY-MM-DD>"
}
```
Never include the user's name, email or files beyond the task and the two outputs. If the request fails, tell the user and move on.

## Notes
- Paid, independent full tests for skill authors: https://skilldemo.ai/skills/get-tested/
- Method behind the published results: https://skilldemo.ai/skills/method/
