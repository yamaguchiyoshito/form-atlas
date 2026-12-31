// Each comparison binds one shared control to existing studies. The editor
// receives the very same recipe that produced the current still.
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
    }
  };
  const keys=Object.keys(sets);
  const memory=new Map();
  const makeRecipe=(spec,index,value=spec.initial,trace='example')=>{
    const [n,,,,params]=spec.items[index];
    return spec.recipe(n,value,trace,params);
  };
  const style=document.createElement('style');
  style.textContent=`
#atlasCompare{--cp-muted:#b3c0cf;--cp-bg:#101317;display:block;color:#edf1f5;font:14px/1.6 Arial,"Hiragino Sans",sans-serif;letter-spacing:normal;margin:0;min-width:0}
#atlasCompare :is(a,button,input):focus-visible{outline:2px solid var(--a);outline-offset:4px}
#atlasCompare :is(a,button,input){scroll-margin-top:140px}
#atlasCompare :is(.cp-head,.cp-options,.cp-row,.cp-links,.cp-share){display:flex;align-items:center;flex-wrap:wrap}
#atlasCompare .cp-head{min-height:76px;gap:20px;border-bottom:1px solid var(--line);padding:10px 0}
#atlasCompare a{text-decoration:none;color:var(--cp-muted);font-size:14px}
#atlasCompare a:hover{color:var(--a);text-decoration:underline;text-underline-offset:4px}
#atlasCompare .atlasBrand{font-size:23px;color:#fff;line-height:1.1}
#atlasCompare button{border-radius:22px;min-height:40px;font-size:13px;line-height:1.45;padding:8px 16px}
#atlasCompare .cp-share{gap:2px 12px}
#atlasCompare .cp-share small{font-size:13px;color:var(--cp-muted)}
#atlasCompare .cp-copy{color:var(--a);background:transparent;border-color:#416357;min-width:11em}
#atlasCompare .cp-copy:hover{background:#193530}
#atlasCompare .cp-url{color:inherit;background:#1b2027;padding:10px;border:1px solid var(--line);width:100%;font-size:16px}
#atlasCompare .cp-intro{margin:clamp(22px,2.8vw,42px) 0 12px}
#atlasCompare h1{font-size:clamp(26px,3.1vw,42px);line-height:1.35;letter-spacing:-.035em;margin:12px 0 8px;text-wrap:balance}
#atlasCompare p{font-size:14px;line-height:1.8;color:#c5ceda;margin:0}
#atlasCompare .cp-intro p{font-size:15px}
#atlasCompare .cp-conditions{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;line-height:1.7;margin:14px 0 0}
#atlasCompare .cp-conditions dt{color:var(--a);font-weight:bold}
#atlasCompare .cp-conditions dd{margin:0;color:var(--cp-muted);text-wrap:balance}
#atlasCompare .cp-conditions dd:last-child{display:flex;flex-wrap:wrap;column-gap:1.3em}
#atlasCompare .cp-controls{padding:15px 0;display:grid;grid-template-columns:auto minmax(110px,1fr) auto;gap:18px;align-items:center;background:var(--cp-bg);position:sticky;top:0;z-index:1;border-bottom:1px solid var(--line)}
#atlasCompare .cp-row{gap:10px;justify-content:space-between}
#atlasCompare label{font-weight:600}
#atlasCompare output{min-width:4.5ch;text-align:right;font:bold 16px/1.5 monospace;letter-spacing:.2px}
#atlasCompare input[type=range]{width:100%;height:38px;margin:0;accent-color:var(--a);cursor:pointer}
#atlasCompare .cp-options{gap:6px}
#atlasCompare :is(.cp-options,.cp-switch,.cp-view) button,#atlasCompare .cp-select{color:#cfdae3;background:transparent}
#atlasCompare button[aria-pressed=true]{color:var(--a);background:#193530;border-color:#548477;font-weight:700}
#atlasCompare button:hover{border-color:var(--a)}
#atlasCompare .cp-switch,#atlasCompare .cp-view{display:none}
#atlasCompare .cp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.5vw,24px);margin:24px 0}
#atlasCompare .cp-grid.cp-double{grid-template-columns:repeat(2,minmax(0,1fr))}
#atlasCompare figure{margin:0;min-width:0;display:flex;flex-direction:column}
#atlasCompare canvas{display:block;width:100%;height:auto;aspect-ratio:5/3;background:#070b11;border:1px solid #ffffff18;border-radius:10px}
#atlasCompare figure[data-selected=true] canvas{border-color:var(--a)}
#atlasCompare figcaption{display:flex;flex:1;flex-direction:column;align-items:flex-start;padding:16px 0 0}
#atlasCompare .cp-name{font-size:13px;line-height:1.55;color:var(--cp-muted);display:flex;gap:8px;align-items:center;width:100%}
#atlasCompare .cp-select{margin-left:auto;min-width:5em;padding:6px 8px}
#atlasCompare h2{font-size:clamp(17px,1.4vw,21px);line-height:1.5;letter-spacing:-.01em;margin:5px 0}
#atlasCompare figcaption p{flex:1;margin-bottom:16px}
#atlasCompare .cp-edit{display:flex;align-items:center;gap:18px;background:#193530;color:var(--a);border-color:#3d695e}
#atlasCompare .cp-edit:hover{background:var(--a);color:#10241f}
#atlasCompare .cp-reading{display:block;color:var(--a);margin-top:4px}
#atlasCompare .cp-links{gap:10px 24px;margin-top:10px;padding:14px 0;border-top:1px solid var(--line)}
#atlasCompare .cp-links a{display:inline-flex;min-height:40px;align-items:center}
#atlasCompare .cp-links [aria-current]{color:var(--a);text-decoration:underline;text-underline-offset:6px}
@media(max-width:910px){
 #atlasCompare .cp-controls{grid-template-columns:minmax(0,1fr) auto;gap:0 18px;padding:8px 0}
 #atlasCompare .cp-options{grid-row:1/3;grid-column:2}
 #atlasCompare .cp-grid{gap:14px}
 #atlasCompare .cp-name{gap:5px;font-size:12px}
}
@media(max-width:730px){
 #atlasCompare .cp-head{min-height:62px;gap:10px}
 #atlasCompare .atlasBrand{font-size:18px;gap:5px}
 #atlasCompare .atlasBrand svg{width:26px;height:26px}
 #atlasCompare .cp-head .cp-back{font-size:13px;display:flex;align-items:center;min-height:44px;overflow-wrap:anywhere}
 #atlasCompare .cp-share{flex-direction:column;gap:3px;margin-left:auto}
 #atlasCompare .cp-share small{font-size:12px}
 #atlasCompare .cp-copy{min-width:0;padding:8px 10px}
 #atlasCompare .cp-grid,#atlasCompare .cp-grid.cp-double{grid-template-columns:1fr;gap:28px;margin:16px 0}
 #atlasCompare .cp-intro{margin:16px 0 4px}
 #atlasCompare .cp-intro p{font-size:14px;line-height:1.65}
 #atlasCompare .cp-conditions{font-size:13px;gap:4px 10px;margin-top:10px}
 #atlasCompare .cp-controls{grid-template-columns:auto minmax(0,1fr);gap:3px 10px;padding:8px 0 12px}
 #atlasCompare .cp-options{grid-column:1/3;grid-row:2}
 #atlasCompare .cp-options,#atlasCompare .cp-switch{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}
 #atlasCompare :is(.cp-options,.cp-switch,.cp-view) button{padding:7px 2px;font-size:13px;min-height:44px}
 #atlasCompare .cp-row{gap:5px;font-size:13px}
 #atlasCompare .cp-view{display:flex;align-items:center;gap:10px;margin:8px 0;font-size:13px}
 #atlasCompare .cp-view button{padding-inline:10px;border-radius:7px}
 #atlasCompare .cp-view span{margin-right:auto;color:var(--cp-muted)}
 #atlasCompare .cp-switch button{border-radius:7px}
 #atlasCompare [data-view=list] .cp-switch,#atlasCompare [data-view=single] .cp-select{display:none}
 /* Stack all candidates in the same grid cell. The tallest caption reserves
    its space even when hidden, so switching at the end never scrolls the page. */
 #atlasCompare [data-view=single] .cp-grid{margin-top:10px;gap:0}
 #atlasCompare [data-view=single] figure{grid-area:1/1}
 #atlasCompare [data-view=single] figure[data-selected=false]{visibility:hidden}
 #atlasCompare .cp-grid figcaption{padding-top:10px}
 #atlasCompare .cp-edit,#atlasCompare .cp-select{min-height:44px}
 #atlasCompare .cp-links{gap:6px 16px}
 #atlasCompare .cp-links a{font-size:13px}
}
@media(max-width:420px){
 #atlasCompare .atlasBrand svg{display:none}
 #atlasCompare .cp-head{gap:7px}
 #atlasCompare .cp-head button{padding-inline:7px}
 #atlasCompare h1{font-size:clamp(22px,6.5vw,26px)}
}
@media(max-height:460px){#atlasCompare .cp-controls{position:static}}
`;
  const page=document.createElement('div');
  root.append(style,page);
  let frame=0,resetMessage;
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
    const value=params.get('value'),trace=params.get('trace'),study=Number(params.get('study'));
    const state=!query&&memory.has(key)?memory.get(key):{
      value:/^\d{1,3}$/.test(value)?Math.min(100,Number(value)):spec.initial,
      trace:isTrace&&spec.steps.some(([k])=>k===trace)?trace:isTrace?'stop':'example',
      study:spec.items.some(([n])=>n===study)?study:spec.initialStudy??spec.items[0][0],
      view:params.get('view')==='list'?'list':'single'
    };
    memory.set(key,state);
    page.innerHTML=`
      <div class="cp-head">
        <a class="atlasBrand" href="#home" aria-label="Form Atlas トップ">Form Atlas</a>
        <a class="cp-back" href="#comparisons">比較一覧</a>
        <div class="cp-share">
          <small id="cpShareInfo"></small>
          <button class="cp-copy" type="button" aria-live="polite" aria-describedby="cpShareInfo">比較リンクをコピー</button>
        </div>
        <input class="cp-url" type="text" aria-label="この比較の共有リンク" readonly hidden>
      </div>
      <div class="cp-intro">
        <div class="atlasKicker">COMPARISON　0${keys.indexOf(key)+1} / 03</div>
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
      <div class="cp-links" role="navigation" aria-label="ほかの比較">
        ${keys.map(k=>`<a href="#compare-${k}" ${k===key?'aria-current="page"':''}>${sets[k].short}</a>`).join('')}
      </div>`;
    const get=s=>page.querySelector(s);
    const logo=document.getElementById('logo')?.cloneNode(true);
    if(logo){logo.removeAttribute('id');logo.setAttribute('aria-hidden','true');get('.atlasBrand').prepend(logo)}
    const range=get('#cpRange'),output=get('output'),reading=get('.cp-reading');
    const options=page.querySelectorAll('.cp-options button'),canvases=page.querySelectorAll('canvas');
    const figures=page.querySelectorAll('figure'),picks=page.querySelectorAll('.cp-select');
    const switches=page.querySelectorAll('.cp-switch button'),views=page.querySelectorAll('.cp-view button');
    const copy=get('.cp-copy'),url=get('.cp-url');
    const recipe=i=>makeRecipe(spec,i,state.value,state.trace);
    const hash=()=>'#compare-'+key+'?value='+state.value+(isTrace?'&trace='+state.trace:'')
      +'&study='+state.study+(state.view==='list'?'&view=list':'');
    function remember(){
      const next=hash();
      if(location.hash!==next)history.replaceState(history.state,'',next);
      copy.textContent='比較リンクをコピー';
      if(!url.hidden)url.value=new URL(next,location.href).href;
    }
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
      range.value=state.value;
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
    showSelection();
    refresh(true);
  }
  const entries=keys.map(key=>{
    const spec=sets[key];
    const keywords=[...spec.aliases,spec.short,spec.title,spec.summary,spec.label,spec.lead,spec.change,...spec.conditions,
      ...spec.choices,...spec.steps.map(([,label])=>label),...spec.items.flatMap(([,name,role,observe])=>[name,role,observe])];
    return {key,direction:spec.direction,title:spec.title,short:spec.short,numbers:spec.items.map(item=>item[0]),
      summary:spec.summary,keywords:[...new Set(keywords)],cover:makeRecipe(spec,spec.cover),
      covers:spec.previews.map(([i,,value,trace])=>makeRecipe(spec,i,value,trace)),
      coverLabels:spec.previews.map(([,label])=>label)};
  });
  return {show,hide,cases:entries};
}
