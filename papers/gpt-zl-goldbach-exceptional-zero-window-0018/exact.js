// GPT and ZL. Exact outward arithmetic for the conditional fixed-target Goldbach note.
// Run `node exact.js`; all nonexponent outputs are in 10^-24 units except the two Taylor-rational integers.
"use strict";
const E=1000000n,Q=10n**24n,a=179000n,D=499800n,h=25n;
const ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b;
function log(n,d){if(n<0n||n>=d)throw Error("bad log");let lo=0n,up=0n;
  for(let j=1n;j<=55n;j+=2n){lo+=2n*Q*n**j/(j*d**j);up+=ce(2n*Q*n**j,j*d**j);}
  return [lo,up+ce(2n*Q*n**57n*d*d,57n*d**57n*(d*d-n*n))];
}
let I3=0n;for(let x=a;3n*x<E;x+=h){
  const y=min(E,3n*(x+h));I3+=ce(E*(y-3n*x)*log(E-3n*x,E-x)[1],3n*x*(E-x));
}
const I5=ce(Q*E*(E-5n*a)**4n,2880n*a**5n);
const lo=2n*E*log(D-2n*a,D)[0]/D,upper=ce(2n*E*(I3+I5),D);
const diff=lo-upper;
console.log([I3,I5,lo,upper,diff,2n*diff/7n].map(String));
const II2=log(E-2n*a,E)[1], II4=ce(Q*E*(E-4n*a)**3n,144n*a**3n*(E-3n*a));
const U24=ce(2n*E*(II2+II4),D);
const de=6n*500n**3n,nu=de-6n*9n*500n**2n+3n*9n**2n*500n-9n**3n;
const finite=((de+nu)*diff-(de-nu)*U24)/de;
console.log([II2,II4,U24,nu,de,finite,finite/7n].map(String));
