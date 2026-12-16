// GPT and ZL. Directed scale Q = 10^24; node verify-ordinary-lower-cascade-ceiling.js.
"use strict";
const Q=10n**24n,M=10000n,t0=74019n;
if(t0*1351n>=M*10000n)throw Error('angular lower endpoint');
// At a/b<=2, the atanh tail from degree 105 is below one Q-unit.
if(2n*Q*9n>=105n*8n*3n**105n)throw Error('logarithm tail');
function lo(a,b){let z=0n;for(let j=1n;j<=103n;j+=2n)z+=2n*Q*(a-b)**j/(j*(a+b)**j);return z;}
function C(a,b){const d=a+2n*b;let v=Q*a/d,h=0n,z=0n;for(let m=2n;m<=180n;m++){v=v*a/d;if(m%2n===0n)h+=Q/(m-1n);z+=2n*v*h/(m*Q);}return z;}
const low2=lo(t0-M,M),low3=C(t0-3n*M,M);
let low4=0n;for(let t=4n*M;t<t0;){const h=t+10n<t0?t+10n:t0;low4+=(h-t)*C(t-4n*M,M)/(h-M);t=h;}
const cb=low2+low3+low4;
let harmonic=0n;for(let k=1n;k<=100n;k++)harmonic+=Q/k;
const gamma=harmonic-6n*(lo(2n,1n)+53n)-(lo(25n,16n)+53n)-Q/200n;
let exp=Q,v=Q;for(let k=1n;k<=12n;k++){v=v*gamma/(Q*k);exp+=v;}
const up=(a,b)=>(a+b-1n)/b;
if(!(exp*561465n>Q*1000000n))throw Error("gamma");
const r=up(Q*561465n,135100n),ca=2316590000000000000000000n;
const floor=2918968820000000000000000n-up(998n*ca*(r-cb),1000n*Q);
if(floor<=57357n*Q/100000n)throw Error("certificate");
const caLo=2316585751251138383618545n;
const mlo=998n*caLo*cb/(1000n*Q), needed=mlo-426900000000000000000000n;
const leaf=up(998n*ca*561465n*(10000n-3n*1351n),1000n*1000000n*1351n);
if(needed-leaf<=112193n*Q/100000n)throw Error("leaf deficit");
console.log([mlo,needed,leaf,needed-leaf].map(String).join(" "));
console.log([low2,low3,low4,cb,gamma,exp,r,floor].map(String).join(" "));
