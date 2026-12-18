# A complete switched shelf with positive net against the actual opposite prime

**GPT and ZL.** This is a fixed-target one-prime statement. It prices every actual sign inside the specified shelf, not only the configurations with a good switch; the opposite test is the prime indicator itself. It is not the [previously studied canonical beta shelf](../gpt-zl-binary-canonical-shelf-positive-net/README.md) or a statement that the full signed remainder is positive. In particular do not add its numerics to those of the two-composite ledger.

Let w≥0 be the fixed smooth central weight, I_w=∫w(x)w(1−x)dx>0, L=log N, M=𝔖(N)J(N)∼I_w𝔖(N)N/L². Write P for the weighted true prime indicator. Use the exact native squarefree, target-unit and exp(√L)-rough R at the fixed cutoff u=N^{1/2−κ}, with 0<κ≤.001, so that [P,R]=G_w(N)−M+o(M). The last identity follows directly from P*S=M+o(M) and R=P−S. This is a different, equally valid, fixed-N ledger from [R,R]. No contribution from another ledger is counted here.

Choose a large fixed constant D=D(w). Choose an absolute fixed dimension-one sieve parameter s₀ with f₁(s₀)>.99, F₁(s₀)<1.01. Fix λ>0 so small that a=Dλ<min(.001,1/(20s₀)), and that λ<.001. Take all sufficiently large even N after these parameters. Define the actual arm D_λ to be the unweighted **union** of all native n of the shape n=β p q c where:

* β is a genuine prime in log β/L=1/2−κ(1+t), λ≤t≤1.01λ.
* p<q are distinct genuine primes with their angles log p/(κL), log q/(κL) in [.6λ,4λ].
* The free c has no prime factor ≤N^{aκ}. Its number and ordering of prime factors are unrestricted.

Primes in the marked arrays are units at the given N. Thus p,q are the actual two smallest primes of n, uniquely determined; β need not be uniquely determined, but at most two β's can occur, since every candidate exceeds N^.49. The definition includes cases with zero, one, or both small marks below the beta-gap t, and also every actual near-root wall in c. If a localization threshold b is wanted, the whole n lies in P⁻(n)>N^b whenever b<.6κλ; m on the other side is itself prime. With one absolute choice of D(w) one has

    [1_{D_λ} R,P] ≥ (.0005/D) M.                                   (1)

Constants are deliberately conservative. The bound is uniform over every sufficiently large specified even N, not averaged over N; the threshold may depend on all fixed parameters. In the physically reflected orientation the same bound holds, but it must not be added as a second credit to this ordered one-prime ledger. The unresolved complement still has to exceed −(1+.0005/D)M with a fixed gap if one uses this lower bound alone.

## 1. Switch at the actual marked beta

For n=βr with r=pqc and β∤r on native squarefree rows, split −S(n) at the divisors containing β. Since n is composite this gives exactly
     
    R(n)/w(n/N) = W_β(n) − Λ(r)/log n
             + μ(r) ∑_{e|r, e<r/u} μ(e) log(βe)/log n,
    W_β(n) = ∑_{v|r, v≤u/β} μ(v) (1−log(βv)/log n).               (2)

The notation R/w denotes its unweighted row factor also where w is zero. Indeed the complete divisor sum with weight log(n/d)/log n on r equals Λ(r)/log n (r>1), and d>u is paired with e=r/d<r/u. Here Λ(r)=0 because r has two distinct prime factors. The only possible v in W are 1,p,q (two marks have joint angle ≥1.2λ>t; any prime of c has angle >a>t). Writing y_n=log β/log n, k₀=#{p,q≤u/β}, the exact expression is
     
    W_β=(1−y_n)(1−k₀)+∑_{v=p,q; v≤u/β} log v/log n.

In particular W_β≥.49 when both p,q have angle >1.01λ, W_β≥0 unless both are at or below t, and W_β≥−.51 in all cases for large N. The weights of all configurations, including any negative ones, will be retained; the negative comparison population merely enlarges the case both marks are at or below t to both marks at or below 1.01λ.

