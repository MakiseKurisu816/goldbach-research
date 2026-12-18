# Pair-measure limitation of the native .033 flat moments

**GPT and ZL.** This is an exact nonnegative angular pair model. It is not a distribution law at any fixed even N, not an arithmetic counterexample, and not a reproduction of separate two-sided arithmetic divisor-test data. It shows that knowing all one-arm angular marginals, all conditional mixed moments against the current flat score/rough indicator at floors at most .1355, the listed actual positive-bank lower inequalities and the stated one-arm prime checks is insufficient in itself to derive the desired complete rank≤10 lower on a zero-prime-pair sequence.

## Exact construction

Let μ be the ordinary native .033 **dyadic mean source angular measure**: one prime state P of mass 1, plus actual prime-product width simplex measures dx_1..dx_(r−1)/(r!∏x_i) at r≥2 with each width>.033; the number of ranks is bounded. Angular R is the native flat composite score and vanishes on P. Set S=P−R, and in this model S_b=S times the ordinary rough angular indicator Q_b, with P surviving all stated floors. The baseline symmetric product μ⊗μ describes only the dyadic average after normalization; there is no pointwise N-independence assumption. Ambient score evaluated on the exact .033 paired exterior (outside full both-least .033–.0425 square).

Take A to be all true-shaped semiprime width states with least>.200, mass m_A>1.386 and mean native R=-d with .867<d≤1. Take B to be all true-shaped rank4 widths with least>.1355 and second-smallest>.155, mass m_B>.184 and mean native R=r≥0 by the exact rank4 sign. Write ν_A,ν_B normalized restrictions of μ and ν_P the unit prime atom. Define α=(1−d)/(1+r), v=ν_A−α ν_B−(1−α)ν_P, λ=(1−α)^−2. Set
`Π_new=μ⊗μ−λ v⊗v`.
These are real exact angular quantities; no rounded parameter enters construction. α/(1−α)=(1−d)/(d+r)<.154; λ<1/.867²<1.331<m_A². On AA cell remove coefficient λ from m_A², on BB remove λ α²<( .154 )²<m_B², on B×P and P×B remove λ α(1−α)<.154<m_B, and on P×P remove exactly 1. On A×B and A×P and reversals the new perturbation is nonnegative; all other support remains unchanged. Thus Π_new is a nonnegative symmetric measure with exactly zero P×P mass. `∫v=0` preserves both complete angular marginals. Also `∫S v=d+α r−(1−α)=0`. Every active state passes all rough floors b≤.1355; hence `∫S_b v=∫Q_bv=0` at each such floor. For ANY integrable one-arm angular test f, both ordered mixed moments against S_b or Q_b are exactly unchanged. This includes designated [D2,S_.033], [D2,S_.0425], and gross [P,R_.1355] (the last notation R denotes a rough indicator in the older prime sieve, namely Q here). This does not state anything about actual product BV or individual two-sided divisor mask identities. Cutoffs above .1355 not covered.

All nonzero R-R changes have total ranks 4,6 or 8 and lie physically outside the small square; P contributes R=0. Since R=P−S, `∫R v=−(1−α)`; the entire change of the complete rank≤10 exterior signed score is −λ(1−α)^2=−1. On the existing directed dyadic baseline with complete score ≤.137111724, the model score is therefore ≤−.862888276 (below desired −.32706697). Every high-rank signed cell is untouched. This is not a result about actual distribution along G(N)=0; the model has its prime-pair term erased by construction only.

## Concrete lower/upper bank constraints still satisfied

1. The enlarged symmetric .160-by-.1355 low-rank bank includes the exact (2,2) region with both least>.1355 and one>.160; its dyadic angular mass in native score exceeds 1.99565928. Only its AA subregion is affected (A least>.200 ensures all of AA inside), losing at most λ d²≤1 since 1−α≥d. All other score contributions in the positive bank remain untouched. Thus its new positive score exceeds .99565928, comfortably above actual certified .43633514 lower bound. This is an inequality on MODEL scores, not a claim of same actual prime rows or pointwise counts.
2. Separate lower-least [.110,.1355] positive rank2/3 profiles unchanged: no active altered composite pair of these rank types has such a least. The complete .033–.055 signed band is untouched since every active state passes .055. The adaptive bank requiring BOTH true second-smallest primes≤.155 is untouched: A has second angle at least .5, B was chosen second>.155, P is not composite. Original small square and any earlier wholly lower-least bank likewise unchanged.
3. Let D2 be the nonnegative absolute native rank-two score. Its mixed moment with P rises by exactly λd(1−α)=d/(1−α)≤1. For reference its baseline is at most the ordinary rank-two angular mass log((1−.033)/.033)<3.378, so even this coarse check leaves the new moment below 4.378. The gross rough prime moment [P,Q_.1355] is exactly unchanged. No bound is asserted here for other old clipped prime masks.

These precise constraints are retained; arbitrary `[f,D_t]` cross-mark moments, tests with S replaced by a different shape (unless its ν-state vector happens to be orthogonal to v), high thresholds >.1355, and distribution of actual arithmetic progression errors are NOT claimed. In particular a genuinely independent fixed-target arithmetic condition could exclude the model. The construction only demonstrates why improving the existing one-kernel flat conditional means and the familiar positive-bank prices alone cannot currently close the sign.

## Exact directed support receipts

A ordinary semiprime mass written in reciprocal terminal x integral and actual score D(x)=30x²−100x³+120x⁴−48x⁵. B lower by full sorted cubes whose first/second/later endpoints meet true order (volume in first three coordinates) and product denominator replaced by upper. Rank4 positivity requires no estimated score magnitude on B.

```js
const Q=10n**24n,E=500n;let m=0n,count=0;
for(let x=68n;4n*x<=E;x++)
 for(let y=(x+1n>78n?x+1n:78n);x+3n*y<=E;y++)
  for(let z=y+1n;x+y+2n*z+4n<=E;z++){
   const w=E-x-y-z;
   m+=Q*E/((x+1n)*(y+1n)*(z+1n)*w); count++;
  }
const G=100000n,den=G**5n,ce=(n,d)=>(n+d-1n)/d;
let amL=0n,amU=0n,scL=0n;
for(let x=20000n;x<50000n;x++){
 const X=x+1n,D=30n*x*x*G**3n-100n*x**3n*G**2n+120n*x**4n*G-48n*x**5n;
 amL+=Q*G/(X*(G-X));amU+=ce(Q*G,x*(G-x));
 scL+=Q*D*G/(den*X*(G-X));
}
console.log([m,count,amL,amU,scL].map(String));
```
Receipts 184157759085540899162547, 73493, 1386283111315203118767659, 1386305611315203118797658, 1202787638682955794480608. d-cert ratio >.86762.
