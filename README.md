# Proven skills

**Popular is not the same as proven.** We test public agent skills blind: the same model does the same 10 tasks, once without the skill and once with it, and two judge models pick the better output without knowing which is which.

![frontend-slides: without the skill vs with it](https://tasteindex.co/skills/img/frontend-slides-before-after.gif)

Try every task side by side: **[tasteindex.co/skills/try](https://tasteindex.co/skills/try/)** · Full results with before/after images: **[tasteindex.co/skills](https://tasteindex.co/skills/)** · JSON: [skills/index.json](https://tasteindex.co/skills/index.json) · Method: [/skills/method](https://tasteindex.co/skills/method/)

## Install

Let your agent check the index before it suggests a skill:

```
npx skills add tasteindex/skills --skill proven-skills
```

Or add the marketplace in Claude Code (our skill plus every Recommended skill, each from its author's own repo):

```
/plugin marketplace add tasteindex/skills
```

## Use it as a connector (MCP)

Ask Claude, ChatGPT or Cursor "does this skill work?" and get the blind test result back. Add `https://skilldemo.ai/mcp` (no sign-in, read-only). Setup for each client: [mcp/README.md](mcp/README.md).

## Results (updated 2026-11-30, generator claude-sonnet-5-5, judges claude-opus-5-5 + claude-fable-5-2)

| # | Skill | Problem it fixes | Popularity | Blind wins | Lives up to it? | Install |
|---|---|---|---|---|---|---|
| 1 | [frontend-slides](https://github.com/zarazhangrui/frontend-slides) by Zara Zhang | AI slide decks all look like the same dark template | 33k stars | 20/20 | Yes | `npx skills add zarazhangrui/frontend-slides --skill frontend-slides` |
| 2 | [guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill) by op7418 (歸藏) | Web slide decks look flat and generic | 31k stars | 19/20 | Yes | `npx skills add op7418/guizang-ppt-skill --skill guizang-ppt-skill` |
| 3 | [canvas-design](https://github.com/anthropics/skills/tree/main/skills/canvas-design) by Anthropic | AI posters look like clip-art templates | 202k stars | 18/20 | Yes | `npx skills add anthropics/skills --skill canvas-design` |
| 4 | [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus | AI landing pages look generic and break on phones | 119k stars | 17/20 | Yes | `npx skills add pbakaus/impeccable --skill impeccable` |
| 5 | [huashu-design](https://github.com/alchaincyf/huashu-design) by alchaincyf (花叔) | AI prototypes and pages look unpolished | 31k stars | 15/18 | Yes | `npx skills add alchaincyf/huashu-design --skill huashu-design` |
| 6 | [humanizer](https://github.com/blader/humanizer) by Siqi Chen (blader) | AI writing sounds like AI | 75k stars | 16/20 | Yes | `npx skills add blader/humanizer --skill humanizer` |
| 7 | [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic | Every AI-built page looks like the same template | 202k stars | 15/20 | Yes | `npx skills add anthropics/skills --skill frontend-design` |
| 8 | [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by Next Level Builder | AI UI lacks a real design system | 156k stars | 15/20 | Yes | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` |
| 9 | ["Less text, more diagrams" prompt (Copybook)](https://copybook.page/t/make-html-pages-you-get-at-a-glance) by Vox (Copybook) | Claude Code's HTML pages are a wall of text | 729 saves (Copybook) | 15/20 | Yes | [copy the prompt](https://copybook.page/t/make-html-pages-you-get-at-a-glance) |
| 10 | [unslop](https://github.com/heydamir/unslop) by heydamir | Vibecoded UI looks AI-made | 24k stars | 14/20 | Yes | `npx skills add heydamir/unslop --skill unslop` |
| 11 | [copywriting (marketingskills)](https://github.com/coreyhaines31/marketingskills) by Corey Haines | Marketing copy from AI is vague and full of hype | 63k stars | 13/20 | Partly | `npx skills add coreyhaines31/marketingskills --skill copywriting` |
| 12 | [i-have-adhd](https://github.com/ayghri/i-have-adhd) by Ayoub Ghriss | Answers bury the next step under too much text | 63k stars | 13/20 | Partly | `npx skills add ayghri/i-have-adhd --skill i-have-adhd` |
| 13 | [diagram-design](https://github.com/cathrynlavery/diagram-design) by Cathryn Lavery | AI diagrams look plain and cluttered | 75k stars | 12/20 | Partly | `npx skills add cathrynlavery/diagram-design --skill diagram-design` |
| 14 | [hallmark](https://github.com/Nutlope/hallmark) by Nutlope | AI design slop | 63k stars | 10/20 | No | `npx skills add Nutlope/hallmark --skill hallmark` |
| 15 | [caveman](https://github.com/JuliusBrussee/caveman) by Julius Brussee | Answers use too many words | 124k stars | 9/20 | No | `npx skills add JuliusBrussee/caveman --skill caveman` |
| 16 | [taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx | AI-built front ends have no taste | 123k stars | 9/20 | No | `npx skills add Leonxlnx/taste-skill --skill taste-skill` |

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

Taste Index · independent · nobody pays to be listed or tested.
