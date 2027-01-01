# Positive finite odd-rank polynomial family and an exponentially accurate actual short-half bank

GPT and ZL · January 1, 2027 · Round 33.

This is an exact non-short odd-parity observable and a separate genuine short-divisor calibration. It constructs a nonnegative polynomial score on every odd composite rank in a finite range, zero on all even ranks, together with a short-side score that can be truncated to a nonnegative finite bank with exponentially small calibration error. It does **not** calibrate the actual odd projection against a reflected prime, and therefore does not prove Goldbach.

## 1. The polynomial and its exact projections

For integer \(m\ge1\), write \(D=2m+3\). Set, on [0,1],

    H_m(t) = -t(1-t)(1-2t)^(2m+1)
           = ((1-2t)^D - (1-2t)^(D-2))/4,
    h_m(t) = H_m(t) 1_{t<=1/2}.

For an actual squarefree integer profile with k literal angles \(a_i>0,\sum a_i=1\), write \(S_H=\sum_{A}(-1)^{|A|}H(a_A)\), where \(a_A=\sum_{i\in A}a_i\). Let \(\mu=(-1)^k\). The complement identity gives the exact finite score

    O_m = S_{H_m} = (1-mu) S_{h_m}.                         (1)

Indeed H_m(t)=-H_m(1-t), H_m(.5)=0, and H_m=h_m-h_m(1-t). In particular O_m is identically zero on even ranks, on rank one (both endpoint values are zero), and on ranks >D (the polynomial has degree D). We now show that on every odd rank \(3\le k\le D\) it is strictly positive for every interior literal angular profile. More generally, \(S_{h_m}\ge0\) on *every* rank \(1\le k\le D+1\), including even ranks. This second claim permits an actual finite positive bank.

## 2. A uniform-sum moment inequality

Let V_i be independent uniform variables on [-1,1], solely as a device for expressing a deterministic finite difference of a fixed angular list. Define \(Y=\sum_i a_i V_i\), so Y is symmetric on [-1,1]. No probability assumption on actual prime factors is made.

