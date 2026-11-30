#!/usr/bin/env node
// atlas-check — checks Atlas decks and clips against atlas/STANDARD.md.
//
//   node atlas/tools/atlas-check.mjs <file> [<file> …]   check these files
//   node atlas/tools/atlas-check.mjs --changed           files that differ from origin/main
//   node atlas/tools/atlas-check.mjs --all               every deck and clip in atlas/
//
//   --root <repo> --base <ref>                           check another checkout (CI: the PR) against a ref
//
// ✓ passed · ! warning (does not fail) · ✗ error (must be fixed). Exit code 1 on any error.
// Zero dependencies, so CI never installs packages for a stranger's pull request.
// The aitutors.me import runs the product's own checks again after merge.
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SUBJECTS, baseVersion, changedFiles, configure, contentDir, isContentPath, jsonFiles, rel, takenSlugs, topics,
} from './lib.mjs';

// ── Rules shared with the product (lib/learner/flashcards.ts) ─────────────────

/** Multi-fact fronts. Deliberately conservative: only clear list cues trip it. */
const MULTI_FACT_PATTERNS = [
  /\b(name|list|give|state|identify|describe)\s+(me\s+)?(the\s+)?(two|three|four|five|six|seven|eight|nine|ten|[2-9])\b/i,
  /^\s*(please\s+)?list\b/i,
  /\b(name|list|give|state|identify)\s+the\b.+\band\s+(the|their)\b/i,
];
export const isMultiFactFront = (front) => MULTI_FACT_PATTERNS.some((re) => re.test(front));

const words = (s) => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
/** Words of 4+ characters that a hint shares with the back. */
export function hintLeaks(hint, back) {
  const backWords = new Set(words(back).filter((w) => w.length >= 4));
  return [...new Set(words(hint).filter((w) => backWords.has(w)))];
}

const CLOZE_BLANK = /\{\{(.+?)\}\}/g;
const blankCount = (s) => (s.match(CLOZE_BLANK) ?? []).length;

const CARD_TYPES = ['basic', 'basic_reversed', 'type_in', 'cloze', 'cloze_multi'];
const MAX_TEXT = 500;
const MAX_EXTRA = 700;

/** https only; bbc.co.uk/bitesize or thenational.academy (any subdomain of either). */
export function allowedSource(raw) {
  let u;
  try { u = new URL(raw); } catch { return false; }
  if (u.protocol !== 'https:') return false;
  const host = u.hostname.toLowerCase();
  const under = (d) => host === d || host.endsWith(`.${d}`);
  if (under('bbc.co.uk')) return u.pathname === '/bitesize' || u.pathname.startsWith('/bitesize/');
  return under('thenational.academy');
}

// ── Small helpers ─────────────────────────────────────────────────────────────

const HANDLE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isInt = (v) => Number.isInteger(v);
const quote = (s) => `"${s.length > 48 ? `${s.slice(0, 45)}…` : s}"`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** British spellings are advisory: a warning, never an error. */
const US_SPELLINGS = {
  color: 'colour', colors: 'colours', colored: 'coloured', center: 'centre', centers: 'centres',
  fiber: 'fibre', fibers: 'fibres', liter: 'litre', liters: 'litres', behavior: 'behaviour',
  favorite: 'favourite', gray: 'grey', aluminum: 'aluminium', analyze: 'analyse', analyzed: 'analysed',
  vapor: 'vapour', labor: 'labour', neighbor: 'neighbour', flavor: 'flavour', humor: 'humour',
  odor: 'odour', tumor: 'tumour', defense: 'defence', mold: 'mould',
  esophagus: 'oesophagus', hemoglobin: 'haemoglobin', estrogen: 'oestrogen', feces: 'faeces',
  anemia: 'anaemia', organize: 'organise', organized: 'organised', recognize: 'recognise',
  realize: 'realise', specialized: 'specialised', catalog: 'catalogue',
  math: 'maths', fertilizer: 'fertiliser', fertilizers: 'fertilisers', sulphur: 'sulfur',
};

