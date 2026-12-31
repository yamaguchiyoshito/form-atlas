import { earlyRoles } from './role-early.js';
import { canvasRoles } from './role-canvas.js';
import { glRoles } from './role-gl.js';
import { sceneRoles } from './role-scene.js';

// Stable public identity is (study number, version, slot). Never copy a
// position across different studies. The six native palettes keep their API.
export function roleLabels(n){
  if(!Number.isInteger(n)||n<1||n>1776)return [];
  return n<=456?earlyRoles(n):n<=972?canvasRoles(n):n<=1368?glRoles(n):sceneRoles(n);
}
export function validRoles(n,roles){
  return Array.isArray(roles)&&roles.length===roleLabels(n).length&&roles.some(Boolean)
    &&Array.from(roles).every(c=>c===null||typeof c==='string'&&/^#[0-9a-f]{6}$/.test(c));
}
export function transferRoles(fromN,toN,roles){
  if(!validRoles(fromN,roles))return null;
  const labels=roleLabels(fromN);
  const result=roleLabels(toN).map(label=>roles[labels.indexOf(label)]??null);
  return result.some(Boolean)?result:null;
}
export function adjustedRoles(roles,tone){
  if(!roles||!tone||tone.light===0&&tone.sat===100)return roles;
  return roles.map(hex=>{
    if(!hex)return null;
    const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
    const y=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
    return '#'+rgb.map(value=>{
      const x=y+(value-y)*tone.sat/100;
      const v=tone.light<0?x*(1+tone.light/100):x+(255-x)*tone.light/100;
      return Math.min(255,Math.max(0,Math.round(v))).toString(16).padStart(2,'0');
    }).join('');
  });
}
