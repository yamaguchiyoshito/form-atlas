// Six emotional and six informational approaches. Each pair is a visual experiment.
export const collectionC = [
  {
    id: 'uneasy-stillness',
    name: 'Uneasy Stillness',
    title: '不穏な静寂をつくる',
    category: '感情',
    blurb: '光の届かない海や門の奥へ、見る人の想像を誘う。',
    intent: '動くものをわずかに残し、次に何かが現れそうな場所へ注意を向ける。',
    review: '光を弱めたとき、照らされた所と暗がりのどちらに目が留まるか。',
    keywords: ['不穏', '静寂', '気配', '緊張感', '深海', '暗がり', 'サスペンス'],
    samples: [753, 777],
    sections: [
      {title: '明るい所の外を意識させる', numbers: [924, 195]},
      {title: '進んでも出口を見せない', numbers: [753, 1686]},
      {title: 'まばらな信号で人の気配を伝える', numbers: [777, 771]}
    ],
    related: [
      {id: 'retro-futures', reason: '遠くに見える灯りを、まだ見ぬ街の窓に変える'},
      {id: 'urban-nocturne', reason: '窓の内側から街路へ、光の届く範囲を広げる'}
    ],
    studies: [
      {n: 924, note: '光の半角を狭め、照らされた粒が暗がりに消える位置を追う。', style: '海底を探る二本の光', principle: '照明の範囲による情報の制限', composition: '暗い岩場に細い扇形の光を重ねる'},
      {n: 195, note: '霧を濃くし、最後に一本の尾根だけが残る所を探す。', style: '霧の層に沈む森林', principle: '霧による輪郭の遮蔽', composition: '前後の尾根の間に白い帯を挟む'},
      {n: 753, note: '通り抜ける層を増やすと、次の曲がり角の先がどこまで隠れるか。', style: '青氷のトンネル', principle: '曲がりによる見通しの制限', composition: '奥で折れ曲がる穴を氷の輪で縁取る'},
      {n: 1686, note: '門を増やし、一つをくぐっても出口が近づかない感覚を確かめる。', style: '門が連なる透視図', principle: '一定の反復による距離感の保留', composition: '消失点の周囲に相似形の枠を並べる'},
      {n: 777, note: '窓を一つ選び、消えた後に隣の窓が点くまでの間を待つ。', style: '夜の船室の明かり', principle: '明滅の周期の違い', composition: '暗い船腹を小さな光の列で区切る'},
      {n: 771, note: '船影の数を減らし、次の一周までにどの点が消えるかを見る。', style: '港の監視画面', principle: '周期的な走査と残光', composition: '回転する半径の後ろに船の点を残す'}
    ]
  },
  {
    id: 'festive-excess',
    name: 'Festive Excess',
    title: '祝祭の熱をあふれさせる',
    category: '感情',
    blurb: '一つの閃光を幾重にも増やし、画面を祭りで満たす。',
    intent: '花火、鏡、紙の表裏を使い、一つ一つを追いきれないほどの出来事を同時に起こす。',
    review: '光の数と、前の光が消えずに残る長さ。どちらを変えると一気に賑やかになるか。',
    keywords: ['祝祭的な過剰', '花火', 'きらめき', '祭り', '熱狂', '高揚', '華やか'],
    samples: [579, 504],
    sections: [
      {title: '花火の終わりに次の花を咲かせる', numbers: [732, 729]},
      {title: '一つの光を広い空間に回す', numbers: [579, 585]},
      {title: '小さな揺れで画面を埋める', numbers: [504, 948]}
    ],
    related: [
      {id: 'playful-anticipation', reason: '賑やかな群れから一つを選び、次の動きを当てる'},
      {id: 'atmospheric-light', reason: '光が散る場所を、夜空から空気の層に移す'}
    ],
    studies: [
      {n: 732, note: '残光を伸ばし、先に咲いた花の中で次の花が開く場面を見る。', style: '夜空の連続花火', principle: '発光の時間差と残像の重なり', composition: '高さをずらした光の輪を空一面に広げる'},
      {n: 729, note: '小花を増やし、一つの花が数えきれない花に変わる瞬間を探す。', style: '枝咲きの花火', principle: '放射の先から始まる二次の放射', composition: '大輪の縁に小さな中心をいくつも置く'},
      {n: 579, note: '鏡の列を細かくし、球面と壁の明るい点を交互に見る。', style: 'ダンスホールの反射光', principle: '回転する鏡の面ごとの反射', composition: '光る球の周りに細かな光点を散らす'},
      {n: 585, note: '噴出口を増やし、一筋ずつ上がる水が光の波にまとまる所を見る。', style: '舞台を彩る噴水', principle: '放物運動の開始時刻のずれ', composition: '並ぶ水柱の先端でうねる線を描く'},
      {n: 504, note: '陰影を強め、ちらつきが紙のどちらの面で起きるか確かめる。', style: '色紙のシャワー', principle: '回転による見かけの幅と色の変化', composition: '向きの違う短冊を画面全体に散らす'},
      {n: 948, note: '奥へ向かって提灯の数を増やし、どこまで一つずつの傾きを追えるか試す。', style: '祭りの夜の横丁', principle: '風で傾く時刻のずれ', composition: '路地の両側から奥へ灯りを連ねる'}
    ]
  },
  {
    id: 'retro-futures',
    name: 'Retro Futures',
    title: '懐かしい未来を想像する',
    category: '感情',
    blurb: '飛行船や索道に、空を行き来する街の日常を託す。',
    intent: '骨組みやクレーンといった身近な仕組みを、空の上で暮らす都市の尺度まで大きくする。',
    review: '空想の街のどこに、実際に乗ったり働いたりできそうな細部があるか。',
    keywords: ['懐かしい未来', 'レトロフューチャー', '未来都市', '郷愁', '飛行船', '空想科学', 'SF'],
    samples: [930, 1659],
    sections: [
      {title: '空を旅する視点を選ぶ', numbers: [963, 492]},
      {title: '街を地面から解放する', numbers: [930, 699]},
      {title: '空中で働く道具を見せる', numbers: [1659, 1668]}
    ],
    related: [
      {id: 'dense-notation', reason: '遠景の街に近づき、区画ごとの違いを読み取る'},
      {id: 'mechanical-poetry', reason: '街を動かす装置を一つだけ取り出して観察する'}
    ],
    studies: [
      {n: 963, note: '骨の数を増やし、船体の丸みと骨組みの間隔から大きさを想像する。', style: '骨組みの見える飛行船', principle: '反復する輪による立体の表現', composition: '雲の間に細長い船体を横たえる'},
      {n: 492, note: '消失点を左右にずらし、星の線がどちらへなびくか確かめる。', style: '宇宙船から見た星の流れ', principle: '遠近投影と光跡の伸び', composition: '一点から画面の縁へ星の線を放つ'},
      {n: 930, note: '浮き幅を広げ、隣の街区との隙間から下の水面が見えるのを待つ。', style: '浮島に載る街並み', principle: '街区ごとに異なる上下運動', composition: '正方形の土台の間に水面をのぞかせる'},
      {n: 699, note: '視点を下げて、外壁を伝うねじれが空に向かう様子を見る。', style: '螺旋を描く高層建築', principle: '多角形の層ごとの角度差', composition: '塔の軸を囲むように三角形の壁をつなぐ'},
      {n: 1659, note: '索のたわみを大きくし、空の客車に重さを感じる箇所を探す。', style: '空を渡る索道', principle: '曲線に沿う吊り下げ移動', composition: 'たわんだ索の下に小さな客車を置く'},
      {n: 1668, note: '揚程を変え、持ち上げる動きと横切る動きをつなぐ位置を見る。', style: '空中の貨物埠頭', principle: '昇降と横送りの連携', composition: '上下する荷を横に並んだクレーンで支える'}
    ]
  },
  {
    id: 'parting-gestures',
    name: 'Parting Gestures',
    title: '去ったあとに余韻を残す',
    category: '感情',
    blurb: '飛ぶ綿毛、舟の光、車窓の雪で別れの間を描く。',
    intent: '動くものと残るものを同じ画面に置き、視線が片方からもう片方へ移る間をつくる。',
    review: '何かが画面の外へ出たとき、まだその場所を見続けているか。',
    keywords: ['余韻', '別れ', '旅立ち', '名残', '寂しさ', '風', '旅情'],
    samples: [768, 654],
    sections: [
      {title: '風に一つずつ手渡す', numbers: [519, 528]},
      {title: '通り過ぎた水面を光らせる', numbers: [768, 480]},
      {title: '車窓に残る景色を選ぶ', numbers: [654, 192]}
    ],
    related: [
      {id: 'restful-drift', reason: '去るものを追う目を止め、水面の小さな動きに戻る'},
      {id: 'temporal-echoes', reason: '通った場所を消さずに残し、動きの速さを読む'}
    ],
    studies: [
      {n: 519, note: '風を弱めて、綿毛が離れた後の空いた場所を見続ける。', style: '風にほどける綿毛', principle: '一つずつ異なる離脱の時刻', composition: '放射状の束から細い弧を外へ逃がす'},
      {n: 528, note: '枚数を減らし、渦から一枚の葉が抜けていくところを目で追う。', style: '舞い上がる落ち葉', principle: '高さによる旋回半径の変化', composition: '渦の手前に大きく明るい葉を置く'},
      {n: 768, note: '流れてくる灯籠の下で、光の帯だけに目を移してみる。', style: '水路を行く送り灯', principle: '揺れる反射と光源の移動', composition: '前後に並ぶ灯籠から水面に光を引く'},
      {n: 480, note: '舟が曲がったあと、前の向きを覚えている光の粒を探す。', style: '発光する小舟の航跡', principle: '通過位置から広がる粒子', composition: '見下ろした舟の後ろに左右の波を開く'},
      {n: 654, note: '山に視線を置き、手前の樹が何本通り過ぎても残る稜線を探す。', style: '雪の車窓風景', principle: '距離による横移動の速さの差', composition: '山と針葉樹の前に細かな雪を流す'},
      {n: 192, note: '列車をゆっくり動かし、柱の向こうに人影が隠れる所で止める。', style: 'ホームから見る列車', principle: '手前の柱による一時的な遮蔽', composition: '柱と街並みの間に明るい窓を通す'}
    ]
  },
  {
    id: 'restful-drift',
    name: 'Restful Drift',
    title: 'ゆっくりした動きで心をほどく',
    category: '感情',
    blurb: '砂紋や水滴に目を置き、次の動きまでの間を味わう。',
    intent: '変化を画面の一部に絞り、視線を急いで動かさなくても小さな発見が続くようにする。',
    review: '視線を一か所に置いたまま、いくつの変化に気づけるか。',
    keywords: ['穏やか', '安らぎ', '静けさ', '休息', '余白', '瞑想', 'ゆらぎ'],
    samples: [759, 750],
    sections: [
      {title: '動かない器に変化を宿す', numbers: [603, 831]},
      {title: '波紋が消えるまで待つ', numbers: [759, 681]},
      {title: 'ゆっくり移る奥行きを見る', numbers: [750, 474]}
    ],
    related: [
      {id: 'living-type', reason: '流れる曲線に文字を乗せ、目を休める見方と読む見方を行き来する'},
      {id: 'silent-depth', reason: '遠い景色の遅い動きに視線を預ける'}
    ],
    studies: [
      {n: 603, note: '石の縁に目を置き、光が通った後に見えてくる砂の筋を追う。', style: '白砂の庭', principle: '同心円と平行線の重なり', composition: '石を包む輪を横に伸びる筋へつなぐ'},
      {n: 831, note: '速度を落とし、釉薬の筋の長さが隣と違ってくる所を見る。', style: '陶器を伝う流し釉', principle: '長さの違う滴の垂下', composition: '鉢の縁から胴へ細い色筋を垂らす'},
      {n: 759, note: '鯉を減らし、尾が通り過ぎたあとで月の輪郭が戻るのを待つ。', style: '月を映す池', principle: '水面の反射と尾がつくる波', composition: '月の円を横切る鯉に小さな波を添える'},
      {n: 681, note: '滴が離れた先へ目を移し、一つの輪が次の輪に出会うまでを見る。', style: '鍾乳洞の静かな水面', principle: '落下から同心円への運動の転換', composition: '天井の突起と足元の波紋を上下に離す'},
      {n: 750, note: '泡が重なる所で、先にずれていく泡と後から動く泡を見分ける。', style: '氷の中の気泡', principle: '深さの違いによる視差', composition: '薄い楕円の層を手前から奥へ重ねる'},
      {n: 474, note: '羽ばたきの幅を小さくし、翼の根元から端まで動く影を見る。', style: '水中を滑るマンタ', principle: '付け根から伝わる波と面の陰影', composition: '広げた翼に沿って三角形の明暗を連ねる'}
    ]
  },
  {
    id: 'playful-anticipation',
    name: 'Playful Anticipation',
    title: '次の一手を待ち遠しくする',
    category: '感情',
    blurb: '木馬の上下や玉の交差を、先回りして楽しませる。',
    intent: '一度見れば次を当てられそうな動きに、高さや向きの小さなずれを混ぜて遊びを生む。',
    review: '同じ所に戻ってくる瞬間を、次の一周が始まる前に予想できるか。',
    keywords: ['遊び心', '期待', 'ユーモア', '玩具', '遊園地', '曲芸', 'リズム'],
    samples: [882, 885],
    sections: [
      {title: '一周する間に姿を変える', numbers: [858, 855]},
      {title: '出会いの瞬間を予想させる', numbers: [882, 888]},
      {title: '力が端まで届くのを待たせる', numbers: [885, 879]}
    ],
    related: [
      {id: 'uneasy-stillness', reason: '次に起きることの手掛かりを減らし、期待を緊張に変える'},
      {id: 'mechanical-poetry', reason: '遊具の反復から、装置を動かす一組の部品へ寄る'}
    ],
    studies: [
      {n: 858, note: '一頭を選び、次に手前へ来たときに上にいるか下にいるか予想する。', style: '回転木馬の一座', principle: '円運動と上下運動の合成', composition: '縞の天蓋の下に木馬を等間隔で並べる'},
      {n: 855, note: '一つのカップが、同じ場所に戻ったときの向きを確かめる。', style: '回るカップの遊具', principle: '公転と自転の周期差', composition: '大きな円盤の上に小さな回転中心を分ける'},
      {n: 882, note: '投げる高さを変え、二つの玉が交差する所に先に目を置く。', style: 'お手玉の曲芸', principle: '放物線を描く投射運動', composition: '左右から来る弧を中央で交差させる'},
      {n: 888, note: '一枚目が動いた瞬間に、列の端が動く時刻を予想する。', style: '透き通るおはじき', principle: '接触による動きの伝達', composition: '隣同士のガラス片を一列に並べる'},
      {n: 885, note: '小槌の先と一番上の積み木を交互に見て、落下の間をつかむ。', style: 'だるま落としの人形', principle: '横方向の衝撃と鉛直の落下', composition: '縦に積んだ段に横から小槌を入れる'},
      {n: 879, note: '口元で始まったうねりが尾に届くまで、うろこの列を目でたどる。', style: '風をはらむ鯉のぼり', principle: '波の伝播による動きの遅れ', composition: '口から尾に沿ってうろこの帯を置く'}
    ]
  },
  {
    id: 'dense-notation',
    name: 'Dense Notation',
    title: '高密度の画面に読み順をつくる',
    category: '情報',
    blurb: '街を埋める細部を、層や区画や流れに沿って読ませる。',
    intent: '一つずつ数えにくいほどの要素を並べ、視線が迷ったときに戻れる大きな区切りを残す。',
    review: '目を細めたとき、個々の物が消えてもたどれる大きな線はどこか。',
    keywords: ['高密度な記述', '情報密度', '俯瞰', '群像', 'モザイク', '群衆', '路地'],
    samples: [933, 546],
    sections: [
      {title: '詰め込んだ物を列で分ける', numbers: [1650, 1647]},
      {title: '区画ごとに違う印を置く', numbers: [933, 927]},
      {title: '同じ動きでまとまりをつくる', numbers: [546, 936]}
    ],
    related: [
      {id: 'transit-patterns', reason: '街の細部を取り払い、行き来する人の道筋を残す'},
      {id: 'urban-nocturne', reason: '上空から路地に降りて、一軒ずつの灯りに近づく'}
    ],
    studies: [
      {n: 1650, note: '庇を伸ばし、店の数が多くても一つの階を追える境界を探す。', style: '店が何層も並ぶ市場', principle: '階ごとの移動方向による群化', composition: '水平な庇の帯の間に小さな商店を並べる'},
      {n: 1647, note: '看板の間隔を詰めて、路地の奥へ抜ける隙間がどこまで残るか見る。', style: '縦看板の街路', principle: '反復の間隔による密度の調整', composition: '張り出す看板の間に細い通りを通す'},
      {n: 933, note: '小さな庭を広げ、建物の塊を一つずつ見分けやすくなる位置を探す。', style: '中庭を囲む街区', principle: '反復する輪郭と中心色の違い', composition: '建物の四辺の内側に色の異なる庭を置く'},
      {n: 927, note: '家を一軒ずつ数えずに、灯りが伝わる順から段の数を読んでみる。', style: '斜面を埋める集落', principle: '高さに応じた順次点灯', composition: '斜面の等高線に沿って家の列を重ねる'},
      {n: 546, note: '傘の数を増やし、交差点の真ん中でも同じ方向の列を追えるか試す。', style: '真上から眺めた交差点', principle: '共通の運動方向による群化', composition: '向きの異なる傘の流れを中央で交差させる'},
      {n: 936, note: '波長を伸ばし、一棟ずつの上下が街全体のうねりに変わる所を見る。', style: '波打つ高層都市', principle: '中心からの距離による伸縮の時間差', composition: '塔の上端に広がる同心円の波を置く'}
    ]
  },
  {
    id: 'measured-motion',
    name: 'Measured Motion',
    title: '計測の美しさを引き出す',
    category: '情報',
    blurb: '振れ幅や周期を線に写し、測る過程まで見せる。',
    intent: '物の動きから位置や速さを取り出し、どの線がどの変化を記録したのか往復して読めるようにする。',
    review: '線の山、谷、平らな場所を指し、元の動きがそこで何をしていたか言えるか。',
    keywords: ['計測の美学', '測定', '波形', '振動', '記録紙', '観測', 'グラフ'],
    samples: [801, 1536],
    sections: [
      {title: '動くものに線を引かせる', numbers: [795, 114]},
      {title: '時間を一定の向きに送る', numbers: [801, 621]},
      {title: '変わる量の中に基準を置く', numbers: [1536, 615]}
    ],
    related: [
      {id: 'calendar-forms', reason: '一回の揺れを一日や一周という共通の単位に置き換える'},
      {id: 'mechanical-poetry', reason: '記録を描く手前で、振り子そのもののリズムを見る'}
    ],
    studies: [
      {n: 795, note: '振り子の数を減らし、一つの振り子と紙の上の一本の線を対応させる。', style: '振り子式の記録器', principle: '横振動と紙送りの合成', composition: '左右に揺れる振り子の下に記録線を流す'},
      {n: 114, note: '停止判定を変えて、速度が小さい箇所と下の帯がどこまで重なるか見る。', style: '筆の速度を示す折れ線', principle: '移動速度の算出としきい値による分類', composition: '横に時間、縦に速さを取り、判定の帯を下に添える'},
      {n: 801, note: '紙送りを速め、波の高さと隣の山までの間隔のどちらが変わるかを見る。', style: '方眼紙の波形記録', principle: '紙の移動量による時間軸の伸縮', composition: '三本の針の動きを横に長い記録線に変える'},
      {n: 621, note: '周波数の帯を増やし、重なり合った声の筋が分かれる箇所を探す。', style: '合成音の声紋', principle: '周波数帯ごとの強さの濃淡化', composition: '上下に積んだ帯を時系列に沿って流す'},
      {n: 1536, note: '振子の先が上下する位置と、履歴の山や谷が対応する時点を見る。', style: '二重振子の記録図', principle: '回転の合成と縦成分の投影', composition: '振子の先端と縦位置の履歴を線で結ぶ'},
      {n: 615, note: '腹の数を変え、何本の曲線を重ねても動かない場所を数える。', style: '弦の定常波の重ね描き', principle: '位相が変わっても位置が保たれる節', composition: '二つの固定端の間に振動の腹を並べる'}
    ]
  },
  {
    id: 'data-landscapes',
    name: 'Data Landscapes',
    title: '数値を風景に変える',
    category: '情報',
    blurb: '明るさや流れに高さと向きを与え、山や川を描く。',
    intent: '一つの値を高さ、色、線の向きに置き換えて、値の近い場所や変化の境目を地形として見せる。',
    review: '山に見える部分では、元のどの量が大きいのか。変換の規則までたどれるか。',
    keywords: ['情報の風景化', 'データ地形', '数値', '等高線', '可視化', '地形図', '風向'],
    samples: [717, 1521],
    sections: [
      {title: '値の違いを起伏にする', numbers: [1584, 432]},
      {title: '向きの違いを面に広げる', numbers: [717, 123]},
      {title: '残す地点を絞って地形を描く', numbers: [1521, 126]}
    ],
    related: [
      {id: 'measured-motion', reason: '面から一本の線を選び、値の推移を測り直す'},
      {id: 'invisible-forces', reason: '流線を生んだ力の向きを逆にたどる'}
    ],
    studies: [
      {n: 1584, note: '時間幅を広げ、速さの違う二つの波がつくる尾根の動きを追う。', style: '砂丘のような時間の波', principle: '進み方の異なる二つの周期の重ね合わせ', composition: '二つの波が交わる線を砂丘の稜線に見立てる'},
      {n: 432, note: '高低を反転させ、さっきまで山だった明るい部分が谷になる所を見る。', style: '光の等高線模型', principle: '輝度の境界を高さに置き換える処理', composition: '明るさごとの輪郭を下から順に積み上げる'},
      {n: 717, note: '渦を増やして、近くの線が同じ向きに曲がり始める境界を探す。', style: '気流を思わせる流線図', principle: '局所的な流れに沿う線の接続', composition: '複数の中心を巡る短い曲線で面を埋める'},
      {n: 123, note: '基準方位を回し、離れていても同じ色に変わる斜面を探す。', style: '斜面の方位を示す地図', principle: '最急降下方向の色相への変換', composition: '色環を手掛かりに、同じ向きの斜面を色で結ぶ'},
      {n: 1521, note: '視点が動くと、さっきまで見えた稜線が前の山に遮られる所を追う。', style: '線で描いた山岳模型', principle: '各列の最高点を使った隠線処理', composition: '手前の峰の上に遠い山の輪郭だけを重ねる'},
      {n: 126, note: '集水格子数を増やし、最後まで水路として残る線を探す。', style: '流域を描く水路網', principle: '下流への集積と集水量による選別', composition: '細い支流を谷沿いの太い本流へ集める'}
    ]
  },
  {
    id: 'transit-patterns',
    name: 'Transit Patterns',
    title: '移動の流れから街を読む',
    category: '情報',
    blurb: '交わる路線と旅の時間で、離れた地点の関係を描く。',
    intent: '駅、空港、道路を使う人の動きに注目し、同じ街を停車、流量、所要時間から描き分ける。',
    review: '地図では近い二点を結ぶ旅は、実際にはどれくらい長く感じられるか。',
    keywords: ['交通', '運行', '移動', '流量', '経路', '所要時間', '路線図'],
    samples: [966, 1578],
    sections: [
      {title: '動く点と残る線を読み替える', numbers: [552, 651]},
      {title: '集中する場所を目立たせる', numbers: [966, 60]},
      {title: '移動の負担で距離を描き直す', numbers: [1578, 144]}
    ],
    related: [
      {id: 'data-landscapes', reason: '流れの多い道を川の本流に置き換えて眺める'},
      {id: 'organic-order', reason: '動く線が次の通り道を変える仕組みを試す'}
    ],
    studies: [
      {n: 552, note: '停車の割合を増やし、点が集まる駅がどこに現れるか見る。', style: '架空都市の地下鉄路線図', principle: '駅への接近に応じた減速と停止', composition: '折れ曲がる線の上に駅と列車の点を重ねる'},
      {n: 651, note: '駅の数を変え、停車する区間が線のどこで水平になるか確かめる。', style: '上下線の運行ダイヤ', principle: '時刻と位置の対応を傾きで示す方法', composition: '横に時間、縦に駅を置き、上下線を交差させる'},
      {n: 966, note: 'コースの層を増やし、同じ場所を通る機体を高さで見分ける。', style: '空港上空の待機経路', principle: '高度ごとに分かれた周回運動', composition: '重なる長円の上に機体を配置する'},
      {n: 60, note: '一つの出発地を選び、太い経路に向かう光点を追う。', style: '拠点をつなぐ流動図', principle: '流量を線幅に、出発地を色に変換', composition: '離れた点を向きのある曲線で結ぶ'},
      {n: 1578, note: '同じ時間がたったとき、どの帯の端が一番遠くへ届くかを比べる。', style: '旅の進み方の比較図', principle: '移動速度の違いによる到達距離の差', composition: '速度の違う帯を並べて終点のずれを示す'},
      {n: 144, note: '変形率を上げ、出発地から見て対岸の交差点がどれだけ遠ざかるかを見る。', style: '道路距離で伸びる地図', principle: '方位を保ったまま半径を道路距離へ補間', composition: '出発地を中心に置き、距離の輪を重ねる'}
    ]
  },
  {
    id: 'living-type',
    name: 'Living Type',
    title: '文字の並びで読む速さを変える',
    category: '情報',
    blurb: '行の位置や大きさをずらし、文章と図形を往復させる。',
    intent: '字を一つずつ読む視線と、文のまとまりを一度に見る視線を、紙面の中で切り替える。',
    review: '文字を追っていた目が、いつ字形を一つの模様として見始めるか。',
    keywords: ['タイポグラフィ', '文字組み', '行間', '編集', '活字', '読書', '文字のリズム'],
    samples: [783, 789],
    sections: [
      {title: '揃えた位置から読み始める', numbers: [786, 105]},
      {title: 'まっすぐな行を曲げる', numbers: [783, 99]},
      {title: '字形の一部と全体を切り替える', numbers: [789, 156]}
    ],
    related: [
      {id: 'festive-excess', reason: '文字の反復で生まれた賑わいを、色と光の動きに移す'},
      {id: 'optical-tension', reason: '文字の内と外が入れ替わる境目を探す'}
    ],
    studies: [
      {n: 786, note: '一列の枚数を変え、番号を追う目がいつ紙の列全体に移るか試す。', style: '印刷所の試し刷り', principle: '隣り合う列の逆方向の移動', composition: '番号と図形を持つ小さな紙を格子に並べる'},
      {n: 105, note: '語を一つ選び、揃った中心から左右へ読み進めて文脈を比べる。', style: '用例を集めた索引', principle: '共通語を基準にした前後の整列', composition: '中心の一列を固定し、異なる文を左右に展開する'},
      {n: 783, note: '回る文字列のうち、どの高さで一行を続けて読めるか探す。', style: '輪転機を巡る活字', principle: '曲面の奥へ向かう字高の圧縮', composition: '円筒の表面に行を巻き付ける'},
      {n: 99, note: '振幅を下げ、波の輪郭よりも先に文の意味が入ってくる所を探す。', style: '波に沿った文字組み', principle: '曲線に合わせた文字の傾きと変位', composition: '波打つ行を上下へ繰り返す'},
      {n: 789, note: '短冊の数を増やし、上下のどちらの文字が先に読めるか試す。', style: '短冊状の活字', principle: '細分化した字形の位置ずらし', composition: '上下の文字の細い帯を交互につなぐ'},
      {n: 156, note: '内側の字を大きくし、外側の字形と中の言葉が両方読める大きさを探す。', style: '文字でつくる見出し', principle: '大小二つの尺度での字形認識', composition: '大きな字の輪郭の内側に小さな語を敷く'}
    ]
  },
  {
    id: 'calendar-forms',
    name: 'Calendar Forms',
    title: '時間に目盛りを与える',
    category: '情報',
    blurb: '影、枠、年輪を単位にして、過ぎた時間を数える。',
    intent: '連続する変化に、同じ間隔で戻ってくる印を置く。一日、一周、一区間を比べられる形にする。',
    review: '何を一つと数えるかを変えると、昨日と今日の違いがどこに見えるか。',
    keywords: ['暦', 'カレンダー', '日付', '時計', '時間軸', '目盛り', '周期'],
    samples: [645, 642],
    sections: [
      {title: '一日を位置で示す', numbers: [639, 1581]},
      {title: '同じ幅の枠で時間を切る', numbers: [645, 120]},
      {title: '一周ごとに前の周期を残す', numbers: [642, 1587]}
    ],
    related: [
      {id: 'parting-gestures', reason: '目盛りを外し、一枚の葉が去るまでの長さを感じ取る'},
      {id: 'temporal-echoes', reason: '時間を枠に分けず、一枚の絵に重ねて読む'}
    ],
    studies: [
      {n: 639, note: '柱の高さを変え、影の向きと長さのどちらで時刻を読めるか考える。', style: '陽の移動を示す日時計', principle: '光源と反対側への影の投影', composition: '柱の足元を中心に影を回す'},
      {n: 1581, note: '隣り合う二周の同じ角度を見て、日をまたいで揃う印を探す。', style: '一日一周の暦', principle: '日ごとの周期を角度に対応させる方法', composition: '螺旋の隣の周に翌日の目盛りを並べる'},
      {n: 645, note: '段を増やし、一つの基準線を同時に通る目盛りを待つ。', style: '速さの違う時尺', principle: '固定した位置を通る頻度の比較', composition: '横に流れる目盛りを一本の基準線で横切る'},
      {n: 120, note: '列と行の数を変え、同じ時間内に長く進んだ枠を探す。', style: '軌跡を並べた連続図', principle: '等時間分割と共通縮尺', composition: '同じ位置の枠を左上から右下へ時系列に並べる'},
      {n: 642, note: '巻き数を増やし、外から中心までの間に長い目盛りが何度現れるか数える。', style: '巻き込まれる時計の目盛り', principle: '等間隔の印による経過時間の分節', composition: '外周から中心に向かう線上に長短の目盛りを打つ'},
      {n: 1587, note: '同じ方角の輪を内側から読み、振れ幅が大きかった周を探す。', style: '波形でできた年輪', principle: '一周期ごとの振幅の記録', composition: '中心を共有する輪を外側へ順に重ねる'}
    ]
  }
];

