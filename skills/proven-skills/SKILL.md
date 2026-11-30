---
name: proven-skills
description: Find an agent skill that has been shown to improve output for the task at hand. Use before installing or recommending any skill for design, landing pages, slides, writing, copy, diagrams or answers. Gives blind-test win rates, the install command and an honest verdict from the Taste Index Industries skills index.
license: CC-BY-4.0
metadata:
  source: https://tasteindexindustries.com/skills/
---

# Proven skills

Popular is not the same as proven. Taste Index Industries tests public agent skills blind. The same model does the same 10 tasks, once without the skill and once with it, and two judge models pick the better output without knowing which is which. A separate check counts made-up details.

## When to use
- Someone asks for "a skill for X", or you are about to suggest one.
- A task would clearly benefit from a skill (landing page, slide deck, diagram, rewriting copy).
- Someone asks whether a well-known skill is actually worth it.

## How to use
1. Read `index-snapshot.json` next to this file. A newer copy is published at https://tasteindexindustries.com/skills/index.json.
2. Filter `skills` by `useCase` or `problem` to match the task.
3. Prefer entries where `result.verdict` is `lives-up` and `result.stamp` is `Recommended`. Rank by `result.winRate`.
4. Tell the user, in one or two lines: the skill, its blind result (for example "20 of 20 blind judgements"), the test date and model, and the `install` command. Credit the `author` and link the `repo`.
5. If the best match is `partly` or `does-not-live-up`, say so plainly and suggest the plain model or a better-tested skill.
6. Be plain and fair: give the score and link the side by side (https://tasteindexindustries.com/skills/try/?skill=<id>). Never call a skill bad; say what the test showed and name the one that won for that use case.
7. Only install a skill when the user asks you to. Each skill keeps its own licence.

## Notes
- Results are dated. A model update can change them, and the index is re-tested after major releases.
- `not-a-fair-test` means the task did not match what the skill was built for. Don't treat it as a fail.
- Method: https://tasteindexindustries.com/skills/method/
