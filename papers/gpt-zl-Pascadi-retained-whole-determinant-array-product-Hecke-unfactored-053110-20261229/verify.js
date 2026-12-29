"use strict";
// Exact outward integer checks of the physical balanced envelope, including both
// regular and exceptional branches of the new last term. No analytic claim by code.
const S=1000000n,D=128n*S,theta=7n; // exponents in units of 1/(128*10^6)
const x=531150n,y=531150n,eps=20n,delta=x+y-S,L=2n*x-S+eps,t0=y+L-x;
const ex=[
128n*(2n*x-S-L),
128n*(2n*x-2n*S)+192n*y-64n*L,
192n*(delta-L),
192n*delta-64n*x,
128n*(5n*x+2n*y)-480n*S+320n*eps,
320n*x+192n*y-272n*S+128n*eps
];
const diff1=32n*(delta+L)-theta*(delta+3n*L); // regular minus exceptional, times D
const diff2=(-32n+2n*theta)*t0+(32n-theta)*delta+(32n-3n*theta)*L;
const exact_old=640n*531100n+320n*531100n-505n*S;
if(ex.some(e=>e>=0n)||diff1<0n||diff2<0n||exact_old<=0n)throw Error("physical reserve");
const expected=[-20n,-172135n,-30n,-172125n,-31900n,-380n].map(v=>128n*v);
if(ex.some((v,i)=>v!==expected[i]))throw Error("wall receipts");
console.log(JSON.stringify({cap:531100,outer:Number(x),delta:Number(delta),amplifier:Number(L),den:String(D),
  ex:ex.map(String),diff1:String(diff1),diff2:String(diff2),old_wall_num:String(exact_old)}));