import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { randomTarget } from '../src/export/controller.js';
import { loopGif } from '../src/export/gif.js';

test('preserve numbered groups and validate extension contract',()=>{
  assert.equal(catalog.length,38);
  for(const group of catalog)assert.equal(group.rows.length,12);
  for(const {title,studies} of extensions){
    assert.ok(title && studies.length);
    for(const item of studies){
      assert.ok(item.name && item.label && item.description && item.tip);
      assert.equal(typeof item.draw,'function');
      assert.ok(item.params.length || item.animated);
    }
  }
});
test('random targets stay within slider ranges',()=>{
  const all=catalog.flatMap(g=>g.rows.map(r=>r.slice(5)))
    .concat(extensions.flatMap(g=>g.studies.map(s=>s.params)));
  for(const params of all){
    const values=params.map(p=>p[1]);
    const targets=randomTarget(params,values);
    params.forEach(([label,,lo,hi],i)=>{
      assert.ok(targets[i]>=lo && targets[i]<=hi,label);
      if(label.includes('比較位置'))assert.equal(values[i],targets[i]);
    });
  }
});
test('GIF89a header, endless replay and trailer',async()=>{
  const frames=[0,100,255].map(x=>new Uint8ClampedArray([x,x,x,255]));
  const raw=Buffer.from(await (await loopGif(1,1,frames)).arrayBuffer());
  assert.equal(raw.subarray(0,6).toString(),'GIF89a');
  assert.ok(raw.includes(Buffer.from('NETSCAPE2.0\x03\x01\x00\x00\x00')));
  assert.equal(raw.at(-1),59);
});
