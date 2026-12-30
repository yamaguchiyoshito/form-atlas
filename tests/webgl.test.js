import test from 'node:test';
import assert from 'node:assert/strict';
import { extensions } from '../src/extensions.js';
import { webglGroups } from '../src/groups/webgl.js';
test('396 WebGL2 studies append after the original 972, with unique texture-free GLSL',()=>{
  const list=extensions.flatMap(g=>g.studies),selected=webglGroups.flatMap(g=>g.studies);
  assert.equal(extensions.length,106);
  assert.equal(list.length,1272);
  assert.equal(selected.length,396);
  assert.equal(new Set(selected.map(s=>s.label)).size,396);
  assert.deepEqual(list.slice(516,912).map(s=>s.sourceIndex),selected.map(s=>s.sourceIndex));
  assert.equal(selected.filter(s=>s.webglBatch===1).length,48);
  assert.equal(selected.filter(s=>s.webglBatch===2).length,60);
  assert.equal(selected.filter(s=>s.webglBatch===3).length,72);
  assert.equal(new Set(selected.map(s=>s.sourceIndex)).size,396);
  assert.equal(selected.filter(s=>s.webglBatch===4).length,96);
  assert.equal(selected.filter(s=>s.webglBatch===5).length,120);
  for(const group of webglGroups)assert.equal(group.studies.length,12);
  for(const s of selected){
    assert.ok(s.webgl&&s.nativePalette&&s.glsl.startsWith('#version 300 es'));
    assert.doesNotMatch(s.glsl,/(?:texture|labRead)\s*\(\s*(?:history|textTex|img)\b/);
    for(const [,v,min,max,step] of s.params)assert.ok(v>=min&&v<=max&&step>0);
  }
});
