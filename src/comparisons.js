// A comparison can change a shared parameter across several studies or
// compare two settings of one study. Editing uses the currently shown recipe.
export function setupComparisons({root,render,open}){
  const sets={
    port:{
      direction:'silent-depth',cover:1,
      short:'灯台と遠近感',title:'灯台に、どう近づくか。',
      summary:'撮影の進行度を動かし、灯台と街の大きさの比を見る。',
      aliases:['静かな奥行き','カメラ','視差','撮影方法','遠近法','ズームとドリー','Optical Zoom','Dolly In','Dolly Zoom'],
      previews:[[0,'ズーム'],[2,'ドリーズーム']],
      lead:'灯台の高さはそのままに、奥の街だけを遠ざけるのはどの撮り方でしょう。',
      change:'撮影の進行度を3案まとめて動かします。',
      choices:['ズーム','ドリー','ドリーズーム'],
      label:'撮影の進行度',unit:'%',initial:78,
      steps:[[0,'出発 · 0%'],[78,'途中 · 78%'],[100,'終点 · 100%']],
      conditions:['17時の港 · 配色「夕暮れ」','ズーム量または前進量 85% · 緩急 68%'],
      items:[
        [267,'ズームイン','風景ごと引き寄せる','撮影位置を固定して画角を狭めます。灯台も奥の街も同じ倍率で大きくなります。'],
        [268,'ドリーイン','自分が近づく感じを出す','画角を保ったまま前進します。遠くの街に比べ、手前の船や灯台が速く大きくなります。'],
        [269,'ドリーズーム','灯台を保ち、街を遠ざける','前進しながら画角を広げます。灯台の中心軸上の倍率を保ったまま、奥の街が小さくなります。']
      ],
      recipe:(n,v)=>({n,values:[17,85,68,v],color:1,seed:42,frame:0})
    },
    trace:{
      direction:'temporal-echoes',cover:0,
      short:'筆跡と時間',title:'停止と往復を、どう見分けるか。',
      summary:'筆跡を切り替え、帯の太さ・濃淡・行列を比べる。',
      aliases:['停止と往復','時間の痕跡','過ぎた時間を重ねる','時間の空間化','ひと筆','一筆','軌跡','一時停止','反復','再訪','行き帰り','書き順'],
      previews:[[2,'途中で停止',36,'stop'],[2,'同じ道を往復',36,'repeat']],
      initialStudy:119,
      lead:'「途中で停止」と「同じ道を往復」で、再訪時刻の行列に現れる形を比べます。',
      change:'3図の筆跡と時刻を一緒に切り替えます。',
      choices:['帯の太さ','濃淡','再訪の行列'],
      label:'記録をたどる',unit:'%',initial:36,
      steps:[['example','見本'],['stop','途中で停止'],['repeat','同じ道を往復']],
      conditions:['記録時間 12秒 · 毎秒30点 · 配色「潮」'],
      items:[
        [109,'速度で太さが変わる軌跡','遅くなった所を探す','ゆっくり進んだ所ほど帯が太くなります。色は時間の順序、白い点は選んだ時刻の位置です。',[26,.86,70]],
        [111,'滞在時間のヒートマップ','時間をかけた場所を探す','長くいた場所も、何度も通った場所も明るくなります。濃淡は記録全体から求めています。',[24,2.7,.24]],
        [119,'再訪時刻の行列','停止と往復を見分ける','右と下へ時間が進みます。同じ場所に近い二つの時刻が交わる所が明るくなります。',[68,180,0]]
      ],
      recipe:(n,v,trace,params)=>({n,values:[...params],color:0,seed:42,trace,traceFraction:v/100})
    },
    flow:{
      direction:'organic-order',cover:1,
      short:'履歴と流れ',title:'道は集まるか、分かれるか。',
      summary:'履歴の影響を変え、右端の点の偏りを見る。',
      aliases:['小さな反復から秩序が育つ','通行の記憶','混雑の影響','自己組織化','分岐','交通','粒の流れ','混雑を避ける','経路選択','履歴と流れ'],
      previews:[[0,'履歴なし · 0',0],[0,'履歴あり · 68',68]],
      lead:'履歴の効果を見るには、同じ図で 0 と 68 を切り替えます。右端の点は着いた粒が多いほど大きくなります。',
      change:'履歴の影響を2図で揃えます。道を選ぶ規則、線の太さ、係数は図ごとに異なります。',
      choices:['通った道を選ぶ','混んだ道を避ける'],
      label:'履歴の影響',unit:'',initial:68,
      steps:[[0,'なし · 0'],[68,'あり · 68'],[100,'最大 · 100']],
      conditions:['往来数・流入量 28 · シード 42','配色「氷河」 · 60フレーム目'],
      items:[
        [1753,'踏み跡が道になる','流れを束ねる','先に通った粒が多い場所ほど、後から来る粒も選びやすくなります。流れがいくつかの道に集まります。'],
        [1754,'混雑が開く脇道','流れを散らす','先に通った粒が多い場所を避けて、後から来る粒が別の経路を選びます。']
      ],
      recipe:(n,v)=>({n,values:[v,28,100],color:10,seed:42,frame:60})
    },
    exposure:{
      short:'露光の長さ',title:'露光の長さで見比べる',cover:0,
      summary:'同じ光の輪を、同じ時刻で止めました。輪郭が重なり、面に見えてくる位置を探してください。',
      aliases:['光の線','光の輪','長時間露光','光跡','露光時間','長時間露光の彫刻','Light Sculpture'],
      previews:[[0,'露光 36',36],[0,'露光 154',154]],
      label:'露光の長さ',initial:154,items:[[505,'長時間露光の彫刻']],
      recipe:(n,value)=>({n,values:[value,100,5],color:0,seed:42,frame:0})
    }
  };
  const keys=Object.keys(sets);
  const memory=new Map();
  const makeRecipe=(spec,index,value=spec.initial,trace='example')=>{
    const [n,,,,params]=spec.items[index];
    return spec.recipe(n,value,trace,params);
  };
  const page=document.createElement('div');
  root.append(page);
  let frame=0,resetMessage;
  const get=s=>page.querySelector(s);
  const header=()=>`
      <div class="cp-head">
        <a class="atlasBrand" href="#home" aria-label="Form Atlas トップ">Form Atlas</a>
        <a class="cp-back" href="#comparisons">比較一覧</a>
        <div class="cp-share">
          <small id="cpShareInfo"></small>
          <button class="cp-copy" type="button" aria-live="polite" aria-describedby="cpShareInfo">比較リンクをコピー</button>
        </div>
        <input class="cp-url" type="text" aria-label="この比較の共有リンク" readonly hidden>
      </div>
    `;
  const navigation=key=>`
      <div class="cp-links" role="navigation" aria-label="ほかの比較">
        ${keys.map(k=>`<a href="#compare-${k}" ${k===key?'aria-current="page"':''}>${sets[k].short}</a>`).join('')}
      </div>`;
  function bindHeader(){
    const logo=document.getElementById('logo')?.cloneNode(true);
    if(logo){logo.removeAttribute('id');logo.setAttribute('aria-hidden','true');get('.atlasBrand').prepend(logo)}
  }
  function bindShare(hash){
    const copy=get('.cp-copy'),url=get('.cp-url');
    function remember(){
      const next=hash();
      if(location.hash!==next)history.replaceState(history.state,'',next);
      copy.textContent='比較リンクをコピー';
      if(!url.hidden)url.value=new URL(next,location.href).href;
    }
    copy.onclick=async()=>{
      const link=new URL(hash(),location.href).href;
      clearTimeout(resetMessage);
      try{
        await navigator.clipboard.writeText(link);
        if(link!==new URL(hash(),location.href).href)return;
        url.hidden=true;
        copy.textContent='コピーしました';
        resetMessage=setTimeout(()=>copy.textContent='比較リンクをコピー',2200);
      }catch{
        url.value=new URL(hash(),location.href).href;
        url.hidden=false;
        url.focus();url.select();
        copy.textContent='リンクを選択中';
      }
    };
    return remember;
  }
  function hide(){
    cancelAnimationFrame(frame);
    clearTimeout(resetMessage);
    frame=0;
  }
  function show(key){
    if(!keys.includes(key))return;
    hide();
    const spec=sets[key],isTrace=key==='trace';
    const [path,query]=location.hash.split('?');
    // Explicit links, including legacy links without a study number, must
    // resolve identically in an empty tab and after another comparison.
    const params=new URLSearchParams(path==='#compare-'+key?query:'');
    if(key==='exposure'){showExposure(spec,params,query);return}
    const value=params.get('value'),trace=params.get('trace'),study=Number(params.get('study'));
    const state=!query&&memory.has(key)?memory.get(key):{
      value:/^\d{1,3}$/.test(value)?Math.min(100,Number(value)):spec.initial,
      trace:isTrace&&spec.steps.some(([k])=>k===trace)?trace:isTrace?'stop':'example',
      study:spec.items.some(([n])=>n===study)?study:spec.initialStudy??spec.items[0][0],
      view:params.get('view')==='list'?'list':'single'
    };
    memory.set(key,state);
    page.innerHTML=`
      ${header()}
      <div class="cp-intro">
        <h1>${spec.title}</h1>
        <p>${spec.lead}</p>
        <dl class="cp-conditions">
          <dt>変える</dt><dd>${spec.change}</dd>
          <dt>固定</dt><dd>${spec.conditions.map(label=>`<span>${label}</span>`).join('')}</dd>
        </dl>
      </div>
      <div class="cp-controls">
        <div class="cp-row"><label for="cpRange">${spec.label}</label><output for="cpRange"></output></div>
        <input type="range" id="cpRange" min="0" max="100" step="1" value="${state.value}">
        <div class="cp-options" role="group" aria-label="${isTrace?'筆跡の見本':spec.label+'の例'}">
          ${spec.steps.map(([,label])=>`<button type="button">${label}</button>`).join('')}
        </div>
      </div>
      <div class="cp-view" role="group" aria-label="図の表示">
        <span>図の表示</span>
        <button type="button" data-view-mode="single">同じ位置で切替</button>
        <button type="button" data-view-mode="list">縦に並べる</button>
      </div>
      <div class="cp-switch" role="group" aria-label="同じ位置で見比べる案">
        ${spec.choices.map((label,i)=>`<button type="button" aria-controls="cpFig${spec.items[i][0]}">${label}</button>`).join('')}
      </div>
      <div class="cp-grid${spec.items.length===2?' cp-double':''}">
        ${spec.items.map(([n,name,role,observe])=>`
          <figure id="cpFig${n}">
            <canvas width="900" height="540" role="img" aria-label="${name}" aria-describedby="cpDesc${n}"></canvas>
            <figcaption>
              <div class="cp-name"><b>#${n}</b>${name}
                <button class="cp-select" type="button" aria-label="${name}を選択">選択</button>
              </div>
              <h2>${role}</h2>
              <p id="cpDesc${n}">${observe}${n===119?'<span class="cp-reading" aria-live="polite"></span>':''}</p>
              <button class="cp-edit" type="button" aria-label="${name}をこの設定で編集">この設定で編集 <span aria-hidden="true">↗</span></button>
            </figcaption>
          </figure>`).join('')}
      </div>
      ${navigation(key)}`;
    bindHeader();
    const range=get('#cpRange'),output=get('output'),reading=get('.cp-reading');
    const options=page.querySelectorAll('.cp-options button'),canvases=page.querySelectorAll('canvas');
    const figures=page.querySelectorAll('figure'),picks=page.querySelectorAll('.cp-select');
    const switches=page.querySelectorAll('.cp-switch button'),views=page.querySelectorAll('.cp-view button');
    const recipe=i=>makeRecipe(spec,i,state.value,state.trace);
    const hash=()=>'#compare-'+key+'?value='+state.value+(isTrace?'&trace='+state.trace:'')
      +'&study='+state.study+(state.view==='list'?'&view=list':'');
    const remember=bindShare(hash);
    function showSelection(){
      page.dataset.view=state.view;
      views.forEach(button=>button.setAttribute('aria-pressed',button.dataset.viewMode===state.view));
      figures.forEach((figure,i)=>{
        const selected=spec.items[i][0]===state.study;
        figure.dataset.selected=selected;
        switches[i].setAttribute('aria-pressed',selected);
        picks[i].setAttribute('aria-pressed',selected);
        picks[i].textContent=selected?'選択中':'選択';
      });
      get('#cpShareInfo').textContent='#'+state.study+' と比較条件を共有';
    }
    function select(i){
      state.study=spec.items[i][0];
      showSelection();
      remember();
    }
    switches.forEach((button,i)=>button.onclick=picks[i].onclick=()=>select(i));
    views.forEach(button=>button.onclick=()=>{
      state.view=button.dataset.viewMode;
      showSelection();
      remember();
    });
    function paint(){
      frame=0;
      canvases.forEach((canvas,i)=>render(canvas,recipe(i)));
    }
    function refresh(initial=false){
      range.value=state.value;range.style.setProperty('--fill',state.value+'%');
      output.value=state.value+spec.unit;
      range.setAttribute('aria-valuetext',output.value);
      options.forEach((button,i)=>button.setAttribute('aria-pressed',spec.steps[i][0]===(isTrace?state.trace:state.value)));
      if(reading){
        const notes={example:'「記録をたどる」を動かすと、白い十字線の交点が選んだ時刻を示します。',
          stop:'停止中は同じ位置で時間だけが進むため、明るい四角が現れます。',
          repeat:'帰りは同じ場所を逆の順に通るため、右上がりの斜線が現れます。'};
        if(reading.textContent!==notes[state.trace])reading.textContent=notes[state.trace];
      }
      if(initial){paint();return}
      if(!frame)frame=requestAnimationFrame(paint);
      remember();
    }
    range.oninput=()=>{state.value=Number(range.value);refresh()};
    options.forEach((button,i)=>button.onclick=()=>{
      if(isTrace)state.trace=spec.steps[i][0];
      else state.value=spec.steps[i][0];
      refresh();
    });
    page.querySelectorAll('.cp-edit').forEach((button,i)=>button.onclick=()=>{
      select(i);
      open(recipe(i));
    });
    showSelection();
    refresh(true);
  }
  function showExposure(spec,params,query){
    // Two independent exposures of the same frame. Keep the 505 seed, palette,
    // speed and waveform identical so the difference can be read directly.
    const choices=['a','b'];
    const original=spec.previews.map(([, ,value])=>value);
    const values=(!query&&memory.get('exposure'))||choices.map((key,i)=>{
      const raw=params.get(key);
      return /^\d{1,3}$/.test(raw)&&+raw>=8&&+raw<=310?+raw:original[i];
    });
    memory.set('exposure',values);
    delete page.dataset.view;
    const hash=()=>'#compare-exposure?a='+values[0]+'&b='+values[1];
    page.innerHTML=`
      ${header()}
      <div class="cp-intro">
        <div class="cp-title"><h1>${spec.title}</h1><button type="button" class="cp-reset">初期値に戻す　↺</button></div>
        <p>${spec.summary}</p>
      </div>
      <div class="cp-grid cp-double cp-exposure">
        ${choices.map(k=>`
          <figure>
            <canvas width="900" height="540" role="img" aria-label="長時間露光の彫刻　案 ${k.toUpperCase()}" aria-describedby="cpValue-${k}"></canvas>
            <figcaption>
              <div class="cp-name"><b>505　/　${k.toUpperCase()}</b>
                <button type="button" class="cp-edit" aria-label="案 ${k.toUpperCase()} をこの設定で編集">この設定を試す　↗</button>
              </div>
              <div class="cp-row"><label for="cpRange-${k}">${spec.label}</label>
              <output id="cpValue-${k}" for="cpRange-${k}"></output></div>
              <input type="range" aria-label="案 ${k.toUpperCase()} の${spec.label}" min="8" max="310" id="cpRange-${k}">
            </figcaption>
          </figure>`).join('')}
      </div>
      ${navigation('exposure')}`;
    bindHeader();
    get('#cpShareInfo').textContent='2案の設定を共有';
    const remember=bindShare(hash);
    const recipe=i=>makeRecipe(spec,0,values[i]);
    const figures=[...page.querySelectorAll('figure')];
    const paint=()=>{
      frame=0;
      figures.forEach((figure,i)=>render(figure.querySelector('canvas'),recipe(i)));
    };
    const update=()=>{
      figures.forEach((figure,i)=>{
        const range=figure.querySelector('input');
        range.value=values[i];
        range.style.setProperty('--fill',(values[i]-8)/302*100+'%');
        figure.querySelector('output').value=String(values[i]);
      });
    };
    const change=()=>{
      update();remember();
      if(!frame)frame=requestAnimationFrame(paint);
    };
    figures.forEach((figure,i)=>{
      figure.querySelector('input').oninput=e=>{values[i]=Number(e.target.value);change()};
      figure.querySelector('.cp-edit').onclick=()=>open(recipe(i));
    });
    get('.cp-reset').onclick=()=>{values.splice(0,2,...original);change()};
    update();paint();
  }
  const entries=keys.map(key=>{
    const spec=sets[key];
    const keywords=[...spec.aliases,spec.short,spec.title,spec.summary,spec.label,spec.lead,spec.change,...(spec.conditions||[]),
      ...(spec.choices||[]),...(spec.steps||[]).map(([,label])=>label),...spec.items.flatMap(([,name,role,observe])=>[name,role,observe])];
    return {key,direction:spec.direction,title:spec.title,short:spec.short,numbers:spec.items.map(item=>item[0]),
      summary:spec.summary,keywords:[...new Set(keywords.filter(Boolean))],cover:makeRecipe(spec,spec.cover),
      covers:spec.previews.map(([i,,value,trace])=>makeRecipe(spec,i,value,trace)),
      coverLabels:spec.previews.map(([,label])=>label)};
  });
  return {show,hide,cases:entries};
}
