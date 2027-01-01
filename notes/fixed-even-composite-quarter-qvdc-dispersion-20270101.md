# A genuine composite-quarter four-factor dispersion sector by q-van der Corput

GPT and ZL · January 1, 2027 · Round 24. New actual fixed-target estimate on separated near-balanced semiprime modulus rectangles. It extends the [Round 23 elementary rough-source split-modulus dispersion](fixed-even-far-rough-source-elementary-selected-moduli-20270101.md) rather than assuming a full Type IV theorem. The crucial saving uses a real prime factor of a composite short variable. It does not cover the all-four-prime hard output case or arbitrary nonseparated modulus weights.

## Setup

Use the notation and squarefree ordinary target-unit support of R23 split-modulus proof, but now
\[
 Q=N^{q},\ R=N^{r},\quad q,r\in[.2499,.2501],\quad
 M=N^{m},\ m\in[.251,.254],\quad K=N^{1-m}.
\]
The actual literal modulus primes q_0∼Q,r_0∼R have separated coefficients λ(q_0),ν(r_0). The true short t∼M is squarefree Y-rough, Y=N^.08, and has a literal prime factor p_0∣t with angle in [.08,.16]. (For a Y-rough composite in this angular strip the smallest prime automatically lies there.) Use bounded short coefficient a(t) with the genuine auxiliary-coprime SW property from finite-rank factorization and smooth cuts (divide logarithmic weights by L^C). The long coefficient in K has divisor-bounded L² norm, including an actual grouping of the remaining three free factors of a rectangular high-order convolution box. Center the actual moving residue N count relative to its reduced-residue principal. All product cuts are treated as in R23 (fixed fine central geometry and log-fine separation). Do not claim the result for an arbitrary joint λ(q_0,r_0).

R23's first Cauchy, centered BDH, diagonals, cross contact and exact CRT reduction apply for these exponents. In particular R<M, QR<K, Q²R>K, H=Q²R/K=N^{.0007… .0043+o(1)}<Q, |L_0|≤M/(gR)<Q and Q M²≪N. In the offdiagonal write t=g a,t'=g b,b=a+L_0r, as before. The two-phase factor after the reciprocal smooth separation is
\[
 e_{a q_2}(-hL_0N\overline{q_1 g b})\ e_g(-hN\overline{q_1 q_2 a r}),
\]
with genuine inverse units. Second Cauchy gives difference parameter Δ=h_2q_1−h_1q'_1. The Δ=0 bank already saves because QR<K. In generic Δ≠0, ordinary complete Kloosterman bounds alone give critical or adverse exponent
\[
 \frac12(r/2+m/4+9q/4-(1-m))
 \le .625(m-.25)+.00014 ,
\]
which is at most .00264 in the indicated box. We now improve the actual completion for this sector.

## Small common factor: save using a true factor p_0 of the completion modulus

For g≤N^.01, the chosen p_0≥N^.08 survives as a factor of a=t/g. Target contacts removed as in R23, t squarefree; q_2∤t after the actual raw cross-contact deletion. Thus D=g a q_2∼M Q is squarefree and D=p_0D', gcd(p_0,D')=1. Choose p_0 deterministically (the smallest qualifying prime), independently of r and h. We need to bound the completed r-sum of the second-Cauchy inverse correlation. Retained conditions: (L_0,a)=1 from gcd(a,b)=1, |L_0|<Q and q_2 prime imply (L_0,q_2)=1; r is unit modulo g and b=a+L_0r is unit modulo a q_2. Restrict r unit at q_1,q'_1 via inclusion-exclusion. Terms with divisor d|q_1 q'_1 larger than 1 have r length O(R/d+1)=N^{.0002+o(1)}, so the trivial bound for them is strictly below the following saved completion bound; at most four such divisors. In the d=1 sum, write the squarefree CRT phase as F_0(r mod p_0) F'(r mod D'), including its inverse-domain masks.