/** Personal details never belong in an item. */
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const PHONE = /(?:\+44\s?7\d{3}|\b07\d{3})\s?\d{3}\s?\d{3}\b/;

function textChecks(label, value, r) {
  if (!isText(value)) return;
  if (EMAIL.test(value) || PHONE.test(value)) r.error(`${label} looks like it holds an email address or phone number`);
  for (const w of words(value)) {
    if (US_SPELLINGS[w]) r.warn(`${label} · "${w}" → "${US_SPELLINGS[w]}" (British spelling)`);
  }
}

function makersCheck(item, r) {
  if (!Array.isArray(item.madeBy) || item.madeBy.length === 0) {
    r.error('madeBy needs at least one GitHub handle, e.g. ["your-handle"]');
    return;
  }
  for (const h of item.madeBy) {
    if (typeof h !== 'string' || !HANDLE.test(h)) {
      r.error(`madeBy · ${JSON.stringify(h)} is not a GitHub handle (no "@", letters, digits and hyphens)`);
    }
  }
}

function unknownKeys(obj, allowed, where, r) {
  for (const k of Object.keys(obj)) if (!allowed.includes(k)) r.error(`${where}unknown field "${k}"`);
}

class Report {
  constructor(path) { this.path = path; this.oks = []; this.warnings = []; this.errors = []; this.kind = null; }
  ok(m) { this.oks.push(m); }
  warn(m) { this.warnings.push(m); }
  error(m) { this.errors.push(m); }
}

// ── Decks ─────────────────────────────────────────────────────────────────────

const DECK_KEYS = ['$schema', 'kind', 'slug', 'subjectCode', 'strandKey', 'title', 'yearBand', 'stage', 'madeBy', 'sources', 'cards'];
const CARD_KEYS = ['front', 'back', 'hint', 'extra', 'misconception', 'taxonomyNode', 'cardType', 'tier', 'serial'];

