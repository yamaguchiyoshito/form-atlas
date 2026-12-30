import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extensions } from '../src/extensions.js';
import { palettes } from '../src/palettes.js';
import '../vendor/d3.min.js';

const entries=extensions.flatMap(g=>g.studies).slice(912);
test('stable numbering, unique titles and release membership',()=>{
 assert.equal(entries.length,132);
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
   record(v.length,v.charCodeAt(5)||0,v.charCodeAt(7)||0);
  }else record(v);
  return true
 }});
 study.draw({ctx,frame,seed:42,values,palette:palettes[study.color],d3:globalThis.d3});
 assert.ok(n>10);
 return sum;
}
test('finite slider limits, deterministic seeking and live controls',()=>{
 const failures=[];
 for(const study of entries){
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
