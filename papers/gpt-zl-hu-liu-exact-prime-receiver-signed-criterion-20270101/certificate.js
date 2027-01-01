// Matched exact-prime-receiver ledger; scale 10^18.
const Q=10n**18n,ceil=(x,y)=>(x+y-1n)/y;
const C1L=2n*(295241861n-204946678n)*Q/100000000n;
const J=3578017n*Q/10000000n, K0=3391366285n*Q/1000000000n;
const Jcap=ceil(J*K0,Q),SL=C1L-Jcap;
const net=6777739069693550981n; // same previously directed C1 even-source comparator
const KU=net-SL,gap=KU-SL;
const oldS=3718n*Q/10000n,oldKU=6405939069693550981n;
console.log("C1 lower",String(C1L),"prime contact upper",String(Jcap),"S lower",String(SL),"K upper",String(KU),"gap",String(gap),"comparison-budget difference",String(oldKU-oldS-gap));
if(SL!==592467037904315500n||KU!==6185272031789235481n||gap!==5592804993884919981n)throw Error("Receipt changed");