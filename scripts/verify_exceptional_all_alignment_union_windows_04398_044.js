// Exact directed arithmetic for the refined all-alignment composite-union windows.
// Node: node scripts/verify_exceptional_all_alignment_union_windows_04398_044.js
const assert = require("assert");
function gcd(a,b){if(a<0n)a=-a;while(b){let t=a%b;a=b;b=t<0n?-t:t;}return a;}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]];
const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>q(x[0]*y[1],x[1]*y[0]);
const pow=(x,n)=>q(x[0]**BigInt(n),x[1]**BigInt(n));
const int=x=>q(BigInt(x));
const fact=n=>{let f=1n;for(let k=2;k<=n;k++)f*=BigInt(k);return q(f);};
const zero=q(0),one=q(1),two=q(2);
function logBox(r,n=200){
 const t=div(sub(r,one),add(r,one));assert(t[0]>=0n&&t[0]<t[1]);
 let s=zero;for(let k=0;k<n;k++)s=add(s,div(pow(t,2*k+1),int(2*k+1)));
 s=mul(two,s);
 const tail=div(mul(two,pow(t,2*n+1)),mul(int(2*n+1),sub(one,pow(t,2))));
 return [s,add(s,tail)];
}
// Cross sectors, any nonidentical sign alignment.
{
const v=q(1,3),rho=q(73,200),c=q(1,2),b=q(11,25);
let d1=mul(b,v),d23=zero,d4=zero,d5=zero;
const L4=logBox(div(sub(one,v),sub(one,c)));
const L5=logBox(div(sub(one,v),sub(one,rho)));
const L6=logBox(div(v,sub(rho,v)));
function J(k,a,z,L,sgn) {
 let s=L[sgn>0?1:0];
 for(let j=1;j<=k;j++)s=sub(s,div(sub(pow(z,j),pow(a,j)),int(j)));
 return s;
}
for(let k=1;k<=9;k++){
 let a=div(pow(b,k),fact(k));if(k%2===0)a=neg(a);
 d1=add(d1,mul(a,pow(v,k)));
 let p=sub(mul(add(q(4),mul(two,b)),div(pow(v,k),int(k))),mul(b,div(pow(v,k+1),int(k+1))));
 d23=add(d23,mul(a,p));
 d4=add(d4,mul(q(3),mul(a,J(k-1,v,c,L4,a[0]>0n?1:-1))));
}
d5=mul(q(6),L5[1]);
for(let k=1;k<=8;k++){
 let a=div(pow(b,k),fact(k));if(k%2!==0)a=neg(a);
 d5=add(d5,mul(q(3),mul(a,J(k,v,rho,L5,a[0]>0n?1:-1))));
}
const theta=q(2,3),u=sub(one,rho);let d6=zero;
for(let k=1;k<=9;k++){
 let a=div(pow(b,k),fact(k));if(k%2===0)a=neg(a);
 let j=mul(pow(theta,k-1),L6[a[0]>0n?1:0]);
 for(let l=1;l<k;l++)j=sub(j,mul(pow(theta,k-1-l),div(sub(pow(u,l),pow(v,l)),int(l))));
 const s=add(div(sub(pow(u,k),pow(v,k)),int(k)),mul(v,j));
 d6=add(d6,mul(two,mul(a,s)));
}
const lower=sub(add(two,b),[d1,d23,d4,d5,d6].reduce(add,zero));
const derivativeUpper=add(sub(sub(one,v),mul(q(4,3),sub(one,mul(b,v)))),div(mul(q(3),mul(rho,sub(rho,v))),sub(one,rho)));
assert(derivativeUpper[0]<0n);
const S=10n**18n;const floor=x=>{let y=x[0]*S/x[1];if(x[0]<0n&&x[0]*S%x[1]!==0n)y--;return y;};
const ceil=x=>-floor(neg(x));
assert(lower[0]>0n);
console.log("upper debits times 10^18:",[d1,d23,d4,d5,d6].map(x=>ceil(x).toString()));
console.log("lower at b=11/25 times 10^18:",floor(lower).toString());
console.log("derivative upper times 10^18:",ceil(derivativeUpper).toString());

}
// Negative-negative sector, in particular identical signs.
{
const v=q(1,3),rho=q(53,100),u=sub(one,rho),b=q(2199,5000);
let A=zero,B=mul(b,v),C=zero,D=zero;
const Lc=logBox(div(sub(one,v),sub(one,rho)));
const Ld=logBox(div(sub(one,v),sub(one,u)));
function J(k,a,z,L,sign){let s=L[sign>0?1:0];for(let j=1;j<=k;j++)s=sub(s,div(sub(pow(z,j),pow(a,j)),int(j)));return s;}
for(let k=1;k<=9;k++){
 let a=div(pow(b,k),fact(k));if(k%2===0)a=neg(a);
 A=add(A,mul(a,sub(mul(add(two,b),div(pow(v,k),int(k))),mul(b,div(pow(v,k+1),int(k+1))))));
 B=add(B,mul(a,pow(v,k)));
 const term=add(mul(b,div(sub(pow(u,k),pow(v,k)),int(k))),mul(two,J(k-1,v,u,Ld,a[0]>0n?1:-1)));
 D=add(D,mul(a,term));
}
A=mul(mul(two,add(two,b)),A);B=mul(mul(two,add(two,b)),B);
C=mul(two,Lc[1]);
for(let k=1;k<=8;k++){
 let a=div(pow(b,k),fact(k));if(k%2!==0)a=neg(a);
 C=add(C,mul(a,J(k,v,rho,Lc,a[0]>0n?1:-1)));
}
C=mul(mul(q(6),b),C);D=mul(q(6),D);
const lower=sub(pow(add(two,b),2),[A,B,C,D].reduce(add,zero));
const derivUpper=sub(mul(two,add(two,b)),add(add(mul(q(8,3),sub(one,mul(b,v))),q(4,3)),mul(q(6),mul(add(one,pow(sub(one,mul(b,rho)),2)),div(sub(rho,v),sub(one,v))))));
const S=10n**18n;const floor=x=>{let y=x[0]*S/x[1];if(x[0]<0n&&x[0]*S%x[1]!==0n)y--;return y;};
const ceil=x=>-floor(neg(x));
assert(lower[0]>0n);assert(derivUpper[0]<0n);
console.log("upper -- debits times 10^18:",[A,B,C,D].map(x=>ceil(x).toString()));
console.log("lower -- endpoint b=2199/5000 times 10^18:",floor(lower).toString());
console.log("derivative upper times 10^18:",ceil(derivUpper).toString());
}
