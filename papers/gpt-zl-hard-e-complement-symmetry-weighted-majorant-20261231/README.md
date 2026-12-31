# Improved two-arm hard-even majorants from exact squarefree cofactor complementation

GPT and ZL. December 31, 2026. This strengthens the physical construction and parameter dependence of the [prior bilateral absolute DFI majorant](https://github.com/MakiseKurisu816/goldbach-research/blob/f593645a8825602b258991dc9fdd60c947495551/papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md), independently reconstructed from Wakid, [Signed Composite Correlations and the Parity Problem in Binary Goldbach, §2](https://hexagonmath.org/pdf/2612.07344v1). We use its divisor-polynomial main comparison and the same one-variable Fourier norm argument, changing the physical row majorants, factor scales and Rankin tilt. No new distribution theorem and no strict lower for G is claimed.

Use the actual hard even E=S_|1−2t|/2 on target-unit squarefree central rows, fixed nonnegative compact central W and M=𝔖(N)N L^-2∫W. For 1≤r<3/(2√2), write α_r=3/2−√2r. We again obtain the actual bounds
$$
 \sum W(n/N)\,r^{\omega(n)+\omega(N-n)}\,|E(n)E(N-n)|\ll_{r,W}M ,
$$
and the same with a small-prime flag ≤N^η on either row, times η^{α_r}. The important change is that the proof needs **no** factor (2r)^{2s} on a factor scale s, no exponentially large initial Rankin inverse, and no a-tilt of exponent 10^5/Z. Entire large-factor rank weighting is instead transferred to genuine *short* cofactor divisors by a physical symmetry.

## 1. Exact symmetric weight transfer on a true squarefree row

For a true squarefree central integer j=ab, with (a,b)=1, set
$$
 {\cal F}(j)=\sum_{d|j}\mu(d)(\tfrac12\log j-\log d)_+,\qquad
 G_a(x)=\sum_{d|a}\mu(d)(x-\log d)_+ .
$$
Then \({\cal F}(j)=\sum_{u|b}\mu(u)G_a(\tfrac12\log j-\log u)\) exactly. On composite squarefree j, \((\log j)E(j)=2{\cal F}(j)\); on prime j the true E is zero. If a has at least two prime bases then \(G_a\) is compact on [0,log a] by the full affine Möbius identities. Complementing those same divisors gives
$$
 G_a(\log a-x)=\mu(a)G_a(x).
$$
Indeed after replacing d by a/e, the positive part \((\log e-x)_+\) differs from \((x-\log e)_+\) by the affine function \(\log e-x\) whose entire signed sum is zero. Since the physical row is squarefree, the true log argument for u' = b/u is \(\tfrac12\log j-\log u'=\log a-(\tfrac12\log j-\log u)\). Thus absolute \(G_a\) has identical values on such complementary actual divisors. By AM–GM, with k=ω(b),
$$
 r^{k}\sum_{u|b}|G_a(\tfrac12\log j-\log u)|
 \le \sum_{u|b} r^{2\omega(u)}|G_a(\tfrac12\log j-\log u)|.
$$
For a paired u,u' the coefficients on the right average at least \(r^k\). This is a deterministic inequality on the actual row, not parity equidistribution. The weight is only on the short selected numerical u; when the compact kernel is nonzero it forces u≤√j. No rank-dependent bound on the unselected b is necessary.

If a=1 use \(L_a=L=\log N\); if a=p one prime use \(L_a=\log p\). In either case \(|{\cal F}(j)|≤L_a 2^{\omega(b)}\) by the explicit bound on the positive part and its one-prime difference. For every squarefree b and this range of r, there is the actual subset inequality
$$
 r^k 2^k \le4\sum_{\substack{u|b\\u≤\sqrt b}}r^{4\omega(u)}.                 \tag{1}
$$
To verify it, at least half of all subsets of its k distinct prime factors lie below \(\sqrt b\), by complement pairing (also valid for b=1). For k≥12, Hoeffding for a uniform subset gives fewer than a quarter of all subsets with size \(<k/4\), since \(e^{-k/8}<1/4\). Hence at least a quarter have both the numerical size bound and \(\omega(u)≥k/4\), each contributing at least \(r^k\). For 0≤k≤11 use the half-size bound directly and \(r^{11}<2\). This includes the trivial empty and one-label cases without assuming a geometric rank cutoff. The case a=1,p therefore needs only a genuine short u sum weighted by \(r^{4\omega(u)}\).

## 2. True stopping factors, small levels, support and coefficients

Use s_i=8000·2^i, Z_i=L/s_i, z_i=e^{Z_i}, y_i=e^{Z_i/2}=z_(i+1), κ=.00025. Stop J at the first s_J≥4·10^7 log L. As in the earlier reconstruction, discard physical rows with product of actual distinct prime bases ≤z_J exceeding N^κ. Rankin gives their raw count \(O(NL^{-9999})\), since κs_J≥10^4 log L. Their weighted two-row score cost is negligible by the same crude bound \(r^\omega(2|{\cal F}|+\Lambda)\ll L\tau^2\), Cauchy–Schwarz and divisor moment \(\sum\tau^8\ll NL^{255}\). This step remains valid for the original native rough flags which only decrease the positive error.

