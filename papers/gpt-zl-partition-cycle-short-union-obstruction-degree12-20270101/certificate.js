"use strict";
// GPT and ZL. Exact finite arithmetic of the partition-cycle comparison model.
// The atom cube slice uses angles in [14/100,24/100], total one.
const fact=n=>{let v=1n;for(let i=1n;i<=n;i++)v*=i;return v;};
const up=(a,b)=>(a+b-1n)/b;
const volNum=30n**4n-5n*20n**4n+10n*10n**4n;
const volDen=24n*100n**4n;
if(volNum*240000n!==volDen*11n)throw Error("slice volume");
let c=[1n];for(let n=1n;n<=5n;n++){let d=Array(Number(n)+1).fill(0n);for(let r=1;r<d.length;r++)d[r]=(c[r-1]||0n)+(n-1n)*(c[r]||0n);c=d;}
if(c.slice(1).join(",")!=="24,50,35,10,1")throw Error("cycle counts");
const D=2100n;
let bounds=[];
for(let r=2n;r<=5n;r++){
 const num=c[Number(r)]*fact(r)*240000n;
 const den=r**r*10n**(5n-r)*11n;
 if(num>D*den)throw Error("relative density");
 bounds.push(up(num,den));
}
if(bounds.join(",")!=="546,1697,2046,838")throw Error("density receipts");
if(480n>=1000n-515n)throw Error("cutoff strict");
const vT=3n*12n*14n*28n**2n+2n*12n*14n**2n*52n; // /100^3
if(vT!==639744n)throw Error("triple cost");
const tnum=24n*vT,tden=1000000n*D**2n;
if(tnum*10n**10n!==34816n*tden)throw Error("t lower");
if(tnum*10n**18n<=1493068059546n*tden)throw Error("degree12 threshold");
console.log("slice volume 11/240000");
console.log("cycle counts",c.slice(1).join(","));
console.log("relative density ceilings",bounds.join(","));
console.log("triple mass lower .639744; mixed-model prime/triple lower .0000034816");
