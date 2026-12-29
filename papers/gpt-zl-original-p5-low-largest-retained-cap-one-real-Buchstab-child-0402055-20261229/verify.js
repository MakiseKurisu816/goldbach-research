"use strict";
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,Kunused=999000n,a=157330n,end=200000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=15*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}
function rr(L,U,d){return [fl(Rl[Number(ce((U-d)*J,d))]*d,U),ce(Ru[Number(fl((L-d)*J,d))]*d,L)];}
function oo(L,U,d){
 let x=Number(fl(L*J,d)),y=Number(ce(U*J,d)),l=Ol[x],u=Ou[x];
 for(let i=x+1;i<=y;i++){if(Ol[i]<l)l=Ol[i];if(Ou[i]>u)u=Ou[i];}
 return [l-cv,u+cv];
}
const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [fl(min(...p),T),ce(max(...p),T)];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const p2=a=>mul(a,a);
const int=(a,n,d)=>[fl(a[0]*n,d),ce(a[1]*n,d)];

const vn=new Int32Array(600001);
for(let a=0;a<vn.length;a++){
 const x=BigInt(a);
 vn[a]=Number(min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n));
}
const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}

const b=48000,step=250,B=b/step,NI=2000,M=192000,G=299000,th=499990;
const K=10; // literal divisor must fit the half root.
const hh=()=>Array.from({length:K+1},()=>Array(NI+1).fill(0n));
const H=hh();H[0][0]=T;
const ceilN=(x,y)=>Math.floor((x+y-1)/y);
const normSw=ce(3391366285n*561462n*E*T,10n**15n*48000n);
const tiers=Array.from({length:K+1},()=>[0n,0n,0]);
const terminal=Array.from({length:6},()=>[0n,0n,0]);
const coefCache=new Map();
function C(n){if(!coefCache.has(n)){const R=E-2n*BigInt(n);coefCache.set(n,R<=0n?0n:fl(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n));}return coefCache.get(n);}
function vint(l,h){if(l>h||l<0||h>=vn.length)return -1;return Math.min(vn[l],vn[h])-51;}
function realCap(x,X,q,Q,k){
 if(k===1){return 2*Q<vint(q,Q)?vint(q,Q):0;}
 let full=2*Q, tj=[0,Q];
 for(let j=2;j<=k;j++){tj[j]=Math.min(Q,ceilN(X-q-(k-j)*b,j-1));full=Math.max(full,X+tj[j]-(k-j)*b);}
 let d=0; 
 function accept(l,h,s){const v=vint(l,h);if(v>full&&v>s&&v>d)d=v;}
 accept(q,Q,0);accept(x,X,0);accept(x-Q,X-q,X+Q); 
 for(let i=2;i<k;i++){
  const l=q+Math.floor((i-1)*(x-q)/(k-1)),h=Math.min(i*Q,X-(k-i)*b);
  accept(l,h,0);
  const sl=Math.max(i*b,x-(k-i)*Q),sh=Math.min(ceilN(i*(X-q),k-1),X-q-(k-i-1)*b);
  let F=0;
  for(let j=1;j<=k-i;j++)F=Math.max(F,Math.min(sh+2*tj[j]+(j-1)*Q,X+tj[j]-(k-i-j)*b));
  accept(sl,sh,F);
 }
 return d;
}
const Fupper=t=>ce(pr(t)[1]*E,48000n);
const Flower=t=>fl(pr(t)[0]*E,48000n);
const fupper=t=>t<=2*b?0n:ce(pr(t)[3]*E,48000n);
const flower=t=>t<=2*b?0n:fl(pr(t)[2]*E,48000n);
function oldTerminal(x){
 return x>=th?fl(2n*T*E**2n,48000n**2n):min(fl(2n*T*E,BigInt(th-x)),fl(2n*T*E**2n,48000n**2n));
}
function prices(x,X,D,sw){
 if(x<451990&&X>451990)return [0n,0n];
 let U=0n,L=0n;
 if(X<=451990){
  if(sw)U=max(0n,Flower(th-x)-normSw);
  if(D>th&&D-X>b){
   U=max(U,Flower(th-x)-Fupper(D-x));
   // f(new)-f(old) is first increasing then decreasing at old index 2,
   // so the true same-angle minimum is at a shared endpoint.
   L=max(0n,min(flower(D-x)-fupper(th-x),flower(D-X)-fupper(th-X)));
  }
 }else{
  const ou=oldTerminal(x);
  if(sw)U=max(0n,ou-normSw);
  if(D-X>b){
   U=max(U,ou-Fupper(D-X));
   L=flower(D-X);
  }
 }
 return [L,U];
}

