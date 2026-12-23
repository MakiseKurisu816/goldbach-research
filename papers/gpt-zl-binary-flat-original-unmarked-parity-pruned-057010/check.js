"use strict";
const E=1000000n,Q=10n**24n,a=157330n,z=137500n,D=570100n;
const min=(x,y)=>x<y?x:y,ce=(x,y)=>(x+y-1n)/y;
function leg(v,w){let h=0n;for(let k=1n;k<=31n;k+=2n)h+=2n*Q*v**k/(k*w**k);return h;}
const cap=(x,y)=>min(498650n+x/2n,888500n-ce(3n*y,2n))-20n;
const S=D*E/z,H=20n; if(S<=4n*E||S>=5n*E)throw Error("primary linear f range");
let I=0n,J=0n,j=3n*E;
for(let t=4n*E;t<S;t+=H){
 const U=min(t+H,S);
 for(;j+H<=t-E;j+=H)I+=leg(j-3n*E,j-E)*H/(j+H-E);
 J+=I*(U-t)/(U-E);
}
const ordinary=2n*E*(leg(D-2n*z,D)+J)/D;
let rem=0n;
for(let x=z;x<a;x+=10n){
 const y=min(a,x+10n),d=cap(x,y)-y,r=x-1n,t=d>3n*r?d-3n*r:0n;
 if(d>=5n*r)throw Error("removed F ratio");
 rem+=ce(2n*E*Q*(4n*r*r+t*t)*(y-x),4n*r*r*d*x);
}
console.log([S,J,ordinary,rem,ordinary-rem].map(String));
