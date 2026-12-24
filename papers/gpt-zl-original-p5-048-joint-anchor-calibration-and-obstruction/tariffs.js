"use strict";
const E=1000000n,P=10n**28n,a=157330n,D=499640n,T=499300n,b=48000n;
const ce=(n,d)=>(n+d-1n)/d, lo=(n,d)=>n/d, mn=(x,y)=>x<y?x:y, mx=(x,y)=>x>y?x:y;
const logMemo=new Map();
function L(p,q){
 if(p===q)return [0n,0n];
 if(p<q)throw Error("L sgn");
 const key=[p,q].join("/"); if(logMemo.has(key))return logMemo.get(key);
 const z0=lo(P*(p-q),p+q),z1=ce(P*(p-q),p+q); if(z1*2n>=P)throw Error("log argument > 3");
 const z20=z0*z0/P,z21=ce(z1*z1,P);let t0=z0,t1=z1,l=0n,h=0n;
 for(let j=0n;j<56n;j++){const d=2n*j+1n;l+=t0/d;h+=ce(t1,d);t0=t0*z20/P;t1=ce(t1*z21,P);}
 h+=ce(t1*P,113n*(P-z21));const out=[2n*l,2n*h];logMemo.set(key,out);return out;
}
function C(t) {const y=E-2n*t,d=2n*E**5n,n=P*y**3n*(5n*E*E-3n*y*y);return [lo(n,d),ce(n,d)];}
function F2du(t){const n=30n*t*t*E**3n-100n*t**3n*E*E+120n*t**4n*E-48n*t**5n;return [lo(P*n,E**5n),ce(P*n,E**5n)];}
const dirs=[[0n,0n,D,0n],[275000n,315000n,520000n,274500n],[315000n,350000n,544000n,314500n],[350000n,380000n,565000n,349500n],[380000n,420000n,577500n,379500n],[420000n,450000n,547700n,419500n],[450000n,478000n,519700n,449500n]];
function bins(l,h,extra=[]){
 const out=[];for(let x=l;x<h;){let y=mn(x+100n,h); for(const e of extra)if(x<e&&e<y)y=e;out.push([x,y]);x=y;}return out;
}
const result=[];
for(const [w,W,H,X] of dirs){
 if(w){
  const W1=W+20n,W0=w+20n,Aw=w-350n,AW=W-350n,Sw=H-Aw,SW=H-AW;
  if(2n*W1+SW>=998360n||218750n+W0+Aw+5n*Sw>=1996750n||23n*W0+16n*Aw+73n*Sw>=16n*1996750n||H+W1+250n>=999900n||X>=Aw)throw Error("wall");
 }
 // index <4: true unit lower and exact small delay integral upper.
 const funit=lo(2n*E*L(H-a,a)[0],H); let ifu=0n;
 for(const [x,y] of bins(3n*a,H)){ifu+=ce((y-x)*L(y-2n*a,a)[1],x-a);}
 const Funit=ce(2n*E*(P+ifu),H);
 let negUp=0n,negLo=0n,posUp=0n,thirdUp=0n;
 for(const [x,y] of bins(a,T,[X,2n*a,3n*a,D-2n*a,H-2n*a])){
  const l=x<X?H:D;
  const f1= x>=l-2n*a?0n: L(l-y-a,a)[0];
  const loC=C(y)[0],hiC=C(x)[1];
  negUp+=ce(2n*E*(y-x)*hiC,x*(l-y));
  if(f1)negLo+=lo(2n*E*(y-x)*loC*f1,P*y*(l-x));
  if(x>=2n*a)posUp+=ce(2n*E*(y-x)*hiC*L(y-a,a)[1],P*x*(l-y));
  if(x>=3n*a)thirdUp+=ce(2n*E*(y-x)*hiC*(y-3n*a)**2n,12n*a**3n*(l-y));
 }
 const lower=funit-negUp-thirdUp,upper=Funit-negLo+posUp;
 result.push({w,W,H,X,funit,Funit,negUp,negLo,posUp,thirdUp,lower,upper});
}
const tail=ce(2n*E**2n*(500000n-T)*C(T)[1], b*b*a);
let r2l=0n,r2u=0n;
for(const [x,y] of bins(b,a)){const f0=F2du(x)[0],f1=F2du(y)[1];r2l+=lo(E*(y-x)*f0,y*(E-y));r2u+=ce(E*(y-x)*f1,x*(E-x));}
console.log(JSON.stringify({scale:P,tail,r2:[r2l,r2u],result},(_k,v)=>typeof v==='bigint'?String(v):v));
