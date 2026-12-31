// Spatial, temporal and material directions. Study numbers are one-based.
export const collectionA = [
  {
    id: 'infinite-passage',
    name: 'Infinite Passage',
    title: '奥へ進んでも尽きない空間',
    category: '空間',
    blurb: '枠や窓の内側に、もう一つ小さな入口を置く。',
    intent: 'ひとつの入口をくぐった先に同じ形を繰り返し、手前の枠が画面を去っても奥へ視線を誘う。',
    review: '最後の枠が見えているのに、その奥にもう一つあるように感じるのはどんなときか。',
    keywords: ['無限に続く空間', '回廊', '入れ子', '消失点', '反射', '鏡', '自己相似', 'トンネル', 'ドロステ'],
    samples: [664, 1690],
    sections: [
      {title: '明かりの列を手前に送る', numbers: [586, 652]},
      {title: '鏡で空間を折り返す', numbers: [664, 223]},
      {title: '窓の中に次の窓を開く', numbers: [1690, 1153]}
    ],
    related: [
      {id: 'compressed-city', reason: '奥へ連ねた窓を、街の表面にぎっしりと並べ直す'},
      {id: 'impossible-space', reason: '回廊の途中で遠近の規則を変え、進む方向を見失わせる'}
    ],
    studies: [
      {n: 586, note: 'ねじれを小さくして一番遠い角を選ぶ。光が手前に届くまで、同じ角をたどれるか試す。', style: '発光する長方形の回廊', principle: '縮小と回転を伴う枠の反復', composition: '四隅から中央へ曲線を引くように枠を重ねる'},
      {n: 652, note: '照明の区間数を増やす。奥で一本の筋に見えた光が、どのあたりで一灯ずつ離れるかを見る。', style: '車窓からの坑道', principle: '消失点に向かう間隔の圧縮', composition: '天井灯と線路を正面の一点へ集める'},
      {n: 664, note: '反射を一段ずつ増やすと、額の傾きが交互に反転する。どこまで左右を判別できるか。', style: '鏡の中の額縁', principle: '反射ごとの縮小と傾きの反転', composition: '大きな縁の内側に小さな縁を残す'},
      {n: 223, note: '垂直軸をずらす。四隅を眺めたあと、中心で接する街並みの輪郭を追い直す。', style: '四面鏡の港', principle: '直交する二軸での鏡映', composition: '縦横の折り目の交点に四景を集める'},
      {n: 1690, note: '偏りを大きくすると奥へ続く道が中心から外れる。窓枠が次の建物になる位置を探す。', style: '建物を宿す窓', principle: '窓と外壁の再帰的な入れ替わり', composition: '小さな窓の中に次の外壁を収める'},
      {n: 1153, note: '縮小間隔を変える。同じ図柄のどの部分を目印にすると、次の一周を見失わずにすむか。', style: '中心に巻き込む反復模様', principle: '対数極座標での反復と左右端の接続', composition: '図柄を内側へ細くなる環に沿わせる'}
    ]
  },
  {
    id: 'compressed-city',
    name: 'Compressed City',
    title: '街を隙間なく詰め込む',
    category: '空間',
    blurb: '屋上や路地まで使い切り、一望できる街の密度を上げる。',
    intent: '一軒ごとの違いを残しながら建物を近づけ、街全体が一枚の織物のように見える距離をつくる。',
    review: '空き地を少しだけ広げたとき、家の集まりと街の模様のどちらが先に目に入るか。',
    keywords: ['圧縮された都市', '過密', '密集', '増築', '箱庭', '俯瞰', '住宅', '街区', '路地', '等角投影'],
    samples: [928, 37],
    sections: [
      {title: '屋根と隙間を部屋で埋める', numbers: [1645, 1654]},
      {title: '空き地から密度を測る', numbers: [928, 934]},
      {title: '遠くの家も同じ大きさで並べる', numbers: [37, 184]}
    ],
    related: [
      {id: 'floating-structures', reason: '地面を埋めた建物を持ち上げ、通路だけでつなぐ'},
      {id: 'urban-nocturne', reason: '窓ごとに異なる灯りを置き、密集した街に暮らしを見つける'}
    ],
    studies: [
      {n: 1645, note: '増築高を上げて、同じ建物の外周を目でなぞる。街の内側にも小さな屋上が何層も見えてくる。', style: '屋上に育つ街区', principle: '既存の屋根への立体の追加', composition: '外周と内側で高さの異なる箱を積む'},
      {n: 1654, note: '分割の深さを一段ずつ増やし、隙間が通りに見える段階と家の境に見える段階を比べる。', style: '細分化した住戸群', principle: '街区の再帰分割', composition: '大きな区画に幅の違う住戸を詰める'},
      {n: 928, note: '広場の半径を絞る。囲む建物に隠されても、中心の空間を推測できるか。', style: 'すり鉢状の街', principle: '中心からの距離に応じた建物の高低差', composition: '低い広場を高い外周で取り囲む'},
      {n: 934, note: '二本の通りを徐々に広げ、屋根の並びから交差点へ視線が移る幅を探す。', style: '斜めの大通りが走る街', principle: '街区の格子と斜行軸の交差', composition: '二本の広い道で密な格子を切り分ける'},
      {n: 37, note: '街をゆっくりなぞる。目の前の家がせり上がったとき、後ろの街並みがどう隠れるかを見る。', style: '光の灯る箱庭', principle: '格子上の値を高さへ変換', composition: '等間隔の区画から高さの違う直方体を立てる'},
      {n: 184, note: '光の向きを反転させる。同じ間隔の家並みのどこに、奥へ抜ける細い通りが見えてくるか。', style: '平行な稜線の街並み', principle: '平行投影と壁面の明暗差', composition: '傾きのそろった左右の壁を連ねる'}
    ]
  },
  {
    id: 'floating-structures',
    name: 'Floating Structures',
    title: '宙に浮く構造をつくる',
    category: '空間',
    blurb: '細い糸や渡り廊下だけで重い塊を支える。',
    intent: '支点をわずかに残し、上下する塊とその下の空白を一緒に見せて、宙に保たれた重さを伝える。',
    review: '支えを目で隠したとき、浮いている感じは強まるか、それとも平らな模様に戻るか。',
    keywords: ['浮遊する構造', '空中都市', '宙吊り', '浮力', '軽さ', 'モビール', '空中回廊', '重心'],
    samples: [853, 883],
    sections: [
      {title: '足元に空を残す', numbers: [1660, 1657]},
      {title: '一点から吊り下げる', numbers: [853, 886]},
      {title: '接地面を消す', numbers: [883, 250]}
    ],
    related: [
      {id: 'open-section', reason: '高低差のある通路を断面から眺め、移動できる場所を探す'},
      {id: 'invisible-forces', reason: '傾いた糸の先に、ものを浮かせる風の向きを読む'}
    ],
    studies: [
      {n: 1660, note: '浮遊幅を大きくする。一方の駅が上がると、隣へ伸びる通路の傾きがどう変わるかを見る。', style: '空中に浮く駅群', principle: '上下動の差を通路の傾きに変換', composition: '離れた島を一本ずつ細い橋で結ぶ'},
      {n: 1657, note: '軸の間隔を広げ、何もない空を横切る通路の長さを見直す。', style: '多層の空中回廊', principle: '水平移動と垂直移動の分離', composition: '離れた高さの通路を細い昇降路でつなぐ'},
      {n: 853, note: '椅子の数を減らし、手前に来た一脚から吊り元まで目を戻す。', style: '傘から広がる空中ブランコ', principle: '回転に伴う広がりと遠近の変化', composition: '高い円の縁から下へ椅子を配る'},
      {n: 886, note: '列の先頭から最後尾まで、向きを変えるきっかけが渡っていく様子を追う。', style: '風を受ける連凧', principle: '連なる面の向きの時間差', composition: '角凧の列を一本の糸で空に通す'},
      {n: 883, note: '輪郭が最も膨らむ瞬間と高さが変わる瞬間を比べ、どちらが紙の軽さを強調するか考える。', style: '色紙でできた風船', principle: '膨張と上下動の組み合わせ', composition: '回転する縦の色面を一つの球に集める'},
      {n: 250, note: 'コマの傾きを小さくする。隣のコマとどれだけずれると、場面が浮いて見えるか試す。', style: '飛び石のような場面の列', principle: '基準線からの交互のずれ', composition: '五つの場面を上下に振り分けて重ねる'}
    ]
  },
  {
    id: 'open-section',
    name: 'Open Section',
    title: '切り口から中をのぞく',
    category: '空間',
    blurb: '地下の通路や階段を切り開き、隠れたつながりを見せる。',
    intent: '外側の壁を取り払い、断面に現れる空洞や輪郭を手掛かりに、見えない部分まで想像させる。',
    review: '一枚の切り口を選んだとき、その上と下で形がどう続くか言い当てられるか。',
    keywords: ['断面', '切断', '地下', '空洞', '透視図', '立体', '輪切り', '採掘'],
    samples: [1501, 1510],
    sections: [
      {title: '地下に広がる空洞を見せる', numbers: [1669, 1675]},
      {title: '断面の列から立体を読む', numbers: [1501, 1507]},
      {title: '高さを変えながら道をたどる', numbers: [1510, 1672]}
    ],
    related: [
      {id: 'frozen-motion', reason: '立体を切り取る平面を、運動を切り取る一瞬に置き換える'},
      {id: 'compressed-city', reason: '断面で追った通路のつながりを、上から眺める街路で探す'}
    ],
    studies: [
      {n: 1669, note: '階数を減らす。一本の水平通路がどの居住区に届くか、つなぎ目までたどる。', style: '地下住居の断面図', principle: '機能の異なる階層の交互配置', composition: '通路と居住区を上下に積み重ねる'},
      {n: 1675, note: '水位を上げ下げして、列柱の足元が隠れると空洞の広さがどう見えるか比べる。', style: '地下に並ぶ水没した柱', principle: '水平な水面による部分的な遮蔽', composition: '列柱の足元を一続きの水面で区切る'},
      {n: 1501, note: '切り口の数を減らし、どの高さの円があれば全体が球だとわかるか試す。', style: '円を積んだ球体', principle: '緯度に応じた断面半径の変化', composition: '中央で最も大きくなる円を上下に並べる'},
      {n: 1507, note: '楕円の細長さを比べ、管を横切る面の傾きを逆に推測する。', style: '斜めに切った管の標本', principle: '斜切面に生じる楕円の伸長', composition: '輪の長軸をそろえて管の方向を示す'},
      {n: 1510, note: '一枚の扇形を選び、一周して同じ向きになるまでに何段必要か数える。', style: '螺旋階段の切り口', principle: '高さに応じた断面の回転', composition: '中心軸を囲む扇形を一段ずつずらす'},
      {n: 1672, note: '周回数を絞り、離れて見える二つの段が一本の道でつながる箇所を探す。', style: '段丘のある採掘場', principle: '周回に伴う高度の低下', composition: '鉢の内壁を取り巻く運搬路を底へ導く'}
    ]
  },
  {
    id: 'frozen-motion',
    name: 'Frozen Motion',
    title: '静止した一瞬に運動を残す',
    category: '時間',
    blurb: '輪や船を一瞬だけ止め、次に進む方向を想像させる。',
    intent: '動き続ける周囲や一定間隔の記録を添えて、止まった形の中に速さと向きを読み取れるようにする。',
    review: '前後の位置や時刻を隠しても、次に何がどちらへ動くか予想できるか。',
    keywords: ['静止した運動', '瞬間', 'ストップモーション', '標本化', '高速写真', '連続写真', 'フリーズ'],
    samples: [1537, 508],
    sections: [
      {title: '場面の一部だけを止める', numbers: [1381, 280]},
      {title: '観測の間隔を変える', numbers: [1537, 70]},
      {title: '運動を一枚に記録する', numbers: [508, 46]}
    ],
    related: [
      {id: 'suspended-collapse', reason: '運動を止める時点を、ひとつの塊が割れる直後に移す'},
      {id: 'temporal-echoes', reason: '動きを止めずに光を重ね、一瞬では消える道筋を残す'}
    ],
    studies: [
      {n: 1381, note: '円の境界で一本の線を追う。内側が静止していることを、外側のどの変化から読み取れるか。', style: '一部だけ凍る線の流れ', principle: '円の内外で異なる時刻を参照', composition: '動く線の上に静止した円形の領域を置く'},
      {n: 280, note: '船が灯台の前にいる時間を延ばす。止まる直前の速さをグラフの傾きと見比べる。', style: '船を一時停止した港', principle: '全体の再生時間を保ったまま停止区間を挿入', composition: '船の移動と再生のグラフを対応させる'},
      {n: 1537, note: '標本間隔を変え、回っている左の車輪に対して右の車輪がほぼ静止する条件を探す。', style: '二つの車輪の比較', principle: '周期運動の離散的な観測', composition: '連続して回る輪と間をあけて見る輪を並べる'},
      {n: 70, note: '元の波を9周期、標本を12分割にする。どの点が3周期の波にも重なるか調べる。', style: '二本の正弦波と観測点', principle: '標本化による周波数の折り返し', composition: '同じ点の列に細い波と太い波を通す'},
      {n: 508, note: '記録時間を延ばし、輪のどの部分が画面中央を通ったときに縞が生じるか確かめる。', style: '着順写真のような光の帯', principle: '一列の標本を時間順に連結', composition: '現在を右端に置き、過去を左へ伸ばす'},
      {n: 46, note: '記録間隔を広げ、点が密な場所とまばらな場所で速さの違いを読む。', style: '多重露光のような点の列', principle: '等時間ごとの位置を明るさで順序付け', composition: '一連の点の先に白い輪で現在地を示す'}
    ]
  },
  {
    id: 'suspended-collapse',
    name: 'Suspended Collapse',
    title: '崩れゆく形を断片から読む',
    category: '時間',
    blurb: '離れ始めた破片のすき間から、まだ残るつながりを探す。',
    intent: 'ひびが入ってから形を失うまでの途中を見せ、離れた断片がかつて何を形づくっていたか想像させる。',
    review: 'どのすき間が広がると、見る人は一つの塊をいくつかの破片として数え始めるか。',
    keywords: ['崩壊の途中', '断片', 'ひび', '破片', '分散', '分裂', '散開'],
    samples: [1483, 64],
    sections: [
      {title: '割れ目の幅を見る', numbers: [748, 1474]},
      {title: '離れていく結び目を追う', numbers: [1483, 1756]},
      {title: '断片から元の形を組み直す', numbers: [64, 1408]}
    ],
    related: [
      {id: 'parallel-times', reason: '破片の一つずつに異なる時刻の風景を割り当てる'},
      {id: 'controlled-collapse', reason: '断片のあいだから輪郭そのものが消える直前を探す'}
    ],
    studies: [
      {n: 748, note: '流れの違う二列を選ぶ。暗い水路が一本につながる瞬間に、氷の塊がどう分かれて見えるか。', style: '上空から見た流氷', principle: '異なる速さの平行移動', composition: '氷の板の間に細く曲がる水路を残す'},
      {n: 1474, note: '初期密度を下げて種の数を減らす。上から下へ読んだとき、どの世代に最初の裂け目が現れるか。', style: '裂け目の走る格子模様', principle: '近傍三点で更新する規則126', composition: '世代ごとの横一列を下へ積む'},
      {n: 1483, note: '個体数を減らし、二粒の間隔が広がる前の位置を線から読み戻す。', style: '軌跡を残して離れる粒', principle: '近くの粒同士に働く斥力', composition: '点の間の余白へ細い移動線を残す'},
      {n: 1756, note: '補修の強さを変える。細くなる橋と太くなる橋が、どの場所で分かれたのか追う。', style: '橋の残る経路図', principle: '通行と補修に応じた接続の強弱', composition: '離れた地点の間に太さの違う橋を架ける'},
      {n: 64, note: '画面中央の目印に視点を合わせ、少しずつずらす。ひとつの円に見えた線はどこから離れるか。', style: '宙に散らばる弧', principle: '視点に依存した輪郭の整列', composition: '距離の異なる線分を正面で円に合わせる'},
      {n: 1408, note: '左と中央で塊の縁を比べる。右の図で明るくなる場所は、どちらの輪郭に沿っているか。', style: 'にじみと凝集の比較図', principle: '拡散と凝集の順序による境界の差', composition: '処理順の違う二面とその差を横に並べる'}
    ]
  },
  {
    id: 'parallel-times',
    name: 'Parallel Times',
    title: '一つの景色に複数の時刻を置く',
    category: '時間',
    blurb: '空や街を区切り、朝の光と夜の灯りを同居させる。',
    intent: '同じ場所を見たまま視線を少し動かすだけで、別の時刻に移れる画面をつくる。',
    review: '画面を区切る線を消しても、どこで時刻が変わったかわかるか。',
    keywords: ['複数の時間の共存', '同時性', '時間差', '時刻', '時間帯', '市松', 'コラージュ', '昼夜'],
    samples: [1582, 205],
    sections: [
      {title: '隣り合う窓に別の今を置く', numbers: [1567, 1570]},
      {title: '時刻を地図にする', numbers: [1582, 1576]},
      {title: '一日の景色を縫い合わせる', numbers: [205, 214]}
    ],
    related: [
      {id: 'delayed-response', reason: '隣り合う時刻を、今起きたことと少し遅れて届く反応に分ける'},
      {id: 'urban-nocturne', reason: '一日の中から夜を選び、窓明かりが示す生活を想像する'}
    ],
    studies: [
      {n: 1567, note: '時差を広げ、一軒の建物をまたぐ市松の境目で窓の明かりがどう変わるかを見る。', style: '市松に分かれた一日の街', principle: '区画ごとに交互に変わる二つの時刻', composition: '正方形の窓で一続きの景色を分割する'},
      {n: 1570, note: '斜めの境界を挟んで同じ場所を見る。どちらの帯で時間が逆に流れているように感じるか。', style: '斜めに切り分けた時間帯', principle: '隣接する帯で運動方向を反転', composition: '複数の平行な斜線で景色を横切る'},
      {n: 1582, note: '時間幅を狭め、違う時刻を示す二つの島が一続きの地域に見え始めるところを探す。', style: '時刻を塗り分けた島の地図', principle: '滑らかに変化する時刻の段階化', composition: '同じ時間帯を不規則な輪郭で囲む'},
      {n: 1576, note: '球の左右に注目し、明るい場所と暗い場所の距離が時間幅とともにどう変わるかを見る。', style: '昼と夜が巡る球', principle: '経度を時刻へ変換', composition: '球面の経度に沿って一日の明暗を配る'},
      {n: 205, note: '左右の時刻を一日分ずらし、どの短冊で街の灯りが空より明るくなるか探す。', style: '短冊を継いだ港の一日', principle: '横位置に応じた時刻の移動', composition: '縦長の断片を朝から夜へ並べる'},
      {n: 214, note: '街が昼のときに水面だけを見る。反射に残る灯りのうち、上の建物と対応するものを探す。', style: '昼の街を映す夜の水面', principle: '実景と反射で参照する時刻を分離', composition: '水際を境に異なる時刻を上下に接ぐ'}
    ]
  },
  {
    id: 'delayed-response',
    name: 'Delayed Response',
    title: 'ひと呼吸遅れて届く動き',
    category: '時間',
    blurb: '輪郭や光の返事を遅らせ、原因と結果の距離を見せる。',
    intent: '同じ変化を時間をあけてもう一度起こし、今見ている動きの中に少し前の出来事を思い出させる。',
    review: '遅れをどれだけ長くすると、同じ運動の続きが別の出来事に見え始めるか。',
    keywords: ['遅延', '伝播', '遅れ', '残響', '応答', '時差', 'フィードバック'],
    samples: [1621, 1369],
    sections: [
      {title: '動きの後から輪郭を返す', numbers: [1372, 1390]},
      {title: '光の返事を隣へ渡す', numbers: [1621, 1624]},
      {title: '過去の影響を少しずつ弱める', numbers: [1369, 1630]}
    ],
    related: [
      {id: 'digital-grain', reason: '動きを時間で刻む間隔と、画面を画素で区切る幅を比べる'},
      {id: 'invisible-forces', reason: '光が届く順序を手掛かりに、目に見えない力が伝わる向きを探す'}
    ],
    studies: [
      {n: 1372, note: '記録の長さを変え、移動した輪がもう一度光るまでの間を数える。', style: '時間をおいて浮かぶ光輪', principle: '記録した過去の形の再表示', composition: '今の輪と以前の輪を同じ面に置く'},
      {n: 1390, note: '中心の動きが向きを変えた一瞬に、外周のどの点がまだ前の方向に動いているかを見る。', style: '中心を追う柔らかな輪郭', principle: '中心と外周の応答時刻の差', composition: '軌道の外側に遅れて動く点を配る'},
      {n: 1621, note: '節点を減らす。最初の点が光ったあと、次の点へ明るさが移るまでを一つずつたどる。', style: '順に灯る信号の列', principle: '隣接する点の間での遅延伝達', composition: '節点の列に沿って強度の山を移す'},
      {n: 1624, note: '一つの節点で光が分かれた直後、二つの枝先に同じ変化を見つけられるか。', style: '枝分かれする光の図', principle: '親から二つの子への信号分配', composition: '一つの起点を複数の枝先へ結ぶ'},
      {n: 1369, note: '記録を長くして流れの先端を見る。以前の道にもう一度引き寄せられる場所を探す。', style: '古い流路をたどる流れ', principle: '通過した場所の履歴が後の経路に作用', composition: '同じ谷に新旧の流線を重ねる'},
      {n: 1630, note: '目印の粒を一つ決め、光が届いたあとも明るさがどのくらい残るか確かめる。', style: 'ゆっくり暗くなる節点', principle: '過去の入力を減衰させながら加算', composition: '信号の残り方を点の大きさと輝きで示す'}
    ]
  },
  {
    id: 'digital-grain',
    name: 'Digital Grain',
    title: '画素の粒に手触りを持たせる',
    category: '物質',
    blurb: '画素の大きさや点の並びを変え、ざらつきの違いをつくる。',
    intent: '近くでは点や四角の繰り返しが見え、離れると図柄や文字が立ち上がるよう、表面の粒を調整する。',
    review: '規則的な点と不揃いな粒では、どちらの方が触ったときの感触を思い描きやすいか。',
    keywords: ['デジタルの手触り', 'ピクセル', '画素', '粒状感', 'ディザ', '網点', '打点', '解像度'],
    samples: [787, 358],
    sections: [
      {title: '画素の大きさを変える', numbers: [1546, 1549]},
      {title: '規則的な点から像を組む', numbers: [787, 91]},
      {title: '不揃いな傷や粒を加える', numbers: [358, 1219]}
    ],
    related: [
      {id: 'weathered-surfaces', reason: '細かな粒の違いを、風に削られた地形の凹凸へ広げる'},
      {id: 'material-memory', reason: '点を打つ痕に、実際に道具を使った手の動きを探す'}
    ],
    studies: [
      {n: 1546, note: '同じ波の頂点を左から右へ追う。四角い段差が滑らかな曲線に変わる帯を探す。', style: '粗さの異なる画素の帯', principle: '空間を標本化する細かさの段階差', composition: '右へ進むほど一つの画素を小さくする'},
      {n: 1549, note: '大きな画素が細かく割れる場所に注目する。周囲の荒い像だけでも形を読めるか。', style: '局所だけ鮮明な画面', principle: '注視位置に応じた画素の分割', composition: '細かな領域を粗い格子で囲む'},
      {n: 787, note: '打点を小さくし、TYPEのどの文字が最後まで離れた点だけで読めるか調べる。', style: '印字機の点文字', principle: '規則格子に沿った打点の集積', composition: '印字ヘッドの往復に沿って文字を並べる'},
      {n: 91, note: '階調数を二つに絞る。空と水面で同じ点の並びを探し、距離をとって中間の明るさを確かめる。', style: '網点のある二階調の景色', principle: 'ベイヤー行列による規則ディザ', composition: '小さなしきい値の配列で画面を覆う'},
      {n: 358, note: 'シードを変える前後で、空に浮かぶ白い点と縦の傷を見分ける。どちらが表面の古さを感じさせるか。', style: '傷の入ったフィルム', principle: '中間調への粒子と傷の付加', composition: '細かな粒の中に長い縦線を通す'},
      {n: 1219, note: '階調数を固定して乱数振幅を動かす。色の段差が粒に紛れて見える範囲を探す。', style: '彩度の揺れる粒状の色面', principle: '不規則なしきい値での量子化', composition: '微細な明暗と区画ごとの色むらを重ねる'}
    ]
  },
  {
    id: 'weathered-surfaces',
    name: 'Weathered Surfaces',
    title: '風化した輪郭に年月を刻む',
    category: '物質',
    blurb: '動いた土や削れた縁を残し、長い地形の変化を伝える。',
    intent: '現在の輪郭に残る古い流路や穴を手掛かりに、風や水が少しずつ表面を変えた時間を想像させる。',
    review: '地形のどの部分を見て、削られた場所と積もった場所を区別したか。',
    keywords: ['侵食と風化', '浸食', '風食', '砂', '地層', '地質', '風化石', '岩肌', '多孔質'],
    samples: [673, 502],
    sections: [
      {title: '移った輪郭をたどる', numbers: [601, 676]},
      {title: '地層から砂粒まで近づく', numbers: [673, 604]},
      {title: '縁を欠き、面に穴を開ける', numbers: [502, 1015]}
    ],
    related: [
      {id: 'transparent-layers', reason: '不透明な地層を薄い板に置き換え、奥の形まで透かして見る'},
      {id: 'open-section', reason: '風や水がつくった地表を切り開き、内側の層の続き方を確かめる'}
    ],
    studies: [
      {n: 601, note: '稜線の上で舞う砂に注目する。ひと粒の移動と、尾根全体のずれを同時に追えるか。', style: '風に流される砂丘', principle: '層ごとの移動と微粒子の飛散', composition: '重ねた稜線の上に細い砂の帯を置く'},
      {n: 676, note: 'いま水が流れる線の外側で、昔の川筋がどの曲がりに沿って残っているか探す。', style: '蛇行の跡を残す川岸', principle: '流路の変化と以前の経路の併記', composition: '太い流れの両側に細い曲線を沿わせる'},
      {n: 673, note: '地層の数を増やし、一つの縞を谷から山頂まで追う。縞が狭まる場所はどこか。', style: '大きくたわんだ地層', principle: '圧縮に伴う褶曲の表現', composition: '連続する縞で山と谷の断面を満たす'},
      {n: 604, note: '跳躍の高さを上げ、地面すれすれを通る粒と遠くへ飛ぶ粒の着地点を見比べる。', style: '風に跳ねる砂の群れ', principle: '放物線状の粒の移動', composition: '低い砂の帯の上へまばらな弧を広げる'},
      {n: 502, note: '陰影を弱める。ちぎれた紙の縁だけで、岩肌と遠い尾根のどちらを感じるか。', style: 'ちぎり紙の山肌', principle: '稜線への微細な欠けの付加', composition: '不揃いな紙の縁を距離ごとに並べる'},
      {n: 1015, note: '孔の割合を保ち、密度だけを変える。大きな欠けが細かなざらつきに見え始めるところを探す。', style: '風化して穴の開いた石', principle: '複数の尺度の明度変化をしきい値で分ける', composition: '粗いくぼみの周りに細かな孔を配る'}
    ]
  },
  {
    id: 'transparent-layers',
    name: 'Transparent Layers',
    title: '透明な層の重なりを見せる',
    category: '物質',
    blurb: '透ける薄片やガラスの縁に、背後の色と光を残す。',
    intent: '手前の素材を通して奥の景色を見せ、色が濃くなる部分やにじんだ縁から何枚の層があるか伝える。',
    review: 'いちばん手前に何かがあると気づいたのは、輪郭、色、奥の像のゆがみのどれか。',
    keywords: ['透明な層', '透過', '半透明', 'ガラス', '薄片', '雲母', '水彩', '屈折'],
    samples: [685, 583],
    sections: [
      {title: '重なった場所の色を変える', numbers: [562, 346]},
      {title: '奥の景色をにじませる', numbers: [685, 337]},
      {title: '薄い面の縁だけを強める', numbers: [583, 304]}
    ],
    related: [
      {id: 'liquid-weight', reason: '薄い面に厚みと重さを与え、滴になるまでの形を追う'},
      {id: 'atmospheric-light', reason: '透明な板を空気に置き換えて、光の通り道を見つける'}
    ],
    studies: [
      {n: 562, note: '薄片を一枚ずつ増やし、板の縁で光が集まる場所と面の色が深くなる場所を比べる。', style: '扇状に開く雲母', principle: '透ける多角形の色の重なり', composition: '薄い板をわずかにずらして積む'},
      {n: 346, note: '同じ建物の色を原景と比べる。ガラスの丸みを、色の境目だけでたどれるか。', style: '色の変わる曲面ガラス', principle: '角度に応じた透過色の変化', composition: '奥の風景を保ちながら曲面に色を沿わせる'},
      {n: 685, note: '雨粒を減らし、一つの光が滴の内側と外側でどうずれて見えるかを追う。', style: '雨の窓越しの街明かり', principle: '水滴による背景像の局所的な変化', composition: '離れた灯りの手前に大小の滴を散らす'},
      {n: 337, note: '原景と加工像の境目を動かし、遠景の細部が消えても残る色の塊を探す。', style: 'すりガラス越しの風景', principle: '隣り合う色を不規則に散らすことで生じるぼけ', composition: '大きな色面を残したまま輪郭をぼかす'},
      {n: 583, note: 'ひだの数を変え、中央の開いた場所から幕の端へ向かって光がどこまで届くかを見る。', style: '光を含む舞台幕', principle: 'ひだの向きに応じた明暗の反復', composition: '左右から広がる縦のひだで中央を囲む'},
      {n: 304, note: '描画工程を戻しながら、薄い色面の境に細い縁取りが現れる瞬間を探す。', style: '重ね塗りした透明水彩', principle: '顔料が縁に集まる効果の描写', composition: '透ける面の周囲を細い線で区切る'}
    ]
  },
  {
    id: 'liquid-weight',
    name: 'Liquid Weight',
    title: '流れる形に重さを与える',
    category: '物質',
    blurb: '伸びる滴と浮かぶ泡で、流れの粘りや重さを見せる。',
    intent: '落ちるものと浮かぶものを一つの輪郭に収め、進む速さや変形の違いから物質の手触りを想像させる。',
    review: '再生速度を変えずに、どこを変形させると液体が重く感じられるか。',
    keywords: ['粘性', '流体', '粘り', '金属', '液体クロム', '雫', '凝固', '発泡', '重さ'],
    samples: [1696, 1705],
    sections: [
      {title: '流れる速さの差を見せる', numbers: [1699, 1693]},
      {title: '上と下の力をぶつける', numbers: [1696, 1702]},
      {title: '柔らかな形を別の状態に移す', numbers: [1705, 1714]}
    ],
    related: [
      {id: 'infinite-passage', reason: '光る縁を何重にも並べ、滴の内側へ続く回廊をつくる'},
      {id: 'organic-order', reason: '泡や結晶のひとつずつから全体の模様が育つ過程を見る'}
    ],
    studies: [
      {n: 1699, note: '粘りを変え、細い筋が下流でどれほど太くうねるか見比べる。', style: '糸を引く滝', principle: '異なる落下速度による流れの変形', composition: '上から下へ細い筋を太い流れにまとめる'},
      {n: 1693, note: '反射の層を減らしてから滴を伸ばす。輪郭の動きと反射の移動のうち、どちらが金属らしさを残すか。', style: '液体金属の滴', principle: '変形する輪郭に沿った反射の移動', composition: '滴の縁に沿って細い光の筋を重ねる'},
      {n: 1696, note: '浮力を変え、中の泡が上端で消えるまでに滴の輪郭がどう揺れるか追う。', style: '気泡を抱いた滴', principle: '外形と内部の空洞の相対運動', composition: '大きな滴の中に小さな空洞を浮かべる'},
      {n: 1702, note: '上から伸びる滴と下から伸びる滴を見比べる。接する瞬間まで、どちらに重さを感じるか。', style: '向かい合う鍾乳滴', principle: '対向する面からの突出と接触', composition: '上下に並んだ滴の先端を中央へ寄せる'},
      {n: 1705, note: '凝固位置を下げ、粒が煙の筋から結晶の枝に変わる高さを探す。', style: '凍りつく煙', principle: '粒の自由な揺れから六方向への整列', composition: '下部の煙の先に放射状の枝を置く'},
      {n: 1714, note: '膨張率を上げ、泡のふくらみが隣の膜を押し上げる様子を目でなぞる。', style: '泡立つ地層', principle: '内部の膨張に押される境界の変形', composition: '上下の膜の間に泡を一列に並べる'}
    ]
  }
];

