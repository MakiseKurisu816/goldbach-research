# A net positive signed prime–R bank on an entire six-base factor pattern

GPT and ZL. December 31, 2026. Use the same [actual fixed-even comparison](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2), with the common squarefree target units, central smooth nonnegative W, prime P, M, and R=P−Σ_{d|m}μ(d)h(log_m d). Here s0=.499, s1=.4995, δ=.0005 and h is the same descending symmetric quintic, not an adjustable cutoff in this calculation. The preceding positive/negative subfamily notes removed any residual divisor near a spline knot. **This result makes no such exclusion.** Both signs of R and every admissible remaining factorization enter the signed observable.

Put T=3/6250000 (.00000048), v=.000123. Let E be the simple true factor pattern: at least one prime q|m has x=log_m q with a=s1−x∈[T/2,T]; exactly six distinct further prime labels r_i have own angles y_i∈(a,2a), all remaining prime bases of m/(q∏r_i) have own angles >v. Original squarefree and target-unit flags apply. No test on R, μ(m/q), the parity of the residual, or any of its divisor angles enters E. Then
$$ [P,1_E R]\ge (284687213672395/10^{30}+o(1))M. \tag{1} $$
This is a lower on the **signed sum over all** E, counting m once, not merely a lower on its positive part or on a sign-selected subcell. The coefficient is about 2.85×10^{-16}. It does not prove that every individual R on E is positive, a pure-odd lower, or any positive net lower after all factors outside E are restored.

## Positive actual bank and rowwise comparison

For each qualifying q write u=m/(q∏r_i). Since every prime factor of m/q has angle >a, the short score B_q=Σ_{d|m/q}μ(d)h(x+log_m d) equals h(x). Also
$$ D_q=\mu(m/q)\sum_{f|m/q}\mu(f)(1-h(1-x-\log_m f)),\qquad R=B_q+D_q . $$
These are genuine divisor identities. A row may have two qualifying q, never more. If it has two, then R=h(x_1)+h(x_2) exactly: the quotient after deleting both q is a nonunit (it contains the six tiny bases) of total angle at most 1−2s1+2T<s0, and its full divisor sum vanishes on the unit plateau. The double-q divisors exceed the support. Each single-q family contributes −h(x_i) to Q_h because every further factor exceeds its gap a_i. Thus no division by a worst-case multiplicity is needed:
$$ 1_E R\ge \sum_{q\ {\rm qualifies}}h(x)-\sum_{q\ {\rm qualifies}}(-D_q)_+ \quad\text{pointwise}. $$
For a single qualifying q this is immediate; for two the first sum is R. The count and lower sieve below use labelled q throughout, as this inequality prescribes.

For each actual mark gap a∈[T/2,T] the unordered harmonic weight of the six labels in (a,2a) is Y=(log2)^6/720. The fixed positive gaps ensure genuine positive-power prime boxes; their sloping boundaries depend only on actual x and have zero measure. Applying the original central-prime BV progressions and the lower linear sieve to the true remaining rough quotient, at residual level 4v, is numerically inside the strict root:
$$ x+\sum y_i+4v\le s_1+11T+4v=3124983/6250000=.49999728 . $$
Choose sufficiently small fixed angular/floor collars before taking N large; the real m^v floor can be sandwiched at v±ξ and ξ subsequently decreased as in the positive subfamily note. Distinct real small bases furnish 1/(p−1) roots, and restoring squarefreeness on these fixed positive floors uses the raw large-square count with divisor moments. Prime divisors of N are omitted. The lower for the first sum in units M is
$$ B\ge (\log3/2)\ (Y/v) I_h,\qquad I_h=\int_{T/2}^T h(s_1-a)\frac{da}{s_1-a}. \tag{2} $$
This is the true source-P lower, since e^{−γ}f(4)=log3/2. It is not an estimate for [P+Lχ,...].

## Paying the entire wrong sign of the other term

For real w define the same-row test g_x(w)=1−h(1−x−w), extending h by its natural constant plateaus on the real line. Set Δ_y g(w)=g(w)−g(w+y). On squarefree rows a literal six-label expansion gives
$$ D_q=\sum_{e\mid u}\mu(u/e)\, b_{x,\boldsymbol y}(\log_m e),\qquad b_{x,\boldsymbol y}=\Delta_{y_1}\cdots\Delta_{y_6}g_x. \tag{3} $$
The six tiny prime signs multiply to +1 and μ(u)μ(e)=μ(u/e). The support of b in w is contained in the two bands [1−x−s_j−Σy_i,1−x−s_j] for j=0,1: away from them all arguments lie in a single degree-at-most-five piece. **Keep** all bad rows. Their contribution to (−D_q)_+ is at most the sum of |b(log_m e)| over actual divisors e for which μ(u/e) has the *adverse* sign. This is an inequality for the actual integer, not an assumption of parity independence.

