// Evaluate one moving hoop at arbitrary instants, including before frame zero.
// The same time function drives thumbnails, stepping, playback and GIF rendering.
const exposureStudies=[
  ['Light Sculpture','長時間露光の彫刻','光の輪の過去の輪郭を薄く重ねます。移動が遅い部分ほど明るく残ります。','露光を延ばして、輪の通り道に浮かぶ面を探してください。','露光の長さ',154,8,310,0],
  ['Pulse Train','多重ストロボ','一定間隔で光を当て、離れた時点の輪を一枚に写します。','発光間隔を広げると、隣り合う輪が離れます。','発光間隔',19,2,51,1],
  ['Rolling Readout','走査で曲がる輪','横一列ずつ異なる時点の輪を読み出し、一本の光の輪を曲げます。','読み出し時間を短くして元の輪と比べてください。','読み出し時間',142,1,340,2],
  ['Photo Finish','着順写真のスリット','中央の細い縦線を通った光だけを記録します。右端が現在で、横軸が時間です。','記録時間を延ばすと、輪が中央を通過するたびに模様が繰り返されます。','記録時間',560,220,960,3],
  ['Spectral Delay','色ごとの露光ずれ','三つの色で別々の瞬間を写し、光を足し合わせます。','時間差を小さくして色の縁が合う様子を見てください。','色の時間差',12,1,55,0],
  ['Depth of Time','奥行きに並ぶ過去','過去の輪を手前から奥へ送り、遠近法で時間の距離を描きます。','奥行きを深くすると、過去の輪ほど小さく密になります。','奥行き',65,8,130,1],
  ['Trailing Beads','光点の尾','輪に沿って選んだ点ごとに移動の履歴を残します。','光点を減らすと一つの点が描く軌跡を追えます。','光点の数',32,4,70,2],
  ['Time Chords','過去と結ぶ弦','現在と過去の輪で同じ位置にある点を、直線で結びます。','時間差を動かして、弦の交差が作るくびれを探してください。','二つの輪の時間差',91,4,251,0],
  ['Echo Subtraction','差分の残像','二つの時点の輪の内側を重ね、片方だけが覆う領域を切り出します。','時間差を縮めると、速く動いた縁だけが太く残ります。','差分の時間幅',23,1,97,1],
  ['Phase Fan','位相の扇','輪を構成する点が一周かけて異なる時刻をたどり、始点と終点が離れます。','一周の時間を延ばすと、輪の線が折り返して重なります。','一周の時間',276,12,650,3],
  ['Chrono Loom','走査線の編み目','奇数と偶数の走査線に時間差を与えて二つの動きを交互に織り込みます。','帯の幅を細くして、二つの瞬間が一つの像に溶ける境目を探してください。','帯の幅',9,2,48,2],
  ['Afterimage Dial','残像の日時計','輪の軌跡を細い扇形に切り分け、向きを変えながら円周に並べます。','分割を増やして、隣り合う断片がつながる瞬間を観察できます。','分割数',12,3,28,0]
];
export const study_exposure={
  title:'光跡と時間の断面',
  studies:exposureStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['動きの速さ％',100,10,200],['輪の波数',5,2,12]],
    draw:scene=>exposureFrame(id,scene)
  }))
};

function exposureFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,n],art:R,palette:C,d3}){
  const {PI,sin,cos}=Math,T=2*PI,t=frame*speed/100+seed%211;
  const colors=d3.interpolateRgbBasis(C),ink=R?R.bg:'#040817';
  // Precompute translation and tilt once per exposure.
  function pose(time){
    const a=time*.024,x=184*sin(a),y=53*cos(a*1.72);
    const tilt=.78*sin(a*1.31),c=cos(tilt),s=sin(tilt),h=.74+.25*sin(a*1.9);
    return u=>{
      const angle=T*u,r=147+29*cos(n*angle-2*a)+12*sin(3*angle+a);
      const X=r*cos(angle),Y=r*h*sin(angle);
      return [x+X*c-Y*s,y+X*s+Y*c];
    };
  }
  function line(point,count,color,width,alpha){
    g.beginPath();g.strokeStyle=color;g.lineWidth=width;g.globalAlpha=alpha;
    for(let j=0;j<=count;j++)g.lineTo(...point(j/count));
    g.stroke();
  }
  function dot([x,y],r,c){
    g.globalAlpha=1;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill();
  }
  function luminous(p,c){
    for(const [w,a] of [[32,.09],[13,.25],[5,.72],[1.7,1]])line(p,180,c,w,a);
  }
  g.save();g.fillStyle=pickInk("地色",ink);g.fillRect(0,0,900,540);g.translate(450,270);
  g.lineJoin='round';g.lineCap='round';g.globalCompositeOperation=R?(R.paper?'multiply':'screen'):'lighter';
  const now=pose(t);
  switch(id){
    case 0:
      for(let i=126;i>=0;i--){
        const p=pose(t-v*i/126),c=colors(1-i/126);
        line(p,134,c,1,R?.density??.72);
      }
      if(R)g.globalCompositeOperation='source-over';line(now,200,C[3],2,.9);break;
    case 1:
      for(let i=11;i>=0;i--){
        const p=pose(t-i*v);
        line(p,200,pickInk("残像",colors(1-i/12)),i===0?5:2,.92);
        dot(p(0),4,pickInk("光点",C[3]));
      }break;
    case 2:case 10:{
      const step=id===2?4:v;
      for(let y=0;y<540;y+=step){
        const past=id===2?v*y/540:(y/step)%2*83;
        g.save();g.beginPath();g.rect(-450,y-270,900,step);g.clip();
        const p=pose(t-past);
        if(id===2)luminous(p,pickInk("走査光",colors(.3+.7*y/540)));
        else{
          line(p,160,pickInk("織り線",past?C[2]:C[1]),27,.86);
          line(p,160,pickInk("基準線",C[3]),2,1);
        }
        g.restore();
      }break;
    }
    case 3:
      // Intersect each sampled polygon edge with the x=0 recording slit.
      for(let x=-450;x<450;x+=2){
        const p=pose(t-v*(449-x)/899);
        let [a,b]=p(0);
        for(let j=1;j<=108;j++){
          const [X,Y]=p(j/108);
          if((a<0)!==(X<0)){
            const y=b-a*(Y-b)/(X-a);
            g.fillStyle=pickInk("走査帯",C[j%108<54?2:1]);g.globalAlpha=.34;g.fillRect(x,y-18,2,36);
            g.fillStyle=pickInk("光点",C[3]);g.globalAlpha=.93;g.fillRect(x,y-2,2,4);
          }
          a=X;b=Y;
        }
      }break;
    case 4:
      for(let i=0;i<3;i++){
        const p=pose(t-i*v);
        line(p,200,pickInk("軌跡",C[i]),38,.65);luminous(p,pickInk("発光点",C[i]));
      }break;
    case 5:
      for(let i=60;i>=0;i--){
        const u=i/60,k=1/(1+v*u*.07);
        g.save();g.translate(320*(1-k),0);g.scale(k,k);g.translate(-135,0);
        line(pose(t-i*3),170,pickInk("光の層",colors(1-u)),2.4,.26+.68*(1-u));g.restore();
      }break;
    case 6:{
      const samples=Array.from({length:91},(_,i)=>pose(t-2*i));
      for(let j=0;j<v;j++){
        const f=j/v,c=colors(.5+.5*cos(T*f));
        for(let i=0;i<90;i+=6)
          line(u=>samples[i+Math.round(u*6)](f),6,pickInk("尾",c),3-i/36,.86-i/108);
        dot(now(f),3.7,pickInk("光点",C[3]));
      }break;
    }
    case 7:{
      const old=pose(t-v);
      for(let j=0;j<320;j++){
        const u=j/320;
        line(f=>f?now(u):old(u),1,pickInk("弦",colors(u)),1,.47);
      }
      line(now,200,pickInk("現在の輪",C[3]),2,1);line(old,200,pickInk("過去の輪",C[1]),2,1);break;
    }
    case 8:
      for(let i=0;i<8;i++){
        g.beginPath();
        for(const time of [t-i*8,t-i*8-v]){
          const p=pose(time);g.moveTo(...p(0));
          for(let j=1;j<=200;j++)g.lineTo(...p(j/200));
          g.closePath();
        }
        g.fillStyle=pickInk("残像",colors(1-i/8));g.globalAlpha=.56-i*.054;g.fill('evenodd');
      }break;
    case 9:
      for(let i=0;i<36;i++){
        const p=u=>pose(t-v*u-i*1.45)(u);
        line(p,400,pickInk("光の扇",colors(1-i/36)),1.6,.53);
        if(!i){dot(p(0),5,pickInk("外側の点",C[3]));dot(p(1),5,pickInk("内側の点",C[2]))}
      }break;
    case 11:
      for(let i=0;i<v;i++){
        g.save();g.rotate(T*i/v+t*.005);
        g.beginPath();g.moveTo(0,0);g.arc(0,0,248,-PI/v,PI/v);g.closePath();g.clip();
        for(let j=0;j<18;j++){
          const p=pose(t-i*100/v-j*2.3);
          line(u=>{const [x,y]=p(u);return [140+x*.59,y*.67]},108,pickInk("影の軌跡",colors(1-j/18)),1.4,.86);
        }
        g.restore();
      }break;
  }
  g.restore();
}
