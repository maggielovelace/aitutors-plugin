#!/usr/bin/env node
// scope-check — a contributor's pull request may only add or change Atlas content:
//   atlas/decks/<subject>/<slug>.json and atlas/clips/<subject>/<youtubeId>.json
// Anything else needs the owner. Changes to .github/ or atlas/tools/ (the checks themselves)
// are always named as such. CI runs this on pull requests from forks, from a trusted copy
// of the base branch:  node trusted/atlas/tools/scope-check.mjs --root pr --base <base sha>
// ALLOW_ALL=1 skips it (maintainer branches).
import { changedFiles, configure, isContentPath } from './lib.mjs';

configure(process.argv.slice(2));

if (process.env.ALLOW_ALL === '1') {
  console.log('Scope check skipped (ALLOW_ALL=1).');
  process.exit(0);
}

let files;
try { files = changedFiles(); } catch (e) { console.error(e.message); process.exit(2); }

const isGate = (p) => p.startsWith('.github/') || p.startsWith('atlas/tools/');
const gate = files.filter((f) => isGate(f.path));
const outside = files.filter((f) => !isContentPath(f.path) && !isGate(f.path));
const deleted = files.filter((f) => isContentPath(f.path) && f.status === 'D');

if (gate.length === 0 && outside.length === 0 && deleted.length === 0) {
  console.log(`✓ scope · ${files.length} file${files.length === 1 ? '' : 's'}, all in atlas/decks/ or atlas/clips/`);
  process.exit(0);
}
for (const f of gate) console.log(`✗ changes the checks or the workflow: ${f.path}`);
for (const f of outside) console.log(`✗ outside the Atlas content folders: ${f.path}`);
for (const f of deleted) console.log(`✗ deletes an Atlas item: ${f.path} (open an issue instead)`);
console.log('');
console.log('A contributor pull request may only add or edit files in atlas/decks/<subject>/ and atlas/clips/<subject>/.');
console.log('Move other changes to their own pull request, or open an issue: https://github.com/maggielovelace/aitutors-plugin/issues/new/choose');
process.exit(1);
