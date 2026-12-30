import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extensions } from '../src/extensions.js';
import { palettes } from '../src/palettes.js';
import '../vendor/d3.min.js';

const entries=extensions.flatMap(g=>g.studies).slice(912,1044);
const worlds=extensions.flatMap(g=>g.studies).slice(1044,1188);
const cities=extensions.flatMap(g=>g.studies).slice(1188,1236);
const materials=extensions.flatMap(g=>g.studies).slice(1236,1272);
const curved=extensions.flatMap(g=>g.studies).slice(1272,1296);
const adaptive=extensions.flatMap(g=>g.studies).slice(1296);
test('stable numbering, unique titles and release membership',()=>{
 assert.equal(entries.length,132);
 assert.equal(adaptive.length,24);
 assert.equal(new Set(adaptive.map(s=>s.label)).size,24);
 assert.ok(adaptive.every(s=>s.release==='adaptive-1776' && s.animated && s.nativePalette));
 assert.equal(curved.length,24);
 assert.equal(new Set(curved.map(s=>s.label)).size,24);
 assert.ok(curved.every(s=>s.release==='curved-1752' && s.animated && s.nativePalette));
 assert.equal(materials.length,36);
 assert.equal(new Set(materials.map(s=>s.label)).size,36);
 assert.ok(materials.every(s=>s.release==='material-1728' && s.animated && s.nativePalette));
 assert.equal(cities.length,48);
 assert.equal(new Set(cities.map(s=>s.label)).size,48);
 assert.ok(cities.every(s=>s.release==='city-1692' && s.animated && s.nativePalette));
 assert.equal(worlds.length,144);
 assert.equal(new Set(worlds.map(s=>s.label)).size,144);
 assert.ok(worlds.every(s=>s.release==='world-1644' && s.animated && s.nativePalette));
 assert.equal(new Set(entries.map(s=>s.label)).size,132);
 assert.ok(entries.every(s=>s.release==='phenomena-1500' && s.animated && s.nativePalette));
});
function capture(study,frame,values){
 let sum=0,n=0;
 const record=(...args)=>{
  for(const x of args){
   if(typeof x!=='number')continue;
   if(!Number.isFinite(x))throw Error(study.label);
   sum+=x*(1+(++n%43));
  }
 };
 const ctx=new Proxy({},{get:()=>record,set(o,k,v){
  if(k==='fillStyle'||k==='strokeStyle'){
   if(!v)throw Error(study.label);
   let hash=0;
   for(let i=0;i<v.length;i++)hash=(hash*31+v.charCodeAt(i))%65521;
   record(hash);
  }else record(v);
  return true
 }});
 study.draw({ctx,frame,seed:42,values,palette:palettes[study.color],d3:globalThis.d3});
 assert.ok(n>10);
 return sum;
}
test('finite slider limits, deterministic seeking and live controls',()=>{
 const failures=[];
 for(const study of [...entries,...worlds,...cities,...materials,...curved,...adaptive]){
  const values=study.params.map(p=>p[1]),sample=(frame=37,params=values)=>capture(study,frame,params);
  const ref=sample();
  for(const index of [2,3])sample(61,study.params.map(p=>p[index]));
  assert.equal(sample(),ref,study.label);
  if(ref===sample(0))failures.push(study.label+' static');
  for(const k of [0,1]){
   const changed=values.slice();changed[k]=study.params[k][2];
   if(ref===sample(37,changed)&&sample(2)===sample(2,changed))failures.push(study.label+' '+k);
  }
 }
 assert.deepEqual(failures,[]);
});

test('counterfactual charts show exact absolute differences and zero at no intervention',()=>{
 for(const s of worlds.slice(-12)){
  for(const amount of [0,63]){
   const bars=[[],[],[]];
   let panel=-1;
   const ctx=new Proxy({
    translate(x,y){if(y===0)panel++},
    fillRect(x,y,w,h){if(panel>=0)bars[panel].push(h)}
   },{get:(obj,k)=>obj[k]??(()=>{})});
   s.draw({ctx,frame:37,seed:42,values:[amount,36,100],palette:palettes[s.color],d3:globalThis.d3});
   assert.equal(bars[2].length,108);
   for(const [i,h] of bars[2].entries()){
    assert.ok(Math.abs(h-Math.abs(bars[0][i]-bars[1][i]))<1e-9,s.label);
   }
   assert.equal(bars[2].some(h=>h>0),amount>0,s.label);
  }
 }
});
