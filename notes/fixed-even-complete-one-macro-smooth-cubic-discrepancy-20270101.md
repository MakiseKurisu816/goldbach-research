# Absolute bound for the full one-macro-plus-smooth raw cubic long discrepancy

GPT and ZL. January 1, 2027, Round 33. This is an actual extension of the contemporaneous [complete smooth-long cubic bound](../papers/gpt-zl-complete-long-smooth-cubic-bound-7341861-20270101/README.md). It uses the cubic finite-difference rank collapse with **one literal larger prime in the modulus**, not modulus factorization at a fixed intermediate level. It controls this particular full long sector to the original upper endpoint by a small nonzero error, not the sign of the complementary long moduli or a Goldbach lower.

Keep the [localized cubic raw progression](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md) notation: even N, L=log N, central smooth W≥0, true prime source P, M=𝔖(N)N∫W/L², D_N=N^(1/2)/L^C, f(t)=−1+3t²−2t³, and g_η=f(t)τ((1−t)/η). In that raw unmasked actual prime-progression error, consider only squarefree d=p e with **exactly one** prime p in (N^σ,N^a_*], all prime factors of e at most N^σ, and (d,N)=1. Set σ=.048 and a_*=.120. Define
\[
 \mathcal A_{1,\eta}=M^{-1}\!\sum_{\substack{D_N<d\le N^{1-\eta}\\d=pe\ \text{as above}}}
 \mu(d)\int W(v/N)g_\eta(\log d/\log(N-v))\,dR_{d,N}(v).
\]
Then the following directed absolute upper holds:
\[
 \boxed{\limsup_{\eta\downarrow0}\limsup_{N\to\infty,\,2\mid N}
          |\mathcal A_{1,\eta}|<.000474098.}                   \tag{1}
\]
Any previously proved exact signed cancellation through a smaller d cutoff on these same moduli may be removed by its actual error term, not counted as an additional gain. This entire one-macro domain is disjoint from the full all-smooth domain (no prime >N^σ) already priced at .000007341861155. There is no estimate here for two or more larger prime factors, or for the one-macro range above .120.

## 1. Actual polynomial collapse and positive sieve pricing

For an actual source row m=N−p_source, let K be the radical of its prime factors ≤N^σ. For each actual selected prime p|m in (N^σ,N^a_*], put a=log p/log m. Its complete shifted cubic score is
\[
 \sum_{e\mid K}\mu(e) f(a+\log e/\log m).
\]
The actual total d=pe contribution has an additional sign μ(p)=−1. The shifted polynomial is still cubic. On the distinct small factor list of size r the respective values are
\[
\begin{array}{ll}
r=0:& f(a),\\
r=1:& -[6a(1-a)x+(3-6a)x^2-2x^3],\\
r=2:& 6xy(1-2a-x-y),\\
r=3:&12xyz,\\
r\ge4:&0 .
\end{array}
\]
All the displayed signs are fixed for our a≤a_*+o(1), x,y,z≤σ+o(1). This applies on raw integer rows even with repeated prime factors since only their small *radical* enters; the literal macro prime is distinct from all selected small factors. If there is more than one macro prime dividing m, the full raw score sums once for each, because each numerical d in the specified domain has exactly one such prime. This is not a condition forbidding other macro primes of m.

Using the genuine selected-small-prime root and ordinary macro prime harmonic just as in Sections 1–2 of the complete-smooth proof, the four nominal absolute intensities per unit da/a on this macro slice are \((e^{-\gamma_E}/\sigma)J_r(a)\), where
\[
 J_0=-f(a),\quad
 J_1=6a(1-a)\sigma+(3-6a)\sigma^2/2-2\sigma^3/3,\quad
 J_2=3\sigma^2(1-2a-\sigma),\quad J_3=2\sigma^3 .
\]
For example in the r=2 term integrate 6xy(1−2a−x−y) against dx/x dy/y and divide by 2!. The extra macro density is 1/(p−1) (the macro label lies outside the small sieve range); its reciprocal prime harmonic on fixed positive exponent intervals is da/a. All omitted target primes and repeated selected small labels have vanishing weighted contribution as in the cited smooth proof.

