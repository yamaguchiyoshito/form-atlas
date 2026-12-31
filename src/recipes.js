import { validRoles } from './roles.js';

// Only public study parameters belong in links. Private input stays in the editor.
export function validTone(tone){
  const inRange=(key,min,max)=>Number.isInteger(tone[key])&&tone[key]>=min&&tone[key]<=max;
  return !!tone&&inRange('look',0,2)&&inRange('focus',0,100)&&inRange('light',-50,50)&&inRange('sat',0,160)
    &&Array.isArray(tone.colors)&&tone.colors.length===5&&Array.from(tone.colors).every(c=>typeof c==='string'&&/^#[0-9a-f]{6}$/.test(c));
}

// Snapshot the colors themselves, never the editable name or a device-local ID.
function encodeStudyTone(tone){
  if(!validTone(tone))throw new TypeError('配色またはトーンの値が範囲外です。');
  return [tone.look,tone.colors.map(c=>c.slice(1)).join(''),tone.focus,tone.light,tone.sat].join('.');
}
function decodeStudyTone(s){
  const parts=/^([012])\.([0-9a-f]{30})\.(\d{1,3})\.(-?\d{1,2})\.(\d{1,3})$/.exec(s);
  if(!parts)return null;
  const [,look,hex,focus,light,sat]=parts;
  const tone={look:+look,colors:hex.match(/.{6}/g).map(c=>'#'+c),focus:+focus,light:+light,sat:+sat};
  return validTone(tone)&&encodeStudyTone(tone)===s?tone:null;
}

export function studyLink({n,values,color,seed,frame,trace,traceFraction,tone,roles,legacyGrade,baseColor}){
  const args=new URLSearchParams({v:values.join(','),c:color,s:seed});
  if(frame)args.set('f',frame);
  if(trace){
    args.set('t',trace);
    args.set('p',Math.round(traceFraction*360));
  }
  if(tone!=null)args.set('tone',encodeStudyTone(tone));
  else if(n<=972&&color>=5&&!legacyGrade)args.set('raw','1');
  if(roles!=null){
    if(!validRoles(n,roles))throw new TypeError('この技法の対象色を確認してください。');
    args.set('roles','1.'+roles.map(c=>c?c.slice(1):'-').join('.'));
  }
  if(baseColor!==undefined)args.set('bc',baseColor);
  return '#study-'+n+'?'+args;
}

export function parseStudyLink(hash,data,paletteCount){
  if(typeof hash!=='string'||hash.length>512)return null;
  const hit=hash.match(/^#study-([1-9]\d*)\?(.+)$/);
  if(!hit)return null;
  const n=Number(hit[1]),row=data[n-1];
  if(!row)return null;
  const args=new URLSearchParams(hit[2]);
  const uint=(key,limit,defaultValue)=>{
    if(!args.has(key))return defaultValue;
    const raw=args.get(key);
    return /^\d+$/.test(raw)&&Number(raw)<=limit?Number(raw):NaN;
  };
  const color=uint('c',paletteCount-1),seed=uint('s',99999),frame=uint('f',1000000,0);
  if(!Number.isInteger(color)||!Number.isInteger(seed)||seed<1||!Number.isInteger(frame))return null;
  const vals=(args.get('v')||'').split(',');
  if(vals.length!==row.length-5)return null;
  const values=[];
  for(const [i,v] of vals.entries()){
    const [,init,min,max,step=1]=row[i+5],x=Number(v);
    if(!/^-?\d+(?:\.\d+)?$/.test(v)||!Number.isFinite(x)||x<min||x>max)return null;
    const aligned=y=>Math.abs(y-Math.round(y))<1e-6;
    if(x!==init&&!aligned(x/step)&&!aligned((x-min)/step))return null;
    values.push(x);
  }
  const recipe={n,values,color,seed,frame};
  if(args.has('roles')){
    if(args.getAll('roles').length!==1)return null;
    const [version,...slots]=args.get('roles').split('.');
    const roles=slots.map(v=>v==='-'?null:'#'+v);
    if(version!=='1'||!validRoles(n,roles))return null;
    recipe.roles=roles;
  }
  if(args.has('tone')){
    if(args.getAll('tone').length!==1)return null;
    const tone=decodeStudyTone(args.get('tone'));
    if(!tone)return null;
    recipe.tone=tone;
  }
  // Old links for these studies included a second luminance pass in the
  // editor. Reopening and re-saving an old link must keep its original image.
  if(args.has('raw')){
    if(recipe.tone||n>972||color<5||args.getAll('raw').length!==1||args.get('raw')!=='1')return null;
  }else if(!recipe.tone&&n<=972&&color>=5)recipe.legacyGrade=true;
  if(args.has('bc')){
    if(!(n<=84||n>=97&&n<=108||n>=145&&n<=168)||args.getAll('bc').length!==1)return null;
    recipe.baseColor=uint('bc',paletteCount-1);
    if(!Number.isInteger(recipe.baseColor))return null;
  }
  if(args.has('t')||args.has('p')){
    const trace=args.get('t'),position=uint('p',360);
    if(n<109||n>120||!['example','stop','repeat'].includes(trace)||!Number.isInteger(position))return null;
    Object.assign(recipe,{trace,traceFraction:position/360});
  }
  return recipe;
}
