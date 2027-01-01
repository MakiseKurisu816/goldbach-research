// GPT and ZL. Exact arithmetic for the same-comparator reserve.
// WZS 2612.04863v1 (8.1) directed inputs, and the prior independent .103
// row of the WZS 29-layer verifier. This checks our combination only.
const S=10n**24n;
const L=520025515n; // /10^8, lower
const K=678273257n; // /10^8, upper
const J=473563690n; // /10^9, upper
const Qn=L*10n**9n-K*J,Qd=2n*10n**17n;
const C=723001819783448626669071n; // /S, lower
const lam=8531n,d=1469n,D=45000n;
const old=158713470718693150787304n;
// (angle numerator, denominator, quadratic credit numerator,
//  denominator, linear credit numerator, denominator).
const bins=[
 [9n,100n,2n,7n,0n,1n],
 [103n,1000n,2n,7n,1n,2n],
 [31n,200n,3n,7n,1n,2n],
 [25n,128n,4n,7n,1n,2n],
 [29n,125n,5n,7n,1n,2n],
 [29n,100n,1n,1n,1n,2n],
 [1n,3n,1n,1n,1n,1n]
];
for(const [u,v,a,b,c,e] of bins){
 const diff=u*(v-u)*D*b*e-v*v*(lam*a*e+d*c*b);
 if(diff<0n)throw Error("pointwise cap");
 console.log("bin "+u+"/"+v+" slack numerator "+diff+" denominator "+v*v*D*b*e);
}
if(2n*(lam+d)>D)throw Error("prime cap");
if(!(Qn>0n && C>0n))throw Error("nonpositive lower");
const raw=lam*Qn*S+d*C*Qd,den=D*Qd;
const floor=raw/den;
console.log("Q "+Qn+"/"+Qd);
console.log("pure floor "+(2059n*Qn*S/(10000n*Qd)));
console.log("combined rational "+raw+"/"+(den*S));
console.log("combined floor "+floor+" scale "+S);
console.log("gain floor "+(floor-old)+" scale "+S);
if(floor!==212061193936226779253930n)throw Error("receipt mismatch");
if(floor<=21206n*S/100000n)throw Error("strict margin");
