"use strict";
const K=120, h=12, S=1000000000n, A=971520670n;
const coeff=[496320680,466585533,438150926,410973805,385012038,360224422,336570680,317313832,298902585,281274673,264376852,248153801,232560379,217551447,203083257,189108816,175599885,162514333,149829244,137502489,125521104,113856386,102486112,91391764,80560379,69980382,59641127,49531964,39652894,29997203,20570680,14881829,9604630,4723805,225000,0].map(BigInt);

const V=1000000n,T=1200000n,H=24000n,C=120000n,D0=685020n,Dold=599760n;
const delta=T/120n,aEnd=255780n,bEnd=305280n,Q=10n**30n;
const ceil=(a,b)=>(a+b-1n)/b;
function lg(n,d,up){
 const a=n-d,b=n+d,a2=a*a,b2=b*b;
 let z=up?ceil(Q*a,b):Q*a/b,s=0n;
 for(let j=0n;j<70n;j++){
  const k=2n*j+1n;
  s+=up?ceil(2n*z,k):2n*z/k;
  z=up?ceil(z*a2,b2):z*a2/b2;
 }
 if(up)s+=ceil(2n*z*b2,141n*(b2-a2));
 return s;
}
const low=[0n],up=[0n],prefix=[0n];
let last=0n;
for(let j=1;j<=44000;j++){
 const n=BigInt(j),l=2n*H+n-1n,u=l+1n;
 const ll=lg(H+n,H,false),uu=lg(H+n,H,true);
 low.push(low[j-1]+2n*last/u);
 up.push(up[j-1]+ceil(2n*uu,l));
 prefix.push(prefix[j-1]+low[j-1]/(3n*H+n));
 last=ll;
}
function rate(D) {
 const DH=D>D0?D:D0;
 const n=(DH-4n*C)*H/C;
 if(n<0n||n>=BigInt(low.length))throw Error('head grid');
 const he=(2n*lg(DH-C,C,false)+prefix[Number(n)])*T/DH;
 let de=0n;
 for(let i=12n*delta;i<47n*delta;i++){
  const l=i,r=i+1n,b=i<aEnd?0:i<bEnd?1:2;
  const old=x=>b===0?2n*D0-2n*x:b===1?2n*(1068750n-60n)-5n*x:2n*Dold-2n*x;
  const nn=x=>2n*D-2n*x;
  const m=(a,b)=>a<b?a:b, M=(a,b)=>a>b?a:b;
  const dl=M(old(l),nn(l)), dr=M(old(r),nn(r));
  const den=M(m(l*old(l),r*old(r)),m(l*nn(l),r*nn(r)));
  const j=dl>6n*C?ceil((dl-6n*C)*H,2n*C):0n;
  if(j>=BigInt(up.length)||dr<=2n*C||den<=0n)throw Error('marked grid');
  const z=i/delta,k=i%delta,w=(coeff[Number(z)-12]||0n)*(delta-k)+(coeff[Number(z)-11]||0n)*k;
  de+=ceil(2n*T*w*(2n*Q+up[Number(j)]),S*delta*den);
 }
 return A*he/S-de;
}
const B0=3470451949765296265504977164801n;
if(rate(0n)!==B0)throw Error('base corroboration');
const K0=768,MIC=10n**18n, HALF=K0/2, band=[];
for(let l=394;l<=490;l+=2) for(const wid of [4,6,8]) {
  const h=l+wid;if(h>=499)continue;
  // Attested actual two-group strict Q,R caps, integer ticks 1/1e6.
  const q=Math.min(1000000-2000*h,Math.floor((57000000-50000*h)/217))-50;
  const r=1000*l-50;
  if(r*120<=47*1000000)throw Error('true mark must fit');
  const d=Math.floor((q+r-30)/2500)*2500;
  if(d<=500000)continue;
  band.push({l,h,q,r,d});
}
const pool=Array.from(new Set(band.map(b=>b.d))).sort((a,b)=>a-b);
let cap={};for(const d of pool)cap[d]=rate(BigInt(d)*6n/5n);
for(let z=1;z<pool.length;z++)if(cap[pool[z]]<=cap[pool[z-1]])throw Error('non-monotonic');
let tabb=Array.from({length:4},()=>new Int32Array(K0+1));
for(let k=1;k<=3;k++)for(let l=0;l+k<=K0;l++)for(const b of band){
 const h=l+k;
 if((1000*l>=K0*b.l&&1000*h<=K0*b.h)||(1000*(K0-h)>=K0*b.l&&1000*(K0-l)<=K0*b.h))tabb[k][l]=Math.max(b.d,tabb[k][l]);
}
function part(l1,h1,l2,h2){
 const a=l1+l2,b=h1+h2, s0=Math.max(0,a),s1=Math.min(HALF,b);
 if(s0>s1)throw Error('positive interval required');
 const T=t=>-4*K0*K0+24*t*K0-32*t*t;
 const v=l1*l2, V=h1*h2,f=Math.min(T(s0),T(s1))+16*v;
 return 2*(f>=0?v:V)*f;
}
function partChoice(l1,h1,l2,h2,l3,h3,l4,h4){
 if(h1+h2<=HALF)return part(l1,h1,l2,h2);
 if(l1+l2>=HALF)return part(l3,h3,l4,h4);
 return Math.min(part(l1,h1,l2,h2),part(l3,h3,l4,h4));
}
const out={},count={};for(const d of pool){out[d]=0n;count[d]=0;}
let eligible=0,posit=0,total=0n;
for(let i=1;i<K0/4;i++)for(let j=i;j<HALF;j++)for(let k=j;k<HALF;k++){
 const s=i+j+k,wU=K0-s,wL=wU-3;
 if(wL<k+1)break;if(wU>HALF)continue;
 const d=Math.max(tabb[1][i],tabb[1][j],tabb[1][k],tabb[2][i+j],tabb[2][i+k],tabb[2][j+k],tabb[3][s]);
 if(d===0)continue;
 eligible++;
 const L=partChoice(i,i+1,j,j+1,k,k+1,wL,wU)+partChoice(i,i+1,k,k+1,j,j+1,wL,wU)+partChoice(i,i+1,wL,wU,j,j+1,k,k+1);
 if(L<=0)continue;
 posit++;count[d]++;
 const fac=i===k?6:i===j||j===k?2:1;
 const den=BigInt(fac)*BigInt(K0)**3n*BigInt(i+1)*BigInt(j+1)*BigInt(k+1)*BigInt(wU);
 const c=MIC*BigInt(L)/den;out[d]+=c;total+=c;
}
let G=0n;for(const d of pool) G+=(cap[d]-B0)*out[d]/MIC;
const bank=801842470157917196743249546981n+G;
const lowBook=759065356290827768049132215350n+G;
const remaining=416010081984945551891516000000n-lowBook;
if(band.length!==138||pool.length!==31||eligible!==1473034||posit!==1465415||total!==197753406499688408n||
   G!==12921411504459579626415270125n||bank!==814763881662376776369664817106n||
   lowBook!==771986767795287347675547485475n||remaining!==-355976685810341795784031485475n)
    throw Error('rank-four actual selected receipt');
console.log(JSON.stringify({K0,bands:band.length,pool,cap:Object.fromEntries(pool.map(d=>[d,String(cap[d])])),eligible,posit,total:String(total),out:Object.fromEntries(pool.map(d=>[d,String(out[d])])),count,G:String(G),bank:String(bank),low:String(lowBook),remaining:String(remaining)}));
