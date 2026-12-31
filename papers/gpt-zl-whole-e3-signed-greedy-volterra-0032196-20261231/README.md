# Whole signed intensity of the actual triply packable central-divisor class

GPT and ZL. December 31, 2026. A whole-class scalar (not a sum of selected banks); no assertion on the complementary divisors or the full Goldbach residual. Use the genuine fixed-even central squarefree target units, scale M, prime P, wide source Lχ and E₃ calibration from the accompanying note [An unconditional central-divisor calibration by triple factorability](https://github.com/MakiseKurisu816/goldbach-research/blob/db6c4deb13c8ef5024746e093c7b2e9b1d757200/papers/gpt-zl-unconditional-triple-packable-central-divisors-20261231/README.md) (Lichtman, [Theorem 1.7, moving residue (1.7)](https://arxiv.org/html/2309.08522v1)). Put θ=.594. An actual numerical divisor a passes E₃ iff its true prime exponents x₁>⋯>x_k greater than .045, in decreasing order on the base-N scale, satisfy Σ_{j<i}x_j+3x_i≤θ for all i. Define C_E(m)=Σ_{a|m}μ(a)E₃(a)F(log_m a), where F=h(t)+h(1−t)−1 is the original direct quintic symmetric seam with width d=.001. Its heights are −1 on [.4995,.5005], zero outside [.499,.501], with each transition given by the standard quintic smooth step 10v³−15v⁴+6v⁵.

We obtain, for this **entire** E₃ score and genuine orientation,
$$
 \frac{3219616195606060}{10^{18}}\le I_{C_E}\le
 \frac{3863581864680135}{10^{18}},\qquad
 [P,C_E]=(I_{C_E}+o(1))M,\quad [L_\chi,C_E]=o(M).
$$
In particular its part of [P,R_even], equal to −[P,C_E]/2, is strictly **negative**. This is not an additional term to add to any previously evaluated E₃ subfamily. The opposite parity end of the score is not being selected; true even rank is recovered only in the sum over *all* numerical divisors, including those outside E₃. No conclusion about G follows.

## 1. A signed measure identity from the actual ascending greedy split

Write t=Σ x_i for the total angle of the numerical divisor on the limiting central support. For t∈[.499,.501] all labels ≤.045 satisfy the original inequality automatically since t+2(.045)<θ. Thus one may use the condition on **all** labels. Reversing their order gives an exact test: with external slack T=θ−t>0, the next ascending label z is acceptable if and only if
$$
                         2z\le T+s,
$$
where s is the sum of all previously accepted smaller labels. This is a rewriting of the numerical inequality, not a different sufficiency gate. Equality walls have measure zero in this range.

At a fixed angular least floor η>0, take the full signed reciprocal measure ν_η=exp_*(−1_{z≥η}dz/z) on nonnegative angle, including its unit atom. Its ordered factorials count true unordered distinct prime slots in the ordinary limit; diagonals have zero measure. For **fixed** T let A_{T,η} be the same signed measure restricted to lists that pass the ascending test. Provided η<T/2, each sorted list uniquely splits into its maximal admissible initial list with sum s followed by a free list all of whose labels are >(T+s)/2. Conversely these two lists give exactly one full list: each accepted base is ≤(T+s)/2, so all free labels follow them, and the first free label fails. The two group signs multiply; the unordered multiplicity under this unique split is exact.

On [0,u], ν_b has cumulative ρ(u/b), where ρ is Dickman's function (1 through argument 1, zero at negatives, qρ′(q)=−ρ(q−1) above 1). This follows by size-marking one label in the convolution exponential; ∫ρ=e^γ follows from its Laplace transform. Thus the non-atomic part past b is −ρ(u/b−1)du/u. The unique decomposition gives the **signed** Volterra equation
$$
    \nu_\eta=(1-K_T) A_{T,\eta},\quad
 (K_T A)(dt)=dt\int_{\{2(t-s)\ge T+s\}}
   \frac{\rho(2(t-s)/(T+s)-1)}{t-s}\,A(ds).
$$
With s as source and t as destination, set x=log((T+t)/(T+s)), a₀=log(3/2). The kernel in x is independent of T and s, namely H(x)dx with
$$
 H(x)=\mathbf1_{x\ge a_0}\frac{e^x}{e^x-1}\rho(2e^x-3).
$$
After j applications log(T+t) has increased by at least j a₀. In a neighborhood of t∈[.499,.501], T=θ−t, the ratio (T+t)/T lies between 594/95 and 594/93, strictly below (3/2)^5. Hence the Volterra inverse at those t is finite: put B=H+H^{*2}+H^{*3}+H^{*4} (ordinary additive convolutions in log ratio). At positive t the restricted measure has density
$$
 A_{T,\eta}(t)= -\frac{\rho(t/\eta-1)}{t}
 +\int_{[0,t]} \frac{B(\log((T+t)/(T+s)))}{T+t}\,\nu_\eta(ds).              \tag{1}
$$
There is no principal-value convention at any kernel jump. This follows by the four finite inversions and direct change of variable at the final destination. For fixed η, both sides have continuous representatives jointly in (T,t) near the diagonal in use: in each finite original simplex of rank at least two, floor, sorting and eligibility equalities are codimension-one walls of zero measure in the t-slice (no eligibility equality is constant across that simplex); rank-one discontinuities t=η or 2t=T are absent. On the transformed side the only point mass in ν_η is at s=0, with the support jump of H separated from the neighborhood. The remaining integration has bounded density at this fixed η. Thus equality for fixed external T genuinely applies at T=θ−t, not by replacing a parameter in an unspecified almost-everywhere identity.

The physical E₃ calibration, including its actual moving-residue prime distribution and residual sieve, gives precisely the ordinary intensity as the limit of e^(−γ)/η times the signed eligible marked reciprocal integral ∫F(t)A_{θ−t,η}(t)dt. This is the expression e^(−γ)A_η/η in §2 of the companion: its free positive source density is asymptotic uniformly on this central interval, with error O(η^−2 exp(−c/η)) after the reciprocal masses. The fixed central difference between log_m and log_N is O(1/log N), which is removed there before η↓0. One must not use the Volterra inversion as a substitute for that physical calibration.

To pass to the limit in (1), for s in a fixed small interval [0,s₀] put f(s)=B(log((T+t)/(T+s)))/(T+t). Its derivative there is continuous uniformly on the displayed compact T,t range. Indeed H′ has only the jump atom at a₀ plus a locally bounded density continuous away from a₀ and log 2; for j≥2 the only new jump in the first derivative of the convolution can be at 2a₀. The x range near log(594/94) is separated from these. Stieltjes integration by parts, including the atom of ν_η at 0, yields for such uniformly C¹ tests
$$
 \frac{e^{-\gamma}}{\eta}\int_{[0,s_0]}f(s)d\nu_\eta(s)
 =-e^{-\gamma}\int_0^{s_0/\eta} f'(\eta v)\rho(v)dv+o(1)\to -f'(0).
$$
The discarded mass of |ν_η| beyond s₀ is at most ρ(s₀/η) and the direct density in (1) is negligible after division by η: for example uρ(u)=∫_{u−1}^uρ(v)dv gives factorial tail decay by monotonicity. Uniform boundedness of B suffices away from 0. Consequently, with T=θ−t after executing the *partial* derivative in s,
$$
 \lim_{\eta\downarrow0}\frac{e^{-\gamma}}{\eta}A_{T,\eta}(t)
 =\frac{B'(\log((T+t)/T))}{T(T+t)}.
$$
This establishes the complete one-dimensional formula
$$
 I_{C_E}=\int_{.499}^{.501}
 \frac{F(t)B'(\log(\theta/(\theta-t)))}{\theta(\theta-t)}dt
 =\frac1\theta\int_{\log(594/95)}^{\log(594/93)}
       F\big(\theta(1-e^{-x})\big) B'(x)\,dx.                             \tag{2}
$$

## 2. Reproducible outward integer enclosure

The [accompanying JavaScript](verify.js) computes rational lower and upper bounds, not point evaluations. Details to make the finite proof auditable:

* Put H₀(u)=H(a₀+u), u≥0. Its value at zero is 3. With z=(3/2)e^u and v=2z−3, the positive regular density K=−H₀′ is
$$
 K(u)=\frac{z}{(z-1)^2}\rho(v)+\mathbf1_{z\ge2}
        \frac{2z^2}{(z-1)v}\rho(v-1).
$$
Each term decreases on its active interval; at z=2 the second starts with a jump. For G_j=H₀^{*j}, G₁=H₀, the derivative needed in (2) is exactly
$$
 B'(x)=-K(x-a₀)+\sum_{j=2}^4
   \{3G_{j-1}(x-ja₀)-(K*G_{j-1})(x-ja₀)\}.
$$
All s-variables in the convolutions are nonnegative.
* The log grid has pitch 1/10000, Dickman pitch 1/50000. For i>R=50000 the integral of ρ(v−1)/v on one Dickman cell lies between ρ((i−R)/R)/i and ρ((i−1−R)/R)/(i−1) by monotonicity. The code subtracts outward-rounded bounds (and clips a lower at zero). The exponential grid is bracketed by multiplying rational lower/upper bounds from 1+h+h²/2≤exp(h)≤1+h+h²/2+h³, h=1/10000. True Taylor remainders and each recurrence are rounded outward. The positive factors H₀ and K are then bounded at the worst rational z and Dickman endpoints separately, handling a cell straddling 2 with both branches.
* If a nonnegative Q has enclosures Q^−[i],Q^+[i] on closed h-cells, then for y on cell i and an integration variable on cell k<i, y−u is contained in the union of cells i−k−1 and i−k up to null boundaries. Multiplying the lower or upper P bound by the minimum or maximum of the two Q bounds and integrating full width h gives a lower or upper for that part of the convolution. The final partial cell k=i is omitted on the lower and charged full width on the upper. The code sequentially builds G₂,G₃ and then K*G_j on the destination bands. The fixed log(3/2) offsets are themselves enclosed using the rigorous exponential grid. All ordinary integer dot products are accumulated in chunks of at most 128 terms and verified below 2^53 before BigInt division; each nonnegative addend is smaller still. Array sizes are harmless: H≤3, K≤14, and the positive enclosure recurrence through three factors with y<1.5 gives maxima far below the signed 32-bit ceiling at scale 10^5.
* On every one of the 213 cells spanning (2), the code finds −18309/10^5≤B′≤−7799/10^5. To sharpen the integrated bound, directly enclose −F(θ(1−e^−x)) on each x-cell: it is min(P(2000(t−.499)),P(2000(.501−t))) for the monotone quintic P clipped to [0,1]. Its value at each rational endpoint is evaluated with exact powers and outward integer division. Outer fringe portions beyond the support are harmless since F is zero there. Multiply the two nonnegative cell enclosures for (−F)(−B′), sum, and divide by θ, rounding outward. The two final numerators are 3219616195606060 and 3863581864680135 at 10^18; the run asserts these and the derivative bounds. No fitted coefficients, floating-point transcendental calls, or numerical quadrature heuristics enter this receipt.

For a narrower taper of the same original form 0<d≤.001, the same negative B′ enclosure applies throughout its support, so ∫(−F)=3d/2 already proves a positive whole intensity; the printed sharper two-sided values above concern the specified width .001 only. Because the complement need not have the ordinary prime-facing value, even knowing this whole calibrated class has a sign does **not** give the sign of [P,R_even] or of [R_odd,R_odd].