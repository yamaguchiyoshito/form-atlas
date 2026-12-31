// Machine-observed qualities refer to the default preview. Interpretive labels
// come from existing technique names, descriptions and catalog group titles.
export const galleryFacets={
  color:['配色','暖色','黄・緑','青緑','青','紫・桃','多色','低彩度'],
  density:['密度','余白が広い','ほどよい','緻密'],
  motion:['動き','静止・手動','小さな変化','流動','大きな変化'],
  surface:['質感','点・粒','線・糸','光・透明','紙・印刷','面・立体','流体','細かな模様','滑らか'],
  layout:['構図','中央に集中','左右対称','横に広がる','縦に伸びる','画面全体','片側に偏る']
};
export const galleryAxes={
  form:['形が近い','輪郭の向きと分布を比較'],
  movement:['動きが近い','時間変化の大きさと動きの種類を比較'],
  rule:['同じ原理','共通する生成の仕組みや技法群から選択'],
  feel:['印象が近い','配色・明るさ・密度と表現の方向を比較'],
  single:['1要素だけ違う','配色・密度・動き・質感・構図の5分類のうち4つが一致'],
  opposite:['対照的','明暗・色・密度・動きなどの差が大きい順']
};
const surfaceRules=[
  /粒|群れ|砂|花火|気泡|点群|点描|ほこり|雪片|群集|群体|斑点/,
  /繊維|糸|線|軌跡|輪郭|ひも|編み|折れ|筆跡|スケッチ|刺繍|経路/,
  /発光|光|透過|透明|ガラス|鏡面|反射|照明|輝|灯り|ネオン|屈折|きらめ/,
  /版画|刷|紙|インク|紙片|活字|絵の具|文字|書体|絵具|木版/,
  /断面|立体|球|多面体|ポリゴン|鉱物|結晶|建築|壁|折り|構造物|面体|タイル/,
  /煙|霧|湯気|雲|渦|液体|水|波紋|海|流体|流れ|しずく|溶け/
];
const mechanismRules=[
  ['運動視差',/視差|多層スクロール/],['遠近と投影',/透視|視点|遠近|投影|画角|カメラ|ズーム|ドリー/],
  ['干渉と位相',/干渉|位相|うなり|モアレ/],['反射と鏡映',/鏡映|鏡の|反射|万華鏡|鏡像/],
  ['光の屈折',/屈折|プリズム|集光|分光/],['対称と反転',/対称|反転|折り返/],
  ['伝播と拡散',/伝播|拡散|隣に伝|隣接|伝わ/],['分岐と成長',/成長|分岐|樹形|枝分かれ/],
  ['力と運動',/引力|斥力|反発|磁力|重力|力場|電場|ばね/],['時間の蓄積',/蓄積|残像|残光|軌跡|残す|履歴/],
  ['振動と周期',/周期|振動|振り子|共振|振幅/],['反復と再帰',/再帰|階層|自己相似|フラクタル|繰り返|反復/],
  ['標本化と分解',/標本|窓枠|窓越し|量子化|サンプリング|間引|抽出|分解/],['重ね合わせ',/合成|重な|重ね|透明度|透過/],
  ['回転と公転',/公転|回転|自転|旋回|回る/],['変形と写像',/変換|座標|変形|写像|歪み/],
  ['流れと移動',/流れ|渦輪|移動|流速|流体|漂う/],['分布と配置',/配置|充填|格子|整列|分布|散ら|配列|並べ/]
];
const motionRules=[['回転',/回転|渦|公転|自転|旋回|回る/],['往復',/往復|波|揺|振動|振り/],['拡大と収縮',/拡大|膨|縮小|収縮/],['移動',/移動|進|流|漂|走|横切/],['生成と消滅',/成長|生まれ|消|発生|崩れ|増え/],['明滅',/明滅|点滅|発光|光る/]];
function classify(r){
  // Packing order is specified in tools/measure-gallery.py.
  const [mean,contrast,peak,edges,change,asymmetry,energy,chroma,saturation]=r;
  const hue=r.slice(9,17),cells=r.slice(17,32),angles=r.slice(32);
  const strongest=hue.indexOf(Math.max(...hue));
  const color=saturation<65||chroma<1?7:hue.filter(v=>v>28).length>=4?6:[1,1,2,2,3,4,5,5][strongest];
  const density=edges<39?1:edges<102?2:3;
  const motion=change===0?1:change<9?2:change<34?3:4;
  const sum=(...ids)=>ids.reduce((v,i)=>v+cells[i],0);
  const h=sum(5,6,7,8,9),v=sum(2,7,12);
  const layout=cells[7]>=72?1:asymmetry<=Math.max(2,contrast*.21)?2:
    h>143&&v<98?3:v>98&&h<143?4:
    Math.max(sum(0,1,5,6,10,11),sum(3,4,8,9,13,14),sum(0,1,2,3,4),sum(10,11,12,13,14))>149?6:5;
  return {color,density,motion,layout,mean,contrast,peak,edges,change,energy,hue,cells,angles};
}
export function createVisualIndex({data,groups,groupOf,plugins,related,studyNotes,measurements}){
  return data.map(([name,title,description,tip,palette,...params],i)=>{
    const group=groups.get(groupOf[i]),note=studyNotes[i+1];
    const text=title+' '+description;
    const raw=measurements[i];
    const x=classify(raw||Array(38).fill(0));
    const surface=[title,description,group].map(t=>1+surfaceRules.findIndex(re=>re.test(t))).find(Boolean)||(x.energy>23?7:8);
    const anim=plugins.has(i)?plugins.get(i).animated:i<84||i>=96&&i<120||i>=144&&i<168;
    if(!anim)x.motion=1;
    else if(x.motion===1)x.motion=2;
    const motionName=anim?motionRules.find(([,re])=>re.test(text))?.[0]||'形の変化':'静止・手動';
    const rule=[title,note?.principle||'',description].map(t=>mechanismRules.find(([,re])=>re.test(t))?.[0]).find(Boolean)||group;
    const direction=related[i][0]?.d;
    const facets={color:x.color,density:x.density,motion:x.motion,surface,layout:x.layout};
    const label=k=>galleryFacets[k][facets[k]];
    // Phase 03 can bind each field to editor controls without changing study IDs.
    const anatomy={
      geometry:note?.style||title,composition:note?.composition||label('layout'),
      color:palette,light:{mean:x.mean,contrast:x.contrast,peak:x.peak},
      motion:motionName,texture:label('surface'),rule:note?.principle||rule,
      interaction:params.map(([title,value,min,max,step=1],index)=>({index,title,value,min,max,step})),
      source:{reading:note?'editorial':'catalog',measured:!!raw,ruleGroup:rule}
    };
    return {i,n:i+1,title,name,group,rule,direction,facets,label,x,anatomy,animated:anim};
  });
}
const dist=(a,b)=>a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/510;
function affinity(a,b,mode){
  const p=a.x,q=b.x;
  const form=.5*dist(p.cells,q.cells)+.3*dist(p.angles,q.angles)+.2*Math.abs(p.edges-q.edges)/255;
  const motion=Math.abs(Math.log1p(p.change)-Math.log1p(q.change))/5.55;
  const color=dist(p.hue,q.hue),light=(Math.abs(p.mean-q.mean)+Math.abs(p.contrast-q.contrast))/325;
  const texture=Number(a.facets.surface!==b.facets.surface);
  const tone=.4*color+.26*light+.18*Math.abs(p.edges-q.edges)/255+.16*texture;
  const sameDirection=a.direction&&a.direction===b.direction;
  const delta=Object.keys(a.facets).filter(k=>a.facets[k]!==b.facets[k]);
  let score,reason;
  switch(mode){
    case 'rule':
      if(a.rule!==b.rule)return null;
      score=form*.45+tone*.25+(a.group===b.group ? .3 : 0);
      reason=a.rule;break;
    case 'single':
      if(delta.length!==1)return null;
      score=form+.3*tone;reason=galleryFacets[delta[0]][0]+'　'+a.label(delta[0])+' → '+b.label(delta[0]);break;
    case 'movement':
      if(a.animated!==b.animated)return null;
      score=.65*motion+(a.anatomy.motion===b.anatomy.motion?0:.28)+.07*form;
      reason=b.anatomy.motion+' · '+b.label('motion');break;
    case 'opposite':
      score=-(tone+form+.35*motion+.05*delta.length);
      reason=delta.slice(0,3).map(k=>b.label(k)).join(' · ');break;
    case 'feel':
      score=tone+.18*motion+(sameDirection?-.3:0);
      reason=sameDirection?b.direction.title:b.label('color')+' · '+b.label('density');break;
    default:
      score=form;reason=b.label('layout')+' · '+b.label('density');
  }
  return {item:b,score,reason};
}
export function findVisualMatches(index,filters,anchor,axis='form'){
  const found=[];
  for(const item of index){
    if(item===anchor||!Object.entries(filters).every(([k,v])=>item.facets[k]===v))continue;
    const hit=anchor?affinity(anchor,item,axis):{item,reason:''};
    if(hit)found.push(hit);
  }
  return anchor?found.sort((a,b)=>a.score-b.score||a.item.i-b.item.i):found;
}
