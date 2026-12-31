import { webglStudies } from './groups/webgl-studies.js';
import { webglStudies2 } from './groups/webgl-studies-2.js';
import { webglStudies3 } from './groups/webgl-studies-3.js';
import { webglStudies4 } from './groups/webgl-studies-4.js';
import { webglStudies5 } from './groups/webgl-studies-5.js';

// Ordered to match the public catalog. A transformed study inherits its
// source's coverage functions, evaluated at the transformed coordinates.
export const atlasGlBatches=[webglStudies,webglStudies2,webglStudies3,webglStudies4,webglStudies5];

// Study number and slot names | expression at the end of main | optional
// location inside a loop/branch | expression to capture local coverage there.
// Two-slot rows use a scalar as the coverage of the second slot. All values
// come from geometry, particle contributions or the uncolored field.
const atlasGlMasks=`
973 地色 内側 輪郭|arPair(step(d,0.));arLayer(2,1.-smoothstep(0.,B,abs(d)))
974 背景 トーラス|float(s<8.)|col=pal(q.x|arShade=.15+.85*l
975 背景 立方体|float(hit)|col=pal(q.x|arShade=.2+.8*max(0.,dot(n,normalize(vec3(.5,.7,1.))))
976 背景 カプセル|float(hit)|col=hit|if(hit)arShade=.35+.65*clamp(1.-s*.18,0.,1.)
977 背景 球の群れ|float(hit)|col=hit|if(hit)arShade=.2+.8*max(0.,dot(n,normalize(vec3(.5,.7,1.))))
978 背景 球殻 切り口|if(hit){arW=vec4(0.,1.,0.,0.);arLayer(2,smoothstep(.314,.319,q.y));arShade=.35+.65*max(0.,dot(normalize(q),normalize(vec3(.5,.8,1.))));}
979 背景 左の立方体 右の立方体|if(hit){arSplit(1.,idx);arShade=.4+.6*max(0.,dot(normalize(v),normalize(vec3(.5,.8,1.))));}
980 背景 十字の表面|float(hit)|col=hit|if(hit)arShade=.2+.8*max(0.,dot(n,normalize(vec3(.5,.7,1.))))
981 球の陰 球の光|hit?max(0.,dot(normalize(n),normalize(vec3(.4,.7,1.)))):0.|col=hit|arShade=hit?exp(-s*.15):.18
982 背景 楕円体|float(hit)|col=hit|if(hit)arShade=.2+.8*max(dot(n,normalize(vec3(.4,.6,1.))),0.)
983 背景 円柱の側面 円柱の底面|if(hit){arSplit(1.,smoothstep(B-.01,B+.015,abs(q.y)));arShade=.4+.6*clamp(1.-s*.19,0.,1.);}
984 背景 左の球 右の球|if(hit){arSplit(1.,smoothstep(-B*.5,B*.5,q.x));arShade=.45+.55*clamp(1.-s*.19,0.,1.);}
985 帯の地 等値線|l
986 場の地 境界線|exp(-l*12.)
987 鞍の谷 鞍の峰 等値線|arPair(smoothstep(-.15,.15,v));arLayer(2,l)
988 背景 距離の輪|exp(-abs(sin(d*B))*18.)
989 セル境界 セルの面|smoothstep(0.,.055,d2-d)|col=pal(hash(win))|arShade=.63+.37*hash(win)
990 場の地 等値線|l
991 背景 六方向の輪|exp(-abs(sin(v*B))*19.)
992 セル境界 セルの面|smoothstep(0.,.075,d2-d)|col=pal(hash(win))|arShade=.63+.37*hash(win)
993 背景 第1の境界 第2の境界|arSet(x,y,0.)
994 場の地 距離の等値線|exp(-abs(sin(d*18.))*14.)
995 背景 渦線|exp(-abs(sin(v*B))*14.)
996 背景 干渉の節|exp(-abs(v)*35.)
997 反復上限 早い発散 遅い発散|arSplit(float(n<B-1.),smoothstep(2.,18.,n))
998 入れ子の面 枠線|edge
999 反復上限 早い発散 遅い発散|arSplit(float(n<B-1.),smoothstep(2.,18.,n))
1000 正の実根 上側の根 下側の根|arW=vec4(z.x>0.?vec3(1,0,0):z.y>0.?vec3(0,1,0):vec3(0,0,1),0.);arShade=.3+.7/(1.+n*.09)
1001 タイルの面 目地|exp(-d*25.)
1002 背景 格子線 交点|arSplit(min(s,1.),clamp(s-1.,0.,1.))
1003 背景 折れ線|exp(-d*90.)
1004 タイルの面 境界線|exp(-d*22.)
1005 背景 残った縞|m*(1.-smoothstep(B,B+.02,abs(p.y)))
1006 空隙 三角形|m
1007 空隙 カーペット|m
1009 渦の谷 渦の斜面 渦の峰|arRamp(f)
1010 谷 尾根|smoothstep(.12,.9,v)
1011 腐食した縁 セルの面|smoothstep(.015,.10,d2-d)
1012 細かな谷 重なる峰|sqrt(v)
1013 筋の谷 筋の峰|smoothstep(.15,.85,v)
1014 下層 上層|k|col=pal(k)|arShade=.65+.35*b
1015 空洞 石の表面|m|col=mix|arShade=mix(1.,.65+.35*n,m)
1016 気孔 スポンジ|mask|col=mix|arShade=mix(1.,.5+.5*d,mask)
1017 地色 斑点|1.-smoothstep(r,r+.025,length(f-c))
1021 背景 球面 縁の反射 ハイライト||col=mix|arSplit(1.,f);arLayer(3,s)
1022 素地 微小面の反射|spec
1023 素地 反射の帯|s
1024 金属地 研磨の反射|h|col=vec3(.28|arShade=.5+.5*n
1025 透過面 反射面|f
1026 遮蔽部 照らされた面|smoothstep(0.,B,d)
1027 干渉の谷 干渉の峰|.5+.5*cos(d*5.4+t)
1029 入射光 吸収層|1.-exp(-A*d)
1031 背景 偏光の縞|v
1032 地色 反射点|s*exp(-dot(f,f)*35.)
1033 背景 波面 重なり|arSplit(min(1.,v*1.4),smoothstep(.55,1.35,v))
1034 位相の起点 3分の1周 3分の2周|arCycle(a/TAU*B)
1035 地色 移動する波面|min(v,1.)
1036 背景 波の谷 波の山|arSplit(env*(.22+.78*abs(w)),w*.5+.5)
1037 背景 進行波面|l
1038 波の谷 波の節 波の山|arWave(w)
1039 波の谷 波の節 波の山|arWave(v*.5)
1040 負の腹 正の腹 節線|arPair(.5+.5*v);arLayer(2,node)
1041 波の谷 波の節 波の山|arWave(v)
1043 波の谷 波の節 波の山|arWave(v)
1045 背景 左の粒子群 右の粒子群||col+=mix|arDot(exp(-dot(p-q,p-q)*1800.),s)
1046 背景 内側の粒子 外側の粒子||col+=pal|arDot(exp(-dot(p-q,p-q)*1850.),r/.72)
1047 背景 小さな粒 大きな粒||col+=pal|arDot(exp(-dot(p-q,p-q)/(r*r)),smoothstep(.009,.03,r))
1048 背景 粒子|v
1049 背景 内周の粒 外周の粒||col+=pal|arDot(exp(-dot(p-q,p-q)*1800.),smoothstep(.35,.8,r))
1050 格子の地 回転する点|exp(-dot(f-q,f-q)*95.)
1051 背景 渦の中心 渦の外周||col+=pal|arDot(exp(-dot(p-q,p-q)/.00045)*.7,r)
1052 背景 中心の粒 外周の粒||col+=pal|arDot(exp(-dot(p-q,p-q)*1800.),r/.9)
1053 背景 分裂する粒||col+=pal|arDot(exp(-dot(p-q,p-q)*2200.)*.55,0.)
1054 背景 左の渦 右の渦||col+=pal|arDot(exp(-dot(p-q,p-q)*1800.),s*.5+.5)
1056 セルの地 巡回する粒|exp(-dot(f-c,f-c)*90.)
1057 背景 円柱の明るい升 円柱の暗い升||col=pal(floor|arSplit(1.,1.-abs(a-b));arShade=.35+.65*z
1058 背景 正投影の線 透視投影の線|arSplit(exp(-d*135.),side)
1059 背景 奥側の線 手前の線|arSplit(exp(-d*80.),shade)
1060 背景 下の断面 上の断面|arSplit(exp(-d*95.),id)
1061 背景 経線 緯線||col=pal(a/TAU|arSet(exp(-abs(sin(a*A*.5))*16.),exp(-abs(sin(b*A))*16.),0.);arShade=.45+.55*n.z
1062 背景 底の輪 頂の輪|arSplit(exp(-d*100.),id)
1063 深度面 目盛|l|col=vec3(exp|arShade=.1+.9*exp(-k*.5)
1064 壁 格子線|exp(-d*16.)*smoothstep(.025,.16,r)
1065 背景 球面 経線 緯線||col=pal(u+|arW=vec4(0.,1.,0.,0.);arLayer(2,exp(-abs(sin(u*A*PI))*16.));arLayer(3,exp(-abs(sin(w*B*PI))*16.));arShade=.25+.75*max(0.,dot(n,normalize(vec3(-.5,.7,1.))))
1066 壁の升 縞の升|v|col=pal(q.y|arShade=smoothstep(.04,.7,r)
1068 背景 点格子||col+=pal|arDot(exp(-dot(p-v,p-v)*1900.)*.65,0.)
1069 背景 軌道 連続する点 段階的に動く点|arPair(exp(-abs(length(q)-.36)*65.));arLayer(2+int(side),exp(-d*d/.018))
1070 背景 明滅する点|1.-smoothstep(r-.02,r+.02,length(f))
1071 背景 寿命のある画素|v*(1.-smoothstep(.32,.48,max(abs(f.x),abs(f.y))))
1072 背景 軌道 移動する点|arPair(exp(-abs(length(p)-.65)*55.));arLayer(2,exp(-d*d*170.))
1073 背景 時差のある点|exp(-dot(f-c,f-c)*60.)*m
1074 背景 文字盤の円 時計の針|arPair(exp(-r*65.));arLayer(2,exp(-d*60.))
1075 窓の地 動く点|shape
1079 帯の谷 帯の中心 帯の峰|arWave(v)
1080 縦波 横波|s|col=mix|arShade=.3+.7*(.5+.5*mix(a,b,s))
1081 背景 円の前半 円の後半|arSplit(exp(-d*110.),idx/A)
1082 地色 楕円の輪|exp(-d*18.)
1083 地色 卵形線|exp(-abs(v-B)*75.)
1084 地色 8の字の線|1.-smoothstep(B,B+.008,abs(v))
1085 地色 ネフロイドの線|1.-smoothstep(B,B+.004,d)
1086 地色 放物線の接線|exp(-d*115.)
1087 地色 コクレオイドの線|exp(-d*100.)
1088 地色 リマソンの線|exp(-d*100.)
1089 地色 円錐曲線|exp(-d*95.)*step(.001,z)
1090 地色 内側の曲線 外側の曲線|arSplit(exp(-d*100.),k)
1091 地色 焦点を囲む楕円|exp(-abs(sin(d*B))*18.)
1092 背景 渦の中心 渦の外側|arSplit(exp(-d*105.),length(p)/B)
1093 升目 格子線|exp(-d*22.)
1094 地色 反転した格子|exp(-d*16.)*smoothstep(.04,.15,length(p))
1095 背景 同心円 放射線|arSet(exp(-u*24.),exp(-v*24.),0.)
1096 地色 星形の線|exp(-abs(d)*50.)
1097 目地 菱形の面|smoothstep(.015,.07,d)
1098 目地 回転する升|1.-smoothstep(.31,.34,d)
1099 地色 花弁の輪郭|l
1100 背景 星形の面 星形の縁|arPair(1.-smoothstep(-.01,.01,d));arLayer(2,exp(-abs(d)*40.))
1102 地色 三角格子|1.-smoothstep(B,B+.03,d)
1103 背景 大きな輪 隙間の輪|arSet(exp(-a*85.),exp(-b*85.),0.)
1104 偶数の升 奇数の升|v*.36
1105 石の地 石目|pow(.5+.5*v,2.5)
1106 地色 渦の帯|pow(.5+.5*z,1.8)
1107 地色 菌糸|l
1108 地色 経糸 緯糸|arSplit(v*(1.-B*hash(id)),over)
1109 背景 気泡の中 気泡の縁|arPair(step(d,r));arLayer(2,e)
1110 地色 第1の繊維 第2の繊維|arSplit(v,step(a,b))
1112 紙の地 主繊維 斜めの繊維|arSet(.35*a,.1*b,0.)
1115 地色 経糸 緯糸|arSplit(v,m)
1116 地割れ 地表|smoothstep(.01,.12,d2-d)
1117 流れの谷 流れの峰|smoothstep(.15,.85,v)
1118 負の渦 回転の境 正の渦|arWave(v)
1119 背景 密度の峰|min(1.,v*.65)
1120 背景 拡散核|clamp(v*.12,0.,1.)
1121 遠方 反発源|min(v,1.)
1122 負の場 正の場 等値線|arPair(smoothstep(-1.,1.,v));arLayer(2,exp(-abs(sin(v*B))*14.))
1123 背景 回転する流線|l*min(1.,s+.1)
1124 相殺域 負の場 正の場|arWave(v)
1125 背景 障壁の等値線|exp(-abs(sin(v*12.))*15.)
1126 背景 放射線|exp(-d*80.)
1128 背景 渦の等値線|exp(-abs(sin(v*B))*16.)
1129 第1頂点 第2頂点 第3頂点|arW=max(vec4(w0,w1,w2,0.),0.)
1130 色相の始点 色相の終点|u
1131 第1の位相 第2の位相 第3の位相|arW=vec4(c,0.)
1132 左の背景 右の背景 中央の見本|arPair(side);arLayer(2,m)
1133 第1の色軸 第2の色軸 第3の色軸|arW=vec4(max(vec3(.5+q.x*.45+q.y*.3,.5-q.x*.45+q.y*.3,.5-q.y*.6),0.),0.)
1134 第1の色源 第2の色源 第3の色源|arW/=n|c+=pal|arW[i]=w
1135 赤の応答 緑の応答 青の応答|arW=vec4(pow(max(c,.001),vec3(A,1.,B)),0.)
1136 周期の起点 3分の1周 3分の2周|arCycle(v)
1137 左の背景 右の背景 中央の見本|arPair(side);arLayer(2,box)
1138 曲線の下端 曲線の上端|s
1139 非選択の帯 選択した帯|m
1140 段の手前 段の先|m
1141 水中 集光線|v
1142 大気 霧 光源|arPair(fog);arLayer(2,fog*l)
1143 霧 光の筋|v*1.5
1144 夜空 下の光帯 上の光帯||col+=pal|arDot(v*.27,k/max(1.,A-1.))
1145 入射光 偶数層 奇数層||col*=exp(-pal|arDot(v*B*.3,mod(k,2.))
1146 背景 第1の光芒 第2の光芒 第3の光芒|arSet(v.r*exp(-r*2.),v.g*exp(-r*2.),v.b*exp(-r*2.))
1147 背景 内側の輪 外側の輪||col+=pal|arDot(exp(-pow((r-k*.9)/B,2.))*.42*(1.-k*.6),k)
1148 背景 光の中心 光芒|arSet(core,ray*.8,0.)
1150 大気 太陽|sun
1151 すりガラスの谷 すりガラスの峰|v/8.
1152 遮蔽部 光の斑点|exp(-r*r/B)*smoothstep(.3,.64,n)
1156 ノイズの谷 ノイズの峰|smoothstep(.1,.8,f)
1157 地表 尾根 谷|arSet(r,g,0.)
1163 背景 アーチ左端 アーチ右端||col+=pal|arDot(exp(-dot(p-q,p-q)*1800.),u)
1166 地色 円群の輪郭|exp(-d*24.)
1167 地色 トロコイドの線|exp(-d*100.)
1168 地色 中心の葉 外側の葉||col+=pal|arDot(exp(-dot(p-q,p-q)*1300.),r/.9)
1171 負の場 正の場 等値線|arPair(smoothstep(-1.,1.,v));arLayer(2,l)
1174 地色 曲面の勾配|v
1176 地色 井戸の等値線|exp(-abs(sin(v*15.))*13.)
1178 地色 軌跡|exp(-d*105.)
1183 背景 反射波 反射面の境|arPair(m*(.2+.8*abs(v)*.5));arLayer(2,exp(-abs(p.x-B)*70.))
1184 地色 密度の尾根|min(v*.6,1.)
1185 夜空 遠い星 近い星||col+=pal|arDot(exp(-d*d*200.)*z*z,z)
1186 背景 軌道上の粒 離れる粒||col+=pal|arDot(exp(-dot(p-q,p-q)*1700.)*(1.-u),u)
1187 背景 流出する粒 流入する粒||col+=mix|arDot(exp(-dot(p-q,p-q)*1700.),s)
1188 夜空 星 星を結ぶ線||col+=pal|arDot(exp(-dot(p-a,p-a)*1900.),0.)
1192 領域の境 領域の面|smoothstep(0.,.065,d2-d)|col=pal(hash(id))|arShade=.4+.6*exp(-d*2.)
1195 格子の谷 格子の峰|v
1196 地色 結晶|v
1197 無彩色の中心 色相環|s|col=mix|arShade=1.-smoothstep(.9,1.4,length(p))
1198 中性色 原色|s
1205 背景 手前の点 奥の点||col+=pal|arDot(exp(-d*d/.00035)*(.4+.6*(.5-q.z*.5/B)),.5+.5*q.z/B)
1206 背景 吊り橋の曲線|exp(-d*115.)
1207 背景 正四面体の稜線|exp(-d*130.)
1208 背景 鞍の下側 鞍の上側||col+=pal|arDot(exp(-dot(p-v,p-v)*1800.)*.65,smoothstep(-.5,.5,q.y))
1209 背景 浮遊粒子||col+=pal|arDot(exp(-d*d/.00045),0.)
1210 背景 振動する粒子||col+=pal|arDot(exp(-dot(p-q,p-q)*1800.),0.)
1211 背景 偶数列の点 奇数列の点|arSplit(exp(-dot(f-q,f-q)*65.),s*.5+.5)
1214 画面の地 網点|1.-smoothstep(r-.025,r+.025,d)
1216 空 重なる雲||col=mix(col|arLayer(1,m)
1217 背景 霧の粒|clamp(v+(n-.5)*B,0.,1.)
1218 最低段 中段 最高段|arRamp(f)
1219 下の段階 上の段階|q
1220 通常域 クリップ領域|m*B
1222 背景 雨筋|exp(-d*35.)
1228 地色 飛沫|1.-smoothstep(0.,.035,d)
1230 低温域 中温域 高温域|arRamp(v)
1232 素地 鏡面反射|s|col=vec3(.025|arShade=mix(.3+.7*d,1.,s)
1233 背景 結晶面 反射|arSplit(1.-smoothstep(.7,.8,r),f)
1235 背景 点光源|1.-exp(-v)
1238 背景 渦の軌跡|exp(-abs(v)*14.)*smoothstep(.02,.12,r)
1240 背景 内側の軌道粒子 外側の軌道粒子||col+=pal|arDot(v*.65,smoothstep(.15,.95,r))
1246 背景 下段の軌跡 中段の軌跡 上段の軌跡||col+=pal|arAdd(i+1,exp(-dot(p-q,p-q)*350.)*(1.-h/18.)*.5)
1254 模様の谷 模様の境 模様の峰|arWave(v)
1255 背景 多角形の辺|1.-smoothstep(.07,.25,v)
1262 背景 曲線|exp(-d*110.)
1263 タイルの地 円弧|1.-smoothstep(B,B+.025,d)
1274 地色 矢の軸 矢じり|arSet(exp(-shaft*100.),exp(-head*100.),0.)
1276 場の地 等値線|l
1282 ノイズの谷 ノイズの峰|.5+n*B*.5
1284 背景 群れの点|exp(-d*d*25.)
1287 地色 霜の枝|branch*(.2+.8*n)
1288 下の段丘 上の段丘 段の境|arPair(k);arLayer(2,edge)
1290 背景 ローズ窓の弦|exp(-d*130.)
1295 黒い粒 中間の粒 白い粒|arW=vec4(v<.39?vec3(1,0,0):v<.60?vec3(0,1,0):vec3(0,0,1),0.);arShade=.72+.28*b
1307 背景 球面 断面の地 断面の縞||col=pal(z*|arW=vec4(0.,1.,0.,0.);arShade=l;if(p.x>cut){arW=vec4(0.,0.,1.,0.);arLayer(3,.5+.5*sin(z*25.));arShade=1.;}
1308 背景 双曲面の線|exp(-d*110.)
1311 第1の色相 第2の色相 第3の色相|arW=vec4(.5+.5*v,0.)
1313 基準の升 補色の升|m|col=pal(h)|arShade=.7+.3*cos(length(p)*2.)
1314 暖色 中性色 寒色|arRamp(k)
1315 第1のインク 第2のインク|m
1317 元の帯 反転する帯|step(A,v)
1328 紙の地 版1 版2 版3|arSet(ink.r,ink.g,ink.b)
1329 インクの影 中間インク 紙の地|arRamp(v<B?.5*v/max(B,.001):.5+.5*(v-B)/max(.001,1.-B))
1330 色相の起点 3分の1周 3分の2周|arCycle(h)
1339 背景 虹彩 外縁|arPair(m*f);arLayer(2,exp(-abs(r-.78)*25.))
1340 背景 鏡面の谷 鏡面の峰||col=pal(f*|arSplit(1.,f);arShade=.4+.6*abs(v.z)
1342 背景 走査線 格子 外縁|arSet(mask*(.15+B*scan*.5),mask*grid*.18,rim*.9)
1343 地色 偶数層 奇数層||col*=mix(vec3(1.)|arLayer(1+i%2,m*B)
1344 背景 球の陰 照らされた面||col=vec3(.85|arSplit(1.,max(dot(n,l),0.))
1349 早い発散 遅い発散|smoothstep(2.,22.,n)
1350 背景 立体の稜線|exp(-d*140.)
1351 背景 メビウス帯の線|exp(-d*125.)
1352 空 地平線 海面 波頭|if(p.y>=-.025)arPair(exp(-abs(p.y)*4.))|col=vec3(.015,.14|arW=vec4(0.,0.,1.,0.);arLayer(3,h*B*smoothstep(.03,.3,-p.y))
1354 空 地平線 格子線||col=vec3(.015,.027|arPair(exp(-abs(p.y)*5.))
1358 背景 噴き出す粒 落下する粒||col+=pal|arDot(exp(-d*d/.00055)*(1.-life),smoothstep(.35,.65,life))
1359 夜空 渦の腕 銀河の核|arLayer(2,exp(-dot(p,p)*36.))|col+=pal|arDot(exp(-dot(p-q,p-q)/.00032)*(.4+.6*(1.-r)),0.)
1360 空 遠くの雪 近くの雪||col+=vec3(.72|arDot(exp(-dot(p-q,p-q)/(.0002+.0009*z*z))*z,smoothstep(.25,1.,z))
1361 背景 右上がりの流れ 右下がりの流れ||col+=mix|arDot(exp(-dot(p-q,p-q)*2200.),1.-s)
1364 背景 格子点|exp(-d*d*45.)
1367 背景 発生した火花 消える火花||col+=vec3(1.,.45|arDot(exp(-d*d*1800.)*pow(1.-u,2.),u)
1368 背景 円環の粒子||col+=pal|arDot(exp(-dot(p-q,p-q)*1850.),0.)
`.trim().split('\n');

