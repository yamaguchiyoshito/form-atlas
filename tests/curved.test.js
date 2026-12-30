import test from 'node:test';
import assert from 'node:assert/strict';
import { discShift, discKlein, kleinDisc, discArc, globePoint, globeArc } from '../src/groups/curved/geometry.js';

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,x+' differs from '+y);
function distance([x,y],[u,v]){
 return Math.acosh(1+2*((x-u)**2+(y-v)**2)/((1-x*x-y*y)*(1-u*u-v*v)))
}
test('disc translation preserves distances and the ideal boundary',()=>{
 const a=[.31,-.84],b=[-.69,.25];
 for(const shift of [[0,0],[.12,.59],[-.77,.04]]){
  near(distance(a,b),distance(discShift(a,shift),discShift(b,shift)));
  near(Math.hypot(...discShift([.6,.8],shift)),1)
 }
});
test('Klein chords agree with Poincare geodesics, including diameters',()=>{
 for(const [a,b] of [[[.5,.2],[-.7,.46]],[[0,.95],[0,-.6]]]){
  const arc=discArc(a,b),A=discKlein(a),B=discKlein(b);
  for(const f of [.1,.5,.9]){
   const q=arc(f),p=discKlein(q);
   near(distance(a,q)+distance(q,b),distance(a,b));
   p.forEach((x,j)=>near(x,A[j]+f*(B[j]-A[j])));
   kleinDisc(p).forEach((x,j)=>near(x,q[j]))
  }
 }
});
test('shortest spherical paths follow a great circle at constant angular speed',()=>{
 const A=globePoint(-.77,.68),B=globePoint(1.1,-.24);
 const normal=A.map((_,j)=>A[(j+1)%3]*B[(j+2)%3]-A[(j+2)%3]*B[(j+1)%3]);
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 for(const f of [0,.21,.5,.88,1]){
  const z=globeArc(A,B)(f);
  near(Math.hypot(...z),1);near(dot(normal,z),0);
  near(dot(A,z),Math.cos(f*Math.acos(dot(A,B))))
 }
});
