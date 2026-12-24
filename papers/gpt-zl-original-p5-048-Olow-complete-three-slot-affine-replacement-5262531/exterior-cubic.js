"use strict";
const E=1000000n,P=10n**28n,a=157330n,D=499640n,T=499300n,b=48000n;
const ce=(n,d)=>(n+d-1n)/d, lo=(n,d)=>n/d, mn=(x,y)=>x<y?x:y, mx=(x,y)=>x>y?x:y;
const logMemo=new Map();
function L(p,q){
 if(p===q)return [0n,0n];
 if(p<q)throw Error("L sgn");
 const key=[p,q].join("/"); if(logMemo.has(key))return logMemo.get(key);
 const z0=lo(P*(p-q),p+q),z1=ce(P*(p-q),p+q); if(z1*2n>=P)throw Error("log argument > 3");
 const z20=z0*z0/P,z21=ce(z1*z1,P);let t0=z0,t1=z1,l=0n,h=0n;
 for(let j=0n;j<56n;j++){const d=2n*j+1n;l+=t0/d;h+=ce(t1,d);t0=t0*z20/P;t1=ce(t1*z21,P);}
 h+=ce(t1*P,113n*(P-z21));const out=[2n*l,2n*h];logMemo.set(key,out);return out;
}
function C(t) {const y=E-2n*t,d=2n*E**5n,n=P*y**3n*(5n*E*E-3n*y*y);return [lo(n,d),ce(n,d)];}
function F2du(t){const n=30n*t*t*E**3n-100n*t**3n*E*E+120n*t**4n*E-48n*t**5n;return [lo(P*n,E**5n),ce(P*n,E**5n)];}

const OLD=[[0,0,40381993252289841734334416970n],[275000,315000,38577462661711906452942532128n],[315000,350000,36603277126476481537947407766n],[350000,380000,35020713847865072077120960727n],[380000,420000,34120023781427209517624825926n],[420000,450000,36197059136921420901072875779n],[450000,478000,38527461822371008591273305171n]];
const OLDLO=[[0,0,11880026348714316760498823100n],[275000,315000,13856274498432913578680667639n],[315000,350000,16156867345241575795739380033n],[350000,380000,18004351585535382601806958877n],[380000,420000,19054247088656227499609645642n],[420000,450000,16977408648576483362807761116n],[450000,478000,14303113638849508091498114658n]];
const R=10n**12n,T0=499300n;
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b);
const fl=(a,b)=>a>=0n?a/b:-ce(-a,b);
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function bins(l,h,extra=[]){const out=[];for(let x=l;x<h;){let y=mn(x+100n,h);for(const e of extra)if(x<e&&e<y)y=e;out.push([x,y]);x=y;}return out;}
function oldRate(l,u,k){let h=OLD[0][2];for(let i=1;i<OLD.length;i++){const [a,b,q]=OLD[i];for(let j=0;j<k;j++)if(l[j]<=b&&u[j]>=a)h=mn(h,q);}return h;}
let posUp=0n,thirdUp=0n;
for(const [x,y] of bins(2n*a,T0))posUp+=ce(2n*E*(y-x)*C(x)[1]*L(y-a,a)[1],P*x*(D-y));
for(const [x,y] of bins(3n*a,T0))thirdUp+=ce(2n*E*(y-x)*C(x)[1]*(y-3n*a)**2n,12n*a**3n*(D-y));