// Independent layers and cutouts of the compound studies. Use the original
// signal (e.g. labL for thresholding), not the luminance of the new color.
const atlasGlOverlays=new Map([
  ['細粒と粗粒の色層',['細粒','labN*.38']],
  ['確率的な濃淡間引き',['抜けた点','1.-step(labN,.20+.80*labL)']],
  ['場と座標グリッドの合成',['座標線','labM']],
  ['深度目盛のスクリーン合成',['目盛線','labM']],
  ['明度境界の等値線',['等値線','labM']],
  ['場の階調境界強調',['等値線','exp(-abs(sin(labL*PI*6.))*17.)']],
  ['円弧帯のくり抜き',['帯の外','1.-smoothstep(.22,.29,labR)*(1.-smoothstep(.85,.93,labR))']],
  ['斜め帯の境界ゲート',['斜めの帯','1.-smoothstep(.12,.22,labX)']],
  ['多角形クリッピング',['多角形の外','smoothstep(.72,.75,labD)']],
  ['空間確率による点群選別',['除外した区画','1.-step(.25+.17*sin(t*.5),labN)']],
  ['回転帯による粒子選別',['帯の外','smoothstep(.35,.43,abs(labQ.y))']],
  ['可変絞りの形状',['絞りの外','smoothstep(labI-.03,labI+.03,labR)']],
  ['移動する円形粒子窓',['窓の外','smoothstep(.55,.72,labD)']],
  ['空間寿命窓',['窓の外','1.-smoothstep(.1,.77,labW)']],
  ['断面視野の輪郭窓',['窓の外','smoothstep(0.,.025,max(labD,labR))']],
  ['粒状閾値の輪郭侵食',['浸食した部分','1.-smoothstep(.23,.4,labL+.25*labN)']]
]);

