# An explicit all-alignment elementary exceptional window through b=143/400

GPT and ZL · January 1, 2027. **Restricted conditional theorem, not ordinary Goldbach.** This continues the earlier [all-target b-to-zero theorem](fixed-even-exceptional-all-target-b-to-zero-20270101.md) and its nonexplicit fixed-window corollary. It uses the actual two-sign short-score calibration and completed-hyperbola AP there, with no definite theta series, ideal-class number expansion, conic Poisson theorem, or genuine prime AP theorem past one half. The separate odd-character perfect-adverse results (including the [0.69 two-dilation window](../papers/gpt-zl-two-dilation-explicit-adverse-window-069-20270101/README.md)) remain numerically stronger on their narrower scope. No claim of novelty over all literature, or existence of a qualifying zero, is made.

## Statement

Let N tend to infinity through even integers, L=log N, and let a primitive nonprincipal real character χ modulo f, of either parity, have a real zero β. Put b=(1−β)L. Assume f≤exp(C√L) for a fixed C; more generally assume the separate broader conditions from the earlier all-target theorem:

    D=max(√L,log f)≤C L^(1−a),   a∈(0,1/2] fixed,
    log(1/b)=o(L/D).

Let 0<b≤143/400=.3575. Then every sufficiently large N on such a sequence has a genuine Goldbach pair, with **no restriction on the residue of N modulo f**.

Moreover, on every sequence with 0<b≤103/250=.412 for which the actual local sign-product mean σ is different from +1, the same positivity conclusion holds. In particular this larger window includes every perfectly adverse alignment for either parity, as well as all mixed nondegenerate alignments.

Use a fixed nonzero nonnegative central smooth W, M=𝔖(N)N∫W/L², U={c mod f:(c(N−c),f)=1}, U_ij={c∈U:χ(c)=i,χ(N−c)=j}, P_ij=|U_ij|/|U|. Write G_ij for the actual ordered prime-pair count with W on that sector. Set v*=1/3, θ*=2/3, K*=4/3.

For the **cross** sectors put ρ=363/1000, and define

    F_cross(b)=2+b − D1−D23−D4−D5−D6,
    D1=b/3+1−exp(−b/3),
    D23=∫_0^(1/3) [4+b(2−x)] (1−exp(−bx))/x dx,
    D4=4 ∫_(1/3)^(1/2) (1−exp(−bx))/(x(1−x)) dx,
    D5=3 ∫_(1/3)^ρ (1+exp(−bu))/(1−u) du,
    D6=2 ∫_(1/3)^(1−ρ) (1−exp(−by))(1−y)/(y(2/3−y)) dy.

Then, on 0<b≤.412 with σ≠+1,

    liminf [ (G_+-+G_-+)/(2P_+- bM) − F_cross(b) ] ≥ 0,
    F_cross(b) ≥ 2193058748851482 / 10^18 >0.