function checkDeck(deck, path, r, ctx) {
  const where = rel(path);
  const inTree = where.startsWith('atlas/decks/');
  unknownKeys(deck, DECK_KEYS, '', r);

  // Identity
  if (typeof deck.slug !== 'string' || !SLUG.test(deck.slug) || deck.slug.length < 3 || deck.slug.length > 80) {
    r.error('slug must be 3–80 characters of lower-case letters, digits and single hyphens');
  } else {
    if (inTree && basename(path, '.json') !== deck.slug) r.error(`the file name must be the slug: ${deck.slug}.json`);
    if (takenSlugs().has(deck.slug)) r.error(`slug "${deck.slug}" is already an official Atlas deck; pick another`);
    const twins = (ctx.slugPaths.get(deck.slug) ?? []).filter((p) => p !== where);
    if (twins.length) r.error(`slug "${deck.slug}" is already used by ${twins.join(', ')}`);
  }
  if (!SUBJECTS.includes(deck.subjectCode)) {
    r.error(`subjectCode must be one of ${SUBJECTS.join(' ')}`);
  } else if (inTree && basename(dirname(path)) !== deck.subjectCode.toLowerCase()) {
    r.error(`a ${deck.subjectCode} deck lives in atlas/decks/${deck.subjectCode.toLowerCase()}/`);
  }
  if (!isText(deck.strandKey)) r.error('strandKey is required (the strand of the cards\' topics)');
  if (!isText(deck.title)) r.error('title is required');
  else {
    const same = (ctx.titlePaths.get(deck.title.trim().toLowerCase()) ?? []).filter((p) => p !== where);
    if (same.length) r.error(`title "${deck.title}" is already used by ${same.join(', ')}; titles are unique`);
    if (deck.title.length > 100) r.error('title is longer than 100 characters');
  }
  textChecks('title', deck.title, r);

  const gcse = deck.stage !== undefined;
  if (gcse && deck.stage !== 'GCSE') r.error('stage may only be "GCSE" (leave it out for Key Stage 3)');
  const years = gcse ? ['10', '11'] : ['7', '8', '9'];
  if (deck.yearBand !== undefined && !years.includes(deck.yearBand)) {
    r.error(`yearBand must be ${years.map((y) => `"${y}"`).join(', ')}${gcse ? ' for a GCSE deck' : ' (add "stage": "GCSE" for Years 10–11)'}`);
  }
  // Every strand already has its one mixed-year deck, and the product allows only one per strand,
  // so a community deck always names its year.
  if (deck.yearBand === undefined) {
    r.error(`yearBand is required: ${years.map((y) => `"${y}"`).join(', ')}${gcse ? '' : ' (every strand already has its mixed-year deck)'}`);
  }
  makersCheck(deck, r);
  if (deck.sources !== undefined) {
    if (!Array.isArray(deck.sources)) r.error('sources must be a list of links');
    else for (const s of deck.sources) {
      if (typeof s !== 'string' || !allowedSource(s)) r.error(`sources · ${JSON.stringify(s)} is not an https link to bbc.co.uk/bitesize or thenational.academy`);
    }
  }

  // Cards
  const cards = Array.isArray(deck.cards) ? deck.cards : null;
  if (!cards) { r.error('cards must be a list'); return; }
  if (cards.length < 10 || cards.length > 20) r.error(`a deck holds 10–20 cards; this one has ${cards.length}`);

  const base = ctx.base;
  const seenFronts = new Map();
  const nodes = new Set();
  const topicYears = new Set();
  let withMisconception = 0;
  let clozeKinds = 0;

  cards.forEach((card, i) => {
    const n = `card ${i + 1}`;
    if (!card || typeof card !== 'object' || Array.isArray(card)) { r.error(`${n} is not an object`); return; }
    unknownKeys(card, CARD_KEYS, `${n} · `, r);
    for (const f of ['front', 'back', 'hint', 'extra', 'taxonomyNode']) {
      if (!isText(card[f])) r.error(`${n} · ${f} is required`);
    }
    for (const f of ['front', 'back', 'hint', 'misconception']) {
      if (isText(card[f]) && card[f].length > MAX_TEXT) r.error(`${n} · ${f} is longer than ${MAX_TEXT} characters`);
    }
    if (isText(card.extra) && card.extra.length > MAX_EXTRA) r.error(`${n} · extra is longer than ${MAX_EXTRA} characters`);
    if (card.misconception !== undefined && card.misconception !== null && typeof card.misconception !== 'string') {
      r.error(`${n} · misconception must be text`);
    }
    if (isText(card.misconception)) withMisconception += 1;
    for (const f of ['front', 'back', 'hint', 'extra', 'misconception']) textChecks(`${n} · ${f}`, card[f], r);

    const type = card.cardType ?? 'basic';
    if (!CARD_TYPES.includes(type)) r.error(`${n} · cardType must be one of ${CARD_TYPES.join(', ')}`);
    if (type === 'cloze' || type === 'cloze_multi') clozeKinds += 1;

    if (isText(card.front)) {
      const key = card.front.trim().toLowerCase();
      if (seenFronts.has(key)) r.error(`${n} · same front as card ${seenFronts.get(key)}`);
      else seenFronts.set(key, i + 1);
      if (isMultiFactFront(card.front)) r.error(`${n} · asks for more than one fact: ${quote(card.front)}. Split it into one card per fact`);
      const blanks = blankCount(card.front);
      if (type === 'cloze' && blanks !== 1) r.error(`${n} · a cloze front has exactly one {{blank}}; this has ${blanks}`);
      if (type === 'cloze_multi' && (blanks < 2 || blanks > 4)) r.error(`${n} · a cloze_multi front has 2–4 {{blanks}}; this has ${blanks}`);
      if (type !== 'cloze' && type !== 'cloze_multi' && blanks > 0) r.error(`${n} · {{…}} blanks need cardType "cloze" or "cloze_multi"`);
    }
    if (isText(card.hint) && isText(card.back)) {
      const leaked = hintLeaks(card.hint, card.back);
      if (leaked.length) r.error(`hint leak · ${n} · ${leaked.map((w) => `"${w}"`).join(', ')}`);
    }

    if (card.tier !== undefined) {
      if (!gcse) r.error(`${n} · tier is for GCSE decks only`);
      else if (!['both', 'higher'].includes(card.tier)) r.error(`${n} · tier must be "both" or "higher"`);
    }

    if (card.serial !== undefined && !base) r.error(`${n} · leave serial out; it is added after your deck is merged`);

    if (isText(card.taxonomyNode)) {
      const t = topics().get(card.taxonomyNode);
      if (!t) { r.error(`${n} · taxonomyNode "${card.taxonomyNode}" is not in atlas/topics/`); return; }
      nodes.add(t.id);
      topicYears.add(t.year);
      if (SUBJECTS.includes(deck.subjectCode) && t.subject !== deck.subjectCode) {
        r.error(`${n} · topic ${t.id} is ${t.subject}, but the deck is ${deck.subjectCode}`);
      }
      if (isText(deck.strandKey) && t.strand !== deck.strandKey) {
        r.error(`${n} · topic ${t.id} is on strand "${t.strand}", but the deck's strandKey is "${deck.strandKey}"`);
      }
      if (!years.includes(t.year)) {
        r.error(`${n} · topic ${t.id} is Year ${t.year}${gcse ? '; a GCSE deck uses Year 10–11 topics' : '; a Key Stage 3 deck uses Year 7–9 topics'}`);
      } else if (deck.yearBand !== undefined && t.year !== deck.yearBand) {
        r.error(`${n} · topic ${t.id} is Year ${t.year}, but the deck's yearBand is "${deck.yearBand}"`);
      }
    }
  });

  if (base) checkSerials(cards, base, r);

  if (cards.length && withMisconception * 3 < cards.length * 2) {
    r.error(`common mistakes · ${withMisconception} of ${cards.length} cards have a misconception; at least two in three need one`);
  }
  if (cards.length && clozeKinds * 2 >= cards.length) r.warn('most cards are cloze; keep cloze for the cards that need it');

  // Summary lines
  {
    const yr = deck.yearBand ? ` · Year ${deck.yearBand}` : gcse ? ' · GCSE' : '';
    r.ok(`${cards.length} cards${yr} · ${withMisconception} with a common mistake`);
  }
  if (nodes.size) {
    const ys = [...topicYears].sort((a, b) => Number(a) - Number(b));
    const yText = ys.length === 1 ? `Year ${ys[0]}` : `Years ${ys[0]}–${ys[ys.length - 1]}`;
    r.ok(`topics ${[...nodes].join(' ')}, all ${yText}`);
  }
}