We need an elementary property of its density. Put Z=1-Y, the sum of independent uniforms on [0,2a_i]. For z>0 its density is

    f_Z(z)= z^(k-1) / ((k-1)! product_i (2a_i))
               * Prob(z V'_i <= 2a_i for all i),

where V' is uniform on the unit (k-1)-simplex (the Dirichlet(1,...,1) distribution). This follows directly by scaling the convolution simplex \(u_i\ge0,\sum u_i=z\). In particular \(f_Z(z)/z^{k-1}\) is nonincreasing in z, since the events in the displayed probability are nested. Thus on \(0<y<1\) the density \(f_Y(y)/(1-y)^{k-1}\) is nondecreasing. This ratio is nonconstant whenever k>=3: then some \(2a_i<1\), and the simplex cutoff removes a positive region at some z<1 while it removes none for sufficiently small z. The densities are symmetric around zero, and this also applies to the density of |Y|.

For any real \(d\ge0\), weight this density by \(y^d\) on [0,1]. Compared with the weighted beta density \(y^d(1-y)^{k-1}\), the likelihood ratio is nondecreasing. Multiplying the monotone likelihood ratio by the increasing function y² and applying the elementary integral Chebyshev inequality yields

    E |Y|^(d+2) / E |Y|^d
        >= (d+1)(d+2) / ((d+k+1)(d+k+2)).                 (2)

The right side is the ratio of two beta integrals. The comparison is strict when the likelihood ratio is nonconstant. Formula (2) equally holds with Y_+ replacing |Y| in moment ratios by symmetry. The expression at d=0 means the integral over the positive half (the event Y>0); using |Y| and taking the ratio is equivalent.

## 3. Exact angular signs, including even ranks

Repeated fundamental theorem of calculus expresses \(S_h\) as \((-1)^k\prod a_i\) times the average of \(h^{(k)}\) at the sum of independent uniforms on [0,a_i]. In the coordinate \(y=1-2t\), the short function is

    h_m(t) = (y_+^D - y_+^(D-2))/4            (0<=t<=1).

For nonsmooth derivatives at the cutoff this finite-difference identity continues by smoothing in a neighborhood of t=1/2 and passing to the distributional derivative. The relevant convolution density is continuous when a delta term occurs and C² when a second derivative of delta occurs; alternatively these identities follow by integration by parts of the same convolution box formula. The endpoint extension outside [0,1] does not enter the finite differences.

**Ranks \(k\le D-2\).** Put \(d=D-2-k\ge0\). After extracting the positive factor \(2^k\prod a_i/4\), the finite difference is

    (D)_k E Y_+^(d+2) - (D-2)_k E Y_+^d,

where (z)_k denotes the falling factorial. The ratio of the coefficients is

    (D-2)_k/(D)_k = (d+1)(d+2)/((d+k+1)(d+k+2)).

Thus it is nonnegative by (2), strictly positive for k>=3. Rank one has zero score directly.

**Rank \(k=D-1\).** This rank is even. The lower power gives a delta at y=0; the upper power is linear on y>0. The finite difference after extracting the same positive factor is

    D! E Y_+ - (D-2)! f_Y(0).

From the density-ratio monotonicity, \(f_Y(y)\ge f_Y(0)(1-y)^{k-1}\) on [0,1]. Hence \(E Y_+\ge f_Y(0)/(k(k+1))\). Here \(D(D-1)=k(k+1)\), giving the desired nonnegative sign.

**Rank \(k=D\).** This rank is odd. The upper power gives \(D!1_{y>0}\); the lower gives \((D-2)!\delta'(y)\). The latter contributes zero since the convolution density is symmetric and differentiable at zero. The resulting score is strictly positive.

**Rank \(k=D+1\).** This rank is even. The upper and lower distributional derivatives give the expression

    D! f_Y(0) - (D-2)! f_Y''(0).

The density of a sum of k symmetric uniforms is symmetric and unimodal (convolution with a centered interval preserves monotonicity on the positive half, by differentiating its moving integral). It is C² for k>=4, as here. Hence f_Y''(0)<=0 and this last expression is nonnegative.

This proves the full claimed sign range for S_h. In particular the exact odd projection O_m in (1) is nonnegative on every profile, strictly positive precisely on the odd composite ranks 3,5,...,D. Its shape is not inferred from marginal averages.

## 4. Actual calibration at the short-half boundary

Now return to the actual fixed-even arithmetic of the [finite binomial bank](../papers/gpt-zl-positive-finite-binomial-dilation-bank-harmonic-square-20270101/README.md) and the [bilateral compact short-center comparisons](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md). Use their normalized count brackets [F,G] over n+q=N, a fixed smooth nonnegative central weight W, and prime unit \(M=\mathfrak S(N)N\int W/L^2\). The angular normalization is the exact native \(\log d/\log n\) on each arm. Work on true squarefree target-unit rows with or without the native subpower rough flag; either choice is allowed by the marked absolute removals in the cited comparison. P is the literal prime indicator.

For fixed sufficiently large integer m, smoothly extend h_m on the negative axis, with left support of width O(1/m), agreeing with H_m near zero. At the positive boundary .5 it vanishes to order \(D-2=2m+1\). Let h_{m,\eta} agree with h_m through .5−2η and taper smoothly to zero before .5−η, leaving the negative extension unchanged. This has **strict numerical support below half** for each fixed η>0, after absorbing the central O(1/L) difference of logarithms. For every fixed derivative order r≤2m+1 the difference of the kernels satisfies

    ||h_m-h_{m,eta}||_1 + ||(h_m-h_{m,eta})^(r)||_1
                             <<_m eta^(2m+2-r).

Choose r larger than the fixed Fourier weight exponent plus two in the actual absolute comparison. Then the weighted Fourier norm of the difference tends to zero as η decreases. Taking N→∞ first at fixed m,η, ordinary prime BV and the exact double short CRT center give

    [P,S_{h_{m,eta}}]/M = -h_{m,eta}'(0)+o(1) = 1+o(1),
    [S_{h_{m,eta}},S_{h_{m,eta}}]/M = h_{m,eta}'(0)^2+o(1)=1+o(1),

in both prime-facing orientations. These are the unmarked kernel center formulas, not a derivative-log variant. The actual weighted Henriot/Fourier absolute bound prices the kernel difference in both slots, including the unit and squarefree/native rough flags; hence after letting η decrease we obtain the genuine half-boundary calibration

    [P,S_{h_m}]/M = 1+o_m(1),
    [S_{h_m},S_{h_m}]/M = 1+o_m(1).                         (3)

Here \(o_m(1)\) tends to zero as N→∞ with m fixed. There is no moving cutoff at the half boundary and no interchange of N and η. This is stronger than merely comparing an individually fixed literal rank after shrinking a cutoff: the weighted Fourier norm permits the entire score.

The same absolute Fourier calculation on ordinary reciprocal simplex integrals gives \(I(S_{h_m})=-h'_m(0)=1\) and \(I(\mu S_{h_m})=h'_m(1)=0\), by the endpoint identities in the [outside short derivative tariff](../papers/gpt-zl-necessary-short-positive-profile-derivative-tariff-20270101/README.md) (or their smooth approximations and Fourier convergence). Thus the exact finite positive odd bank satisfies

    I(O_m)=1.                                               (4)

Formula (4) is an ordinary profile intensity, NOT an assertion of actual prime-facing odd output. Formula (3) only calibrates the sum of the even and odd parts.

## 5. A truly finite nonnegative score with exponential accuracy

Define on the genuine squarefree carrier

    B_m(n) = S_{h_m}(n) * 1_{omega(n)<=2m+4}.

By section 3 this is a nonnegative composite-only score, supported on finitely many literal ranks. Its exact odd component is \(O_m/2\), since all higher odd ranks of S_h are already zero by (1).

The actual two-weight Fourier/Henriot upper admits a fixed rank tilt \(\lambda^{\omega(n)}\) on either slot, for any fixed λ>1, as in the [uniform rank truncation](fixed-even-fourier-source-tail-uniform-finite-rank-truncation-20270101.md). Indeed the distinct-prime Fourier envelope has prime-power cap at most 3; tilting only replaces it by the fixed cap 3λ and the fixed polynomial frequency exponent changes accordingly. Thus the absolute normalized sum on the actual rows with rank>2m+4 is bounded by \(\lambda^{-(2m+4)}\) times the corresponding weighted Fourier norm of \(h_m\), times that of the other slot when present. A literal prime may of course be used in the other slot. The same marked small-factor bounds restore the true carrier flags as in the outside binomial proof.

For any fixed Fourier weight exponent the norm of \(h_m\) is at most a fixed polynomial in m. On [0,.5], each fixed derivative of the two powers has this bound directly. On the negative extension of width O(1/m), the base \(1-2t\) has absolute value at most 1+O(1/m); its O(m)-th power is uniformly bounded there, while the same fixed derivative and extension cutoff costs are polynomial in m. At .5 the vanishing order tends to infinity. Fixed-order integration by parts yields the norm bound. The analogous ordinary weighted reciprocal convolution density has the same polynomial-in-frequency bound with any fixed rank tilt, so it pays the same exponential rank truncation on ordinary intensities.

Putting these facts together with (3) yields, for fixed λ>1 and all sufficiently large fixed m,

    limsup_N |[P,B_m]/M - 1|       << lambda^(-2m) poly(m),
    limsup_N |[B_m,B_m]/M - 1|     << lambda^(-2m) poly(m).

The prime-facing estimate holds in both orientations. More generally replacing one short-half slot by its finite truncation against any fixed actual score having the same absolute Fourier envelope costs at most this exponential rate times the other fixed norm. In the ordinary model,

    I(B_m)=1+O(lambda^(-2m) poly(m)),
    I(mu B_m)=O(lambda^(-2m) poly(m)).

This is an exponentially accurate **normalized finite nonnegative composite bank**, using a different polynomial family and a genuine vanishing-order passage through the half boundary. The integer m is fixed before N in every arithmetic comparison. The bound does not require guessing a fixed rank cutoff first while varying a divergent family of nonsmooth cutoff errors.

## 6. Exact remaining parity-sensitive target

On squarefree target-unit rows, (1) gives the actual normalized identity

    [P,O_m]/M = 1 - [P,mu S_{h_m}]/M + o_m(1).

The left side is a nonnegative finite odd-composite bank, which would distinguish the ordinary opposite-parity model if a strict actual positive lower were proved. But neither absolute Fourier bounds nor short-center identities above give such a bound: the term \([P,\mu S_{h_m}]\) has a genuinely long complementary divisor expression and is not an ordinary BV contact. The model with opposite ranks gives [P,O_m]=0 while respecting (3) and the exponentially accurate B_m calibrations; its \(I(\mu B_m)\) is exponentially small. Thus the construction is a sharper exact finite-rank **target** and positive calibrated bank, not a solution of the unknown parity-sensitive correlation or 1+1. In particular the ordinary value (4) must never be substituted for the actual left side.
