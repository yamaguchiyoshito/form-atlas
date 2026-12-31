// Prompts use the actual parameter and a visible cue. Other studies keep their
// original catalog instructions and can acquire dedicated prompts independently.
export function setupStudioUI({$,visuals,related,studyNotes,data,cases,makeLink,saved,captureRecipe,studyLink,readRecipe}){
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
    const collection=related[i].find(({d})=>'#direction-'+d.id===origin?.hash)||related[i][0];
    if(collection){
      const d=collection.d,examples=d.studies,index=examples.findIndex(item=>item.n===n);
      const next=examples[(index+1)%examples.length].n;
      links.append(makeLink('#direction-'+d.id,d.title+'　'+(index+1)+' / '+examples.length));
      const sibling=makeLink('#study-'+next,'同じ意図の次の作例　'+data[next-1][1]+' →');
      sibling.dataset.sibling='';links.append(sibling);
    }
    if(!links.childElementCount)links.append(makeLink('#directions','表現の意図から探す ↗'));
    links.append(makeLink('#gallery?from='+n+'&by=form','この作品から似た表現を探す ↗'));
    links.append(makeLink('#saved','保存した設定を開く ↗'));
  }
  return {selected,close};
}
