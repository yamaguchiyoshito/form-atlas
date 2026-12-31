import {test} from 'node:test';
import assert from 'node:assert/strict';
import {earlyRoles,markEarlyScene,paintEarlyRoles} from '../src/role-early.js';

test('the first 456 studies each declare distinct, independently editable targets',()=>{
  for(let n=1;n<=456;n++){
    const roles=earlyRoles(n);
    assert.ok(roles.length>=2&&roles.length<=5,'role count for '+n);
    assert.equal(new Set(roles).size,roles.length,'duplicate target in '+n);
    assert.ok(roles.every(label=>typeof label==='string'&&label.trim().length),'blank target in '+n);
  }
  assert.deepEqual(earlyRoles(0),[]);
  assert.deepEqual(earlyRoles(457),[]);
  assert.deepEqual(earlyRoles(251),['建物','橋','列車']);
  assert.deepEqual(earlyRoles(313),['紙','第1版','第2版','第3版','第4版']);
  earlyRoles(313)[0]='changed';
  assert.equal(earlyRoles(314)[0],'紙');
});

test('a role edit preserves other targets, the graded plate and the simulation source',t=>{
  const mask={
    setTransform(){},fillRect(){},
    getImageData(){return {data:[0,0,0,255,255,0,0,255,0,255,0,255,0,0,255,255]}}
  };
  const previous=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>mask})};
  t.after(()=>{if(previous)globalThis.document=previous;else delete globalThis.document});
  const source={canvas:{width:4,height:1},getTransform(){},createImageData(){},
    createRadialGradient(){},createLinearGradient(){},measureText(){},
    getImageData(){throw Error('should not read the ungraded simulation')}};
  const scene=markEarlyScene(source,36,true);
  scene.fillStyle=scene.mark(2,'#163145');
  assert.equal(mask.fillStyle,'#00ff00');
  assert.equal(source.fillStyle,'#163145');
  const original=[32,23,19,255,72,83,99,255,10,20,30,255,120,140,150,255];
  let result;
  const target={getImageData(){return {data:new Uint8ClampedArray(original)}},putImageData(image){result=[...image.data]}};
  paintEarlyRoles(36,{roles:[null,null,'#ff1290',null]},source,target);
  assert.deepEqual(result,[...original.slice(0,8),255,18,144,255,...original.slice(12)]);
  paintEarlyRoles(36,{roles:['#334455',null,null,'#112233']},source,target);
  assert.deepEqual(result,[51,68,85,255,...original.slice(4,12),17,34,51,255]);
});