// Historical parallels for observation, with a direct link to the source.
export const referencesA = {
  'silent-depth': {
    artist: 'カスパー・ダーヴィト・フリードリヒ',
    work: 'Wanderer über dem Nebelmeer',
    year: '1817年頃',
    source: 'Stiftung Hamburger Kunstsammlungen',
    url: 'https://shk-museum.de/kunstwerk/wanderer-ueber-dem-nebelmeer/',
    context: 'ドイツ・ロマン主義の風景画で、霧に包まれた山々を眺める人物が手前に大きく描かれている。黒い背中をいったん隠し、遠くの峰までの距離がどう変わって感じられるか試す。'
  },
  'temporal-echoes': {
    artist: '杉本博司',
    work: 'U. A. Play House〈劇場〉より',
    year: '1978年',
    source: '杉本博司 公式サイト',
    url: 'https://www.sugimotohiroshi.com/theatersj',
    context: '杉本は映画一本を通してシャッターを開き、上映の全時間を一枚の写真に収めた。光が白く重なったスクリーンと、その光で浮かぶ客席の細部を往復する。'
  },
  'organic-order': {
    artist: 'カール・ブロスフェルト',
    work: 'Equisetum hyemale (Rough Horsetail Enlarged 25 Times)',
    year: '1898–1928年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/83973',
    context: '彫刻を学んだブロスフェルトは、植物を拡大撮影して細部の造形を取り出した。25倍のトクサで、一つの突起が隣と連なるとどんな飾りに見え始めるかを追う。'
  },
  'invisible-forces': {
    artist: 'ハンス・ハーケ',
    work: 'Condensation Cube',
    year: '1965年',
    source: 'Fundació MACBA',
    url: 'https://fundaciomacba.es/en/obres/condensation-cube/',
    context: 'ハーケは1960年代、水を入れた透明な箱で周囲と反応し続ける過程を作品にした。壁面の水滴がどこに集まり、どの向きに流れたかから、見えない温度差や重力を想像する。'
  },
  'infinite-passage': {
    artist: '草間彌生',
    work: 'Infinity Mirrored Room—The Souls of Millions of Light Years Away',
    year: '2013年',
    source: 'The Broad',
    url: 'https://www.thebroad.org/art/yayoi-kusama/infinity-mirrored-room-souls-millions-light-years-away',
    context: '草間が繰り返し制作してきた鏡の部屋の一つで、LEDの光とその反射が室内を満たす。一つの光を選び、反射の列をどこまでたどると壁の位置を見失うか確かめる。'
  },
  'compressed-city': {
    artist: 'アンドレアス・グルスキー',
    work: 'Paris, Montparnasse',
    year: '1993年',
    source: 'Andreas Gursky 公式サイト',
    url: 'https://www.andreasgursky.com/en/works/1993/paris-montparnasse',
    context: 'グルスキーは1990年代のパリの集合住宅を、横長の大判写真に収めた。遠目に一面の格子に見える窓を一つずつ追い、部屋ごとの違いが浮かぶ距離を探す。'
  },
  'floating-structures': {
    artist: 'アレクサンダー・カルダー',
    work: 'Lobster Trap and Fish Tail',
    year: '1939年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/81621/',
    context: 'カルダーが美術館の階段室のために制作した、鋼線とアルミ板のモビールが宙に浮かぶ。細い線の分岐をたどり、離れて浮かぶ二つの面がどの支点で釣り合うか読む。'
  },
  'open-section': {
    artist: 'ゴードン・マッタ＝クラーク',
    work: 'Splitting',
    year: '1974年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/50871',
    context: 'マッタ＝クラークは建物そのものを切断し、その空間を写真のコラージュに組み直した。外壁の切れ目と写真の継ぎ目を見比べ、部屋の奥行きを頭の中でつなぎ直す。'
  },
  'frozen-motion': {
    artist: 'ハロルド・エジャートン',
    work: 'Milk Drop Coronet',
    year: '1957年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/49855',
    context: '高速写真の実験で、ミルクの滴が跳ね上がる一瞬を王冠のような形に捉えた。縁に残る突起と空中へ離れた小さな粒から、次の一瞬の形を予想する。'
  },
  'suspended-collapse': {
    artist: 'コーネリア・パーカー',
    work: 'Cold Dark Matter: An Exploded View',
    year: '1991年',
    source: 'Frith Street Gallery',
    url: 'https://www.frithstreetgallery.com/artworks/2285-cornelia-parker-cold-dark-matter-an-exploded-view-1991/',
    context: 'パーカーは英国陸軍の協力で庭の物置を爆破し、破片を一つの電球の周りに吊った。破片の向きとすき間を手掛かりに、爆発前に隣り合っていた面を探す。'
  },
  'parallel-times': {
    artist: 'デイヴィッド・ホックニー',
    work: 'Pearblossom Hwy., 11–18th April 1986, #2',
    year: '1986年',
    source: 'J. Paul Getty Museum',
    url: 'https://www.getty.edu/art/exhibitions/photographs_10years/index.html',
    context: 'ホックニーは1980年代、別々に撮った写真を一つの風景に組み上げるコラージュに取り組んだ。道や標識の継ぎ目から、視線を動かした時間がどこに残っているか読む。'
  },
  'delayed-response': {
    artist: 'ダン・グレアム',
    work: 'Present Continuous Past(s)',
    year: '1974年',
    source: 'Centre Pompidou',
    url: 'https://www.centrepompidou.fr/en/ressources/oeuvre/cEebaM',
    context: '1970年代のビデオ作品で、鏡に映る現在とカメラで記録して遅れて映す過去を同じ部屋に置いた。自分が手を上げたとしたら、どの面にどんな順番でその動きが現れるか考える。'
  },
  'digital-grain': {
    artist: 'ロイ・リキテンスタイン',
    work: 'Drowning Girl',
    year: '1963年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/80249',
    context: 'ポップ・アートの画家リキテンスタインは、漫画の一場面を切り取り、印刷の網点を大きく描いた。顔をつくる規則的な点が、離れると一つの色面に変わるところを見る。'
  },
  'weathered-surfaces': {
    artist: 'ロバート・スミッソン',
    work: 'Spiral Jetty',
    year: '1970年',
    source: 'Holt/Smithson Foundation',
    url: 'https://holtsmithsonfoundation.org/spiral-jetty',
    context: 'ランド・アートの作家スミッソンは、ユタ州のグレートソルト湖に岩と泥で長さ約457メートルの螺旋を築いた。異なる時期の空撮写真を比べ、水位や塩の結晶がどの縁から輪郭を変えていくかを見る。'
  },
  'transparent-layers': {
    artist: 'ラースロー・モホイ＝ナジ',
    work: 'Z II',
    year: '1925年',
    source: 'MoMA',
    url: 'https://www.moma.org/collection/works/78472',
    context: 'バウハウスで教えていた時期のモホイ＝ナジは、光への関心を透明度の異なる形の交差として描いた。重なる部分の色を手掛かりに、手前の面と奥の面を分けてみる。'
  },
  'liquid-weight': {
    artist: 'リンダ・ベングリス',
    work: 'Contraband',
    year: '1969年',
    source: 'Whitney Museum of American Art',
    url: 'https://whitney.org/collection/works/29112',
    context: 'ベングリスは顔料を混ぜた液状のラテックスを流し、重力で広がる色を絵画と彫刻の両方にまたがる作品にした。色のたまりから細い先端までたどり、流れが止まる直前の重さを想像する。'
  }
};
