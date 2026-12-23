// Music
// 128 bars, 71.43 bpm. Reuse one short waveform per instrument across pitches.
function pastures(ctx){
 const B=.84,pi=Math.PI, S=Math.sin, E=Math.exp,R=24000,rand=Math.random
 const master=ctx.createGain(),low=ctx.createBiquadFilter()
 master.gain.value=.46;low.frequency.value=5200
 master.connect(low).connect(ctx.destination)
 const echo=ctx.createDelay(2),feedback=ctx.createGain(),wet=ctx.createGain()
 echo.delayTime.value=B*.75;feedback.gain.value=.28;wet.gain.value=.19
 echo.connect(feedback).connect(echo);echo.connect(wet).connect(master)
 function wave(seconds,fn){
  let b=ctx.createBuffer(1,Math.ceil(R*seconds),R),a=b.getChannelData(0)
  for(let i=0;i<a.length;i++){
   let t=i/R,u=2*pi*220*t
   a[i]=fn(t,u,2*rand()-1)*Math.min(1,(seconds-t)*18)
  }
  return b
 }
 let noise=0
 const bank={
  keys:wave(7,(t,u)=> (S(u+.68*E(-5*t)*S(2*u))+.24*S(u*1.002)+.17*S(u*2.002)*E(-2*t)+.065*S(u*3))*E(-.59*t)),
  bass:wave(2,(t,u)=>(S(u)+.24*S(2*u)*E(-4*t))*E(-2.2*t)),
  harp:wave(6,(t,u)=>(S(u)+.33*S(2*u)+.24*S(3.01*u)*E(-4*t))*E(-1.55*t)),
  air:wave(8,(t,u)=>(S(u+.12*S(18*t))+.4*S(u*1.003)+.1*S(2*u))*E(-.22*t)),
  glass:wave(7,(t,u)=>(S(u)+.32*S(2.71*u)*E(-3*t)+.13*S(4.04*u))*E(-.72*t)),
  kick:wave(.48,t=>S(2*pi*(51*t+1.7*(1-E(-44*t))))*E(-11*t)),
  rim:wave(.34,(t,u,n)=>((noise=.47*noise+.53*n)+.31*S(1188*t))*E(-21*t)),
  hat:wave(.16,(t,u,n)=>{let v=n-noise;noise=n;return v*E(-43*t)})
 }
 function play(name,m,time,v,len,pan=0){
  let src=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner()
  src.buffer=bank[name];src.playbackRate.value=2**((m-57)/12)
  let d=Math.min(len*B,src.buffer.duration/src.playbackRate.value),attack=name==='air'?.34:name==='keys'?.023:.003
  g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(v*(.9+.14*rand()),time+Math.min(d*.3,attack))
  g.gain.setTargetAtTime(0,time+d*.72,d*.055)
  p.pan.value=pan;src.connect(g).connect(p).connect(master)
  if(['keys','harp','glass','air'].includes(name))p.connect(echo)
  src.start(time);src.stop(time+d)
 }
 const chords={
 D:[38,54,57,61,64],B:[35,54,57,62,66],G:[31,50,54,57,59],A:[33,52,55,59,62],
 f:[30,49,52,57,61],e:[28,50,55,59,62],a:[33,49,55,59,64],b:[35,50,54,57,61],
 C:[36,52,55,59,62],g:[31,50,55,59,66],F:[30,49,52,58,61],d:[38,54,57,62,69]
 }
 const forms=[
 'DBGAfbeaDBGAfbea','bGeAfBGabGDAefGa',
 'GgDCGFebGgDCeAad','efGbGeAaefGbgAad',
 'bGDFbgeAbGDFeGaa','GADbGADfeAGbGAad',
 'DBGAfbeaDBGAfbea','gDbeGAdDGeDbGAad']
 const themes=[
 [[69,73,76],[74,71,69],[66,69,73],[71,69,66]],
 [[71,74,78,76],[74,69,66],[64,66,71,69],[73,71,69]],
 [[67,71,74],[76,74,69],[71,74,78,79],[76,74,71]],
 [[64,67],[69,71,74],[78,76],[73,69]],
 [[78,74,71,69],[67,71,74],[69,73,76,78],[76,71,69]],
 [[71,74,76,78],[81,78,76],[79,78,74],[76,73,69,64]],
 [[69,73,76,78],[74,71,69],[66,69,73,74],[71,69,66]],
 [[74,71,69],[66,64],[67,69,71],[69,66,62]]]
 let next=ctx.currentTime+.08,bar=0
 function arrange(i,start){
  const s=i>>4,j=i%16,[root,...notes]=chords[forms[s][j]]
  const note=(n,m,b,v,d,p)=>play(n,m,start+B*b+rand()*.012,v,d,p)
  const quiet=s===3||s===7&&j>7||i<2
  let spread=[.036,.06,.026,.18,.04,.055,.036,.09][s]
  notes.forEach((m,h)=>{
   note('keys',m,h*spread,.055,3.85,(h-1.5)*.19)
   if(!quiet&&j%3&&rand()<.64)note('keys',m,2.56+h*.018,.021,1.32)
  })
  note('bass',root,0,quiet?.084:.14,3.72)
  if(!quiet&&rand()<.58)note('bass',root+7,3.06,.065,.82)
  if([1,4,5].includes(s))for(let h=0;h<6;h++){
   let m=notes[[0,2,3,1,2,1][h]]+(s===5?12:0)
   if(rand()>.18)note('harp',m,.53+h*.5,.026,1.55,h%2?.38:-.38)
  }
  if([2,3,5,7].includes(s))note('air',notes[2],.08,.033,4.3,-.24)
  if(j%2===0){
   let phrase=themes[s][j/2%4]
   let rhythm=[[.56,1.55,2.04,3.55],[.04,1.06,2.56,3.08],[.52,1.04,2,3.55]][(s+(j>=8?1:0))%3]
   phrase.forEach((m,h)=>{
    if(h===1&&rand()<.16)return
    note(['keys','harp','air','glass','keys','harp','keys','glass'][s],m,rhythm[h],s===3||s===7?.025:.043,2.1,.17)
    if(j>=8&&rand()<.38)note('glass',m-12,rhythm[h]+.75,.015,2,-.32)
   })
  }else if(rand()<.56)note('harp',notes[3]+12,2.57,.027,1.6,-.3)
  if(quiet||j===15)return
  const beat=(n,b,v)=>note(n,57,b,v,1)
  beat('kick',0,.22)
  if(s!==2||j%2)beat('kick',rand()<.5?2.56:2.04,.17)
  if(s===5&&j%2)beat('kick',1.79,.105)
  for(let b of [1.045,3.048])beat('rim',b,s===2?.07:.14)
  for(let h=0;h<8;h++)if(rand()>.13)beat('hat',h*.5+(h%2)*.065,.014+.016*rand())
 }
 function fill(){
  if(ctx.state==='closed')return
  if(next<ctx.currentTime)next=ctx.currentTime+.05
  while(next<ctx.currentTime+10){arrange(bar,next);bar=(bar+1)%128;next+=4*B}
 }
 fill();setInterval(fill,800)
}

