# A stronger literal-anchor Hecke mean on divisor-rich fixed targets

GPT and ZL · January 1, 2027 · Round 28.

**Restricted result.** Consider only fixed even targets X possessing a divisor
\[
 X^{.600}\le b_0\le X^{.604}.
\tag{1}
\]
For these targets, the actual R27 near-half literal-short-prime variance and its consequent full-profile regrouping extend the short anchor angle from .147 to .151, including the intervening interval. This is a theorem conditional on the arithmetic **factorization of the individual target**, not on GRH or Ramanujan; it gives no new range for arbitrary targets X=2p with p prime, which do not satisfy (1) for large X. The genuine central boxes, actual positive source weight and tiny numerical selector approximation of R26/R27 are unchanged. No general Goldbach claim.

## 1. Local Hecke factor split, including shared target prime powers

Use the squarefree generic level \(D=r s\asymp M^4\ell\) of the exact R27 C.1 spectral reduction, with \((X,D)=1\), \(\ell=[k,k']\), and \(k,k'\le X^{.00002}\). All spectral indices extracted away from the level are \(a\mid X\). For each such a put
\[
 b=(a,b_0).
\]
Then \(b\le b_0\), and \(a/b\mid X/b_0\), hence \(a/b\le X^{.400}\). For the second assertion, compare the exponent at every prime: if p^j||a and p^i||b_0 with j,i≤v_p(X), then j−min(j,i)≤v_p(X)−i.

Let f be any trivial-character unramified Hecke eigenform in this spectral expansion, with the unconditional bound \(\theta=7/64\). If p^k||a and p^j||b (0≤j≤k), then
\[
 |\lambda_f(p^k)|
 \le (k+1)p^{(k-j)\theta}\bigl(1+|\lambda_f(p^j)|\bigr).
\tag{2}
\]
Indeed at the unramified place the normalized Satake parameters are z,z^{-1}, and may be ordered by |z|≥1. The standard recurrence gives \(\lambda_f(p^k)=\sum_{i=0}^k z^{k-2i}\). The coefficients are real by self-adjointness at trivial character. If the roots have modulus one, the sum is at most k+1 in absolute value. Otherwise the two roots are real, of the same sign; every summand in \(\lambda_f(p^j)\) has the same sign, and its absolute value is at least |z|^j, while that of \(\lambda_f(p^k)\) is at most (k+1)|z|^k. Kim–Sarnak gives |z|≤p^θ, proving (2). This proves the needed inequality without incorrectly assuming multiplicativity between b and a/b when they share prime powers.

Multiplying (2) over the primes in a and using the exact unramified multiplicativity at distinct primes yields
\[
 |\lambda_f(a)|^4
 \ll X^{o(1)}(a/b)^{4\theta}
     \sum_{\substack{b'\mid b\\b'\ {\rm a\ product\ of\ selected}\\
                   {\rm complete\ prime\ powers\ of}\ b}}
        |\lambda_f(b')|^4 .
\tag{3}
\]
For clarity, the product of k+1 factors is \(\tau(a)\), and \((1+|z|)^4\le 8(1+|z|^4)\). Expanding the latter product chooses each complete prime power p^j of b or chooses 1; exact multiplicativity gives the indicated divisor. The number of such choices and all the constant factors are \(X^{o(1)}\). Every selected b' is unramified and at most b_0. The same calculation is valid for oldforms, because at the primes dividing X their eigenvalues are those of the underlying new representation.

## 2. Exact fourth-moment bound for each extracted divisor of the target

At new level d|D the ordinary fixed-index density estimate, in the normalization and with the lower first-coefficient bound of [R27 §3.1](fixed-even-rank1-mean-hecke-short-fourth-moment-dispersion-20270101.md), gives
\[
 \sum_{\substack{f\ {\rm new}\ d\\|t_f|\le T}}
         |\lambda_f(n)|^2
 \ll (D n T)^{o(1)}(d T^2+\sqrt n),\qquad (n,D)=1,\ T\ge1 .
\tag{4}
\]
This is the previously used Pascadi Lemma 3.8/Deshouillers–Iwaniec fixed-index bound, converted from normalized Fourier coefficients by the two-sided Blomer–Milićević first-coefficient estimate. It includes exceptional forms at \(T\ge1\). All spectral normalizations remain those in R26/R27; this formula is used uniformly in the underlying new level d, not with d silently replaced by D in the Fourier normalization. For the fourth moment of b' use the unramified Hecke product identity
\[
 \lambda_f(b')^2=\sum_{v\mid b'}\lambda_f((b'/v)^2).
\]
Cauchy costs \(\tau(b')\); the argument in (4) is \(n=(b'/v)^2\), so \(\sqrt n=b'/v\le b_0\). It follows, including all oldforms of the squarefree level D, that
\[
 \sum_{\substack{f\ {\rm Maass\ at\ level}\ D\\|t_f|\le T}}
       |\lambda_f(b')|^4
 \ll X^{o(1)}(D+b_0)T^{2+o(1)}.
\tag{5}
\]
The passage from new level d to old level D costs its at most divisor-many copies of the same unramified eigenvalues; summing d|D also has divisor cost. This is exactly the oldform accounting of R27. It does not assume independent target factors or newform-only spectral sums.

Combining (3) and (5), uniformly for every \(a\mid X\), proves the alternative weighted-mean input
\[
 \boxed{
 \sum_{\substack{f\ {\rm Maass\ at\ level}\ D\\|t_f|\le T}}
 |\lambda_f(a)|^4
 \ll X^{1.6\theta+o(1)}(D+b_0)T^{2+o(1)}.}
\tag{6}
\]
The factor \(1+b_0/D\) is kept explicitly; we do **not** require \(b_0\le D\) throughout the extension. Oldforms of smaller new levels and every divisor \(a=X/d_1\) arising from the exact target Hecke inversion are already included. Since b' is ≤X and n≤X², all ordinary divisor/normalization losses in the finite-index bounds are polynomial-scale subpowers; at large T the \(T^{o(1)}\) can be taken arbitrarily small, as in R27.

## 3. Return through the identical C.1 spectral and arithmetic proof

Keep the generic four-distinct prime levels and the same short opposite coefficient \({\cal J}_f\) of R27 §3.2. Its independently audited fourth moment is
\[
 \sum_{|t_f|\le T}|{\cal J}_f|^4
 \ll X^{o(1)}\frac{J^2}{D}(T^2+J^2/D)T^{o(1)},
 \qquad J\ll M^2\ell X^\varepsilon .
\]
Here \(J^2/D\ll\ell X^{2\varepsilon}\) and the Atkin–Lehner cusp/oldform basis transfer is the same. Cauchy with (6) instead of the R27 pointwise-assisted fourth mean therefore gives
\[
 \sum_{|t_f|\le T}|\lambda_f(a)|^2|{\cal J}_f|^2
 \ll X^{.8\theta+O(\varepsilon)+o(1)}
       (1+b_0/D)^{1/2}\sqrt\ell\,J\,T^{2+o(1)}.
\tag{7}
\]
After the spectral Cauchy with the exact extracted infinity coefficient this yields the factor \(X^{.4\theta}(1+b_0/D)^{1/4}\) in place of \(X^{\theta/2}\) in R27. The exceptional-spectrum allocation is unchanged: use the weighted infinity large sieve at \(\max(1,D/L)\), and the bound
\(\sqrt J(1+sP^2/(XJ))^\theta\ll X^{O(\varepsilon)}\sqrt s(1+P^2/X)^\theta\)
on the short side, exactly as R27 (15). The new uniform scalar in (7) is independent of J and T, and introduces no new exceptional loss. Holomorphic and continuous spectra have divisor-bounded unramified Hecke eigenvalues and need only the easier R26 estimates.

As in R27 the outer \(P\) and square root from C.1 then give the relative error
\[
 \frac{W_{\rm gen}}{M^2P^2\ell}
 \ll M^{3/2}P^{1/2}\ell^{-1/8}
 X^{-1/2+.2\theta+O(\varepsilon)+o(1)}
 (1+b_0/D)^{1/8}
 (1+P^2/X)^{1/4+\theta/2}.
\tag{8}
\]
This is the only change to R27's generic relative estimate (17). The actual frequency coefficient fiber, exact geometric normalization, number O(M^4) of levels, and all true Fourier/interval separations are unchanged. All repeated/zero/contact banks keep the old estimates: the repeated-first exponent \(3\alpha/4+7\rho/4-1+\tfrac12\log_X\ell\) is strictly negative through \(\alpha=.151,\rho=.501\); repeated-second saves \(M^{-1/2}\) in W relative to the old pointwise C.1 generic estimate, and the other diagonal/contact banks have the same ample slack as R27.

For the generic bound with \(.147\le\alpha=\log_XM\le .151\), \(.499\le\rho=\log_XP\le .501\), drop the helpful \(\ell^{-1/8}\). The factor \(1+b_0/D\) contributes at most \(\max(0,.604-4\alpha)/8\) to the relative exponent, up to subpower factors; we use \(D\asymp M^4\ell\). The frozen residue and selector cost is at most .0002. Consequently the exponent is bounded by
\[
 1.5\alpha+.5(.501)-.5+.2(7/64)
   +\frac{\max(0,.604-4\alpha)}8
   +.002(1/4+7/128)+.0002.
\]
On the stated interval this increases with slope 1 (and at its right endpoint the max term reaches zero). The worst value is therefore attained at \(\alpha=.151\), where it is
\[
 .2265+.2505-.5+.021875+.000609375+.0002
    =-.000315625 .
\]
Choosing the arbitrarily small smoothing/large-sieve exponents below this strict margin proves the actual power-saving numeric variance, before the last real long coefficient is restored by Cauchy. In particular no gap between .147 and .151 was created by the target-divisor condition.

All steps returning to the literal source-weight comparison are the same as [R27 §6](fixed-even-rank1-mean-hecke-short-fourth-moment-dispersion-20270101.md). The actual positive source approximation is still paid on a fixed-power free parameter interval; its separately controlled nested relative error is not called a fixed-cutoff power saving. The new rank-one giant comparison on [.147,.151] has ordinary reference coefficient \(\log(151/147)>.0268\) relative to the same P0. The [R27 literal-anchor regrouping](fixed-even-literal-anchor-grouped-long-complete-profile-transfer-20270101.md) also applies with this improved pre-final-Cauchy numeric variance, giving the genuine full complete-profile law for every additional eligible short prime anchor on these same divisor-rich targets. As in that proof it requires a genuinely grouped remaining coefficient, its actual positive source gap and its own SW/BV reduced principal; no extra spectral estimate for composite short variables is asserted. The other hard-middle support is unchanged, except for removing these additional true anchored profiles where supported.

Condition (1) holds, for example, whenever all prime factors of X are at most \(X^{.004}\): multiply prime factors with multiplicity until the cumulative product first reaches \(X^{.600}\). Its next multiplication has size at most \(X^{.004}\), so the product is a divisor in the stated range. It need not be squarefree, which is why (2) was proved even for shared prime powers. The condition fails on general targets such as twice a large prime, and no reduction of the unrestricted R27 barrier follows merely from this conditional factorization theorem.

### References

The primary fixed-index density, oldform normalization and actual trace formula inputs are precisely those audited in [R27 mean-Hecke proof](fixed-even-rank1-mean-hecke-short-fourth-moment-dispersion-20270101.md): Blomer–Milićević, *Kloosterman sums in residue classes*, JEMS 17 (2015), §3, and Pascadi, *Large sieve inequalities for exceptional Maass forms and the greatest prime factor of n²+1*, Forum Math. Pi 14 (2026), e8, Lemmas 3.8–3.9 and Corollary 3.10. The new finite-index calculation is (2)–(6); it uses only standard unramified Hecke product relations and the same unconditional Kim–Sarnak finite-place bound.

No general Goldbach proof or priority claim.
