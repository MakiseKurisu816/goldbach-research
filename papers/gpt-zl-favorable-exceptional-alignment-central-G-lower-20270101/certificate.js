"use strict";
const S=10n**20n,H=10000n,V=1800n;
const up=(n,d)=>(n+d-1n)/d;
function logBox(n,d){
 if(n<d)throw Error("ratio < 1"); if(n===d)return [0n,0n];
 const z0=(n-d)*S/(n+d),z1=up((n-d)*S,n+d);
 const q0=z0*z0/S,q1=up(z1*z1,S);
 let t0=z0,t1=z1,l=0n,h=0n;
 for(let k=1n;k<=79n;k+=2n){
  l+=2n*t0/k;h+=up(2n*t1,k);
  t0=t0*q0/S;t1=up(t1*q1,S);
 }
 h+=up(2n*t1*S,81n*(S-q1)); return [l,h];
}
const rootLo=4n*logBox(H-2n*V,2n*V)[0];
let i3hi=0n;
for(let j=V;j<H-2n*V;j++){
 const d0=j*(H-j),d1=(j+1n)*(H-j-1n);
 let min=d0<d1?d0:d1;
 const l=logBox(H-j-V,V)[1];
 i3hi+=up(H*l,3n*min);
}
const i5hi=up(S*(H-5n*V)**4n*H,120n*24n*V**5n);
const good=rootLo-4n*(i3hi+i5hi);
console.log([rootLo,i3hi,i5hi,good].map(String).join("\n"));