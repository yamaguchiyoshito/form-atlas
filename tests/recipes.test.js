import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { palettes } from '../src/palettes.js';
import { studyLink, parseStudyLink, validTone } from '../src/recipes.js';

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

const tone={look:1,colors:['#012345','#334455','#446677','#ccbbaa','#fedcba'],focus:68,light:-36,sat:120};
const portrait={n:680,values:[12,100,100],seed:42,color:15,frame:120};
test('an old graded link stays stable while a new raw link or custom tone is unambiguous',()=>{
  const old='#study-680?v=12%2C100%2C100&c=15&s=42&f=120';
  assert.deepEqual(parse(old),{...portrait,legacyGrade:true});
  assert.equal(studyLink(parse(old)),old);
  const raw=old+'&raw=1';
  assert.deepEqual(parse(raw),portrait);
  assert.equal(studyLink(portrait),raw);
  assert.equal(studyLink({...portrait,tone:null}),raw);
  for(const suffix of ['&raw=','&raw=0','&raw=true','&raw=1&raw=1'])assert.equal(parse(old+suffix),null);
  assert.equal(parse(studyLink({...portrait,tone})+'&raw=1'),null);
});
test('all study links restore five colors, tone and frame without palette names or IDs',()=>{
  rows.forEach((row,i)=>{
    const recipe={n:i+1,values:row.slice(5).map(p=>p[1]),seed:42,color:row[4],frame:19,tone};
    const hash=studyLink({...recipe,tone:{...tone,name:'private',userId:'private'}});
    assert.doesNotMatch(hash,/private|raw=/);
    assert.deepEqual(parse(hash),recipe);
    assert.equal(studyLink(parse(hash)),hash);
  });
  for(const values of [{look:2,focus:0,light:50,sat:0},{look:0,focus:100,light:-50,sat:160}]){
    const recipe={n:109,values:[26,.86,70],color:0,seed:42,frame:0,trace:'stop',traceFraction:1,tone:{...tone,...values}};
    assert.deepEqual(parse(studyLink(recipe)),recipe);
  }
});
test('malformed tone controls are rejected before they reach the renderer',()=>{
  assert.ok(validTone(tone));
  for(const obj of [{look:3},{look:-1},{focus:101},{sat:161},{light:-51},{sat:.1},{focus:'8'},
    {colors:Array(5)},{colors:['#abc']},{colors:[...tone.colors,'#eeeeee']},{colors:tone.colors.map(x=>x.toUpperCase())}]){
    assert.equal(validTone({...tone,...obj}),false);
    assert.throws(()=>studyLink({...portrait,tone:{...tone,...obj}}),TypeError);
  }
  const hash=studyLink({...portrait,tone});
  const [base,t]=hash.split('&tone=');
  for(const value of ['',t+'&tone='+t,t.replace('1.','3.'),t.replace('012345','ABCDEG'),t.replace('012345','0123'),
    t.replace('68','068'),t.replace('-36','-51'),t.replace('-36','1.2'),t.replace('120','161'),'x'+t,t+'.1']){
    assert.equal(parse(base+'&tone='+value),null,value);
  }
});
test('only interactive simulations can supply the original ink underneath their new grade',()=>{
  for(const n of [1,84,85,96,97,108,109,144,145,168,169,505,972]){
    const row=rows[n-1];
    const r={n,values:row.slice(5).map(p=>p[1]),seed:42,color:7,baseColor:2,frame:0};
    const valid=[1,84,97,108,145,168].includes(n);
    for(const recipe of [r,{...r,tone}])assert.deepEqual(parse(studyLink(recipe)),valid?recipe:null);
    for(const invalid of ['-1','3.5','30','2&bc=8'])assert.equal(parse(studyLink(r).replace('bc=2','bc='+invalid)),null);
  }
});
