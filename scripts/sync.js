#!/usr/bin/env node
// Nightly sync: pulls the live Skill Demo index (https://skilldemo.ai/skills/index.json) and rewrites
// the bundled snapshot, results.json, the open dataset (data/*.csv|json, RESULTS.md) and the README results table. No dependencies (Node 18+).
// Run: node scripts/sync.js [path-or-url]   (default: the live index)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://skilldemo.ai';
const src = process.argv[2] || `${SITE}/skills/index.json`;

const VERDICT = { 'lives-up': 'Yes', partly: 'Partly', 'does-not-live-up': 'No', 'not-a-fair-test': 'Not a fair test' };
const compact = s => ({
  id: s.id, name: s.name, useCase: s.useCase, problem: s.problem || '', author: s.author, repo: s.repo, license: s.license,
  install: s.install, page: `${SITE}/skills/${s.id}/`,
  result: { wins: s.result.wins, judgements: s.result.judgements, winRate: s.result.winRate, verdict: s.result.verdict, stamp: s.result.stamp },
  tested: s.test.tested, ...(s.test.commit ? { commit: s.test.commit } : {}), model: s.test.generator,
});

(async () => {
  const live = /^https?:/.test(src) ? await (await fetch(src)).json() : JSON.parse(fs.readFileSync(src, 'utf8'));
  const all = live.skills || [];
  if (all.length < 100) throw new Error(`index looks short (${all.length} skills), not syncing`);
  const full = all.filter(s => s.tier !== 'lite' && s.result.verdict !== 'not-a-fair-test')
    .sort((a, b) => b.result.winRate - a.result.winRate || b.result.judgements - a.result.judgements);
  const quick = all.length - full.length;
  const updated = all.map(s => s.test.tested).sort().pop();
  const snap = {
    name: 'Skill Demo skills index (full tests)',
    description: 'Agent skills tested blind on Skill Demo: the same model on the same tasks, with and without the skill. Full tests only; quick tests and every page are at https://skilldemo.ai/skills/.',
    source: `${SITE}/skills/index.json`, updated, fullTests: full.length, quickTests: quick,
    license: 'CC BY 4.0 (our results); each skill keeps its own licence',
    verdicts: 'lives-up = 70%+ of blind judgements picked the skill; partly = 51-69%; does-not-live-up = 50% or less',
    skills: full.map(compact),
  };
  const json = JSON.stringify(snap, null, 1) + '\n';
  fs.writeFileSync(path.join(ROOT, 'skills/proven-skills/index-snapshot.json'), json);
  fs.writeFileSync(path.join(ROOT, 'results.json'), json);

  // Open dataset (Will 2026-12-20, backlinks card): every full test as CSV, plus a page linking each result.
  const csvq = v => { const t = v == null ? '' : String(v); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  const cols = ['id', 'name', 'author', 'use_case', 'problem', 'verdict', 'stamp', 'wins', 'judgements', 'win_rate', 'tested', 'model', 'repo', 'license', 'install', 'page'];
  const csv = [cols.join(',')].concat(full.map(s => [s.id, s.name, s.author, s.useCase, s.problem || '', VERDICT[s.result.verdict] || s.result.verdict, s.result.stamp, s.result.wins, s.result.judgements, s.result.winRate, s.test.tested, s.test.generator, s.repo, s.license, s.install, `${SITE}/skills/${s.id}/`].map(csvq).join(','))).join('\n') + '\n';
  fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'data/skill-demo-results.csv'), csv);
  fs.writeFileSync(path.join(ROOT, 'data/skill-demo-results.json'), json);
  const byUse = {}; full.forEach(s => (byUse[s.useCase || 'Other'] = byUse[s.useCase || 'Other'] || []).push(s));
  const all_md = `# Every full test on Skill Demo\n\nUpdated ${updated}. ${full.length} agent skills blind-tested in full on [skilldemo.ai](${SITE}/skills/) (up to 10 tasks, two blind judges), grouped by use case and sorted by blind win rate. Data: [data/skill-demo-results.csv](data/skill-demo-results.csv) and [JSON](data/skill-demo-results.json), CC BY 4.0. Method: [skilldemo.ai/skills/method](${SITE}/skills/method/).\n\nYes = 70%+ of blind judgements picked the skill. Partly = 51-69%. No = 50% or less.\n` +
    Object.keys(byUse).sort().map(u => `\n## ${u}\n\n| Skill | Author | Blind wins | Verdict | Tested |\n|---|---|---|---|---|\n` + byUse[u].map(s => `| [${s.name}](${SITE}/skills/${s.id}/) | ${(s.author || '').replace(/\|/g, '/')} | ${s.result.wins}/${s.result.judgements} | ${VERDICT[s.result.verdict] || s.result.verdict} | ${s.test.tested} |`).join('\n')).join('\n') + '\n';
  fs.writeFileSync(path.join(ROOT, 'RESULTS.md'), all_md);

  const rows = full.slice(0, 25).map((s, i) => `| ${i + 1} | [${s.name}](${SITE}/skills/${s.id}/) by ${s.author} | ${(s.problem || s.useCase || '').replace(/\|/g, '/')} | ${s.result.wins}/${s.result.judgements} | ${VERDICT[s.result.verdict] || s.result.verdict} | \`${s.install}\` |`);
  const yes = full.filter(s => s.result.verdict === 'lives-up').length;
  const table = `<!-- results:start -->\n## Results (updated ${updated})\n\n${all.length} skills tested on [skilldemo.ai](${SITE}/skills/): ${full.length} full tests (10 tasks, two blind judges), ${yes} of them beat plain Claude. Top ${rows.length} full tests:\n\n| # | Skill | Problem it fixes | Blind wins | Beats plain Claude? | Install |\n|---|---|---|---|---|---|\n${rows.join('\n')}\n\nYes = 70%+ of blind judgements picked the skill. Partly = 51-69%. No = 50% or less. Every result, including quick tests, is at [skilldemo.ai/skills](${SITE}/skills/).\n<!-- results:end -->`;
  const rp = path.join(ROOT, 'README.md'); const readme = fs.readFileSync(rp, 'utf8');
  if (!/<!-- results:start -->[\s\S]*<!-- results:end -->/.test(readme)) throw new Error('README has no results markers');
  fs.writeFileSync(rp, readme.replace(/<!-- results:start -->[\s\S]*<!-- results:end -->/, table));
  console.log(`synced ${full.length} full tests (${all.length} total), updated ${updated}`);
})().catch(e => { console.error(e.message); process.exit(1); });
