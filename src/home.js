// The library and the editor share a single catalog. Public study numbers are 1-based.
export function setupAtlasHome({$,data,groupOf,plugins,choose,defaults,create,pauseCut}){
  const home=()=>!$('atlasHome').hidden;
  const groups=new Map([...$('group').options].map(o=>[+o.value,o.textContent.split('　').slice(1).join('　')]));
  const all=data.map((_,i)=>i),last=groupOf.at(-1),batchOf=i=>plugins.get(i)?.release??plugins.get(i)?.webglBatch,latestBatch=batchOf(data.length-1);
  const picks=[1753,1765,1754,1758,1764,1767,1769,1773,1776,1729,1742,1733,1736,1740,1744,1750,1752,1693,1705,1717,1695,1698,1708,1714,1721,1726,1728,1645,1658,1672,1683,1647,1653,1661,1676,1681,1692,1513,1561,1501,1525,1537,1549,1573,1585,1597,1609,1621,1633,1644,1369,1393,1417,1441,1465,1477,1489,1381,1405,1429,1453,1500,1249,1254,1260,1261,1266,1272,1273,1278,1284,1285,1290,1296,1297,1302,1308,1309,1314,1320,1321,1326,1332,1333,1338,1344,1345,1350,1356,1357,1362,1368,1153,1157,1164,1165,1170,1176,1177,1182,1188,1189,1193,1200,1201,1206,1212,1213,1218,1224,1225,1230,1236,1237,1242,1248,1081,1083,1092,1093,1099,1104,1105,1111,1116,1117,1121,1128,1129,1136,1140,1141,1148,1152,1021,1027,1030,1033,1036,1044,1045,1049,1056,1057,1064,1068,1069,1075,1080,973,978,984,985,989,994,997,1000,1008,1009,1013,1020,961,962,965,971,949,952,955,959,937,940,943,948,925,926,930,936,913,915,916,924,901,902,907,912,900,889,891,899,877,879,883,886,865,868,872,875,853,854,858,864,841,843,845,848,829,830,833,834,817,820,822,828,805,808,810,816,793,796,800,804,781,783,786,792,769,771,774,779,757,759,764,768,745,747,753,756,733,735,742,743,721,724,729,732,709,711,715,717,697,699,706,708,685,687,689,695,673,677,680,684,661,662,666,672,649,650,652,660,637,648,644,643,625,632,636,628,613,623,618,624,481,589,565,601,519,577,553,505,493,543,529,471,457,485,600,612].map(n=>n-1).filter(i=>plugins.has(i));
  const featured=[1753,1765,1754,1758,1764,1767,1769,1773,1776,1729,1742,1733,1736,1740,1744,1750,1752,1693,1705,1717,1695,1698,1708,1714,1721,1726,1728,1645,1658,1672,1683,1647,1653,1661,1676,1681,1692,1513,1561,1501,1525,1537,1549,1573,1585,1597,1609,1621,1633,1644,1369,1393,1417,1441,1465,1477,1489,1381,1405,1429,1453,1500,1249,1261,1273,1285,1297,1309,1321,1333,1345,1357,1153,1165,1177,1189,1201,1213,1225,1237,1081,1093,1105,1117,1129,1141,1021,1033,1045,1057,1069,973,985,997,1009,505,961,949,937,925,913,901,900,889,877,865,853,841,829,817,805,793,781,769,757,745,733,721,709,697,685,673,661,649,637,625,613,481,589,517,545,600,601].map(n=>n-1).filter(i=>plugins.has(i));
  const label=i=>String(i+1).padStart(3,'0');
  const link=i=>'#study-'+(i+1);
  const grid=$('atlasGrid'),query=$('atlasQuery'),group=$('atlasGroup');
  const normalize=s=>s.normalize('NFKC').toLowerCase().trim();
  const searchData=data.map((row,i)=>normalize([row[0],row[1],row[2],groups.get(groupOf[i])].join(' ')));
  const mark=$('logo').cloneNode(true);mark.removeAttribute('id');mark.setAttribute('aria-hidden','true');
  $('atlasMark').append(mark);
  $('atlasStats').textContent=groups.size+' グループ  /  '+data.length+' 技法';
  for(const [first,name] of groups)group.add(new Option(name,String(first)));
  let mode='picks',results=[],shown=0,slot=0,scene,visible=true,scroll=0,focusFrom=null;
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const feature=$('featureCanvas'),ctx=feature.getContext('2d');
  function setFeature(index){
    slot=(index+featured.length)%featured.length;
    const i=featured[slot];
    $('featureLabel').textContent=label(i)+'　'+data[i][1];
    $('featureLabel').href=$('featureOpen').href=link(i);
    scene=create(i,defaults(i),ctx,false,plugins.get(i)?.webgl ? .62 : undefined);
  }
  function playback(){
    $('featurePause').textContent=paused?'▶':'Ⅱ';
    $('featurePause').setAttribute('aria-label',paused?'再生':'一時停止');
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(feature);
  $('featureNext').onclick=()=>setFeature(slot+1);
  $('featurePrev').onclick=()=>setFeature(slot-1);
  $('featurePause').onclick=()=>{paused=!paused;playback()};
  $('atlasRandom').onclick=()=>{location.hash=link(Math.floor(Math.random()*data.length))};
  playback();

  // Only draw visible cards. Legacy renderers use the same thumbnail as the editor.
  const waiting=new Set();
  let drawing=false;
  function paintNext(){
    drawing=false;
    if(!home()||!waiting.size)return;
    const card=waiting.values().next().value;
    waiting.delete(card);
    if(card.isConnected){
      const i=+card.dataset.index,c=card.querySelector('canvas'),g=c.getContext('2d');
      if(plugins.has(i)){
        g.scale(c.width/900,c.height/540);
        create(i,defaults(i),g,false,plugins.get(i)?.webgl ? .36 : undefined);
      }else{
        if(i<300){
          const item=$('list').children[i];
          item.preview?.();
          g.drawImage(item.querySelector('canvas'),0,0,c.width,c.height);
        }else{
          const img=new Image();
          img.onload=()=>g.drawImage(img,0,0,c.width,c.height);
          img.src=artThumbs[i-300];
        }
      }
    }
    schedule();
  }
  function schedule(){
    if(home()&&!drawing&&waiting.size){drawing=true;requestAnimationFrame(paintNext)}
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      observer.unobserve(entry.target);waiting.add(entry.target);
    }
    schedule();
  },{rootMargin:'180px'});
  function append(){
    const end=Math.min(results.length,shown+24);
    for(;shown<end;shown++){
      const i=results[shown],a=document.createElement('a');
      a.href=link(i);a.dataset.index=i;
      a.innerHTML='<canvas aria-hidden="true"></canvas><div><b></b><strong></strong><span>↗</span></div><small></small>';
      const c=a.querySelector('canvas');
      c.width=plugins.has(i)?480:330;c.height=plugins.has(i)?288:100;
      a.querySelector('b').textContent=label(i);
      a.querySelector('strong').textContent=data[i][1];
      a.querySelector('small').textContent=groups.get(groupOf[i]);
      grid.append(a);observer.observe(a);
    }
    $('atlasMore').hidden=shown>=results.length;
    $('atlasMore').textContent='さらに表示　'+shown+' / '+results.length;
  }
  function filter(){
    const term=normalize(query.value),words=term.split(/\s+/);
    for(const button of $('atlasModes').children)button.setAttribute('aria-pressed',String(mode===button.dataset.view));
    results=(mode==='picks'?picks:all).filter(i=>{
      if(mode==='new'&&!(latestBatch?batchOf(i)===latestBatch:groupOf[i]===last))return false;
      if(group.value!==''&&groupOf[i]!==+group.value)return false;
      if(/^#?\d+$/.test(term))return i+1===Number(term.replace('#',''));
      return words.every(w=>searchData[i].includes(w));
    });
    observer.disconnect();waiting.clear();grid.replaceChildren();shown=0;
    $('atlasResult').textContent=results.length?(term||group.value!==''?results.length+' 件':''):'該当する技法がありません';
    $('atlasReset').hidden=!!results.length;
    append();
  }
  function reset(view){mode=view;query.value='';group.value='';filter()}
  for(const b of $('atlasModes').children)b.onclick=()=>reset(b.dataset.view);
  $('atlasReset').onclick=()=>reset('all');
  $('atlasMore').onclick=append;
  query.oninput=group.onchange=()=>{mode='all';filter()};
  filter();
  history.scrollRestoration='manual';
  let fromHeader=false;
  $('atlasStudio').querySelectorAll('header a').forEach(a=>a.addEventListener('click',ev=>{
    if(!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey)fromHeader=true;
  }));
  function route(){
    const match=location.hash.match(/^#study-(\d+)$/);
    const id=location.hash==='#lab'?last:match?Number(match[1])-1:-1;
    if(id>=0&&id<data.length){
      if(home()){scroll=window.scrollY;focusFrom=document.activeElement}
      $('atlasHome').hidden=true;$('atlasStudio').hidden=false;
      choose(id);window.scrollTo(0,0);
      document.title=data[id][1]+' — Form Atlas';
    }else{
      const returning=!home();
      if(returning)pauseCut();
      $('atlasStudio').hidden=true;$('atlasHome').hidden=false;
      document.title='Form Atlas — 生成表現の実験室';
      if(!scene)setFeature(0);
      schedule();
      if(returning&&!fromHeader&&focusFrom){
        window.scrollTo(0,scroll);focusFrom.focus({preventScroll:true});
      }else if(location.hash==='#browse')$('browse').scrollIntoView();
      else window.scrollTo(0,0);
      fromHeader=false;
    }
  }
  window.addEventListener('hashchange',route);
  return {home,route,draw(){if(visible&&!paused)scene?.advance()},selected(i){
    if(home())return;
    if(location.hash!==link(i))history.replaceState(null,'',link(i));
    document.title=data[i][1]+' — Form Atlas';
  }};
}
