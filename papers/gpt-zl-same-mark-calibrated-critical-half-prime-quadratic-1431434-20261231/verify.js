"use strict";
const T=10n**12n,D=5000n,E=3493n; // E2 upper = D/E.
const W=1454020662139n,C=1355676841212n;
const fl=(a,b)=>a/b,cu=(a,b)=>(a+b-1n)/b,assert=(ok)=>{if(!ok)throw Error("receipt")};
const fact=k=>k?BigInt(k)*fact(k-1):1n;
assert(7n*900n*fact(4)**2n===10n*fact(9));
const sq=cu(T*D,E),frac=fl(W*E-T*D,E),w=fl(W*W*E,T*D),c=fl(C*C*E,T*D);
console.log("quadratic upper, WZS fractional c, fractional count, WZS positive, classical positive at 1e12",...[sq,frac,4n*frac,w,c].map(String));
assert(sq===1431434297166n&&frac===22586364973n&&w===1476963413628n&&c===1283928784882n);