import { roleLabels } from './roles.js';

// Hit testing is opt-in and uses two renders of the same frozen geometry.
// Never write probes to the live simulation, the recipe, or the export canvas.
function setupRoleMap($,api){
  const dialog=document.createElement('dialog');
  dialog.id='roleMap';
  dialog.setAttribute('aria-labelledby','roleMapTitle');
  dialog.innerHTML='<form method="dialog"><h2 id="roleMapTitle">色を変える対象を選ぶ</h2><button type="submit">閉じる　×</button></form>'+
    '<canvas width="900" height="540" aria-label="色を変えられる場所"></canvas>'+
    '<p role="status"></p><div class="role-map-list"></div><button id="roleGo" type="button">選んだ対象の色へ</button>';
  document.body.append(dialog);
  dialog.addEventListener('keydown',event=>event.stopPropagation());
  const plate=dialog.querySelector('canvas'),g=plate.getContext('2d',{willReadFrequently:true});
  const buttons=dialog.querySelector('div'),hint=dialog.querySelector('p'),go=$('roleGo');
  let masks=[],image=null;
  function clear(){
    if(dialog.open)dialog.close();
    masks=[];image=null;buttons.replaceChildren();
    g.clearRect(0,0,plate.width,plate.height);
  }
  window.addEventListener('hashchange',clear);
  dialog.onclose=clear;
  return (labels,wells)=>{
    const view=$('stage').querySelector('canvas');
    g.drawImage(view,0,0,900,540);
    image=g.getImageData(0,0,900,540);
    const marked=g.createImageData(900,540);
    let selected=-1;
    function show(i){
      if(selected===i)return;
      selected=i;
      Array.from(buttons.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
      go.disabled=i<0;
      if(i<0){
        g.putImageData(image,0,0);
        hint.textContent='この位置に対象がありません。下の名前からも選べます。';
        return;
      }
      const a=image.data,b=marked.data,mask=masks[i];
      hint.textContent=mask?.some(Boolean)?labels[i]+'を強調しています。':'このコマでは「'+labels[i]+'」の位置を確認できません。';
      for(let p=0,j=0;j<a.length;j+=4,p++){
        const opacity=mask[p]?1:.19;
        for(let c=j;c<j+3;c++)b[c]=a[c]*opacity+238*(1-opacity);
        b[j+3]=255;
      }
      g.putImageData(marked,0,0);
    }
    const tmp=document.createElement('canvas');tmp.width=900;tmp.height=540;
    const draw=tmp.getContext('2d',{willReadFrequently:true});
    masks=labels.map((label,i)=>{
      const button=document.createElement('button');
      button.type='button';button.textContent=label;button.setAttribute('aria-pressed','false');
      button.onclick=()=>show(i);buttons.append(button);
      const survey=color=>{
        draw.reset();draw.lineCap='round';
        api.probe(draw,labels.map((_,j)=>i===j?color:null));
        return draw.getImageData(0,0,900,540).data;
      };
      const a=survey('#f619ad'),b=survey('#12e9c4');
      const mask=new Uint8Array(900*540);
      for(let p=0,j=0;j<a.length;j+=4,p++){
        mask[p]=Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));
      }
      return mask;
    });
    plate.onclick=event=>{
      const box=plate.getBoundingClientRect();
      const x=Math.floor((event.clientX-box.left)*900/box.width),y=Math.floor((event.clientY-box.top)*540/box.height);
      const point=y*900+x;
      let best=-1,value=0;
      masks.forEach((mask,i)=>{if(mask[point]>=value&&mask[point]>0){best=i;value=mask[point]}});
      if(best===-1&&selected===-1)selected=-2;
      show(best);
    };
    go.disabled=true;
    go.onclick=()=>{dialog.close();wells[selected].input.focus()};
    hint.textContent='図版を押すか、下の名前を選ぶと対象が浮かび上がります。';
    dialog.showModal();
  };
}

export function setupRoleUI($,api,refresh){
  const root=$('roleAdjust'),list=$('roleWells'),map=setupRoleMap($,api);
  let previous,labels=[],wells=[];
  function update(roles){
    api.editRoles(roles?.some(Boolean)?roles:null);
    $('toneStatus').textContent='';
    refresh();
  }
  function set(i,hex){
    const current=api.get().roles?.slice()??labels.map(()=>null);
    current[i]=hex;update(current);
  }
  $('roleClear').onclick=()=>update(null);
  $('roleCompare').onclick=()=>$('toneCompare').click();
  $('roleSelect').onclick=()=>map(labels,wells);
  return ()=>{
    const {n,roles,tone}=api.get();
    if(previous!==n){
      previous=n;labels=roleLabels(n);root.hidden=!labels.length;
      list.replaceChildren();
      wells=labels.map((name,i)=>{
        const cell=document.createElement('div'),label=document.createElement('label');
        const input=document.createElement('input'),caption=document.createElement('span');
        const undo=document.createElement('button');
        input.type='color';input.setAttribute('aria-label',name+'の色');
        input.oninput=()=>set(i,input.value);
        input.onchange=()=>{if(input.value!==api.get().roles?.[i])set(i,input.value)};
        caption.textContent=name;
        undo.type='button';undo.textContent='戻す';undo.setAttribute('aria-label',name+'の指定を解除');
        undo.onclick=()=>{set(i,null);input.focus({preventScroll:true})};
        label.append(input,caption);cell.append(label,undo);list.append(cell);
        return {cell,input,undo};
      });
    }
    if(root.hidden)return;
    $('roleCount').textContent=roles?roles.filter(Boolean).length+' / '+labels.length+' 色を指定':labels.length+' 対象';
    $('roleClear').hidden=!roles;
    $('roleCompare').hidden=!roles||!!tone;
    const preset=tone?.colors??['#253341','#b76243','#547c70','#be893a','#7672a0'];
    wells.forEach(({cell,input,undo},i)=>{
      const hex=roles?.[i];
      cell.classList.toggle('role-empty',!hex);
      input.title=labels[i]+'　'+(hex?.toUpperCase()??'元の色を使用');
      if(input.value!==(hex||preset[i]))input.value=hex||preset[i];
      undo.hidden=!hex;
    });
  };
}
