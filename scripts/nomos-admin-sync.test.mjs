import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { compare, parseArticle } from './nomos-admin-sync.mjs';

const { test } = process.env.VITEST ? await import('vitest') : await import('node:test');
const baseline = JSON.parse(await readFile('docs/admin-articles.json', 'utf8'));
const snapshot = () => ({
  lawVisible: true,
  sourceUrl: baseline.articles[0].sourceUrl,
  articles: baseline.articles.map(({ articleNumber, sourceText }) => ({ articleNumber, sourceText }))
});

test('unchanged and whitespace changes leave the baseline intact', () => {
  const input = snapshot();
  input.articles[0].sourceText = input.articles[0].sourceText.replace(/\s+/gu, ' ');
  const result = compare(baseline, input);
  assert.deepEqual(result.changes, []);
  assert.deepEqual(result.updated, baseline);
});

test('changed article updates only its text and provenance', () => {
  const input = snapshot();
  input.articles[0].sourceText += '\nΝέα σημείωση.';
  const result = compare(baseline, input, '2026-12-30');
  assert.equal(result.changes[0].articleNumber, '26');
  assert.equal(result.updated.articles[0].retrievedAt, '2026-12-30');
  assert.equal(result.updated.articles[0].effectiveDate, null);
  assert.deepEqual(result.updated.articles.slice(1), baseline.articles.slice(1));
});

test('rejects inaccessible, wrong-law, duplicate, and mismatched articles', () => {
  assert.throws(() => compare(baseline, { ...snapshot(), lawVisible: false }));
  assert.throws(() => compare(baseline, { ...snapshot(), sourceUrl: 'https://nomosdb.gr/other' }));
  const duplicate = snapshot();
  duplicate.articles.push(duplicate.articles[0]);
  assert.throws(() => compare(baseline, duplicate));
  const mismatch = snapshot();
  mismatch.articles[0].sourceText = mismatch.articles[1].sourceText;
  assert.throws(() => compare(baseline, mismatch));
});

test('reports missing articles and handles headings without a title', () => {
  const input = snapshot();
  input.articles.pop();
  assert.deepEqual(compare(baseline, input).missing, ['277']);
  assert.equal(parseArticle(baseline.articles.at(-1).sourceText, '277').heading, null);
  assert.equal(parseArticle(baseline.articles.find(a => a.articleNumber === '128').sourceText, '128').heading, 'Επίδοση δικογράφου και Κλήσης');
});
