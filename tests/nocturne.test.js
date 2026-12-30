import { test } from 'node:test';
import assert from 'node:assert/strict';
import { study_nocturne } from '../src/groups/nocturne.js';

import '../vendor/d3.min.js';

test('nocturne studies animate with finite paths at all slider limits',()=>{
  assert.equal(study_nocturne.studies.length,12);
  for(const study of study_nocturne.studies){
    assert.equal(study.animated,true);
    for(const variant of [1,2,3]){
      const sample=frame=>{
        let count=0,total=0;
        const record=(...coords)=>{
          assert.ok(coords.every(Number.isFinite),study.name);
          for(const x of coords)total+=x*(1+(count++%31));
        };
        const gradient=(...args)=>{record(...args);return {addColorStop(){}}};
        const ctx={createLinearGradient:gradient,createRadialGradient:gradient,arc:record,ellipse:record,moveTo:record,clip(){},rect:record,quadraticCurveTo:record,closePath(){},
          fillRect:record,translate:record,rotate:record,scale:record,lineTo:record,
          save(){},restore(){},beginPath(){},stroke(){},fill(){}};
        study.draw({d3:globalThis.d3,ctx,frame,values:study.params.map(p=>p[variant]),seed:42,
          palette:['#3743ae','#329ae3','#53e6ce','#fff5c4']});
        assert.ok(count>12);
        return total;
      };
      assert.notEqual(sample(0),sample(21),study.name);
    }
  }
});
