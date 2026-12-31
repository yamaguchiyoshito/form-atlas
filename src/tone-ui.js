import { setupRoleUI } from './role-ui.js';
import { roleLabels, validRoles, transferRoles } from './roles.js';
import { toneProfile, objectStudies } from './tone-profiles.js';
import { validTone } from './recipes.js?v=tone1';
import { palettes, paletteNames } from './palettes.js';

// This shelf only stores colors and tone. It never reads the study's URL,
// the user's source image, text, pen strokes or other recipe parameters.
const toneShelfKey='form-atlas.palettes.v1';
function copyTone({look,colors,focus,light,sat}){
  return {look,colors:[...colors],focus,light,sat};
}

function setupToneShelf({$,apply,current}){
  const container=$('toneLibrary'),list=$('toneList'),status=$('toneStatus'),name=$('toneName');
  let pending=null;
  function validEntry(item){
    if(!item||typeof item.name!=='string'||!item.name.trim()||item.name.length>36)return false;
    if(item.tone!=null&&!validTone(item.tone))return false;
    if(item.roles!=null&&(!Number.isInteger(item.n)||!validRoles(item.n,item.roles)))return false;
    return !!(item.tone||item.roles?.some(Boolean));
  }
  function read(){
    try{
      const entries=JSON.parse(localStorage.getItem(toneShelfKey)??'[]');
      if(!Array.isArray(entries)||!entries.every(validEntry))throw new Error();
      return entries;
    }catch{
      status.textContent='配色を読み込めません。このブラウザの保存設定をご確認ください。';
      return null;
    }
  }
  function store(entries){
    try{localStorage.setItem(toneShelfKey,JSON.stringify(entries));return true}
    catch{status.textContent='保存できません。ブラウザの保存設定と空き容量をご確認ください。';return false}
  }
  function draw(){
    pending=null;
    list.replaceChildren();
    const entries=read();
    if(!entries)return;
    $('toneCount').textContent=entries.length+'件';
    if(!entries.length){
      list.textContent='保存した配色をほかの技法でも使えます。';
      return;
    }
    for(const item of entries){
      const row=document.createElement('li'),use=document.createElement('button'),remove=document.createElement('button');
      use.type=remove.type='button';
      use.className='tone-use';
      use.setAttribute('aria-label',item.name+'を適用');
      const swatches=document.createElement('span');
      swatches.className='tone-swatch';
      const source=item.roles?roleLabels(item.n):[];
      const targets=source.filter((label,i)=>item.roles[i]);
      const colors=[...(item.roles||[]).filter(Boolean),...(item.tone?.colors||[])];
      for(const color of colors){
        const swatch=document.createElement('span');
        swatch.style.background=color;swatches.append(swatch);
      }
      const caption=document.createElement('span');
      caption.textContent=item.name;
      if(targets.length){
        const note=document.createElement('small');
        note.style.display='block';
        note.textContent=(item.tone?'配色と対象色':'対象色')+'　'+targets.join('・');
        caption.append(note);
        use.setAttribute('aria-label',item.name+'を適用　'+note.textContent);
      }
      use.append(swatches,caption);
      use.onclick=()=>{
        cancel();
        const state=current(),other=item.roles&&item.n!==state.n;
        let roles=other?transferRoles(item.n,state.n,item.roles):item.roles?.slice()??null;
        const matched=roles?.filter(Boolean).length??0;
        if(!matched&&!item.tone){
          status.textContent='この技法に同じ名前の対象がないため、配色を変更しませんでした。';
          return;
        }
        // On a different study only touch slots for which the names match.
        if(other&&state.roles)roles=state.roles.map((hex,i)=>roles?.[i]??hex);
        const tone=item.tone?copyTone(item.tone):other?state.tone:null;
        apply(tone,roles);
        const summary=other?'　同名の対象色 '+matched+' / '+targets.length+'件':'';
        status.textContent='「'+item.name+'」を適用しました。'+summary;
      };
      remove.textContent='削除';remove.setAttribute('aria-label',item.name+'を削除');
      remove.onclick=()=>{
        if(pending!==remove){
          cancel();
          remove.focus({preventScroll:true});pending=remove;
          remove.textContent='削除を確定';
          remove.setAttribute('aria-label',item.name+'の削除を確定');
          status.textContent='「'+item.name+'」を削除します。中止するにはほかの場所を押してください。';
          return;
        }
        const before=read();
        if(!before)return;
        if(!store(before.filter(entry=>entry.name!==item.name)))return;
        draw();
        status.textContent='「'+item.name+'」を削除しました。';
        container.querySelector('summary').focus({preventScroll:true});
      };
      function cancel(){
        if(!pending)return;
        pending.textContent='削除';pending.setAttribute('aria-label',item.name+'を削除');
        pending=null;status.textContent='';
      }
      remove.onblur=cancel;
      remove.onkeydown=event=>{if(event.key==='Escape')cancel()};
      row.append(use,remove);list.append(row);
    }
  }
  $('toneSaveForm').onsubmit=event=>{
    event.preventDefault();
    const chosen=name.value.trim(),{n,tone,roles}=current();
    if(!chosen){status.textContent='配色の名前を入力してください。';name.focus();return}
    const entry={name:chosen};
    if(tone)entry.tone=copyTone(tone);
    if(roles?.some(Boolean)){entry.n=n;entry.roles=roles.slice()}
    if(!validEntry(entry))return;
    const before=read();
    if(!before)return;
    if(before.some(item=>item.name===chosen)){
      status.textContent='同じ名前があります。別の名前を入力してください。';name.select();return;
    }
    if(!store([entry,...before]))return;
    name.value='';draw();status.textContent='「'+chosen+'」をこのブラウザに保存しました。';
  };
  container.ontoggle=()=>{if(container.open)draw()};
  window.addEventListener('storage',e=>{if(e.key===null||e.key===toneShelfKey)draw()});
  draw();
}