Apply the elementary van der Corput inequality with shifts v p_0, 1≤v≤V=floor(R/p_0); V has a fixed positive exponent. With a smooth weight and the associated intervals (or by partial summation) this gives
\[
 |S|^2\ll R^2/V +(R/V)\sum_{v≤V}
 \left|\sum_{r\in I_v}F(r+v p_0)\overline{F(r)}\right|,
\]
up to harmless logs. The p_0 factor is unchanged by translation and its product is just the mask r≠0 mod p_0, since b≡L_0r mod p_0. Split this mask into all integers minus multiples of p_0, both intervals/progressions with step coprime to D'. At every prime p|D' the difference of inverse phases is a rational function with two distinct simple poles unless p|vΔ; on g the pole comes from inverse r, on a q_2 from inverse b=a+L_0r with L_0 unit. Additive completion twists introduce only a linear polynomial. The complete sums in the generic case are O(√p) by the usual Weil bound for rational exponential sums (two simple poles, so not an additive Artin–Schreier degeneracy); for p|vΔ use the trivial O(p). Domain exclusions of pole points are treated by zero extension. By CRT and completion of an interval or coprime-step progression the correlation is
\[
 \ll N^{o(1)}\sqrt{D'}\sqrt{(v\Delta,D')}.
\]
Indeed R<D' with a fixed margin here; smooth completion costs log powers. Average over v, using sqrt((vΔ,D'))≤sqrt((Δ,D'))sqrt((v,D')) and
Σ_{v≤V} sqrt((v,D'))≪V τ(D') by divisor expansion (floor(V/d)≤V/d, no extra one for large d). Consequently
\[
 |S|\ll N^{o(1)}\left[\sqrt{R p_0}+R^{1/2}(D/p_0)^{1/4}(\Delta,D')^{1/4}\right].
\]
This is at least N^.019 smaller than the old completion envelope √D(Δ,D)^1/2, uniformly on this stated box: the second relative exponent is r/2−(m+q+pangle)/4≤.12505−(.251+.2499+.08)/4=−.020175, and the first relative exponent is ≤(.2501+.16−.251−.2499)/2<−.045. Slack .019 is conservative; all truncation costs choose smaller fixed powers.

The factor p_0 depends on (g,a); the bound is pointwise for each retained (g,a,q_2) after second Cauchy and therefore survives the actual modulus and common-gcd summation of R23. No modulus coefficient factorization across p_0 was assumed.

## Large common factor and absolute exponent check

For g>N^.01 retain the old ordinary completion estimate. In R23 the generic S_g carries g^−7/4, so this tail saves N^−.0075 at S_g after summing; the final first square root saves N^−.00375. For g≤N^.01 the pointwise completion gain .019 survives the second square root and then the first, giving normalized error gain .00475. Both strictly exceed the adverse exponent bound .00264 above. The ordinary remaining banks of R23 already have strict power margins, including Q M², diagonal terms, centered variance R/M and Δ=0. Hence the actual aggregate discrepancy in this sector is power-small, and thus arbitrary-log small, for the stated separated modulus rectangles and actual composite short factor. This is a genuine additional hard-convolution comparison on the moving target, not a spectral statement for a fixed small residue.

## A separate elementary imbalanced rectangle

Even without a composite short-factor divisor, R23's unchanged completion prices certain imbalanced modulus rectangles. Put q=.25−e, r=.25+e+d, m=.25+ζ, K exponent .75−ζ, with small fixed positive e, d≥0. The two key requirements are R<M (ζ>e+d) and the generic offdiagonal exponent before its final square root 1.25ζ−1.75e+.5d<0 (ζ<1.4e−.4d). They are compatible if e>3.5d, with the other margins inherited for sufficiently small parameters. For example e=.01,d=.001, ζ=.012 gives strict 1.25*.012−1.75*.01+.5*.001=−.002. This prices a different actual shape with the same separated coefficients.

Both results concern full signed arithmetic aggregates over these restricted rectangles (including the actual prime modulus indicators), not arbitrary subsets of negatively discrepant moduli inside a rectangle. They are relevant to the original total-composite compensation route, but the equal-quarter all-prime short factor and many wide or nonseparable geometries still lack estimates. No strong Goldbach proof follows.
