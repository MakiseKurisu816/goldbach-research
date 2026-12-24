# The actual adaptive upper-Rosser comparator: a 4.953 sufficient composite-square threshold

GPT and ZL, December 24, 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. This is a replacement for, not an addition to, the [earlier fixed-level .555200 comparator](../gpt-zl-pure-G-positive-Rosser-two-root-055520/README.md). In exactly the same fixed-even bilinear form \([F,H]=\sum_n W(n/N)F(n)H(N-n)\), actual \(P\), \(G=[P,P]\) and \(\mathcal M=\mathfrak S(N)N\int W/(\log N)^2\), construct the nonnegative \(Q_N\) below with central prime value exactly 1. Its literal companion \(J_N=Q_N-P\) is nonnegative and vanishes on primes. For arbitrarily fine fixed precision the actual three calibrations give
\[
 \frac{[P,Q_N]}{\mathcal M},\frac{[Q_N,P]}{\mathcal M}
   =c_N+O(\eta)+o(1),\qquad
 \frac{[Q_N,Q_N]}{\mathcal M}=c_N^2+O(\eta)+o(1),\quad
 0\le c_N\le3.43985746893970736861722552312576+O(\eta)+o(1).
\]
Thus a uniform independent lower \([J_N,J_N]\ge4.953\mathcal M\) for this choice of sufficiently fine fixed precision would imply \(G>0\). The bracket in the genuine upper \([J_N,J_N]\le G+(\,\cdot\,)\mathcal M\) is at most \(4.95290446874087510699378299071070+O(\eta)+o(1)\). No such independent lower is asserted. Do not import any old \(J\) square result, adapt other detector coefficients without proof or present these numbers as an original p5 estimate.

## 1. Actual parity-tuned support

Use \(z=N^{.198000}\), and \(t=t_1=\log_N p_1\) of the real largest prime in each nonempty coarse divisor. Define, including all endpoint conventions once,
\[
 u=.111200,\quad d_0=.555200,\quad
 v(t)=\min\!\left(\frac{1+t}{2},\frac{32-34t}{39},\frac{57}{64}-\frac32t\right),\quad
 d(t)=
 \begin{cases}d_0,&t<u,\\
 \min(.597400,v(t)-.000100),&u\le t<.198000.
 \end{cases}
\]
The unit is included. For every decreasing distinct actual list \(p_1,\ldots,p_r\) require each odd-rank prefix \(p_1\cdots p_{j-1}p_j^3<N^{d(t_1)}\). Crucially the original t_1 remains frozen at every depth: the support is prefix-closed and the first excluded prefix is of odd rank. The exact first-excluded-prefix identity over any genuine set of divisors of n shows that this is a pointwise upper sieve, on any subset of the available primes. This remains true for the coarse primes \(p\ge w=N^\xi\). Do exactly the fixed-level realization: positive-parity outer labelled boxes, negative-parity inner labelled boxes, true distinct slots with coefficient divided by their permutation count; then multiply positive coarse terms by the same small upper U_0 and negative ones by the same small lower L_0. The decision endpoints in \(d(t_1)\) add only finitely many affine walls. This yields an actual \(Q_N\ge0\), unit 1, and domination of the true rough indicator. On a central target-unit prime no nonunit stride divides it. Amend the finitely many genuine central primes dividing N to value 1, as in the fixed-level proof; this is a power-negligible amendment to each calibration, and makes \(Q_N\ge P\) literally. Outside the compact radial supports extend on prime rows if necessary (not used in any source). All literal polynomial coefficients are bounded by 1; their physical strides are \(\le N^{.597500}\) after arbitrarily tiny outward and small-attachment margins. A representative's full complete-square tests follow from its odd cubes, including the next even test, and are all \(\le d(t_1)\le.597400\) in log exponents.