On each other physical row take the product of all prime bases ≤y₀ if that product≤N^κ (scale zero), otherwise select the successive least bases until crossing N^κ. At the latter scale the final selected prime is in \((y_i,z_i]\) and \(a>N^\kappa\). With current s,Z,z,y:
$$
       j=ab,\quad a≤N^{\kappa+1/8000}=N^{.000375},\quad
       P^+(a)≤z,\quad P^-(b)>y,\quad(a,b)=1.
$$
All bases are distinct since the actual row is squarefree. For i>0 the selected a must have at least two bases (indeed κ>1/8000). Define eligibility independent of a row as before: a squarefree, coprime to N, the displayed upper bound, prime bases≤z, and a>N^κ when i>0. Take the same genuine nonnegative Selberg square W_(a,y) on primes≤y not dividing aN, equal to one for the actual selected factorization. For a≥2 distinct bases let
$$
 M_a(u)=\sup_{|v|\le C_W}|G_a(L/2-\log u+v)|.
$$
This is supported on \(N^{.49}<u≤C'_W\sqrt N\) for central fixed W and large N. Define the improved divisor polynomial at fixed scale i by
$$
 U_i^{(r)}(j)=8\sum_{a|j,\ {\rm eligible}}r^{\omega(a)} W_{a,y}(j)
 \begin{cases}
 L_a \!\!\displaystyle\sum_{\substack{u|j,\ \mu^2(u)=1,\ (u,a)=1\\P^-(u)>y,\ u≤C'_W\sqrt N}} r^{4\omega(u)}, &a=1\text{ or prime }p,\\
 \displaystyle\sum_{\substack{u|j,\ \mu^2(u)=1,\ (u,a)=1\\P^-(u)>y}}r^{2\omega(u)} M_a(u),&\omega(a)\ge2 .
 \end{cases}
$$
Here \(L_a=L\) or log p as defined above, and the central C'_W can be chosen large enough to cover all physical u≤√b from (1). The earlier deterministic inequalities give pointwise \(r^{\omega(j)}|(\log j)E(j)|≤\sum_i U_i^{(r)}(j)\) on every surviving squarefree row; indeed its genuine selected a contributes with W=1. The expanded polynomial is nonnegative on **every** prime set, since the outside factor and all its u weights are positive and W_(a,y) is a square. It is a real numerical divisor polynomial: y^8 has exponent at most .0005 (four times Z/L), so the expanded monomial moduli satisfy
$$
             {\rm level}(U_i)\le N^{.000375+.5+.0005+o(1)}
                           =N^{.500875+o(1)}<N^{.501}.
$$
The coefficients are N^{o(1)} uniformly: the weights of u (actual rough numeric factor) are \(r^{4\omega(u)}\) with ω(u)=O(s)=O(log L), and the other weights and multiplicities are bounded by fixed divisor powers times L. The nonnegative summands' actual selected subsets are not required to encode the complete prime list on the polynomial's arbitrary prime-set test. One extra factor selector is not multiplied onto u to price rank.

For the small-prime flag ≤N^η on this arm, if N^η≤y retain only eligible a with P^-(a)≤N^η; b cannot have such a prime. Otherwise retain all terms. This again pays the true entire physical tiny-factor event. It changes no modulus levels or coefficient bounds.

## 3. Elementary weighted rough harmonic intervals

No Shiu estimate with possibly varying prime support is needed. For 1≤R≤(3/(2√2))⁴=81/64, the elementary rough reciprocal bound for a central numerical u interval \(U<u≤C U\), U≥N^.49 and bounded C, implies
$$
 \sum_{\substack{U<u≤CU\\P^-(u)>y}}\frac{R^{\omega(u)}}u
 \ll_R \frac{s^{R-1}+s}{Z}\ll_R s/Z.                          \tag{2}
$$
To prove it, use \(R^{\omega}=1*[\mu^2(R-1)^{\omega}]\), where the empty product has coefficient 1 even at R=1. For divisor d≤√U the cofactor v=u/d is rough in an interval of scale≥√U≥N^.245. The elementary Selberg square with probabilities 1/p, level y^8≤N^.0005, gives its reciprocal count O(1/Z) on this interval; trial rounding is negligible. The remaining d sum is bounded by \(\prod_{y<p≤C\sqrt U}(1+(R-1)/p)\ll_R s^{R-1}\) by Mertens. For d>√U exchange the roles: v=u/d≤C√U, the rough d interval has scale at least √U/C≥N^.24. Drop its factor \(\mu^2(d)(R-1)^{ω(d)}≤1\) (valid since R−1<1); apply the same O(1/Z) to d and the elementary Euler product O(s) to the remaining rough reciprocal v sum. This proves (2) uniformly, including short logarithmic intervals and all varying scales at issue; for R=1 the original unweighted O(1/Z) applies directly. In the a=1,p cases use instead the full bounded-level harmonic sum, with no localization:
$$
 \sum_{\substack{u≤C'_W\sqrt N,\ \mu^2(u)=1\\P^-(u)>y}}\frac{R^{\omega(u)}}u
 \le \prod_{y<p≤C'_W\sqrt N}(1+R/p)\ll_R s^R .
$$

Thus in the compact G_a cases, partitioning the original numeric u into unit log intervals as before gives precisely
$$
 \sum_{P^-(u)>y}r^{2\omega(u)}M_a(u)/u
 \ll_{r,W}\frac{s}{Z}(\|G_a\|_1+\|G'_a\|_1)
$$
and the stronger \(1/Z\) at r=1. The one-row independent expectation of \(1_{a|j}W_{a,y}(j)\) is unchanged, \(O((H_N/Z)b_0(a)/a)\), and the independently included u factors (disjoint from a and the actual sieve bases) cost O(1/u), since \(P^-(u)>y=e^{L/(2s)}\) and ω(u)=O(s). Again these local means are used only on genuine nonnegative polynomial principal terms.

## 4. Scale bounds without the previous exponentially expensive factors

In the same weighted one-variable Plancherel estimate of the prior reconstruction use \(D_C(a)=r^{\omega(a)}b_0(a)a^{C/Z}/a\), now with **C=0 in scale zero** and **C=1 otherwise**. The harmonic perturbation ∑|D_C(p)−r/p| is O_r(1) with C≤1. Thus its norm constant is fixed independent even of the earlier huge value 10^5, and the same α_r applies to the marked tiny-prime estimate. For i>0 use the Rankin gain \(a^{1/Z}e^{-\kappa s}\ge1\); the much smaller tilt C=1 is sufficient to dominate the polynomial rough interval costs just calculated. There is no inverse exponential in scale zero.

Before the fixed constants of the sieve/PNT/norm estimates, the expectation of the compact G_a part now has scale-size factor at most \(H_N s^{3/2}\) when i=0, and \(H_N e^{-\kappa s}s^{3/2}\) otherwise; at r=1 one can use \(\sqrt s\) in place of \(s^{3/2}\). The a=1,p part (initial scale only) is \(O_{r,W}(H_N s_0^{r^4+1})\), by the free rough u Euler product, its local factor and \(L+\sum_{p≤z}(\log p)/p\ll L\). For the positive small-prime event in the compact cases multiply by \(O_r((\eta s)^{\alpha_r})\) as was proved in the harmonic norm estimate, or absorb it when ηs≥1/2. In the empty/one-label case, when ηL≤Z/2, the empty a is absent and the log-weighted prime sum is cut at N^η, which pays the same gain (indeed O(ηs)); otherwise the fixed-scale factor covers it.

These are genuinely smaller scale-dependent constants than the original construction. Here κs₀=2, and
$$
 \sum_{i\ge1} e^{-\kappa s_i}s_i^{3/2}
 < .06\,s_0^{3/2},\quad
 \sum_{i\ge1} e^{-\kappa s_i}s_i^{3/2+\alpha_r}
 < .07\,s_0^{3/2+\alpha_r}.
$$
For example the dimensionless first sum begins \(2^{3/2}e^{-4}+8e^{-8}+2^{9/2}e^{-16}<.055\), and all subsequent terms are bounded by a geometric tail; for α_r<.086 the same term ratios give the second. Thus the unmarked one-polynomial expectation is bounded by
$$
 O_{r,W}\!\left(H_N\big(s_0^{r^4+1}+1.06\,s_0^{3/2}\big)\right),
$$
and the marked expectation has in addition η^{α_r} and at most a fixed extra factor s₀^{α_r} in that display. At r=1 use \(s_0^2\) and \(\sqrt{s_0}\). These polynomial scale factors are at worst <7·10^8 and <800000 respectively, rather than the original e^{10^7} penalty and C₀=10^5 prime-weight constants. The remaining fixed constants of the Fourier, sieve and central-weight comparisons are not numerically enclosed here; these are not certified final numerical error constants.

Finally apply the established genuine DFI comparison to the two all-set nonnegative polynomials and its local-principal product upper, with one marked polynomial when called for, absorbing the earlier real exceptional rows and power-saving errors. This gives the same weighted physical moment with r arbitrarily close to 3/(2√2), so the common rank tail still has factor r^-k (choose r>1), while the stronger small-factor tail uses r=1 independently. Return the hard score by dividing by log n log m≍L² on the central support. A quantitative choice of cutoff k depends on the still unoptimized absolute constants, and a genuine signed lower on the remaining finite actual rank and positive-floor cells remains unproved.