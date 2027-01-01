"use strict";
// Scaling of all printed integers is 10^21. No floating point arithmetic.
const S = 10n ** 21n;
const up = (a,b) => (a+b-1n)/b;
function logBounds(a,b) {
  const hn=a-b,hd=a+b;
  let lo=0n,hi=0n;
  for(let k=1n;k<=159n;k+=2n) {
    const num=2n*S*hn**k,den=k*hd**k;
    lo+=num/den; hi+=up(num,den);
  }
  hi+=up(2n*S*hn**161n*hd**2n,161n*hd**161n*(hd**2n-hn**2n));
  return [lo,hi];
}
const [l3]=logBounds(3n,1n),[,u15]=logBounds(150n,103n),[,u13]=logBounds(13184n,10391n);
const rough=4n*l3-up(2n*S,3n)-4n*u15-up(128n*u13,57n);
const kHi=840855343611220408013n; // independently reproduced parent Riemann certificate
const direct=(S-kHi)*rough/S;
console.log(rough.toString()+"\n"+direct.toString());