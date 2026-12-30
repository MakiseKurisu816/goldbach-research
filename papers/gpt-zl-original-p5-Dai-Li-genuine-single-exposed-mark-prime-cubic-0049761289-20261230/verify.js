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
const idx=x=>2*x,ri=BigInt,B0=499990, upper=286000;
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
 let ans=0, why=0;
 for(let m=1;m<(1<<n);m++){
  let v=0,pfx=0,hc=0,hc2=0,x0=0;
  for(let j=0;j<n;j++)if((m>>j)&1)v+=ep[j];else{
   if(x0){hc2=Math.max(hc2,pfx+2*ep[j]);}else x0=ep[j];
   hc=Math.max(hc,pfx+2*ep[j]);pfx+=ep[j];
  }
  let vH=v+50,vL=v-dx*((m&1)+((m>>1)&1)+((m>>2)&1)+((m>>3)&1)+((m>>4)&1)+((m>>5)&1)+((m>>6)&1)+((m>>7)&1));
  let u=Math.min(499900,999900-4*vH);
  let cn=vL+u-30;
  if(cn>ans&&hc<=u-30){if(!(u>0&&u<500000&&u+4*vH<=999900))throw Error('actual i walls'); ans=cn;why=5;}
  if(15*vH<4000000){
   u=Math.min(Math.floor((999900-vH)/2),Math.floor((1999800-5*vH)/2));
   cn=vL+u-30;
   if(cn>ans&&hc<=u-30){if(!(u>0&&u<500000&&2*u+vH<=999900&&2*u+5*vH<=1999800))throw Error('actual ii walls'); ans=cn;why=6;}
   if(4*vH<1000000&&x0<199900){
    u=Math.min(u,399900);
    cn=vL+u-30;
    if(u>=333450&&cn>ans&&hc2<=u-30&&x0<=u-30){if(!(u<400000&&4*vH<1000000&&x0<199900&&2*u+vH<=999900&&2*u+5*vH<=1999800))throw Error('actual enlarged ii walls'); ans=cn;why=7;}
   }
  }

 }
 return [ans,why];
}
for(let n=1;n<=6;n++){
 dx=(n<5?2000:4000);let totalL=0n,totalU=0n,extraL=0n,extraU=0n,hits=0,tot=0;
 const path=[];
 function rec(i,last,sum,prod,fac,tie){
  if(i===n){
   if(path[0]-dx<192000) return;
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
    if(path[0]>192000){extraL+=lo;extraU+=hi;}
   }
   return;
  }
  for(let e=i===0?192000+dx:48000+dx;e<=last;e+=dx){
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
const PSl=19002512744844835050118956n+gL,PSu=20696616063218637419693385n-gU;
const lo=39378178487048455296567080n-2n*PSu,hi=39468912485462071282814190n-2n*PSl;
const eq=(x,y)=>{if(x!==y)throw Error('receipt '+x+' expected '+y)};
eq(gL,49761289799412325068365n);eq(gU,49710904109018201022098n);
eq(PSl,19052274034644247375187321n);eq(PSu,20646905159109619218671287n);
eq(lo,-1915631831170783140775494n);eq(hi,1364364416173576532439548n);
eq(countT[5],108364);eq(countT[6],225144);eq(countT[7],9489);
console.log(JSON.stringify({table,countT,maxCap,gain:[String(gL),String(gU)],PS:[String(PSl),String(PSu)],raw:[String(lo),String(hi)],scale:"1e25"}));