/**
 * Serials on an edited deck. They are written by the weekly import and never by hand, so:
 * every serial stays unique, every serial in the merged deck is still there, no new serial
 * appears, and each card keeps its own serial at its own position. Once a deck is imported
 * (it has serials) it may change its words, not its cards: the import gate refuses a card
 * added or removed, so a new card is a new deck. Removals go through an issue.
 */
function checkSerials(cards, base, r) {
  const before = (Array.isArray(base.cards) ? base.cards : []).map((c) => (c && typeof c.serial === 'string' ? c.serial : null));
  const known = new Set(before.filter(Boolean));
  const now = cards.map((c) => (c && typeof c === 'object' && 'serial' in c ? c.serial : null));
  const where = new Map();
  if (known.size > 0 && cards.length > before.length) {
    for (let i = before.length; i < cards.length; i += 1) {
      r.error(`card ${i + 1} · is new; a merged deck may change its words, not its cards. Put new cards in a new deck`);
    }
  }
  now.forEach((s, i) => {
    if (s === null || s === undefined) return;
    if (typeof s !== 'string') { r.error(`card ${i + 1} · serial must be text`); return; }
    if (where.has(s)) r.error(`card ${i + 1} · serial "${s}" is also on card ${where.get(s) + 1}; each serial is used once`);
    else where.set(s, i);
    if (!known.has(s)) r.error(`card ${i + 1} · serial "${s}" is new; serials are added by the import, never by hand`);
  });
  before.forEach((s, i) => {
    if (!s || now[i] === s) return;
    if (where.has(s)) {
      r.error(`card ${i + 1} · its serial "${s}" moved to card ${where.get(s) + 1}; keep every card in its place`);
    } else if (i >= cards.length) {
      r.error(`card ${i + 1} (serial "${s}") was removed; ask for removals with the Fix a card form`);
    } else {
      r.error(`card ${i + 1} · lost its serial "${s}"; keep it as it was`);
    }
  });
}

