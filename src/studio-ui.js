import { toneProfile } from './tone-profiles.js';
import { setupToneUI } from './tone-ui.js';

// Keep the original picker and Tweakpane instances. Every study, including
// those with special input modes, continues to use the same editor state.
function setupPlateControls($){
  const root=$('atlasStudio'),panel=$('panel');
  const row=document.createElement('div');
  row.className='plateNavigation';
  root.querySelector('header').after(row);
  row.append(root.querySelector('.atlasBack'),$('index'));

  const label=$('paletteName'),lock=$('paletteLock');
  const picker=document.createElement('details');
  picker.id='paletteDisclosure';
  const heading=document.createElement('summary');
  const swatch=document.createElement('span');
  swatch.className='activeSwatch';swatch.setAttribute('aria-hidden','true');
  heading.append('標準の30配色',swatch,label);
  const old=root.querySelector('.palette-head');
  old.replaceWith(picker);
  picker.append(heading,lock.closest('label'),$('colors'));
  // Close the picker after a selection, keeping keyboard focus on its summary.
  $('colors').addEventListener('click',event=>{
    if(!event.target.closest('button')||!picker.open)return;
    picker.open=false;
    heading.focus({preventScroll:true});
  });

  const more=document.createElement('button');
  more.id='moreParams';more.type='button';
  panel.after(more);
  let previous,expanded=false;
  function showAll(open){
    expanded=open;
    panel.classList.toggle('allParams',open);
    more.setAttribute('aria-expanded',String(open));
  }
  more.onclick=event=>{
    showAll(!expanded);
    if(expanded){
      const first=panel.querySelectorAll('.tp-sldv_t')[1];
      first?.scrollIntoView({block:'nearest'});
      if(!event.detail)first?.focus();
    }
  };
  const actions=root.querySelector('.controlHeading');
  const save=document.createElement('button');
  save.id='quickSave';save.type='button';save.textContent='設定を残す';
  actions.replaceChildren(save,$('reset'));
  picker.after(actions);
  const feedback=document.createElement('p');
  feedback.id='quickStatus';feedback.setAttribute('role','status');
  actions.after(feedback);
  const notice=document.createElement('p');
  notice.className='studyNotice';
  feedback.after(notice);
  let timer;
  save.onclick=()=>{
    $('saveRecipe').click();
    feedback.textContent=$('recipeStatus').textContent;
    $('recipeStatus').textContent='';
    clearTimeout(timer);
    timer=setTimeout(()=>feedback.textContent='',4000);
  };
  let watch;
  return (n,params,warning)=>{
    if(n!==previous){
      picker.open=false;
      expanded=false;
      previous=n;
    }
    feedback.textContent='';
    notice.hidden=!(n>=85&&n<=180);
    notice.textContent=notice.hidden?'':warning;
    const rows=[...panel.querySelectorAll('.tp-lblv')];
    more.hidden=rows.length<2;
    const titles=params.slice(1).map(([title])=>title.replace('％',''));
    more.textContent=titles.join('・').length<23?titles.join('・'):'ほかの調整項目（'+titles.length+'）';
    more.setAttribute('aria-controls',rows.slice(1).map((row,i)=>row.id='extraParam'+i).join(' '));
    showAll(expanded);
    watch?.disconnect();
    watch=new MutationObserver(records=>{
      for(const {target} of records){
        const input=target.closest('.tp-lblv').querySelector('input');
        target.parentElement.setAttribute('aria-valuenow',input.value);
      }
    });
    rows.forEach((row,i)=>{
      const [title,,min,max]=params[i],input=row.querySelector('input'),track=row.querySelector('.tp-sldv_t');
      if(!input)return;
      input.setAttribute('aria-label',title+'の値');
      if(track){
        track.setAttribute('role','slider');
        track.setAttribute('aria-label',title);
        track.setAttribute('aria-valuemin',min);
        track.setAttribute('aria-valuemax',max);
        track.setAttribute('aria-valuenow',input.value);
        watch.observe(track.querySelector('.tp-sldv_k'),{attributes:true,attributeFilter:['style']});
      }
    });
  };
}