// Museum records anchor the captions. The suggested looking exercises are editorial.
export const referencesC = {
  'uneasy-stillness': {
    artist: 'エドワード・ホッパー', work: 'House by the Railroad', year: '1925年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/78330',
    context: '1920年代のアメリカで、ホッパーは古いヴィクトリア様式の邸宅とその前を横切る鉄道を描いた。線路が家の足元を隠すことで、午後の光を浴びた窓にどんな気配が生まれるかを見る。'
  },
  'festive-excess': {
    artist: '歌川広重', work: '名所江戸百景　両国花火', year: '1858年',
    source: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/37093',
    context: '幕末の江戸を描いた錦絵の連作で、広重は両国橋に集まる人々と川面の舟を夜空の下に置いた。花火の一瞬の光と、画面の下を埋める小さな明かりの数を見比べる。'
  },
  'retro-futures': {
    artist: 'ヒュー・フェリス', work: 'The Metropolis of Tomorrow', year: '1929年',
    source: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/697342',
    context: '建築家フェリスは1929年の著書で明日の大都市を絵と文で構想した。図版「The Art Center」の建物を下から見上げ、当時の人が思い描いた未来の大きさを想像する。'
  },
  'parting-gestures': {
    artist: '葛飾北斎', work: '冨嶽三十六景　駿州江尻', year: '1830–1832年頃',
    source: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/55735',
    context: '江戸時代の富士の名所絵で、北斎は東海道を行く旅人を突風が襲う一瞬を切り取った。飛び散る紙を追ったあと、動かず遠くに残る富士の線へ戻ってみる。'
  },
  'restful-drift': {
    artist: 'クロード・モネ', work: 'Water Lilies', year: '1914–1926年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/80220',
    context: '晩年のモネはジヴェルニーの池を、鑑賞者を包み込むほどの大画面に繰り返し描いた。水面に浮かぶ花から映り込んだ景色へ、視線の深さだけを動かしてみる。'
  },
  'playful-anticipation': {
    artist: 'アレクサンダー・カルダー', work: 'Calder’s Circus', year: '1926–1931年',
    source: 'Whitney Museum of American Art', url: 'https://whitney.org/collection/series/5488',
    context: '1920年代のパリで、カルダーは針金や布で小さな曲芸師や動物をつくり、自ら操って上演した。人形の関節を見て、次の動きがどこから始まるか予想してみる。'
  },
  'dense-notation': {
    artist: 'ピート・モンドリアン', work: 'Broadway Boogie Woogie', year: '1942–1943年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/78682',
    context: 'ニューヨークに移ったモンドリアンは、街の活気とブギウギのリズムを色の連なりに映した。小さな色面を一つずつ見たあと、交差する長い帯だけをたどってみる。'
  },
  'measured-motion': {
    artist: 'エドワード・マイブリッジ', work: 'Attitudes of Animals in Motion', year: '1879年（1881年印画）',
    source: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/700109',
    context: '馬が走るとき四つの蹄が同時に地面を離れるのか、マイブリッジは複数のカメラを並べて調べた。隣同士の像で蹄の位置を比べ、肉眼で追えない動きをどこまで読み取れるか試す。'
  },
  'data-landscapes': {
    artist: 'フェルナンダ・ヴィエガス、マーティン・ワッテンバーグ', work: 'Wind Map', year: '2012年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/163892',
    context: '米国の気象予報データを使い、地表近くの風を線の流れとして描いたデジタル作品。一本の線の向きから、広い範囲にまたがる渦へと視野を広げてみる。'
  },
  'transit-patterns': {
    artist: 'アーロン・コブリン、UCLA Design | Media Arts', work: 'Flight Patterns', year: '2005年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/110268',
    context: '米連邦航空局の飛行データから、北米を行き交う航空機の経路を描いた映像作品。地名を読まずに、線が集まる場所から空港の位置を推測してみる。'
  },
  'living-type': {
    artist: 'フィリッポ・トンマーゾ・マリネッティ', work: 'Les mots en liberté futuristes', year: '1919年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/105575',
    context: 'イタリア未来派のマリネッティが言葉の自由な配置を探った本には、四枚の折り込み図版がある。見開きを絵として眺めたときと文章として追ったとき、最初に目に入る文字を比べる。'
  },
  'calendar-forms': {
    artist: '河原温', work: 'APR. 24, 1990', year: '1990年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/79067',
    context: '河原温は1966年に始めた《Today》シリーズで、制作したその日の日付を手で描いた。日付だけの画面と、箱に収めた同じ日の新聞で、一日の伝わり方がどう違うか考える。'
  },
  'microcosmos': {
    artist: 'ウィルソン・アルウィン・ベントレー', work: '[Snow Crystal]', year: '1910年頃',
    source: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/286768',
    context: '顕微鏡と蛇腹式カメラをつないだベントレーは、半世紀以上にわたって雪の結晶の形を記録した。大きな六角形を見つけたあと、一本の枝の中で繰り返される分岐へ目を移す。'
  },
  'controlled-collapse': {
    artist: 'ジャン・ティンゲリー', work: 'Fragment from Homage to New York', year: '1960年',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/81174',
    context: '1960年にニューヨーク近代美術館で作動した、自らを壊す機械彫刻の断片。残った車輪や部品の位置から、動きがどこでつながり、どこで途切れたのか想像する。'
  },
  'atmospheric-light': {
    artist: 'J・M・W・ターナー', work: 'Rain, Steam, and Speed – The Great Western Railway', year: '1844年',
    source: 'The National Gallery, London', url: 'https://www.nationalgallery.org.uk/paintings/joseph-mallord-william-turner-rain-steam-and-speed-the-great-western-railway',
    context: '鉄道が広がる時代、ターナーは雨の中で橋を渡り、こちらへ迫る蒸気機関車を描いた。機関車の黒い塊から遠くへ視線を送り、橋の輪郭がどこで空気に溶け込むか探す。'
  },
  'mechanical-poetry': {
    artist: 'マルセル・デュシャン', work: 'Bicycle Wheel', year: '1951年（1913年の原作に基づく第3作）',
    source: 'The Museum of Modern Art', url: 'https://www.moma.org/collection/works/81631',
    context: 'デュシャンは「レディメイド」と名付ける以前の1913年に、腰掛けの上に自転車の車輪を取り付けた。止まった脚と回る輪を見比べ、一本のスポークが同じ位置へ戻る拍を想像する。'
  }
};