const fL=Array(15*jn+1), fU=Array(15*jn+1), FL=Array(15*jn+1), FU=Array(15*jn+1);
for(let i=0;i<=15*jn;i++){
 const z=BigInt(i);
 fL[i]=i<=2*jn?0n:max(0n,fl((Bl[i]-Ru[i-jn])*J,z));
 fU[i]=i<=2*jn?0n:max(0n,ce((Bu[i]-Rl[i-jn])*J,z));
 FL[i]=i===0?0n:i<=3*jn?fl(2n*T*J,z):fl((Bl[i]+Rl[i-jn])*J,z);
 FU[i]=i===0?0n:i<=3*jn?ce(2n*T*J,z):ce((Bu[i]+Ru[i-jn])*J,z);
}
function parent(x,X,q,Q,k){
 let full=2*Q,tj=[0,Q];
 for(let j=2;j<=k;j++){tj[j]=Math.min(Q,ceilN(X-q-(k-j)*b,j-1));full=Math.max(full,X+tj[j]-(k-j)*b);}
 let book=[[0,0,full],[q,Q,k===1?-1000000:full],[x,X,-1000000]];
 if(k>1)book.push([x-Q,X-q,X+Q]);
 for(let i=2;i<k;i++){
   book.push([q+Math.floor((i-1)*(x-q)/(k-1)),Math.min(i*Q,X-(k-i)*b),full]);
   const sl=Math.max(i*b,x-(k-i)*Q),sh=Math.min(ceilN(i*(X-q),k-1),X-q-(k-i-1)*b);
   let F=0;
   for(let j=1;j<=k-i;j++)F=Math.max(F,Math.min(sh+2*tj[j]+(j-1)*Q,X+tj[j]-(k-i-j)*b));
   book.push([sl,sh,F]);
 }
 return [full,book];
}
const childRows=[];
for(let li=19500;li<48000;li+=500){
  let hi=Math.min(48000,li+500),a=BigInt(li),b=BigInt(hi);
  childRows.push([li,hi,fl((b-a)*T*E,a*b)]);
}
let gainDown=0n,gainUp=0n,against=[0n,0n],selected=0,loops=0,capHigh=0,newBy=Array.from({length:11},()=>[0n,0n,0n,0n,0n,0n]);
function extra(k,l,u,q,Q,w,D0){
 if(k<2||k>5||u>451990||l<230000)return;
 const D=Math.max(D0,th);
 const [full,book]=parent(l,u,q,Q,k);
 let cf=0n,cF=0n;nnew=0;
 const enableLower=D-u>=2*b;
 for(let [xl,xu,hx] of childRows){
   let a=Math.max(full,u+2*xu,D),d=a;
   for(let [L,H,c] of book){
    const V=vint(L+xl,H+xu);
    if(V>d&&V>c+xu)d=V;
   }
   if(d<=a)continue;
   const lo=Math.floor((D-u-xu)*jn/xu),hi=ceilN((D-l-xl)*jn,xl),dd=Math.floor((d-D)*jn/xu);
   if(dd<=0||hi+dd>15*jn||lo+dd<=2*jn) {
     if(!enableLower||dd<=0||hi+dd>15*jn)continue;
   }
   capHigh=Math.max(capHigh,d);loops++;
   let df=0n,dF=0n;
   if(lo+dd>2*jn)df=max(0n,min(fL[lo+dd]-(lo<=2*jn?0n:fU[lo]),fL[hi+dd]-(hi<=2*jn?0n:fU[hi])));
   if(enableLower && hi>jn) dF=max(0n,FL[hi]-FU[hi+dd]);
   if(df||dF){nnew++;cF+=df*hx;cf+=dF*hx;}
 }
 if(!cf&&!cF)return;
 const [prevL,prevU]=prices(l,u,D0,true);
 const first= D>th?Flower(th-l)-Fupper(D-l):0n;
 const newTop=max(0n,first+fl(cF,T)-prevU);
 const newBot=fl(cf,T);
 if(newTop===0n&&newBot===0n)return;
 const v=C(u)*w;
 const loseLo= v*(k%2?newTop:newBot)/T**2n;
 const dropHi= v*(k%2?newBot:newTop)/T**2n;
 gainDown+=loseLo;gainUp+=dropHi;selected++;
 let a=newBy[k];a[0]+=loseLo;a[1]+=dropHi;a[2]++;a[3]+=BigInt(nnew);a[4]+=v*newTop/T**2n;a[5]+=v*newBot/T**2n;
}
let nnew=0;