// ── Clips ─────────────────────────────────────────────────────────────────────

/** Clip subjects: English literature clips file under ENLA, as in the product's clip catalogue. */
const CLIP_SUBJECTS = ['MATH', 'ENLA', 'BIOL', 'CHEM', 'PHYS', 'HIST', 'GEOG'];
const clipSubjectOf = (topicSubject) => (topicSubject === 'ENLI' ? 'ENLA' : topicSubject);

const CLIP_KEYS = ['$schema', 'kind', 'youtubeId', 'title', 'channel', 'channelUrl', 'durationSec', 'uploadDate', 'subjectCode', 'madeBy', 'chapters'];
const CHAPTER_KEYS = ['topicId', 'startSec', 'endSec', 'keyPoints'];

function checkClip(clip, path, r, ctx) {
  const where = rel(path);
  const inTree = where.startsWith('atlas/clips/');
  unknownKeys(clip, CLIP_KEYS, '', r);

  if (typeof clip.youtubeId !== 'string' || !YOUTUBE_ID.test(clip.youtubeId)) {
    r.error('youtubeId must be the 11-character id from the video link');
  } else {
    if (inTree && basename(path, '.json') !== clip.youtubeId) r.error(`the file name must be the video id: ${clip.youtubeId}.json`);
    const twins = (ctx.clipPaths.get(clip.youtubeId) ?? []).filter((p) => p !== where);
    if (twins.length) r.error(`video ${clip.youtubeId} already has a clip file: ${twins.join(', ')}`);
  }
  if (!CLIP_SUBJECTS.includes(clip.subjectCode)) {
    r.error(`subjectCode must be one of ${CLIP_SUBJECTS.join(' ')} (English literature clips use ENLA)`);
  } else if (inTree && basename(dirname(path)) !== clip.subjectCode.toLowerCase()) {
    r.error(`a ${clip.subjectCode} clip lives in atlas/clips/${clip.subjectCode.toLowerCase()}/`);
  }
  for (const f of ['title', 'channel']) if (!isText(clip[f])) r.error(`${f} is required`);
  textChecks('title', clip.title, r);
  let channelOk = false;
  try {
    const u = new URL(clip.channelUrl);
    channelOk = clip.channelUrl.startsWith('https://www.youtube.com/@') && u.pathname.length > 2;
  } catch { /* not a URL */ }
  if (!channelOk) r.error('channelUrl must be the channel\'s https://www.youtube.com/@… link');
  if (!isInt(clip.durationSec) || clip.durationSec <= 0) r.error('durationSec must be the video length in whole seconds');
  if (clip.uploadDate !== undefined) {
    const d = /^\d{4}-\d{2}-\d{2}$/.test(clip.uploadDate ?? '') ? new Date(`${clip.uploadDate}T00:00:00Z`) : null;
    if (!d || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== clip.uploadDate) r.error('uploadDate must be a real date, YYYY-MM-DD');
    else if (d > new Date()) r.error('uploadDate is in the future');
  }
  makersCheck(clip, r);

  const chapters = Array.isArray(clip.chapters) ? clip.chapters : null;
  if (!chapters || chapters.length === 0) { r.error('chapters must list at least one chapter'); return; }
  let prevEnd = 0;
  let total = 0;
  const ids = [];
  chapters.forEach((ch, i) => {
    const n = `chapter ${i + 1}`;
    if (!ch || typeof ch !== 'object' || Array.isArray(ch)) { r.error(`${n} is not an object`); return; }
    unknownKeys(ch, CHAPTER_KEYS, `${n} · `, r);
    const t = topics().get(ch.topicId);
    if (!t) r.error(`${n} · topicId ${JSON.stringify(ch.topicId)} is not in atlas/topics/`);
    else {
      if (ids.includes(t.id)) r.error(`${n} · topic ${t.id} already has a chapter in this video; time each topic once`);
      ids.push(t.id);
      if (CLIP_SUBJECTS.includes(clip.subjectCode) && clipSubjectOf(t.subject) !== clip.subjectCode) {
        r.error(`${n} · topic ${t.id} files under ${clipSubjectOf(t.subject)}, but the clip is ${clip.subjectCode}`);
      }
    }
    if (!isInt(ch.startSec) || !isInt(ch.endSec) || ch.startSec < 0) {
      r.error(`${n} · startSec and endSec must be whole seconds`);
    } else {
      const len = ch.endSec - ch.startSec;
      if (len < 30) r.error(`${n} · is ${len}s long; a chapter runs at least 30 seconds`);
      if (len > 900) r.error(`${n} · is ${mmss(len)} long; a chapter runs at most 15 minutes`);
      if (ch.startSec < prevEnd) r.error(`${n} · starts at ${mmss(ch.startSec)}, before chapter ${i} ends (${mmss(prevEnd)})`);
      if (isInt(clip.durationSec) && ch.endSec > clip.durationSec) r.error(`${n} · ends at ${mmss(ch.endSec)}, after the video ends (${mmss(clip.durationSec)})`);
      prevEnd = Math.max(prevEnd, ch.endSec);
      total += Math.max(0, len);
    }
    const kp = Array.isArray(ch.keyPoints) ? ch.keyPoints : [];
    if (kp.length !== 3) r.error(`${n} has ${kp.length} key point${kp.length === 1 ? '' : 's'} (needs 3)`);
    kp.forEach((p, j) => {
      if (!isText(p)) r.error(`${n} · key point ${j + 1} is empty`);
      else {
        if (p.length > 200) r.warn(`${n} · key point ${j + 1} is long; keep it to one sentence`);
        textChecks(`${n} · key point ${j + 1}`, p, r);
      }
    });
  });
  const mins = Math.max(1, Math.round(total / 60));
  r.ok(`${chapters.length} chapter${chapters.length === 1 ? '' : 's'} · ${mins} min${ids.length ? ` · topics ${ids.join(' ')}` : ''}`);
}

