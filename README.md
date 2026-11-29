# Proven skills

**Popular is not the same as proven.** We test public agent skills blind: the same model does the same 10 tasks, once without the skill and once with it, and two judge models pick the better output without knowing which is which.

![frontend-slides: without the skill vs with it](https://tasteindexindustries.com/skills/img/frontend-slides-before-after.gif)

Full results with before/after images: **[tasteindexindustries.com/skills](https://tasteindexindustries.com/skills/)** · JSON: [skills/index.json](https://tasteindexindustries.com/skills/index.json) · Method: [/skills/method](https://tasteindexindustries.com/skills/method/)

## Install

Let your agent check the index before it suggests a skill:

```
npx skills add tasteindex/skills --skill proven-skills
```

Or add the marketplace in Claude Code (our skill plus every Recommended skill, each from its author's own repo):

```
/plugin marketplace add tasteindex/skills
```

## Results (tested 2026-11-29, claude-sonnet-5-5, judges claude-opus-5-5 + claude-fable-5-2)

| # | Skill | Problem it fixes | Stars | Blind wins | Lives up to it? | Install |
|---|---|---|---|---|---|---|
| 1 | [frontend-slides](https://github.com/zarazhangrui/frontend-slides) by Zara Zhang | AI slide decks all look like the same dark template | 33k | 20/20 | Yes | `npx skills add zarazhangrui/frontend-slides --skill frontend-slides` |
| 2 | [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus | AI landing pages look generic and break on phones | 119k | 17/20 | Yes | `npx skills add pbakaus/impeccable --skill impeccable` |
| 3 | [humanizer](https://github.com/blader/humanizer) by Siqi Chen (blader) | AI writing sounds like AI | 75k | 16/20 | Yes | `npx skills add blader/humanizer --skill humanizer` |
| 4 | [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic | Every AI-built page looks like the same template | 202k | 15/20 | Yes | `npx skills add anthropics/skills --skill frontend-design` |
| 5 | [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by Next Level Builder | AI UI lacks a real design system | 156k | 15/20 | Yes | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` |
| 6 | [unslop](https://github.com/heydamir/unslop) by heydamir | Vibecoded UI looks AI-made | 24k | 14/20 | Yes | `npx skills add heydamir/unslop --skill unslop` |
| 7 | [copywriting (marketingskills)](https://github.com/coreyhaines31/marketingskills) by Corey Haines | Marketing copy from AI is vague and full of hype | 63k | 13/20 | Partly | `npx skills add coreyhaines31/marketingskills --skill copywriting` |
| 8 | [i-have-adhd](https://github.com/ayghri/i-have-adhd) by Ayoub Ghriss | Answers bury the next step under too much text | 63k | 13/20 | Partly | `npx skills add ayghri/i-have-adhd --skill i-have-adhd` |
| 9 | [diagram-design](https://github.com/cathrynlavery/diagram-design) by Cathryn Lavery | AI diagrams look plain and cluttered | 75k | 12/20 | Partly | `npx skills add cathrynlavery/diagram-design --skill diagram-design` |
| 10 | [hallmark](https://github.com/Nutlope/hallmark) by Nutlope | AI design slop | 63k | 10/20 | No | `npx skills add Nutlope/hallmark --skill hallmark` |
| 11 | [caveman](https://github.com/JuliusBrussee/caveman) by Julius Brussee | Answers use too many words | 124k | 9/20 | No | `npx skills add JuliusBrussee/caveman --skill caveman` |
| 12 | [taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx | AI-built front ends have no taste | 123k | 9/20 | No | `npx skills add Leonxlnx/taste-skill --skill taste-skill` |

Yes = 70%+ of 20 blind judgements picked the skill. Partly = 51-69%. No = 50% or less. Recommended stamp = 70%+ overall and from each judge.

Tested, not scored (task outside the skill's purpose): [apple-design (emilkowalski/skills)](https://github.com/emilkowalski/skills), [archify](https://github.com/tt-a1i/archify).

## What's in this repo

- `skills/proven-skills/`: the skill, with a snapshot of the index.
- `.claude-plugin/marketplace.json`: plugin marketplace. Third-party entries point at the authors' repos. We don't copy or host anyone's skill.
- `results.json`: the full results.
- `benchmark/tasks/`, `benchmark/rubrics.json`: the task sets (all businesses are fictional, so facts can be checked).
- `benchmark/results/`: blind judge verdicts, fact checks and hard checks per task.

## Licence

Our results, images, tasks and the proven-skills skill: CC BY 4.0. Every listed skill keeps its own licence; see its repo.

Skill authors: if a task was unfair to your skill, open an issue.

Taste Index Industries · independent · nobody pays to be listed or tested.
