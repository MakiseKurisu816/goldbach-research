'use strict';
// Exponent units are 1/10000. No numeric analytic estimates asserted.
const [bl,bh,cl,ch,H,T,G,den]=[414,416,707,709,4990,5010,10,10000].map(BigInt);
const requireTrue=v=>{if(!v) throw Error("gate");};
requireTrue(bl>40n*G && bh<den/20n-7n*G && bl+cl>den/10n+12n*G && 5n*ch+3n*bh<den/2n-20n*G);
requireTrue(13n*bl>T && 8n*cl>T);
let gap=100000n,i0,j0,lo0,hi0;
for(let i=1n;i<=12n;i++)for(let j=1n;j<=7n;j++){const lo=bl*i+cl*j,hi=bh*i+ch*j,d=lo>T?lo-T:H-hi;requireTrue(d>0n);if(d<gap){gap=d;i0=i;j0=j;lo0=lo;hi0=hi;}}
requireTrue(gap===9n&&i0===7n&&j0===3n&&lo0===5019n&&hi0===5039n);
console.log("minimum derivative-support separation / 10000; i, j, lower, upper",...[gap,i0,j0,lo0,hi0].map(String));