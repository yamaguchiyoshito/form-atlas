// Public study numbers, grouped to match catalog.js. Roles are local to a
// technique; matching array positions in unrelated studies are not aliases.
const earlyGroups=[
  '地色 流線,地色 群れ,未反応 反応域,目地 細胞 母点,地色 液滴,死滅セル 生存セル,谷 山,地色 幹 小枝,地色 凝集体,地色 等高線,地色 粒子,地色 枝 誘引点',
  '地色 中心の種 外周の種,地色 ペンの線,地色 振り子の線,地色 固定の輪 動く輪,振動面 節線,波の谷 波の山,地色 点の集積,地色 過去の線 最近の線,集合の内部 発散域,地色 円弧,地色 円の面 円周,地色 成長線',
  '地色 粘菌の痕跡,地色 通路 探索中の線,目地 地形 始点と終点,地色 振動子 同期の記録,地色 砂,地色 通過跡 アリ,初期相 最終相,目地 領域 母点,夜空 主放電 枝の放電,地色 振り子 軌跡,地色 回転円 合成波,地色 軌道 中心',
  '地色 壁 屋根 窓灯り,地色 区画 点,地色 長方形,地色 曲線,地色 結び目,地色 帯 縁,地色 辺 頂点,地色 球面の点,地色 現在の像 走査履歴,地色 連続像,地色 波形の面 稜線,地色 軌跡 枠',
  '地色 接続線 節点,地色 接続線 節点,地色 弧 節点,地色 関係セル,地色 枝 節点,地色 扇形,地色 円の面 円周,地色 階層の帯,地色 流れの帯 外周,地色 流れの帯 両端の棒,地色 棒グラフ,地色 流動線 流れる点',
  '夜空 山並み 月 星,地色 軌跡 粒子,地色 球面の点,地色 立体断片,地色 欠けた円,地色 縞,地色 楕円 遮蔽板,地色 投影像,地色 車輪 軸,地色 標本点 折り返し波,地色 回転板 軸,地色 露光の跡',
  '水面 反射光,地色 染料,地色 砂粒,地色 布目 糸,地色 格子線 節点,地色 鎖の線 継ぎ目,地色 振り子の線 重り,地色 連結線 質点,冷却域 熱源,紙 インク,地色 結晶 核,地色 電気力線 電荷',
  '面の色味 境界線,タイルの色味 目地,地色 網点,地色 描点,紙 主線 交差線,地色 波線,暗い網点 明るい網点,暗い網点 明るい網点,地色 輪郭,低い階調 高い階調,地色 文字,移動画素 静止画素',
  '地色 文字の粒,地色 らせんの文字,地色 波の文字,地色 活字,地色 本文,地色 単語 選択語,地色 語の点 共起線,地色 一致の点 照準,地色 文脈 注目語,地色 出現位置 語のラベル,地色 円筒の文字,地色 文字',
  '地色 軌跡の始点 軌跡の終点 現在位置,地色 点列 現在位置,地色 滞在の集中 現在位置,地色 単純化した線 現在位置,地色 横位置 縦位置 現在位置,地色 速度曲線 現在位置,地色 放射線 現在位置,地色 らせん 現在位置,地色 軌跡 現在位置,地色 扇形 現在位置,地色 再訪の点 現在位置,地色 各区間 現在位置',
  '低地 中腹 高地,緩斜面 急斜面,北斜面 南斜面,谷 尾根,水域 陸地,地形 水路,選択流域 他の流域,死角 可視域,遠い地点 近い地点,地形 経路,地形 視線,空 稜線',
  '川 建物 業務の窓 住宅と商業の窓 街路灯,余白 建物 川,地面 影 建物,住宅 商業 業務 公園,街区 交差点,街区 経路,街区 街路,街区 施設圏,街区 迂回率,街区 徒歩圏,街区 短縮区間,地色 街路',
  '地色 等距離線 字の縁,地色 破線,地色 側面 正面,地色 発光 輪郭,地色 切り抜いた像,地色 字形,地色 文字,地色 ずれた文字,地色 第1版 第2版 第3版,地色 最初の言葉 次の言葉,地色 輪郭,地色 小さな文字',
  '地色 現在の文字 残像,地色 走査像,地色 表の文字 裏の文字,地色 落下する文字,地色 最初の言葉 次の言葉,地色 縦の文字 横の文字,地色 表の文字 裏の文字,地色 文字 水面の反射,地色 砂粒,地色 水中の文字,地色 最初の言葉 次の言葉,地色 文字 重なり',
  '紙 印影,紙 木目,紙 彩紋,紙 感光部,紙 箔,紙 影,紙 切り絵,紙 型紙,紙 紙片,布 縫い糸,紙 版のインク,紙 墨',
  '空 街並み 窓灯り,夜空 灯る窓,空 建物,地面 建物,地面 建物,アーチの縁 アーチの面,空 建物,背景 光,地色 窓,夕空 橋,空 街並み,空 ホーム',
  '街灯 雨 路面の反射,街の光 雨粒,森 霧,森 雪,灯台 光,月 月暈,夜空 光の帯,街 光柱,路面 横断歩道,窓 霜,夜空 星の跡,雲 光線',
  ...Array(5).fill('空 水面 建物 橋 列車'),
  '空 水面 灯台の帯 灯台の光 船体',
  '海 灯台 船体 船室 旗',
  '左の光 境界の光 右の光,影 照明,周囲 光の帯,影 光,木陰 木漏れ日,影 逆光,霧 散乱光,夜 灯台の光,原景の空 にじみ,光源 閃光,端の光 中心の光,影 中間光 強い光',
  '紙 斜線 輪郭線,紙 木炭 消し跡,紙 チョーク 白い線,紙 水彩,紙 絵の具,下地 油絵の具,紙 パステル,紙 クレヨン,紙 筆跡,紙 描点,紙 墨,紙 ペン',
  '紙 第1版 第2版 第3版 第4版',
  '縦糸 横糸,縦糸 横糸,縦糸 横糸,縦糸 横糸,縦糸 横糸,布 刺繍糸,布 刺繍糸,布 刺繍糸,布 結び目,布 縫い糸,布 編み糸,表布 裏布 縫い糸',
  '透過光 表面の反射',
  '印画紙 銀粒子,フィルム地 感光部,印画紙 調色液,第一浴 第二浴,印画紙 銀粒子,印画紙 反転部,印画紙 銀粒子,フィルム地 感光部,印画紙 焼き込み,フィルム地 感光部,印画紙 二重露光,印画紙 露光部',
  '空 水面 灯台の帯 灯台の光 船体',
  '色相順の始端 色相順の終端,上端の低彩度 下端の高彩度,斜線の左端 斜線の右端,波の左端 波の右端,円弧の始点 円弧の終点,扇の中心 外周,タイルの中心 タイルの隅,区間の上端 区間の下端,左端の寒色 右端の暖色,走査の始点 走査の終点,軸の近く 軸から遠い部分,縦軸の近く 横軸の近く',
  '下地 輪郭,地色 輪郭,紙 線,地色 境界,下地 色差,影 光,平滑部 粒状部,くぼみ 隆起,平滑部 細部,影 光,地色 角の星,地色 短線',
  '選択外 選択色,偶数の色相区間 奇数の色相区間,鏡軸の左側 鏡軸の右側,小さい色差 大きい色差,低彩度域 高彩度域,回転後の青成分 回転後の赤成分,淡い区画 鮮やかな区画,借りた色の低彩度域 借りた色の高彩度域,過去の赤成分 未来の青成分,暗部 明部,ビットの消灯 ビットの点灯,しきい値未満 しきい値以上',
  '朝 昼 夕 夜',
  '地色 天面 右側面 手前面,地色 金網,地色 三角形,地色 断面,地色 ピン,地色 点群,地色 帯,地色 段丘,地色 結晶,地色 真珠,地色 吊り糸,地色 等高線',
  '地色 月の光 月の陰,地色 針 文字盤,地色 目 さいころ,地色 点灯 消灯,地色 針,地色 赤の花弁 緑の花弁 青の花弁,地色 灯り,地色 旗,地色 顔,地色 点灯 消灯,地色 建物,地色 光紋',
  '紙 細い線 太い線'
];
const earlyRoleTable=earlyGroups.flatMap(group=>{
  const rows=group.split(',');
  return (rows.length===1?Array(12).fill(group):rows).map(row=>row.split(' '));
});
// Object crops and time selection can omit a target in the initial view.
for(const n of [220,256,371])earlyRoleTable[n-1]=earlyRoleTable[n-1].slice(0,-1);
earlyRoleTable[250]=['建物','橋','列車'];
earlyRoleTable[414]=['昼','夕','夜'];
earlyRoleTable[416]=['朝','昼','夕'];
earlyRoleTable[453]=['紙','右上がりの線','右下がりの線'];