export function setupToneUI($,api,atlas){
  const root=document.createElement('div');
  root.id='tonePanel';
  root.innerHTML=''+
    '<div class="tone-heading"><h3>配色とトーン</h3><button type="button" id="toneReset">配色だけ戻す ↺</button></div>'+
    '<details id="roleAdjust" open><summary>対象別の色<span id="roleCount"></span></summary>'+
    '<div id="roleWells"></div><div class="role-tools"><button type="button" id="roleSelect" aria-haspopup="dialog">図版から選ぶ　↗</button>'+
    '<button type="button" id="roleClear" hidden>対象色をすべて戻す</button></div>'+
    '<p>斜線は元の色です。指定した色にも明るさと彩度が反映されます。</p>'+
    '<button type="button" id="roleCompare" hidden>元の配色と比較　↗</button></details>'+
    '<div id="toneLooks" role="group" aria-label="技法に合わせた配色"></div>'+
    '<p id="toneHint">見本を選ぶと、5色とトーンを調整できます。</p>'+
    '<details id="toneAdjust"><summary>色とトーンの調整<span class="tone-swatch" id="toneCurrent" aria-hidden="true"></span></summary>'+
    '<div id="toneWells"></div><p id="toneNote"></p>'+
    '<div id="toneRanges"></div><div id="tonePresets" aria-label="トーンを選ぶ" role="group"></div>'+
    '<button id="toneCompare" type="button">元の配色と比較　↗</button></details>'+
    '<div id="toneTransfer"><select id="toneLockMode" aria-label="固定する配色の扱い"><option value="exact">5色をそのまま使う</option><option value="mood">技法に合わせて色を変える</option></select></div>'+
    '<details id="toneLibrary"><summary>自分の配色<span id="toneCount"></span></summary>'+
    '<form id="toneSaveForm"><input id="toneName" type="text" placeholder="配色の名前" aria-label="配色の名前" maxlength="36" autocomplete="off"><button type="submit" id="toneSave">配色を保存</button></form>'+
    '<p id="toneSaveHint">対象色を指定するか、見本を選ぶと配色を保存できます。</p>'+
    '<p id="toneStatus" role="status"></p><ul id="toneList"></ul></details>';
  const picker=$('paletteDisclosure'),lock=$('paletteLock');
  picker.before(root);
  $('toneTransfer').prepend(lock.closest('label'));
  const samples=$('toneLooks'),adjust=$('toneAdjust'),shelf=$('toneLibrary');
  let profile,previous,visible=false,queued=0,dirty=false;
  const moods=['明るい地','暗い地','差し色'];
  const looks=moods.map((mood,look)=>{
    const button=document.createElement('button'),canvas=document.createElement('canvas'),label=document.createElement('span');
    canvas.width=240;canvas.height=144;canvas.setAttribute('aria-hidden','true');
    button.type='button';button.append(canvas,label);
    button.onclick=()=>apply(suggestion(look));
    samples.append(button);
    return {button,canvas,label,mood};
  });
  function suggestion(look){return copyTone({...profile.looks[look],look})}
  // Draw only while the recommendations are on screen. A color drag updates
  // the main plate, while the three reference images keep their original tones.
  function previews(){
    if(!visible||!dirty||!profile||queued)return;
    queued=requestAnimationFrame(()=>{
      queued=0;
      if(!visible||$('atlasStudio').hidden)return;
      dirty=false;
      looks.forEach(({canvas},look)=>{
        api.preview(canvas,suggestion(look));
        canvas.style.visibility='';
      });
    });
  }
  const observer=new IntersectionObserver(entries=>{
    visible=entries[entries.length-1].isIntersecting;
    previews();
  });
  observer.observe(samples);
  const wells=Array.from({length:5},(_,i)=>{
    const input=document.createElement('input'),label=document.createElement('label');
    const name=document.createElement('span'),chip=document.createElement('span');
    input.type='color';
    label.append(input,name);$('toneWells').append(label);$('toneCurrent').append(chip);
    input.oninput=()=>{
      const t=copyTone(api.get().tone);t.colors[i]=input.value;apply(t);
    };
    return {input,name,chip};
  });
  const sliders=[['focus',0,100],['light',-50,50,'明るさ'],['sat',0,160,'彩度']].map(([key,min,max,title])=>{
    const input=document.createElement('input'),label=document.createElement('label');
    const name=document.createElement('span'),value=document.createElement('output');
    input.type='range';input.min=min;input.max=max;input.id='tone'+key[0].toUpperCase()+key.slice(1);
    name.id=input.id+'Label';input.setAttribute('aria-labelledby',name.id);
    value.htmlFor.add(input.id);
    label.append(name,value,input);$('toneRanges').append(label);
    input.oninput=()=>apply({...api.get().tone,[key]:Number(input.value)});
    return {input,name,value,key,title};
  });
  const presets=[['淡い',22,62],['深い',-18,106],['くすんだ',-4,46],['鮮やか',0,145],['無彩色',0,0],['標準',0,100]].map(([name,light,sat])=>{
    const button=document.createElement('button');
    button.type='button';button.textContent=name;
    button.onclick=()=>apply({...api.get().tone,light,sat});
    $('tonePresets').append(button);
    return {button,light,sat};
  });
  $('toneReset').onclick=()=>{
    apply(null,null);
    looks[0].button.focus({preventScroll:true});
  };
  function updateLock(){
    $('toneLockMode').hidden=!lock.checked||!api.get().tone;
  }
  const series=setupToneSeries($,api,atlas);
  lock.addEventListener('change',()=>{updateLock();series()});
  $('toneLockMode').addEventListener('change',series);
  const refreshRoles=setupRoleUI($,api,render);
  setupToneShelf({$,apply,current:()=>api.get()});
  const closeComparison=setupToneComparison($,api);
  window.addEventListener('hashchange',closeComparison);
  function apply(tone,roles=api.get().roles){
    api.apply(tone?copyTone(tone):null,roles);
    picker.open=false;
    adjust.open=!!tone;
    $('toneStatus').textContent='';
    render();
  }
  let lastStandardColor;
  function render(){
    const {tone,color,roles}=api.get();
    refreshRoles();
    updateLock();series();
    $('toneHint').hidden=!!tone;
    adjust.hidden=!tone;
    $('toneSaveForm').hidden=!tone&&!roles;$('toneSaveHint').hidden=!!(tone||roles);
    const active=picker.querySelector('.activeSwatch');
    active.hidden=$('paletteName').hidden=!!tone;
    if(color!==lastStandardColor){
      $('paletteName').textContent=paletteNames[color];
      active.replaceChildren(...palettes[color].map(hex=>{
        const item=document.createElement('span');item.style.background=hex;return item;
      }));
      lastStandardColor=color;
    }
    // The old picker marks the underlying standard palette as active.
    // Only a single visible selection should be announced.
    if(tone)$('colors').querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
    looks.forEach(({button},i)=>button.setAttribute('aria-pressed',String(tone?.look===i)));
    if(!tone)return;
    wells.forEach(({input,name,chip},i)=>{
      name.textContent=profile.roles[i];
      input.title=name.textContent+'　'+tone.colors[i].toUpperCase();
      if(input.value!==tone.colors[i])input.value=tone.colors[i];
      chip.style.background=tone.colors[i];
    });
    sliders.forEach(({input,key,name,title,value})=>{
      name.textContent=title||profile.tone;
      const v=tone[key];input.value=v;
      value.textContent=key==='light'?(v>0?'+':'')+v:v+'%';
      input.setAttribute('aria-valuetext',value.textContent);
      input.style.setProperty('--fill',100*(v-input.min)/(input.max-input.min)+'%');
    });
    presets.forEach(({button,light,sat})=>button.setAttribute('aria-pressed',String(tone.light===light&&tone.sat===sat)));
  }
  return ()=>{
    closeComparison();
    const {n,tone}=api.get();
    if(n!==previous){
      previous=n;
      shelf.open=false;$('toneStatus').textContent='';
      profile=toneProfile(n);
      $('toneNote').textContent=(profile.native||profile.layered?'':'元の暗部から明部へ、5色を割り当てます。')+profile.note;
      looks.forEach(({button,canvas,label,mood},i)=>{
        label.textContent=profile.looks[i].name;
        button.title=mood+'　'+label.textContent;
        button.setAttribute('aria-label',button.title);
        canvas.style.visibility='hidden';
      });
    }
    adjust.open=!!tone;
    dirty=true;previews();
    render();
  };
}


