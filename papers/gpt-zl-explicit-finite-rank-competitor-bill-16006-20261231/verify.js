"use strict";
// All asymptotic error bills below are multiplied by ||W||_infty / integral(W).
const fl=(x,y)=>x/y;
const price=(s,pow)=>{s=BigInt(s);const b=4n*s+6n;
 if(s%10n)throw Error("requires integer exponential");
 // e > 2.718 follows by summing 1/k! through k=6.
 const n=s/10n;
 const left=10n**(56n+BigInt(pow))*s**6n*b**12n*1000n**n;
 const right=2718n**n;
 if(left>=right)throw Error("requested upper does not follow");
 console.log("degree",String(b),"bill < 10^(-"+pow+") * ||W||inf/integral(W)");
};
let fact=1n,num=1n;for(let k=1n;k<=6n;k++){num=k*num+1n;fact*=k;}
if(num*1000n<=2718n*fact)throw Error("Taylor certificate");
price(3000,4);price(4000,45);price(5000,87);