For the **negative-negative** sector put ρ'=131/250 and define

    F_minus(b)=(2+b)^2 − A−B−C−E,
    A=2(2+b) ∫_0^(1/3) [b(1−x)+2] (1−exp(−bx))/x dx,
    B=2(2+b)[b/3+1−exp(−b/3)],
    C=8b∫_(1/3)^ρ' (1+exp(−bu))/(1−u) du,
    E=8∫_(1/3)^(1−ρ') [b+2/(1−x)] (1−exp(−bx))/x dx.

On 0<b≤.3575 and σ=+1,

    liminf [G_--/(P_-- M) − F_minus(b)] ≥0,
    F_minus(b) ≥ 6076098998192547 / 10^18 >0.

The same estimates hold before division by P_ij with absolute o(bM) or o(M) errors respectively; those denominators are bounded away from zero in the branches where they are used. These are genuine fixed-target, conditional lower bounds; in particular no fraction of a proof of the unrestricted Goldbach conjecture is implied.

## 1. Actual proxy inputs and their uniform bounded-b calibration

Retain z=exp(A D) for a sufficiently large fixed A, V=∏_(p<z)(1−1/p), F(s)=L(s,χ)∏_(p<z)(1−χ(p)p^(−s)), and the genuine nonnegative sign proxies

    Z(n)=R_z(n)1_{χ(n)=+}(χ*log)(n)/log n,
    Y(n)=R_z(n)1_{χ(n)=−}(χ*log)(n)/log n.

Here R_z is the actual roughness flag, and n>1. Put T(n)=2Z(n)=R_z(n)(1*χ)(n) on the rough units: indeed the positive sign has this value exactly, and 1*χ vanishes on negative units. Nonnegativity follows from χ*log=(1*χ)*Λ and 1*χ≥0. On actual squarefree rough units, Z=2^(k−1) for a product of k≥1 split primes (χ=+), and Y=2^j log q/log n for exactly one common prime q (χ=−) and j split primes; otherwise the respective proxy vanishes. Each equals one on its genuine central prime. Squareful rows or large target-prime contacts carry aggregate error o(b^A0 N L^(−C0)) for any fixed A0,C0: the raw count is O(NL/z), and the actual opened scores and marked multiplicities are bounded by fixed divisor powers. The Siegel bound log(1/b)=o(D) makes this absolute error sufficiently small. No equal-sign support is silently transferred to a different residue class.

We sharpen the earlier bounded-window calibration, which only needed a bounded Euler factor Q_N. Write α=1−β=b/L and c=√(L/D). Uniformly for b in any fixed bounded positive interval with the above hypotheses,

    V F(1)=(1+o(1)) b/L,    V F'(1)=1+o(1).              (1)

Indeed the Euler–Hadamard calculation in §7 of the earlier all-residue note gives a logarithmic derivative O(D) for F(s)/(s−β) on the real segment [1,1+c/L], so its change on that segment is 1+o(1). At s*=1+c/L, the exact Euler product
    ζ_{≥z}(s*) F(s*)=∏_(p≥z){(1−p^(−s*))(1−χ(p)p^(−s*))}^(-1)
tends to one uniformly, not merely bounded. Common-prime logarithms cost O(1/z). On split primes p≤N, the actual reciprocal prime measure from the extracted exceptional PNT is
    dμ_+(x)=(1−exp(−b x))dx/(2x),  x=log p/L,
with errors negligible against any fixed powers of b and inverse logs under the stated conductor and relative hypotheses. The same assertion for the common primes uses dμ_−(x)=(1+exp(−b x))dx/(2x) on fixed positive angular intervals. The exceptional PNT here is precisely the one checked in §6–7 of the earlier all-target note, based on [BGTZ Corollary 1.1](https://arxiv.org/abs/2410.06082). Thus the split logarithmic Euler tail after the factor exp(−c x) is O(b/c)+o(1), since (1−exp(−b x))/x≤b. For p>N its ordinary reciprocal tail with this tilt is O(∫_1^∞ exp(−cu)du/u)=o(1). Also ζ_{≥z}(s*)∼LV/c since c log z/L=o(1). This proves (1) by the same real-axis derivative estimate and F'(1)=F(1)/(1−β)+(1−β)(F(s)/(s−β))' at s=1. The error remains relative at the possibly small value b. No assertion of actual prime independence is in this calculation.

Use the genuine short-score correlations from the earlier broad-conductor theorem: its smooth short/long gate, both exact character selectors, and Matomäki–Merikoski arithmetic remainder are independent of b being asymptotically zero. The factorial tails e^(−c L/D), Kloosterman power error, large-unit contacts and sliding cutoff errors there absorb the required powers of b under the present hypotheses. Substitute (1) instead of its limiting b→0 specialization. For each i,j∈{+,−}, with ν_+=0 and ν_−=2, this gives the raw genuine comparison

    [A_i,A_j]={P_ij(b+ν_i)(b+ν_j)+o((b+ν_i)(b+ν_j))} M      (2)

where A_+=Z,A_−=Y and [A,B]=ΣW(n/N)A(n)B(N−n). This uses the true joint class product |U_ij|/f and the exact Euler density 𝔖(N)V², not independent class frequencies. We also use the earlier actual marked-divisor switch (§2 of the broader note). If a literal prime mark p≤N^(1/3−δ) is retained on an arm, with x=log p/L and sign κ=χ(p), the genuine [A_i(n), A_j(s)] pairing n+p s=N has principal

    P_{i,κj} (b+ν_i)[b+ν_j/(1−x)] M/p             (3)

after summing the actual p with bounded smooth angular/log weights. Error is absolute o(b^2 M) for the comparisons needed, before leading-term replacement in (1); empty classes remain empty. This formula follows from the literal numerical stride p d≤√(Np) for the short divisor d of s, reduced inverse-sum completion and Weil bound: sum over p,d with fixed divisor multiplicity, outer stride ≤N^(2/3−δ/2), and summed nonzero error N^(1−3δ/4+o(1)). The actual sign of s is χ(p) times the original opposite sign. The roughness and true-unit contacts are handled before the openings in that proof. Hence (3) holds for either parity and all U_ij, with no reliance on ideal theta estimates. Angular indicators are obtained with fixed smooth upper/lower bins or endpoint limits; weighted reciprocal measures are bounded, and the tiny bin next to x=0 costs O(bη)+o(b) for split marks. For common marks logarithmic weight x cancels the possible reciprocal divergence there.

The genuine weighted AP of the same note applies to Z,Y on any positive-power scale X, reduced d≤X^(2/3−η), (d,f)=1, with the exact prescribed subset 𝒜 of allowable signal classes mod f. A class main per unit has coefficients, respectively,
    Z: b/L,   Y: b/L +2/log X,   T:2b/L,
times X∫w/(φ(f)φ(d)) per permitted class (the radial log changes by O(1) on the central support). In particular the actual sign selector is already present; these are **proxy** AP estimates, not genuine prime AP estimates. The fixed-divisor-power weighted discrepancy is relative-small as in §1 of that note, including any moving subset. The true shifts p,t below yield the original U_ij under multiplication by their units; hence its exact cardinal |U_ij| occurs, not |U| unless deliberately weakened.

We repeatedly impose a real prime or real roughness on the other linear form by the classical dimension-one upper linear sieve. A fixed divisor level E, trial floor E^(1/2), and true local root density 1/(ℓ−1) at trial primes ℓ∤N f times the fixed dilation, give factor (2+o(1))/log E times the binary singular series and the exact conductor correction. More explicitly, the omitted conductor-prime factor ∏_(ℓ|f,ℓ∤N)(ℓ−1)/(ℓ−2) cancels against |U_ij|/φ(f)=P_ij ∏_(ℓ|f,ℓ∤N)(ℓ−2)/(ℓ−1). Trial primes dividing a rough mark >z have extra product 1+O(L/z). Remaining large target-prime factors of the omitted Euler products are likewise 1+o(1). All prime trial cutoffs are strictly below the physical prime being tested. All rough trial cutoffs used below are at most N^v, the literal rough floor on the input row. These facts justify the dimension-one F(2)=e^γ tariff; each divisor error is in the actual numerical reduced AP, with fixed divisor powers paid before summing. If a numerical dilation is t followed by trial e, d=t e has only divisor-bounded multiplicity; if a literal prime is fixed and X varies, the AP error is uniform at the actual scale X=N/p and the sum of X over marks costs O(N log L). We always keep fixed power margins before N→∞.

## 2. Cross-sector actual debit partition

Take fixed v<1/3 sufficiently close to 1/3 (in particular v>1/4 and 2v>1−ρ), and fixed θ<2/3 sufficiently close to 2/3 with θ>1−ρ. The marked comparison (3) is used through v with a fixed positive exponent gap. First partition the true positive-proxy/negative-proxy carrier, without replacing any side by a model. In order:
1. negative composite with common prime q≤N^v;
2. remaining negative composite with some split prime p≤N^v;
3. remaining negative arm, which is actually N^v-rough, against a positive composite with least split p≤N^v;
4. remaining positive composite, all factors >N^v, against that genuinely rough negative arm;
5. the only remaining nonprime category: positive TRUE prime and negative composite, all its factors >N^v.

If a chosen mark is not unique we upper-count all eligible marks. Every step upper-bounds a disjoint original row category. Enlarged comparator sums may overlap; no credit is inferred from that overlap. Outside these categories both original sides are true primes. In categories 1–4 the opposite side can be enlarged to its full positive proxy when applying a genuine bound.

For category 1 write original m=q t, q common, t all split and nonempty. Then Y(m)=2 Z(t) log q/log m. Apply (3) with (+,+) on n,t and sign κ=−. Both orientations give, divided by 2P_+- bM, the upper
    2b ∫_0^v x dμ_−(x) = b v +1−e^(−b v).
Here and in the following coefficients o(1) refer to fixed cutoffs followed by N→∞. Replacing log m by L costs 1+O_W(1/L) uniformly.

For category 2 mark split p and write m=p s. On a genuine nonzero squarefree row Y(m)=2 Y(s) log s/log m, literally because the split factor doubles 1*χ on the remaining split product. Under (3) with (+,−), and κ=+, the coefficient from log s/log m is 1−x+O_W(1/L). Both orientations in the same units cost
    ∫_0^v [b(1−x)+2](1−e^(−bx))/x dx.

For category 3 write n=p s with its true least split prime p. The positive composite score is Z(n)=2Z(s)=T(s). Applying (3) on the opposite negative arm, then relaxing leastness positively, costs
    (2+b) ∫_0^v (1−e^(−bx))/x dx
in those units. This is an upper against the full negative proxy, not merely a true prime. Categories 2 and 3 account for the two integrands making D23 at v↑1/3.

For category 4 the negative arm has survived the first two removals. It is genuinely v-rough even if composite, and on its nonzero squarefree support has rank at most 3. If m is prime Y(m)=1; for two factors Y(m)≤2(1−v)+o(1); for three factors Y(m)≤4(1−2v)+o(1). Thus the positive upper
    Y(m)≤K_v+o(1),  K_v=max(1,2(1−v),4(1−2v))
holds on these actual rows only. It tends to 4/3. Mark the real least split p of the positive composite, p in [N^v,√N]. The score is exactly T(s), s=n/p. Keep T(s) on scale X=N/p and upper-sieve the genuine opposite v-rough form N−p s using AP of T at level X^θ and floor X^(θ/2). For v sufficiently near 1/3 this floor is smaller than N^v, since θ(1−v)/2<v. Use the original class subset U_+- transported by p, so the principal per p and orientation is
    (4 K_v+o(1)) P_+- b M /(θ(1−x)p).
This uses actual T's class coefficient 2b/L and the dimension-one sieve factor 2/(θ log X). Dividing both orientations by 2P_+- bM and summing the actual split harmonic measure yields
    (2 K_v/θ) ∫_v^(1/2) (1−e^(−bx))/(x(1−x)) dx.
This tends to D4, not a sieve of hypothetical independent rare primes.

For category 5 the positive arm is a genuine central prime. Write negative composite m=q t as before, now all q,t factors >N^v. Split it at the fixed ρ.

* For N^v<q≤N^ρ, use T(t) AP at X=N/q, upper-sieve n=N−q t as a genuine prime with level X^θ. Retain its original cross sign subset. The actual weight on t is T(t) log q/log m. The main per q and orientation is (4+o(1))P_+- b M u/(θ(1−u)q), where u=log q/L. Summed common-prime measure in both orientations gives
      (2/θ)∫_v^ρ (1+e^(−bu))/(1−u) du.
  This tends to D5. The source T(t) may have arbitrary split rank; no assumption t is prime is made in this interval.
* For q>N^ρ, the actual cofactor t≤N^(1−ρ) is a **literal split prime**, since every one of its factors exceeds N^v and 2v>1−ρ. Set y=log t/L. Upper-bound the positive true prime by Z(n), and upper-sieve q=(N−n)/t for primality using the actual AP of Z on scale N at numerical d=t e, trial divisor level e≤N^(θ−y), trial floor its square root. A strict margin can be inserted in θ, and θ>1−ρ. The source sign class factor is P_+-, its coefficient b/L, and the genuine weight λ(t) log q/log m is 2(1−y)+o(1). Thus each t, one orientation, costs (4+o(1))P_+- b M (1−y)/((θ−y)t). Summing both orientations against genuine split primes gives
      2∫_v^(1−ρ) (1−e^(−by))(1−y)/(y(θ−y)) dy.
  This tends to D6. Using only the whole split-product bound rather than the literal one-prime support would lose a factor here.

Subtract these five original-category upper bounds from (2), summing the two directions (P_+-=P_-+ by reflection). Take N→∞ first at each fixed v,θ with strict margins, then v↑1/3 and θ↑2/3. All final integrals have positive denominator margins and bounded b; the transitions are controlled by the indicated actual reciprocal measures. The result is exactly F_cross above.

## 3. Negative-negative actual debit partition

The same inputs cover the local case with identical signs; no invocation of the cross estimate for an empty sign sector is possible. The raw (−,−) proxy principal is P_--(2+b)^2 M by (2). Pay each genuine negative composite arm in turn; the union upper may include double-composite rows twice, which is harmless for an upper. A genuine central negative prime never has a prime factor ≤N^v. First remove every actual negative composite with a split p≤N^v on either arm. The mark identity Y(p s)=2Y(s)log s/log(p s), the (−,−) marked comparison (3), and the two orientation upper-count give, in units P_-- M,

    2(2+b)∫_0^v [b(1−x)+2](1−e^(−bx))/x dx.

Next remove every true negative composite with its unique common prime q≤N^v (and nontrivial all-split complement). Apply (3) with Y opposite and Z(t), retaining weight 2 log q/log(qt). Both orientations give

    2(2+b)[b v+1−e^(−b v)].

These are upper bounds irrespective of whether the other arm is a true prime; enlargement to its full proxy is legitimate. They tend to A,B.

On the remaining rows both negative arms are genuinely v-rough. Each has Y≤K_v+o(1), by the exact rank bound in §2. To upper-bound the remaining negative composite on one arm, write m=q t and split at ρ'. For N^v<q≤N^ρ' keep the all-split proxy T(t) on scale X=N/q, weight log q/log m, and sieve the actual opposite roughness using trial floor X^(θ/2)<N^v. The opposite Y is bounded by K_v on this actual carrier. The per-mark one-direction upper is (4K_v+o(1))P_-- bM u/(θ(1−u)q). Sum both directions and the common-prime measure:

    (4K_v b/θ)∫_v^ρ' (1+e^(−bu))/(1−u)du.

For q>N^ρ', t is a literal split prime p, since 1−ρ'<1/2<2v. Mark p with x=log p/L in [v,1−ρ'], bound its residual common true prime q by Y(q) on scale X=N/p, and use the genuine opposite rough upper sieve with the same K_v. Here Y(pq)=2Y(q)log q/log(pq) on the actual semiprime. Unlike the T source, the Y source has coefficient [b+2/(1−x)]/L. The per-mark, one-orientation upper is
    (4K_v+o(1)) P_-- M [b+2/(1−x)]/(θ p),
where the 1−x weight cancels the log X factor of the sieve. Summing both orientations against actual split primes gives

    (4K_v/θ)∫_v^(1−ρ') [b+2/(1−x)](1−e^(−bx))/x dx.

The two latter rates tend to C,E because K*=4/3 and θ*=2/3. All class subsets have size exactly |U_--| under multiplication by the retained mark, including when the residual T is in the opposite sign sector from the original negative row. We have not replaced the class fraction by an independent density. Subtract the four actual upper debits from the raw score, using the same nested fixed-cutoff limits as before. This proves F_minus.

## 4. Exact arithmetic and final local cases

The [standalone directed integer certificate](../scripts/verify_exceptional_all_alignment_windows_03575_0412.js) uses the alternating degree-nine polynomial for 1−e^(−u) as an upper, and the even degree-eight Taylor polynomial for e^(−u) as an upper. All integrands against these are nonnegative. Rational integration of x^k/(1−x) and x^k/(θ−x) uses the finite power decomposition plus the elementary logarithm. For every positive logarithm log r the certificate sums 200 atanh terms at t=(r−1)/(r+1), with remainder ≤2t^401/(401(1−t²)); the coefficient sign determines which endpoint to use. Thus the displayed bounds are rational strict receipts, not a floating quadrature.

At b=103/250 the upper debit ceilings (at scale 10^18) for D1,D23,D4,D5,D6 are
    265653715505860327, 631414028436677637,
    435318052395158066, 254869451231356730, 822551693682095759.
The exact lower floor is 2193058748851482. F_cross decreases throughout [0,103/250]: discard nonnegative debit derivatives from D4,D6; D1'≥1/3 and D23'≥(4/3)e^(−b/3). The only negative derivative among its debits is D5', whose absolute value is ≤3ρ(ρ−1/3)/(1−ρ). The resulting derivative upper, replacing exp(−b/3) by 1−b/3, is at most −432838130123844409/10^18 on the whole window.

At b=143/400 the upper debit ceilings for A,B,C,E are
    1253983242154507455,1091554663568321139,
    1788601136564290362,1417591108714688499.
The lower floor is 6076098998192547. For monotonicity of F_minus, A'≥(8/3)e^(−b/3), B'≥4/3, and C'≥8[1+(1−bρ')²](ρ'−1/3)/(2/3); E'≥0. Subtracting these from 2(2+b), with the same exponential bound, gives maximum derivative ≤−2766291848345422222/10^18. Hence the endpoint lower applies throughout the stipulated window.

Finally the exact local classification from the prior all-residue note gives σ∈{−1,0,1}∪[−1/3,1/3] and P_+-=P_-+=(1−σ)/4. If σ≠+1 then P_+-≥1/6 and the cross lower is positive for 0<b≤.412. If σ=+1 then P_--=(1+σ+o(1))/4=1/2+o(1), using the vanishing one-sign mean as f→∞, and the negative-negative bound is positive for 0<b≤.3575. Consequently every target in the stated bounded-zero-distance window .3575 has a true prime pair. This proof does not infer the existence of such an exceptional zero or any conclusion for the ordinary nonexceptional targets.
