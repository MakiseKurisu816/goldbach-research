"use strict";
const S=10n**30n;
function tick(s) {
 const [n,f=""]=s.split(".");
 if (f.length>30) throw Error("input resolution");
 return BigInt((n||"0")+f.padEnd(30,"0"));
}
const ceil=(a,b)=>a>=0n?(a+b-1n)/b:a/b;
const ell=869n, D=10000n, P=D+ell;
const t2=tick(".903332391844");
const A=tick("3.812532207543718384590154");
const K=tick("6.097565650548328575036830");
const JS=tick("2.153185637784584666474597");
const PS=tick("2.0714458724001619304433870");
const PV=tick(".005211268700096899564938");
const I=tick(".001301840794428403588543");
// Illustrative candidate J^2 lower used solely for a detached hypothetical ceiling;
// the diagonal upper and sufficient criterion do not depend on this value.
const J2=tick(".664647649719326936183618");
if (2n*t2*D+(ell-D)*S<=0n) throw Error("affine sign");
const d=1000n*P;
const n=1000n*(2n*D*A+2n*ell*PS+(D-ell)*PV-(K+JS)*P)+13524n*I*P;
const gD=(2n*D*t2+(ell-D)*S)/P;
const up=ceil(n,d);
const high=ceil(13524n*I,1000n);
const hNeeded=ceil(J2*d-n,d);
if (up!==-882110031812867548840534952773n ||
    gD!==822122351355230471984543196246n ||
    high!==17606094903849730131455532000n ||
    hNeeded!==1546757681532194485024152952774n) throw Error("receipt");
console.log(JSON.stringify({scale:String(S),Dupper:String(up),Gfloor:String(gD),
    negativeHighUpper:String(high),separatedHHRequiredCeiling:String(hNeeded)}));
