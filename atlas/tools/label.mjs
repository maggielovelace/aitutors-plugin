#!/usr/bin/env node
// label — decide the labels for an Atlas pull request.
//
//   node atlas/tools/label.mjs [--root <repo>] [--base <ref>]
//
// Prints one label per line and, in GitHub Actions, writes `labels=a,b,c` to
// $GITHUB_OUTPUT and a short table to $GITHUB_STEP_SUMMARY. It never fails the
// build: atlas-check is the gate, this only sorts the review queue.
//
// Labels: atlas · deck and/or clip · new and/or edit · ready-for-review or needs-fixes
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkFile } from './atlas-check.mjs';
import { changedFiles, configure, contentDir, isContentPath } from './lib.mjs';

configure(process.argv.slice(2));
let files = [];
try {
  files = changedFiles().filter((f) => isContentPath(f.path) && f.status !== 'D');
} catch (e) {
  console.error(e.message);
}

const labels = new Set(files.length ? ['atlas'] : []);
const rows = [];
let errors = 0;
for (const f of files) {
  const r = checkFile(join(contentDir(), f.path));
  errors += r.errors.length;
  if (f.path.startsWith('atlas/decks/')) labels.add('deck');
  if (f.path.startsWith('atlas/clips/')) labels.add('clip');
  labels.add(f.status === 'A' ? 'new' : 'edit');
  rows.push(`| \`${f.path}\` | ${f.status === 'A' ? 'new' : 'edit'} | ${r.errors.length ? `${r.errors.length} to fix` : 'clean'} | ${r.warnings.length} |`);
}
if (files.length) labels.add(errors ? 'needs-fixes' : 'ready-for-review');

const list = [...labels];
list.forEach((l) => console.log(l));

if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `labels=${list.join(',')}\n`);
if (process.env.GITHUB_STEP_SUMMARY && files.length) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, [
    '### Atlas check',
    '',
    '| File | | Check | Warnings |',
    '|---|---|---|---|',
    ...rows,
    '',
    `Labels: ${list.map((l) => `\`${l}\``).join(' ')}`,
    '',
  ].join('\n'));
}