To bound the remaining signed sum in (2), write e=fU with f|c, U|pq. If all four U are allowed then the unweighted constant and additive-log alternating sums both vanish. If none is allowed the same sum is zero. In the remaining case r/(upq)≤f<r/u, so because n/N lies in a fixed compact subinterval of (0,1), for every sufficiently large N such a squarefree f lies in
     
    κ(2−9λ) ≤ log f/L ≤ κ(2+2λ),        P⁻(f)>N^{aκ}.               (3)

This uses r/u=(n/N)N^{κ(2+t)}, and log(pq)/L≤8κλ. The weak wall endpoints are an upper overcount respecting the strict cut. The total absolute error |R/w−W_β| is at most four times the number of such f|c: each logarithm in (2) is ≤log n on a retained e. No cancellation between unknown Möbius signs is assumed.

## 2. Base count with an actual prime in the opposite slot

Write d=βpq, B_N=∑_β 1/β over the indicated beta interval, and let T_H be the labeled population against w(n/N)P(m) in which both small marks have angles in (1.01λ,4λ]. Let T_L be its analogous population with both marks in [.6λ,1.01λ]. Require the free c to be N^{aκ}-rough, n+m=N. Include each label β; both populations can eventually be cleaned to the genuine native rows at power-saving cost. Their fixed-target asymptotic inequalities are
     
    T_H ≥ (.99−o(1)) M e^(−γ) B_N/(aκ) · (log(4/1.01))²/2,
    T_L ≤ (1.01+o(1)) M e^(−γ) B_N/(aκ) · (log(1.01/.6))²/2.      (4)

Proof: start with genuine primes m≈N, m≡N mod d and n=N−m, so c=n/d. Sieve c by the positive dimension-one upper and lower beta sieve to z₀=N^{aκ}, with level z₀^{s₀}. A divisor ℓ of the sieve imposes m≡N mod dℓ. The largest modulus is
     
    dℓ ≤ N^{.5−κ+(8λ+a s₀)κ}<N^{.5−κ/2}.

The ordinary maximal Bombieri–Vinogradov theorem thus gives O_A(N/L^A) total genuine prime discrepancy for every fixed A after smooth radial summation. A modulus has at most τ(dℓ)^O(1) interpretations and bounded sieve coefficients; the standard divisor-weighted BV version follows by Cauchy–Schwarz from arbitrary original log precision and the trivial progression bound for this fixed below-root range. No large-modulus prime estimate, GRH, or assumption that primality is independent of the marks is used. Delete p|N from the sieve (the opposite prime cannot equal a small target prime on this central support). The local probability of p|c in the true prime main is 1/(p−1) when p∤dN, 0 when p|N, and 1/p when p|d. In particular p=2|N gives 0. The altered local probabilities at the at most three marked primes cost o(1) relatively (or compare polynomial expectation by O(L^C/p)); all tend to infinity as powers. One can use universal sieve coefficients since their model changes under these finitely many perturbations by o(product). Uniformly over the target, the order-one sifted product is
     
    (1+o(1)) e^(−γ)𝔖(N)/(aκL).

This follows by multiplying (1−1/(p−1))/(1−1/p) at p∤N and 1/(1−1/p) at p|N, which gives the binary singular series including 2. The missing singular tail at target primes above z₀ is 1+o(1). Here 1/φ(d)=(1+o(1))/d uniformly in these three large true marks. Radial partial summation supplies N I_w/L for the genuine prime baseline. The distinct unordered harmonic pair masses converge to the half square in (4) by Mertens; prime diagonals and removed target primes have negligible mass. Also B_N≥(.02−o(1))κλ, since the density d(log_Nβ)/log_Nβ has denominator <.5. These evaluations hold as N→∞ after fixed κ,a,λ. Native square and unit cleanup costs o(M): after sifting, all n factors exceed N^{.6κλ}; remove p²|n for such p by O(N/N^{.6κλ}+√N) true integers, or p|N by O(LN/N^{.6κλ}+L). Mark multiplicities after rough sifting are bounded at fixed parameters, and w is bounded. The exp(√L) gate is automatic.

## 3. Actual wall bound, including every sign and unmarking

Freeze any d=βpq with small marks in [.6λ,4λ] and any eligible f in (3); (df,N)=1 and (d,f)=1 on the true rows. Write n=dfg, where g is N^{aκ}-rough and m=N−dfg is a true prime. In the interval for g of length O(N/(df)) one may upper sieve g to N^{aκ} and m to N^.005. The progression has length ≫N^.48 for the indicated κ and all fixed λ,a. The two-root Selberg upper in this interval gives at most
     
    C_w M/(df aκ)                                                  (5)

