"use strict";
const Q=256,H=Q/2,D=2*Q**5;
const F=Array.from({length:Q+1},(_,s)=>s>H?0:5*Q**2*(Q-2*s)**3-3*(Q-2*s)**5);
let max=0,at="",n=0;
for(let a=0;4*a<=Q;a++)for(let b=a;3*b+a<=Q;b++)for(let c=b;2*c+a+b<=Q;c++){
 const d=Q-a-b-c;if(d>H)continue;n++;
 const v=F[a]+F[b]+F[c]+F[d]-F[0]-F[a+b]-F[a+c]-F[a+d]-F[b+c]-F[b+d]-F[c+d];
 if(v>max){max=v;at=[a,b,c,d].join(",");}
}
if(n!==61743||max!==814328000640||D!==2199023255552||at!=="42,43,43,128")throw Error("grid");
const K=BigInt(Q)**2n,DD=BigInt(D),MM=BigInt(max);
if(1000000n*(MM*K+120n*DD)>=372145n*DD*K)throw Error("nongiant");
const d=100000n,l=45846n,u=45847n;
const test=x=>45n*d*d-144n*d*x+100n*x*x;
if(test(l)<=0n||test(u)>=0n)throw Error("giant root");
const ng=40n*u**3n*(15n*d*d-36n*l*d+20n*l*l),dg=27n*d**5n;
if(1000000n*ng>=385351n*dg)throw Error("giant");
console.log("vertices",n,"grid maximum",max,"denominator",D,"indices",at,"all directed caps pass");
