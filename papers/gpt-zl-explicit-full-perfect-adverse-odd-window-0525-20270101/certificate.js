"use strict";
// Exact rational directed certificate for an adverse fixed-target lower. No libraries.
const q=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){let z=a%b;a=b;b=z}return[n/a,d/a]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>q(-a[0],a[1]), sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>q(a[0]*b[1],a[1]*b[0]), sm=(...a)=>a.reduce(add), prod=(...a)=>a.reduce(mul);
const b=q(21n,40n), C=q(1001n,1000n), u=q(693148n,1000000n), one=q(1n), two=q(2n), half=q(1n,2n);
let loglo=q(0n);for(let j=0;j<10;++j)loglo=add(loglo,q(2n,BigInt(2*j+1)*3n**BigInt(2*j+1)));
const lgHi=add(loglo,q(2n*9n,21n*8n*3n**21n));if(sub(u,lgHi)[0]<=0n)throw "log2 upper failed";
const b2=mul(b,b),b3=mul(b2,b),I=sm(mul(b,u),neg(prod(half,b2,sub(u,half))),prod(q(1n,6n),b3,sub(u,q(5n,8n))));
const expDebit=sm(mul(half,b),neg(mul(q(1n,8n),b2)),mul(q(1n,48n),b3));
const margin=sm(two,neg(prod(b,sm(mul(half,C),mul(q(4n,3n),u)))),neg(mul(C,expDebit)),neg(mul(q(3n),I)));
if(sub(margin,q(3957n,1000000n))[0]<=0n)throw "target failed";
console.log("polynomial lower =", margin[0].toString()+"/"+margin[1].toString());
console.log("floor at 10^15 =", (margin[0]*10n**15n/margin[1]).toString());