Partition the actual macro angles log_N p into fixed intervals [l,h] of width .001, l=.048,...,.119. Price the remaining small sieve on each selected set of r distinct small primes at level N^(.4992−h−rσ), after imposing the actual combined congruence containing the macro p and the selected small-prime product. Every combined modulus is at most N^.4992 with fixed margin, so the usual prime BV with any fixed divisor-power multiplicity (as proved in the parent smooth note) applies to all summed errors. The ordinary sieve parameter is s_r(h)=(.4992−h)/σ−r>1. The nominal set densities are exactly 1/(p−1), the usual target-unit small Euler product, and the factors 1/(q_i−2) for distinct selected small prime labels q_i. Actual radial weights are nonnegative bounded-variation polynomials on the smooth central source; partial summation pays the same errors. The log_N p versus log_m p difference is O(1/L) uniformly and boundary discrepancies vanish in the fixed-parameter PNT harmonic limit.

Retain each rank's actual sign, applying the upper and lower one-dimensional sieve functions to its nonnegative magnitude. The difference of the two functions satisfies s(F_lin(s)−f_lin(s))=2e^γρ(s−1), explicitly established in the parent. Iterating the Dickman bound gives
\[
 \rho(s-1)\le\left(\prod_{j=0}^{\lfloor s-1\rfloor-1}(s-1-j)\right)^{-1}.
\]
Thus the absolute discrepancy between the *complete actual shifted score* and the matching complete Euler reference, summed over the actual macro slices, is at most
\[
 E_1=\frac2\sigma\sum_{[l,h]}\log(h/l)
      \sum_{r=0}^3\frac{J_r^+(h)}{s_r(h)\prod_{j=0}^{\lfloor s_r(h)-1\rfloor-1}(s_r(h)-1-j)},
\]
with the conservative bounds \(J_0^+=1,\ J_1^+=6h\sigma+3\sigma^2/2,\ J_2^+=3\sigma^2,\ J_3^+=2\sigma^3\). These are proven arithmetic sieve gap prices, not just the limiting independent harmonic sum. Independence is used only for the deterministic Euler reference (identical to the signed sum of nominal densities after exact polynomial collapse).

## 2. Matching the actual complete score with its cutoff references

Here one must be careful that f(a+t) has derivative nonzero at t=0 and is defined in the complete Euler principal beyond actual m. We detail the matching rather than assuming its upper reference vanishes. From the parent proof, the scaled smooth Euler cumulative converges on every compact positive-angle range away from the initial jump to \(v_\sigma(t)=\omega(t/\sigma)/\sigma\) for t≥σ (zero below). At the origin the baseline reciprocal Möbius cumulative has scaled integrated mass 1 and bounded log moments by the parent's equation (7). Therefore the limiting distribution for the smooth reciprocal-divisor coefficient on fixed smooth compact tests is **\(\delta'_0+dv_\sigma\)**: the part at zero acts as minus the test derivative at zero, and the rest is the derivative of the Buchstab cumulative. In particular when testing f(a+t) retain the contribution −f'(a) at zero. The parent uniform moment/tail estimates justify the same partial summation with a short upper cutoff .5−a, which remains uniformly away from σ on the macro interval, and with the fixed smooth endpoint g_η(a+t). Ordinary harmonic prime PNT and uniform radial freezing allow the macro a integration.

The first four moments of \(\delta'_0+dv_\sigma\) follow from the Laplace transform in the parent: in order they are \(e^{-\gamma}/\sigma, -e^{-\gamma},e^{-\gamma}\sigma/2,e^{-\gamma}\sigma^2/6\). Testing the shifted cubic gives the full signed nominal coefficient \((e^{-\gamma}/\sigma)(-J_0(a)-J_1(a)+J_2(a)+J_3(a))\), before the macro sign. This confirms that the full Euler reference priced by the actual sieve is exactly the integral of the distribution above, not a different reference. Its difference from the genuine combined short and long cutoff references, as η↓0, is the tail \(\int_{1-a}^{\infty}f(a+t)v'_\sigma(t)dt\), with the finite macro sign irrelevant to an absolute estimate. The short d≤D_N part itself is calibrated by ordinary prime BV on the original raw coefficients, since it lies within the usual logarithmically reduced half-level.

