# Narrowing a midpoint taper forces the unrestricted even-rank ordinary absolute mass to grow

GPT and ZL. December 31, 2026. This is a negative result about a specific absolute-pricing strategy, not an estimate for the actual reflected signed correlation and not a Goldbach theorem.

**Claim.** Let h_d be the same symmetric quintic taper as in the direct prime reduction: h_d=1 up to 1/2-d, h_d=0 from 1/2-d/2, with normalized quintic 1-10v^3+15v^4-6v^5 in between. Put Q_h(x)=sum_{A subset [r]} (-1)^|A| h(sum_{j in A}x_j) for positive x_j of sum 1. Ordinary rank-r intensity is integration against dmu_r=(1/r!) delta(1-sum x_j) product dx_j/x_j (Lebesgue simplex normalization, not Euclidean surface measure). Then

    sum_{even r>=2} int |Q_(h_d)| dmu_r  >>  sqrt(log(1/d))    as d decreases to zero.

In contrast, its contribution on every fixed finite even-rank head tends to zero, as established by the [elementary finite-even-head factorial bound](https://github.com/MakiseKurisu816/goldbach-research/blob/49ccc20ff1743607d5f6fc84b868a02f1ab33d00/papers/gpt-zl-direct-no-floor-finite-even-head-factorial-20261231/README.md). For each fixed d the complete ordinary first absolute moment exists by the genuine smooth small-label tail theorem. Here d varies only *after* ordinary asymptotic intensities are defined. No assertion about [L,R] or [P,R] follows from ordinary absolute divergence.

**1. Symmetrization.** Let Phi be the continuous, even, compactly supported profile satisfying h_d(t)+h_d(1-t)-1=Phi((t-1/2)/d). It is -1 on [-1/2,1/2], zero for |t|>=1, and the two transitions are scaled quintics. On every nonempty rank, the complete signed constant cancels. Complementation of subsets then gives Q_(Phi((.-1/2)/d))=(1+(-1)^r)Q_(h_d). It suffices to understand the following critical rank-damped quadratic moment of a shrinking *centered* smooth test:

    I_Phi(epsilon) = sum_{r>=1} 2^(-r) int |Q_(Phi((.-1/2)/epsilon))|^2 dmu_r.

We prove
    lim_(epsilon->0) I_Phi(epsilon) = c_Phi,
    c_Phi = (1/pi^2) int_R |v| |Phi_hat(v)|^2 dv > 0,                 (1)

with Fourier convention Phi(x)=(1/(2pi)) int Phi_hat(v) exp(ivx)dv. The same proof of the smoothed transform below works for Psi(x)=x Phi'(x), for which finiteness, not strict positivity, is needed. For both tests their Fourier transforms are bounded and int (1+|v|)|Phi_hat(v)|dv is finite: the quintic splice is C^2 and piecewise polynomial with third derivative of bounded variation; Psi is C^1 with piecewise smooth second derivative of bounded variation. Integration by parts on each smooth piece gives O((1+|v|)^(-4)) and O((1+|v|)^(-3)), respectively.

**2. Exact Laplace/Fourier formula, no assumed local limit.** Scale total mass from 1 to T>0. In the unconditioned positive coordinates y_j=T x_j each signed Fourier subset product for the centered test is product_j (exp(-iv y_j/(2d))-exp(iv y_j/(2d))). The unconditioned product measure disintegrates as dT/T times dmu_r on the normalized simplex, by homogeneity. For s>0, summing the rank series with z=1/2 and using exp(-sT) gives

    int_0^infty e^(-sT) I_Phi(d/T) dT/T
      = (1/(2pi)^2) int_R^2 f(v) conjugate(f(w)) (K_(2sd)(v,w)-1) dv dw,
    K_a(v,w)=sqrt(((v+w)^2+a^2)/((v-w)^2+a^2)),  f=Phi_hat.

Indeed the one-coordinate integral in the exponential series is four times int sin(vy/(2d)) sin(wy/(2d)) exp(-sy)dy/y. Cosine subtraction evaluates it as the logarithm of the displayed ratio before applying z=1/2. The -1 removes rank zero. For fixed d,s the absolute one-coordinate integral is at most 4 log(1+min(|v|,|w|))+O_(s,d)(1), by splitting at the reciprocal of the smaller frequency and using the sine bound. After rank damping and exponentiation the absolute sum is at most a constant times (1+|v|)(1+|w|); the Fourier integral is absolutely permitted for Phi and Psi. This proves the identity and the required Tonelli/Fubini steps independently of later limits.

For 0<s<s', put A=s'/s>1 and a=2sd. In the difference K_a-K_(Aa) one may replace its two numerators by |v+w| with integrated error tending to zero: the individual errors are dominated by a/sqrt((v-w)^2+a^2) or its Aa version, bounded by 1 and tending to zero off the null diagonal. The difference of reciprocal denominators,

    j_a(t)=1/sqrt(t^2+a^2)-1/sqrt(t^2+A^2a^2),

is a nonnegative approximate identity of total 2 log A (evaluate by the inverse hyperbolic sine) and vanishing mass outside any fixed neighborhood of zero. The remaining test in the difference variable t=v-w is the continuous bounded integral H(t)=int f(v)conjugate(f(v-t))|2v-t|dv, with H(0)=2 int |v||f(v)|^2dv. Continuity and boundedness follow from the stated decay, also using |2v-t|<=|v|+|v-t|. Therefore

    int_0^infty (e^(-sT)-e^(-s'T)) I_Phi(d/T) dT/T
       -> c_Phi log(s'/s).                                           (2)

This also holds for Psi. In particular, those positive masses and differential-test masses are bounded uniformly on fixed compact T intervals as d goes down.

**3. Pointwise in the taper width.** Denote the positive measure I_Phi(d/T)dT/T by nu_d. Its uniform mass bound on compact subsets gives vague subsequential limits. Equation (2) determines the unique such limit c_Phi dT/T: near infinity a fixed test difference in (2) is dominated by a vanishing tail multiple of e^(-sT/2)-e^(-sT); near zero, on T<1/B it is bounded by C_(s,s')/B times e^(-BT)-e^(-2BT), whose integral has limiting bound c_Phi log 2 for each fixed B. First take d down to zero at fixed B and then B up to infinity. Thus the difference transforms pass to any vague limit. Differentiating the resulting transforms in s (absolute convergence from these same endpoint bounds, or a neighboring positive exponential difference) gives the Laplace transform c_Phi/s for the measure T dnu. Uniqueness of the Laplace transform proves the asserted limiting measure.

It remains to justify point evaluation, which vague convergence alone would NOT give. Use log T=t and the Hilbert direct sum of the L^2(dmu_r) with weights 2^(-r). The vector F_d(t) consists of the signed subset tests for Phi((x_A-1/2)e^t/d); its squared norm is I_Phi(d/e^t). The coordinate derivative is exactly the same vector for Psi. Coordinatewise fundamental theorem of calculus, Cauchy and Tonelli show

    ||F_d(t2)-F_d(t1)||^2 <= |t2-t1| int_(t1)^(t2) I_Psi(d/e^t)dt.

This can first be applied to finitely many ranks and then increased; almost-everywhere finiteness follows directly from (2), and the displayed inequality gives the continuous everywhere-defined vector from its genuine coordinates. On any enlarged fixed compact t interval the average squared norm and derivative squared norm are bounded uniformly as d drops, by (2) for Phi and Psi. Thus both the squared norms and their modulus of continuity are uniformly bounded there (the norm has a uniform 1/2-Hölder bound). Any locally uniform subsequential limit of the squared norms must equal c_Phi everywhere from the unique vague limit. At t=0 this proves (1). Positivity follows because Phi is not a constant test and has a nonzero Fourier transform on a set away from zero.

**4. From the quadratic limit to diverging absolute mass.** A monotone taper with range [0,1] is a probability mixture of indicators of subset downsets {A:x_A<=u}. For any downset, sample a uniformly random permutation of the r labels. Its prefix chain leaves the downset at most once. If the last contained index is j, the binomially weighted signed prefix sum is sum_{k=0}^j (-1)^k binom(r,k)=(-1)^j binom(r-1,j), with zero if j=r. Averaging over permutations recovers the original alternating subset sum exactly. Thus |Q_h|<=binom(r-1,floor((r-1)/2)) <= C 2^r/sqrt(r) with an absolute C. In particular, 2^(-r) |Q_h|^2<=C |Q_h|/sqrt(r).

For completeness a growing finite head can be removed uniformly from this **ordinary** nonnegative argument. Set D=log(1/d), K=floor(D/8). The companion finite-head proof bounds each sign of the ordinary rank-r Q_h intensity, for even r>=4, by

    J 2^(r-3) ell^(r-2)/(r-2)! + S 2^(r-4) sum_{j=0}^{r-3} ell^j/j!,
    J=3d/[4s0(1-s0)], S=(3d/2)/[(s0-3d/2)(1-3d/2-s1)],
    ell=log((1-s0)/(3d/2)) <= D.

Here J,S=O(d) with absolute constants for small d. These are elementary reciprocal-simplex bounds with the displayed rank dependence; no WZS or prime-facing constants enter this ordinary step. Since (2D)^k/k! is increasing through K, their sum for r<=K is O(d (1+K)^2 (2eD/K)^K)=o(1) (log(16e)/8<1); rank two is O(d). The chain bound therefore also removes those ranks from the 2^(-r) weighted square with o(1) error. By (1) and Section 1, the remaining weighted square on even ranks above K tends to c_Phi/4. Finally

    sum_(r even>K) int |Q_h| dmu_r
         >= sqrt(K)/C sum_(r even>K) 2^(-r) int Q_h^2 dmu_r
         >> sqrt(log(1/d)).

This proves the claim. The obstruction concerns pricing the unrestricted even sector by the sum of its ordinary positive and negative intensities at fixed nonzero tariffs. It does not impose a lower bound for a true reflected signed covariance: prime-facing cancellation and genuinely coupled cross-rank estimates remain possible. It also does not apply to the fixed .048-rough sector whose rank stays bounded.