// Prompts use the actual parameter and a visible cue. Other studies keep their
// original catalog instructions and can acquire dedicated prompts independently.
export function setupStudioUI({$,defaults,renderRecipe,visuals,related,studyNotes,data,cases,makeLink,saved,captureRecipe,studyLink,readRecipe,colorApi}){
  const plate=setupPlateControls($);
  const refreshColor=setupToneUI($,colorApi,{defaults,renderRecipe,related,data,studyLink});
  const tips={
    1753:'通行の記憶を68から0に下げて、右端の白い点の偏りを見てください。',
    1754:'混雑の影響を0と68で切り替えて、線が別の出口へ分かれる様子を見てください。',
    267:'進行度を動かし、灯台と奥の建物が同じ割合で大きくなるか確かめます。',
    268:'進行度を上げ、奥の建物に比べて手前の船がどれだけ速く大きくなるか見ます。',
    269:'進行度を動かし、中心の灯台の高さと背後の街の変化を見比べてください。',
    109:'途中で手を止めながら線を描き、止まった場所の帯の太さを見てください。',
    111:'ぼかし幅を小さくして、長くいた場所がどの範囲に集まるかを見ます。',
    119:'「近さ px」を小さくして、停止の四角と往復の斜線がどこまで残るかを見てください。'
  };
  const menus=[$('settingsMenu'),$('exportMenu')],status=$('recipeStatus'),urlField=$('recipeUrl');
  function close(){for(const m of menus)m.open=false}
  for(const menu of menus)menu.ontoggle=()=>{
    if(!menu.open)return;
    for(const other of menus)if(other!==menu)other.open=false;
  };
  document.addEventListener('click',e=>{if(!e.target.closest('.studyMenu')||e.target.closest('.toolMenu button,.toolMenu a'))close()});
  document.addEventListener('keydown',e=>{
    const open=menus.find(m=>m.open);
    if(e.key==='Escape'&&open){close();open.querySelector('summary').focus()}
  });
  $('saveRecipe').onclick=()=>{
    const r=captureRecipe();
    status.textContent=readRecipe(studyLink(r))&&saved.save(r)?'このブラウザに設定を保存しました。':'設定を保存できませんでした。';
    urlField.hidden=true;
  };
  $('copyRecipe').onclick=async()=>{
    const hash=studyLink(captureRecipe()),url=new URL(hash,location.href).href;
    if(!readRecipe(hash)){status.textContent='現在の設定をリンクにできません。';return}
    try{
      await navigator.clipboard.writeText(url);urlField.hidden=true;
      status.textContent='設定リンクをコピーしました。';
    }catch{
      urlField.value=url;urlField.hidden=false;urlField.focus();urlField.select();
      status.textContent='下のリンクをコピーしてください。';
    }
  };
  function selected(i,origin){
    close();status.textContent='';urlField.hidden=true;
    const n=i+1,reading=$('studyReading'),note=studyNotes[n];
    const customLine=$('origin').textContent==='自分の軌跡';
    const warning=n>=109&&n<=120?
      (customLine?'この線は設定に含まれません。いまの一枚を残すにはPNGを選んでください。':'見本の軌跡と時刻を記録します。手描きの線は含まれません。'):
      n>=85&&n<=96?'入力画像は含まれません。再開時に同じ画像を選び直してください。':
      n===149?'文字と入力画像は含まれません。再開時に素材を選び直してください。':
      n>=121&&n<=144?'地図上で動かした地点や地形の変更は含まれません。いまの一枚を残すにはPNGを選んでください。':
      n>=97&&n<=108||n>=145&&n<=180?'入力した文字や文章は含まれません。再開時に入力し直してください。':
      n<=456?'パラメータ・配色・シードを記録します。操作履歴や補助表示は含まれません。':
      'パラメータ・配色・シードと現在のフレームを記録します。';
    $('settingNote').textContent=warning;
    plate(n,data[i].slice(5),warning);
    refreshColor();
    $('pngNote').textContent=n>=85&&n<=96?'比較線を含めず、変換後の画像全体を書き出します。':'いまの一枚を画像として保存します。';
    $('tip').textContent=tips[n]||data[i][3];
    reading.hidden=!note;
    if(note){
      const list=reading.querySelector('dl');
      list.replaceChildren();
      for(const [label,key] of [['様式','style'],['原理','principle'],['構図','composition']]){
        const term=document.createElement('dt'),description=document.createElement('dd');
        term.textContent=label;description.textContent=note[key];list.append(term,description);
      }
    }
    const item=visuals[i],a=item.anatomy;
    const traits=$('visualReading').querySelector('dl');
    traits.replaceChildren();
    for(const [label,value] of [
      ['形',a.geometry],['構図',a.composition],['配色',item.label('color')],['光',a.light.mean<50?'暗部が多い':a.light.mean<135?'中間調が多い':'明部が多い'],
      ['動き',a.motion],['質感',a.texture],['原理・技法群',a.rule],['調整できる項目',a.interaction.map(x=>x.title).join('、')]
    ]){
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=label;dd.textContent=value;traits.append(dt,dd);
    }
    const links=$('studyContext');links.replaceChildren();
    const c=cases.find(item=>item.numbers.includes(n));
    if(c)links.append(makeLink('#compare-'+c.key,c.short+'を見比べる ↗'));
    const [from,query]=origin?.hash?.split('?')||[];
    const collection=related[i].find(({d})=>'#direction-'+d.id===from)||related[i][0];
    if(collection){
      const d=collection.d,examples=d.studies,index=examples.findIndex(item=>item.n===n);
      const next=examples[(index+1)%examples.length].n;
      const sameDirection=from==='#direction-'+d.id;
      links.append(makeLink(sameDirection?origin.hash:'#direction-'+d.id,d.title+'　'+(index+1)+' / '+examples.length));
      const look=sameDirection?['light','dark','accent'].indexOf(new URLSearchParams(query).get('look')):-1;
      const row=data[next-1],nextHash=look<0?'#study-'+next:studyLink({
        n:next,values:row.slice(5).map(p=>p[1]),color:row[4],seed:42,tone:{...toneProfile(next).looks[look],look}
      });
      const sibling=makeLink(nextHash,'同じ意図の次の作例　'+row[1]+' →');
      sibling.dataset.sibling='';links.append(sibling);
    }
    if(!links.childElementCount)links.append(makeLink('#directions','表現の意図から探す ↗'));
    links.append(makeLink('#gallery?from='+n+'&by=form','この作品から似た表現を探す ↗'));
    links.append(makeLink('#saved','保存した設定を開く ↗'));
  }
  return {selected,close,refreshColor};
}
