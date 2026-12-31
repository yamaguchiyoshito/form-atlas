// Each topic and search is a deep link. The four landing excerpts are stable.
export function setupDirectionBrowser({$,directions,node,makeLink,remember}){
  const categories=['空間','時間','物質','光','秩序','知覚','感情','情報'];
  const input=$('directionQuery'),clear=$('directionClear'),bar=$('directionTopics');
  const normalize=s=>s.normalize('NFKC').trim().toLowerCase();
  const entries=directions.map((d,i)=>{
    const ref=d.reference,a=$('directionGrid').children[i];
    const caption=node('div',ref.artist+'　／　'+ref.work,'dir-artist');
    a.append(caption);
    const terms=normalize([d.category,d.title,d.name,d.blurb,d.intent,...d.keywords,ref.artist,ref.work,ref.year,ref.source,...d.sections.map(s=>s.title)].join(' '));
    return {a,d,terms,caption};
  });
  let topic='';
  for(const value of ['',...categories]){
    const btn=node('button',value||'すべて');
    btn.dataset.topic=value;
    btn.onclick=()=>{topic=value;filter(false,true)};
    bar.append(btn);
  }
  input.oninput=()=>filter(false,true);
  clear.onclick=()=>{topic='';input.value='';filter(false,true);input.focus()};
  function filter(landing,write){
    const words=normalize(input.value).split(/\s+/);
    let count=0;
    for(const [i,{a,d,terms,caption}] of entries.entries()){
      a.hidden=landing?i>=4:!!(topic&&d.category!==topic)||!words.every(w=>terms.includes(w));
      caption.hidden=landing;
      if(!a.hidden)count++;
    }
    for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
    $('directionTotal').textContent=count?count+'方向　／　'+count*6+'作例　／　参考作品'+count+'点':'一致する方向がありません。';
    clear.hidden=!topic&&!input.value;
    if(write){
      const p=new URLSearchParams();
      if(topic)p.set('topic',topic);
      if(input.value)p.set('q',input.value);
      remember('#directions'+(p.size?'?'+p:''));
    }
  }
  function show(landing,params){
    $('directionTools').hidden=landing;
    topic=categories.includes(params.get('topic'))?params.get('topic'):'';
    input.value=(params.get('q')||'').slice(0,100);
    filter(landing,false);
  }
  function reference(d){
    const ref=d.reference;
    const subject=node('div'),about=node('div');
    const source=makeLink(ref.url,ref.source+' で作品を見る ↗','dir-source');
    source.target='_blank';source.rel='noopener noreferrer';
    subject.append(node('small','参考作品　/　'+d.category),node('h2',ref.work),node('p',ref.artist+'　'+ref.year.replace(/^(\d{4})$/,'$1年')));
    about.append(node('p',ref.context),source);
    $('directionReference').replaceChildren(subject,about);
    $('directionDetail').append(makeLink('#gallery?direction='+d.id,'6作例をギャラリーで見比べる ↗','dir-gallery'));
  }
  return {show,reference};
}