// Scene activity
const pick=(a,b)=>a+Math.random()*(b-a)
let seasonDay=0,shiftAt=0,wind=0,activity=1,nextFlight=0,nextMeteor=0,airTime=0,windTarget=0
let birds=[],leaves=[],walkers=[],nextVisitor=0,second=null
const gardens=[
 [654,112,45,22],[691,76,40,32],[729,42,31,25],[780,23,50,17],[837,48,49,32],
 [877,117,30,35],[692,144,26,19],[758,196,17,14],[738,95,31,14],
 [525,361,21,9],[270,353,17,10],[70,333,49,15],[119,316,13,12],[210,338,15,7],
 [307,319,16,9],[385,361,11,7],[185,461,36,17],[529,461,47,16],[343,423,39,7]]
const twigs=gardens.flatMap(([x,y,w,h],i)=>Array.from({length:i<9?18:11},()=>{
 let a=pick(0,6.28),r=Math.sqrt(Math.random())
 return [x+w*r*Math.cos(a),y+h*r*Math.sin(a),pick(0,6.28),pick(3,9),i]
}))
function conditions(t){
 let fresh=seasonDay!==D
 if(fresh||t>=shiftAt){
  seasonDay=D;shiftAt=t+pick(900,1700)
  windTarget=(windTarget>0?-1:1)*pick(.32,1.28)
  activity=activity>.99?pick(.55,.9):pick(1.15,1.68)
  if(fresh){
   birds=[];walkers=[];leaves=[];nextFlight=t;nextVisitor=t+pick(1,6);nextMeteor=t+pick(6,18)
   wind=windTarget
  }else{nextFlight=t+1;nextVisitor=t+3}
 }
 let dt=Math.min(.12,t-airTime);airTime=t
 wind+=(windTarget-wind)*dt*.15
 return dt
}
function foliage(t,dt){
 let breeze=wind*(1+.39*sin(t*.71)+.3*sin(t*1.83)+.13*sin(t*3.29))
 c.save()
 for(let [x,y,a,l,i] of twigs){
  let sway=(breeze+sin(x*.04+t*2+a)*.45)*(i<9?2.3:1.25)
  let end=x+sway+Math.cos(a)*l*.65,top=y-l*.65+sin(a+t*1.21)*.65
  c.strokeStyle=light>.5?'#34482f':'#042535';c.globalAlpha=.62
  c.beginPath();c.moveTo(x,y);c.lineTo(end,top);c.stroke()
  c.fillStyle=light>.5?(a>3?'#738544':'#b4b45b'):(a>3?'#145168':'#247486')
  c.globalAlpha=.46+.26*sin(a+t*1.6+x)
  c.beginPath();c.ellipse(end,top,l*.41,1,a+sway*.16,0,7);c.fill()
 }
 if(Math.random()<dt*.39*Math.abs(breeze))leaves.push({x:pick(630,793),y:pick(115,160),a:pick(0,6),v:pick(14,29)})
 leaves=leaves.filter(p=>{
  p.x+=dt*(breeze*19+16*sin(t*2+p.a));p.y+=p.v*dt
  c.globalAlpha=clamp((379-p.y)/27)*.88;c.fillStyle=light>.5?'#897a35':'#3c7c79'
  c.beginPath();c.ellipse(p.x,p.y,3,1.2,p.a+t*2,0,7);c.fill()
  return p.y<379
 })
 c.restore()
}
function town(t,dt){
 c.save()
 for(let [x,y] of [[74,180],[140,212],[239,258],[309,283],[167,262],[205,295],[143,328],[23,237],[97,275]]){
  let a=sin(t*(.09+x*.0008)+x)+.27*sin(t*.76+y)
  c.globalAlpha=(1-light)*clamp(a+.5)
  glow(x,y,9+2*sin(t+x),'#ffb745c0')
 }
 for(let [x,y] of [[104,202],[268,256],[182,231],[322,293]]){
  for(let j=0;j<9;j++){
   let q=(t*(.057+x*.0001)+j/9+x*.14)%1
   c.globalAlpha=.16*sin(q*Math.PI);c.fillStyle=light>.5?'#fff5dc':'#94b1cd'
   c.beginPath();c.ellipse(x+q*q*wind*34+q*4*sin(x+q*9+t),y-q*45,1+q*7,2+q*3,0,0,7);c.fill()
  }
 }
 c.restore()
 if(t>=nextVisitor){
  nextVisitor=t+pick(19,47)/activity
  walkers.push({q:0,speed:pick(.017,.032),dir:Math.random()<.5,coat:Math.floor(pick(0,5))})
 }
 let path=[[328,365],[340,356],[363,350],[340,340],[354,333],[383,323]]
 walkers=walkers.filter(a=>{
  a.q+=dt*a.speed;if(a.q>=1)return false
  let u=5*(a.dir?a.q:1-a.q),i=Math.min(4,Math.floor(u)),f=u-i
  let [x,y]=path[i].map((v,j)=>v+(path[i+1][j]-v)*f)
  c.globalAlpha=clamp(Math.min(a.q,1-a.q)*14)
  let s=.29-.035*u
  box(x-6*s,y-28*s+sin(t*9)*.6,Math.ceil(s*12),Math.ceil(s*27),['#774230','#1c3751','#466368','#68394d','#cb844a'][a.coat])
  box(x-5*s,y-39*s+sin(t*9)*.6,Math.ceil(11*s),Math.ceil(s*11),'#ffdda0')
  if(light<.6)glow(x+3,y-3,6,'#ffd078')
  c.globalAlpha=1;return true
 })
}
function flight(t){
 const dir=Math.random()<.5?1:-1,base=pick(56,186),speed=pick(32,60)+dir*wind*5
 const roof=Math.random()<.6,perch=roof?pick(615,751):pick(355,550)
 let count=Math.floor(pick(2,5+D*.1))
 for(let i=0;i<count;i++){
  let x=perch+i*10,rest=i<2&&Math.random()<.62
  let y=roof?216+Math.abs(687-x)*.67:pick(388,408)
  let start=dir>0?-20:920,end=900-start
  birds.push({birth:t+i*pick(.35,.8),dir,start,end,x,y,rest:rest?pick(5,24):0,
   h:base+pick(-18,18),inTime:Math.abs(x-start)/speed,outTime:Math.abs(end-x)/speed,
   phase:pick(0,6),rate:pick(12,18),size:pick(.58,1.12),arc:pick(12,52)})
 }
}
function wildlife(t){
 if(t>=nextFlight){flight(t);nextFlight=t+pick(26,72)/(activity*(.82+D*.018))*(light<.4?1.5:1)}
 birds=birds.filter(b=>{
  let age=t-b.birth;if(age<0)return true
  let after=age-b.inTime-b.rest;if(after>b.outTime)return false
  let sitting=b.rest&&age>=b.inTime&&after<=0
  let u=age<b.inTime?age/b.inTime:1-clamp(after/b.outTime)
  let q=b.rest?clamp((u-.45)/.55):0
  let fall=q*q*(3-2*q)
  let x=b.x+((age<b.inTime?b.start:b.end)-b.x)*(1-u)*(1-q*.52)
  let y=b.h+(b.y-b.h)*fall+(1-fall)*(6*sin(age*1.6+b.phase)+b.arc*sin(age*.24+b.phase))
  let flap=sin(t*b.rate+b.phase)*(sin(age*1.7+b.phase)>.66?.14:1)
  c.save();c.translate(x,y);c.scale(b.dir*b.size,b.size)
  box(-4,-4,8,4,ink);box(2,-6,4,4,ink);box(6,-5,2,1,gold);box(-7,-3,4,2,ink)
  if(sitting){box(-2,-1,1,2,ink);box(2,-1,1,2,ink);box(-3,-4,5,2,'#69747c')}
  else for(let j=0;j<7;j++)box(-j,-4+flap*j*1.4,4-j*.38,2.6,ink)
  c.restore();b.px=x;b.py=y;return true
 })
}
function wander(a,t,dt,r,speed){
 if(a.home===undefined){a.home=a.x;a.base=a.y;a.until=t+pick(.4,6)}
 if(t>=a.until){
  a.target={x:a.home+pick(-r,r),y:Math.max(378,a.base+pick(-5,10))}
  a.until=t+pick(9,27)/activity;a.speed=speed*pick(.62,1.32)
 }
 if(!a.target)return 0
 return approach(a,a.target,a.speed*dt)*.54
}

