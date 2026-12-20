# Proven skills

**Popular is not the same as proven.** [Skill Demo](https://skilldemo.ai/skills/) tests public agent skills blind: the same model does the same tasks, once without the skill and once with it, and judge models pick the better output without knowing which is which.

Every result, side by side: **[skilldemo.ai/skills](https://skilldemo.ai/skills/)** · Playground: [skilldemo.ai/skills/try](https://skilldemo.ai/skills/try/) · JSON: [skills/index.json](https://skilldemo.ai/skills/index.json) · Method: [/skills/method](https://skilldemo.ai/skills/method/)

## Install

Let your agent check the index before it suggests a skill. The results ship with the skill (synced nightly), so it works offline with no connector:

```
npx skills add tasteindex/skills --skill proven-skills
```

Or add the marketplace in Claude Code (our skill plus every Recommended skill, each from its author's own repo):

```
/plugin marketplace add tasteindex/skills
```

## Use it as a connector (MCP)

Optional. Ask Claude, ChatGPT or Cursor "does this skill work?" and get the blind test result back. Add `https://skilldemo.ai/mcp` (no sign-in, read-only). Setup for each client: [mcp/README.md](mcp/README.md).

## Open dataset

Every full test as CSV and JSON, CC BY 4.0, refreshed nightly: [data/](data/) ([CSV](data/skill-demo-results.csv) · [JSON](data/skill-demo-results.json) · [column guide](data/README.md)). A readable list of every full test by use case, each linked to its side-by-side result page: [RESULTS.md](RESULTS.md).

Most searched: [ui-ux-pro-max](https://skilldemo.ai/skills/ui-ux-pro-max/) · [grill-me](https://skilldemo.ai/skills/grill-me/) · [impeccable](https://skilldemo.ai/skills/impeccable/) · [taste-skill](https://skilldemo.ai/skills/taste-skill/) · [caveman](https://skilldemo.ai/skills/caveman/)

<!-- results:start -->
## Results (updated 2026-12-20)

1086 skills tested on [skilldemo.ai](https://skilldemo.ai/skills/): 208 full tests (10 tasks, two blind judges), 61 of them beat plain Claude. Top 25 full tests:

| # | Skill | Problem it fixes | Blind wins | Beats plain Claude? | Install |
|---|---|---|---|---|---|
| 1 | [frontend-slides](https://skilldemo.ai/skills/frontend-slides/) by Zara Zhang | AI slide decks all look like the same dark template | 20/20 | Yes | `npx skills add zarazhangrui/frontend-slides --skill frontend-slides` |
| 2 | [one-pager (effective-html)](https://skilldemo.ai/skills/one-pager/) by plannotator | Ideas shared with teammates in too many words | 20/20 | Yes | `npx skills add plannotator/effective-html --skill one-pager` |
| 3 | [ui-design](https://skilldemo.ai/skills/ui-design-uizze/) by uizze | Interfaces look generic and fail basic usability | 20/20 | Yes | `npx skills add uizze/uizze --skill ui-design` |
| 4 | [interface-design](https://skilldemo.ai/skills/interface-design/) by dammyjay93 | Dashboards and admin panels look generic and unfinished | 20/20 | Yes | `npx skills add dammyjay93/interface-design --skill interface-design` |
| 5 | [prove-it](https://skilldemo.ai/skills/prove-it/) by DeadInternetStudios | Claims of done that were never checked | 10/10 | Yes | `npx skills add DeadInternetStudios/100x-engineer-skill --skill prove-it` |
| 6 | [guizang-ppt-skill](https://skilldemo.ai/skills/guizang-ppt/) by op7418 (歸藏) | Web slide decks look flat and generic | 19/20 | Yes | `npx skills add op7418/guizang-ppt-skill --skill guizang-ppt-skill` |
| 7 | ["Less text, more diagrams" prompt (Copybook)](https://skilldemo.ai/skills/more-diagrams-prompt/) by Vox (Copybook) | Claude Code's HTML pages are a wall of text | 19/20 | Yes | `Copy the prompt from https://copybook.page/t/make-html-pages-you-get-at-a-glance` |
| 8 | [design](https://skilldemo.ai/skills/design/) by jeremylongshore | Visual identity and UI lacking coherent system | 19/20 | Yes | `npx skills add jeremylongshore/tons-of-skills-marketplace --skill design` |
| 9 | [ui](https://skilldemo.ai/skills/ui-tw93/) by tw93 | Interfaces look generic and visually unpolished | 19/20 | Yes | `npx skills add tw93/Waza --skill ui` |
| 10 | [canvas-design](https://skilldemo.ai/skills/canvas-design/) by Anthropic | AI posters look like clip-art templates | 18/20 | Yes | `npx skills add anthropics/skills --skill canvas-design` |
| 11 | [oil-ui](https://skilldemo.ai/skills/oil-ui/) by oil-oil | UI changes made without checking the design direction | 18/20 | Yes | `npx skills add oil-oil/oil-ui --skill oil-ui` |
| 12 | [baoyu-slide-deck](https://skilldemo.ai/skills/baoyu-slide-deck/) by JimLiu | Slide decks take hours to design by hand | 18/20 | Yes | `npx skills add JimLiu/baoyu-skills --skill baoyu-slide-deck` |
| 13 | [data-storytelling](https://skilldemo.ai/skills/data-storytelling/) by wshobson | Numbers presented without a clear story | 18/20 | Yes | `npx skills add wshobson/agents --skill data-storytelling` |
| 14 | [writing-plans](https://skilldemo.ai/skills/writing-plans/) by obra | Multi-step tasks start coding before a plan exists | 9/10 | Yes | `npx skills add obra/superpowers --skill writing-plans` |
| 15 | [impeccable](https://skilldemo.ai/skills/impeccable/) by Paul Bakaus | AI landing pages look generic and break on phones | 17/20 | Yes | `npx skills add pbakaus/impeccable --skill impeccable` |
| 16 | [web-design-engineer (garden-skills)](https://skilldemo.ai/skills/web-design-engineer/) by ConardLi | Websites built without a clear visual system | 17/20 | Yes | `npx skills add ConardLi/garden-skills --skill web-design-engineer` |
| 17 | [sepia](https://skilldemo.ai/skills/sepia/) by Nanako0129 | AI fiction and prose that read machine-made | 17/20 | Yes | `npx skills add Nanako0129/sepia --skill sepia` |
| 18 | [auteur](https://skilldemo.ai/skills/auteur/) by NousResearch | Landing pages look like generic templates | 17/20 | Yes | `npx skills add NousResearch/hermes-agent --skill auteur` |
| 19 | [logo-design](https://skilldemo.ai/skills/logo-design/) by kaankiziltug | Logos that look generic or fail at scale | 17/20 | Yes | `npx skills add kaankiziltug/logo-design-skill --skill logo-design` |
| 20 | [huashu-design](https://skilldemo.ai/skills/huashu-design/) by alchaincyf (花叔) | AI prototypes and pages look unpolished | 15/18 | Yes | `npx skills add alchaincyf/huashu-design --skill huashu-design` |
| 21 | [humanizer](https://skilldemo.ai/skills/humanizer/) by Siqi Chen (blader) | AI writing sounds like AI | 16/20 | Yes | `npx skills add blader/humanizer --skill humanizer` |
| 22 | [unslop-text](https://skilldemo.ai/skills/unslop-text/) by DeadInternetStudios | Stiff, padded text that reads like AI | 16/20 | Yes | `npx skills add DeadInternetStudios/100x-engineer-skill --skill unslop-text` |
| 23 | [offers](https://skilldemo.ai/skills/offers/) by coreyhaines31 | Strong services fail because the offer lacks value | 16/20 | Yes | `npx skills add coreyhaines31/marketingskills --skill offers` |
| 24 | [design-taste](https://skilldemo.ai/skills/design-taste/) by ethanplusai | Designs default to generic fonts and colours | 16/20 | Yes | `npx skills add ethanplusai/designtaste --skill design-taste` |
| 25 | [test-driven-development](https://skilldemo.ai/skills/test-driven-development/) by addyosmani | Changes break existing behaviour without warning | 8/10 | Yes | `npx skills add addyosmani/agent-skills --skill test-driven-development` |

Yes = 70%+ of blind judgements picked the skill. Partly = 51-69%. No = 50% or less. Every result, including quick tests, is at [skilldemo.ai/skills](https://skilldemo.ai/skills/).
<!-- results:end -->

## What's in this repo

- `skills/proven-skills/`: the skill, with a snapshot of the full-test results (synced nightly by `scripts/sync.js`).
- `.claude-plugin/marketplace.json`: plugin marketplace. Third-party entries point at the authors' repos. We don't copy or host anyone's skill.
- `results.json`: the same full-test results.
- `benchmark/tasks/`, `benchmark/rubrics.json`: the task sets (all businesses are fictional, so facts can be checked).
- `benchmark/results/`: blind judge verdicts, fact checks and hard checks per task for the first 2026-11-30 batch.

## Licence

Our results, images, tasks and the proven-skills skill: CC BY 4.0. Every listed skill keeps its own licence; see its repo.

Skill authors: if a task was unfair to your skill, or you changed it since we tested it, open an issue or email hello@skilldemo.ai and we'll re-test it for free.

Skill Demo, a Taste Index product · independent · payment never changes a verdict or a ranking.
