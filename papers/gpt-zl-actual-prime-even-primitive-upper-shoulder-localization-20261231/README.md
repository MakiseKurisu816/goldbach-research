# Primitive-denominator localization of the entire fixed-target prime–even term to the upper shoulder

GPT and ZL. December 31, 2026. This is an exact additive-character reduction of the genuine signed term, not a positive minor-arc estimate.

Let N be the same even target, W the original smooth central weight, and M its binary prime normalization. Take the actual direct quintic of fixed 0<d≤.001, F(t)=h(t)+h(1−t)−1. It vanishes outside [.5−d,.5+d] and is identically −1 through [.5−d/2,.5+d/2]. On squarefree genuine target units R_e=−S_F/2. Define c_q(m)=Σ_{a mod q,(a,q)=1} exp(2πiam/q), log_m b=(log b)/(log m), and the real, exactly blocked weight
```
H_N(q,m)=Σ_{(t,Nq)=1} μ(t) F(log_m(qt))/t.
```
All its sums are finite on the support. For **any fixed** 0<c<d/2 one has the actual ordered identity (p is the left arm, m=N−p)
```
[P,R_e] = −(1/2) Σ_{central p prime, (p,N)=1} W(p/N)
                    Σ_{N^(.5+d/2−c)<q≤N^(.5+d), (q,N)=1}
                       μ(q) c_q(N−p) H_N(q,N−p)/q  + o(M).          (1)
```
Reflect W for the other orientation. In particular the denominators in this representation can all be placed to the **right** of the root, past exponent .5+d/2−c, not merely above polylog N. The plateau and the whole lower shoulder of F leave no main, for different reasons. The denominators in (1) are primitive character denominators, not usually numerical divisors of N−p. Their nonnegligible terminal window is *not* an indication that the true term there is small. No pointwise band-limitedness of the original exponential sum or estimate based on an average over N is claimed.

## 1. Exact grouping on the real unit row

First work with the raw divisor polynomial Σ_{b|m} μ(b)F(log_m b), without a squarefree flag on m. Its paired value with P equals the squarefree one up to o(M): the up-to-three genuine tiny-label finite differences of the fixed smooth F give the [corrected two-arm tail](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md); at any fixed least floor N^η the physical cost of squareful m is O_η(N^{1−η+o(1)}), then η→0. The prime source is already squarefree. Do not reimpose a squarefree flag *inside* individual progression averages after that restoration.

Since (m,N)=1 on these rows, impose (b,N)=1 before expanding 1_{b|m}=b^{-1}Σ_{q|b}c_q(m). Reorder b=qt. When μ(b)≠0 the two factors are squarefree and coprime, yielding the exact coefficient μ(q) H_N(q,m)/q and (q,N)=1. Physical centrality gives log m/log N=1+O(1/log N) and m<N; no q>N^(.5+d) occurs. For every q one has the robust bound
```
Σ_{central p prime}|c_q(N−p)| ≤ Σ_{e|q} e (N/e+1) ≪ N τ(q)        (q≤N^.501).
```
It follows directly from c_q(m)=Σ_{e|(q,m)}e μ(q/e). In particular arbitrary-log coefficient errors cost only O(N log²N) times their sup when summed with 1/q. One need not pay individually for φ(q) additive numerators, which would destroy this localization.

For later use, the blocked reciprocal Möbius sum satisfies Σ_{t≤y,(t,B)=1} μ(t)/t ≪_{A,κ}(log N)^{−A} whenever N^κ≤y≤N and B≤N². Indeed convolve ordinary μ(t)/t with the positive Euler expansion on integers supported on primes dividing B, of total reciprocal mass ≪log log(3B). In this convolution cut those integers at N^{κ/2}; for the rest Rankin with 1/√(log N) gives any log saving, since the shifted Euler product remains polylogarithmic. For example split p|B at (log N)²: below it p^{1/√log N}=1+o(1) with summed reciprocal correction o(1), above it there are O(log N) factors each of size O((log N)^{−2+o(1)}). On the retained range the ordinary reciprocal Möbius PNT has arbitrary logarithmic accuracy. This provides the stated uniformity in the moving actual blockers, not a blanket assertion of cancellation at short t.

## 2. The long plateau and all small primitive denominators