const WJ=12000n,NW=Number(WJ), BB=48000n,BEND=498000n;
const rl=[],ru=[],ssL=[0n],ssU=[0n],bl=[],bu=[];
const wp=ce(P,4n*WJ**3n);
for(let i=0;i<=15*NW;i++){
 const j=BigInt(i);
 rl[i]=i<=NW?P:(ssL[i]-ssL[i-NW+1])/(j-1n);
 ru[i]=i<=NW?P:ce(ssU[i]-ssU[i-NW],j);
 ssL[i+1]=ssL[i]+rl[i];ssU[i+1]=ssU[i]+ru[i];
 bl[i]=i<=2*NW?P:bl[i-1]+bl[i-NW-1]/(2n*(j-WJ-1n))+bl[i-NW]/(2n*(j-WJ))-wp;
 bu[i]=i<=2*NW?P:bu[i-1]+ce(bu[i-NW-1],2n*(j-WJ-1n))+ce(bu[i-NW],2n*(j-WJ))+wp;
}
const wt=new Map();
function prof(d){
 if(wt.has(d))return wt.get(d);
 if(d<=0n)throw Error("positive support");
 let fu,fl1,gu=0n,gl=0n;
 const a=Number(d*WJ/BB),b=Number(ce(d*WJ,BB));
 if(d<=3n*BB){fu=ce(2n*BB*P,d);fl1=2n*BB*P/d;}
 if(d>2n*BB){
  const lo=bl[a]*BB/d, hi=ce(bu[b]*BB,d),rlo=rl[b-NW]*BB/d,rhi=ce(ru[a-NW]*BB,d);
  gu=max(0n,hi-rlo);gl=max(0n,lo-rhi);
  if(d>3n*BB){fu=hi+rhi;fl1=lo+rlo;}
 }
 const x=[fl1,fu,gl,gu];wt.set(d,x);return x;
}
const bRateCache=new Map();
function bRate(D1,A){
 const key=Number(D1)*1000000+Number(A);
 if(bRateCache.has(key))return bRateCache.get(key);
 const u=prof(D),v=prof(D1);
 let gu=max(0n,u[0]-v[1])*E/BB,gl=max(0n,v[2]-u[3])*E/BB;
 for(let x=BB;x<A;){
  let X=min(x+250n,A);
  if(x<2n*BB&&X>2n*BB)X=2n*BB;
  const c=C(X)[0],m0=prof(D-x),m1=prof(D1-X);
  const qF=max(0n,m0[0]-m1[1]),qf=max(0n,m1[2]-m0[3]);
  const hm=prof(X)[0],hp=x<2n*BB?0n:prof(x)[2];
  const den=2n*BB*BB*P*P;
  const mul=c*(X-x)*E;
  gu+=mul*(hp*qF+hm*qf)/den;
  gl+=mul*(hp*qf+hm*qF)/den;
  x=X;
 }
 const out=[gu,gl];bRateCache.set(key,out);return out;
}

const caps=new Map(),rates=new Map();let maxcap=0;
function alpha(l,u){
 const h=Math.floor(l/500)*500,H=Math.ceil(u/500)*500;
 if(h<220000||H>=500000||h>H)return null;
 const k=h*1000000+H;if(caps.has(k))return caps.get(k);
 const A=h-600,B=Math.min(1000000-2*H,Math.floor((57000000-32*H-32*A)/160),Math.floor((32000000-23*H-16*A)/73))-200;
 const DD=Math.floor((A+B)/500)*500;
 if(B<=0||DD<=499640){caps.set(k,null);return null;}
 if(DD>=600000||A>=h||2*H+B>=1e6||57000000<=32*H+32*A+160*B||32000000<=23*H+16*A+73*B)throw Error("physical strict walls");
 maxcap=Math.max(maxcap,DD);
 const Lt=Math.floor((A-100)/500)*500;
 const q=bRate(BigInt(DD),mn(BigInt(Lt),BEND));caps.set(k,q);return q;
}
function density(r,Lo,Hi,scope){
 let l=BigInt(Lo[0]+Lo[1]),u=BigInt(Hi[0]+Hi[1]),t=E-u,U=E-l;
 if(r===3){const g=R*60n*max(0n,2n*(BigInt(Lo[0])**2n+BigInt(Lo[1])**2n+BigInt(Lo[2])**2n)-E**2n)/E**2n;return scope===2?max(g,R*60n*t*max(0n,E-3n*u)/E**2n):g;}
 if(r===4) return 16n*max(0n,fl(R*30n*t,E)-ce(R*15n*E,t)+fl(R*15n*l**2n,E*U)-ce(R*3n*u**3n,E*t**2n)+fl(R*5n*l*E,U**2n));
 if(r===5)return R*2880n;
 if(r===6){const V=Hi.slice(0,6).reduce((n,k)=>n+BigInt(k)**2n,0n),q=isqrt(V);return R*5760n*E/(q*q<V?q+1n:q);}
 throw Error("rank");
}
function run(r,step,scope) {
 const grid=[];
 for(let l=48000;l<500000;){let h=Math.min(500000,l+step);if(l<157330&&h>157330)h=157330;grid.push([l,h]);l=h;}
 const picked=[],Lo=[],Hi=[],rs=r-1;let tot=0n,rankMass=0n,boxes=0,use=0,maxScore=0n;
 const denom=R*E**BigInt(rs),facts=[1n,1n,2n,6n,24n,120n,720n];
 function leaf(S,U) {
   Lo[rs]=1000000-U;Hi[rs]=1000000-S;
   let Z=density(r,Lo,Hi,scope);if(Z<=0n)return;
   let V=1n,Ties=1n,num=0;
   for(let i=0;i<rs;i++){V*=BigInt(Hi[i]-Lo[i]);num++;if(i===rs-1||picked[i+1]!==picked[i]){Ties*=facts[num];num=0}}
   rankMass+=fl(P*V*Z,denom*Ties);boxes++;
   
   let bgain=0n, kk=new Set();
   for(let mask=1;mask<(1<<r)-1;mask++){
     let l=0,h=0;
     if((mask>>rs)&1){
       l=1000000;h=l;
       for(let j=0;j<rs;j++)if(!((mask>>j)&1)){l-=Hi[j];h-=Lo[j];}
     }else for(let j=0;j<rs;j++)if((mask>>j)&1){l+=Lo[j];h+=Hi[j];}
     const id=Math.floor(l/500)*500*1000000+Math.ceil(h/500)*500;
     if(kk.has(id))continue;
     kk.add(id);const q=alpha(l,h);
     if(q!==null)bgain=max(bgain,q[0]);
   }
   const gain=bgain;
if(gain>0n){tot+=fl(Z*V*gain,denom*Ties);use++;maxScore=max(maxScore,gain);}
 }
 function walk(i,j,S,U) {
  if(i===rs){leaf(S,U);return;}
  for(let k=j;k<grid.length;k++){
    const [l,h]=grid[k];
    if(scope!==0&&i===0&&h>157330)break;
    if(scope===0&&i===0&&l<157330)continue;
    if(scope===2&&i===1&&h>157330)break;
    if(scope===1&&i===1&&l<157330)continue;
    if(U+(r-i)*h>1000000)break;
    picked[i]=k;Lo[i]=l;Hi[i]=h;walk(i+1,k,S+l,U+h);
  }
 }
 walk(0,0,0,0);
 return [scope,r,step,boxes,use,rankMass,tot,maxScore].map(String);
}
const output=[run(3,2000,2),run(4,2200,2),run(5,4000,2),run(6,8500,2),run(3,2000,1),run(4,3000,1),run(5,5000,1),run(6,9000,1)];


