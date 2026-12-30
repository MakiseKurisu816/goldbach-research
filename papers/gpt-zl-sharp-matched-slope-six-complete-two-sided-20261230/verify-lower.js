"use strict";
const Q=10n**24n,B=BigInt;
const divlo=(a,b)=>{if(b<=0n)throw Error("positive d");return a>=0n?a/b:-((-a+b-1n)/b);};
const divhi=(a,b)=>-divlo(-a,b);
const rng=(a,b=1)=>[divlo(B(a)*Q,B(b)),divhi(B(a)*Q,B(b))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[1],-a[0]], sub=(a,b)=>add(a,neg(b));
const scl=(a,n,d=1)=>{if(n<0)return neg(scl(a,-n,d)); return [divlo(a[0]*B(n),B(d)),divhi(a[1]*B(n),B(d))]};
const mul=(a,b)=>{const z=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[divlo(z[0],Q),divhi(z[3],Q)]};
const sum=(...a)=>a.reduce(add,[0n,0n]);
function lograt(n,d){
 let a=B(n-d),b=B(n+d),s=[0n,0n],a2=a*a,b2=b*b,p=a,q=b;
 if(a<0n||b<=a||2n*a>b)throw Error("safe atanh domain");
 for(let k=0;k<100;k++){
   const h=B(2*k+1);s=add(s,rng(2n*p,h*q)); p*=a2;q*=b2;
 }
 s[1]+=1n;return s;
}
function atan1(d){
 let s=[0n,0n],x=B(d),p=x;
 for(let k=0;k<100;k++) {s=add(s,scl(rng(1n,B(2*k+1)*p),k%2?-1:1));p*=x*x;}
 return [s[0],s[1]+1n];
}
const L2=lograt(2,1),L3=lograt(3,1),
 pi=sub(scl(atan1(5),16),scl(atan1(239),4));
let z=[0n,0n],Z=50000n;
for(let n=1n;n<=Z;n++)z=add(z,rng(1n,n*n*n));
z=add(z,[rng(1n,2n*(Z+1n)**2n)[0],rng(1n,2n*Z**2n)[1]]);
const I2=sub(scl(L2,2),rng(4,3));
const IN4=sub(rng(17,6),scl(L2,4));
const T4=sub(sum(scl(L2,4),scl(z,3,2)),scl(mul(mul(pi,pi),sum(rng(1),scl(L2,2))),1,6));
const I4=add(sub(T4,rng(2,3)),IN4);
function A0(n,d){return sum(rng(-d*d,2*(d+n)**2),rng(d*d,4*(d+2*n)**2));}
function A1(n,d){
 const a=x=>sum(rng(-d,x),rng(d*d,2*x*x));
 return sub(a(d+n),scl(a(d+2*n),1,4));
}
function A2(n,d){
 const a=x=>sum(lograt(x,d),rng(2*d,x),rng(-d*d,2*x*x));
 return sub(a(d+n),scl(a(d+2*n),1,8));
}
const U=add(rng(1,40),scl(lograt(16,15),1,4));
const K4n=scl(sum(scl(sub(A0(1,3),A0(0,1)),5,36),scl(sub(A1(1,3),A1(0,1)),1,3),
 scl(U,1,3),scl(sub(A0(1,2),A0(1,3)),1,4),
 sub(sub(A1(1,1),A2(1,1)),sub(A1(1,2),A2(1,2)))),8);
const ILow=scl(sub(mul(sub(rng(10),scl(L2,4)),sub(scl(L3,1,4),rng(2,9))),
  scl(sub(scl(L3,1,8),rng(10,81)),12)),2);
let hiBound=rng(62,81);
for(let k=1;k<=8;k++){
 const q=2*k+1;
 const integ=sum(rng(1n,4n*B(q)*6n**B(q)),rng(-1n,B(q+1)*6n**B(q+1)),rng(1n,B(q+2)*6n**B(q+2)));
 hiBound=sub(hiBound,scl(integ,2**(2*k+5),q));
}
const Klo=sum(ILow,hiBound,rng(1,3));
const hiP=7809641990343157000000n,hiN=4855550452903214827165n,IN6=39215545509305544458882n;
const KN6=2359747832439871761356016n,KNhi=4951963810952088902295457n;
const total=2n*(divhi(K4n[1]*(I2[1]+I4[1]+hiP),Q)+divhi(Klo[1]*(IN6+hiN),Q)+divhi((KN6+KNhi)*hiP,Q));
const out={I2:I2.map(String),I4:I4.map(String),IN4:IN4.map(String),K4n:K4n.map(String),Klo:Klo.map(String),total:String(total),target:String(36n*Q-total)};
console.log(JSON.stringify(out));

if(total!==323030051459502757681636n||36n*Q-total!==35676969948540497242318364n||Klo[1]!==1514077312076892125172553n)throw Error("directed debit");