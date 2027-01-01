# Original smoothed signed-tail parity obstruction from the exact reciprocal renewal law

GPT and ZL · January 1, 2027 · Round 31.

The [Round 30 marked and finite-rank reductions](fixed-even-fourier-source-tail-uniform-finite-rank-truncation-20270101.md) concern the original Goldbach source, not the positive composite near-half selected source. They reduce the normalized true prime-pair sum to (F_1=1+T_f+o(1)), with a genuine signed tail on an independently finite number of retained literal factor ranks and a subsequently small hard floor. A strict actual lower above minus one is still required.

Here we exhibit a **different, exact ordinary angular-model parity obstruction**. In the small-floor limit a positive model having no literal source prime preserves all bounded short selected-divisor tests and every fixed finite ordered coarsened angular law to superfactorially small errors, respects the same type of absolute signed-score small-factor and high-rank deletions, and has smoothed tail tending to **minus one**. This does not construct an actual integer counterexample or prove that the actual arithmetic tail behaves this way. It identifies why the positive comparison or marginal identities alone are insufficient. The obstruction is in the nested small-floor limit, not an assertion of exact equality of all observations at each positive fixed floor.

## 1. Positive and alternating reciprocal renewal densities

Fix a hard angular floor (d>0). Put (g_d(x)=1_{x\ge d}/x) for positive x, zero otherwise. Let

    G_d(x) = sum_{k>=1} g_d^{*k}(x)/k!,
    M_d(x) = sum_{k>=1} (-1)^k g_d^{*k}(x)/k! .

Here convolution is in the additive angular variable and all sums at each fixed x are finite. The ordinary unordered rank-k angular measure at total angle 1 is the pushforward of (d a_1\cdots d a_{k-1}/(k!\prod a_i)), with all a_i>=d and a_k=1-sum_{i<k} a_i. Its mass is (g_d^{*k}(1)/k!); rank one has mass 1. This is the same ordinary reciprocal profile principal as used in the previous model obstructions, but now on the original source and with the floor eventually small. No independent arithmetic hypothesis is made.

Multiply the convolution by x. By symmetry of the k variables, the resulting factor is k times (xg_d(x)=1_{x\ge d}) in one convolution slot. Consequently, for x>=d,

    x G_d(x) = 1 + integral_0^(x-d) G_d(v) dv,
    x M_d(x) = -1 - integral_0^(x-d) M_d(v) dv,

with both densities zero below d. The first recursion yields (0\le G_d(x)\le 1/d): use induction by intervals of width d, bounding the integral by (x-d)/d.

For the second put (P(x)=1+\int_0^x M_d(v)dv). Then P=1 on [0,d], and (xP'(x)=-P(x-d)) for x>d. The method of steps uniquely gives (P(x)=\rho(x/d)), where the standard Dickman function satisfies (\rho(u)=1) on [0,1], (\rho(u)=0) for u<0, and (u\rho'(u)=-\rho(u-1)) for u>1. In particular the exact signed reciprocal density is

    M_d(x) = -rho(x/d - 1)/x   (x>=d).                (1)

No appeal to a prime-distribution theorem is needed for this identity.

For completeness, (u\rho(u)=\int_{u-1}^u\rho(t)dt) for u>=1: differentiate both sides with the delay equation and compare at 1. A first zero would contradict this integral identity, so rho is positive and the delay equation implies monotonicity. Thus (\rho(u)\le\rho(u-1)/u) and in particular (\rho(u)\le1/\lfloor u\rfloor!\) for u>=1. Equation (1) is therefore superfactorially small at every fixed positive x bounded away from zero as d decreases.

## 2. The even-only positive model

Write Ω_d for the ordinary angular profile measure above, and Δ_d for its rank-parity signed measure, multiplying each rank-k profile by (-1)^k. Define

    Ω_even,d = Ω_d + Δ_d.

It is the nonnegative measure equal to twice Ω_d on even ranks and zero on odd ranks. In particular its prime atom is exactly zero, whereas Ω_d has prime atom 1. Its total mass differs from Ω_d by (M_d(1)), which tends to zero superfactorially.