// Road encounters
// Small encounters on the near side of the meadow.
const road=(()=>{
 const b=(...a)=>box(...a),dark='#211c30',clay='#ae4d2c',sand='#ffdc97',face='#bc7043'
 const dyes=[['#233456','#447487','#84b8b2'],['#58283a','#a04a38','#ec9960'],['#4f3d3a','#9e7442','#ebbe7b'],['#36344a','#69627b','#baa5a0'],['#244039','#507050','#abb46e']]
 let day=0,group=null,targets=[],due=0,bag=[],previous='',waveUntil=0
 const ease=x=>clamp(x)**2*(3-2*clamp(x))
 function line(x,y,u,v,col,w=1){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function loaf(x,y){
  b(x,y,9,4,'#a55527');b(x+1,y-1,7,4,'#efa54a');b(x+2,y-1,3,1,sand)
 }
 function lamp(x,y){
  b(x-4,y,9,3,clay);b(x-2,y+3,5,1,dark);b(x-4,y,10,1,sand)
  glow(x+4,y-3,19+sin(clock*11)*2,'#ffab32ca');b(x+3,y-4,2,4,'#fff6b6')
 }
 function human(x,y,d,s,coat,prop,phase,move,gesture=0){
  c.save();c.translate(x,y);c.scale(s*d,s);shadow(0,0,11)
  let [shade,mid,hi]=dyes[coat],stride=sin(phase)*move
  for(let f of [-1,1]){
   let dx=f*(3+stride*4),dy=Math.min(0,move*Math.cos(phase)*f*3)
   b(dx-1,-10+dy,3,9,face);b(dx-1,-3+dy,6,3,dark);b(dx,-3+dy,3,1,'#d8894b')
  }
  c.translate(0,-Math.abs(stride)*1.4+sin(clock*1.83+coat)*.4)
  b(-7,-30,14,21,shade);b(-9,-17,17,11,shade);b(-5,-28,11,21,mid)
  b(4,-26,3,19,hi);b(-2,-16,2,9,shade);b(-9,-8,17,1,hi)
  b(-7,-21,15,3,'#643323');b(1,-21,6,1,sand)
  b(-6,-42,12,13,dark);b(0,-39,7,10,face);b(5,-36,3,4,'#e19453')
  b(4,-37,2,2,dark);b(1,-40,5,2,'#edaa6a')
  if(prop!=='child'){
   b(-6,-44,11,3,hi);b(-8,-42,15,4,sand);b(-9,-40,7,16,'#d5a474')
   b(-7,-40,3,13,sand);b(-9,-28,4,9,hi)
   if(coat%2===0)b(1,-32,6,5,'#492833')
  }else{b(-7,-41,5,8,'#422630');b(-4,-43,10,5,'#422630')}
  let hx=prop?10:4-stride*5,hy=prop?-18:-16
  if(prop==='pour'){c.save();c.translate(10,-27);c.rotate(1.85);c.translate(0,50)}
  if(prop==='jar'||prop==='pour'){
   b(-5,-55,11,10,clay);b(-7,-54,14,7,'#c56037');b(-3,-60,5,6,clay);b(-4,-60,8,2,sand)
   b(3,-53,2,5,'#ffa964');b(-6,-51,13,1,sand);hx=-6;hy=-48
  }
  if(prop==='pour'){c.restore();hx=10;hy=-22}
  if(prop==='basket'){
   for(let j=0;j<3;j++)loaf(3+j*5,-24-j%2*3)
   b(3,-22,18,8,'#904123');b(1,-23,22,2,sand);b(4,-20,16,2,'#df9546');b(6,-16,12,1,sand)
  }
  if(prop==='lamp')lamp(13,-20)
  if(prop==='cup'){b(9,-22,7,5,clay);b(8,-23,9,2,sand)}
  if(gesture){hx=12;hy=-18-gesture*13}
  line(-4,-27,-3,-21+Math.min(0,(hy+20)*.5),shade,6)
  line(-3,-21+Math.min(0,(hy+20)*.5),hx,hy,hi,4);b(hx-1,hy-2,4,4,'#df935d')
  c.restore()
 }
 function beast(x,y,d,s,pack,phase,move,bend,loaded=true){
  c.save();c.translate(x,y);c.scale(s*d,s);shadow(0,0,19)
  const hide=pack?'#847474':'#b58355',lit=pack?'#c3aea0':'#f0d498',low=pack?'#453949':'#563434'
  for(let j=0;j<4;j++){
   let f=j<2?-1:1,a=phase+j*Math.PI*.5
   let foot=f*12+(j%2)*3-2+sin(a)*move*5,lift=Math.max(0,Math.cos(a))*move*4
   line(f*12,-17,foot,-2-lift,j%2?hide:low,3);b(foot-1,-3-lift,4,3,dark)
  }
  c.translate(0,-Math.abs(sin(phase))*move)
  line(-15,-26,-19+sin(clock*3)*2,pack?-12:-32,low,2)
  if(pack)b(-21+sin(clock*3)*2,-14,4,6,dark)
  b(-17,-27,33,13,low);b(-16,-29,32,13,hide);b(-13,-29,27,3,lit);b(-9,-18,20,3,lit)
  if(pack&&loaded){
   b(-12,-32,22,13,'#70303c');b(-12,-24,22,2,'#ee9e58')
   b(-11,-34,18,16,'#985432');b(-12,-34,20,3,'#edbc70')
   for(let j=0;j<4;j++)b(-10,-30+j*3,16,1,'#d38c44')
   b(-7,-34,2,16,low);b(2,-34,2,16,low)
  }
  c.translate(12,-23);c.rotate(bend*1.44+.04*sin(clock*2))
  b(-3,-14,11,17,hide);b(-3,-15,3,13,low);b(5,-17,10,11,hide);b(10,-12,9,8,lit)
  b(16,-10,3,2,dark);b(9,-15,2,2,dark);b(6,-18,7,2,lit)
  if(pack){b(4,-27,3,11,low);b(9,-26,3,9,hide);b(13,-13,2,9,'#803424')}
  else{line(6,-17,1,-26,sand,2);line(9,-18,5,-27,sand,2);b(12,-5,3,6,low);b(0,-16,7,3,low)}
  c.restore()
 }
 function hen(x,y,d,s,t,peck){
  c.save();c.translate(x,y);c.scale(s*d,s);shadow(0,0,7)
  b(-3,-5,1,5,sand);b(2,-5,1,5,sand);b(-8,-13,4,7,dark);b(-10,-15,3,6,'#214447')
  b(-6,-11,12,8,'#87372c');b(-5,-10,8,5,'#d47c39')
  c.translate(4,-7);c.rotate(peck?1.4*Math.max(0,sin(t*9)):0)
  b(-1,-8,5,10,'#e99d48');b(-1,-10,5,3,'#b72e29');b(4,-5,3,2,sand);b(2,-6,1,1,dark);c.restore()
 }
 function begin(t,initial){
  if(!bag.length){
   bag=['pack','bread','goats','water',light<.5?'lamps':'hens','colt']
   for(let i=bag.length-1;i>0;i--){let j=Math.floor(pick(0,i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
   if(bag.at(-1)===previous)bag.reverse()
  }
  let kind=initial&&day===0?'pack':bag.pop()
  if(kind==='pack'&&initial)bag=bag.filter(v=>v!=='pack')
  previous=kind
  let speed=pick(22,32),dir=Math.random()<.5?-1:1
  let left=-X/k,right=(W-X)/k,meet=left+(right-left)*pick(.28,.49)
  if(D>=20)meet=Math.min(meet,414)
  let origin=dir>0?-115:1015
  if(initial){dir=1;origin=meet-55}
  group={kind,speed,dir,meet,origin,start:t,arrive:Math.abs(meet-origin)/speed,hold:pick(6,10),y:pick(410,419),color:Math.floor(pick(0,5))}
 }
 function draw(t){
  targets=[]
  if(day!==D){begin(t,true);day=D}
  if(!group){if(t<due)return;begin(t,false)}
  const {kind,speed,dir:d,meet,start,arrive,hold,y,color}=group
  let age=t-start,local=age-arrive,p=clamp(local/hold),pause=local>=0&&local<hold
  let travel=Math.min(local,0)+Math.max(0,local-hold),x=meet+d*travel*speed
  if(d*x>(d>0?1035:135)&&(!['water','lamps'].includes(kind)||travel*speed*.86>(d>0?meet+75:975-meet))){group=null;due=t+pick(10,32)*(1.35-D*.026)/activity;return}
  let step=pause?0:1,phase=travel*speed*.29,turn=pause?-d:d
  let bow=ease(p*5)*ease((1-p)*5),wave=t<waveUntil?.86+sin(t*10)*.14:0
  function tag(px,w,h,title,line){targets.push({x:px,y,w,h,title,line})}
  if(kind==='pack'||kind==='colt'){
   let pack=kind==='pack',a=x-51*d
   if(!pack){
    beast(a-43*d,y+2,d,.56,true,phase*1.45,step,0,false)
    tag(a-43*d,17,30,'The foal','It hurries to keep pace with its mother, ears bobbing in time.')
   }
   beast(a,y,d,.95,true,phase*.77,step,bow)
   human(x,y,d*(pause?-1:1),.91,color,'',phase,step,wave||bow*.42)
   tag(a,29,41,'A pack donkey',pause?'One particularly fine mouthful of grass has brought the whole journey to a halt.':'The baskets swing a little with each step.')
   tag(x,13,41,'The driver',pause?'“I told my brother we’d be home by sunset. I forgot to ask her.”':'“There’s a shorter way, if you don’t mind the climb.”')
  }else if(kind==='goats'){
   let a=x-39*d,bx=a-d*(41-17*bow)
   beast(a,y,d,.67,false,phase,step,bow)
   beast(bx,y+2-Math.max(0,sin(p*Math.PI*4))*bow*9,d,.44,false,phase*1.4,step||bow,0)
   human(x,y,turn,.69,2,'child',phase*1.2,step,wave||bow)
   tag(a,21,28,'A nanny goat','She has found a patch of thyme. Her kid has found a reason to jump.')
   tag(bx,16,23,'The kid','An excellent stone for leaping over. Almost as good from the other side.')
   tag(x,14,32,'The young goatherd','“The little one comes when I call. Usually the third time.”')
  }else if(kind==='hens'){
   let a=x-35*d
   for(let i=0;i<3;i++){
    let u=a-i*18*d+sin(t*2+i)*3
    hen(u,y+i*2,d,i?.58:1,t+i,pause);tag(u,11,20,'The hens','Somebody has a hole in a grain sack. The hens hope nobody notices.')
   }
   if(pause)for(let j=0;j<9;j++)b(a-36+j*5,y-2+j%4,2,1,sand)
   human(x,y,turn,.67,4,'child',phase,step,wave||bow*.3)
   tag(x,13,32,'A small errand','“I left with three. I keep turning round to make sure.”')
  }else{
   let bread=kind==='bread',water=kind==='water',lamps=kind==='lamps'
   let partner=x-d*(29+Math.max(0,-local)*7)
   if(!bread)partner=meet+30*d-d*travel*speed*.86
   let a=bread?turn:d,other=bread?d:-d
   let pass=ease((p-.28)*2.8)
   human(x,y,a,.92,color,bread?'basket':water?(p>.22&&p<.72?'pour':'jar'):'lamp',phase,step,0)
   human(partner,y+2,other,bread?.65:.88,(color+2)%5,bread?'child':water?'cup':pass>.55?'lamp':'',phase*1.2,step,bow*.36)
   if(bread&&p>.28)loaf(x-12*d+(partner-x+18*d)*pass-4,y-23+pass*9-sin(pass*Math.PI)*5)
   if(water&&pause){
    let cx=partner-10*d
    if(p>.28&&p<.66)for(let j=0;j<3;j++)b(cx-3+j,y-23+(t*21+j*4)%5,1,2,'#97deff')
   }
   tag(x,15,water?55:42,bread?'Fresh bread':water?'The water carrier':'A traveler',bread?'“The smallest loaf is still warm. Here, take it.”':water?'“There’s enough for both of us. The spring is a long walk from here.”':'A little oil remains in the lamp. Enough to help a neighbor find the road.')
   tag(partner,13,bread?32:42,bread?'A hungry child':'A neighbor',bread?'The crust goes first. It always does.':water?'He cups the water in both hands. A few drops reach the dust.':'Two small lights part company on the road.')
  }
 }
 return {draw,hit(x,y){
  let a=targets.filter(o=>Math.abs(o.x-x)<o.w+6&&y>o.y-o.h-3&&y<o.y+6).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]
  if(a)return [a.title,a.line]
 },greet(){waveUntil=clock+1.8}}
})()

// Wallpaper and controls
let walking=false,hiker,herd=[],goal,stamp=0,baaTime=0,chosen=0,captionTimer;
const $=q=>document.querySelector(q),canvas=$('canvas'),c=canvas.getContext('2d'),bg=new Image(),range=$('input'),ui=$('main')
const eastern=new Intl.DateTimeFormat('en-US',{month:'numeric',day:'numeric',timeZone:'America/New_York'})
function today(date=new Date()){
 let [m,d]=eastern.format(date).split('/').map(Number)
 return m===12?Math.min(d,25):m===1&&d<=6?25:1
}
let D,auto=true,ac,on=false,idx=0,particles=[],shots=[],W,H,k,X,Y,clock=0
const ticks=Array.from({length:25},(_,i)=>{
 let e=document.createElement('i'),n=i+1
 if(n===1||!(n%5)){e.className='major';e.innerHTML='<b>'+String(n).padStart(2,'0')+'</b>'}
 $('.scale').append(e);return e
})
function setDay(n,follow=false){
 resetWalk();auto=follow;D=Math.max(1,Math.min(25,n));range.value=D
 $('#day').textContent='December '+D
 range.setAttribute('aria-valuetext','December '+D)
 $('small').textContent=D===25?'Christmas Day':(25-D)+(D===24?' night':' nights')+' until Christmas'
 $('#live').textContent=auto?'Live':'Go live'
 $('#live').classList.toggle('preview',!auto)
 ticks.forEach((e,i)=>{e.classList.toggle('past',i<D);e.classList.toggle('current',i===D-1)})
 $('#prev').disabled=D===1;$('#next').disabled=D===25
 if(!auto)bell(D,0.045)
}
range.oninput=()=>setDay(+range.value)
$('#prev').onclick=()=>setDay(D-1)
$('#next').onclick=()=>setDay(D+1)
$('#live').onclick=()=>setDay(today(),true)
setDay(today(),true)
function check(){if(auto&&today()!==D)setDay(today(),true)}
setInterval(check,1000);document.addEventListener('visibilitychange',check)
function toggle(){ui.classList.toggle('hidden');ui.inert=ui.classList.contains('hidden');updateClock()}
$('#hide').onclick=toggle
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toggle()}}
if(!document.fullscreenEnabled)$('#full').hidden=true
function bell(n,volume=.07){
 if(!on)return
 const hz=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99][n%8],t=ac.currentTime
 for(let i of [1,2,3.005]){
 let o=ac.createOscillator(),g=ac.createGain()
 o.frequency.value=hz*i;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume/i**2,t+.05);g.gain.exponentialRampToValueAtTime(.00001,t+4/i)
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+4.1)
 }}
