// Each grain has a stable seed and a time-dependent position, including during export.
const duneStudies=[
  ['Dune Sea','砂丘の稜線','風下へ流れる稜線を何層も重ね、尾根の上に細かな砂を舞わせます。','手前と奥の稜線がずれていく様子を見てください。','砂丘の層数',7,3,12,1],
  ['Ripple Field','風紋のうねり','風向きの変化を、平行な砂の筋の圧縮と広がりで描きます。','筋を増やして濃淡が生じる位置を探してください。','砂の筋の数',65,20,115,0],
  ['Raked Garden','石を巡る砂紋','石の周りの同心円と横方向の筋を重ね、白砂を掃く光を移動させます。','間隔を広げ、石の前後で砂紋が切り替わる位置を見てください。','筋の間隔',13,7,26,3],
  ['Saltation','跳ねる砂粒','砂粒が地面から次々と跳ね、風に流されながら放物線を描きます。','跳ねる高さを変えると、低い跳躍が集まる層と高い弧を比較できます。','跳躍の高さ',228,45,370,1],
  ['Sand Pendulum','砂振り子の軌跡','二方向の振動を組み合わせ、揺れる容器から落ちた砂で線を残します。','振動の比率を変えて、軌跡が閉じるまでの形を比べてください。','横の振動数',5,2,9,2],
  ['Dust Devil','砂塵の柱','上へ行くほど広がる渦に粒を配置し、中心軸を蛇行させます。','上部の幅を変え、渦を横切る手前の粒を追ってください。','上部の半径',223,70,305,1],
  ['Sandglass','砂時計の堆積','上の砂面が下がるにつれて、細い流れが下の山を高くします。','落ちる粒を少なくすると、くびれを通過する流れが見えます。','落下する粒の数',88,12,175,0],
  ['Chladni Dust','振動板の砂模様','二つの波の差が小さい場所に砂粒を集め、振動の節を描きます。','波の次数を変え、節が交差する位置を比べてください。','波の次数',5,2,10,2],
  ['Sediment Fan','扇状地の分流','一つの流れを繰り返し分岐させ、運ばれる砂を扇状に広げます。','流路の数を少なくして、一粒がどこで枝分かれするか追ってください。','流路の数',32,4,64,3],
  ['Sand Mandala','砂の曼荼羅','小さな砂粒の列を放射状に複製し、内側と外側で回転をずらします。','対称の数を変え、花弁のように重なる粒の列を見てください。','対称の数',12,4,24,1],
  ['Tidal Flats','干潟の砂州','浅瀬の起伏を細い帯で描き、潮位に応じて水際を前後させます。','潮の幅を大きくして、水面から現れる島を探してください。','潮の幅％',58,10,95,0],
  ['Granular Wave','粒子の波面','格子に並べた粒を上下させ、二つの波が重なる面を斜め上から描きます。','粒の列を減らすと、個々の上下運動と波全体の動きを見分けられます。','横の粒の数',95,25,145,2]
];
export const study_dunes={
  title:'砂紋と粒子の流れ',
  studies:duneStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,200],['粒の大きさ％',100,45,175]],
    draw:scene=>duneFrame(id,scene)
  }))
};
function duneFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,size],palette:C,d3}){
  const {PI,sin,cos,min,max,sqrt,abs,floor}=Math,T=2*PI,t=frame*speed/3700,s=size/100;
  let z=seed;
  const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
  const frac=x=>x-floor(x),ink='#080e21',ramp=d3.interpolateRgbBasis([ink,...C]);
  const hues=Array.from({length:101},(_,i)=>ramp(i/100));
  const tone=u=>hues[min(100,max(0,Math.round(u*100)))];
  function grain(x,y,r,c,a=1){
    const w=r*s;
    g.globalAlpha=a;g.fillStyle=c;g.fillRect(x-w/2,y-w/2,w,w);
  }
  function disc(x,y,r,c,a=1,h=r){
    g.beginPath();g.ellipse(x,y,r,h,0,0,T);g.globalAlpha=a;g.fillStyle=c;g.fill();
  }
  function path(points,c,w=0,a=1){
    g.beginPath();for(const p of points)g.lineTo(...p);
    g.globalAlpha=a;
    if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
    else{g.closePath();g.fillStyle=c;g.fill()}
  }
  function gradient(y,Y,c,d){
    const h=g.createLinearGradient(0,y,0,Y);h.addColorStop(0,c);h.addColorStop(1,d);return h;
  }
  g.save();g.fillStyle=pickInk("地色",gradient(0,540,ink,tone(.25)));g.fillRect(0,0,900,540);
  switch(id){
    case 0:{
      const sky=gradient(0,302,ink,C[2]);g.fillStyle=pickInk("空",sky);g.fillRect(0,0,900,540);
      disc(645,140,105,pickInk("太陽",C[3]),.1);disc(645,140,73,pickInk("太陽",C[3]),.97);
      for(let i=0;i<v;i++){
        const u=i/v,y=231+u*301,b=t*(.27+u)+i*2.53;
        const ridge=x=>y+sin(x*.009-b)*(23+u*29)+13*sin(x*.016+b*.8);
        const edge=Array.from({length:181},(_,k)=>[5*k,ridge(5*k)]);
        path([...edge,[900,600],[0,600]],pickInk("砂丘",gradient(y-37,y+98,tone(.79-.57*u),tone(.34-.36*u))));
        path(edge,pickInk("稜線",C[3]),1.2,.62);
        for(let j=0;j<520;j++){
          const x=frac(rand()+t*.09)*900;
          grain(x,ridge(x)+rand()**3*61-10*rand(),1+rand(),pickInk("砂粒",C[3]),rand()*.52);
        }
      }break;
    }
    case 1:
      for(let i=-9;i<=v+10;i++){
        const pts=[];
        for(let x=-4;x<=904;x+=4){
          const y=i*540/v+43*sin(x*.011+i*.072-t)+19*cos(x*.019-i*.17+t*.59);
          pts.push([x,y]);grain(x+rand()*3,y+rand()*4,2,pickInk("砂粒",C[3]),.63);
        }
        path(pts,pickInk("風紋",tone(.56+.29*cos(i*.2-t))),2);
      }break;
    case 2:
      for(let y=0;y<560;y+=v)path([[0,y],[900,y]],pickInk("風紋",C[2]),2,.43);
      for(const [x,y,r] of [[224,195,54],[644,357,71],[548,104,26]]){
        disc(x,y,r+v*6,pickInk("石",ink));
        for(let k=6;k>0;k--){
          g.beginPath();g.arc(x,y,r+v*k,0,T);g.globalAlpha=.74;g.strokeStyle=pickInk("縁",tone(.57+.32*sin(k*.82-t)));g.lineWidth=2;g.stroke();
        }
        disc(x,y,r,pickInk("石",gradient(y-r,y+r,C[1],ink)),1,r*.78);
        disc(x-r*.19,y-r*.31,r*.62,pickInk("石",C[2]),.18,r*.32);
      }
      for(let j=0;j<2900;j++){
        const x=rand()*900,y=rand()*540;
        grain(x,y,1+rand(),pickInk("砂粒",C[3]),.19+.18*sin(x*.02-t));
      }break;
    case 3:
      for(let i=0;i<1350;i++){
        const x=rand()*900;
        grain(x,430+rand()**2*110,2,pickInk("砂粒",C[2]),rand());
      }
      for(let i=0;i<580;i++){
        const h=rand()**3*v+8,u=frac(t*(.36+16/(h+44))+rand()),x=rand()*900,len=56+h*.88;
        for(let k=0;k<9;k++){
          const p=frac(u-k*.006);
          grain(frac((x+p*len)/900)*900,430-4*p*(1-p)*h,2.7-k*.18,pickInk("砂の影",tone(.39+.61*h/(v+8))),1-k*.107);
        }
      }break;
    case 4:{
      const p=a=>[450+327*sin(v*a+.67),270+196*sin(3*a)];
      for(let i=0;i<7200;i++){
        const u=i/7200,[x,y]=p(t*.53-T*u),r=2+9*u;
        grain(x+(rand()-.5)*r,y+(rand()-.5)*r,1+rand()*2,pickInk("砂の跡",tone(.95-u*.68)),1-u*.85);
      }
      const [x,y]=p(t*.53);
      disc(x,y,16,pickInk("振り子",C[3]),.21);disc(x,y,7,pickInk("振り子",C[3]));break;
    }
    case 5:
      disc(450,484,265,pickInk("砂塵",C[0]),.28,28);
      for(let i=0;i<6400;i++){
        const u=frac(rand()+t*.12),b=rand()*T+t*(2+rand()),r=(25+v*u*u)*(.7+.4*rand());
        const x=450+69*sin(6*u+t)+r*cos(b);
        grain(x,483-470*u+r*.19*sin(b),1+2*rand(),pickInk("砂塵",tone(.56+.29*sin(b)+.14*u)),.86);
      }break;
    case 6:{
      const p=frac(.24+t*.11),a=sqrt(1-p),h=156*sqrt(p);
      for(const d of [-1,1]){
        path([[450+d*148,61],[450+d*5,268],[450+d*148,479]],pickInk("ガラス",C[2]),4);
        path([[277,270+d*213],[623,270+d*213]],pickInk("ガラス",C[3]),10);
      }
      path([[450,270],[450-140*a,270-202*a],[450+140*a,270-202*a]],pickInk("砂山",gradient(65,270,C[3],C[1])));
      path([[314,472],[450,472-h],[586,472]],pickInk("砂山",gradient(472-h,472,C[3],C[1])));
      for(let i=0;i<v;i++){
        const u=frac(rand()+t*1.1);
        grain(450+(rand()-.5)*(5+19*u),270+(202-h)*u*u,2+2*rand(),pickInk("砂粒",C[i%3+1]));
      }break;
    }
    case 7:{
      const n=v===3?2:3;
      for(let i=0;i<20500;i++){
        const x=rand(),y=rand(),q=cos(v*PI*x)*cos(n*PI*y)-cos(v*PI*y)*cos(n*PI*x);
        const f=1/(1+65*q*q),a=t*2+rand()*T;
        grain(212+476*x+6*sin(a)*(1-f),32+476*y+6*cos(a)*(1-f),1.6+1.6*f,pickInk("砂粒",tone(.28+.72*f)),.14+.86*f);
      }break;
    }
    case 8:
      for(let j=0;j<v;j++){
        const point=u=>{
          let x=450+16*sin(8*u+t);
          for(let k=0;k<6;k++){
            const q=max(0,u-.12*k-.09),side=floor(j*2**(k+1)/v)%2?1:-1;
            x+=side*(196/2**k)*(q+.055*sin(15*q+t)*q);
          }
          return [x,19+498*u];
        };
        path(Array.from({length:64},(_,i)=>point(i/63)),pickInk("分流",C[1]),3,.29);
        for(let i=0;i<98;i++){
          const u=frac(rand()+t*.24),[x,y]=point(u);
          grain(x+(rand()-.5)*(5+u*24),y,1+rand()*2,pickInk("砂粒",C[2+i%2]),.76);
        }
      }break;
    case 9:
      for(let i=0;i<6600;i++){
        const u=rand(),r=20+218*u,b=T*(i%v)/v+.63*sin(T*u+t)*cos(u*4)+.31*t+rand()*.03;
        grain(450+r*cos(b),270+r*sin(b),1+rand()*2.4,pickInk("砂粒",tone(.62+.36*cos(22*u-t))),.85);
      }break;
    case 10:
      for(let j=0;j<108;j++){
        for(let k=0;k<=180;k++){
          const x=k*5,y=j*5,q=sin(x*.013+y*.021)+.68*cos(y*.05-x*.009)+.3*sin(x*.031+y*.023);
          const h=q+v*.014*sin(t*.81+x*.002);
          const Y=y+8*q;
          g.globalAlpha=1;g.fillStyle=pickInk("海面",h>0?tone(.62+.16*h):tone(.36+.09*h));
          g.fillRect(x,Y-4,5,9);
          if(abs(h)<.15)grain(x,Y+rand()*4,3,pickInk("砂粒",C[3]));
        }
      }break;
    case 11:
      for(let j=0;j<56;j++)for(let i=0;i<v;i++){
        const x=i/(v-1)-.5,u=j/55,h=sin(x*11+u*5-t*1.7)+cos(u*13-x*4+t);
        grain(450+x*(520+443*u),121+304*u+49*h,1.4+u*2.9,pickInk("砂粒",tone(.56+.2*h)));
      }break;
  }
  g.restore();
}