**Selected-divisor angular tests.** For any fixed cap c<1, consider a proper actual literal submultiset, with summed angle t<=c, and a bounded function of its selected angles and rank. This includes arbitrary ordered or unordered selected angular weights, counted with their appropriate submultiset multiplicity; fixed finitely many coordinate marks cause only fixed, or polynomial-in-1/d, bounds. Splitting the labels of a full profile into the selected and complementary groups cancels the binomial against the factorial of full rank. Under the parity-signed difference Δ_d, summing over all complementary labels yields the exact signed complementary density (M_d(1-t)). The empty selected subset, if included, corresponds to the atom δ_0 on the selected side. By (1), the magnitude of the signed difference for every bounded selected-only test is at most

    ||test||_infty * (1+c/d) * rho((1-c)/d - 1)/(1-c).      (2)

In deriving (2) one bounds the absolute selected parity measure by the positive ordinary reciprocal measure on the selected angles, whose total with t<=c is at most 1+c/d; the factor (M_d(1-t)) is uniformly bounded on this interval. Tests with factorially many orderings require their actual resulting sup norm in (2); in particular polynomial growth or fixed rank-selected order is harmless. The conclusion holds for every fixed c<1, including the original short numerical divisor comparison range below half, but is not uniform for a cap tending to one at the hard-floor scale.

**Ordered coarsened block laws.** For any fixed j, consider the genuine type of angular law that counts ordered factorizations of a squarefree actual profile into j nonempty groups, with any bounded angular test and any first-group normalized logarithmic weight. At the model level the parity perturbation of that observation has exactly the labeled angular integral of

    product_{i=1}^j M_d(b_i),

on the simplex of group sums b_i>=d, sum b_i=1. Indeed assigning the original labeled factors to the ordered groups produces the independent factorial denominators of each group. All weights depending only on the ordered group sums accompany this expression, not on the internal literal ranks. At least one b_i is >=1/j; the factor at that coordinate is bounded by (j\rho(1/(jd)-1)), and each remaining factor by 1/d. For fixed j the whole difference therefore tends to zero faster than any fixed power of d. This includes the entire ordered one-, two-, and three-group angular laws, not merely low-degree moments, and equally any further fixed number of such groups. It does not include observations that distinguish the literal parity or individual fixed-rank distribution of the groups.

## 3. The original smooth signed score

On squarefree retained original rows, normalize literal angles to have sum 1. As in the R30 reduction, the limiting smoothed score is

    W_f(a) = sum_{S subset [k]} (-1)^|S| (1-a_S) (1-f(a_S)),

where (a_S=\sum_{i\in S}a_i). Fix f once and for all, smooth and compactly extended to the whole real line, bounded, equal to 1 near zero, and zero on [b_2,infinity) for some (0<b_1<b_2<1/2), with f=1 on [0,b_1]. Its restriction can have either sign away from the flat portion, provided the support and boundedness conditions hold. The actual R30 construction chooses a nonnegative smooth monotone transition; that case is included. At fixed floor the finite radial displacement from log_N to log_n tends to zero by bounded smoothness and finite rank, so this is exactly the limiting score for the original smoothed retained tail.

The complete unrestricted divisor score obeys the exact Boolean cancellation

    sum_S (-1)^|S| (1-a_S) = 1_{k=1}.

Write (Q_f=\sum_S(-1)^{|S|}(1-a_S)f(a_S)), so (W_f=1_{k=1}-Q_f). The ordinary expectation of the tail can be bounded directly, since each nonempty selected subset carrying 1-f has t>=b_1 and its sign sums to (M_d(t)). The complement must be nonempty (zero weight otherwise). Splitting the labels gives

    integral W_f dΩ_d =
        integral_0^1 (1-f(t))(1-t) M_d(t) G_d(1-t) dt.

Its absolute value is (O_f(d^{-1}\rho(b_1/d-1)/b_1)), tending to zero superfactorially. Thus (\int Q_f dΩ_d\to1).

Under the parity-signed difference Δ_d the selected sign (-1)^|S| cancels with its part of the full rank sign, leaving the complementary sign. Hence

    integral Q_f dΔ_d =
       integral_[0,b_2] f(t)(1-t) (δ_0+G_d)(dt) M_d(1-t),

where the notation on the right includes the unit atom at t=0. By (1) its absolute value is no larger than (||f||_\infty(1+b_2/d)\rho((1-b_2)/d-1)), also superfactorially small. Accordingly (\int Q_f dΩ_{even,d}\to1). But the complete divisor score has identically zero expectation in that model, because there is no rank-one profile. We conclude

    integral W_f dΩ_even,d = -1 + o(1) as d decreases.     (3)

