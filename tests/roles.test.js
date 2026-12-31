import test from 'node:test';
import assert from 'node:assert/strict';
import { roleLabels, transferRoles, adjustedRoles, validRoles } from '../src/roles.js';
import { parseStudyLink, studyLink } from '../src/recipes.js';
import { objectStudies } from '../src/tone-profiles.js';

test('Each new study has 2–5 distinct named slots, optional and reversible via public links',()=>{
  const data=Array.from({length:1776},()=>['','','','',1,['量',10,1,100,1]]);
  let count=0;
  for(let n=1;n<=1776;n++){
    const labels=roleLabels(n),r={n,values:[10],color:1,seed:42,frame:45};
    assert.deepEqual(parseStudyLink(studyLink(r),data,30),r);
    if(objectStudies.includes(n)){
      assert.deepEqual(labels,[]);
      continue;
    }
    ++count;
    assert.ok(labels.length>=2&&labels.length<=5&&labels.every(x=>x.trim()),'study '+n);
    assert.equal(new Set(labels).size,labels.length,'duplicate '+n);
    for(let i=0;i<labels.length;i++){
      const roles=labels.map((_,j)=>j===i?'#d96644':null);
      const edit={...r,roles};
      assert.deepEqual(parseStudyLink(studyLink(edit),data,30),edit);
    }
  }
  assert.equal(count,1770);
});
test('Cross-study colors follow a name, never a slot number',()=>{
  const source=roleLabels(649).map(label=>label==='太陽'?'#d6785b':null);
  const dest=transferRoles(649,1572,source);
  assert.equal(dest[roleLabels(1572).indexOf('太陽')],'#d6785b');
  assert.deepEqual(dest.filter(Boolean),['#d6785b']);
  assert.equal(transferRoles(649,457,source),null);
  assert.equal(transferRoles(649,505,source),null);
  assert.deepEqual(adjustedRoles([null,'#ff0000'],{sat:0,light:0}),[null,'#363636']);
});
test('Invalid, duplicate, empty and unknown role versions never become settings',()=>{
  const data=Array.from({length:649},()=>['','','','',1]);
  const prefix='#study-649?v=&c=1&s=42&roles=';
  data[648].push(['量',1,0,9]);
  const parse=v=>parseStudyLink(prefix.replace('v=&','v=1&')+v,data,30);
  assert.ok(parse('1.-.ff0000.-.-.-'));
  for(const v of ['1.-.-.-.-.-','1.ff0000.-','2.-.ff0000.-.-.-','1.-.ff0000.-.-.-&roles=1.-.ffffff.-.-.-','1.-.ffffff.-.-.-.-','1.-.fffffg.-.-.-']){
    assert.equal(parse(v),null,v);
  }
  assert.equal(validRoles(505,['#ff1122',null]),false);
  assert.equal(validRoles(1777,['#ff1122',null]),false);
});
