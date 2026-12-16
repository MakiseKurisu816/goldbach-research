// GPT and ZL. Directed bounds for the reflected parity model and actual rank 3.
"use strict";
const Q=10n**24n, M=3000000n,A=945000n;
const up=(x,y)=>(x+y-1n)/y;
function loghi(n,d){
 if(n<d)throw Error("ratio");
 const u=n-d,v=n+d;
 if(20n*u>v) throw Error("log interval");
 // Tail after degree 19: ≤ 2(1/20)^21/(21(1−1/400)) < 1/Q.
 if(2n*Q*400n>=21n*399n*20n**21n)throw Error("tail");
 let z=1n;
 for(let j=1n;j<=19n;j+=2n)z+=up(2n*Q*u**j,j*v**j);
 return z;
}
let rough=0n;
for(let l=M/3n;l<1110000n;l+=10n){
 const h=l+10n;
 const L=2n*h<=M-A ? loghi(h,M-2n*h) : loghi(M-l-A,A);
 rough+=up(2n*1000000n*10n*M*M*L,l*(M-l)*(356250n*M+600000n*l));
}
const actual=up(998n*rough,1000n);
if(actual>=24087n*Q/1000000n)throw Error("rank-three cap");
function fac(a){let b=1n;for(let i=2n;i<=a;i++)b*=i;return b}
let point=0n;
for(let k=2n;k<=8n;k++){
 const w=1000n+276n*k*(k-1n)/2n;
 const t0=1000n-145n-(k-1n)*115n, t1=1000n-155n-(k-2n)*115n;
 point+=up(Q*w*t0**(k-2n),fac(k-2n)*fac(k-1n)*115n**(k-2n)*t1);
}
const tag=up(point*4n*10n,100n*145n);
if(tag>=488n*Q/10000n)throw Error("tag perturbation");
console.log([rough,actual,point,tag].map(String).join(" "));

// Actual upper-sieve negative first-root branch promotion; fixed-point directed replay.
const U=6000000n,SPLIT=2055000n,END=2220000n,A0=1890000n;
const min=(a,b)=>a<b?a:b;
if(2n*Q*4n>=105n*3n*2n**105n)throw Error("branch log tail");
function Log(n,d,hi){
 if(n<=d)return 0n;
 const a=n-d,b=n+d; if(2n*a>b)throw Error("branch log range");
 const R=hi?up(Q*a,b):Q*a/b;
 let v=R,z=hi?1n:0n;
 for(let j=1n;j<=103n;j+=2n){
 z+=hi?up(2n*v,j):2n*v/j;
 v=hi?up(v*a*a,b*b):v*a*a/(b*b);
 }return z;
}
const D1=t=>min((U+t)/2n,(57n*U/32n-3n*t)/2n);
function B(D,t,hi){
 if(D<=3n*t)return 0n;
 const l=Log(D-2n*t,t,hi);
 return hi?up(2n*U*l,D-t):2n*U*l/(D-t);
}
let gain=0n,pos=0;
for(let x=U/3n;x<END;){
 const y=min(x+1200n,x<SPLIT?SPLIT:END),D=57n*U/160n+up(3n*y,5n);
 let each=0n;
 for(let t=9n*U/80n;t<19n*U/96n;){
  const h=min(t+600n,19n*U/96n),s=min(D1(t),D1(h));
  if(s>D && s>3n*h){
   const b=B(s,h,false)-B(D,t,true);
   if(b>0n){each+=(h-t)*b/h;pos++;}
  }
  t=h;
 }
 const l=y<=SPLIT?Log(x,U-2n*x,false):Log(U-y-A0,A0,false);
 gain+=(y-x)*U*l*each/(Q*y*(U-y));
 x=y;
}
const gainRad=998n*gain/1000n, improved=actual-gainRad;
if(improved>=23408n*Q/1000000n)throw Error("promoted rank-three cap");
console.log([gain,gainRad,improved,pos].map(String).join(" "));