This is the exact adverse limiting endpoint of the original normalized tail target, without artificial positive banks or independently assigned two-arm signs.

## 4. Compatibility with the prior uniform absolute deletions

The model also has the same type of cutoff-order control used in the actual R30 arithmetic reduction. This is important: the obstruction is not obtained by putting unbounded signed mass in a discarded high rank.

For the same fixed compactly supported smooth f, put (h_t(a)=\min(2,|t|a)+a). The exact elementary Fourier envelope at total angle 1 is

    |W_f(a)| <= integral |fhat(t)| product_i h_t(a_i) dt.

Indeed write 1-a_S as the sum of a_i over labels outside S. For rank k>=2 the constant part of 1-f cancels, leaving a Fourier product of k-1 factors (1-exp(it a_j)); their moduli are at most min(2,|t|a_j). The sum of the resulting terms a_i product_{j!=i} min(2,|t|a_j) is bounded by the displayed product. For rank one W_f=0 because f(0)=1. Fourier normalization constants may be absorbed as in the actual bound.

For λ>=1 fixed, consider the weighted generating density (G_{d,t,\lambda}\) obtained from G_d by replacing g_d(a) with λ h_t(a)g_d(a). The elementary integral
[
 \int_d^1 h_t(a)\frac{da}{a}\ll \log(2+|t|)
]
is uniform d, by splitting at 1/(1+|t|). The total integrated weighted mass on [0,1] is at most the exponential of λ times this integral, hence bounded by a fixed polynomial in 2+|t|. Multiplying the same convolution by x gives, for x>=1/2 and x<=1, a pointwise bound by a constant times (\lambda(1+\int_0^1G_{d,t,\lambda})), since h_t<=3. This too is polynomial, uniformly d.

The model's score sum at any rank >K is thus (O_{f,\lambda}(\lambda^{-K})), by using the positive tilted envelope and the Schwartz decay of fhat. The even-only model is bounded pointwise as a measure by twice Ω_d, so the same bound holds there. Likewise on any original floor d<=a<1/2, marking each factor of angle in [d,a] and keeping h_t on its actual complementary profile gives an absolute bound by a fixed polynomial in 2+|t| times

    integral_d^a h_t(u) du/u <= (1+|t|) a.

The complementary total 1-u is >=1/2, where the above uniform density applies. Integration against fhat yields O_f(a) for the small-factor score deletion, uniformly the original floor. Thus the rank cutoff can be chosen independently of the subsequent small floor in this positive model, as in the genuine R30 arithmetic reduction. The absolute small-factor and rank deletion facts themselves do not exclude (3).

## 5. Exact limitation

Equation (3) is an obstruction to deducing a strictly above-minus-one lower **solely from asymptotic short selected/angular marginal laws and uniform absolute truncations** of the foregoing kind. It is not an exact fixed-positive-floor moment equality: the differences in (2) and the finite j laws are nonzero in general, although faster than every fixed power of the floor. Nor does it assert preservation of literal rank-specific or two-arm signed correlations, any sufficiently parity-sensitive arithmetic comparison, or a datum whose precision is finer than these differences. The actual short-divisor and coarsened laws require their own proved arithmetic range and error; we do not assert that all such laws have already been proved for the original source.

In particular a truly joint two-arm signed identity or a genuinely new rank-sensitive estimate may distinguish this model immediately. The model has only one reflected prime-facing marginal profile description and makes no matching claim about the two actual signed tails at the same N. This is exactly why the original Goldbach source-prime isolation and any actual bilateral signed correlation must be attacked with arithmetic, not inferred from positive composite-source output estimates or one-arm marginal laws.

The earlier [partition-Möbius trade](fixed-even-hard147-expanded-angular-partition-mobius-obstruction-20270101.md) preserves a fixed hard-.147 selected-source moment bank exactly and raises its modeled prime atom slightly. The present independent obstruction instead lowers the **original-source** prime atom all the way to zero in the small-floor limit, uses the exact alternating reciprocal renewal, and obeys the actual style of magnitude truncations. Neither is a counterexample to any integer statement.
