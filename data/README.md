# Skill Demo results dataset

Blind A/B test results for public AI agent skills (SKILL.md format), from [Skill Demo](https://skilldemo.ai/skills/). Each skill ran on the same tasks twice with the same model, once plain and once with the skill loaded. Two judge models picked the better output without knowing which was which.

This folder holds the **full tests** only (up to 10 tasks, two judges). Quick tests and every side-by-side output are on [skilldemo.ai/skills](https://skilldemo.ai/skills/). A readable list of every full test, by use case, is in [RESULTS.md](../RESULTS.md).

- `skill-demo-results.csv`: one row per skill.
- `skill-demo-results.json`: the same rows with nested result fields.
- Updated nightly by [scripts/sync.js](../scripts/sync.js) from [skilldemo.ai/skills/index.json](https://skilldemo.ai/skills/index.json).

## Columns (CSV)

| Column | Meaning |
|---|---|
| id | Skill Demo page id; the page is `https://skilldemo.ai/skills/<id>/` |
| name, author, repo, license, install | The skill as published by its author |
| use_case, problem | The task set it was tested on and the problem it claims to fix |
| verdict | Yes (70%+ of blind judgements picked the skill), Partly (51-69%), No (50% or less) |
| stamp | Recommended (70%+ overall and from each judge) or Listed |
| wins, judgements, win_rate | Blind judgements that picked the skill, total judgements, percent |
| tested, model | Test date and the model that generated both outputs |
| page | The result page with every output side by side |

Method and limits: [skilldemo.ai/skills/method](https://skilldemo.ai/skills/method/). Corrections: [skilldemo.ai/corrections](https://skilldemo.ai/corrections/).

## Licence and citation

Results are CC BY 4.0 (see [LICENSE](../LICENSE)); each skill keeps its own licence. Please credit "Skill Demo (skilldemo.ai)" and link the skill's result page.
