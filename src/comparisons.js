// Each comparison binds one shared control to existing studies. The editor
// receives the very same recipe that produced the current still.
export function setupComparisons({root,render,open}){
  const sets={
    port:{
      direction:'silent-depth',cover:1,
      short:'灯台と遠近感',title:'灯台に、どう近づくか。',
      lead:'灯台と背後の街を見比べながら、撮影の進行度を動かしてみてください。',
      label:'撮影の進行度',unit:'%',initial:78,
      steps:[[0,'出発点'],[78,'見比べる'],[100,'終点']],
      conditions:'17時の港　／　配色「夕暮れ」　／　緩急 68%',
      hint:'灯台の高さが変わらず、街だけが遠ざかるのはどの撮り方でしょう。',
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
      lead:'同じひと筆を、帯の太さ、明るさ、時刻の組み合わせで読みます。筆跡を切り替えてみてください。',
      label:'記録をたどる',unit:'%',initial:36,
      steps:[['example','見本'],['stop','途中で停止'],['repeat','同じ道を往復']],
      conditions:'3図に同じ筆跡　／　毎秒30点　／　配色「潮」',
      hint:'「途中で停止」と「同じ道を往復」を切り替えて、再訪時刻の行列の中に現れる形を比べましょう。',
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
      lead:'右端の白い点は、その場所にたどり着いた粒が多いほど大きくなります。履歴を効かせると、点の分布はどう変わるでしょう。',
      label:'履歴の影響',unit:'',initial:68,
      steps:[[0,'なし · 0'],[68,'あり · 68'],[100,'最大 · 100']],
      conditions:'往来数・流入量 28　／　シード 42　／　配色「氷河」　／　60フレーム目',
      hint:'2図は線の太さや係数も異なる創作モデルです。履歴の影響だけを調べるときは、同じ図で 0 と 68 を切り替えます。',
      items:[
        [1753,'踏み跡が道になる','流れを束ねる','先に通った粒が多い場所ほど、後から来る粒も選びやすくなります。流れがいくつかの道に集まります。'],
        [1754,'混雑が開く脇道','流れを散らす','先に通った粒が多い場所を避けて、後から来る粒が別の経路を選びます。']
      ],
      recipe:(n,v)=>({n,values:[v,28,100],color:10,seed:42,frame:60})
    }
  };
  const keys=Object.keys(sets);
  const memory=new Map(keys.map(k=>[k,{value:sets[k].initial,trace:'example'}]));
  const style=document.createElement('style');
  style.textContent=`
#atlasCompare{--cp-muted:#b3c0cf;--cp-bg:#101317;display:block;color:#edf1f5;font:14px/1.6 Arial,"Hiragino Sans",sans-serif;letter-spacing:normal;margin:0;min-width:0}
#atlasCompare :is(a,button,input):focus-visible{outline:2px solid var(--a);outline-offset:4px}
#atlasCompare :is(a,button,input){scroll-margin-top:140px}
#atlasCompare .cp-head,#atlasCompare .cp-options,#atlasCompare .cp-row,#atlasCompare .cp-links{display:flex;align-items:center;flex-wrap:wrap}
#atlasCompare .cp-head{min-height:76px;gap:20px;border-bottom:1px solid var(--line);padding:10px 0}
#atlasCompare a{text-decoration:none;color:var(--cp-muted);font-size:14px}
#atlasCompare a:hover{color:var(--a);text-decoration:underline;text-underline-offset:4px}
#atlasCompare .atlasBrand{font-size:23px;color:#fff;line-height:1.1}
#atlasCompare button{border-radius:22px;min-height:40px;font-size:13px;line-height:1.45;padding:8px 16px}
#atlasCompare .cp-copy{color:var(--a);background:transparent;border-color:#416357}
#atlasCompare .cp-copy:hover{background:#193530}
#atlasCompare .cp-url{color:inherit;background:#1b2027;padding:10px;border:1px solid var(--line);width:100%;font-size:16px}
#atlasCompare .cp-intro{margin:clamp(22px,2.8vw,42px) 0 12px}
#atlasCompare h1{font-size:clamp(26px,3.1vw,42px);line-height:1.35;letter-spacing:-.035em;margin:12px 0 8px;text-wrap:balance}
#atlasCompare p{font-size:14px;line-height:1.8;color:#c5ceda;margin:0}
#atlasCompare .cp-intro p{font-size:15px}
#atlasCompare .cp-controls{padding:15px 0;display:grid;grid-template-columns:auto minmax(110px,1fr) auto;gap:18px;align-items:center;background:var(--cp-bg);position:sticky;top:0;z-index:1;border-bottom:1px solid var(--line)}
#atlasCompare .cp-row{gap:10px;justify-content:space-between}
#atlasCompare label{font-weight:600}
#atlasCompare output{min-width:4.5ch;text-align:right;font:bold 16px/1.5 monospace;letter-spacing:.2px}
#atlasCompare input[type=range]{width:100%;height:38px;margin:0;accent-color:var(--a);cursor:pointer}
#atlasCompare .cp-options{gap:6px}
#atlasCompare .cp-options button{color:#cfdae3;background:transparent}
#atlasCompare .cp-options button[aria-pressed=true]{color:var(--a);background:#193530;border-color:#548477;font-weight:700}
#atlasCompare .cp-options button:hover{border-color:var(--a)}
#atlasCompare .cp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.5vw,24px);margin:24px 0}
#atlasCompare .cp-grid.cp-double{grid-template-columns:repeat(2,minmax(0,1fr))}
#atlasCompare figure{margin:0;min-width:0;display:flex;flex-direction:column}
#atlasCompare canvas{display:block;width:100%;height:auto;aspect-ratio:5/3;background:#070b11;border:1px solid #ffffff18;border-radius:10px}
#atlasCompare figcaption{display:flex;flex:1;flex-direction:column;align-items:flex-start;padding:16px 0 0}
#atlasCompare .cp-name{font-size:13px;line-height:1.55;color:var(--cp-muted);display:flex;gap:10px;align-items:baseline}
#atlasCompare h2{font-size:clamp(17px,1.4vw,21px);line-height:1.5;letter-spacing:-.01em;margin:5px 0}
#atlasCompare figcaption p{flex:1;margin-bottom:16px}
#atlasCompare .cp-edit{display:flex;align-items:center;gap:18px;background:#193530;color:var(--a);border-color:#3d695e}
#atlasCompare .cp-edit:hover{background:var(--a);color:#10241f}
#atlasCompare .cp-notes{margin-top:30px;padding:18px 0;border-top:1px solid var(--line)}
#atlasCompare .cp-notes p{font-size:14px}
#atlasCompare .cp-notes small{display:block;font-size:13px;color:var(--cp-muted);margin-top:9px;line-height:1.9}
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
 #atlasCompare .cp-head a:not(.atlasBrand){font-size:12px}
 #atlasCompare .cp-head button{font-size:12px;padding-inline:11px}
 #atlasCompare .cp-grid,#atlasCompare .cp-grid.cp-double{grid-template-columns:1fr;gap:28px;margin:16px 0}
 #atlasCompare .cp-intro p{font-size:14px}
 #atlasCompare .cp-controls{grid-template-columns:auto minmax(0,1fr);gap:3px 10px;padding:8px 0 12px}
 #atlasCompare .cp-options{grid-column:1/3;grid-row:2;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
 #atlasCompare .cp-options button{padding:7px 2px;font-size:13px;min-height:42px}
 #atlasCompare .cp-row{gap:5px;font-size:13px}
 #atlasCompare .cp-grid figcaption{padding-top:10px}
 #atlasCompare .cp-edit{min-height:44px}
 #atlasCompare .cp-links{gap:6px 16px}
 #atlasCompare .cp-links a{font-size:13px}
}
@media(max-width:420px){
 #atlasCompare .atlasBrand svg{display:none}
 #atlasCompare .cp-head{gap:7px}
 #atlasCompare .cp-head button{padding-inline:8px}
 #atlasCompare .cp-options button{font-size:12px}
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
    if(!memory.has(key))return;
    hide();
    const spec=sets[key],state=memory.get(key),isTrace=key==='trace';
    const [path,query]=location.hash.split('?');
    if(path==='#compare-'+key && query){
      const params=new URLSearchParams(query),value=params.get('value'),sample=params.get('trace');
      if(/^\d{1,3}$/.test(value))state.value=Math.min(100,Number(value));
      if(isTrace && spec.steps.some(([k])=>k===sample))state.trace=sample;
    }
    page.innerHTML=`
      <div class="cp-head">
        <a class="atlasBrand" href="#home" aria-label="Form Atlas トップ">Form Atlas</a>
        <a href="#directions">方向一覧</a>
        <button class="cp-copy" type="button" aria-live="polite">比較リンクをコピー</button>
        <input class="cp-url" type="text" aria-label="この比較の共有リンク" readonly hidden>
      </div>
      <div class="cp-intro">
        <div class="atlasKicker">COMPARISON　0${keys.indexOf(key)+1} / 03</div>
        <h1>${spec.title}</h1>
        <p>${spec.lead}</p>
      </div>
      <div class="cp-controls">
        <div class="cp-row"><label for="cpRange">${spec.label}</label><output for="cpRange"></output></div>
        <input type="range" id="cpRange" min="0" max="100" step="1" value="${state.value}">
        <div class="cp-options" role="group" aria-label="${isTrace?'筆跡の見本':spec.label+'の例'}">
          ${spec.steps.map(([,label])=>`<button type="button">${label}</button>`).join('')}
        </div>
      </div>
      <div class="cp-grid${spec.items.length===2?' cp-double':''}">
        ${spec.items.map(([n,name,role,observe])=>`
          <figure>
            <canvas width="900" height="540" role="img" aria-label="${name}" aria-describedby="cpDesc${n}"></canvas>
            <figcaption>
              <div class="cp-name"><b>#${n}</b>${name}</div>
              <h2>${role}</h2>
              <p id="cpDesc${n}">${observe}</p>
              <button class="cp-edit" type="button" aria-label="${name}をこの設定で編集">この設定で編集 <span aria-hidden="true">↗</span></button>
            </figcaption>
          </figure>`).join('')}
      </div>
      <div class="cp-notes">
        <p aria-live="polite"></p>
        <small>${spec.conditions}</small>
      </div>
      <div class="cp-links" role="navigation" aria-label="ほかの比較">
        ${keys.map(k=>`<a href="#compare-${k}" ${k===key?'aria-current="page"':''}>${sets[k].short}</a>`).join('')}
      </div>`;
    const get=s=>page.querySelector(s);
    const logo=document.getElementById('logo')?.cloneNode(true);
    if(logo){logo.removeAttribute('id');logo.setAttribute('aria-hidden','true');get('.atlasBrand').prepend(logo)}
    const range=get('#cpRange'),output=get('output'),hint=get('.cp-notes p');
    const options=page.querySelectorAll('.cp-options button'),canvases=page.querySelectorAll('canvas');
    const copy=get('.cp-copy'),url=get('.cp-url');
    const recipe=i=>spec.recipe(spec.items[i][0],state.value,state.trace,spec.items[i][4]);
    const hash=()=>'#compare-'+key+'?value='+state.value+(isTrace?'&trace='+state.trace:'');
    function paint(){
      frame=0;
      canvases.forEach((canvas,i)=>render(canvas,recipe(i)));
    }
    function refresh(initial=false){
      range.value=state.value;
      output.value=state.value+spec.unit;
      range.setAttribute('aria-valuetext',output.value);
      options.forEach((button,i)=>button.setAttribute('aria-pressed',spec.steps[i][0]===(isTrace?state.trace:state.value)));
      const notes={stop:'停止している間、位置は同じまま時間が進みます。再訪時刻の行列では明るい四角が現れます。',
        repeat:'行きと帰りで、同じ場所を逆の順番に通ります。再訪時刻の行列に、右上がりの斜線が現れます。'};
      const message=(isTrace?notes[state.trace]:null)||spec.hint;
      if(hint.textContent!==message)hint.textContent=message;
      if(initial){paint();return}
      if(!frame)frame=requestAnimationFrame(paint);
      url.hidden=true;
      copy.textContent='比較リンクをコピー';
      if(location.hash!==hash())history.replaceState(history.state,'',hash());
    }
    range.oninput=()=>{state.value=Number(range.value);refresh()};
    options.forEach((button,i)=>button.onclick=()=>{
      if(isTrace)state.trace=spec.steps[i][0];
      else state.value=spec.steps[i][0];
      refresh();
    });
    page.querySelectorAll('.cp-edit').forEach((button,i)=>button.onclick=()=>open(recipe(i)));
    copy.onclick=async()=>{
      const link=new URL(hash(),location.href).href;
      clearTimeout(resetMessage);
      try{
        await navigator.clipboard.writeText(link);
        copy.textContent='コピーしました';
        resetMessage=setTimeout(()=>copy.textContent='比較リンクをコピー',2200);
      }catch{
        url.value=link;
        url.hidden=false;
        url.focus();url.select();
        copy.textContent='リンクを選択しました';
      }
    };
    refresh(true);
  }
  const entries=keys.map(key=>{
    const spec=sets[key],item=spec.items[spec.cover];
    return {key,direction:spec.direction,title:spec.title,short:spec.short,numbers:spec.items.map(item=>item[0]),
      cover:spec.recipe(item[0],spec.initial,'example',item[4])};
  });
  return {show,hide,cases:entries};
}
