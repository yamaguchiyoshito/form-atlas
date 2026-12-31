import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { studyNotes } from '../src/observations.js';
import { directions } from '../src/directions.js';

// app.js registers the old rows first, then the extension studies.
// The public one-based study numbers must not be used as array indices.
const legacy = catalog.flatMap(g => g.rows.map(([, label]) => ({ label })));
const studies = [null, ...legacy, ...extensions.flatMap(g => g.studies)];

test('direction links, names and search terms are distinct and usable', () => {
  assert.equal(directions.length, 12);
  for (const key of ['id', 'name', 'title']) {
    assert.equal(new Set(directions.map(d => d[key])).size, directions.length, key);
  }
  for (const { id, name, title, intent, review, keywords } of directions) {
    assert.match(id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.equal(id, name.toLowerCase().replaceAll(' ', '-'));
    for (const field of [title, intent, review]) assert.match(field, /[ぁ-んァ-ヶ一-龯]/u, id);
    assert.ok(keywords.length > 0 && keywords.every(k => k.trim().length), id);
    assert.equal(new Set(keywords).size, keywords.length, id);
  }
});

test('each direction has a renderable cover and 4–7 annotated studies', () => {
  const covers = new Set();
  for (const { id, studies: examples } of directions) {
    assert.ok(examples.length >= 4 && examples.length <= 7, id);
    assert.equal(new Set(examples.map(s => s.n)).size, examples.length, id);
    assert.equal(new Set(examples.map(s => s.note)).size, examples.length, id);
    for (const { n, note } of examples) {
      assert.ok(Number.isInteger(n) && studies[n]?.label, id + ' #' + n);
      assert.match(note, /[ぁ-んァ-ヶ一-龯]/u);
      assert.notEqual(note.trim(), studies[n].label);
    }
    const cover = examples[0].n;
    assert.ok(cover > legacy.length && !studies[cover].webgl, id);
    assert.equal(typeof studies[cover].draw, 'function', id);
    assert.ok(!covers.has(cover), id);
    covers.add(cover);
  }
});

test('the three comparisons remain discoverable under their editorial directions', () => {
  const expected = {
    'silent-depth': [[267, 'ズームイン'], [268, 'ドリーイン'], [269, 'ドリーズーム']],
    'temporal-echoes': [[109, '速度で太さが変わる軌跡'], [111, '滞在時間のヒートマップ'], [119, '再訪時刻の行列']],
    'organic-order': [[1753, '踏み跡が道になる'], [1754, '混雑が開く脇道']]
  };
  for (const [id, entries] of Object.entries(expected)) {
    const direction = directions.find(d => d.id === id);
    for (const [n, label] of entries) {
      assert.equal(studies[n]?.label, label, id + ' #' + n);
      assert.ok(direction?.studies.some(s => s.n === n), id + ' #' + n);
    }
  }
});

test('every selected study has a visual style, a principle and a composition note',()=>{
  const selected=new Set(directions.flatMap(d=>d.studies.map(s=>s.n)));
  assert.deepEqual(new Set(Object.keys(studyNotes).map(Number)),selected);
  for(const n of selected){
    for(const field of ['style','principle','composition'])assert.ok(studyNotes[n][field].trim(),n+' '+field);
  }
});
