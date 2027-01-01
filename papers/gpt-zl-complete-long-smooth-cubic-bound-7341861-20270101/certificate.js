// Exact rational director for all-long raw smooth cubic discrepancy.
"use strict";
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n;}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const plus=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const sub=(x,y)=>plus(x,Q(-y[0],y[1]));
const div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const pow=(x,n)=>{let z=Q(1n);for(let j=0;j<n;j++)z=mul(z,x);return z;};
const ceil=(x,D)=>{let n=x[0]*D;return(n+x[1]-1n)/x[1];}
const fmt=x=>x[0].toString()+"/"+x[1].toString();
const sigma=Q(6n,125n), s0=Q(52n,5n), J=[
 Q(1n),
 sub(mul(Q(3n,2n),pow(sigma,2)),mul(Q(2n,3n),pow(sigma,3))),
 mul(Q(3n),sub(pow(sigma,2),pow(sigma,3))),
 mul(Q(2n),pow(sigma,3))
];
let E=Q(0n);
for(let r=0;r<4;r++){
 const s=sub(s0,Q(r)), z=sub(s,Q(1n)), k=Number(z[0]/z[1]);
 let prod=Q(1n);
 for(let j=0;j<k;j++)prod=mul(prod,sub(z,Q(j)));
 const term=div(mul(Q(2n),J[r]),mul(mul(sigma,s),prod));
 E=plus(E,term);
 console.log(r,fmt(s),k,fmt(J[r]),fmt(term));
}
let n=Number(sigma[1]/sigma[0]), fact=1n;
for(let i=1;i<=n;i++)fact*=BigInt(i);
const u=mul(sigma,Q(n+1)),tail=div(mul(div(Q(2n),sigma),plus(mul(Q(3n),pow(u,2)),mul(Q(2n),pow(u,3)))),Q(fact));
if(n<20 || 2n*BigInt(n+2)**3n >= BigInt(n+1)**4n)throw Error("tail geometric bound");
let total=plus(E,tail);
console.log("E =",fmt(E));
console.log("Buchstab tail <=",fmt(tail));
console.log("Total <=",fmt(total));
let D=10n**15n, U=ceil(total,D);
console.log("Directed total <=",U.toString()+"/"+D.toString());
if(U>7341861155n)throw Error("receipt");
