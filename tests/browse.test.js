import test from 'node:test';
import assert from 'node:assert/strict';
import { createAtlasSearch } from '../src/browse.js';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { directions } from '../src/directions.js';
import { studyNotes } from '../src/observations.js';
import { setupComparisons } from '../src/comparisons.js';

// Read the actual comparison index without mounting a comparison page.
function comparisonIndex() {
  const previous = globalThis.document;
  try {
    globalThis.document = { createElement: () => ({}) };
    return setupComparisons({ root: { append() {} } }).cases;
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
}

// Mirror app.js registration order and the group option values used in home.js.
const data = [], groupOf = [], groups = new Map();
for (const { title, rows, studies } of [...catalog, ...extensions]) {
  const first = data.length;
  groups.set(first, title);
  const entries = rows ?? studies.map(({ name, label, description }) => [name, label, description]);
  data.push(...entries);
  groupOf.push(...entries.map(() => first));
}
const related = data.map(() => []);
for (const d of directions) {
  for (const { n, note } of d.studies) related[n - 1].push({ d, note });
}
const cases = comparisonIndex();
const search = createAtlasSearch({ data, groups, groupOf, related, directions, studyNotes, cases });
const numbers = result => result.studies.map(({ i }) => i + 1);
const keys = result => result.comparisons.map(c => c.key);
const ids = result => result.dirs.map(d => d.id);
const empty = { dirs: [], comparisons: [], studies: [] };

test('public numbers match exactly, with optional hash and full-width digits', () => {
  for (const [input, n] of [['1', 1], ['　＃２６９　', 269], ['０１０９', 109], ['#1754', 1754], [String(data.length), data.length]]) {
    assert.deepEqual(search(input), { ...empty, studies: [{ i: n - 1 }] }, input);
  }
});

test('blank input restores the full index in registration order, including group zero', () => {
  assert.ok(data.length >= 1776);
  assert.deepEqual(search(' \t　\n'), { ...empty, studies: data.map((_, i) => ({ i })) });
  assert.deepEqual(numbers(search('', '0')), catalog[0].rows.map((_, i) => i + 1));
});

test('unknown terms, invalid numbers and nonexistent groups have no results', () => {
  for (const input of ['０', '＃-１', '#269x', String(data.length + 1), '該当しない技法xyz']) {
    assert.deepEqual(search(input), empty, input);
  }
  for (const group of ['invalid', '-1', String(data.length)]) {
    assert.deepEqual(search('時間の痕跡', group), empty, group);
  }
});

test('each direction leads to all its studies and any linked comparison', () => {
  assert.equal(directions.length, 48);
  assert.equal(cases.length, 4);
  for (const d of directions) {
    const result = search(d.name.toUpperCase());
    assert.deepEqual(ids(result), [d.id], d.name);
    assert.deepEqual(keys(result), cases.filter(c => c.direction === d.id).map(c => c.key), d.name);
    assert.deepEqual(numbers(result).sort((a, b) => a - b), d.studies.map(s => s.n).sort((a, b) => a - b), d.name);
    assert.ok(ids(search(d.title)).includes(d.id), d.title);
  }
});

test('direction aliases show why linked studies matched', () => {
  for (const input of ['時間の痕跡', '停止と往復']) {
    const result = search(input);
    assert.deepEqual(ids(result), ['temporal-echoes']);
    assert.deepEqual(keys(result), ['trace']);
    assert.deepEqual(numbers(result), [109, 111, 119, 505, 1561, 1572]);
    assert.equal(result.studies.find(({ i }) => i === 504).reason, '表現の方向　過ぎた時間を重ねる');
  }
  assert.deepEqual(ids(search('Ｓｉｌｅｎｔ　 ＤＥＰＴＨ')), ['silent-depth']);
});

test('comparison searches include their own controls and descriptions without requiring a study match', () => {
  assert.deepEqual(keys(search('撮影の進行度')), ['port']);
  assert.deepEqual(keys(search('露光の長さ')), ['exposure']);
  assert.deepEqual(keys(search('混んだ道を避ける')), ['flow']);
  const result = search('途中で停止');
  assert.deepEqual(keys(result), ['trace']);
  assert.deepEqual(ids(result), []);
  assert.deepEqual(numbers(result), []);
});

test('title, style, principle, composition and observation hits carry distinct explanations', () => {
  const title = search('ドリーズーム');
  assert.equal(numbers(title)[0], 269);
  assert.equal(title.studies[0].reason, '');
  for (const [input, n, reason] of [
    ['映画的な港の風景', 267, '様式　映画的な港の風景'],
    ['等比の拡大', 267, '原理　等比の拡大'],
    ['空気遠近法', 680, '原理　空気遠近法と運動視差'],
    ['正のフィードバック', 1753, '原理　正のフィードバック'],
    ['船・灯台・街', 268, '構図　船・灯台・街の前後関係を見せる'],
    ['灯台の大きさを保ったまま', 269, '観察点に一致']
  ]) {
    const result = search(input);
    assert.equal(numbers(result)[0], n, input);
    assert.equal(result.studies[0].reason, reason, input);
  }
});

test('all words must match the same study, even across different fields', () => {
  assert.deepEqual(numbers(search('静かな奥行き　 等比の拡大')), [267]);
  assert.deepEqual(numbers(search('映画的な港の風景\t倍率差')), [268]);
  assert.deepEqual(search('等比の拡大 正のフィードバック'), empty);
});

test('group filters apply independently to directions, comparisons and studies', () => {
  const portGroup = String(groupOf[267 - 1]);
  const mountainGroup = String(groupOf[680 - 1]);
  const port = search('Silent Depth', portGroup);
  assert.deepEqual(ids(port), ['silent-depth']);
  assert.deepEqual(keys(port), ['port']);
  assert.deepEqual(numbers(port), [267, 268, 269]);
  const mountain = search('Silent Depth', mountainGroup);
  assert.deepEqual(ids(mountain), ['silent-depth']);
  assert.deepEqual(keys(mountain), []);
  assert.deepEqual(numbers(mountain), [680]);
  assert.deepEqual(search('＃２６７', mountainGroup), empty);
  assert.deepEqual(search('Silent Depth', '0'), empty);
});