let n=0,nt=0,top=0,lowL=0n,lowU=0n,highL=0n,highU=0n;
function credit(k,x,X,w,D,isTerminal){
 const [l,u]=prices(x,X,D,true);if(l<=0n&&u<=0n)return;
 const z=C(X),L=z*w*(k%2?u:l)/T**2n,U=z*w*(k%2?l:u)/T**2n;
 if(L<=0n&&U<=0n)return;
 if(isTerminal){highL+=L;highU+=U;terminal[k][0]+=L;terminal[k][1]+=U;terminal[k][2]++;nt++;}
 else{lowL+=L;lowU+=U;tiers[k][0]+=L;tiers[k][1]+=U;tiers[k][2]++;top=Math.max(top,D);n++;}
}
function bm(j,m){
 const z=BigInt(j*step),dv=BigInt(step);
 let f=1n;for(let i=2;i<=m;i++)f*=BigInt(i);
 return fl(T*(2n*dv)**BigInt(m),(2n*z+dv)**BigInt(m)*f);
}
// Before bin j, H is the literal harmonic sum over its strictly smaller bins.
// Add n_j actual distinct prime labels in j with the true 1/n_j! ordered volume.
for(let j=B;j<=(500000-G)/step;j++){
 const q=j*step,Q=q+step,mm=Array.from({length:Math.min(K,Math.floor(NI/j))+1},(_,m)=>m?bm(j,m):T);
 for(let k=K;k>=1;k--){
  const low=k*B,hi=Math.min(NI-k,k*j),hx=H[k];
  if(hi<low)continue;
  const add=Array(hi-low+1).fill(0n);
  for(let m=1;m<=k&&m<mm.length;m++){
   const sh=m*j, y=H[k-m],end=Math.min(hi-sh,(k-m)*(j-1));
   for(let l=(k-m)*B;l<=end;l++){const w=y[l]*mm[m]/T;if(w>0n){hx[l+sh]+=w;add[l+sh-low]+=w;}}
  }
  if(Q>M)continue;
  for(let i=0;i<add.length;i++) if(add[i]>0n){
    const x=(i+low)*step,X=x+k*step;if(X>500000)continue;
    const D=realCap(x,X,q,Q,k);credit(k,x,X,add[i],D,false);extra(k,x,X,q,Q,add[i],D);
  }
 }
}
// Exactly one giant d prime is possible; all remaining labels are below .201.
for(let j=G/step;j<NI;j++){
 const q=j*step, h=bm(j,1);
 for(let k=1;k<terminal.length;k++){
  for(let z=(k-1)*B;z<=NI-j-k;z++){
   const x=(j+z)*step,X=x+k*step;
   if(x<451990||X>500000)continue;
   const mass=H[k-1][z]*h/T;if(mass>0n)credit(k,x,X,mass,0,true);
  }
 }
}
// Recovered exactly from old published marked+extended scripts: actual covered
// largest-box upper endpoint <=.192; no other old grain is abandoned.
const oldLo=337181250109791726250889n+1395917250341611242755n;
const oldHi=337377793534097220272540n+1772594454779807124964n;
const finL=18674988866319437723970052n+lowL-oldLo+highL;
const finU=21027932822949955869186212n-lowU+oldHi-highU; // outward upper scaled to 10^25.
const vals={n,nt,top,lowL:String(lowL),lowU:String(lowU),highL:String(highL),highU:String(highU),
 gains:[lowL-oldLo+highL,lowU-oldHi+highU].map(String),final:[finL,finU].map(String),
 tiers:tiers.map(a=>a.map(String)),terminal:terminal.map(a=>a.map(String))};