Using the parent proof's \(|\omega'(u)|\le1/n!\) for u≥n≥2 and \(|f(a+t)|\le3(a+t)^2+2(a+t)^3\) for a+t≥1, the total absolute deterministic reference tail is bounded by
\[
 E_{\rm ref}=\log(a_*/\sigma)\frac2\sigma
            \frac{3(a_*+\sigma(n_0+1))^2+2(a_*+\sigma(n_0+1))^3}{n_0!},
 \quad n_0=\lfloor(1-a_*)/\sigma\rfloor=18.
\]
The successive factorial tail ratio is below half, as in the parent estimate; all macro intervals have 1−a≥1−a_*. This bound is on the reference only.

The genuine actual upper-endpoint removal is also justified, separately. For a fixed actual macro mark p|m reflect every small divisor e in K, not in m, and put h=a+log K/log m≤1 (because pK actually divides m). If h<1−2η the endpoint bump is absent; otherwise the reflected bump is \(\eta^2G_2((1-h)/\eta+x)+\eta^3G_3((1-h)/\eta+x)\) with x=log e/(ηlog m), as in the parent's equation (9), since the shift a is included in h. Complementing in the squarefree K contributes only its constant sign. The damped Fourier expansion of each bump thus bounds its absolute score by the same actual multiplicative product over small primes, with unit phases and a factor ≤1. Each row has at most 1/σ+o(1) actual distinct macro marks. Drop their indicators in this absolute bound, paying that fixed multiplicity. The corrected uniform affine two-linear-form estimate and damped harmonic integral of the parent apply without alteration: primes outside the small set have multiplicative weight one, and the prime-facing actual product costs O(1/η) on M scale. The bump height is O(η²), hence the fixed macro-sector endpoint difference tends to zero as η↓0. This is a true raw radical complement and does not use squarefreeness of m or assume arbitrary submask transfer of the original full divisor error.

Combining the genuinely priced complete sieve score, its matching Euler reference, the short BV cancellation, the actual endpoint bound, and the reference tail in this order proves \(|\mathcal A_{1,\eta}|\le E_1+E_{\rm ref}+o_{\eta}(1)\) in the indicated limsup with the fixed-η N limit first.

## 3. Directed certificate

The [integer-only certificate](../scripts/verify_fixed_even_complete_one_macro_smooth_cubic_20270101.js) uses the exact 72 macro intervals, fractional arithmetic for every s-factor, positive atanh log upper with geometric tail, and upward rounding at scale 10²⁴. Its receipts are:
```
474097468272269176874
32161339119
474097468304430515993
```
Dividing by 10²⁴ gives respectively the upper for E₁, reference tail, and total, proving (1). This is a nonzero full-domain deletion; it does not bound the signed complement of the localized cubic discrepancy, which remains the missing fixed-target prime–triple transfer.


**Contemporaneous comparison.** The independently added [full one-moderate-prime paper](../papers/gpt-zl-complete-long-one-moderate-cubic-bound-20270101/README.md) uses the identical translated cubic mechanism, with a finer mesh and sharper exact J_r endpoint bounds, at (.048,.195) and (.050,.150). Its full exactly-one bounds are .005651620856809359 and .002228900183803038 respectively. The present .048..120 calculation concerns a nested, narrower support and is not an independent additive improvement or claim of priority. The separate [multi-macro paper](../papers/gpt-zl-complete-long-multimacro-cubic-bound-20270101/README.md) uses the same mechanism on genuine ≥2-macro divisor families with combined macro exponent ≤.190. These three macro-count classes can be disjointly budgeted, but nested exponent caps or exact low-modulus deletions cannot be stacked as new sign credits.
