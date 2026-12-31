// Time is explicit so GIF export and single-step previews share identical geometry.
const oceanStudies = [
  ['Moon Jellies','クラゲの拍動','傘が縮んで上昇し、触手は少し遅れて流れます。半透明の傘を重ねて奥行きを描きます。','触手を増やし、先端ほど動きが遅れる様子を見てください。','触手の本数',17,5,32,0],
  ['Kelp Forest','海藻の揺らぎ','根元を固定し、葉先に向かって水流の影響を強くします。遠くの葉は暗く小さく描きます。','流れの幅を広げると、葉の重なりと隙間が変わります。','流れの幅',72,5,135,3],
  ['Silver Shoal','銀色の魚群','細長い群れに方向転換の波が走ります。魚体の傾きに合わせて銀色の反射が移ります。','魚の数を減らすと尾びれと反射のタイミングが見やすくなります。','魚の数',230,25,480,0],
  ['Coral Signals','サンゴの光の伝播','枝分かれする形を再帰的に作り、根元から先端まで光の帯を送ります。','枝分かれの回数とシードを変え、光が届く順を比べてください。','分岐の深さ',6,3,8,1],
  ['Bubble Lens','気泡のレンズ','大きな泡ほど速く浮かび、輪郭と反射光がわずかに変形します。','上昇する大小の泡が追い越す様子を観察できます。','気泡の数',64,12,135,0],
  ['Manta Glide','マンタの滑空','翼の付け根から先端へ波を送り、ひれを三角形の面に分けて陰影をつけます。','羽ばたきの幅を上げると、翼の前縁と後縁の時間差が見えます。','羽ばたきの幅',68,5,115,2],
  ['Anemone Crown','イソギンチャクの放射運動','触手を三重の輪に配置し、隣り合う触手に少しずつ異なる曲がり方を与えます。','触手の本数を減らすと三層の違いが分かります。','一層の本数',44,12,76,1],
  ['Caustic Net','水底の集光模様','揺れる水面を通る光を、ゆがんだ格子の面積で近似します。格子が縮む場所ほど明るく光ります。','屈折の強さを小さくしてから上げると、光の筋が生まれます。','屈折の強さ',82,5,130,0],
  ['Plankton Vortex','発光プランクトンの渦','内側と外側で回転速度が違う渦に粒を配置し、短い光跡で流れを示します。','腕の数を変えて渦の中心から外へ目を移してください。','渦の腕の数',5,1,10,2],
  ['Marine Snow','マリンスノー','水中を沈む粒の大きさ、速さ、ぼけを変えて距離を描き分けます。','粒を増やすと、斜めに差す光の中で海流の形が見えます。','粒の数',760,80,1700,0],
  ['Comb Pulse','クシクラゲの虹','透明な体の曲面に沿う八列の櫛板を描き、虹色の帯を順に走らせます。','帯の数を変えると、列を横切る色の波が変わります。虹色は構造色を模した表現です。','色の波の数',3,1,8,2],
  ['Luminous Wake','夜光虫の航跡','上から見た小舟の過去の位置をたどり、左右に開く光の粒と波を残します。','蛇行の幅を変えると、過去の進路が光の帯として読めます。','蛇行の幅',85,0,150,0]
];
export const study_ocean = {
  title:'海の動きと発光',
  studies:oceanStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,220],['光の強さ％',100,25,150]],
    draw:scene=>oceanFrame(id,scene)
  }))
};