// ── Driver ────────────────────────────────────────────────────────────────────

function indexTree() {
  const slugPaths = new Map();
  const clipPaths = new Map();
  const titlePaths = new Map();
  for (const p of jsonFiles(join(contentDir(), 'atlas', 'decks'))) {
    const k = basename(p, '.json');
    slugPaths.set(k, [...(slugPaths.get(k) ?? []), rel(p)]);
    try {
      const t = JSON.parse(readFileSync(p, 'utf8')).title;
      if (typeof t === 'string' && t.trim()) {
        const key = t.trim().toLowerCase();
        titlePaths.set(key, [...(titlePaths.get(key) ?? []), rel(p)]);
      }
    } catch { /* a broken file is reported when it is checked */ }
  }
  for (const p of jsonFiles(join(contentDir(), 'atlas', 'clips'))) {
    const k = basename(p, '.json');
    clipPaths.set(k, [...(clipPaths.get(k) ?? []), rel(p)]);
  }
  return { slugPaths, clipPaths, titlePaths };
}

export function checkFile(path, tree = indexTree()) {
  const r = new Report(rel(path));
  let item;
  try {
    item = JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    r.error(`not valid JSON: ${e.message}`);
    return r;
  }
  if (!item || typeof item !== 'object' || Array.isArray(item)) { r.error('the file must hold one JSON object'); return r; }
  let base = null;
  const old = baseVersion(rel(path));
  if (old) { try { base = JSON.parse(old); } catch { base = null; } }
  const ctx = { ...tree, base };
  const where = rel(path);
  r.kind = item.kind;
  if (item.kind === 'deck') {
    if (where.startsWith('atlas/clips/')) r.error('a deck file belongs in atlas/decks/');
    checkDeck(item, path, r, ctx);
  } else if (item.kind === 'clip') {
    if (where.startsWith('atlas/decks/')) r.error('a clip file belongs in atlas/clips/');
    checkClip(item, path, r, ctx);
  } else {
    r.error('kind must be "deck" or "clip"');
  }
  return r;
}