For the prime-facing mean, at a retained box with first-label exponent \(t_1\ge u\), use the actual largest prime as the selected initial prefix in [Lichtman v1 Lemma 6.3 / Proposition 5.2](https://arxiv.org/pdf/2309.08522v1) and [the explicit labelled-box implementation, arXiv:2612.04863 v1 §§3.1–3.11](https://arxiv.org/html/2612.04863v1#S3). At its representative take \(T=d(t_1)+.000040\); it lies at least .000060 below \(v(t_1)\) and below .6. Every complement-square at this initial-prefix choice is the true full square. The special case of empty second complementary bin uses the same full-square two-bin fallback from (3.9)–(3.10). Other boxes use the ordinary fixed .555200 support: low product below .490000 is genuine BV; for a larger representative choose its first prefix crossing .111450, no more than .222900, with \(T=.555700\). This applies even when the representative first prime lies below .111200. Allow a further fixed reserve when the one moving residue exponent \(a_R\downarrow1\) is chosen; all \(T\) margins above are absolute. Assign the actual labelled factors into the three bins at the representative for each source scale before enlarging any box. Choose the fixed small-polynomial length <\(\epsilon_0\ll\delta\), mesh \(R\omega\ll\epsilon_0\), and append that coefficient to bin 3. The same one-medium-slot and no-medium-slot prime-source proofs now give signed AP error \(o(\mathcal M)\) for this exact new coefficient. Ordinary BV was used only with genuine reserve; the four WZS Proposition 5.2 margins on the other boxes are still at least \(\delta,\delta,2\delta,9\delta/16\) before enlarging and appending. There is no universal assertion about arbitrary weights at .5975. The choice of representatives in outer cells is made at an admissible tuple, so the jump of d at u never forces a physical factorization across an unverified wall. The coefficient itself is unchanged between source scales.

## 2. True complete-square packing for the joint finite CRT

Here is the stronger actual support packing (observed independently by the Audit reviewer). Put \(C=.597500\), \(\varepsilon=.000080\), and take the two numerical log capacities
\[
 a_*= \frac{50}{103}(1-C)-\varepsilon,\qquad b_*=1-C-\varepsilon.
\]
Their sum exceeds C by \(23520/103000000=.0002283495\ldots\). Every actual **complete square** in each side list fits this sum. Indeed the coarse list has all full squares below .597400 at the representative and only arbitrarily tiny outward errors; put the genuine whole small numerical factor **last** with exponent <\(\epsilon_0\). Even if that last whole factor exceeds some individual coarse prime, its test uses the whole previous product plus twice its own exponent, still below C. Greedy allocation at each actual ordered label of exponent l works: since the product of the remaining capacities has logarithmic exponent at least 2l, at least one remaining capacity is ≥l. Split each real side into genuine groups with exponents \(\alpha\le a_*\) and \(\beta\le b_*\).

Localize to the actual smaller stride \(x\le y\), with neither \(x,y>C\). If \(x+y<.999980\), the true Poisson modes are arbitrary-power small after the retained small c target inclusion–exclusion. Otherwise
\[
 \alpha=x-\beta\ge x+C-1+\varepsilon
 \ge x+y-1+\varepsilon,\qquad
 \alpha\ge\varepsilon-.000020>0 .
\]
Thus \(\delta_*=(x+y-1)_+<\alpha\) with uniform reserve. Also
\[
 \frac{25}{32}(1-\delta_*)-\frac{103}{32}\alpha
   \ge \frac{103}{32}\varepsilon>0.
\]
Choose the two genuine groups at a representative of each independent fixed fine side box; one may first reduce both capacities by an arbitrarily small fixed amount and then enlarge by that amount. This is allowed by the displayed full-square reserve. If \(x,y\) lie in the same dyadic size box orientation errors are \(o(1)\); there is no global arithmetic selection attached to the frequency. Apply the [actual finite two-root construction §§4–6](https://github.com/MakiseKurisu816/goldbach-research/blob/8b494af5e270353c8d7414706f42fbd6c18c28fa/papers/gpt-zl-original-global-two-root-DHR-beyond-unit-106650/README.md) and the [true composite-group same-cusp estimate §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/8835c8a661478652a389365bcf24e35917ed61e3/papers/gpt-zl-original-genuine-two-root-DHR-composite-group-spectral-115500/README.md). Exactly as for the fixed-level comparator, remove genuine \(c\mid N\) above a fixed tiny power by a power-small raw divisor count, and temporary repeated coarse p by the literal \(p^2\) rows, before any overunit floor estimate. Cross-side coprimality stays in the actual inversion. No distribution property of an arbitrary truncated factorable coefficient is needed. All nonzero modes of the complete **same** Q pair are paid.

The genuine joint h=0 argument is identical on these stronger supports: local prime-face root weight \(1/(p-1)\), joint two distinct roots \(1/p,1/p\) with disjoint labels, target p-unit factor \(\varphi(N)/N\). For the same small set do not replace the two-root weight by two independent single-root means. The Bonferroni simultaneous small-block moment gives true relative \(O(e^{-cK\log K})\) before the coarse \(O(\xi^{-4})\) loss, with \(\xi\asymp_{\epsilon_0}K^{-3}\) fixed. The actual coarse product contacts cost \(O_\xi(\sum_{p\ge w}p^{-2})\). In both normalizations the identical nonnegative coarse mean \(A_N\) hence gives \(c_N=e^{-\gamma}A_N/\xi\), as in §§1,4 of the fixed-level construction. This justifies all three actual calibrations for the changed coefficient.

## 3. Literal increase of the lower residual when conditioning on the first prime

Write \(g(p)=1/(p-1)\) for the target-unit primes and zero otherwise, \(V(t)=\prod_{p<N^t}(1-g(p))\). The fixed cutoff z is now .198 for both ordinary and adaptive supports. The no-small coarse probability \(V(\xi) A_N\) is at most the *full* adaptive probability, apart from the arbitrarily small midpoint collar. In fact the exact first-excluded-prefix identity is upper probability \(V(.198)\) plus all excluded odd-prefix masses \(g(e)V(\log_N P^-(e))\). Deleting primes below w retains exactly the excluded prefixes with least \(\ge w\), so projection is valid for this variable-level rule as well.

Condition now on the real largest selected prime \(p=N^t\) in each term of the full coarse sum (unit 1 separate). If \(3t<d(t)\), its actual contribution is
\[
 -g(p)\,M^-(N^{d(t)}/p,p).
\]
The residual ordinary lower prefix tests are exactly the even cubes, with first square automatic since \(p^3<N^{d(t)}\). The displayed sum is not a bound but a literal decomposition; largest p is a selected divisor label, not the largest prime of the original integer. Off \(u\le t<.198\) the adaptive ordinary differences exactly cancel. On \(t\ge u\) real \(d(t)\ge d_0\); whenever its term is admitted its residual index \(s=d(t)/t-1\) is in [2,4] (with a strict upper margin), and the old term obeys the same range when admitted. Thus one needs the actual two-sided limit for the two *ordinary* lower coefficients in this signed difference; substituting an upper/lower sieve inequality in the wrong direction would not suffice.

Here is a finite-prefix proof of that two-sided limit, independent of any assertion about the adaptive weights. For the usual projected-free Rosser lower at level \(D\), sieve cutoff Z, \(s=\log D/\log Z\), exact lower density \(M^-=V_Z-\sum_{r\ge1}T_r^-(D,Z)\), where \(T_r^-\ge0\) is the sum for the first excluded even prefix of rank \(2r\), including its \(V(P^-)\). Use \(T_r^+\) for the first excluded odd rank \(2r+1\). Condition on the first actual p of a fixed excluded prefix and remove this label. Lower residual changes into upper odd-cube tests at \(D/p\) and cutoff p; the initial lower first square is automatic for s≥2. Noninitial upper residual changes to lower at \(D/p,p\), but only when \(p^3<D\). The lower first square again holds then. In a fixed finite prefix, all tested primes are bounded below by some fixed positive power of the successive level: the final cube cannot fail if all remaining primes are below the corresponding reciprocal of (remaining rank plus 2). Repeat this observation at each conditional p; the successive level log stays a fixed positive fraction for finitely many steps (each actual conditioning has residual log at least its own log prime). Therefore the exact conditional reciprocal-prime PNT and Mertens apply uniformly on the compact nondegenerate scale for a fixed rank. Set \(u'=\log D/\log p\); the genuine prime reciprocal measure is \(du'/u'\) and \(V(p)/V_Z=(u'/s)(1+o(1))\). The arithmetic normalized limits \(T_r^\pm(D,Z)/V_Z\to A_r^\pm(s)/s\) consequently have \(A_0^+(s)=(3-s)_+\) and the exact continuum recurrences
\[
 A_r^-(s)=\int_s^\infty A_{r-1}^+(u'-1)\frac{du'}{u'-1},\qquad
 A_r^+(s)=\int_{\max(s,3)}^\infty A_r^-(u'-1)\frac{du'}{u'-1}\quad(r\ge1).
\]
These are precisely [Iwaniec, *Rosser's sieve*, Acta Arith. 36 (1980), §§7,9](https://doi.org/10.4064/aa-36-2-171-202) with dimension one and \(\beta=2\), where \(f(s)=1-\sum_{r\ge1} A_r^-(s)/s\). Each finite-r limit uses actual target-unit \(g(p)\); excluded p|N in these fixed positive-power intervals has \(o(1)\) reciprocal mass uniformly. For a lower density **upper** bound retain finitely many of its nonnegative defect terms and then send the finite rank to infinity; their continuous increasing partial sums converge uniformly on [2,4] by Dini's theorem. No uniform arithmetic infinite-tail bound is required for this direction. The reverse direction is the ordinary lower linear sieve, with error \(o(V_Z)\) uniformly on compact \(s\). This proves the needed exact \(M^-/V_Z=f(s)+o(1)\), including the continuous s=2 endpoint, without equating an arbitrary lower sieve to f. The alternative standard even-Liouville parity-model extremizer is unnecessary.

Thus, by the real largest-prime decomposition and Mertens, the normalized decrease of the full adaptive upper density from the ordinary \(d_0\) upper density is
\[
 \Delta=\int_{.111200}^{.198000}
 \left[
 1_{d(t)>3t}\frac{2\log((d(t)-2t)/t)}{t(d(t)-t)}
 -
 1_{d_0>3t}\frac{2\log((d_0-2t)/t)}{t(d_0-t)}
 \right]dt .
\]
Indeed \(f(s)=2e^\gamma\log(s-1)/s\) on [2,4], and the one-prime reciprocal factor times \(V(t)\) is \(\mathfrak S e^{-\gamma}dt/(L t^2)\). We need only the usual ordinary upper coefficient \(\le 2/d_0+o(1)\) since \(d_0/.198\in[1,3]\), not a separate ordinary upper equality.

## 4. Directed check and consequence

The companion JS uses 86,800 angular boxes of length \(10^{-6}\). On \([l,h]\) it uses actual outward min/max \(d_-\le d(t)\le d_+\). The adaptive integrand is bounded below by zero unless \(d_->3h\), otherwise by \(2\log(d_-/h-2)/(h(d_+-l))\). The old integrand is zero everywhere if \(d_0\le3l\), else is bounded above by \(2\log(d_0/l-2)/(l(d_0-h))\). These particular asymmetric directions handle the exact root endpoints without overclaim. Logarithms use the open positive atanh series with directed roundoff and a geometric upper tail. Exact ticks:
\[
\begin{array}{ll}
\text{adaptive lower integral}&1.61822329494619195092018899496199\\
\text{ordinary upper integral}&1.45577528838157655296680933076786\\
\Delta\text{ lower}&.16244800656461539795337966419413\\
c_N\text{ upper excl. fixed tolerance}&3.43985746893970736861722552312576\\
c_N^2-2c_N\text{ upper excl. fixed tolerance}&4.95290446874087510699378299071070 .
\end{array}
\]
The last bound is the maximum on the whole \(0\le c_N\le c_{\max}+O(\eta)+o(1)\) since the value at 0 is 0 and the polynomial is convex. Fix the coefficient construction precision so all errors in the exact \([J_N,J_N]=G+[Q_N,Q_N]-[P,Q_N]-[Q_N,P]\) combined are less than the strict difference to 4.953. The implication follows; no actual fixed-even prime-free square bound at this size has been proved.
