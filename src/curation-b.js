// Light, order and perception. Each pair of studies illustrates one method.
export const collectionB = [
  {
    id: 'luminous-edges',
    name: 'Luminous Edges',
    category: '光',
    title: '光る縁だけで形を描く',
    blurb: '光を輪や点列に絞り、暗い面の広がりを際立たせる。',
    intent: '明るい部分の幅と途切れ方を決め、縁から内側の見えない形まで想像させる。',
    review: '光が一周つながらなくても、どこまで輪郭をたどれるか。',
    keywords: ['発光する輪郭', 'ネオン', '逆光', '光輪', '残光', 'リムライト'],
    samples: [638, 578],
    sections: [
      {title: '逆光で縁を浮かべる', numbers: [482, 527]},
      {title: '離れた光を一本につなぐ', numbers: [638, 923]},
      {title: '光の輪を交差させる', numbers: [578, 899]}
    ],
    related: [
      {id: 'interference-fringes', reason: '二つの光が重なる場所で、縁が縞に分かれる様子を追う'},
      {id: 'atmospheric-light', reason: '縁から外へ漏れた光で、その場の空気を描く'}
    ],
    studies: [
      {n: 482, note: '中心のずれを減らす。片側の弧がつながって暗い円を囲む瞬間を見る。', style: '日食の光冠', principle: '遮蔽による縁の露出', composition: '暗い円盤の外周に細い光を残す'},
      {n: 527, note: '穂の本数を減らし、風に傾くたび光る側が移るのを追う。', style: '逆光の草原', principle: '傾きに応じた反射面の移動', composition: '細い茎の先で光る穂を束ねる'},
      {n: 638, note: '残光を長くして、桁が替わっても光り続ける線を探す。', style: '発光式の時計', principle: '数字の部分点灯と残光の重畳', composition: '六つの桁を横一列に揃える'},
      {n: 923, note: '袋の数を減らし、隣の袋へ縮みが渡るときに浮かぶ体の曲線を見る。', style: '深海の光る鎖', principle: '連続する発光部の位相差', composition: '一本の軸に小さな袋と触手を連ねる'},
      {n: 578, note: '照射面を広げ、輪と輪が交わる所だけ色が変わるのを追う。', style: '舞台のスポットライト', principle: '複数の照射面の重なり', composition: '高さのある光源と床の楕円を対にする'},
      {n: 899, note: '管を細くして、交点で手前から奥へ続く光の道をたどる。', style: '光の立体結び', principle: '結び目に沿った光点の移動', composition: '小さな環で三葉結びの管をつくる'}
    ]
  },
  {
    id: 'interference-fringes',
    name: 'Interference Fringes',
    category: '光',
    title: '波の重なりを縞で見せる',
    blurb: '波源の間隔や膜の厚みが生む、明暗と色の帯を読む。',
    intent: '二つの波が強め合い、弱め合う位置を明暗や色に置き換え、目に見えない差を描く。',
    review: '暗い筋を一本選ぶと、隣の明るい筋との間隔はどこで変わるか。',
    keywords: ['干渉縞', '光の干渉', '薄膜', '回折', '虹色', '波長', 'モアレ'],
    samples: [806, 809],
    sections: [
      {title: '波の重なりを地図にする', numbers: [686, 410]},
      {title: '細い隙間や溝で光を分ける', numbers: [806, 815]},
      {title: '膜の厚みを色で読む', numbers: [809, 1334]}
    ],
    related: [
      {id: 'emerging-lights', reason: '暗い帯に注目し、光のない領域が何を隠すか試す'},
      {id: 'optical-tension', reason: '細かな縞が生む揺れを視覚の側から確かめる'}
    ],
    studies: [
      {n: 686, note: '波源を二つにして、明るい波紋の間に残る暗い筋を追う。', style: '光る水紋', principle: '複数の波の高さの加算', composition: '波源を囲む同心円を交差させる'},
      {n: 410, note: '時刻マップを開く。波長を変え、同じ時刻の島がどこでつながるかを見る。', style: '時刻で塗り分けた街', principle: '二波の重なりから時刻を割り当てる', composition: '左右の波源の間に異なる時刻の帯を挟む'},
      {n: 806, note: 'すき間を広げながら、中央の明帯と両脇の細い縞の幅を見比べる。', style: 'スリットの明暗帯', principle: '単スリット回折の模式表現', composition: '最も明るい帯の両側に細い明帯を並べる'},
      {n: 815, note: '光源を増やし、二つの虹が交わる位置を円周に沿って追う。', style: '光ディスクの虹', principle: '細かな溝による分光の表現', composition: '円盤上に扇形の色の束を重ねる'},
      {n: 809, note: '縞の密度を下げ、一つの色の帯が折れ曲がる場所をたどる。', style: '流動する薄膜', principle: '厚みの変化を周期的な色に写す', composition: '緩やかな起伏を幾筋もの色帯で覆う'},
      {n: 1334, note: '膜厚変化を大きくする。隣り合う色のうち、暗部で先に弱まる色を探す。', style: '薄膜の干渉色', principle: '膜厚による色の周期と波長別の減衰', composition: '干渉色の帯に透過の濃淡を重ねる'}
    ]
  },
  {
    id: 'emerging-lights',
    name: 'Emerging Lights',
    category: '光',
    title: '暗闇から少しずつ現す',
    blurb: '一つの灯りから、魚の群れや街の広さを想像させる。',
    intent: '見せる範囲を光で小さく区切り、次の光が現れるまでに暗がりの中を想像する時間をつくる。',
    review: '二つ目の明かりが灯る前に、何がどこまで見えているか。',
    keywords: ['暗闇からの出現', '明暗法', '点滅', '夜景', '暗部', '蛍'],
    samples: [755, 296],
    sections: [
      {title: '小さな光で居場所を知らせる', numbers: [758, 920]},
      {title: '窓の点灯をずらす', numbers: [182, 755]},
      {title: '光の届く範囲を動かす', numbers: [296, 233]}
    ],
    related: [
      {id: 'paths-of-light', reason: '照らされた場所から光が通ってきた道を逆にたどる'},
      {id: 'urban-nocturne', reason: '窓明かりを手がかりに、夜の街の暮らしを読む'}
    ],
    studies: [
      {n: 758, note: '一匹の蛍に目を留め、水面の点が同時に消える場所を探す。', style: '蛍火の水辺', principle: '異なる明滅周期と水面反射', composition: '川を挟んで蛍と映り込みを上下に置く'},
      {n: 920, note: '魚を減らし、腹の光点だけで一匹の向きと長さを推測する。', style: '深海の発光列', principle: '発光器の点滅による部分的な露出', composition: '暗い水中を横切る点の列を並べる'},
      {n: 182, note: '夕方から夜中へゆっくり進め、外壁が沈んでも窓の列から読める階数を数える。', style: '夜の集合住宅', principle: '窓ごとに異なる点灯と消灯', composition: '暗い壁に窓の格子を残す'},
      {n: 755, note: '家の数を減らし、一軒が暗くなる前後で白い屋根の見え方を比べる。', style: '雪の集落の夕暮れ', principle: '空の減光と窓の明滅', composition: '明るい屋根の下に小さな灯りを置く'},
      {n: 296, note: '灯台の光を横に振り、照射面が通り過ぎても場所を覚えている物を探す。', style: '夜の港の探照灯', principle: '支点を固定した扇形の回転', composition: '灯室から海と岸へ光を広げる'},
      {n: 233, note: '復元度をゆっくり上げ、どの光を中心に建物の輪郭が戻るか調べる。', style: '光の島に分かれた夜景', principle: '明部を起点にした画像の復元', composition: '街灯の周囲に風景の断片を残す'}
    ]
  },
  {
    id: 'paths-of-light',
    name: 'Paths of Light',
    category: '光',
    title: '光の通り道を束ねる',
    blurb: '光が曲がる場所を追い、線の束から点や柱をつくる。',
    intent: '光を細い線に分け、曲がり方や反射の向きが揃うと、どこに明るさが集まるかを見せる。',
    review: '光線を半分に減らしても、同じ場所に焦点を見つけられるか。',
    keywords: ['集光', '反射', '屈折', '焦点', '光線', '光路', 'レンズ'],
    samples: [1721, 1727],
    sections: [
      {title: '媒質の違いで光線を曲げる', numbers: [1718, 1439]},
      {title: '曲面で一点に集める', numbers: [1721, 1724]},
      {title: '交点を長い帯に広げる', numbers: [1727, 689]}
    ],
    related: [
      {id: 'bounded-chaos', reason: '一本ずつは乱れた線から、大きな流れを拾う'},
      {id: 'invisible-forces', reason: '光の軌道と力を受けた粒の軌道を比べる'}
    ],
    studies: [
      {n: 1718, note: '光線の数を増やしてから屈折率の勾配を変え、線が交差する間隔を見る。', style: '波打つ光線図', principle: '位置に応じて変わる屈折率', composition: '光軸を挟んで波状の線を往復させる'},
      {n: 1439, note: '列数を減らし、熱源に近づく前と過ぎた後で一本の光の向きを比べる。', style: '熱で歪む光路', principle: '熱源の近くで起こる局所的な偏向', composition: '直線の列の一部だけを上へ曲げる'},
      {n: 1721, note: '焦点間隔を変える。壁のどこで反射しても同じ点を通る光線を二本探す。', style: '楕円鏡の作図', principle: '楕円の二焦点と反射の性質', composition: '二つの点を楕円の内側で光路の束が結ぶ'},
      {n: 1724, note: '鏡を深くして、平行に入った線が集まる位置がどちらに移るか見る。', style: '放物面鏡の断面', principle: '放物線の軸に平行な光の集束', composition: '曲面と焦点の間を扇状の線で満たす'},
      {n: 1727, note: '偏向角を小さくし、光軸上で最初と最後の光線が交わる位置を追う。', style: '円錐レンズの光柱', principle: '一定の偏向角による焦点の伸長', composition: '光軸に沿って複数の交点を連ねる'},
      {n: 689, note: '光のかけらを減らす。横向きの短い反射がどこまで縦の道に見えるか確かめる。', style: '日没の水面反射', principle: '波面の傾きによる反射の断続', composition: '夕陽から手前へ幅の広がる帯を置く'}
    ]
  },
  {
    id: 'bounded-chaos',
    name: 'Bounded Chaos',
    category: '秩序',
    title: '乱れの中に流れを残す',
    blurb: '細い線の行方は読めなくても、大きな渦は見える。',
    intent: '一つひとつの粒の進路を揺らしながら、群れ全体が向かう場所や戻ってくる領域を残す。',
    review: '粒を一つ追ったときと、目を細めて全体を見たときで、動きの予想は変わるか。',
    keywords: ['制御された混沌', '乱流', 'カオス', '渦', '群れ', '軌道'],
    samples: [1484, 20],
    sections: [
      {title: '流れ同士をぶつける', numbers: [713, 74]},
      {title: '隣を追う力で群れを動かす', numbers: [1484, 1478]},
      {title: '軌道が戻る場所をつくる', numbers: [20, 695]}
    ],
    related: [
      {id: 'dense-repetition', reason: '細かな線を増やし、流れが面に変わる境目を見る'},
      {id: 'organic-order', reason: '一粒の選び方が、次の粒の道筋を決める例へ'}
    ],
    studies: [
      {n: 713, note: '噴流を太くして、中央で揺れる境目と上下に分かれる流れを見比べる。', style: '向かい合う煙の束', principle: '対向する噴流の分岐', composition: '左右から押し寄せた流れを上下に逃がす'},
      {n: 74, note: '渦を横切る線を一本引き、先に細く伸びる場所と丸く残る場所を見つける。', style: '水中を漂う染料', principle: '流れを逆にたどる濃度の移流', composition: '染料の帯を渦に沿って引き伸ばす'},
      {n: 1484, note: '個体数を減らし、隣に近づく動きと横へ逸れる動きを一粒ずつ追う。', style: '渦を巻く群れの軌跡', principle: '隣への追従と横向きの力の合成', composition: '粒の軌跡を大きな輪に束ねる'},
      {n: 1478, note: '応答を強め、二つの群れが混ざった後で元の進路を見つけ直す。', style: '交錯する二つの群れ', principle: '逆向きの相互追跡', composition: '二種類の軌跡を同じ場所で交差させる'},
      {n: 20, note: 'ρを28から15へ下げ、二つの渦を渡っていた線がどこに留まるか見る。', style: 'ローレンツ軌道の投影図', principle: '非線形な三変数の時間発展', composition: '左右の渦を行き来する一本の線を重ねる'},
      {n: 695, note: '巻き数を変え、外側で追っていた筋が内側で見分けられなくなる位置を探す。', style: '渦の眼に集まる反射', principle: '半径に応じた巻き込みの密度差', composition: '中央へ光の筋を細かく巻き取る'}
    ]
  },
  {
    id: 'dense-repetition',
    name: 'Dense Repetition',
    category: '秩序',
    title: '繰り返して面を埋める',
    blurb: '粒や線を数えきれないほど重ね、新しい模様を浮かべる。',
    intent: '一つずつ識別できる小さな形を隙間なく並べ、大きなうねりや地模様としても読めるようにする。',
    review: '同じ画面を近くと遠くから見たとき、どの形から数えられなくなるか。',
    keywords: ['過剰な反復', '密度', '充填', '連続模様', '総柄', '反復'],
    samples: [566, 818],
    sections: [
      {title: '一粒ずつ置いて波を描く', numbers: [836, 782]},
      {title: '三角形を隙間なく組む', numbers: [566, 572]},
      {title: '細い筋を面いっぱいに渡す', numbers: [818, 956]}
    ],
    related: [
      {id: 'broken-rhythm', reason: '埋め尽くした模様から一つだけ取り去り、目が向く場所を見る'},
      {id: 'microcosmos', reason: '細い筋の並びを生き物の殻の中に探す'}
    ],
    studies: [
      {n: 836, note: '渦の腕を減らし、円い粒を一列ずつ数えられる密度を探す。', style: '点盛りの陶器', principle: '粒の大小と螺旋状の反復', composition: '丸い器の中心から何本もの粒の列を伸ばす'},
      {n: 782, note: '棚の列を増やす。一つの活字の上下が棚全体の波に変わる様子を見る。', style: '活版印刷の活字棚', principle: '隣接する活字の昇降の時差', composition: '格子を埋めた活字の側面に影を渡す'},
      {n: 566, note: '線を太くし、隣の三角形を横断する星と六角形を一つずつ見つける。', style: '麻の葉文様', principle: '三角形の分割と六方向への反復', composition: '交点から葉を放射状につなぐ'},
      {n: 572, note: '余白を増やして、三角形の間に逆向きの三角形が現れるのを見る。', style: '鱗文様', principle: '正三角形の交互配置', composition: '上下の向きが異なる列に光を斜めに走らせる'},
      {n: 818, note: '筋の本数を増やし、殻の中央の溝を境に明るい帯が分かれる様子を見る。', style: '羽状珪藻の細密図', principle: '平行な条線の高密度反復', composition: '舟形の両側に短い筋を敷き詰める'},
      {n: 956, note: '横の区画を増やし、隣の桟から続く斜めの線を端までたどる。', style: '光を透かす組子', principle: '格子と斜材の連結', composition: '木枠を細かな区画に分けて背後に光を通す'}
    ]
  },
  {
    id: 'broken-rhythm',
    name: 'Broken Rhythm',
    category: '秩序',
    title: '揃った列に乱れを入れる',
    blurb: '一か所の欠けやずれで、元の間隔まで意識させる。',
    intent: '先に等間隔の列や同じ拍を覚えさせ、欠落や位置のずれ、拍の遅れが目を引く場面をつくる。',
    review: '乱れをどこまで増やすと、乱れの基準だった規則まで見失うか。',
    keywords: ['規則の破綻', '欠落', 'ずれ', '乱調', '脱同期', 'グリッチ'],
    samples: [674, 845],
    sections: [
      {title: '列の一部を抜き取る', numbers: [1607, 239]},
      {title: '隣同士の位置をずらす', numbers: [674, 236]},
      {title: '同じ拍から外す', numbers: [845, 1070]}
    ],
    related: [
      {id: 'folded-symmetry', reason: '乱れた列を折り返し、離れた場所に対応する形をつくる'},
      {id: 'controlled-collapse', reason: '小さな欠けが全体の形まで変える過程を見る'}
    ],
    studies: [
      {n: 1607, note: '欠落率を上げ、切れた弧をつないで一周できる年輪が何本残るか数える。', style: '途切れた年輪', principle: '角度ごとに異なる同心円の欠落', composition: '残った短い弧を同じ中心の周りに置く'},
      {n: 239, note: '復元度を少しずつ上げ、横線の切れ目より街の輪郭が目立つ位置を探す。', style: '走査線の抜けた街', principle: '水平な画像断片の長さと太さの復元', composition: '短い横線で街の上下を分断する'},
      {n: 674, note: '一番目立つ色の層を選び、断層の向こうで何段分ずれたか確かめる。', style: '断層を含む地層図', principle: '一つの境界を挟む相対変位', composition: '平行な縞に斜めの切れ目を入れる'},
      {n: 236, note: '写真を戻していき、周りが揃うほど気になる断片を一つ探す。', style: '入れ替わった写真の断片', principle: '画像の局所的な置換と復元', composition: '格子の中で隣り合う景色を食い違わせる'},
      {n: 845, note: '一台を基準にして、隣の振り子の重りが離れ、再び揃うまでを追う。', style: 'メトロノームの列', principle: '周期差による位相のずれ', composition: '一列に並べた重りの先端で波を描く'},
      {n: 1070, note: '同期の強さを下げ、格子の位置は揃ったまま拍だけが外れる様子を見る。', style: '伸縮する点格子', principle: '共通位相と個別位相の補間', composition: '規則正しい格子の各点に別々の拍を置く'}
    ]
  },
  {
    id: 'folded-symmetry',
    name: 'Folded Symmetry',
    category: '秩序',
    title: '折り返して一つの紋にする',
    blurb: '線を映し、回し、端と端の出会いから新しい形をつくる。',
    intent: '一部の形を裏返したり、中心の周りで回したりして、継ぎ目をまたぐ大きな形をつくる。',
    review: '全体を再現するために必要な最小のひとかけらはどこか。',
    keywords: ['対称', '鏡映', '万華鏡', '回転対称', '反転', '紋章'],
    samples: [662, 503],
    sections: [
      {title: '一本の軸で映す', numbers: [665, 668]},
      {title: '鏡の継ぎ目で閉じる', numbers: [662, 671]},
      {title: '中心から枝を繰り返す', numbers: [503, 827]}
    ],
    related: [
      {id: 'negative-space', reason: '対称な羽根の間に残った穴を主役にする'},
      {id: 'mechanical-poetry', reason: '対になった形が繰り返し動くときの拍子を聴く'}
    ],
    studies: [
      {n: 665, note: '線を減らし、左の翼の一筋に対応する右の曲線を探す。', style: '墨のにじんだ翼', principle: '縦軸に対する鏡映', composition: '一本の軸から左右に細い曲線を開く'},
      {n: 668, note: '建物を減らし、上下の街の間にできる空の輪郭をたどる。', style: '鏡合わせの都市', principle: '上下反転した輪郭の連動', composition: '向かい合う二つの街の間に光を通す'},
      {n: 662, note: '動きの幅を広げ、一片の三角形が鏡の境目で多角形になる瞬間を見る。', style: '色ガラスの万華鏡', principle: '扇形の領域をまたぐ連続鏡映', composition: '中心の周りに色片の対を並べる'},
      {n: 671, note: '羽根の組数を変え、中央の穴の角と外側の継ぎ目を数え比べる。', style: '絞り羽根の幾何文様', principle: '対を成す三角形の開閉', composition: '中心に多角形の穴を残して羽根を重ねる'},
      {n: 503, note: '対称軸を増やし、一つの切り込みが結晶の何か所に現れるか追う。', style: '切り紙の雪片', principle: '枝の鏡映と回転による複製', composition: '細い切り込みのある枝を放射状に伸ばす'},
      {n: 827, note: '腕の数を変え、一枚の殻の先端と全体の星の中心を見比べる。', style: '星形の珪藻群体', principle: '共通の端を持つ殻の放射配列', composition: '一点で接する細い殻を等角度に開く'}
    ]
  },
  {
    id: 'negative-space',
    name: 'Negative Space',
    category: '知覚',
    title: '隙間を主役にする',
    blurb: '描いた側と空いた側を行き来し、同じ境界に二つの形を見る。',
    intent: '周囲の点や建物の並べ方を変え、塗り残した場所に花や川、街路の形を立ち上げる。',
    review: 'いま背景に見えている部分だけを指でなぞると、何の形になるか。',
    keywords: ['図と地の反転', 'ネガティブスペース', '余白', '主観的輪郭', '抜き形'],
    samples: [1601, 134],
    sections: [
      {title: '点のない場所に形を残す', numbers: [1598, 1448]},
      {title: '端だけで面を囲う', numbers: [1601, 65]},
      {title: '中と外の役割を替える', numbers: [134, 149]}
    ],
    related: [
      {id: 'delayed-recognition', reason: '欠けた輪郭から何が見えてくるか、見る距離を変えて確かめる'},
      {id: 'optical-tension', reason: '見ている側が切り替わる瞬間を別の錯視で探す'}
    ],
    studies: [
      {n: 1598, note: '点を減らし、何も描いていない花びらの先をどこまでたどれるか試す。', style: '白抜きの花', principle: '輪郭の外側だけへの点の配置', composition: '点の密集した面の中央に花形を残す'},
      {n: 1448, note: '川岸の点を一列ずつ見た後、点のない帯の曲がり方に目を移す。', style: '余白で描いた川', principle: '空白の幅と曲率によるまとまり', composition: '点の並びを蛇行する帯が横切る'},
      {n: 1601, note: '角だけを残し、実際に描かれた線と頭の中で足した辺を区別する。', style: '角で示す多角形', principle: '閉じた輪郭の知覚的な補完', composition: '辺の中央を空けて折れ曲がる所だけを残す'},
      {n: 65, note: '切り欠きのずれをゼロにし、中央に浮かんだ面がどこで消えるか試す。', style: '円の切り欠きによる錯視', principle: '主観的輪郭の形成', composition: '欠けた円を中央の空白へ向けて並べる'},
      {n: 134, note: '建物を一棟選び、白黒を反転してその脇の道から広場までを追う。', style: '建物と街路の白黒図', principle: '建物と空地の明暗反転', composition: '街区の間に道や中庭を抜き出す'},
      {n: 149, note: '反転を切り替え、景色のどの部分で文字の形を拾いやすいか見比べる。', style: '景色を映す文字窓', principle: '字形に沿う画像マスクの反転', composition: '文字の内外で風景と無地の面を入れ替える'}
    ]
  },
  {
    id: 'delayed-recognition',
    name: 'Delayed Recognition',
    category: '知覚',
    title: '少し遅れて正体がわかる',
    blurb: '点や切れ目を先に見せ、距離と時間を使って全体を明かす。',
    intent: '手がかりを小さな単位や短い時間に分ける。少し離れたり、動きを待ったりすると全体像が見えてくる。',
    review: '正体に気づいたあとも、最初と同じ断片の集まりに見えるか。',
    keywords: ['認識の遅延', '二値化', '解像度', 'ゲシュタルト', '断片', '補完'],
    samples: [1451, 1553],
    sections: [
      {title: '遠ざかって像を結ぶ', numbers: [1604, 95]},
      {title: '別々の印を一つに読む', numbers: [1451, 1454]},
      {title: '動かして初めて明かす', numbers: [68, 1553]}
    ],
    related: [
      {id: 'sensory-conflicts', reason: '全体像が読めた後で、隣り合う断片の食い違いに気づかせる'},
      {id: 'negative-space', reason: '手がかりを形の外側だけに置く'}
    ],
    studies: [
      {n: 1604, note: '標本数を減らし、画面に近づいたときと離れたときに何が見えるか比べる。', style: '粗い白黒のモザイク', principle: '占有面積の閾値による二値化', composition: '限られた画素の明暗で一つの形を示す'},
      {n: 95, note: '文字を大きくしてから少し離れ、字の列が風景に戻る距離を探す。', style: '文字でできた濃淡画', principle: '局所的な明度を文字の密度に置換', composition: '細かな文字の列を画面いっぱいに敷く'},
      {n: 1451, note: '短い線を一本だけ見た後、隣り合う線の端に沿って視線を動かす。', style: '切れ目に浮かぶ波', principle: '線端の整列による輪郭の補完', composition: '短い線の間に波状の境界を通す'},
      {n: 1454, note: '止めたときに平らに見える点を、再生して前後の層に分けてみる。', style: '透明な点描の球体', principle: '運動からの立体知覚', composition: '同じ円の中で逆向きに流れる点を重ねる'},
      {n: 68, note: 'マスクを外して縞の重なりを確かめ、元に戻して一つのポーズを拾う。', style: '縞越しのコマ送り', principle: '縦縞のマスクによる画像の選択', composition: '複数のポーズを細い帯に分けて交互に置く'},
      {n: 1553, note: '窓を小さくし、見えた線の続きが次にどこから現れるか予想する。', style: '丸窓を通した軌跡', principle: '移動する視野による部分観測', composition: '円形の窓の中にだけ通過中の線を残す'}
    ]
  },
  {
    id: 'sensory-conflicts',
    name: 'Sensory Conflicts',
    category: '知覚',
    title: '一つの景色で二つの法則をぶつける',
    blurb: '隣り合う窓の時刻や、境界を越えた雨の向きを食い違わせる。',
    intent: '片方ずつなら自然に見える出来事を隣に置く。境界の両側を見た時だけ違和感が生まれるようにする。',
    review: 'どちらか半分を隠すと、どの矛盾が消えて見えるか。',
    keywords: ['視覚的矛盾', 'シュルレアリスム', '異なる時刻', '重力', '逆転', '違和感'],
    samples: [1424, 1571],
    sections: [
      {title: '同じ街に別の空を開く', numbers: [1568, 206]},
      {title: '重力の向きを変える', numbers: [1424, 1421]},
      {title: '水平線で二つに分ける', numbers: [1571, 1433]}
    ],
    related: [
      {id: 'apparent-motion', reason: '動く側と見る側を入れ替えて、逆向きに感じる運動を試す'},
      {id: 'impossible-space', reason: '同じ画面で複数の上下が成り立つ構図を探す'}
    ],
    studies: [
      {n: 1568, note: '窓の数を減らし、隣の窓で同じ太陽がどれだけ先に進むか見比べる。', style: '異なる空を持つ街', principle: '区画ごとの時間倍率の差', composition: '一つの街並みを複数の窓で切り取る'},
      {n: 206, note: '円い窓を建物の上に動かし、同じ壁の色が縁で切り替わる様子を見る。', style: '時間の違う風景のコラージュ', principle: '領域ごとに異なる時刻を合成', composition: '同じ風景に別の時刻の円を重ねる'},
      {n: 1424, note: '一粒を目で追い、境界を越えた途端に軌道の曲がり方が変わる所を探す。', style: '上下を行き来する粒子', principle: '水平境界での浮力の反転', composition: '画面の上下に逆向きの力が働く領域を置く'},
      {n: 1421, note: '中心へ向かうはずの粒がどちらへ曲がるか、力を弱くして確かめる。', style: '横へ落ちる粒の渦', principle: '中心への力を直角に偏向', composition: '中心の周りに弧を描く軌道を集める'},
      {n: 1571, note: '時差を広げ、空の明るさと地上の灯りが最も食い違う組み合わせを探す。', style: '昼と夜が同居する街', principle: '空と地上を別の時刻で描画', composition: '地平線で上下の景色を継ぎ合わせる'},
      {n: 1433, note: '雨の列を減らし、落ちる一滴と中央から上へ進む一滴の関係を追う。', style: '鏡から降る雨', principle: '落下方向の鏡映', composition: '画面中央の境界から雨筋を上下に伸ばす'}
    ]
  },
  {
    id: 'apparent-motion',
    name: 'Apparent Motion',
    category: '知覚',
    title: '動いているのはどちらか',
    blurb: '窓枠、コマの間隔、周囲の流れで動きの読み方を変える。',
    intent: '目印や観測の間隔を変え、同じ位置を動きに、同じ動きを別の進路に見せる。',
    review: '画面の縁を基準にしても、最初に感じた向きへ動いているか。',
    keywords: ['運動錯視', '誘導運動', '相対運動', 'コマ送り', 'オプティカルフロー', 'サンプリング'],
    samples: [1538, 1460],
    sections: [
      {title: '見る側の基準を動かす', numbers: [530, 1556]},
      {title: '動きを切り取る間隔を変える', numbers: [1538, 971]},
      {title: '点の進路から動きを推測する', numbers: [1460, 62]}
    ],
    related: [
      {id: 'luminous-edges', reason: '動く点の光をつなぎ、輪郭として読める長さを試す'},
      {id: 'mechanical-poetry', reason: '規則正しく見える拍子を機構のつながりから追う'}
    ],
    studies: [
      {n: 530, note: '補助線を濃くし、逆へ動いて見えた光点と交点の位置を照らし合わせる。', style: '光点と動く額縁', principle: '周囲の枠が生む誘導運動', composition: '静止点を左右に動く窓の中に置く'},
      {n: 1556, note: '観測尺度を動かし、ある列が止まって見えたとき隣の列の向きを確かめる。', style: '動く観測者から見た点列', principle: '観測者の速度を引いた相対速度', composition: '異なる速さの粒を列ごとに並べる'},
      {n: 1538, note: '標本間隔を広げ、隣の振り子と動きが揃って見える瞬間を探す。', style: '飛び飛びに動く振り子', principle: '異なる周期での離散的な観測', composition: '振り子の軌道を並べて位相を比較する'},
      {n: 971, note: '読み取り中の回転角をゼロに戻し、曲がっていた羽根の形を見直す。', style: '曲がる回転翼の映像', principle: '走査する位置による露光時刻の差', composition: '一つの回転翼を上下で時刻をずらして描く'},
      {n: 1460, note: '中央で二つの円が出会う瞬間を見て、通り抜けたか跳ね返ったか判断する。', style: '交差する二つの円', principle: '接触の手がかりによる運動解釈の切り替え', composition: '左右から進む円を中央で重ねる'},
      {n: 62, note: '放射の中心をずらし、速度を負にして自分が進んでいるように感じる向きを比べる。', style: '視野に広がる点の流れ', principle: '奥行きに応じた見かけの速度差', composition: '放射の中心から外へ速まる点群を置く'}
    ]
  }
];

