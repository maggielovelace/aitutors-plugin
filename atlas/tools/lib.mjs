// Shared helpers for the Atlas tools. Zero dependencies: Node 18+ only.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ATLAS = join(ROOT, 'atlas');
export const REPO_URL = 'https://github.com/maggielovelace/aitutors-plugin';

export const SUBJECTS = ['MATH', 'ENLA', 'ENLI', 'BIOL', 'CHEM', 'PHYS', 'HIST', 'GEOG'];
export const SUBJECT_NAMES = {
  MATH: 'Maths', ENLA: 'English language', ENLI: 'English literature', BIOL: 'Biology',
  CHEM: 'Chemistry', PHYS: 'Physics', HIST: 'History', GEOG: 'Geography',
};

/** Repo-relative path with forward slashes, whatever the OS. */
export const rel = (p) => relative(ROOT, resolve(p)).split(sep).join('/');

export function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

let topicCache = null;
/** Every public topic, keyed by id: { id, subject, strand, year, name, file }. */
export function topics() {
  if (topicCache) return topicCache;
  topicCache = new Map();
  for (const file of ['ks3', 'gcse']) {
    const path = join(ATLAS, 'topics', `${file}.json`);
    if (!existsSync(path)) continue;
    for (const t of readJson(path)) topicCache.set(t.id, { ...t, file });
  }
  return topicCache;
}

export function takenSlugs() {
  const path = join(ATLAS, 'topics', 'taken-slugs.json');
  return new Set(existsSync(path) ? readJson(path) : []);
}

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
}

/** The ref a pull request is compared with. BASE_REF overrides it. */
export function baseRef() {
  if (process.env.BASE_REF) return process.env.BASE_REF;
  for (const ref of ['origin/main', 'main']) {
    try { git(['rev-parse', '--verify', '--quiet', ref]); return ref; } catch { /* try the next */ }
  }
  return null;
}

/**
 * Files that differ from the base: committed on this branch, staged, unstaged
 * and untracked. Each entry is { path, status } with status A, M, D or R.
 */
export function changedFiles() {
  const base = baseRef();
  if (!base) throw new Error('Cannot find origin/main. Run `git fetch origin main`, or set BASE_REF.');
  let mergeBase = base;
  try { mergeBase = git(['merge-base', base, 'HEAD']).trim(); } catch { /* compare with the base itself */ }
  const out = new Map();
  for (const line of git(['diff', '--name-status', '-M', mergeBase]).split('\n')) {
    if (!line.trim()) continue;
    const parts = line.split('\t');
    const status = parts[0][0];
    if (status === 'R') {
      out.set(parts[1], { path: parts[1], status: 'D' });
      out.set(parts[2], { path: parts[2], status: 'A' });
    } else {
      out.set(parts[1], { path: parts[1], status });
    }
  }
  for (const line of git(['ls-files', '--others', '--exclude-standard']).split('\n')) {
    if (line.trim()) out.set(line.trim(), { path: line.trim(), status: 'A' });
  }
  return [...out.values()];
}

/** The base version of a file, or null when the file is new. */
export function baseVersion(path) {
  const base = baseRef();
  if (!base) return null;
  try { return git(['show', `${base}:${path}`]); } catch { return null; }
}

/** Every .json file under a folder, recursively. */
export function jsonFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...jsonFiles(p));
    else if (name.endsWith('.json')) out.push(p);
  }
  return out.sort();
}

/** Atlas content files: decks and clips only. */
export const isContentPath = (p) => /^atlas\/(decks|clips)\/[^/]+\/[^/]+\.json$/.test(p);