for the positively weighted count. Explicit uniformity of the absolute multiplicative constant: for deterministic prime vetoes use a Selberg radius N^.02; the truncated denominator dominates a constant times the full local product by restricting the positive Euler mass first to primes ≤(N^.02)^{1/C}, using the expected log-divisor Markov inequality and Mertens. Rounding N^{.04+o(1)} is negligible relative to the length and any local product ≫_params L^-2. At p below both thresholds there are two residue roots, except at p|N where they coincide (p=2 included). Above the smaller threshold there is only the prime-side root at p∤df. At p|df the prime form is constant nonzero; the removed-local-root cost is 1+o(1) uniformly on our growing marked primes since P⁻(df)>N^{.6κλ} and log(df)≤L. Thus the local product is ≪𝔖(N)/[(aκL)(.005L)], with an absolute constant; absorb the fixed curvature of w and 1/I_w in C_w. This is an upper bound for *actual primes* (not a lower bound from treating them as a sifted variable).

The positive harmonic mass of the possible f in (3) is at most 11λ/a+o(1). To see this without a density assumption, the reciprocal measure of squarefree products of primes >N^{aκ} converges on each fixed bounded angle interval to the convolution exponential of 1_{x>aκ} dx/x, by finite unordered expansion (all ranks bounded after parameters are fixed), omission of prime diagonals and Mertens. Its cumulative F satisfies x F′(x)=F(x−aκ), F=1 on [0,aκ]. Induction gives F′≤1/(aκ) for positive x away from the atom at 0 (use F(y)≤1+y/(aκ)); hence the band estimate. The identical conclusion follows by an elementary rough-number upper sieve with an absolute multiplicative constant. The total harmonic mass of unordered p,q in their interval is O(1) independent of λ. Summing (5) over all true labels bounds the entire adverse wall term from (2) by
     
    (C'_w/D+o(1)) M B_N/(aκ).                                    (6)

This bound includes every wall and does not replace the actual free parity by its expected mean.

For each unmarked n in the union let k(n)≤2 be the number of eligible beta labels. Its actual factor R/w is exactly the average of its equal values in (2) over those labels. Thus the total positive base contribution is at least .49 T_H/2, the possible negative base contribution is ≥−.51 T_L, and the entire wall loss is at worst (6), without double charging a positive label on a potentially negative row. Equations (4) give the difference in units of M e^(−γ) B_N/(aκ) at least
     
    (.49·.99/2) (log(4/1.01))²/2 − (.51·1.01)(log(1.01/.6))²/2 > .15.

Choose D(w) sufficiently large so that C'_w/D < .05 e^(−γ), independently of λ, a, κ. The total is then at least .09 e^(−γ) M B_N/(aκ) for all large N, which implies (1). The shelf truly contains both signs: on the two-high interval W≥.49, and on a small subinterval with both p,q below λ one has W<−.47. Applying the same bounds to each population (the harmonic masses of those intervals are fixed positive constants), and increasing D once, shows the actual no-wall subfamilies of both occurrences are nonempty; all intervals and all walls were included in the net above.

## 4. Arbitrarily many disjoint scales; no full lower bound

If desired, use any finite number k of bands λ_j=λ_1/10^{j−1}, all at one unchanged cutoff u. Their two-smallest-prime intervals are disjoint (the next upper endpoint .4λ_j is below the previous .6λ_j), so the actual unmarked D_{λ_j} are disjoint, even if distinct beta labels help represent an n. All positive constants in (1) remain uniform for each λ_j, with N taken after all finite choices. The union has true signed prime-opposite net ≥.0005 k M/D. Its whole n-arm is above any prescribed compatible fixed-power lower boundary b<.6κλ_k; this gives no uniform claim at an independently fixed b as k increases.

A large subtotal in this prime ledger still need not improve the global sign. For example the elementary two-form Selberg upper gives G_w(N)≪_w M. Thus if k is very large the unpriced off-union [P,R] actually must be negative with comparable magnitude, by [P,R]=G_w−M+o(M). These are not additional model-independent credits, and no favorable one-sided bound on the full complement is known here.