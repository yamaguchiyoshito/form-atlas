import { directions } from './directions.js?v=vg1';
// Editorial readings keyed by public study number, independent of generator settings.
export const studyNotes = {
  // Silent Depth
  680: {style:'霞む山並みのシルエット',principle:'空気遠近法と運動視差',composition:'濃い手前の尾根から淡い遠山へ稜線を重ねる'},
  714: {style:'青い霧の山岳風景',principle:'距離に応じた霧の流速差',composition:'尾根の間を横切る霧を幾層にも挟む'},
  493: {style:'紙のレリーフ',principle:'紙の重なりと影による奥行き',composition:'形の違う穴を重ね、奥の明るい面をのぞかせる'},
  267: {style:'映画的な港の風景',principle:'等比の拡大',composition:'灯台を中央に据え、画面全体を拡大する'},
  268: {style:'映画的な港の風景',principle:'奥行きによる倍率差',composition:'船・灯台・街の前後関係を見せる'},
  269: {style:'映画的な港の風景',principle:'主役の倍率を固定',composition:'中央の灯台を基準に遠景の変化を見せる'},

  // Temporal Echoes
  505: {style:'長時間露光の光跡写真',principle:'過去の輪郭の重なりを明るさに変える',composition:'暗い余白の中で細い光の輪を一枚の曲面に束ねる'},
  1561: {style:'街のフォトモンタージュ',principle:'同じ場所の時間差を窓ごとに変える',composition:'街路の上に大小の矩形を重ねて過去を切り出す'},
  1572: {style:'水鏡の都市風景',principle:'上下反転した像だけに時間差を与える',composition:'水際を境に現在の街と過去の反射を上下に置く'},
  109: {style:'軌跡図',principle:'速度を幅に置換',composition:'軌跡を一続きの帯にする'},
  111: {style:'密度図',principle:'時間を明るさに置換',composition:'同じ位置の記録を重ねる'},
  119: {style:'再帰プロット',principle:'二時点の近さを明るさに置換',composition:'縦と横に同じ時間軸を置く'},

  // Organic Order
  525: {style:'ひまわりの植物図案',principle:'黄金角で種をずらす葉序の規則',composition:'花の中心に左右二方向のらせんを浮かべる'},
  1489: {style:'葉脈の線画',principle:'空いた場所に最も近い枝を伸ばす',composition:'円盤の中心から外へ細かく分岐する線を広げる'},
  559: {style:'雪の結晶のような細密画',principle:'幹から枝へ同じ分岐を繰り返す',composition:'中心から放射状に幹を置き、先端を細枝で縁取る'},
  1002: {style:'ペンローズ風の幾何学文様',principle:'五方向の平行線がつくる準周期格子',composition:'線の交点に大小の星形を浮かべ、画面を満たす'},
  1753: {style:'流線図',principle:'正のフィードバック',composition:'左から右へ流し、合流した道を見せる'},
  1754: {style:'流線図',principle:'負のフィードバック',composition:'同じ幅の中に分かれた道を見せる'},

  // Invisible Forces
  733: {style:'砂鉄で描く磁場図',principle:'各地点の磁場の向きに短線をそろえる',composition:'棒磁石の両端を囲むように砂鉄の筋を曲げる'},
  608: {style:'クラドニ図形風の砂絵',principle:'二つの波の差が小さい節に粒を集める',composition:'砂の筋が交差する場所と広い空白を隣り合わせる'},
  627: {style:'飛跡を残す鳥の群像',principle:'旋回と上昇の合成、距離による明暗差',composition:'高度の違う鳥の軌跡で空気の柱を囲む'},
  617: {style:'同心円の波面図',principle:'移動音源の前後で波面の間隔が変わる',composition:'円の中心を進行方向へずらし、前後の疎密を見せる'},
  490: {style:'重力レンズ風の天体図',principle:'光源のずれに応じて弧の長さを変える',composition:'暗い中心を挟み、光の弧を向かい合わせる'},
  1046: {style:'星屑のような粒子群',principle:'直交する二方向で伸び縮みを逆にする',composition:'円形の点群を一方向に引き伸ばし、長軸を際立てる'},

  // Impossible Space
  1681: {style:'無限階段のだまし絵',principle:'局所的な上り勾配と一周後の高さの矛盾',composition:'四つの階段をひし形につなぎ、始点と終点を重ねる'},
  1682: {style:'異空間の建築透視図',principle:'奥へ行くほど幅が広がる逆遠近法',composition:'人影の周りに高さと幅の異なる扉を入れ子にする'},
  1684: {style:'四つの部屋の断面図',principle:'部屋ごとに重力の向きを直角に変える',composition:'四室の床を十字に合わせ、光点の跳ねる向きを変える'},
  1688: {style:'不可能三角形の立体図',principle:'梁の前後関係を三つの頂点で循環させる',composition:'三本の梁の端を重ね、三角形の空白を囲む'},
  1733: {style:'双曲幾何の比較図',principle:'ポアンカレ円板とクライン円板の投影差',composition:'円板を左右に並べ、同じ道を弧と直線で対応させる'},
  1735: {style:'円板に広がる路線図',principle:'双曲空間の等距離を円周近くで圧縮する',composition:'一つの起点から縁へ伸びる路線に光点を連ねる'},

  // Urban Nocturne
  541: {style:'都市高速の夜間長秒露光',principle:'車の移動を光跡の長さと向きで示す',composition:'ビルの谷間から手前へ往復の光の帯を引く'},
  692: {style:'雨上がりのネオン画',principle:'反射像を細い帯に分けて横にずらす',composition:'上の縦長の光を、下の路面で横ににじませる'},
  937: {style:'深夜の店先の正面図',principle:'同じ回転運動に向きと時差を与える',composition:'矩形の機械を格子状に並べ、丸窓の中で布を動かす'},
  947: {style:'閉店間際の商店街',principle:'順次遮蔽で足元に残る光の高さを変える',composition:'店舗を横一列に置き、シャッターの下端を波打たせる'},
  1649: {style:'窓明かりのモザイク',principle:'隣り合う窓の点灯に時間差をつける',composition:'建物の縦の列を横切るように光の斜線を走らせる'},
  1656: {style:'夜の車窓風景',principle:'三層の街並みの移動速度で生む運動視差',composition:'高さの違うビル群を手前から遠景まで重ねる'},

  // Optical Tension
  539: {style:'縞模様のオプアート',principle:'二つの縞の角度差が生むモアレ',composition:'細い斜線の重なりに太い帯を横切らせる'},
  534: {style:'白黒タイルの幾何学模様',principle:'明暗のずれが生むカフェウォール錯視',composition:'水平な目地を挟み、タイルを一段おきにずらす'},
  537: {style:'余白で描く幾何学図形',principle:'切れ込みの向きが生む主観的輪郭',composition:'三つの円の欠けた部分を中央の空白へ向ける'},
  1441: {style:'点だけの格子模様',principle:'近接の法則で点のまとまりを切り替える',composition:'点の縦横の間隔を変え、行と列を交互に浮かべる'},
  1453: {style:'白い点のキネティックアート',principle:'共通運命の法則で動く点を一群に見せる',composition:'画面を覆う点のうち、円内だけ動く向きをそろえる'},
  1463: {style:'車輪のストロボ表現',principle:'時間の標本化が生む車輪の逆転錯視',composition:'等角度に並ぶスポークの先端を円周上で追わせる'},

  // Material Memory
  834: {style:'金継ぎの陶器',principle:'割れ目に沿って光を走らせ修復跡を示す',composition:'皿の中心から縁へ金色の線を枝分かれさせる'},
  953: {style:'木工の継ぎ目の見本',principle:'木目の方向差で補修部分を際立てる',composition:'一本の割れ目をまたぐ蝶形の木片を一列に並べる'},
  1370: {style:'折り紙の展開図',principle:'古い折り筋ほど薄く残して履歴を重ねる',composition:'開いた紙の面で濃い折り筋と淡い筋を交差させる'},
  169: {style:'かすれのあるスタンプ印刷',principle:'押す力でインクの抜ける範囲を変える',composition:'太い字画の内側や縁に紙の地色を点々と残す'},
  785: {style:'印刷機の色見本',principle:'逆回転するローラーの接点で色を渡す',composition:'上段の円盤の色を下段の紙に帯状に並べる'},
  1375: {style:'砂に刻んだ航跡の線画',principle:'進路の両側へ開く波を時間差で残す',composition:'船首の一点から後方へ細い線を扇状に広げる'},

  // Microcosmos
  817: {style:'放散虫の顕微鏡図版',principle:'球殻の細孔と長い針の尺度差',composition:'穴の並ぶ球を中央に置き、針を放射状に伸ばす'},
  820: {style:'浮遊する微生物の点描',principle:'回転と重なりで透明な球の内部を示す',composition:'大きな球の内側を小さな球が前後に巡る'},
  907: {style:'昆虫の複眼の拡大像',principle:'六角形の反復と移動する反射光',composition:'レンズの密集した面に明るい帯と暗い斑点を置く'},
  910: {style:'蝶の翅の細密模様',principle:'鱗片の縁の反復と光の斜め移動',composition:'波打つ鱗片を瓦のように重ねて全面を覆う'},
  921: {style:'ガラス質の透かし細工',principle:'手前と奥の格子を透かして曲面を示す',composition:'くびれた筒の周囲に縦糸と斜めの骨を巡らせる'},
  1109: {style:'色とりどりの気泡模様',principle:'格子ごとに乱数で泡の半径を変える',composition:'等間隔の中心に大小の円を置き、隙間に強弱をつける'},

  // Controlled Collapse
  1708: {style:'粒子に砕ける陶器',principle:'位置に応じて輪郭を段階的に分解する',composition:'器の曲線を片側に残し、反対側へ粒の雲を広げる'},
  706: {style:'正二十面体の分解図',principle:'各面を法線方向へ平行移動する',composition:'中心を囲う二十枚の三角形の間に隙間を開ける'},
  1711: {style:'糸にほどける鉱石',principle:'多角形の辺を順に波状の曲線へ変える',composition:'角の残る線と大きくたわむ線を何層にも重ねる'},
  1712: {style:'粒になって漂う木目',principle:'年輪の外側から順に点を解放する',composition:'中心に同心円を残し、外周から上へ粒を散らす'},
  1050: {style:'光点のキネティックアート',principle:'回転運動に位相差を加えて同期を崩す',composition:'各マスの中で点を回し、整った列を徐々にずらす'},
  1597: {style:'破線のシルエット',principle:'輪郭の欠落と視覚による補完',composition:'一つの閉じた形に沿って短い曲線を間隔を空けて置く'},

  // Atmospheric Light
  757: {style:'月夜の影絵',principle:'雲による月光の遮蔽と明暗対比',composition:'丸窓で山を切り取り、松の枝の奥に月を置く'},
  745: {style:'雪夜の街灯風景',principle:'光源との距離で雪の明るさを変える',composition:'奥へ続く街灯の下で雪の粒を浮かび上がらせる'},
  769: {style:'海霧の中の灯台風景',principle:'光束の向きに応じて灯室の輝度を変える',composition:'岬の灯台を支点に、海上へ扇状の光を振る'},
  476: {style:'水底に揺れる網目の光',principle:'屈折で格子の面積が縮むほど明るくする',composition:'暗い水底に曲がった光の筋を交差させる'},
  550: {style:'玉ぼけの夜景写真',principle:'焦点の合う前景とぼける背景の対比',composition:'大きな光の円の手前に細い雨粒の筋を重ねる'},
  290: {style:'舞台照明風の港の風景',principle:'局所的な明暗差による視線誘導',composition:'暗くした港に円形の光を置き、船や灯台を切り取る'},

  // Mechanical Poetry
  457: {style:'遊星歯車の機構図',principle:'自転と公転を合成した点の軌跡',composition:'外輪の内側に三つの歯車を収め、色点の道を重ねる'},
  464: {style:'間欠運動の機械図解',principle:'ピンと溝で連続回転を間欠回転に変える',composition:'左の駆動軸と右の溝車を並べ、接点を見せる'},
  640: {style:'振り子の波の彫刻',principle:'わずかな周期差が生む位相のずれ',composition:'斜め上から振り子の列を見下ろし、先端で波を描く'},
  793: {style:'振り子式描画機の細線画',principle:'縦横に二つずつの振動を合成する',composition:'中心で交差する曲線を左右に広げ、線の束をつくる'},
  850: {style:'オルゴールの内部図',principle:'突起が歯に触れる時刻を発光で示す',composition:'円筒の突起と櫛の歯を上下に対応させる'},
  1758: {style:'振り子の環状配置',principle:'隣同士の位相が近いほど結合を強める',composition:'円周上の振り子の列に拍子がそろう区間をつくる'}
};

for(const d of directions){
  for(const {n,style,principle,composition} of d.studies){
    if(style)studyNotes[n]={style,principle,composition};
  }
}