export function earlyRoles(n){return earlyRoleTable[n-1]?.slice()??[]}


// Interactive drawings keep a second, ungraded coverage plane. Red, green
// and blue record three independent foreground roles. Their complement is
// the ground. Painting a role neither ticks the model nor discards a trail.
const earlyPlates=new WeakMap();
export function markEarlyScene(raw,id,active){
  if(!active)return raw;
  const mask=document.createElement('canvas');
  mask.width=raw.canvas.width; mask.height=raw.canvas.height;
  const m=mask.getContext('2d',{willReadFrequently:true});
  m.fillRect(0,0,mask.width,mask.height);
  m.setTransform(raw.getTransform());m.lineCap=raw.lineCap;
  earlyPlates.set(raw,m);
  const c={canvas:raw.canvas};
  const ids=['#000000','#ff0000','#00ff00','#0000ff'];
  let special=-1,opacity=1;
  c.mark=(i,v,alpha=1)=>{special=i;opacity=alpha;return v};
  const tag=v=>{
    const i=special;special=-1;
    if(i>=0)return i;
    if(v==='#070b11')return 0;
    return 1;
  };
  for(const prop of ['fillStyle','strokeStyle']){
    Object.defineProperty(c,prop,{
      set(value){
        const n=tag(value);
        raw[prop]=value;
        m[prop]=opacity===1?ids[n]:ids[n]+Math.round(opacity*255).toString(16).padStart(2,'0');
        opacity=1;
      },
      get(){return raw[prop]}
    });
  }
  for(const prop of ['shadowBlur','shadowColor','shadowOffsetX','shadowOffsetY'])Object.defineProperty(c,prop,{set(value){raw[prop]=value},get(){return raw[prop]}});
  for(const prop of ['lineCap','lineJoin','lineWidth','font','textBaseline','textAlign','lineDashOffset','globalAlpha','imageSmoothingEnabled']){
    Object.defineProperty(c,prop,{set(v){raw[prop]=v;m[prop]=v},get(){return raw[prop]}});
  }
  Object.defineProperty(c,'globalCompositeOperation',{set(v){raw.globalCompositeOperation=v},get(){return raw.globalCompositeOperation}});
  for(const fn of ['setLineDash','translate','rotate','scale','transform','setTransform','moveTo','lineTo','arc','ellipse','rect','closePath','beginPath','bezierCurveTo','quadraticCurveTo','arcTo','strokeRect','clip','save','restore','fill','stroke','fillRect','clearRect','fillText','strokeText']){
    c[fn]=(...args)=>{raw[fn](...args);m[fn](...args)};
  }
  for(const fn of ['createImageData','createRadialGradient','createLinearGradient','measureText','getImageData'])c[fn]=raw[fn].bind(raw);
  // Physical fields are captured before their transfer function. They
  // represent concentration, wave amplitude, proximity or glyph distance.
  let field,fieldCtx,fieldData;
  c.field=(w,h)=>{
    field=document.createElement('canvas');field.width=w;field.height=h;
    fieldCtx=field.getContext('2d');fieldData=fieldCtx.createImageData(w,h);
    return new Uint32Array(fieldData.data.buffer);
  };
  c.putLoupe=(image,coverage,x,y)=>{raw.putImageData(image,x,y);m.putImageData(coverage,x,y)};
  const mapped=new WeakMap();
  c.drawTrail=(image,strokes)=>{raw.drawImage(image,0,0);m.drawImage(strokes,0,0)};
  c.drawImage=(image,...args)=>{
    raw.drawImage(image,...args);
    const role=tag(null);
    if(field){
      fieldCtx.putImageData(fieldData,0,0);
      m.drawImage(field,...args);
      return;
    }
    let copy=mapped.get(image);
    if(!copy||copy.role!==role||id===44||id===70||id===167){
      if(!copy){copy=document.createElement('canvas');copy.width=image.width;copy.height=image.height;mapped.set(image,copy)}
      const g=copy.getContext('2d',{willReadFrequently:true});
      g.globalCompositeOperation='copy';g.drawImage(image,0,0);
      g.globalCompositeOperation='source-in';g.fillStyle=ids[role];g.fillRect(0,0,copy.width,copy.height);
      copy.role=role;
    }
    m.drawImage(copy,...args);
  };
  return c;
}
export function paintEarlyRoles(id,st,source,dest){
  const m=earlyPlates.get(source);
  if(!m)return;
  const {width:w,height:h}=source.canvas;
  const v=m.getImageData(0,0,w,h).data;
  // The caller has already applied palette and tone to dest.
  const img=dest.getImageData(0,0,w,h),bytes=img.data;
  // Leave some of the depth gradient in each layer of the mountain scene.
  const strength=id===60?.78:1;
  const colors=st.roles.map(hex=>hex?[1,3,5].map(j=>parseInt(hex.slice(j,j+2),16)):null);
  for(let i=0;i<bytes.length;i+=4){
    const r=v[i],g=v[i+1],b=v[i+2],a=Math.max(0,255-r-g-b);
    const u=colors[0]?a*strength:0,x=colors[1]?r*strength:0,y=colors[2]?g:0,z=colors[3]?b:0;
    const k=255-u-x-y-z;
    if(k===255)continue;
    for(let j=0;j<3;j++){
      bytes[i+j]=(k*bytes[i+j]+(u?u*colors[0][j]:0)+(x?x*colors[1][j]:0)+(y?y*colors[2][j]:0)+(z?z*colors[3][j]:0))/255;
    }
  }
  dest.putImageData(img,0,0);
}
