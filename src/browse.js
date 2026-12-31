// Match human-facing language as well as numbers. Keep evidence for the match
// so a study reached through a direction is not presented as an exact title hit.
export function createAtlasSearch({data,groups,groupOf,related,directions,studyNotes,cases}){
  const norm=text=>String(text).normalize('NFKC').trim().toLowerCase();
  const directionWords=d=>norm([d.name,d.title,d.category,d.intent,d.review,d.blurb,d.reference.artist,d.reference.work,d.reference.source,...d.keywords,...d.sections.map(s=>s.title)].join(' '));
  const dirIndex=directions.map(d=>[d,directionWords(d)]);
  const caseIndex=cases.map(c=>[c,norm([c.title,c.short,c.summary,...c.keywords].join(' '))]);
  const fields=data.map((row,i)=>{
    const notes=studyNotes[i+1];
    const entries=[['技法名',row[1]+' '+row[0]]];
    if(notes)entries.push(['様式',notes.style],['原理',notes.principle],['構図',notes.composition]);
    entries.push(['グループ',groups.get(groupOf[i])],['解説',row[2]],['観察点',related[i].map(r=>r.note).join(' ')]);
    for(const {d} of related[i])entries.push(['表現の方向',d.title,directionWords(d)]);
    return entries.map(([label,value,terms])=>({label,value,index:terms||norm(value)}));
  });
  return (query,group='')=>{
    const term=norm(query),words=term.split(/\s+/),numeric=/^#?\d+$/.test(term);
    const match=text=>words.every(w=>text.includes(w));
    const inGroup=i=>group===''||groupOf[i]===Number(group);
    const dirs=[],comparisons=[],studies=[];
    if(term&&!numeric){
      for(const [d,text] of dirIndex){
        if(match(text)&&d.studies.some(s=>inGroup(s.n-1)))dirs.push(d);
      }
      for(const [c,text] of caseIndex){
        if((match(text)||dirs.some(d=>d.id===c.direction))&&c.numbers.some(n=>inGroup(n-1)))comparisons.push(c);
      }
    }
    fields.forEach((list,i)=>{
      if(!inGroup(i))return;
      if(!term||numeric){
        if(!term||Number(term.replace('#',''))===i+1)studies.push({i});
        return;
      }
      const found=words.map(w=>list.findIndex(f=>f.index.includes(w)));
      if(found.some(rank=>rank===-1))return;
      const hit=list[Math.max(...found)];
      const exact=[data[i][0],data[i][1]].some(name=>norm(name)===term);
      const reason=['様式','原理','構図','表現の方向'].includes(hit.label)?hit.label+'　'+hit.value:hit.label==='技法名'?'':hit.label+'に一致';
      studies.push({i,score:exact?-1:Math.max(...found),reason});
    });
    if(term&&!numeric)studies.sort((a,b)=>a.score-b.score||a.i-b.i);
    return {dirs,comparisons,studies};
  };
}

export function setupBrowse(api){
  const {$,data,groups,groupOf,plugins,makeStudy,clearCards,makeLink,remember}=api;
  const search=createAtlasSearch(api);
  const query=$('atlasQuery'),group=$('atlasGroup'),grid=$('atlasGrid');
  const batch=i=>plugins.get(i)?.release??plugins.get(i)?.webglBatch;
  const newest=batch(data.length-1);
  const picks=[...new Set([109,733,269,834,119,1708,169,505,290,1754,457,1,
    36,49,85,613,123,175,229,1081,302,395,451,1297,
    ...api.directions.flatMap(d=>d.studies.map(s=>s.n)),...api.featured])];
  let mode='picks',results=[],shown=0;
  $('atlasStats').textContent=groups.size+' グループ  /  '+data.length.toLocaleString('ja-JP')+' 技法';
  for(const [first,name] of groups)group.add(new Option(name,String(first)));
  function button(root,text,run){
    const b=document.createElement('button');b.textContent=text;b.onclick=run;root.append(b);
  }
  for(const hint of ['時間の痕跡','空気遠近法','質感','停止と往復','正のフィードバック']){
    button($('atlasHints'),hint,()=>{query.value=hint;update()});
  }
  function append(to=shown+24){
    const end=Math.min(to,results.length);
    for(;shown<end;shown++){
      const {i,reason}=results[shown];
      grid.append(makeStudy(i,reason));
    }
    $('atlasMore').hidden=shown>=results.length;
    $('atlasMore').textContent='さらに表示　'+shown+' / '+results.length;
  }
  function links(id,title,entries){
    const root=$(id);
    root.replaceChildren();root.hidden=!entries.length;
    if(!entries.length)return;
    const h=document.createElement('h2');
    h.textContent=title+'　'+entries.length+'件';root.append(h);
    for(const [url,text] of entries)root.append(makeLink(url,text+' ↗'));
  }
  function filter(count=24){
    const term=query.value.trim(),filtering=term||group.value;
    for(const b of $('atlasModes').children)b.setAttribute('aria-pressed',String(mode===b.dataset.view));
    const {dirs,comparisons,studies}=search(term,group.value);
    results=studies;
    if(mode==='picks')results=picks.map(n=>({i:n-1}));
    if(mode==='new')results=studies.filter(({i})=>newest?batch(i)===newest:groupOf[i]===groupOf.at(-1));
    clearCards(grid);shown=0;
    const chips=$('activeFilters');chips.replaceChildren();
    if(term)button(chips,'「'+term+'」 ×',()=>{query.value='';update()});
    if(group.value)button(chips,groups.get(+group.value)+' ×',()=>{group.value='';update()});
    $('atlasHints').hidden=!!filtering;
    links('directionMatches','表現の方向',dirs.map(d=>['#direction-'+d.id,d.title]));
    links('comparisonMatches','関連する比較',comparisons.map(c=>['#compare-'+c.key,c.title]));
    const empty=!results.length&&!dirs.length&&!comparisons.length;
    $('resultHeading').hidden=!filtering||!results.length;
    $('resultHeading').textContent='技法　'+results.length+'件';
    $('atlasResult').textContent=empty?'該当する結果がありません。条件を外すか、別の言葉で探してください。':
      !results.length?'一致する技法はありません。関連する項目を開けます。':'';
    $('atlasReset').hidden=!empty;
    append(count);
  }
  function changed(){
    const params=new URLSearchParams();
    if(query.value)params.set('q',query.value);
    if(group.value)params.set('group',group.value);
    if(!query.value&&!group.value&&mode!=='picks')params.set('view',mode);
    remember('#browse'+(params.size?'?'+params:''));
  }
  function update(){mode='all';filter();changed()}
  function reset(view){query.value='';group.value='';mode=view;filter();changed()}
  for(const b of $('atlasModes').children)b.onclick=()=>reset(b.dataset.view);
  $('atlasReset').onclick=()=>reset('all');
  $('atlasMore').onclick=()=>{append();changed()};
  query.oninput=group.onchange=update;
  return {
    show(params,state){
      query.value=(params.get('q')||'').slice(0,100);
      group.value=params.get('group')||'';
      mode=query.value||group.value?'all':['new','all'].includes(params.get('view'))?params.get('view'):'picks';
      filter(Math.max(24,state?.shown||0));
    },
    state:()=>({shown}),
    label(){
      if(query.value){
        const label=results.length?results.length+'件':'検索結果';
        return '「'+query.value+'」の'+label+'に戻る';
      }
      return group.value?groups.get(+group.value)+'に戻る':'技法一覧に戻る';
    }
  };
}
