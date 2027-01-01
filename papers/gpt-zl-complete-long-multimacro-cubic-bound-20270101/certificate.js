// Directed fixed-point certificate for complete long moduli with >=2 moderate labels.
// All logarithmic angular endpoints use exact rationals and positive outward rounding.
"use strict";
const Q=10n**18n,H=100000n,Hb=10000n, max=400000;
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const plus=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const sub=(x,y)=>plus(x,R(-y[0],y[1]));
const div=(x,y)=>R(x[0]*y[1],x[1]*y[0]);
function pow(x,n){let z=R(1n);for(let i=0;i<n;i++)z=mul(z,x);return z}
function upper(x,D=Q){if(x[0]<0n)throw Error("negative");return (x[0]*D+x[1]-1n)/x[1]}
const ceil=(x,y)=>(x+y-1n)/y;
const sig=R(6n,125n),theta=R(312n,625n);
const hi=[null,new BigInt64Array(max+1)];
for(let i=Number(H);i<=max;i++)hi[1][i]=Q;
for(let k=2;k<=3;k++){
 hi[k]=new BigInt64Array(max+1);
 for(let i=k*Number(H)+1;i<=max;i++)hi[k][i]=hi[k][i-1]+ceil(hi[k-1][i-Number(H)],BigInt(i)-H-1n);
}
let bill=0n,mass=0n;
function cell(a,b){
 const A=R(a,Hb),B=R(b,Hb);
 const u=div(B,sig),ix=Number(upper(u,H));
 const den=div(R(hi[2][ix]+hi[3][ix],Q),A);
 const width=sub(B,A),m=mul(den,width);
 mass+=upper(m);
 const J=[
  plus(sub(R(1n),mul(R(3n),pow(A,2))),mul(R(2n),pow(A,3))),
  sub(plus(mul(mul(R(6n),mul(B,sub(R(1n),B))),sig),mul(mul(R(3n,2n),sub(R(1n),mul(R(2n),A))),pow(sig,2))),mul(R(2n,3n),pow(sig,3))),
  mul(mul(R(3n),pow(sig,2)),sub(sub(R(1n),mul(R(2n),A)),sig)),
  mul(R(2n),pow(sig,3))
 ];
 let sum=R(0n);
 const s0=div(sub(theta,B),sig);
 for(let r=0;r<=3;r++){
  const s=sub(s0,R(r)),z=sub(s,R(1n));if(z[0]<=0n)throw Error("s≤1");
  let prod=R(1n),n=Number(z[0]/z[1]);for(let i=0;i<n;i++)prod=mul(prod,sub(z,R(i)));
  sum=plus(sum,div(mul(R(2n),J[r]),mul(mul(sig,s),prod)));
 }
 bill+=upper(mul(m,sum));
}
function tail(B){
 const b=R(B,Hb),u=div(sub(R(1n),b),sig),n=Number(u[0]/u[1]);
 if(n<8 || 2n*BigInt(n+2)**3n >= BigInt(n+1)**4n)throw Error("tail ratio");
 let fac=1n;for(let i=1;i<=n;i++)fac*=BigInt(i);
 const t=plus(b,mul(sig,R(n+1)));
 return div(mul(div(R(2n),sig),plus(mul(R(3n),pow(t,2)),mul(R(2n),pow(t,3)))),R(fac));
}
const endpoints=[1250n,1500n,1750n,1900n];
let a=960n;
for(const b of endpoints){
 while(a<b){cell(a,a+1n);a++}
 const t=upper(mul(R(mass,Q),tail(b)));
 console.log("B units",String(b),"macro mass upper",String(mass),"sieve bill upper",String(bill),"tail upper",String(t),"total upper",String(bill+t));
}
