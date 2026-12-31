import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { palettes } from '../src/palettes.js';
import { studyLink, parseStudyLink } from '../src/recipes.js';

const rows=[...catalog.flatMap(g=>g.rows),...extensions.flatMap(g=>g.studies.map(s=>
  [s.name,s.label,s.description,s.tip,s.color??0,...s.params]))];
const parse=hash=>parseStudyLink(hash,rows,palettes.length);

test('all default settings survive a URL round trip',()=>{
  rows.forEach((row,i)=>{
    const r={n:i+1,values:row.slice(5).map(p=>p[1]),seed:42,color:row[4],frame:0};
    assert.deepEqual(parse(studyLink(r)),r,'study '+r.n);
  });
});
test('replay one frame and a sample path without including private material',()=>{
  const stroke={n:109,values:[26,.86,70],color:0,seed:42,frame:0,trace:'repeat',traceFraction:129/360};
  const link=studyLink({...stroke,text:'private',points:[42,21],image:'data:private'});
  assert.deepEqual(parse(link),stroke);
  assert.doesNotMatch(link,/private|points|image/);
  const flow={n:1753,values:[87,28,100],color:10,seed:42,frame:60};
  assert.deepEqual(parse(studyLink(flow)),flow);
});
test('invalid study, seed, palette, parameter, cursor and frame never reach the renderer',()=>{
  for(const h of ['#study-0?v=68,28,100&c=10&s=42','#study-99.5?v=1&c=0&s=42',
    '#study-109?v=26,0.86,70&c=0&s=42&t=custom&p=1','#study-109?v=26,0.86,70&c=0&s=42&t=stop&p=361',
    ...['v=0,28,100&c=10&s=-1','v=0,28,100&c=999&s=42','v=68,28,100&c=10&s=42&f=1e30',
      'v=70,28,NaN','v=68.5,28,100','v=68,28,1010','v=0,Infinity,100','v=,28,100','v=1,2',
      'v=0,28,100&t=stop&p=10'].map(s=>'#study-1753?'+s+(s.includes('c=')?'':'&c=10&s=42'))]){
    assert.equal(parse(h),null,h);
  }
});
