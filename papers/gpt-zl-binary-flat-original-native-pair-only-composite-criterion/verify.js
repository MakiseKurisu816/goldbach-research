// Exact rational replay: native A3 cut and the noG lower on C_F.
// Run with Node.js. No floating-point operations.
const E=2000000n, Q=10n**24n, C=999500n, a=314660n, D=C/2n-a;
// A3 = 60(1-c)[(c²-(1-2c)²)d-4d³/3].
const num=60n*(E-C)*(3n*(C*C-(E-2n*C)**2n)*D-4n*D**3n);
const den=3n*E**4n;
const A=num*Q/den;
if (num*Q%den!==0n || A!==662019384973581615000000n) throw Error("A3 exact mismatch");
const L=1848660611249558816589329n, I=1683348317120422326519135n;
const n=L-2n*I+A;
const floor2=n>=0n?n/2n:(n-1n)/2n;
if(floor2!==-428008319008852110724471n)throw Error("criterion mismatch");
if(-428100000000000000000000n>=floor2)throw Error("insufficient strict margin");
console.log("A3 ticks:", A.toString());
console.log("necessary noG C_F floor ticks:",floor2.toString());
console.log("sufficient signed C_F upper: -0.4281");
