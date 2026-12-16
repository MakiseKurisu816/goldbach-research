// GPT and ZL. Directed bound for the unweighted increasing .315 triple simplex.
"use strict";
const Q=10n**24n, M=3000000n, A=945000n;
const up=(x,y)=>(x+y-1n)/y;
function loghi(n,d){
 if(n<d)throw Error("log ratio");
 const u=n-d,v=n+d;
 if(20n*u>v)throw Error("log interval");
 if(2n*Q*400n>=21n*399n*20n**21n)throw Error("tail");
 let z=1n;
 for(let j=1n;j<=19n;j+=2n)z+=up(2n*Q*u**j,j*v**j);
 return z;
}
function loglo(n,d){if(n<d)throw Error("log ratio");const u=n-d,v=n+d;let z=0n;for(let j=1n;j<=19n;j+=2n)z+=2n*Q*u**j/(j*v**j);return z;}
let bound=0n,lower=0n;
for(let l=M/3n;l<1110000n;l+=10n){
 const h=l+10n;
 const L=2n*h<=M-A ? loghi(h,M-2n*h) : loghi(M-l-A,A);
 bound+=up(10n*M*L,l*(M-l));
 const L0=2n*h<=M-A ? loglo(l,M-2n*l) : loglo(M-h-A,A);
 lower+=10n*M*L0/(h*(M-h));
}
const cap=up(998n*34197n*bound,1000n*10000n);
if(cap>=23286n*Q/1000000n)throw Error("rank-three upper");
console.log([bound,cap].map(String).join(" "));

// D=.556, rough floor .143: f(D/.143)/local density.
let logprice=0n;
for(let j=1n;j<=103n;j+=2n)logprice+=2n*Q*270n**j/(j*556n**j);
const price=2000n*logprice/556n;
const roughTriple=998n*lower*price/(1000n*Q);
const rankSix=up(Q*2n*998n*1000n*142n**5n,499n*120n*720n*143n**5n*285n);
const receipt=roughTriple-cap-rankSix;
if(receipt<=25260n*Q/10000000n)throw Error("rank 2–5 lower");
console.log([lower,price,roughTriple,rankSix,receipt].map(String).join(" "));