// Capture both halves in one synchronous turn; playback can continue without
// changing the pair, the user's palette, or the active canvas.
function setupToneComparison($,api){
  const button=$('toneCompare'),dialog=document.createElement('dialog');
  dialog.id='toneComparison';
  dialog.setAttribute('aria-labelledby','toneCompareTitle');
  dialog.innerHTML='<form method="dialog"><h2 id="toneCompareTitle"></h2><button type="submit">閉じる　×</button></form>'+
    '<div id="tonePair"><canvas id="toneAfter" width="900" height="540" role="img" aria-label="調整後"></canvas>'+
    '<canvas id="toneBefore" width="900" height="540" role="img" aria-label="元の配色"></canvas>'+
    '<i aria-hidden="true"></i><input id="toneSplit" aria-label="元の配色を表示する割合" type="range" min="0" max="100" value="50"></div>'+
    '<div class="tone-caption"><span>元の配色</span><span>境界を左右に動かせます</span><span>調整後</span></div>';
  document.body.append(dialog);
  const input=$('toneSplit');
  dialog.addEventListener('keydown',event=>event.stopPropagation());
  function update(){
    $('tonePair').style.setProperty('--divide',input.value+'%');
    input.setAttribute('aria-valuetext',input.value+'%');
  }
  input.oninput=update;
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>{
    $('toneCompareTitle').textContent=$('jp').textContent;
    const after=$('toneAfter').getContext('2d');
    after.clearRect(0,0,900,540);
    after.drawImage($('stage').querySelector('canvas'),0,0);
    api.reference($('toneBefore'));
    input.value='50';update();
    dialog.showModal();
    input.focus({preventScroll:true});
  };
  return ()=>{if(dialog.open)dialog.close()};
}