// Museum and artist records for four existing and twelve additional directions.
export const referencesB = {
  'impossible-space': {
    artist: 'M.C.エッシャー',
    work: 'Relativity',
    year: '1953年',
    source: 'National Gallery of Art',
    url: 'https://www.nga.gov/artworks/54256-relativity',
    context: 'エッシャーはこの石版画で、異なる上下に従う人々を三角形につながる階段に配した。一人の足元を基準にして、次の踊り場でどの壁が床に変わるかを追う。'
  },
  'urban-nocturne': {
    artist: 'エドワード・ホッパー',
    work: 'Nighthawks',
    year: '1942年',
    source: 'Art Institute of Chicago',
    url: 'https://archive.artic.edu/hopper/artwork/111628',
    context: '蛍光灯が普及し始めた頃、ホッパーは深夜の食堂から街角へ漏れる光を描いた。ガラスの向こうに四人の姿が見えても、こちらから中に入る道は見つからない。'
  },
  'optical-tension': {
    artist: 'ブリジット・ライリー',
    work: 'Current',
    year: '1964年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/79998',
    context: 'ライリーは初期の白黒作品で、手描きの線から振動や奥行きの感覚を引き出した。一筋ずつ目で追うときと画面全体を眺めるときで、揺れる場所がどう変わるかを比べる。'
  },
  'material-memory': {
    artist: 'エヴァ・ヘス',
    work: 'Contingent',
    year: '1969年',
    source: 'National Gallery of Australia',
    url: 'https://searchthecollection.nga.gov.au/object/49353',
    context: 'ヘスは1960年代末、ラテックスを染み込ませた布とガラス繊維を組み合わせ、天井から垂れる作品をつくった。隣り合う布の下端をたどると、同じ形を繰り返した中にも重さや張りの違いが見えてくる。'
  },
  'luminous-edges': {
    artist: 'ダン・フレイヴィン',
    work: 'pink out of a corner (to Jasper Johns)',
    year: '1963年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/80892',
    context: 'フレイヴィンが市販の蛍光灯を作品に使い始めた年、彼は部屋の隅にピンクの管を立てた。管そのものの細い縦線と、壁の境目をぼかす広い光の両方を見る。'
  },
  'interference-fringes': {
    artist: 'ヘスス・ラファエル・ソト',
    work: 'Untitled',
    year: '1959–60年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/88932',
    context: 'ソトは1959年から、平行線を描いた面の前に金属線などを置いて見え方が揺らぐ作品をつくった。視点の移動で縞がずれる効果を、波が重なって強弱が生まれる作例と見比べる。'
  },
  'emerging-lights': {
    artist: 'ジョルジュ・ド・ラ・トゥール',
    work: 'The Penitent Magdalen',
    year: '1640年頃',
    source: 'The Metropolitan Museum of Art',
    url: 'https://www.metmuseum.org/art/collection/search/436839',
    context: 'ラ・トゥールはカラヴァッジョ派の明暗表現を受け継ぎ、ろうそくの明かりで静かな瞑想の場を描いた。炎から顔、手、膝へと目を移し、輪郭が闇に溶ける場所を探す。'
  },
  'paths-of-light': {
    artist: 'オラファー・エリアソン',
    work: 'Beauty',
    year: '1993年',
    source: 'Studio Olafur Eliasson',
    url: 'https://olafureliasson.net/artwork/beauty-1993/',
    context: 'エリアソンはこのインスタレーションで、霧のような水滴に光を当て、見る位置で変わる虹をつくった。光源、水滴、目の三点を結び、どこに立てば光が届くかを光線図と照らし合わせる。'
  },
  'bounded-chaos': {
    artist: 'ジャクソン・ポロック',
    work: 'One: Number 31, 1950',
    year: '1950年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/78386',
    context: 'ポロックは床に広げた大きな画布に絵の具を滴らせ、身振りの速さや力を線に残した。近くで一本の線の折り返しを追い、離れて画面全体の流れと比べる。'
  },
  'dense-repetition': {
    artist: '草間彌生',
    work: 'No. F.',
    year: '1959年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/80176',
    context: '草間はニューヨークに渡った翌年、細かな網目の反復で無限の広がりを探る《無限の網》の一作を描いた。目を離すにつれて小さな弧の連なりが大きな濃淡へ変わる場所を探す。'
  },
  'broken-rhythm': {
    artist: 'ヴェラ・モルナール',
    work: 'Interruptions',
    year: '1968–69年',
    source: 'Digital Art Museum',
    url: 'https://dam.org/museum/artists_ui/artists/molnar-vera/interruptions/',
    context: 'モルナールは初期のコンピュータによる連作で、格子に並べた線の向きを変え、一部の線を消した。一本の線の傾きよりも、消した場所に現れる空白の形に注目する。'
  },
  'folded-symmetry': {
    artist: '作者不詳（スペイン、グラナダ周辺と推定）',
    work: 'Panel from a Ceiling',
    year: '14〜15世紀',
    source: 'The Metropolitan Museum of Art',
    url: 'https://www.metmuseum.org/art/collection/search/452832',
    context: 'イスラム美術のこの木製天井板には、星と多角形を組み合わせた幾何文様が広がる。一つの星の先端から隣の星までをなぞり、どこを折り返せば同じ線が重なるかを探す。'
  },
  'negative-space': {
    artist: 'M.C.エッシャー',
    work: 'Sky and Water I',
    year: '1938年',
    source: 'National Gallery of Art',
    url: 'https://www.nga.gov/artworks/54215-sky-and-water-i',
    context: 'エッシャーはこの木版画で、鳥と魚が輪郭を共有する部分を空と水の境目にした。中央の黒い鳥を見たあとで、鳥の間に挟まれた白い魚に視線を移す。'
  },
  'delayed-recognition': {
    artist: 'チャック・クロース',
    work: 'Self-Portrait',
    year: '1991年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/84179',
    context: 'クロースは写真を精密に写す初期の作風から、格子の一つずつに有機的な色の形を描く方法へ移った。近くでは抽象的な小片が、数歩下がると一人の顔に結びつく。'
  },
  'sensory-conflicts': {
    artist: 'ルネ・マグリット',
    work: 'The Empire of Light, II',
    year: '1950年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/78456',
    context: 'シュルレアリスムの画家マグリットは、昼の空と夜の街路を同じ風景に収めた。空と地上を片方ずつ隠してから両方を見ると、自然な二つの眺めがぶつかる場所がわかる。'
  },
  'apparent-motion': {
    artist: 'マルセル・デュシャン',
    work: 'Rotoreliefs (Optical Disks)',
    year: '1935年制作、1953年刊',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/217890',
    context: 'デュシャンは1935年に回転させて見る円盤を考案し、平面の模様から奥行きの感覚を引き出した。紙の円盤が回る方向と、図柄が手前へ膨らんで見える方向を分けて考える。'
  }
};
