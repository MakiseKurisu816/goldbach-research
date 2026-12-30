"use strict";
// Directed ordinary F/f from the same actual product-sieve recurrence.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=1200000;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));


const T=10n**25n,E=1000000n,B=48000n,LIM=498000;let dx=2000;
const idx=x=>2*x,ri=BigInt,B0=499990, upper=333000;
function calC(y){let z=500000n-ri(y);return (20n*z**3n*E*E-48n*z**5n)*T/E**5n;}
const Sc=new Map(),rc=new Map();
function rates(s){
 if(!rc.has(s)){
  const j=idx(s);if(j<J||j>=a0.length) throw Error("s floor "+s+" j "+j+" len "+a0.length);
  rc.set(s,[F(j),min(S,o0[j]+a0[j-J]*ri(J)/ri(j)),s>96000?f(j):0n,s>96000?o1[j]-a0[j-J]*ri(J)/ri(j):0n]);
 }return rc.get(s);
}
let gains=[],countT={},table=[],walls=[0,0,0,0],maxCap=0;
function oldcap(ep,n,y){
 let cap=B0;
 if(ep[0]>=228000)cap=549200;
 if(y>449000)cap=Math.max(cap,557000);
 if(n===2&&y>=386000&&y-n*dx<=412000)cap=Math.max(cap,573000);
 for(let m=1;m<(1<<n);m++){
  let st=0,sy=0,comp=0,req=0;
  for(let j=0;j<n;j++)if((m>>j)&1){st+=ep[j]-dx;sy+=ep[j];}
  const oo=128*st<=25000000&&128*sy>=25000000?597657:
       128*sy<25000000?Math.ceil((1000000+sy)/2):Math.ceil((1781250-3*st)/2);
  if(oo<=cap)continue;
  for(let j=0;j<n;j++)if(((m>>j)&1)===0){const t=ep[j]-dx;req=Math.max(req,comp+2*t);comp+=t;}
  if(st+req<=oo)cap=oo;
 }
 return cap;
}
function newcap(ep,n){
 const vH=ep[0]+50,vL=ep[0]-dx;
 const u=Math.floor((5000000-600-6*vH)/12), cap=vL+u-30;
 let hc=0,pfx=0;for(let j=1;j<n;j++){hc=Math.max(hc,pfx+2*ep[j]);pfx+=ep[j];}
 if(!(u>0&&u<500000&&3*vH<1000000&&12*u+6*vH<=4999400))throw Error("iii walls");
 return [hc<=u-30?cap:0,8];
}
for(let n=1;n<=6;n++){
 dx=1000;let totalL=0n,totalU=0n,extraL=0n,extraU=0n,hits=0,tot=0;
 const path=[];
 function rec(i,last,sum,prod,fac,tie){
  if(i===n){
   if(path[0]-dx<286000) return;
   tot++;
   const [cap,why]=newcap(path,n);
   if(cap<=B0)return;
   const old=oldcap(path,n,sum); if(old>=cap)return; maxCap=Math.max(maxCap,cap);
   const l=sum-n*dx,h=sum;
   const [a,b,c,d]=rates(old-l),[e,v,f,g]=rates(cap-l);
   const [A,Bb,C,D]=rates(old-h),[Ee,Ff,G,H]=rates(cap-h);
   const LF=min(f-d,G-D), UF=b-e;
   if(LF<=0n&&UF<=0n)return;
   let m=Sc.get(sum);if(m===undefined){m=calC(sum);Sc.set(sum,m);}
   const s=ri(fac)*B*S*prod;
   const coeff=m*E*ri(dx)**ri(n);
   const aL= (n%2?UF:LF), aU=(n%2?LF:UF);
   const lo=aL>0n?coeff*aL/s:0n,hi=aU>0n?coeff*aU/s:0n;
   if(lo||hi){totalL+=lo;totalU+=hi;hits++;countT[why]=(countT[why]??0)+1;
    if(path[0]-dx<299000){extraL+=lo;extraU+=hi;}
   }
   return;
  }
  for(let e=i===0?286000+dx:48000+dx;e<=last;e+=dx){
   if(sum+e+(n-i-1)*(48000+dx)>LIM)break;
   path[i]=e;
   const t=e===last?tie+1:1;
   rec(i+1,e,sum+e,prod*ri(e),fac*t,t);
  }
 }
 rec(0,48000+Math.floor((upper-48000)/dx)*dx,0,1n,1,0);
 gains=[n, String(totalL),String(totalU), String(extraL),String(extraU),hits,tot];
 table.push(gains);
 console.log(JSON.stringify(gains));
}
const gL=table.reduce((a,b)=>a+BigInt(b[1]),0n),gU=table.reduce((a,b)=>a+BigInt(b[2]),0n);
const eq=(a,b)=>{if(a!==b)throw Error("receipt "+a+" expected "+b);};
const L1=table.reduce((a,b)=>a+BigInt(b[3]),0n),U1=table.reduce((a,b)=>a+BigInt(b[4]),0n);
eq(L1,3859219286155136206855n);eq(U1,3905955120934054257424n);
eq(gL,19427498665585614783728n);eq(gU,19479520284949346829761n);
eq(countT[8],87454);eq(maxCap,582061);
const PSl=19052274034644247375187321n+gL,PSu=20646905159109619218671287n-gU;
const lo=39378178487048455296567080n-2n*PSu,hi=39468912485462071282814190n-2n*PSl;
eq(PSl,19071701533309832989971049n);eq(PSu,20627425638824669871841526n);
eq(lo,-1876672790600884447115972n);eq(hi,1325509418842405302872092n);
console.log(JSON.stringify({table,countT,maxCap,firstWing:[String(L1),String(U1)],gain:[String(gL),String(gU)],PS:[String(PSl),String(PSu)],raw:[String(lo),String(hi)],scale:"1e25"}));
