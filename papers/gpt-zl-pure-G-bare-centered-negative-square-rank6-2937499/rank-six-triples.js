"use strict";
// Exact real rank <=5 Rosser (bare adaptive) one-row directed lower.
const E=1000000n,S=10n**26n, Q=2496n,D=555200n,soft=100n;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const c0=343985746893970736861722553n;
const v=t=>[(E+t)*Q/2n,(32n*E-34n*t)*(Q/39n),57n*E*(Q/64n)-3n*t*(Q/2n)];
function capHigh(x,X){
 let a=v(x),b=v(X),u=597400n*Q;
 for(let j=0;j<3;j++)u=min(u,max(a[j],b[j])-soft*Q);
 return u;
}
// log table. Dyadic rescale leaves atanh argument <=1/3.
function logOne(n,d){const q=(n-d)*S/(n+d),q2=q*q/S;let p=q,a=0n;for(let i=0n;i<28n;i++){a+=2n*p/(2n*i+1n);p=p*q2/S;}return a;}
const log2=logOne(2n,1n),T=10000n;
let logs=new Array(160001);
for(let i=Number(T);i<logs.length;i++){let d=T,k=0n,n=BigInt(i);while(n>=2n*d){d*=2n;k++;}logs[i]=k*log2+logOne(n,d);}
function logLow(n,d){if(n<=d)return 0n;let z=T*n/d;if(z>=BigInt(logs.length))throw Error("log table overflow");return logs[Number(z)];}
// g(s)=s*omega(s) lower by its positive delay integral.
const H=20000n,a=197896n,last=E*H/a;
const bv=new Array(Number(last+1n)).fill(0n);
for(let i=H;i<=2n*H;i++)bv[Number(i)]=S;
for(let i=2n*H+1n;i<=last;i++)bv[Number(i)]=bv[Number(i-1n)]+bv[Number(i-H-1n)]/(i-H);
const rough=bv[Number(last)]-S;
const cut=111200n, pivot=141900n,end=197893n,step=250n,dz=500n;
let lo1=0n,lo2=0n,n1=0,n2=0,b6=0n;
const pos=x=>x>0n?x:0n;
for(let x=111000n;x<end;){
 const X=min(x+step,x<cut?cut:x<pivot?pivot:end);
 const ca=x>=cut?capHigh(x,X):D*Q;
 for(let y=70000n;y<x;y+=step){
  const Y=min(y+step,x);
  const z0=max(60000n,up(ca-(x+y)*Q,3n*Q))+1n;
  for(let z=z0;z<y;z+=dz){
   const Z=min(z+dz,y),Hmax=E-x-y-z,Hmin=E-X-Y-Z;
   const v=(S+logLow(Hmin-Z,Z))*E*(X-x)*(Y-y)*(Z-z)/(X*Y*Z*Hmax);
   if(x<pivot){lo1+=v;n1++;}else{lo2+=v;n2++;}
   // Genuine full three-prime residual on rank six after this selected bad prefix.
   b6+=27n*S*E*(X-x)*(Y-y)*(Z-z)*pos(Hmin-3n*Z)**2n/(12n*X*Y*Z*Hmax**3n);
  }
 }
 x=X;
}
const low=rough+lo1+lo2;
const B=(2n*c0*low-c0*c0)/S;
if(low<=2n*S||B<=256n*S/100n)throw Error("insufficient signed-square lower");
if(n1!==263089||n2!==5630220||rough!==183707188815151316240600502n||lo1!==1680059184361025572547618n||lo2!==23943776716283741348064740n||B!==256875837036838296842927076n)throw Error("exact receipt mismatch");
const total=low+b6,extended=(2n*c0*total-c0*c0)/S;
if(b6!==3907691409251764185657887n||total!==213238716125047847346870747n||extended!==283759639997690720318459744n)throw Error("rank-six triple receipt mismatch");
const fmt=x=>{const t=x.toString().padStart(27,"0");return t.slice(0,-26)+"."+t.slice(-26);};
console.log(JSON.stringify({n1,n2,roughLower:fmt(rough),smallTripleLower:fmt(lo1),largerTripleLower:fmt(lo2),totalLower:fmt(low),squareLower:fmt(B),rankSix:fmt(b6),total:fmt(total),extended:fmt(extended)}));
