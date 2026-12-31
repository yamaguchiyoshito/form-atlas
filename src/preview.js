// Use a fresh state for each preview. Keep legacy renderers in their native
// 900 × 540 coordinate system (several write pixel buffers directly).
export function galleryFrame({create,defaults,plugins},i,canvas,frame=0,tone=null){
  const src=document.createElement('canvas'),item=plugins.get(i);
  src.width=item?canvas.width:900;src.height=item?canvas.height:540;
  const ctx=src.getContext('2d',{willReadFrequently:!item});
  ctx.lineCap='round';
  ctx.scale(src.width/900,src.height/540);
  const config=defaults(i);
  if(tone)config.tone=tone;
  if(i===25||i===26)config.v[3]=100;
  const warm={5:16,8:8,11:32,25:13,26:21,27:155,31:6,33:120,36:3,40:16,41:17,42:26,63:37,68:27,82:15,153:1};
  if(item)config.frame=frame;
  const sim=create(i,config,ctx,false,item?.webgl?src.width/900:undefined);
  const g=canvas.getContext('2d');
  function show(){g.drawImage(src,0,0,canvas.width,canvas.height)}
  if(!item)for(let t=0;t<(warm[i]||0)+frame;t++)sim.advance();
  show();
  return ()=>{
    if(i>=108&&i<120)config.traceFraction=((config.traceFraction??.36)+1/360)%1;
    sim.advance();show();
  };
}