$('#sound').onclick=()=>{
 if(!ac){ac=new AudioContext();pastures(ac)}
 on=!on;if(on)ac.resume();else ac.suspend()
 $('#sound').setAttribute('aria-pressed',on)
 $('#waves').setAttribute('d',on?'M16 9q3 3 0 6M19 6q6 6 0 12':'M16 10l5 5m0-5-5 5')
}
window.onkeydown=e=>{
 if($('dialog').open)return
 if(e.key==='Escape'){if(ui.inert)toggle();else resetWalk()}
 if(e.key.toLowerCase()==='h'&&!e.repeat)toggle()
 if(e.key==='f')$('#full').click()
 if(e.key==='s')$('#sound').click()
 if(e.target!==range&&['ArrowLeft','ArrowRight'].includes(e.key))setDay(D+(e.key==='ArrowLeft'?-1:1))
}
function resize(){
 let p=Math.min(2,devicePixelRatio)
 W=canvas.width=Math.round(innerWidth*p);H=canvas.height=Math.round(innerHeight*p)
 k=Math.max(W/900,Math.min(H/506,Math.max(W/475,H/850)))
 X=Math.min(0,Math.max(W-900*k,W/2-k*(450+Math.min(1,Math.max(0,(900-W/k)/420))*110)))
 Y=(H-k*506)*(H>k*506?.60:.86)
 c.imageSmoothingEnabled=false
}
onresize=resize;resize()
canvas.onpointermove=e=>{canvas.style.cursor=hit(...point(e))?'pointer':'crosshair'}
canvas.onpointerdown=e=>{
 if(ui.inert){toggle();return}
 let x=(e.clientX*W/innerWidth-X)/k,y=(e.clientY*H/innerHeight-Y)/k
 if(interact(x,y))return
 shots.push([x,y,clock]);bell(Math.abs(Math.floor(x/45)))
}
const sin=Math.sin
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function glow(x,y,r,color){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function star(x,y,r){
 glow(x,y,r*1.9,'#ffca5e85')
 c.save();c.translate(x,y)
 for(let j=0;j<8;j++){
 let l=r*(j%2?.29:j%4?.62:j===4?1.32:1)
 c.fillStyle=j%2?'#ffda80':'#fff6c2';c.beginPath();c.moveTo(-r*.072,0);c.lineTo(0,-l);c.lineTo(r*.072,0);c.fill();c.rotate(Math.PI/4)
 }c.restore()
}
function shadow(x,y,w){c.fillStyle='#09152ba6';c.beginPath();c.ellipse(x,y,w,2.3,0,0,7);c.fill()}
const ink='#171b35',gold='#ffc766',skin='#c5784c'
function person(x,y,type,s,dir=1){
 const [dark,mid,light]=[
 ['#173669','#2d79ae','#a3e4e1'],['#562d37','#a35435','#efa45a'],['#382b47','#79505a','#e7ac75'],['#3c1e46','#902e50','#fa8271'],['#163447','#147078','#80c8ac'],['#432951','#754988','#ca90ad']][type]
 c.save();c.translate(x,y);c.scale(s*dir,s);shadow(0,0,14)
 const b=box
 b(-7,-5,16,5,ink);b(-8,-26,15,24,dark);b(-10,-14,18,12,dark);b(-11,-6,21,4,ink)
 b(-4,-26,11,23,mid);b(4,-24,3,21,light);b(-2,-15,2,11,dark)
 b(-6,-23,15,2,gold);b(-7,-28,13,6,dark)
 let t=Math.round(sin(clock*1.4+x))
 c.translate(0,t)
 b(-6,-41,12,14,ink);b(0,-38,7,10,skin);b(6,-34,3,3,'#f7b570');b(4,-35,2,2,ink)
 if(type)b(2,-31,6,5,'#402935')
 b(-8,-41,10,20,dark);b(-5,-43,11,4,mid);b(-7,-40,9,14,mid)
 b(-5,-43,12,2,light);b(-1,-40,3,13,light);b(-7,-36,2,11,dark)
 if(type===0||type===2){b(-7,-42,13,4,'#ffe5ae');b(-9,-39,8,14,'#d6aa83');b(-10,-30,7,9,'#ffe0ad');b(-8,-39,3,13,'#fff1c9')}
 if(type>=3){b(-7,-42,15,4,gold);for(let j=-7;j<=5;j+=6)b(j,-46,3,5,gold);b(-1,-41,3,3,mid);b(-5,-24,2,19,gold);b(8,-22,9,6,'#99502d');b(8,-23,10,2,gold);b(12,-22,2,5,gold)}
 if(type===1||type===2){b(12,-45,2,45,'#633524');b(12,-45,1,43,gold);b(13,-46,5,2,gold);b(17,-45,2,5,gold)}
 b(-3,-24,6,9,dark);b(0,-19,11,5,mid);b(2,-19,9,1,light);b(10,-19,4,4,'#fbb877')
 c.restore()
}
function sheep(x,y,s,dir,hop){
 c.save();c.translate(x,y);c.scale(dir*s,s);shadow(0,0,12)
 for(let i of [-7,-4,4,7])box(i+(hop?sin(clock*10+i)*1.6:0),-8,2,8,ink)
 box(-10,-14,19,10,'#a89484');box(-8,-16,15,9,'#ffe2ad');box(-11,-13,4,5,'#ffefc5')
 c.translate(0,Math.max(0,sin(clock*(.79+s*.3)+s*31)*6))
 box(6,-16,8,9,'#423449');box(4,-17,11,4,'#ffe4b7');box(11,-13,1,1,gold);c.restore()
}
function manger(){
 shadow(690,377,22)
 for(let i=0;i<14;i++){box(676+i*2,375-i,5,3,'#773e28');box(701-i*2,375-i,5,3,'#482632')}
 box(674,361,33,7,'#914628');box(672,360,37,3,gold)
 glow(690,355,55,'#ffcc55');glow(690,355,29,'#fff09c')
 box(682,354,20,6,'#fff7d9');box(686,352,13,4,'#fffade');box(679,351,8,7,'#ffbb77');box(680,350,6,2,'#ac5830');box(683,354,2,1,'#773924')
}
let seed=Math.floor(Math.random()*2147483645)+1
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<200;i++)particles.push([rand()*900,rand(),rand()*30])
let last=0,lastShot=0
function frame(ms){
 requestAnimationFrame(frame)
 if(ms-last<32)return
 last=ms;clock=ms/1000
 let t=clock
 c.setTransform(k,0,0,k,X,Y)
 box(-1,-Y/k,902,H/k+1,'#02092a')
 c.drawImage(bg,0,0,900,506)
 if(Y>0){
 let g=c.createLinearGradient(0,455,0,506);g.addColorStop(0,'#020d2000');g.addColorStop(1,'#020d20');c.fillStyle=g;c.fillRect(0,455,900,52);box(0,506,900,H/k,'#020d20')
 }
 sunlight(t)
 let dt=conditions(t);foliage(t,dt);town(t,dt)
 for(let [x,y,z] of particles){
 let a=.5+.5*sin(t*(.5+y)+z)
 c.globalAlpha=a*(1-light)
 let h=y*(186+Math.max(0,Y/k))-Math.max(0,Y/k)
 if(z<3)star(x,h,2+a*2);else box(x,h,1.2,1.2,'#fff0bc')
 }
 c.globalAlpha=1
 star(552,starY(),6+D*.95+sin(t*1.3)*1.8+(D===25?18:0))
 if(t>nextMeteor){nextMeteor=t+pick(.68,1.55)*(40-D*1.15);shots.push([pick(291,568),pick(64,178),t])}
 shots=shots.filter(([x,y,start])=>{
 let a=t-start
 if(a>2)return false
 for(let j=0;j<42;j++){
 let q=a-j*.016
 if(q<0||q>1.1)continue
 c.globalAlpha=(1-j/42)*sin(q*Math.PI/1.1)
 let xx=x+(q-.6)*320,yy=y+(q-.6)*119
 if(j===0)star(xx,yy,7);else box(xx,yy,2,1.4,'#ffe8a6')
 }
 c.globalAlpha=1;return true
 })
 glow(700,284,40+4*sin(t*7)+3*sin(t*13),'#ffb12399')
 glow(686,369,25+D*2+5*sin(t*2),'#ffad3344')
 wildlife(t);flock(t)
 if(D>=20){
 let x=[330,384,575,604,656,656][D-20]
 person(x+69,376,1,1.15,-1);person(x,379,0,D===25?.92:1.04)
 }
 if(D===25){
 person(590,381,3,1.09);person(561,385,4,1.14);person(620,388,5,.94)
 manger()
 }
 road.draw(t)
 for(let i=0;i<3+D*2;i++){
 let [x,y,z]=particles[i],a=.5+.5*sin(t*1.1+z)
 let xx=300+x*.57+10*sin(t*.48+z),yy=407-y*47+8*sin(t*.6+z)
 c.globalAlpha=a*(1-light*.86);glow(xx,yy,5,'#ffcb4b99');box(xx,yy,1.6,1.6,'#ffdf78')
 }
 c.globalAlpha=1;weatherFX(t)
}
bg.onload=()=>requestAnimationFrame(frame);bg.src='night.webp'