Let V=1−x−Σy_i. On these bands both groups e,u/e are nonempty, with their true total angles w and v′=V−w satisfying w≥1−2s1−12T>2v and v′≥s0−12T>2v. For fixed actual mark angles, choosing a true divisor group among the v-rough prime labels gives ordinary density [ω(w/v)/v] times the ordinary density of the chosen complement parity, times dw. If the latter is even or odd its density is exactly
$$ \tfrac12\left(\omega(v'/v)/v\ \mp\ \rho(v'/v-1)/v'\right). $$
For completeness the density sum over all unordered true prime-product ranks at group angle z is U(z)=ω(z/v)/v; its alternating even-minus-odd sum is D(z)=−ρ(z/v−1)/z. Adding or removing a genuine labelled prime by multiplying the simplex density by z=Σangles gives zU=1+∫_v^{z−v}U, zD=−1−∫_v^{z−v}D for z≥v, hence the two delay recurrences with initial U=1/z,D=−1/z on [v,2v]. Each group factorial arises from the single true product, not an independent draw. The elementary bounds 0≤ρ≤1 and ω≤c=.568 on [2,∞) show the full adverse two-group density is at most
$$ \frac{c(c+.00026)}{2v^2}, $$
because v/(s0−12T)<.00026. The classical fixed-rank positive product upper for P costs at most four times **this** ordinary integral. It comes from true positive-floor product BV below θ<.5 and the upper linear sieve on the actual central prime (cut at .22, giving 2/θ, then θ↑.5). This proof applies to the two positive score families b^+ and b^− with the respective adverse complement ranks; b itself is smooth in each real angular piece, and no boundary of a sign mask is needed by using positive/negative parts. No above-half stride q·e is tested on the prime.

There is a useful absolute budget on the sixth difference **integrated** across the whole real w-axis:
$$ \int |b_{x,\boldsymbol y}(w)|\,dw\le
 \frac{480}{\delta^3}y_1y_2y_3y_4+
 \frac{1440}{\delta^4}y_1\cdots y_5+
 \frac{1440}{\delta^5}y_1\cdots y_6 . \tag{4} $$
The indices here may be in any order; when integrating unordered labels use their symmetric average over all orders. Each of the two knots of the extended quintic contributes truncated powers of degrees 3,4,5 with absolute coefficients 10/δ³,15/δ⁴,6/δ⁵. Translation, reflection and an added global polynomial do not change this bound. For j=3,4,5 the (j+1)-st distributional derivative of (w)_+^j is j! times the unit point mass. Convolving with the j+1 step intervals gives an L1 bound j! times their length product; each of the remaining 5−j differences multiplies L1 norm by at most two. Summing the three terms at both knots gives exactly (4). This sharper pricing integrates the genuine magnitude of all potentially wrong-sign rows, not merely the indicator of a knot crossing.

At fixed gap a, the normalized arithmetic mean of each of the independent six harmonic integration variables in (a,2a) is m_a=a/log2. Symmetrizing (4), set
$$ L_a=480m_a^4/\delta^3+1440m_a^5/\delta^4+1440m_a^6/\delta^5. $$
The preceding classical four upper, genuine divisor grouping and (4) now give the **entire** adverse debit
$$ A\le \frac{2c(c+.00026)Y}{v^2}\int_{T/2}^{T}L_a\,\frac{da}{s_1-a} \quad\text{in units }M. \tag{5} $$
This signs the group of a true divisor only for an upper price and makes no assertion that primes hit the two parities equally. There is no remainder affiliated with a knot left over inside E.

## Numerical comparison and scope

In (2) use 1/(s1−a)≥1/s1 and h(s1−a)=10(a/δ)^3−15(a/δ)^4+6(a/δ)^5, nonnegative on the actual interval. In (5) use 1/(s1−a)≤1/(s1−T). All resulting integrals are elementary powers over [T/2,T]. A rational companion encloses log2 and log3 by a positive atanh series with its explicit geometric tail; it gives B≥1369125377769395/10^30, A≤1084438164097000/10^30, and B−A≥284687213672395/10^30 using the unrounded pair. This proves (1). The partner remains a composite with a prescribed prime mark and six genuinely tiny labels, plus a v-rough remaining word of unspecified actual parity. This whole-bank sign is distinct from the larger sign-selected subfamilies and does not price the rest of the fixed-target signed residual or establish 1+1.