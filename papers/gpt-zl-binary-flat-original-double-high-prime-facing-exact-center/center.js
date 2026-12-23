// Exact rational replay for Appendix D.3, using only BigInt.
// Run with: node center.js
"use strict";
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function R(n,d=1n) {
  n=BigInt(n); d=BigInt(d);
  if(!d) throw Error("zero denominator");
  if(d<0n){n=-n;d=-d;}
  const g=gcd(n,d);
  return [n/g,d/g];
}
const plus=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>plus(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const pow=(a,k)=>k===0?R(1):mul(a,pow(a,k-1));
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
const fmt=a=>a[0].toString()+"/"+a[1].toString();
const z=R(0), one=R(1), a=R(15733,100000), c=R(49975,100000);
const half=R(1,2), k0=div(plus(a,one),R(2)), k1=R(2,3);
function pplus(a,b) {
  return Array.from({length:Math.max(a.length,b.length)},(_,i)=>plus(a[i]??z,b[i]??z));
}
const pneg=a=>a.map(neg), psub=(a,b)=>pplus(a,pneg(b));
function pmul(a,b) {
  const p=Array(a.length+b.length-1).fill(z);
  for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]=plus(p[i+j],mul(a[i],b[j]));
  return p;
}
const scale=(p,a)=>p.map(x=>mul(x,a));
const peval=(p,x)=>p.reduce((s,e,i)=>plus(s,mul(e,pow(x,i))),z);
const integ=(p,lo,hi)=>p.reduce((s,e,i)=>plus(s,mul(div(e,R(i+1)),sub(pow(hi,i+1),pow(lo,i+1)))),z);
const K=[z,one];
// The exact x-antiderivative of G(K,x), with x itself a polynomial in K.
const H=x=>pplus(pplus(pmul([R(-1),R(4),R(-4)],x),scale(pmul(K,pmul(x,x)),R(2))),scale(pmul(x,pmul(x,x)),R(-4,3)));
const Htop=H([z,R(1,2)]), Hbottom1=H([a]), Hbottom2=H([R(-1),R(2)]);
const T3=mul(R(60),plus(integ(psub(Htop,Hbottom1),c,k0),integ(psub(Htop,Hbottom2),k0,k1)));
const A3=mul(mul(R(60),sub(one,c)),peval(psub(Htop,Hbottom1),c));
const w=sub(one,mul(R(2),c));
const F2c=sub(one,div(sub(mul(R(5),pow(w,3)),mul(R(3),pow(w,5))),R(2)));
const A2=div(F2c,c);
const W=sub(half,c);
const T2lo=mul(mul(R(4),F2c),W), T2hi=div(W,mul(c,sub(one,c)));
const Ilo=sub(plus(T2lo,T3),plus(A2,A3)), Ihi=sub(plus(T2hi,T3),plus(A2,A3));
const receipts={T3,A3,A2,T2lo,T2hi,Ilo,Ihi};
const expected={
  T3:"500523446119365303/2000000000000000000",
  A3:"132403876994716323/200000000000000000",
  A2:"32016007993997/16000000000000",
  T2lo:"63999999980000003/64000000000000000000",
  T2hi:"4000/3999999",
  Ilo:"-154352522338497533661/64000000000000000000",
  Ihi:"-19294060466793368630577073/7999998000000000000000000"
};
for(const [k,v] of Object.entries(receipts)) {
  if(fmt(v)!==expected[k]) throw Error("receipt mismatch: "+k);
  console.log(k+": "+fmt(v));
}
if(cmp(R(-2411758161540n,10n**12n),Ilo)>=0)throw Error("lower decimal not outward");
if(cmp(R(-2411758161288n,10n**12n),Ihi)<=0)throw Error("upper decimal not outward");
console.log("Exact outward interval: -2.411758161540 < I_* < -2.411758161288.");
