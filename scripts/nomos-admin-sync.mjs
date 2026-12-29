import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { mkdtemp, readFile, writeFile, rename, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const baselinePath = resolve('docs/admin-articles.json');
const normalize = text => text.replace(/\s+/gu, ' ').trim();

export function parseArticle(sourceText, number) {
  const match = /(?:Άρθρο|Αρθρο)\s*(\d+[Α-Ω]?)/u.exec(sourceText);
  if (!match || match[1] !== number) throw new Error(`Article heading mismatch for ${number}`);
  const remainder = sourceText.slice(match.index + match[0].length).replace(/^["»]?\s*/u, '');
  if (/^[«"]?\d+\./u.test(remainder)) return { heading: null, text: remainder };
  const split = remainder.search(/\n\s*\n/u);
  if (split < 0) throw new Error(`Cannot identify heading for ${number}`);
  return {
    heading: normalize(remainder.slice(0, split)),
    text: remainder.slice(split).trim()
  };
}

export function compare(baseline, snapshot, date = new Date().toISOString().slice(0, 10)) {
  if (snapshot?.lawVisible !== true || !Array.isArray(snapshot.articles)) {
    throw new Error('Nomos law or article bodies are not visible');
  }
  const url = new URL(snapshot.sourceUrl);
  const match = /^\/nomos-ui\/ntArticle\/272581\/(.+)$/u.exec(url.pathname);
  if (url.origin !== 'https://nomosdb.gr' || !match) throw new Error('Unexpected Nomos source URL');
  const expected = baseline.articles.map(a => a.articleNumber);
  const requested = decodeURIComponent(match[1]).split(',');
  if (new Set(expected).size !== expected.length ||
      requested.length !== expected.length || expected.some(n => !requested.includes(n))) {
    throw new Error('Source URL does not match the baseline article set');
  }
  const entries = new Map();
  for (const article of snapshot.articles) {
    if (!expected.includes(article.articleNumber) || entries.has(article.articleNumber) ||
        typeof article.sourceText !== 'string' || article.sourceText.trim().length < 40) {
      throw new Error('Unexpected, duplicate, or incomplete article');
    }
    const marker = /(?:Άρθρο|Αρθρο)\s*(\d+[Α-Ω]?)/u.exec(article.sourceText);
    if (marker?.[1] !== article.articleNumber) throw new Error('Article heading mismatch');
    entries.set(article.articleNumber, article.sourceText.trim());
  }
  const missing = expected.filter(n => !entries.has(n));
  const changes = [];
  const articles = baseline.articles.map(old => {
    const sourceText = entries.get(old.articleNumber);
    if (!sourceText || normalize(old.sourceText) === normalize(sourceText)) return old;
    const parsed = parseArticle(sourceText, old.articleNumber);
    if (!parsed.text) throw new Error(`Empty text for ${old.articleNumber}`);
    changes.push({ articleNumber: old.articleNumber, before: old.sourceText, after: sourceText });
    return { ...old, ...parsed, sourceText, sourceUrl: url.href, effectiveDate: null, retrievedAt: date };
  });
  return { changes, missing, updated: { ...baseline, articles } };
}

async function serve() {
  const token = randomBytes(24).toString('hex');
  const directory = await mkdtemp(join(tmpdir(), 'nomos-admin-'));
  const server = createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.url !== '/' + token) { res.writeHead(404).end(); return; }
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>Nomos snapshot</h1><form method="post"><textarea name="data" rows="12" cols="70"></textarea><button>Save snapshot</button></form>');
      return;
    }
    if (req.method !== 'POST') { res.writeHead(405).end(); return; }
    let body = '';
    req.setEncoding('utf8');
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 4_000_000) req.destroy();
    });
    req.on('end', async () => {
      try {
        const snapshot = JSON.parse(new URLSearchParams(body).get('data'));
        if (snapshot?.lawVisible !== true || !Array.isArray(snapshot.articles)) throw new Error('Invalid snapshot');
        const path = join(directory, 'snapshot.json');
        await writeFile(path, JSON.stringify(snapshot), { mode: 0o600, flag: 'wx' });
        console.log('Snapshot: ' + path);
        res.writeHead(200, { 'Content-Type': 'text/plain' }).end('Snapshot saved. Return to Codex.');
        server.close();
      } catch {
        res.writeHead(400).end('Invalid snapshot');
      }
    });
  });
  server.listen(0, '127.0.0.1', () => console.log(`Open http://127.0.0.1:${server.address().port}/${token}`));
  setTimeout(() => server.close(), 600_000).unref();
}

async function showDiff(change) {
  const dir = await mkdtemp(join(tmpdir(), 'nomos-diff-'));
  try {
    const before = join(dir, 'before');
    const after = join(dir, 'after');
    await writeFile(before, change.before + '\n');
    await writeFile(after, change.after + '\n');
    const diff = spawnSync('diff', ['-u', '-L', 'baseline', '-L', 'Nomos', before, after], { encoding: 'utf8' });
    console.log(`\nArticle ${change.articleNumber}\n` + (diff.stdout || 'Text changed'));
  } finally { await rm(dir, { recursive: true, force: true }); }
}

async function main() {
  const [command, snapshotPath, ...flags] = process.argv.slice(2);
  if (command === 'serve') return serve();
  if (command !== 'check' || !snapshotPath || flags.some(f => f !== '--apply')) {
    throw new Error('Usage: nomos-admin-sync.mjs serve | check <snapshot.json> [--apply]');
  }
  const baseline = JSON.parse(await readFile(baselinePath, 'utf8'));
  const snapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
  const result = compare(baseline, snapshot);
  if (result.missing.length) throw new Error('Missing articles: ' + result.missing.join(', '));
  console.log(result.changes.length ? 'Changed articles: ' + result.changes.map(c => c.articleNumber).join(', ') : 'No changes.');
  for (const change of result.changes) await showDiff(change);
  if (flags.includes('--apply') && result.changes.length) {
    const temp = baselinePath + '.' + randomBytes(8).toString('hex') + '.tmp';
    try {
      await writeFile(temp, JSON.stringify(result.updated, null, 2) + '\n', { flag: 'wx' });
      await rename(temp, baselinePath);
    } finally { await rm(temp, { force: true }); }
    console.log('Updated docs/admin-articles.json');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
