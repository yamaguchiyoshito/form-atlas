import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pairedStep } from '../src/groups/adaptive/pairs.js';

const state=(offset)=>Array.from({length:15},(_,i)=>.38+.21*Math.cos(i*.9+offset));
test('each paired rule responds in both directions only when enabled',()=>{
 for(let id=0;id<12;id++){
  const A=Object.freeze(state(0)),B=Object.freeze(state(2)),other=state(4);
  for(const gain of [0,.68]){
   const [left,right]=pairedStep(id,A,B,gain,.61);
   const [variantL]=pairedStep(id,A,other,gain,.61);
   const [,variantR]=pairedStep(id,other,B,gain,.61);
   assert.equal(left.some((x,i)=>x!==variantL[i]),gain>0,'left '+id);
   assert.equal(right.some((x,i)=>x!==variantR[i]),gain>0,'right '+id)
  }
 }
});
test('paired states stay finite and normalized except unwrapped clock angles',()=>{
 for(let id=0;id<12;id++){
  let A=state(0),B=state(2);
  for(let j=0;j<200;j++){
   [A,B]=pairedStep(id,A,B,1,j*.13);
   assert.ok([...A,...B].every(x=>Number.isFinite(x)&&(id===8||x>=0&&x<=1)))
  }
 }
});

import '../vendor/d3.min.js';
import { ruleStudies } from '../src/groups/adaptive/rules.js';
import { palettes } from '../src/palettes.js';

test('shared traffic inputs concentrate on reinforced paths and disperse with congestion',()=>{
 function destinations(study,gain,seed){
  const ends=[];
  const ctx=new Proxy({lineTo(x,y){
   // At the last column, endpoints lie on lanes spaced 32 units apart.
   if(x===396)ends.push(Math.round(y/32))
  }},{get:(o,k)=>o[k]??(()=>{})});
  study.draw({ctx,frame:0,seed,values:[gain,28,100],palette:palettes[study.color],d3:globalThis.d3});
  assert.equal(ends.length,56);
  return ends
 }
 const [paths,detours]=ruleStudies.studies;
 let base=0,concentrated=0,spread=0;
 for(let seed=1;seed<=20;seed++){
  const off=destinations(paths,0,seed);
  assert.deepEqual(off,destinations(detours,0,seed));
  base+=new Set(off).size;
  concentrated+=new Set(destinations(paths,68,seed)).size;
  spread+=new Set(destinations(detours,68,seed)).size
 }
 assert.ok(concentrated<base && base<spread)
});