const point=e=>[(e.clientX*W/innerWidth-X)/k,(e.clientY*H/innerHeight-Y)/k]
const starY=()=>Math.max(111,72-Y/k)
function resetWalk(){
 walking=false;second=null;herd=[];hiker=null;clearTimeout(captionTimer)
 $('#caption').hidden=$('#stop').hidden=true
}
function bleat(){
 if(!on)return
 let o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter(),t=ac.currentTime
 o.type='sawtooth';f.type='bandpass';f.frequency.value=880
 for(let j=0;j<51;j++)o.frequency.linearRampToValueAtTime(285+sin(j*.55)*15-j*1.9+42*sin(j*.065),t+j*.01)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.065,t+.055);g.gain.exponentialRampToValueAtTime(.0001,t+.51)
 o.connect(f).connect(g).connect(ac.destination);o.start();o.stop(t+.53)
}
function approach(a,b,v,dist=0){
 let dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy),m=Math.min(l-dist,v)
 if(m<=0)return 0
 a.x+=dx*m/l;a.y+=dy*m/l;if(Math.abs(dx)>.3)a.dir=Math.sign(dx)
 return Math.abs(sin(clock*10))*2
}
function flock(t){
 let dt=Math.min(.09,t-stamp);stamp=t
 if(!herd.length&&D>=4)herd=[[495,389,1,-1],[455,395,.83,1],[520,383,.76,-1],[D===25?410:560,395,1,1],[753,383,.9,-1]].filter((_,i)=>D>=[4,7,10,16,25][i]).map(([x,y,s,dir])=>({x,y,s,dir}))
 if(!hiker&&D>=12)hiker={x:476,y:384,dir:-1}
 if(D>=18&&!second)second={x:531,y:390,dir:1}
 let step=walking?approach(hiker,goal,dt*44):hiker?wander(hiker,t,dt,D===21?8:23,6):0
 if(walking&&chosen===1)person(476,384,2,.88,-1)
 if(hiker)person(hiker.x,hiker.y-step,walking&&chosen===1?1:2,.88,hiker.dir)
 if(second&&(!walking||chosen!==1)){
  let stride=wander(second,t,dt,D===25?7:15,5)
  person(second.x,second.y-stride,1,.99,second.dir)
 }
 herd.forEach((a,i)=>{
 let hop=walking?approach(a,i?herd[i-1]:hiker,dt*54,i?26:30):wander(a,t,dt,i===4?9:17,7)
 if(walking&&hop&&t>baaTime){bleat();baaTime=t+3+Math.random()*4}
 sheep(a.x,a.y-hop,a.s,a.dir,hop)
 })
 if(walking&&step)shadow(goal.x,goal.y,5)
}
function hit(x,y){
 let passer=road.hit(x,y);if(passer)return passer
 let near=(a,b,w=17,h=25)=>Math.abs(x-a)<w&&Math.abs(y-b)<h
 if(near(690,364,18,14)&&D===25)return ['The manger','An animal’s feeding trough. Tonight it holds the one nobody had room for.']
 if(hiker&&near(hiker.x,hiker.y-20))return ['The shepherd','“Would you mind taking a turn? They know the sound of the staff.”',0]
 if(second&&near(second.x,second.y-22,13))return ['The shepherd','“If you count four, count again. One of them is awfully good at hiding.”',1]
 if(herd.some(a=>near(a.x,a.y-9,16,15)))return ['A sheep','She inspects your sleeve for barley. The results are disappointing.']
 if(D>=20){
 let a=[330,384,575,604,656,656][D-20]
 if(near(a,357))return ['Mary','She keeps a hand on her side. For a moment, even the sheep are quiet.']
 if(near(a+69,352))return ['Joseph','He tests a beam with his palm. A carpenter’s habit.']
 }
 if(D===25&&near(590,360,46,30))return ['The wise men','Three gifts, a very long road, and a star they could pick out of a thousand.']
 if(birds.some(b=>near(b.px,b.py,12,11)))return ['A little bird','It takes three hops to inspect a roof and only one to decide it belongs to you.']
 if(near(700,284,19))return ['Oil lamp','A little clay, a twist of flax, and enough oil to see you through the watch.']
 if(near(552,starY(),32,38))return ['The star','You look away, then look back. It’s brighter than you remember.']
 if(near(690,304,122,80))return ['The stable','The straw smells of summer. Something small is rustling in the rafters.']
 if(x>803||x>677&&y<183)return ['The olive tree','There are initials in the bark. The tree has almost grown around them.']
 if(x<331&&y>165&&y<370)return ['Bethlehem','Every spare room is taken. From somewhere behind the gate comes the smell of fresh bread.']
 if(y>275&&y<370&&x<560)return ['The road','The road doubles back on itself. Your feet object to this arrangement.']
 if(y>370)return ['The pasture',D>=12?'Tap a shepherd to take the flock for a walk.':'The grass bends in the breeze. The shepherd arrives on December 12.']
}
function interact(x,y){
 if(walking){goal={x:Math.max(30-X/k,Math.min((W-X)/k-30,x)),y:Math.max(374,Math.min(431,y))};return true}
 if(road.hit(x,y))road.greet()
 let data=hit(x,y);clearTimeout(captionTimer);$('#caption').hidden=!data
 if(!data)return false
 let [name,line,id]=data;chosen=id
 $('#caption strong').textContent=name;$('#caption p').textContent=line;$('#lead').hidden=id===undefined
 if(name==='A sheep')bleat();else bell(name.length%8,.048)
 if(id===undefined)captionTimer=setTimeout(()=>$('#caption').hidden=true,6000)
 return true
}
$('#lead').onclick=()=>{
 walking=true
 if(chosen===1)hiker={...second}
 goal={...hiker};$('#caption').hidden=true;$('#stop').hidden=false;bleat()
}
$('#dismiss').onclick=()=>$('#caption').hidden=true
$('#stop').onclick=resetWalk
const dayArt=new Image(),modal=$('dialog'),clamp=n=>Math.min(1,Math.max(0,n))
dayArt.src='day.webp'
let place=JSON.parse(localStorage.getItem('advent-wallpaper:town')||'null')||{lat:33.75,lon:-84.39,name:'Atlanta',tz:'America/New_York'}
let light=0,solar=0,code=0,cloud=0,report='Loading weather',seq=0
function updateClock(){
 let now=new Date(),t=now.getTime()/86400000,rad=Math.PI/180
 let g=2*Math.PI*(t-Date.UTC(now.getUTCFullYear(),0,1)/86400000-.5)/365.25
 let dec=.006918-.399912*Math.cos(g)+.070257*sin(g)-.006758*Math.cos(2*g)+.000907*sin(2*g)-.002697*Math.cos(3*g)+.00148*sin(3*g)
 let eq=229.18*(.000075+.001868*Math.cos(g)-.032077*sin(g)-.014615*Math.cos(2*g)-.040849*sin(2*g))
 let ha=((t%1)*360+place.lon+eq/4+360)%360-180,lat=place.lat*rad
 let altitude=Math.asin(sin(lat)*sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(ha*rad))/rad
 light=clamp((altitude+7)/13);solar=clamp(.5+ha/180)
 const time=now.toLocaleTimeString('en-US',{timeZone:place.tz,hour:'numeric',minute:'2-digit'})
 const meridiem=document.createElement('em')
 meridiem.style.fontStyle='normal'
 meridiem.textContent=time.slice(-2)
 $('#weather strong').replaceChildren(time.slice(0,-2).trimEnd(),ui.inert?'':' ',meridiem)
 $('#forecast').textContent=place.name+' · '+report
 $('#info').textContent=place.name+' · '+report
}
async function weather(){
 let id=++seq
 try{
 let r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+place.lat+'&longitude='+place.lon+'&current=temperature_2m,weather_code,cloud_cover&temperature_unit=fahrenheit&timezone=auto',{signal:AbortSignal.timeout(10000)})
 let data=await r.json()
 if(id!==seq)return
 let w=data.current;code=w.weather_code;cloud=w.cloud_cover/100
 place.tz=data.timezone||place.tz
 report=Math.round(w.temperature_2m)+'°F · '+(code>=95?'Storm':snow()?'Snow':code>=51?'Rain':code>=45?'Fog':code===3?'Overcast':code===2?'Partly cloudy':code===1?'Mostly clear':'Clear')
 }catch{if(id===seq){report='Weather offline';code=cloud=0}}
 updateClock()
}
function choose(lat,lon,name,tz){
 place={lat:+lat.toFixed(2),lon:+lon.toFixed(2),name,tz};localStorage.setItem('advent-wallpaper:town',JSON.stringify(place))
 modal.close();report='Loading weather';updateClock();weather()
}
$('#weather').onclick=()=>modal.showModal()
$('#close').onclick=()=>modal.close()
$('#locate').onclick=()=>{
 let fail=()=>$('section').textContent='Location unavailable. Search for a city instead.'
 $('section').textContent='Locating…'
 if(!navigator.geolocation)return fail()
 navigator.geolocation.getCurrentPosition(({coords})=>{if(modal.open)choose(coords.latitude,coords.longitude,'Local',Intl.DateTimeFormat().resolvedOptions().timeZone)},fail,{timeout:9000})
}
$('form').onsubmit=async e=>{
 e.preventDefault();let out=$('section');out.textContent='Searching…'
 try{
 let r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=4&name='+encodeURIComponent($('form input').value.trim()),{signal:AbortSignal.timeout(8000)})
 let {results}=await r.json();out.textContent=results?'':'No matches. Try a nearby city.'
 for(let a of results||[]){let b=document.createElement('button');b.textContent=[a.name,a.admin1,a.country_code].filter(Boolean).join(', ');b.onclick=()=>choose(a.latitude,a.longitude,a.name,a.timezone);out.append(b)}
 }catch{out.textContent='City search unavailable. Try again later.'}
}
function snow(){return code>=71&&code<=77||code===85||code===86}
function sunlight(t){
 if(!light||!dayArt.naturalWidth)return
 c.globalAlpha=light
 if(Y>0){let g=c.createLinearGradient(0,-Y/k,0,2);g.addColorStop(0,'#096baf');g.addColorStop(1,'#35b5d5');c.fillStyle=g;c.fillRect(0,-Y/k,901,Y/k+1)}
 c.drawImage(dayArt,0,0,900,506)
 if(Y>0){let g=c.createLinearGradient(0,454,0,505);g.addColorStop(0,'#051a2500');g.addColorStop(1,'#020d20');c.fillStyle=g;c.fillRect(0,454,900,52)}
 c.globalAlpha=sin(light*Math.PI)*.32;box(0,-Y/k,901,H/k+1,'#ff9853')
 c.globalAlpha=light*(1-cloud*.96)
 let x=270+solar*310,y=Math.max(65-Y/k,198-124*sin(solar*Math.PI))
 glow(x,y,85,'#ffeaa1');c.fillStyle='#fff6bc';c.beginPath();c.arc(x,y,15,0,7);c.fill()
 c.globalAlpha=1
}
function weatherFX(t){
 c.globalAlpha=cloud*.37;box(0,-Y/k,901,H/k+1,'#384a62');c.globalAlpha=1
 if(code===45||code===48){glow(420,300,590,'#e1ebefbc');return}
 if(code<51)return
 let flake=snow()
 for(let [x,y,z] of particles){
 let h=H/k+20,p=(y*h+t*(flake?19+z:260+z*4))%h
 c.globalAlpha=.28+y*.5
 box((x+900+sin(t+z)*3+p*.15*wind)%900,p-Y/k-10,flake?2:1,flake?2:8,flake?'white':'#cde8ff')
 }
 c.globalAlpha=1
}
updateClock();weather();setInterval(updateClock,10000);setInterval(weather,900000)
