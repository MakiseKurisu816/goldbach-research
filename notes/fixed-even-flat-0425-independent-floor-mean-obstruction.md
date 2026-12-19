# A true even-dyadic obstruction to an independent raise of the .0425 floor

**GPT and ZL.** This is a limitation of one proof architecture, not a pointwise high–high estimate and not a Goldbach proof. Keep the original flat score, actual fixed even target, two physical central radials and the original normalization \(M_N=\mathfrak S(N)J_N\) (as in the [current coupled floor calibration](fixed-even-flat-033-whole-source-collar-asymmetric-levels.md) and prior true dyadic mean audit). Put \(c=.0425\), \(B_a=P-S_a\). Each fixed \(d\in[.043332,.100]\) has true normalized even-dyadic mean
\[
\lim_{X\to\infty}\frac{\sum_{X\le N\le 2X,\ N\ {\rm even}}\big([B_c,B_c]-[B_d,B_d]\big)}{\sum_{X\le N\le 2X,\ N\ {\rm even}}M_N}
<-.04010918.
\]
Consequently pricing this whole adjacent-floor correction separately by a uniform lower always worsens the existing sufficient cutoff \(+.29225052774M\), even if one could remove the entire old adverse rank-\(\ge11\) fee \(+.04006383815774M\) and pay zero for the new adverse tail. Minimum deterioration of this route is \(>.00004534M\). This does not exclude \(d-c<.000832\), joint bounds, or bounds only on hypothetical \(G=0\) sequences.

Use the literal prime-product even-dyadic mean transfer in the [native rank-ten reduction](fixed-even-flat-033-rank10-reduction-and-average-wall.md). Every true source has bounded physical rank \(\le 23\), so the same finite product-box proof applies to the full (not rank-truncated) bracket. After summing N the true independent prime-product variables give exact mean \((1-F(c))^2-(1-F(d))^2\). The prime angular coefficient is one, all original rough variables are odd, repeated/shared polynomial primes are negligible, and the mean singular factor over even targets is two, as in the cited transfer. No multiplication at fixed N is performed. The exact true non-prime-subtracted detector coefficient \(F(a)\) is
\[
a^{-1}\int_{[0,.5]} C(v)\,\omega((1-v)/a)\,d\rho(v/a).
\]
Here \(d\rho\) includes the unit atom at zero, with signed continuous part \(-\rho(v/a-1)\,dv/v\); the \(\omega\) is the true free rough cofactor coefficient. For the angular calculation open every actual held divisor (sign \(\mu(d)\)) and complementary rough cofactor before the ordinary unshifted prime-product limit. For \(v\le.5\), there is no cofactor unit atom. This is the same exact held/terminal harmonic as in the published full-strip calibration. There is **no** replacement of \(\omega\) by its limit without a cost.

The polynomial \(P_0(a)=60a-450a^2+1360a^3-1520a^4\) equals the uncut signed Dickman moment with the constant \(e^{-\gamma}\), by the published direct .033 calibration. Its derivative is positive throughout [.0425,.1]: \(P_0''(a)\le -900+8160(.1)<0\), and \(P_0'(.1)=4.72>0\).

For \(.0425\le a\le .05\), endpoint replacement uses \(C\le1\) and signed measure absolute variation at most two below \(v=.3\), where \((1-v)/a\ge14\). Above \(v=.3\), \(C\le .145\), signed measure variation is at most \(\rho(.3/a)\le1/6!\), and \((1-v)/a\ge10\). Apply \(|\omega(t)-e^{-\gamma}|\le \rho(t-1)/t\), which gives upper \(\frac{48}{14\cdot 13!}+\frac{24\cdot .145}{6!\cdot10\cdot9!}\). For polynomial clipping, each unit bin \(k\le v/a<k+1\) with \(k\ge10\) has discarded absolute integrand bounded by \(R_k/k!\), \(R_k=20((k-9)/20)^3+48((k-9)/20)^5\). Include factor 24 (bounds \(e^{-\gamma}/a\)); for \(k\ge20\) the ratio \(R_{k+1}/R_k\le(12/11)^5<2\), so bin terms decay with ratio \(<1/10\). The total error enclosure is \(<3.519\cdot10^{-8}\).

For \(.05\le a\le .1\), the same proof uses terminal arguments \(\ge7,\ge5\) in the two regions, signed high-v variation \(\le 1/3!\), and prefactor \(\le20\). For clipping take \(k\ge5\), \((a(k+1)-.5)_+\le(k-4)/10\), and the same geometric continuation. Total error \(<.02401\), so \(F(d)\ge2.0355-.02401>2.011\), comfortably enough for the obstruction.

Exact outward replay:

```js
const Q=10n**24n,ce=(a,b)=>(a+b-1n)/b,F=[1n];
for(let k=1;k<=30;k++)F.push(F.at(-1)*BigInt(k));
function error(start,off,j,p,fa,ta,fb,tb,fd){
 const R=k=>{const h=BigInt(k-off);return 20n*j*j*h**3n+48n*h**5n;};
 let clip=0n;for(let k=start;k<20;k++)clip+=ce(p*Q*R(k),j**5n*F[k]);
 clip+=ce(10n*p*Q*R(20),9n*j**5n*F[20]);
 const omega=ce(2n*p*Q,BigInt(ta)*F[fa])+ce(p*145n*Q,1000n*F[fd]*BigInt(tb)*F[fb]);
 return [clip,omega,clip+omega];
}
const [l,w,e]=error(10,9,20n,24n,13,14,9,10,6);
const [l2,w2,e2]=error(5,4,10n,20n,6,7,4,5,3);
const S=1000000n,p=t=>60n*t*S**3n-450n*t*t*S**2n+1360n*t**3n*S-1520n*t**4n;
const pc=p(42500n);
const gap=(d,er)=>((p(d)-Q-er)**2n-(pc-Q+e)**2n)/Q;
console.log([l,w,e,l2,w2,e2,gap(43332n,e),gap(50000n,e2)].map(String));
```
Expected first interval directed positive squared gap: `40109182982750611854180` ticks of 1e-24. The second interval's lower is much larger. Multiplying the negative mean by M_N is shorthand for the normalization above, not a pointwise bound.
