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
  assert.equal(directions.length, 48);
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
    const numbers = entries.map(([n]) => n);
    assert.ok(direction.sections.some(section => numbers.every(n => section.numbers.includes(n))), id);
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

test('method groups preserve the complete editorial order without repeating a study', () => {
  for (const { id, sections, studies: examples } of directions) {
    assert.ok(sections.length >= 2 && sections.length <= 3, id);
    assert.deepEqual(sections.flatMap(s => s.numbers), examples.map(s => s.n), id);
    assert.equal(new Set(sections.map(s => s.title)).size, sections.length, id);
    for (const { title, numbers } of sections) {
      assert.ok(title.trim() && numbers.length > 0, id);
    }
  }
});

test('each card introduces the direction and illustrates different methods without WebGL', () => {
  for (const { id, blurb, sections, samples, studies: examples } of directions) {
    assert.ok(blurb.trim() && [...blurb].length <= 38, id);
    assert.equal(samples.length, 2, id);
    const pictures = [examples[0].n, ...samples];
    assert.equal(new Set(pictures).size, 3, id);
    for (const n of samples) {
      assert.ok(examples.some(s => s.n === n), id + ' #' + n);
      assert.ok(!studies[n].webgl, id + ' #' + n);
    }
    for (const section of sections) {
      assert.ok(section.numbers.some(n => pictures.includes(n)), id + ' ' + section.title);
    }
  }
});

test('related directions have reasons and form a connected path through the atlas', () => {
  const byId = new Map(directions.map(d => [d.id, d]));
  for (const { id, related } of directions) {
    assert.equal(related.length, 2, id);
    assert.equal(new Set(related.map(r => r.id)).size, 2, id);
    for (const { id: next, reason } of related) {
      assert.ok(next !== id && byId.has(next), id + ' → ' + next);
      assert.ok(reason.trim() && reason !== byId.get(next).title, id);
    }
    const reachable = new Set([id]);
    for (const current of reachable) {
      for (const link of byId.get(current).related) reachable.add(link.id);
    }
    assert.equal(reachable.size, directions.length, id);
  }
});

test('every category has six directions, each with a separate historical reference and six readings',()=>{
  const counts=new Map(),links=new Set(),examples=new Set();
  for(const {category,reference,studies,sections} of directions){
    counts.set(category,(counts.get(category)||0)+1);
    assert.equal(sections.length,3);
    assert.equal(studies.length,6);
    for(const {n} of studies)examples.add(n);
    for(const k of ['artist','work','year','context','url','source'])assert.ok(reference[k]?.trim(),k);
    assert.equal(new URL(reference.url).protocol,'https:');
    links.add(reference.url);
  }
  assert.equal(counts.size,8);
  for(const n of counts.values())assert.equal(n,6);
  assert.equal(links.size,48);
  assert.equal(examples.size,288);
});
