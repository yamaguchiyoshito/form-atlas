import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mechanisms } from '../src/groups/mechanisms.js';

test('12 animated mechanisms produce finite geometry at slider limits',()=>{
  assert.equal(mechanisms.studies.length,12);
  for (const study of mechanisms.studies) {
    assert.equal(study.animated,true);
    const paths = new Set();
    for (const variant of [1,2,3]) {
      for (const frame of [0,18,123]) {
        const points=[];
        const record=(...args)=>{
          assert.ok(args.every(Number.isFinite),study.name);
          points.push(...args);
        };
        const ctx={arc:record,lineTo:record,strokeRect:record,fillRect(){},
          beginPath(){},closePath(){},fill(){},stroke(){}};
        study.draw({ctx,frame,values:study.params.map(p=>p[variant]),
          seed:42,palette:['#345abc','#36e2dd','#beface','#ee8844']});
        assert.ok(points.length>0);
        paths.add(JSON.stringify(points));
      }
    }
    assert.ok(paths.size>=6,study.name);
  }
});
