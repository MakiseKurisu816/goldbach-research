"use strict";
const E=1000000n,P=10n**24n,b=48000n,a=157330n,D=499640n,H=100n;
const ce=(n,d)=>(n+d-1n)/d,min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b);
function isqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
function sqU(n){const z=isqrt(n);return z*z===n?z:z+1n;}
function div(n,d){return ce(P*n,d);}

const J=20000n,jn=Number(J);
const Ru=[],Su=[0n],Bu=[],Ou=[];
const pad=ce(P,4n*J**3n);
for(let i=0;i<=15*jn;i++){const j=BigInt(i);
 Ru[i]=i<=jn?P:ce(Su[i]-Su[i-jn],j);
 Su[i+1]=Su[i]+Ru[i];
 Bu[i]=i<=2*jn?P:Bu[i-1]+ce(Bu[i-jn-1],2n*(j-J-1n))+ce(Bu[i-jn],2n*(j-J))+pad;
 if(i>=jn)Ou[i]=ce(J*Bu[i],j);
}
const vcap=(lo,hi)=>min((E+lo)/2n,(32n*E-34n*hi)/39n,(57n*E-96n*hi)/64n)-60n;
function actualRate(d,mark,yy){
 let s=d-mark;
 if(s<=yy)throw Error("linear cutoff not active");
 if(s<=3n*yy)return ce(2n*E*P,s);
 const i=min(15n*J,s*J/yy),k=Number(i);
 return ce(E*(Ou[k]+ce(J*Ru[k-jn],i)),yy);
}

const tks=[0n,0n,0n,0n];let total=0n,ord=0n,n=0,side=0,enhance=0,top=0n;
for(let x=b;x<a;x+=H){
 const X=min(x+H,a);
 for(let y=x;y<a;y+=H){
  const Y=min(y+H,a),s=x+y,S=X+Y,T=E-s; // T is the outer upper residual sum.
  const v=X*X+2n*Y*Y+(T-y)**2n,rv=sqU(v),r3v=sqU(ce(v,3n));
  const q3=div(60n*T*max(0n,(E-2n*s)**2n-4n*x*y),E**3n);
  const b4=max(0n,div(90n*r3v,E)-(P*15n*E)/(2n*rv));
  
  const old4=ce(4n*T*T*b4,E*E);
  const Qhi=X*X+Y*Y, Qlo=x*x+y*y;
  const zdev=sqU(ce(E*E-2n*Qhi,24n));
  const N0=2n*T**3n+T*(2n*Qhi-E*E);
  const main4=ce(120n*P*N0,2n*E**3n)+ce(80n*P*(E*E-2n*Qhi)*zdev,E**3n);
  const loss4=ce(30n*P*Y,E)+ce(10n*P*X*X,E*y);
  const q4=min(old4,main4+loss4);
  const q5=div(2880n*T**3n,27n*E**3n);
  
  const old6a=div(11520n*33n*T**4n,20n*256n*E**4n);
  const old6b=div(40n*T*T,E*(s+T/2n));
  const new6a=ce(60n*P*T**3n,E**3n)-(120n*P*Qlo*(E-2n*S))/(E**3n);
  const new6b=ce(60n*P*(T-y),E)-(20n*P*x*x)/(E*Y);
  const q6=min(old6a,new6a)+min(old6b,new6b);
  const q=max(q3,q4,q5,q6),t=[q3,q4,q5,q6].indexOf(q);
  const r0=actualRate(D,S,y);
  let big=D;
  for(const [l,u,e] of [[x,X,X+2n*Y],[y,Y,Y+2n*X],[s,S,0n]]){
    const d=vcap(l,u);
    if(d>big&&2n*Y<d&&Y+2n*X<d&&e<d)big=d;
  }
  let r1=r0;
  if(big>D){r1=min(r0,actualRate(big,S,y));if(r1<r0){enhance++;top=max(top,big);}}
  const den=E*E*P*(x===y?2n:1n);
  ord+=ce(q*(X-x)*(Y-y)*r0,den);
  const z=ce(q*(X-x)*(Y-y)*r1,den);total+=z;tks[t]+=z;n++;
  if(x===y)side++;
 }
}
console.log(JSON.stringify({scale:P,angleStep:H,boxes:n,equal:side,enhance,top,ordinaryExact:ord,total,tks},(_k,v)=>typeof v==='bigint'?String(v):v));
