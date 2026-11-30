#!/usr/bin/env node
// new — scaffold an Atlas file from a topic id, then fill in the blanks.
//
//   node atlas/tools/new.mjs deck <topicId> [--slug <slug>] [--by <github-handle>] [--cards 10]
//   node atlas/tools/new.mjs clip <youtubeId> --topic <topicId> [--by <github-handle>]
//
// The empty fields fail atlas-check on purpose, so nothing half-made slips through.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ATLAS, rel, takenSlugs, topics } from './lib.mjs';

const [kind, id, ...rest] = process.argv.slice(2);
const opt = (name) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : undefined;
};
const fail = (msg) => { console.error(msg); process.exit(1); };

function handle() {
  const given = opt('by');
  if (given) return [given.replace(/^@/, '')];
  try {
    const h = execFileSync('git', ['config', 'github.user'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (h) return [h];
  } catch { /* not set */ }
  return [];
}

const kebab = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function write(path, data) {
  if (existsSync(path)) fail(`${rel(path)} already exists. Edit it, or pick another name.`);
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Created ${rel(path)}`);
  console.log(`Fill it in, then run: node atlas/tools/atlas-check.mjs ${rel(path)}`);
}

if (kind === 'deck') {
  const t = topics().get(id ?? '');
  if (!t) fail('Usage: node atlas/tools/new.mjs deck <topicId>. Topic ids are in atlas/topics/ks3.json and gcse.json.');
  const gcse = t.year === '10' || t.year === '11';
  if (!gcse && !['7', '8', '9'].includes(t.year)) fail(`Topic ${t.id} is not taught in a single year (${t.year}); pick another.`);
  const slug = opt('slug') ?? `${t.subject.toLowerCase()}-y${t.year}-${kebab(t.name)}`.slice(0, 80).replace(/-$/, '');
  if (takenSlugs().has(slug)) fail(`"${slug}" is an official Atlas slug. Pass --slug with another name.`);
  const n = Math.min(20, Math.max(10, Number(opt('cards') ?? 10)));
  const card = { front: '', back: '', hint: '', extra: '', misconception: '', taxonomyNode: t.id };
  write(join(ATLAS, 'decks', t.subject.toLowerCase(), `${slug}.json`), {
    $schema: '../../schema/deck.schema.json',
    kind: 'deck',
    slug,
    subjectCode: t.subject,
    strandKey: t.strand,
    title: `${t.name}, Year ${t.year}`,
    yearBand: t.year,
    ...(gcse ? { stage: 'GCSE' } : {}),
    madeBy: handle(),
    cards: Array.from({ length: n }, () => ({ ...card })),
  });
} else if (kind === 'clip') {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id ?? '')) fail('Usage: node atlas/tools/new.mjs clip <youtubeId> --topic <topicId>. The id is the 11 characters after v= in the link.');
  const t = topics().get(opt('topic') ?? '');
  if (!t) fail('Pass --topic <topicId> for the first chapter. Topic ids are in atlas/topics/.');
  const subject = t.subject === 'ENLI' ? 'ENLA' : t.subject; // English literature clips file under ENLA
  write(join(ATLAS, 'clips', subject.toLowerCase(), `${id}.json`), {
    $schema: '../../schema/clip.schema.json',
    kind: 'clip',
    youtubeId: id,
    title: '',
    channel: '',
    channelUrl: 'https://www.youtube.com/@',
    durationSec: 0,
    subjectCode: subject,
    madeBy: handle(),
    chapters: [{ topicId: t.id, startSec: 0, endSec: 0, keyPoints: ['', '', ''] }],
  });
} else {
  fail('Usage:\n  node atlas/tools/new.mjs deck <topicId> [--slug <slug>] [--by <handle>] [--cards 10]\n  node atlas/tools/new.mjs clip <youtubeId> --topic <topicId> [--by <handle>]');
}
