"use strict";
// Only S1/S2/S3 and the two local Buchstab arithmetic combinations.
// No whole-J2 optimizer, global moment inputs, or dual certificate.
{
const T=10n**6n,Z=10n**24n,a=157330n,c=212000n,s=185000n,F=2n*T**5n,delta=21n*F/100n;
const min=(x,y)=>x<y?x:y,ce=(x,y)=>(x+y-1n)/y,C=x=>{const y=T-2n*x;return 5n*y**3n*T*T-3n*y**5n};
const out=[[0n,0n],[0n,0n]];
for(let e=a;e<c;e+=5n){const E=min(c,e+5n),D=min(498650n+e/2n,888500n-ce(3n*E,2n))-20n,d=D-E,w=d-2n*a,j=e<s?0:1;
 if(w<=0n||d>=3n*a)throw Error("S ratio");
 let h=0n;for(let k=1n;k<=23n;k+=2n)h+=Z*w**k/(k*d**k);
 out[j][0]+=2n*h*(C(E)-delta)*(E-e)/(T**4n*E*d);
 out[j][1]+=ce(Z*(C(e)-delta)*(E-e),T**4n*e*d);}
console.log(out.map(row=>row.map(String)));
}
{
const T=10n**6n,Z=10n**24n,a=157330n,D0=554800n,min=(x,y)=>x<y?x:y,ce=(x,y)=>(x+y-1n)/y;
const cap=(e,E)=>min(498650n+e/2n,888500n-ce(3n*E,2n))-20n;
function llog(d,z){const w=d-2n*z;if(w<=0n||d>=4n*z)throw Error("f ratio");let h=0n;for(let k=1n;k<=31n;k+=2n)h+=2n*Z*w**k/(k*d**k);return h;}
function upper(z){
 const S=ce(D0*T,z);if(S>=5n*T)throw Error("F ratio");
 let I=0n;for(let x=3n*T;x<S;x+=10n){const E=min(S,x+10n),w=E-3n*T,p=E-T;
 let h=0n;for(let k=1n;k<=27n;k+=2n)h+=ce(2n*Z*w**k,k*p**k);
 h+=ce(2n*Z*w**29n,29n*p**27n*(p*p-w*w));I+=ce(h*(E-x),p);}
 return ce(2n*T*(Z+I),D0);
}
const zU=117400n,zL=138710n;let debit=0n,removed=0n;
for(let e=zU+20n;e<a;e+=10n){const E=min(a,e+10n),d=cap(e,E)-E;debit+=2n*T*llog(d,E+1n)*(E-e)/(E*d);}
for(let e=zL;e<a;e+=10n){const E=min(a,e+10n),d=cap(e,E)-E,z=e-1n,t=d>3n*z?d-3n*z:0n;
 if(d>=5n*z)throw Error("removed F ratio");
 removed+=ce(2n*T*Z*(4n*z*z+t*t)*(E-e),4n*z*z*d*e);}
const U=upper(zU),L=2n*T*llog(D0,zL)/D0;
console.log([U,debit,U-debit,L,removed,L-removed].map(String));
}

{
// Local marked cofactor sieve only. There is no whole-J2 optimizer in this file.
const E=1000000n, Q=10n**24n, F=2n*E**5n;
const a=157330n,c=212000n,b=222700n,d0=210000n;
const min=(x,y)=>x<y?x:y,ceil=(x,y)=>(x+y-1n)/y;
const C=x=>{const v=E-2n*x;return 5n*v**3n*E**2n-3n*v**5n;};
const level=y=>min(498650n+(y-5n)/2n,888500n-ceil(3n*y,2n))-20n;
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

}
