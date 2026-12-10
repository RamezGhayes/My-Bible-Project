// Downloads STEPBible's TIPNR (Translators Individualised Proper Names with all References), CC BY 4.0,
// pinned to one commit, into data/names/ (not committed: the licence asks that copies of the file are not re-posted).
// Only the Arabic data we derive from it (content/people/names.json, made by tools/names/build.mjs) is committed.
// Source and licence: https://github.com/STEPBible/STEPBible-Data (Tyndale House Cambridge, CC BY 4.0).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const COMMIT = '5de0a47f35f0fc13dfe1430d104e5db8a4285f9c';
const FILE = 'Proper Nouns/TIPNR - Translators Individualised Proper Names with all References - STEPBible.org CC BY.txt';
const out = path.join(ROOT, 'data/names/tipnr.txt');
if (fs.existsSync(out)) { console.log('already there:', path.relative(ROOT, out)); process.exit(0); }
fs.mkdirSync(path.dirname(out), { recursive: true });
const tmp = fs.mkdtempSync(path.join(ROOT, 'data/names/.git-'));
try {
  const git = (...a) => execFileSync('git', a, { cwd: tmp, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 64 * 1024 * 1024 });
  git('init', '-q'); git('remote', 'add', 'origin', 'https://github.com/STEPBible/STEPBible-Data.git');
  git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', COMMIT);
  fs.writeFileSync(out, git('show', `${COMMIT}:${FILE}`));
  console.log('saved', path.relative(ROOT, out), fs.statSync(out).size, 'bytes, commit', COMMIT.slice(0, 10));
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