const atlasGlPlans=(()=>{
  const rows=atlasGlBatches.flat().flatMap(g=>g.rows);
  const masks=new Map(atlasGlMasks.map(line=>{
    const [head,code,at,capture]=line.split('|'),[n,...roles]=head.split(' ');
    const name=rows[n-973].label.split(' × ')[0];
    return [name,{id:Number(n),roles,code,at,capture}];
  }));
  return rows.map(({label})=>{
    const [name,op]=label.split(' × ');
    const def=masks.get(name),layer=atlasGlOverlays.get(op);
    const labels=layer?[...def.roles,layer[0]]:def.roles;
    return {def,op,labels,overlay:layer?.[1]};
  });
})();

export function glRoles(n){
  return atlasGlPlans[n-973]?.labels.slice()??[];
}

// Form the coverage vector from the distance, phase or local primitive.
// arW.x is the background until a surface, line or point contributes.
// Unselected roles have alpha 0 and retain the original graded image.
const atlasGlCoverage=`
uniform vec4 atlasRole[5];
vec4 arW=vec4(1.,0.,0.,0.);
float arShade=1.;
vec3 arFilter=vec3(1.);
void arSet(float a,float b,float c){
  arW=vec4(max(0.,1.-a-b-c),a,b,c);
}
void arPair(float x){
  arSet(clamp(x,0.,1.),0.,0.);
}
void arSplit(float m,float x){
  float f=clamp(x,0.,1.);
  arSet(m*(1.-f),m*f,0.);
}
void arLayer(int index,float x){
  float a=clamp(x,0.,1.);
  arW*=1.-a;
  arW[index]+=a;
}
void arAdd(int index,float w){
  arW[index]+=w;
  arW.x=max(0.,arW.x-w);
}
void arDot(float w,float f){
  float k=clamp(f,0.,1.);
  arAdd(1,w*(1.-k));
  arAdd(2,w*k);
}
void arRamp(float x){
  float v=2.*clamp(x,0.,1.);
  arW=vec4(max(1.-v,0.),1.-abs(v-1.),max(v-1.,0.),0.);
}
void arWave(float x){
  arRamp(.5+.5*x);
}
void arCycle(float phase){
  vec3 d=abs(fract(vec3(phase)+vec3(.5,1./6.,-1./6.))-.5);
  arW=vec4(max(1.-3.*d,0.),0.);
}
vec3 arLight(vec3 original){
  vec4 weight=arW*vec4(atlasRole[0].a,atlasRole[1].a,atlasRole[2].a,atlasRole[3].a);
  float residual=dot(arW-weight,vec4(1.))/max(dot(arW,vec4(1.)),.001);
  return original*residual+atlasRole[0].rgb*weight.x+atlasRole[1].rgb*weight.y+atlasRole[2].rgb*weight.z+atlasRole[3].rgb*weight.w;
}
vec4 arCompose(float overlay,vec4 extra){
  vec4 w=max(arW,vec4(0.));
  w*=vec4(atlasRole[0].a,atlasRole[1].a,atlasRole[2].a,atlasRole[3].a)/max(1.,dot(w,vec4(1.)));
  vec3 ink=atlasRole[0].rgb*w.x+atlasRole[1].rgb*w.y+atlasRole[2].rgb*w.z+atlasRole[3].rgb*w.w;
  float opacity=dot(w,vec4(1.));
  float over=clamp(overlay,0.,1.);
  float a=opacity*(1.-over)+over*extra.a;
  vec3 rgb=ink*arFilter*arShade*(1.-over)+extra.rgb*over*extra.a;
  return vec4(rgb/max(a,.00001),a);
}
`;

