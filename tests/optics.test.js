import { test } from 'node:test';
import assert from 'node:assert/strict';
import { study_optics } from '../src/groups/optics.js';
import { study_micro } from '../src/groups/micro.js';
import { study_ceramics } from '../src/groups/ceramics.js';
import { study_instruments } from '../src/groups/instruments.js';
import { study_fairground } from '../src/groups/fairground.js';
import { study_polyhedra } from '../src/groups/polyhedra.js';
import { study_toys } from '../src/groups/toys.js';
import { study_ninehundred } from '../src/groups/ninehundred.js';
import { study_insects } from '../src/groups/insects.js';
import { study_abyss } from '../src/groups/abyss.js';
import { study_birdseye } from '../src/groups/birdseye.js';
import { study_shopfronts } from '../src/groups/shopfronts.js';
import { study_woodwork } from '../src/groups/woodwork.js';
import { study_aviation } from '../src/groups/aviation.js';
import '../vendor/d3.min.js';

for (const group of [study_optics, study_micro, study_ceramics, study_instruments, study_fairground, study_polyhedra, study_toys, study_ninehundred, study_insects, study_abyss, study_birdseye, study_shopfronts, study_woodwork, study_aviation]) {
  test(group.title + ' studies animate with finite paths at all slider limits',()=>{
    assert.equal(group.studies.length,12);
    for(const study of group.studies){
      assert.equal(study.animated,true);
      for(const variant of [1,2,3]){
        const sample=frame=>{
          let count=0,total=0,points=0;const fills=[];
          const record=(...coords)=>{
            assert.ok(coords.every(Number.isFinite),study.name);
            for(const x of coords)total+=x*(1+(count++%31));
          };
          const gradient=(...args)=>{record(...args);return {addColorStop(){}}};
          const ctx={set globalAlpha(value){record(value)},set strokeStyle(value){fills.push(value)},set fillStyle(value){if(typeof value==="string")fills.push(value)},createLinearGradient:gradient,createRadialGradient:gradient,arc:(...args)=>{points++;record(...args)},ellipse:record,moveTo:record,clip(){},rect:record,quadraticCurveTo:record,closePath(){},
            fillRect:record,translate:record,rotate:record,scale:record,lineTo:record,
            save(){},restore(){},beginPath(){},stroke(){},fill(){}};
          study.draw({d3:globalThis.d3,ctx,frame,values:study.params.map(p=>p[variant]),seed:42,
            palette:['#3743ae','#329ae3','#53e6ce','#fff5c4']});
          assert.ok(count>12);
          if(group===study_ninehundred)assert.equal(points,900,study.name);
          return JSON.stringify([total,fills]);
        };
        assert.notEqual(sample(0),sample(21),study.name);
      }
    }
  });
}