const expected='{"n":1701026,"nt":184213,"top":597324,"lowL":"400329032723753004692225","lowU":"404212085711532450427462","highL":"12096233896367016022646","highU":"13671643394069797868412","gains":["73848099259986683221227","78733341116725220898370"],"final":["18748836965579424407191279","20949199481833230648287842"],"tiers":[["0","0","0"],["158124424744542244244","158526234540593321746","493"],["58184665987305054860523","58466267805789057546253","166176"],["231041042884746193366111","228370974267194245121496","311061"],["98222044496237195944723","106579119733217774612583","351220"],["12400328408073436636601","10163244152703210301641","321094"],["317674060216971543392","471775552316671728729","257230"],["5150710162640214013","2166720317510590601","175140"],["1750948469702513","11245399716219917","89032"],["1318500180105","53670979453","28900"],["0","5043","680"]],"terminal":[["0","0","0"],["8711027819268942083411","0","191"],["0","13620114440779195535534","97945"],["3385206070291942899556","0","61047"],["0","51528953290602332878","24534"],["6806131039679","0","496"]]}';
if(JSON.stringify(vals)!==expected)throw Error("same cubic profile direction/shape receipt");
console.log(JSON.stringify(vals));

const oldFinalLo=18985173889535480233496989n,oldFinalHi=20714458724001619304433870n;
const newFinal=[oldFinalLo+gainDown,oldFinalHi-gainUp];
const result={selected,loops,capHigh,down:String(gainDown),up:String(gainUp),newBy:newBy.map(a=>a.map(String)),final:newFinal.map(String)};
if(JSON.stringify(result)!=="{\"selected\":642316,\"loops\":27357270,\"capHigh\":597324,\"down\":\"4013694992854898766264\",\"up\":\"4020557266885217874487\",\"newBy\":[[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],[\"95098134210674162121\",\"95189786281998778772\",\"61379\",\"1797457\",\"95189786281998778772\",\"95098134210674162121\"],[\"1250116836359209540899\",\"1256675776189653308134\",\"174472\",\"5861808\",\"1250116836359209540899\",\"1256675776189653308134\"],[\"2224348322383313624665\",\"2236697466377038950632\",\"205835\",\"7154931\",\"2236697466377038950632\",\"2224348322383313624665\"],[\"444131699901701438579\",\"431994238036526836949\",\"200630\",\"7593328\",\"444131699901701438579\",\"431994238036526836949\"],[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\",\"0\"]],\"final\":[\"18989187584528335132263253\",\"20710438166734734086559383\"]}")throw Error("same true child directed receipts");
const raw=[39363959696912784320567080n-2n*newFinal[1],39483131275597738928914190n-2n*newFinal[0]];
if(raw[0]!==-2056916636556683852551686n||raw[1]!==1504756106541068664387684n)throw Error("same raw endpoint ledger");
console.log(JSON.stringify({...result,raw:raw.map(String)}));
