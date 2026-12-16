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
let bound=0n;
for(let l=M/3n;l<1110000n;l+=10n){
 const h=l+10n;
 const L=2n*h<=M-A ? loghi(h,M-2n*h) : loghi(M-l-A,A);
 bound+=up(10n*M*L,l*(M-l));
}
const cap=up(998n*34197n*bound,1000n*10000n);
if(cap>=23286n*Q/1000000n)throw Error("rank-three upper");
console.log([bound,cap].map(String).join(" "));