let lowerGain=0n,seen=0,selected=0,Cmass=0n;
const GX=[];
for(let x=48000;x<500000;){let X=Math.min(500000,x+600);if(x<157330&&X>157330)X=157330;GX.push([x,X]);x=X;}
for(let i=0;i<GX.length;i++){
 const [x,X]=GX[i];if(X>157330)break;
 for(let j=i;j<GX.length;j++){
  const [y,Y]=GX[j];if(X+2*Y>1000000)break;
  const z=1000000-X-Y,Z=1000000-x-y;
  let old=OLDLO[0][2];
  for(let k=1;k<OLDLO.length;k++){
   const [w,W,L]=OLDLO[k];
   if((x<=W&&X>=w)||(y<=W&&Y>=w)||(z<=W&&Z>=w))old=max(old,L);
  }
  const dens=60n*max(0n,E*E-2n*(BigInt(X)**2n+BigInt(Y)**2n+BigInt(Z)**2n));
  if(dens<=0n)continue;
  const area=BigInt(X-x)*BigInt(Y-y), den=E**4n*(i===j?2n:1n);
  seen++;Cmass+=P*dens*area/den;
  let bgain=0n;
  for(const [L,U] of [[x,X],[y,Y],[z,Z],[x+y,X+Y],[1000000-Y,1000000-y],[1000000-X,1000000-x]]){
   const q=alpha(L,U);if(q)bgain=max(bgain,q[1]);
  }
  if(bgain>0n){selected++;lowerGain+=bgain*dens*area/den;}
 }
}

const gainD=output.reduce((a,x)=>a+BigInt(x[6]),0n);
const gain=gainD+lowerGain, U=16703054886320070473722288866n;
const r=[gainD,lowerGain,gain,U-gain].map(String).join(",");
if(r!=="819032775840414207110034147,202915573531904058044385629,1021948349372318265154419776,15681106536947752208567869090")throw Error("exact optical receipt");
console.log(JSON.stringify({output,maxcap,caps:caps.size,rates:bRateCache.size,gainD:String(gainD),gainC:String(lowerGain),gain:String(gain),upper:String(U-gain),Cmass:String(Cmass),seen,selected}));