// Show real destination recipes. Render one at a time when the row approaches
// the viewport, so changing color above the fold doesn't redraw five scenes.
function setupToneSeries($,api,{defaults,renderRecipe,related,data,studyLink}){
  const root=document.createElement('div');
  root.id='toneSeries';root.hidden=true;
  root.innerHTML='<h2></h2><div></div>';
  $('studyContext').before(root);
  const heading=root.firstElementChild,row=root.lastElementChild;
  const buffer=document.createElement('canvas');
  buffer.width=900;buffer.height=540;
  let visible=false,queued=0,pending=[],last='';
  function schedule(){
    if(!visible||queued||!pending.length)return;
    queued=requestAnimationFrame(()=>{
      queued=0;
      if(!visible||root.hidden||$('atlasStudio').hidden)return;
      const {canvas,recipe}=pending.shift();
      buffer.width=900;
      renderRecipe(buffer,recipe);
      canvas.getContext('2d').drawImage(buffer,0,0,canvas.width,canvas.height);
      schedule();
    });
  }
  new IntersectionObserver(entries=>{
    visible=entries[entries.length-1].isIntersecting;
    schedule();
  },{rootMargin:'150px'}).observe(root);
  return ()=>{
    const {n,tone,roles}=api.get();
    const exact=$('paletteLock').checked&&$('toneLockMode').value==='exact';
    const key=JSON.stringify([n,tone,roles,exact]);
    if(last===key)return;
    last=key;
    cancelAnimationFrame(queued);queued=0;pending=[];
    row.replaceChildren();
    root.hidden=true;
    if(!tone&&!roles)return;
    heading.textContent=roles?'同じ対象の色を、別の技法へ':exact?'同じ5色で、別の技法へ':'同じ調子で、別の技法へ';
    const family=related[n-1][0]?.d.studies.map(x=>x.n);
    let choices=objectStudies.includes(n)||!family?objectStudies:family;
    if(roles){
      const group=Array.from({length:12},(_,j)=>n-(n-1)%12+j);
      const local=new Set([...group,...choices,...data.map((_,i)=>i+1)]);
      choices=[];
      for(const id of local){
        if(id!==n&&transferRoles(n,id,roles))choices.push(id);
        if(choices.length===5)break;
      }
      if(!choices.length&&tone){
        choices=family??group;
        heading.textContent='同じ調子で、別の技法へ';
      }
    }
    for(const id of choices.filter(x=>x!==n).slice(0,5)){
      const {v:values,seed,color}=defaults(id-1);
      const {look,light,sat}=tone??{};
      const target=!tone?null:exact?tone:{...toneProfile(id).looks[look],look,light,sat};
      const recipe={n:id,values,seed,color,tone:target,roles:transferRoles(n,id,roles)};
      root.hidden=false;
      const a=document.createElement('a'),canvas=document.createElement('canvas');
      canvas.width=360;canvas.height=216;canvas.setAttribute('aria-hidden','true');
      a.href=studyLink(recipe);
      a.append(canvas,data[id-1][1]);row.append(a);
      pending.push({canvas,recipe});
    }
    schedule();
  };
}
