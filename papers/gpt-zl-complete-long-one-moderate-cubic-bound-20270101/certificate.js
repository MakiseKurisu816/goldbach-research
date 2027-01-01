"use strict";
// Integer-only directed bounds for exact-one and at-most-one macro long modulus sectors.
// Each adaptive harmonic bin is rounded upward separately at 10^-18.
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
function pow(x,n){let z=Q(1n);for(let j=0;j<n;j++)z=mul(z,x);return z}
const one=Q(1n),two=Q(2n),three=Q(3n),six=Q(6n),D=10n**18n;
const up=(x,scale=D)=>{if(x[0]<0n)throw Error("negative");return (x[0]*scale+x[1]-1n)/x[1]};
const fmt=x=>x[0].toString()+"/"+x[1].toString();
function denom(s){const z=sub(s,one),k=Number(z[0]/z[1]);if(z[0]<=0n)throw Error("s<=1");let prod=one;for(let j=0;j<k;j++)prod=mul(prod,sub(z,Q(j)));return mul(s,prod)}
function J(sigma,b){const b2=pow(b,2),b3=pow(b,3),s2=pow(sigma,2),s3=pow(sigma,3);
 return [add(sub(one,mul(three,b2)),mul(two,b3)),
 sub(add(mul(mul(mul(six,b),sub(one,b)),sigma),mul(mul(Q(3n,2n),sub(one,mul(two,b))),s2)),mul(Q(2n,3n),s3)),
 mul(mul(three,s2),sub(sub(one,mul(two,b)),sigma)),mul(two,s3)]}
function tail(sigma,gamma){
 let m=div(sub(one,gamma),sigma),n=Number(m[0]/m[1]),fact=1n;for(let i=1;i<=n;i++)fact*=BigInt(i);
 if(n<3||2n*BigInt(n+2)**3n>= BigInt(n+1)**4n)throw Error("tail ratio");
 let y=add(gamma,mul(sigma,Q(n+1))),v=add(mul(three,pow(y,2)),mul(two,pow(y,3)));
 // log(gamma/sigma)<=gamma/sigma for gamma>0; gamma=0 denotes pure smooth.
 return mul(div(mul(two,v),mul(sigma,Q(fact))),gamma[0]===0n?one:div(gamma,sigma));
}
function smooth(sigma,s0){let J0=J(sigma,Q(0n)),u=0n;
 for(let r=0;r<4;r++)u+=up(div(mul(two,J0[r]),mul(sigma,denom(sub(s0,Q(r))))));
 return u+up(tail(sigma,Q(0n)));
}
for(const [S,G] of [[96,390],[100,300]]){
 const sigma=Q(S,2000),gamma=Q(G,2000),eps=Q(1n,10000n),half=Q(1n,2n),width=Q(1n,2000n);
 let errs=[0n,0n,0n,0n];
 for(let i=S;i<G;i++){
   let b=Q(i,2000),upper=Q(i+1,2000);
   let s0=div(sub(sub(half,eps),upper),sigma),Js=J(sigma,b);
   for(let r=0;r<4;r++){
     let mass=div(mul(width,Js[r]),b);
     errs[r]+=up(div(mul(two,mass),mul(sigma,denom(sub(s0,Q(r))))));
   }
 }
 let tr=up(tail(sigma,gamma)),oneMacro=errs.reduce((a,b)=>a+b,0n)+tr;
 let sm=S===96?7341861155n*1000n:smooth(sigma,div(sub(half,eps),sigma));
 console.log("sigma gamma",fmt(sigma),fmt(gamma),"bins",G-S);
 console.log("directed rank terms at 1e-18",errs.map(x=>x.toString()).join(", "));
 console.log("tail <=",tr.toString()+"/"+D);
 console.log("exact-one macro <=",oneMacro.toString()+"/"+D);
 console.log("smooth <=",sm.toString()+"/"+D);
 console.log("at most one <=", (sm+oneMacro).toString()+"/"+D);
}