function oceanFrame(id,{ctx:g,pickInk=(_,ink)=>ink,seed,frame,values:[v,speed,light],palette:C}) {
  const {PI,cos,sin,sqrt,abs,floor,max,min,exp}=Math,T=2*PI,t=frame*speed/3000;
  const [a,b,c,d]=C,ice='#e3fff9',night='#041025';
  let z=seed*1619+71;
  const rng=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296);
  const wrap=(u,n)=>(u%n+n)%n;
  const at=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i));
  function alpha(k){g.globalAlpha=max(0,min(1,k*light/100))}
  function line(P,col,w=1,k=1,fill=false){
    alpha(k);g.beginPath();
    for(const p of P)g.lineTo(...p);
    if(fill){g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  }
  function dot(x,y,r,col,k=1){
    alpha(k);g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,T);g.fill();
  }
  function glow(x,y,r,col,k){
    const f=g.createRadialGradient(x,y,0,x,y,r);
    f.addColorStop(0,col);f.addColorStop(1,col+'00');dot(x,y,r,f,k);
  }
  function local(x,y,s,rot,draw){
    g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);draw();g.restore();
  }
  const water=g.createLinearGradient(0,0,0,540);
  water.addColorStop(0,'#103552');water.addColorStop(.6,'#071932');water.addColorStop(1,'#020b19');
  g.fillStyle=pickInk("海",water);g.fillRect(0,0,900,540);g.lineCap=g.lineJoin='round';
  g.globalCompositeOperation='lighter';
  glow(370,0,525,pickInk("水中光",b),.14);
  if(![7,8,11].includes(id))for(let i=0;i<14;i++){
    const x=90+i*52+35*sin(t*.35+i),w=5+28*rng();
    const f=g.createLinearGradient(0,0,0,500);
    f.addColorStop(0,c);f.addColorStop(1,c+'00');
    line([[x,0],[x+w,0],[x+w*3-200,530],[x-225,530]],pickInk("水中光",f),0,.025+rng()*.045,true)
  }
  for(let i=0;i<175;i++)dot(wrap(rng()*900+t*5,900),wrap(rng()*540-t*4,540),.35+rng(),pickInk("浮遊物",ice),.05+.25*rng());
  const phase=rng()*T;
  if(id===0){
    for(const [x,y,s,u] of [[720,96,.44,2],[125,131,.38,4],[255,265,.65,3],[702,294,.7,1],[457,162,1.15,0]]){
      const h=t*2+u+phase,p=sin(h),w=100+15*p,H=79-15*p;
      local(x+16*cos(h*.5),y+19*p,s,.16*sin(h*.6),()=>{
        glow(0,0,154,b,.2);
        for(let j=0;j<v;j++){
          const q=2*j/(v-1)-1;
          const path=at(52,f=>[q*(w*.82-20*f)+f*(22*sin(9*f-h+j)+33*sin(f*5-h*.6)),16+(164+54*sin(j*9))*f+10*cos(q*PI)+p*5]);
          line(path,pickInk("触手",j%3?c:d),j%4?1.15:3.8,.26+j%4*.1);
        }
        const dome=at(81,f=>[w*cos(f*PI),17-H*sin(f*PI)]);
        line([...dome,...at(65,f=>[-w+2*w*f,17+14*sin(PI*f)+4*sin(PI*f*16)])],pickInk("傘",b),0,.32,true);
        line(dome,pickInk("傘の縁",ice),2,.9);
        for(let j=-5;j<=5;j++)line(at(28,f=>[w*j/5*sin(f*PI/2),17-H*cos(f*PI/2)+11*f]),pickInk("傘",c),1.35,.52);
        for(let j=0;j<=48;j++)dot(w*(j/24-1),17+14*sin(PI*j/48)+4*sin(PI*j/3),2.2,pickInk("傘の縁",d),.9)
      })
    }
  }else if(id===1){
    for(let j=0;j<115;j++){
      const x=rng()*960-30,h=105+rng()*408,sw=6+rng()*16,ph=rng()*3;
      const edge=(u,k)=>[x+u*v*sin(4*u+t+x/108+ph)+k*sw*sin(PI*u)**.65*cos(u*7+ph+t*.7),549-u*h];
      const left=at(43,u=>edge(u,-1)),right=at(43,u=>edge(1-u,1));
      line([...left,...right],pickInk("海藻",j<60?a:b),1,.13+j*.0019,true);
      line(left,pickInk("葉の縁",j%5?c:d),1.1,.21+j*.003);
    }
  }else if(id===2){
    for(let i=0;i<v;i++){
      const x=wrap(rng()*1050+t*58,1050)-75,u=rng()+rng()-1;
      const y=270+sin(x*.009-t)*95+u*(110+95*sin(x/187+t*.7));
      const turn=.5*cos(x*.009-t)+u*.14,glint=max(0,cos(x*.019-3*t+u))**8;
      local(x,y,.35+rng()*.74,turn,()=>{
        line([[-13,0],[-5,-4],[7,-4],[16,0],[6,4],[-4,3]],pickInk("魚体",glint>.55?ice:c),0,.26+.72*glint,true);
        const k=3*sin(i+9*t);
        line([[-12,0],[-20,k-5],[-18,k+5]],pickInk("ひれ",b),0,.6,true);line([[-9,0],[10,-1]],pickInk("反射",ice),1,.69)
      })
    }
  }else if(id===3){
    function branch(x,y,h,r,n){
      const u=x+r*cos(h),w=y+r*sin(h),f=wrap(2.4*t-n+phase,v+2),lit=exp(-3*(f-1)**2);
      line([[x,y],[u,w]],pickInk("サンゴ",n<v?b:c),1+10*.69**n,.48+.4*lit);
      if(lit>.04)line([[x,y],[u,w]],pickInk("枝先",d),1+13*.68**n,lit*.85);
      if(n===v){dot(u,w,2+lit*3,pickInk("枝先",d),.75);glow(u,w,10,c,.35);return}
      for(let sign of [-1,1])branch(u,w,h+sign*(.2+.45*rng())+.035*sin(t+n),r*(.68+rng()*.15),n+1)
    }
    for(const [x,r] of [[124,81],[789,75],[465,130]])branch(x,545,-PI/2,r,0)
  }else if(id===4){
    for(let i=0;i<v;i++){
      const r=4+28*rng()**2,x=rng()*900+17*sin(t+i),y=610-wrap(rng()*680+t*(20+r*2.7),680);
      local(x,y,1,.18*sin(i+t),()=>{
        const arc=q=>[r*cos(q),r*(.91+.07*sin(t*4+i))*sin(q)];
        glow(0,0,r,c,.07);line(at(37,u=>arc(u*T)),pickInk("気泡",b),1.3,.64);
        line(at(14,u=>arc(3.55+u*.85)),pickInk("反射",ice),r*.1,.85);
        line(at(14,u=>arc(.6+u*.95)),pickInk("反射",c),1.6,.85);dot(-r*.37,-r*.57,r*.1,pickInk("反射",ice),.9)
      })
    }
  }else if(id===5){
    for(const [x,y,s,h] of [[135,133,.31,2],[747,405,.34,4],[457,257,1,0]]){
      local(x+18*sin(t+h),y+24*cos(t+h),s,-.12+.1*sin(t+h),()=>{
        line(at(60,u=>[-45*u+26*u*sin(6*u-t*3),65+205*u]),pickInk("翼",c),3,.65);
        for(const side of [-1,1]){
          const edge=(u,f)=>[side*(305*u+35*sin(PI*f)*(1-u)), -100+u*98+v*u*sin(2.5*t+h-u*3-f*.75)+f*209*(1-u)**1.4];
          for(let j=0;j<50;j++){
            const m=j/50,n=(j+1)/50;
            line([edge(m,0),edge(n,0),edge(n,1),edge(m,1)],pickInk("模様",j%3?b:c),0,.45+.24*sin(2.5*t+h-m*3),true);
          }
          line(at(60,u=>edge(u,0)),pickInk("模様",ice),2.7,.9);
          line(at(24,u=>[side*(23+u*30+12*sin(u*PI)), -74-54*u]),pickInk("尾",c),9,.7);
          for(let j=0;j<48;j++)dot(...edge(rng()*.77,rng()*.6+.1),1+2*rng(),pickInk("目",ice),.48)
        }
      })
    }
  }else if(id===6){
    for(let j=0;j<3;j++)for(let i=0;i<v;i++){
      const q=T*(i+j*.32)/v,h=2*t+q*5+j;
      const path=at(33,u=>{
        const r=28+(206-j*57+16*sin(h))*u,angle=q+.39*u*sin(4*u+h*.5)+.31*u;
        return [450+r*cos(angle),270+.94*r*sin(angle)]
      });
      line(path,pickInk("根元",a),11-j*2,.36);line(path,pickInk("触手",j===1?c:b),4,.71);
      dot(...path.at(-1),4.6,pickInk("先端",d),.85);glow(...path.at(-1),14,c,.4)
    }
  }else if(id===7){
    const point=(x,y)=>[x+v*.29*sin(x/32+y/61+t)+v*.15*cos(y/19-t*.7),y+v*.28*sin(y/29-x/68+t*.7)+v*.14*cos(x/26+t)];
    const mesh=at(66,(_,j)=>at(102,(_,i)=>point(i*10-50,j*10-50)));
    for(let j=0;j<65;j++)for(let i=0;i<101;i++){
      const A=mesh[j][i],B=mesh[j][i+1],D=mesh[j+1][i],E=mesh[j+1][i+1];
      const area=abs((E[0]-A[0])*(D[1]-B[1])-(E[1]-A[1])*(D[0]-B[0]))/2;
      const intensity=min(1,15/(area+9));
      line([A,B,E,D],pickInk("集光線",b),0,intensity,true);
      if(area<37)line([A,E],pickInk("集光線",c),1+intensity,intensity*.64)
    }
  }else if(id===8){
    for(let i=0;i<1300;i++){
      const r=12+390*sqrt(rng()),q=T*(i%v)/v+r*.016+phase+rng()*.37,w=1.8/(1+r/110);
      const tail=at(9,u=>[450+r*cos(q+w*(t+u*.19)),270+.68*r*sin(q+w*(t+u*.19))]);
      line(tail,pickInk("発光線",i%3?b:c),.65+rng(),.34);dot(...tail.at(-1),.6+rng()*1.4,pickInk("光点",i%9?c:d),.8)
    }
  }else if(id===9){
    for(let i=0;i<v;i++){
      const q=rng()**3,y=wrap(rng()*650+(14+68*q)*t,650)-55;
      const x=wrap(rng()*990+q*65*sin(t+y*.012)+32*cos(y*.021-t*.65),990)-45;
      const strength=.22+.5*cos((x+y*.4)/148)**10;
      if(q>.68)glow(x,y,4+q*9,c,strength*.5);
      dot(x,y,.42+2.7*q,pickInk("雪",i%4?ice:c),strength)
    }
  }else if(id===10){
    local(450,264+18*sin(t),1,.28*sin(.65*t+phase),()=>{
      glow(0,0,246,b,.26);
      for(let j=0;j<8;j++){
        const q=T*j/8+.38*t;
        const p=u=>[154*sin(PI*u)**.74*cos(q+u*.59),421*(u-.5)];
        line(at(90,p),pickInk("透ける殻",ice),1.35,.32);
        for(let i=1;i<62;i++){
          const u=i/62,[x,y]=p(u),f=wrap(u*v-t*.77+j*.16,1),w=3+10*sin(PI*u);
          line([[x-w,y-1.4],[x+w,y+1.4]],pickInk("繊毛",'hsl('+360*f+' 95% 65%)'),3,.28+.47*(1+sin(q))*.5);
        }
      }
      for(let side of [-1,1])line(at(40,u=>[side*154*sin(PI*u)**.74,421*(u-.5)]),pickInk("繊毛",c),2,.8);
    })
  }else{
    const y=q=>270+v*sin(q*.77+phase);
    for(let side of [-1,1])for(let j=0;j<4;j++){
      const wake=at(180,u=>[776-u*805,y(t-6*u)+side*(11+u*(68+22*j)+6*sin(u*37-t*2+j))]);
      line(wake,pickInk("波",j===0?ice:b),2,.49-j*.085);
      for(let i=0;i<240;i++){
        const u=wrap(rng()+t/6,1),[x,w]=wake[floor(u*179)];
        dot(x,w+(rng()-.5)*(8+49*u),.6+2*rng(),pickInk("しぶき",i%4?c:d),(1-u)*.9)
      }
    }
    local(783,y(t),1,Math.atan(v*.77*cos(t*.77+phase)/134),()=>{
      line([[-26,-11],[0,-12],[29,0],[0,12],[-26,11]],pickInk("光跡",ice),0,.95,true);
      glow(28,0,35,d,.64);dot(28,0,4,pickInk("光跡",d))
    })
  }
}
