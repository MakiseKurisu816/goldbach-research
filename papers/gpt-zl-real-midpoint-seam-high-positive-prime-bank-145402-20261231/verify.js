"use strict";
// Exact rational verification of the strongly signed high-small-base seam bank.
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function r(n,d=1n){n=BigInt(n); d=BigInt(d); if(!d) throw new Error("division by zero");
  if(d<0n){n=-n;d=-d} const g=gcd(n,d); return [n/g,d/g];}
const add=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>add(a,r(-b[0],b[1]));
const mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>mul(a,r(b[1],b[0]));
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
function expLower(x,k){let v=r(1),sum=v;for(let i=1;i<=k;++i){v=div(mul(v,x),r(i));sum=add(sum,v)}return sum;}
const d=r(5,10000),s0=r(499,1000),s1=add(s0,d),a=r(47,1000),c=r(568,1000);
const one=r(1),two=r(2),U=r(6237,1000),V=r(1694,1000),K=r(3391366285n,10n**9n);
if(!lt(div(one,c),expLower(c,12)))throw Error("Buchstab");
if(!lt(div(mul(two,a),d),expLower(sub(U,one),30)))throw Error("log(188)");
if(!lt(two,expLower(sub(V,one),12)))throw Error("log(2)");
const pref=div(mul(d,c),mul(two,mul(s0,a)));
const pos=mul(pref,add(add(one,U),div(mul(U,U),two))),neg=mul(pref,div(mul(V,V),two));
function tick(x,scale=10n**12n){let n=x[0]*scale,d=x[1]; if(n<=0n)throw Error('expected positive');return [n/d,(n+d-1n)/d].map(String).join(' ')}
console.log("ordinary positive floor/ceiling at 1e12",tick(pos));
console.log("ordinary negative floor/ceiling at 1e12",tick(neg));
const cerr=[div(one,s1),div(one,s0)];for(const [name,k] of [["classical",r(4)],["WZS",K]]){
 const l=sub(cerr[0],mul(k,pos)),h=add(cerr[1],mul(k,neg));
 console.log(name,"lower floor/ceiling at 1e12",tick(l),"upper floor/ceiling at 1e12",tick(h));
 if(name==="classical"&&(!lt(r(1355676841212n,10n**12n),l)||!lt(h,r(2038757371083n,10n**12n))))throw Error("classical endpoints");
 if(name==="WZS"&&(!lt(r(1454020662139n,10n**12n),l)||!lt(h,r(2033469963819n,10n**12n))))throw Error("WZS endpoints");
}