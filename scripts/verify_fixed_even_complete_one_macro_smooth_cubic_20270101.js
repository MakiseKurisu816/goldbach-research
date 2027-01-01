"use strict";
const Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b;
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
class R{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);let g=gcd(a<0n?-a:a,b);this.a=a/g;this.b=b/g} add(r){return new R(this.a*r.b+r.a*this.b,this.b*r.b)}sub(r){return new R(this.a*r.b-r.a*this.b,this.b*r.b)}mul(r){return new R(this.a*r.a,this.b*r.b)}div(r){return new R(this.a*r.b,this.b*r.a)}up(){return ceil(Q*this.a,this.b)}}
function logUp(n,d){n=BigInt(n);d=BigInt(d);let a=n-d,b=n+d,ap=a,bp=b,t=0n;for(let k=1;k<=39;k+=2){t+=ceil(2n*Q*ap,BigInt(k)*bp);ap*=a*a;bp*=b*b}return t+ceil(2n*Q*ap*b*b,41n*bp*(b*b-a*a))}
const sig=new R(48,1000),A=new R(120,1000);let tot=0n;
for(let i=49;i<=120;i++){
 const hi=new R(i,1000),s0=new R(4992,10000).sub(hi).div(sig);
 const J=[new R(1),new R(6).mul(hi).mul(sig).add(new R(3,2).mul(sig).mul(sig)),new R(3).mul(sig).mul(sig),new R(2).mul(sig).mul(sig).mul(sig)];
 let sum=new R(0);
 for(let r=0;r<4;r++){let s=s0.sub(new R(r)),k=Number(s.sub(new R(1)).a/s.sub(new R(1)).b),den=s;for(let j=0;j<k;j++)den=den.mul(s.sub(new R(1+j)));sum=sum.add(J[r].div(den))}
 const coeff=new R(2).div(sig).mul(sum);
 tot+=ceil(coeff.up()*logUp(i,i-1),Q);
}
const n0=Number(new R(1).sub(A).div(sig).a/new R(1).sub(A).div(sig).b);
let fact=1n;for(let i=2;i<=n0;i++)fact*=BigInt(i);
const z=A.add(sig.mul(new R(n0+1))),poly=new R(3).mul(z).mul(z).add(new R(2).mul(z).mul(z).mul(z));
const tail=new R(2).div(sig).mul(poly).div(new R(fact));
const tailUp=ceil(tail.up()*logUp(120,48),Q);
console.log([tot,tailUp,tot+tailUp].map(String).join("\n"));