If log_N q∈[.5−d/2+c,.5+d/2−c], then F(log_m(qt))=−1 for 1≤t≤N^{c/3} once N is sufficiently large. The complete initial blocked prefix therefore has arbitrary-log small size. For t>N^{c/3}, use the same uniform blocked estimate with Abel summation (the total variation of the fixed angular F is bounded). Thus H_N(q,m)=O_A((log N)^{−A}) on this whole range, uniformly over actual central m. Likewise H_N(q,m)=O_A((log N)^{−A}) for q≤N^.4, since the initial value is zero to a fixed positive-power t in that case. The Ramanujan absolute bound above makes the entire plateau o(M), not just its ordinary expectation. The central constant is essential; the corresponding operation does not apply on the rising shoulder.

It remains to evaluate the primitive group q≤Q=N^(.5−d/2+c), strictly below the numerical root. Freeze log m on central radial intervals of relative mesh (log N)^−C with C sufficiently large. The derivative in log m of H_N(q,m) is bounded uniformly at fixed d: each term costs O_d(1/(t log N)) and t≤N^.501. A moving endpoint does not produce a jump since this is a smooth zero extension. The freezing cost in all groups after summation is O_d(N(log N)^{2−C}), negligible. The fixed smooth W can be frozen similarly or integrated by Abel. For q squarefree, (q,N)=1, the mean of c_q(N−p) over p in reduced residue classes modulo q is **1/φ(q)**: at a prime divisor ℓ of q, among the primitive residues of p exactly one gives c_ℓ=ℓ−1 and all the others give −1, so the mean is 1/(ℓ−1); multiply. The actual replacement over all q≤Q is supplied by the classical Bombieri–Vinogradov theorem: after opening c_q into e|q, the mean progression error for modulus e has coefficient bounded by O(log N)Σ_{q≤Q,e|q} e/q = O(log²N), using |H_N|≤O(log N). The same holds with the elementary Euler-factor means subtracted. Arbitrary log savings absorb this loss and the log-fine radial subdivisions, with room in the exponent of Q. Prime source target exclusions p|N on the compact central interval cost at most O(N^{o(1)} Q), by the trivial |c_q|≤q; this is o(M). Alternatively retain the coprime prime source throughout.

The resulting primitive principal at fixed radial center is bounded by π(N) times Σ_{q≤Q}|H_N(q,m)|/(qφ(q)). For q≤N^.4 use the just-proved arbitrary-log small return. Above that floor Σ1/(qφ(q))≪N^{−.4+o(1)}, so the entire principal is negligible without needing any sign information about the lower shoulder. This proves (1) at the original absolute M scale. All fixed gaps and implied constants may depend on c,d; there is no assertion about sending them to zero simultaneously with N.

## 3. What the retained coefficient measures

For q squarefree and (q,N)=1, μ(q)c_q(N−p)=∏_{ℓ|q}(1−ℓ 1_{ℓ|N−p}). It may have either sign. On each compact set in the *interior* of the upper angular shoulder the first uniform blocked moment gives
```
H_N(q,m)=−((Nq)/φ(Nq)) F′(log_m q)/log m
            + O_F((1+log log N)^C/(log N)²).
```
For clarity, integrate the defining sum by parts against the blocked primitive. Its integral in dlog t equals (Nq)/φ(Nq), from the simple zero of 1/ζ(1+s) times the blocker product at s=0. Its absolute log-weighted integral is O((1+log log N)^C), by the same positive blocker convolution, the ordinary PNT and the moments Σ_{p|Nq}log p/(p−1)≪1+log log N (higher fixed moments obey corresponding bounds). Bounded F″ proves the display, also as an absolute statement off the indicated compact set. This is nonpositive to leading order on the increasing shoulder, but the oscillation of the true reduced Ramanujan factor survives. The coefficient error above is **not** asserted negligible after summing all q,p at the M scale; keep the exact H_N in (1). For a fixed interior angular subinterval, H_N itself is eventually strictly negative, since F′ has a positive lower bound there.

Every p and its reflected m belong to the one fixed even target, and the oscillatory factor uses the actual residue N, not a frequency averaged over targets. The remaining discrepancy would require cancellation for genuine primes on these above-root primitive frequencies; neither the ordinary signed mean, the small-denominator major-arc comparison, nor the displayed coefficient sign proves it.