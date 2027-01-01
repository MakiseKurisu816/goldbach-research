// Exact certificate for a rank-three/rank-four reverse partition-Mobius
// perturbation that removes the prime atom from the limiting angular model.
"use strict";
const T=1000n,a=82n,b=474n,S=10n**18n;
let sum=0n,cells=0;
for(let i=a;i<b;i++) for(let j=a;j<b;j++){
 const lo3=T-i-j-2n, hi3=T-i-j;
 if(lo3<a||hi3>b)continue;
 cells++;
 sum+=S*T/(6n*(i+1n)*(j+1n)*hi3);
}
// M is the rank-three ordinary mass on the all-small triple domain.
if(cells!==87496||sum!==466409775279874615n)throw Error("cell certificate");
// All negative rank-three mass from uniform t=5/2 four atoms is
// bounded by T_3: ratio <= 12 t (1-2a/T)/27 = 30*836/27000.
if(30n*(T-2n*a)>=27n*T)throw Error("density domination");
// Gain = 6t * integral from b/T to 1-b/T of
// (x - 2a/T)(1 - 2a/T - x) dx.
// Integral = 2 delta * (alpha^2 - delta^2/3).
const delta=T/2n-b,alpha=T/2n-2n*a;
const gainNum=30n*delta*(3n*alpha*alpha-delta*delta);
const gainDen=3n*T**3n;
if(gainNum!==263649360n||gainDen!==3000000000n)throw Error("gain arithmetic");
const Dnum=2n*sum*gainDen+gainNum*S, Dden=S*gainDen;
if(Dnum<=Dden)throw Error("cannot remove prime atom");
console.log({cells,rank3MassLowerNumerator:String(sum),scale:String(S),gainNumerator:String(gainNum),gainDenominator:String(gainDen),primeRemovalLowerNumerator:String(Dnum),primeRemovalLowerDenominator:String(Dden)});
