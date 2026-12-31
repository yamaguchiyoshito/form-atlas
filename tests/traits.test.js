import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { directions } from '../src/directions.js';
import { studyNotes } from '../src/observations.js';
import { galleryData } from '../src/measurements.js';
import { galleryFacets, galleryAxes, createVisualIndex, findVisualMatches } from '../src/traits.js';

// Register public numbers in the same order as the editor, including legacy rows.
const data = [], groups = new Map(), groupOf = [], plugins = new Map();
for (const group of [...catalog, ...extensions]) {
  const first = data.length;
  groups.set(first, group.title);
  for (const row of group.rows ?? group.studies) {
    if (!group.rows) plugins.set(data.length, row);
    groupOf.push(first);
    data.push(group.rows ? row : [row.name, row.label, row.description, row.tip, row.color, ...row.params]);
  }
}
const related = data.map(() => []);
for (const d of directions) for (const { n, note } of d.studies) related[n - 1].push({ d, note });
const index = createVisualIndex({ data, groups, groupOf, plugins, related, studyNotes, measurements: galleryData });
const facets = ['color', 'density', 'motion', 'surface', 'layout'];
const axes = ['form', 'movement', 'rule', 'feel', 'single', 'opposite'];
const ids = hits => hits.map(hit => hit.item.n);

test('the default preview of every study has 38 byte-sized measurements in catalog order', () => {
  assert.equal(data.length, 1776);
  assert.equal(galleryData.length, data.length);
  assert.equal(index.length, data.length);
  for (const [i, row] of galleryData.entries()) {
    assert.equal(row.length, 38, i + 1);
    assert.ok(row.every(v => Number.isInteger(v) && v >= 0 && v <= 255), i + 1);
    const { n, title, x, anatomy } = index[i];
    assert.equal(n, i + 1);
    assert.equal(title, data[i][1]);
    assert.equal(anatomy.source.measured, true);
    assert.deepEqual(anatomy.light, { mean: row[0], contrast: row[1], peak: row[2] });
    assert.ok(row[2] >= row[0] && row[2] > 0, n);
    // Histograms have 8 hue bins, 15 spatial cells and 6 angle bins. Each
    // bin rounds individually, and a monochrome sample may have no hue.
    for (const [part, start, end] of [[x.hue, 9, 17], [x.cells, 17, 32], [x.angles, 32, 38]]) {
      assert.deepEqual(part, row.slice(start, end), n);
      const total = part.reduce((s, v) => s + v, 0);
      assert.ok((start === 9 && total === 0) || Math.abs(total - 255) <= part.length / 2, n);
    }
  }
});

test('all 1,776 anatomy records point to the correct editorial notes and controls', () => {
  for (const { n, i, label, anatomy, animated, facets: values, direction, rule } of index) {
    assert.equal(direction, related[i][0]?.d, n);
    assert.equal(anatomy.source.reading, studyNotes[n] ? 'editorial' : 'catalog', n);
    assert.equal(anatomy.source.ruleGroup, rule, n);
    assert.equal(anatomy.color, data[i][4], n);
    assert.equal(anatomy.texture, label('surface'), n);
    assert.equal(anatomy.geometry, studyNotes[n]?.style ?? data[i][1], n);
    assert.equal(anatomy.composition, studyNotes[n]?.composition ?? label('layout'), n);
    assert.equal(anatomy.rule, studyNotes[n]?.principle ?? rule, n);
    assert.equal(values.motion === 1, !animated, n);
    assert.ok(anatomy.motion && rule && anatomy.interaction.length, n);
    assert.equal(anatomy.interaction.length, data[i].length - 5, n);
    for (const [j, control] of anatomy.interaction.entries()) {
      const [title, value, min, max, step = 1] = data[i][j + 5];
      assert.deepEqual(control, { index: j, title, value, min, max, step }, n);
      assert.ok(min <= value && value <= max && step > 0, n);
    }
  }
});

test('each filter partitions the whole catalog and combined filters form an intersection', () => {
  assert.deepEqual(Object.keys(galleryFacets).sort(), [...facets].sort());
  assert.deepEqual(ids(findVisualMatches(index, {})), index.map(x => x.n));
  for (const key of facets) {
    const labels = galleryFacets[key];
    const seen = new Set();
    for (let v = 1; v < labels.length; v++) {
      const hits = findVisualMatches(index, { [key]: v });
      assert.ok(hits.length, labels[v]);
      for (const { item } of hits) {
        assert.equal(item.facets[key], v);
        assert.equal(item.label(key), labels[v]);
        seen.add(item.n);
      }
    }
    assert.equal(seen.size, index.length, key);
  }
  const filter = index[268].facets;
  assert.deepEqual(ids(findVisualMatches(index, filter)),
    index.filter(x => facets.every(k => x.facets[k] === filter[k])).map(x => x.n));
  assert.deepEqual(findVisualMatches(index, { density: -1 }), []);
});

test('every study has another example of its rule and a peer differing on exactly one facet', () => {
  // Drop each facet in turn. Two distinct values in one bucket imply exactly
  // one change, even if multiple studies share the entire five-facet profile.
  const rules = new Map(), buckets = new Map();
  const key = (item, omit) => facets.map(k => k === omit ? '*' : item.facets[k]).join('/');
  for (const item of index) {
    rules.set(item.rule, (rules.get(item.rule) ?? 0) + 1);
    for (const k of facets) {
      const id = key(item, k);
      if (!buckets.has(id)) buckets.set(id, new Set());
      buckets.get(id).add(item.facets[k]);
    }
  }
  for (const item of index) {
    assert.ok(rules.get(item.rule) > 1, 'rule #' + item.n);
    assert.ok(facets.some(k => buckets.get(key(item, k)).size > 1), 'single #' + item.n);
  }
});

// Use a small set of anchors spanning the old renderer, extensions and WebGL.
// Check each returned result and all omissions without an all-pairs sort.
for (const axis of axes) {
  test('similarity axis ' + axis + ' respects exclusions, ordering and facet filters', () => {
    assert.ok(galleryAxes[axis]?.every(Boolean));
    for (const n of [1, 269, 505, 973, 1121, 1753]) {
      const anchor = index[n - 1];
      const hits = findVisualMatches(index, {}, anchor, axis);
      const expected = index.filter(x => {
        if (x === anchor) return false;
        if (axis === 'rule') return anchor.rule === x.rule;
        if (axis === 'movement') return anchor.animated === x.animated;
        if (axis === 'single') return facets.filter(k => anchor.facets[k] !== x.facets[k]).length === 1;
        return true;
      });
      assert.deepEqual(new Set(ids(hits)), new Set(expected.map(x => x.n)), n);
      assert.equal(hits.length, expected.length, n);
      for (const [j, { item, score, reason }] of hits.entries()) {
        assert.ok(Number.isFinite(score), item.n);
        if (j < 10) assert.ok(reason, item.n);
        if (axis === 'rule') assert.equal(reason, anchor.rule);
        if (axis === 'single') {
          const key = facets.find(k => item.facets[k] !== anchor.facets[k]);
          assert.ok(reason.includes(galleryFacets[key][0]) && reason.includes(item.label(key)));
        }
        if (j > 0) {
          const prev = hits[j - 1];
          assert.ok(score > prev.score || (score === prev.score && item.n > prev.item.n), n);
        }
      }
      const { color, density } = anchor.facets;
      assert.deepEqual(ids(findVisualMatches(index, { color, density }, anchor, axis)),
        ids(hits.filter(({ item }) => item.facets.color === color && item.facets.density === density)));
    }
  });
}