// Keep masks and lighting on the new ink, including when every swatch is set.
const atlasGlFilters=new Map([
  ['分光の周期透過率','.36+.64*labT'],
  ['光源距離の指数フォールオフ','.18+.82*exp(-length(p-labC)*1.65)'],
  ['場の振幅変調窓','.26+.74*abs(cos(p.x*10.+p.y*4.-t*1.3))'],
  ['時間窓の連続フェード','smoothstep(.05,.9,labW)'],
  ['輝度搬送波の位相変調','.28+.72*abs(sin(labL*PI*9.+t*.25))'],
  ['斑状透過マスク','mix(.26,1.,smoothstep(.25,.7,labN))'],
  ['極座標の縞変調','.28+.72*pow(.5+.5*cos(labA*7.+labR*13.-t),1.4)'],
  ['円形場の境界抽出','1.-smoothstep(.66,.72,labR)'],
  ['周辺減光レンズ','exp(-dot(p,p)*.65)'],
  ['波長別吸収層','exp(-labD*vec3(.12,.32,.66))'],
  ['周期シャッター走査','.25+.75*smoothstep(-.12,.15,sin(p.y*29.+t*3.))'],
  ['偏光軸風の角度変調','.15+.85*pow(cos(labA),2.)'],
  ['局所点光照明','.22+.78/(1.+labR*labR*3.5)'],
  ['二色透過フィルタ','mix(vec3(.9,.67,.44),vec3(.49,.74,.98),smoothstep(-.2,.2,p.x+.25*sin(t*.3)))']
]);

