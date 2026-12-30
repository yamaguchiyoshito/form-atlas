import { loopGif } from './gif.js';

// Probe motion on an isolated renderer; never mutate the active parameter bindings.
const differs = (a,b) => {
  for(let i=0;i<a.length;i+=4)
    if((a[i]>>3)!==(b[i]>>3)||(a[i+1]>>3)!==(b[i+1]>>3)||(a[i+2]>>3)!==(b[i+2]>>3))return true;
  return false;
};
export function randomTarget(params,values,attempt=0) {
  const end = [...values];
  for (const [i,[label,,lo,hi,step=1]] of params.entries()) {
    if(lo===hi || /比較位置|拡大鏡/.test(label)) continue;
    const start=values[i], span=hi-lo;
    const dir=start>(lo+hi)/2 ? -1 : 1;
    const fraction=attempt ? .48+Math.random()*.5 : .2+Math.random()*.3;
    const raw=start+dir*Math.max(step,span*fraction);
    end[i]=Math.max(lo,Math.min(hi,lo+step*Math.round((raw-lo)/step)));
  }
  return end;
}

export function setupExport(api) {
  const {$,layer,create,data,plugins,legacyCount}=api;
  const box=$('gifBox'),go=$('gifGo'),cancel=$('gifCancel'),status=$('gifStatus'),bar=$('gifProgress');
  let busy=false,abort=false;
  $('gif').onclick=()=>{
    const {id}=api.current();
    $('gifName').textContent=(id+1)+'　'+data[id][1];
    status.textContent='';bar.hidden=true;
    box.showModal();
  };
  function stop(){
    if(busy){abort=true;status.textContent='中止しています…'}
    else box.close();
  }
  cancel.onclick=stop;
  box.oncancel=e=>{e.preventDefault();stop()};
  async function report(percent,label){
    status.textContent=label;
    bar.value=percent;
    await new Promise(resolve=>setTimeout(resolve,5));
    if(abort) throw new DOMException('作成を中止しました','AbortError');
  }
  go.onclick=async()=>{
    if(busy)return;
    busy=true;abort=false;
    const {id,config}=api.current(), row=data[id], params=row.slice(5);
    // Export the effect rather than an entirely hidden comparison layer.
    params.forEach(([label],i)=>{
      if(label.includes('比較位置') && config.v[i]===0) config.v[i]=100;
    });
    const w=Number($('gifWidth').value), h=w*3/5, steps=Number($('gifTime').value)*5;
    const auto=$('gifMode').value==='auto';
    const settings=box.querySelectorAll('select, #gifGo');
    settings.forEach(el=>el.disabled=true);
    cancel.textContent='中止';bar.hidden=false;
    api.freeze();
    try{
      await report(0,'描画を準備中…');
      const source=layer(),ctx=source.getContext('2d');
      const small=layer();small.width=w;small.height=h;
      const target=small.getContext('2d',{willReadFrequently:true});
      function read(){
        target.fillStyle='#070b11';target.fillRect(0,0,w,h);
        target.drawImage(source,0,0,w,h);
        return target.getImageData(0,0,w,h).data;
      }
      const frames=[];
      let method='ランダム調整';
      const configCopy=()=>({...config,v:[...config.v]});
      function spawn(st){
        source.width=source.width;
        return create(id,st,ctx);
      }
      const dynamic=plugins.get(id)?.animated || id<84 || (id>=96&&id<120) ||
        (id>=144&&id<168) || (id>=252&&id<336) || (id>=444&&id<legacyCount);
      if(auto && dynamic){
        const state=configCopy(), demo=spawn(state);
        method='アニメーション';
        for(let n=0;n<=steps;n++){
          const f=n/steps;
          if(demo.tracePen)demo.tracePen(Math.round(100*f));
          else if(id>=252&&id<336){state.v[3]=Math.round(100*f);demo.advance()}
          else if(id>=108&&id<120){state.traceFraction=f;demo.advance()}
          else if(n)for(let j=0;j<3;j++)demo.advance();
          frames.push(read());
          if(n===3&&!frames.some(frame=>differs(frame,frames[0])))break;
          await report(60*f,method+'　'+n+' / '+steps);
        }
        if(frames.length!==steps+1||!frames.some(frame=>differs(frame,frames[0])))frames.length=0;
      }
      if(!frames.length){
        method='ランダム調整';
        for(let attempt=0;attempt<3;attempt++){
          const end=randomTarget(params,config.v,attempt);
          const seed=1+Math.floor(Math.random()*99999);
          for(let n=0;n<=steps;n++){
            const f=(1-Math.cos(Math.PI*n/steps))/2,st=configCopy();
            st.v=st.v.map((start,i)=>{
              const [,,lo,hi,step=1]=params[i];
              if(start===end[i]||!n)return start;
              const x=lo+step*Math.round((start+(end[i]-start)*f-lo)/step);
              return Number(Math.min(hi,Math.max(lo,x)).toFixed(8));
            });
            if(attempt===2&&n)st.seed=Math.round(config.seed+(seed-config.seed)*f);
            spawn(st);
            frames.push(read());
            await report(60*n/steps,method+'　'+n+' / '+steps);
          }
          if(frames.some(frame=>differs(frame,frames[0])))break;
          frames.length=0;
        }
      }
      if(!frames.length)throw Error('画像に変化がありません。設定を変更して再試行してください。');
      const blob=await loopGif(w,h,frames,f=>report(60+40*f,'GIFに変換中… '+Math.round(f*100)+'%'));
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.download=(id+1)+'-'+row[0].replace(/[^A-Za-z0-9_-]+/g,'-')+'-'+config.seed+'.gif';
      link.href=url;document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      status.textContent=method+' · '+w+' × '+h+' · '+(blob.size/1e6).toFixed(2)+' MB　保存を開始しました';
    }catch(e){
      status.textContent=e.name==='AbortError'?e.message:'作成できませんでした。'+e.message;
      if(e.name!=='AbortError')console.error(e);
    }finally{
      settings.forEach(el=>el.disabled=false);cancel.textContent='閉じる';busy=false;
      api.resume();
    }
  };
}
