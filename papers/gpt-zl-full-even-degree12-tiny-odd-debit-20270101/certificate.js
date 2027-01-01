"use strict";
// GPT and ZL. Directed complete rank tail for k=12. No floating-point constants.
const k=12n;
const up=(a,b)=>(a+b-1n)/b;
let f=1n;
for(let i=1n;i<=k+3n;i++) f*=i;
const q=10n**21n;
const gap=363n*k-3185n; // in thousandths
if(gap!==1171n) throw Error("small-t exponent");
const num=k*106n*739n*(2n**(k+3n))*(3000n+gap);
const den=333n*100n*f*3n*gap;
const Tnum=9n*(3n**(k-1n)-1n), Tden=4n*3n**(k-1n);
const B=up(num*q,den);
const debit=up(4n*num*q,den);
const threshold=up(4n*num*Tden*q,den*Tnum);
if(num!==128475901722624n||den!==152975539824307200000n)throw Error("tail rational");
if(Tnum!==1594314n||Tden!==708588n)throw Error("triple multiplier");
if(B!==839846042512280n||debit!==3359384170049118n||threshold!==1493068059545839n)throw Error("certificate");
console.log("tail rational",String(num),String(den));
console.log("triple multiplier",String(Tnum),String(Tden));
console.log("upward tail, full debit, threshold (1e-21)",String(B),String(debit),String(threshold));
