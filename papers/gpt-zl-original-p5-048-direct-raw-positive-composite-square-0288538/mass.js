"use strict";
const E=1000000n,Q=10n**24n,b=48000n,step=100n,mp=x=>x>0n?x:0n,min=(...x)=>x.reduce((a,b)=>a<b?a:b),Cden=E**5n;
function C(x){if(x>=E/2n)return 0n;let k=E/2n-x;return 20n*k**3n*E*E-48n*k**5n}
let I2=0n,I3=0n,num2=0,num3=0;
for(let x=b;x<E/2n;x+=step){let X=min(x+step,E/2n);I2+=Q*(Cden-C(x))*(X-x)*E/(Cden*X*(E-X));num2++}
for(let x=b;3n*(x+step)<=E;x+=step){let X=x+step;for(let y=X;X+2n*(y+step)<=E;y+=step){let Y=y+step,Z=E-x-y;I3+=60n*Q*mp(E*E-2n*(X*X+Y*Y+Z*Z))*step*step/E**4n;num3++}}
let Rlo=-985279000000000000000000n,J=I2+I3+Rlo;
let result=[num2,num3,I2,I3,J].map(String).join(',');
if(result!=="4520,6103280,1603645648301672010276676,492126236864472000000000,1110492885166144010276676")throw Error(result);
console.log(result);
