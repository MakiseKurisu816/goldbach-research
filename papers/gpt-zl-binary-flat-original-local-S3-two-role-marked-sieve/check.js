"use strict";
// Local marked cofactor sieve only. There is no whole-J2 optimizer in this file.
const E=1000000n, Q=10n**24n, F=2n*E**5n;
const a=157330n,c=212000n,b=222700n,d0=210000n;
const min=(x,y)=>x<y?x:y,ceil=(x,y)=>(x+y-1n)/y;
const C=x=>{const v=E-2n*x;return 5n*v**3n*E**2n-3n*v**5n;};
const level=y=>min(559800n,884990n-ceil(3n*y,2n));
function logLower(d){
  if(d<=2n*a || d>=3n*a)throw Error("sieve parameter outside intended range");
  const z=d-2n*a;
  let log=0n;
  for(let j=1n;j<=23n;j+=2n)log+=2n*Q*z**j/(j*d**j);
  return log;
}
function lower(delta){
  let sum=0n;
  for(let x=c;x<b;x+=5n){
    const y=min(x+5n,b),d=level(y)-y;
    sum+=2n*E*logLower(d)*(C(y)-delta*F/E)*(y-x)/(F*y*d);
  }
  return sum;
}
function upper(){
  let sum=0n;
  for(let x=c;x<b;x+=5n){
    const y=min(x+5n,b),d=level(y)-y;
    sum+=ceil(2n*E*Q*(C(x)-d0*F/E)*(y-x),F*x*d);
  }
  return sum;
}
function tilt(delta){
  const ell=E+(d0-delta)*F/(C(c)-d0*F/E);
  let sum=ell*lower(d0)/E;
  for(let x=c;x<b;x+=5n){
    const y=min(x+5n,b),d=level(y)-y;
    const g=(d0-delta)*F-(ell-E)*(C(x)-d0*F/E);
    if(g<0n)throw Error("invalid signed tilt");
    sum+=2n*logLower(d)*g*(y-x)/(F*y*d);
  }
  return [ell,sum];
}
const ds=[156000n,170000n,210000n];
console.log(JSON.stringify({lower:ds.map(lower),upper:upper(),tilt:ds.map(tilt)},(_,x)=>typeof x==="bigint"?String(x):x));