/** Resolve the command line into a list of files to check. */
export function targets(argv) {
  if (argv.includes('--all')) {
    return [...jsonFiles(join(contentDir(), 'atlas', 'decks')), ...jsonFiles(join(contentDir(), 'atlas', 'clips'))];
  }
  if (argv.includes('--changed')) {
    return changedFiles()
      .filter((f) => f.status !== 'D' && isContentPath(f.path))
      .map((f) => join(contentDir(), f.path));
  }
  // A path is taken from the current folder first, then from --root.
  return argv.filter((a) => !a.startsWith('--')).map((a) => {
    const here = resolve(a);
    return existsSync(here) ? here : resolve(contentDir(), a);
  });
}

const useColour = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, s) => (useColour ? `\x1b[${code}m${s}\x1b[0m` : s);

export function print(reports) {
  const gh = process.env.GITHUB_ACTIONS === 'true';
  for (const r of reports) {
    console.log(paint('1', r.path.replace(/^atlas\//, '')));
    if (r.errors.length === 0) r.oks.forEach((m) => console.log(`${paint('32', '✓')} ${m}`));
    r.warnings.forEach((m) => console.log(`${paint('33', '!')} ${m}`));
    r.errors.forEach((m) => console.log(`${paint('31', '✗')} ${m}`));
    if (gh) {
      r.errors.forEach((m) => console.log(`::error file=${r.path}::${m}`));
      r.warnings.forEach((m) => console.log(`::warning file=${r.path}::${m}`));
    }
  }
  const errors = reports.reduce((n, r) => n + r.errors.length, 0);
  const warnings = reports.reduce((n, r) => n + r.warnings.length, 0);
  console.log('');
  if (reports.length === 0) console.log('No Atlas decks or clips to check.');
  else if (errors) console.log(paint('31', `${errors} to fix.`) + ` Ask your agent: "fix the atlas-check findings".`);
  else console.log(paint('32', `All clean.`) + (warnings ? ` ${warnings} warning${warnings === 1 ? '' : 's'} to read; they do not block.` : ''));
  return errors;
}

function main() {
  const argv = configure(process.argv.slice(2));
  if (argv.includes('--help') || argv.includes('-h') || argv.length === 0) {
    console.log('Usage: node atlas/tools/atlas-check.mjs [--root <repo>] [--base <ref>] <file…> | --changed | --all');
    process.exit(argv.length === 0 ? 1 : 0);
  }
  let files;
  try { files = targets(argv); } catch (e) { console.error(e.message); process.exit(2); }
  const missing = files.filter((f) => !existsSync(f));
  if (missing.length) { missing.forEach((f) => console.error(`No such file: ${rel(f)}`)); process.exit(2); }
  const tree = indexTree();
  const errors = print(files.map((f) => checkFile(f, tree)));
  process.exit(errors ? 1 : 0);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
