import assert from 'node:assert/strict';
import test from 'node:test';
import { catalog } from '../src/catalog.js';
import { extensions } from '../src/extensions.js';
import { directions } from '../src/directions.js';
import { galleryData } from '../src/measurements.js';
import { toneProfile, directionLook, directionText } from '../src/tone-profiles.js';

const groups=[...catalog,...extensions];
const objectNumbers=[505,680,733,757,817,834];
const luma=hex=>{
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  return .2126*r+.7152*g+.0722*b;
};

test('each of the 148 groups has a distinct selection of three looks with five stops for every study',()=>{
  const signatures=new Set(),notes=new Set(),objectStudies=[];
  let n=1;
  for(const group of groups){
    const rows=group.rows??group.studies;
    assert.equal(rows.length,12,group.title);
    const inGroup=new Set();
    for(const _ of rows){
      const p=toneProfile(n);
      assert.equal(p.roles.length,5);
      assert.equal(new Set(p.roles).size,5);
      assert.ok(p.note.length>10&&p.tone.length>1);
      assert.equal(p.looks.length,3);
      assert.equal(new Set(p.looks.map(v=>v.name)).size,3);
      if(p.native)objectStudies.push(n);
      else{
        inGroup.add(p.looks.map(v=>v.name).join(' / '));
        notes.add(p.note);
      }
      for(const [i,look] of p.looks.entries()){
        assert.equal(look.colors.length,5);
        assert.ok(look.colors.every(color=>/^#[0-9a-f]{6}$/.test(color)));
        assert.ok(Number.isInteger(look.focus)&&look.focus>=0&&look.focus<=100);
        assert.equal(look.sat,100);
        assert.equal(look.light,0);
        if(p.native)continue;
        const values=look.colors.map(luma);
        // Protect tonal ordering in scale diagrams, including the accent ramp.
        const sign=Math.sign(values[4]-values[0]);
        assert.ok(values.slice(1).every((x,j)=>sign*(x-values[j])>8),n+' '+look.name);
        assert.equal(p.layered,n>=1369);
        const ground=values[n<1369&&galleryData[n-1][0]>=128?4:0];
        if(i===0)assert.ok(ground>=210);
        if(i===1)assert.ok(ground<=44);
      }
      n++;
    }
    assert.equal(inGroup.size,1,group.title);
    signatures.add([...inGroup][0]);
  }
  assert.deepEqual(objectStudies,objectNumbers);
  assert.equal(n-1,1776);
  assert.equal(signatures.size,148);
  assert.equal(notes.size,148);
  for(const invalid of [0,-1,1777,1.5,NaN,'505'])assert.equal(toneProfile(invalid),null);
});

test('the six Color Study plates keep their own object color controls and preset tones',()=>{
  for(const [n,label,names,focus] of [
    [505,'残像の濃さ','薄墨 青白い光 朱の輪郭',[48,45,54]],
    [680,'遠景の霞','朝の山 月の出 落日',[41,18,48]],
    [733,'砂鉄の濃さ','黒鉛 青銅 方位磁針',[81,79,60]],
    [757,'月光の広がり','朝月 月白 赤い月',[38,68,46]],
    [817,'膜の濃さ','標本紙 海の底 朱の針',[47,52,34]],
    [834,'釉薬の濃淡','白磁 鉄釉 弁柄',[53,80,65]]
  ]){
    const p=toneProfile(n);
    assert.equal(p.tone,label);
    assert.equal(p.looks.map(v=>v.name).join(' '),names);
    assert.deepEqual(p.looks.map(v=>v.focus),focus);
    assert.ok(p.native);
  }
  assert.deepEqual(toneProfile(680).roles,['空','近景','中景','遠景','太陽']);
  assert.equal(toneProfile(834).looks[0].colors[4],'#d69b37');
  for(const n of [1,505,834,1776]){
    const p=toneProfile(n);
    p.looks[0].colors[0]='#000000';
    assert.notEqual(toneProfile(n).looks[0].colors[0],'#000000');
  }
});

test('all 48 Art Directions give a reason for a compatible treatment on each example',()=>{
  const captions=new Set(),modes=new Set();
  let examples=0;
  for(const d of directions){
    const text=directionText(d.id);
    assert.ok(text.length>10,d.id);
    captions.add(text);
    for(const {n} of d.studies){
      const i=directionLook(d.id,n);
      assert.ok(toneProfile(n).looks[i],d.id);
      modes.add(i);
      examples++;
    }
  }
  assert.equal(captions.size,48);
  assert.equal(examples,288);
  assert.equal(modes.size,3);
  assert.equal(directionLook('silent-depth',680),0);
  assert.equal(directionLook('temporal-echoes',505),1);
  assert.equal(directionLook('material-memory',834),2);
  assert.equal(directionText('missing'),'');
});
