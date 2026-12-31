// Only public study parameters belong in links. Private input stays in the editor.
export function studyLink({n,values,color,seed,frame,trace,traceFraction}){
  const args=new URLSearchParams({v:values.join(','),c:color,s:seed});
  if(frame)args.set('f',frame);
  if(trace){
    args.set('t',trace);
    args.set('p',Math.round(traceFraction*360));
  }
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
  if(args.has('t')||args.has('p')){
    const trace=args.get('t'),position=uint('p',360);
    if(n<109||n>120||!['example','stop','repeat'].includes(trace)||!Number.isInteger(position))return null;
    Object.assign(recipe,{trace,traceFraction:position/360});
  }
  return recipe;
}