// Apply the existing terminal color operator to the ink as well. Retain the
// source signal for thresholds so edits cannot displace the underlying marks.
const atlasGlTerminal=new Set([
  '明度のグレア近似','二重色温度レイヤー','局所ハッシュ彩度ジッタ','指数露出の肩部',
  '色成分の循環混合','色相搬送の明度制御','円形場の境界抽出','色軸回転','輝度保持の彩度波',
  '対数トーン圧縮','明暗別色偏移','明度のシグモイド曲線','RGBの混合行列','ガンマと線形の分割比較',
  '規則閾値ディザ','色階調の乱数量子化','明部のソフト飽和','露出の段階ブラケット'
]);

// Insert coverage code only for an edited study. The source used as the
// GPU program cache key does not change when a swatch is scrubbed.
export function atlasRoleShader(n,source){
  const plan=atlasGlPlans[n-973];
  if(plan.shader)return plan.shader;
  const {def,op,overlay}=plan;
  const {id,at,capture,code,roles}=def;
  let glsl=source.replace('void main()',atlasGlCoverage+'\nvoid main()');
  if(at){
    // Capture loop or branch locals while the primitive is in scope.
    const head=glsl.indexOf('void main()'),index=glsl.indexOf(at,head);
    if(index<0)throw Error('Missing WebGL2 role input for study '+n);
    glsl=glsl.slice(0,index)+capture+';'+glsl.slice(index);
  }
  if(id===1188)glsl=glsl.replace(/col\+=vec3\(\.16,\.37,\.53\)[^;]+;/,'{arDot(exp(-seg(p,a,b)*180.),1.);$&}');
  if(id===1354)glsl=glsl.replace('col+=vec3(.1,.75','arLayer(2,line*exp(p.y*.2)*smoothstep(.02,.17,-p.y));col+=vec3(.1,.75');
  let coverage=code?(roles.length===2?'arPair('+code+');':code+';'):'';
  let compose='arLight(grade(col))';
  // Light in the original studies is added, rather than painted opaquely.
  if(n===1045){
    coverage+='arW.x=1.;';
  }else if(n===1021){
    glsl=glsl.replace('arSplit(1.,f);arLayer(3,s)','arW=vec4(0.,1.-f,f,s)');
  }else if(n===1285){
    coverage='arW=vec4(.48*(1.-f),.48*f,.62*labM,0.);';
  }else{
    if(atlasGlFilters.has(op))coverage+='arFilter=vec3('+atlasGlFilters.get(op)+');';
    const extra=overlay?overlay+',atlasRole['+roles.length+']':'0.,vec4(0.)';
    coverage+='vec4 arInk=arCompose('+extra+');vec3 arRGB=arInk.rgb;';
    if(atlasGlTerminal.has(op)){
      const last=source.match(/\bcol[+*]?=[^;]+;\s*(?=fragColor=)/);
      if(!last)throw Error('Missing WebGL2 filter for study '+n);
      coverage+=last[0].replace(/\bcol\b/g,'arRGB');
    }
    if(op==='色差の符号分離')coverage+='float arX=arRGB.r-arRGB.g,arY=arRGB.b-(arRGB.r+arRGB.g)*.5;arRGB=vec3(.5+.55*arX,.5-.5*arX+.25*arY,.5+.65*arY);';
    compose='mix(grade(col),arRGB,arInk.a)';
  }
  plan.shader=glsl.replace('fragColor=vec4(grade(col),1.);',coverage+'\nfragColor=vec4('+compose+',1.);');
  return plan.shader;
}
