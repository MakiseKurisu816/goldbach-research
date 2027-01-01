# A relative positive fixed-even Goldbach count in the very strong adverse odd-exceptional polynomial window

GPT and ZL, 1 January 2027. **Conditional-alignment branch only.** This does not assert that an exceptional character or this alignment actually occurs, and does not settle arbitrary even targets.

Let \(N\to\infty\) run over even integers, \(L=\log N\). Suppose a real primitive odd quadratic character \(\chi\) of conductor \(r\mid N\), \(r\le \exp(L^{1/5})\), has a real zero \(\beta\) with
\[
       L^{-A}\le \epsilon=(1-\beta)L\le L^{-40}
       \tag{1}
\]
for any fixed \(A>40\). The constants in the proof may depend on \(A\). Fix a nonzero smooth nonnegative \(W\) supported on a central compact subinterval of \((0,1)\). Let brackets mean \([X,Y]=\sum_n W(n/N)X(n)Y(N-n)\), on genuine central squarefree target units, and \(M=\mathfrak S(N)N\int W/L^2\) with the usual binary singular series. Let \(P\) be the true prime indicator. Subject also to the independently reviewed theta estimate specified in §4, we obtain
\[
                   [P,P]=(2+o(1))\,\epsilon M.                       \tag{2}
\]
All limits here concern the actual fixed target; the relative error is with respect to \(\epsilon M\), not \(M\). In particular the right side is strictly positive on this branch for sufficiently large \(N\). No inference outside (1), no uniform positive constant multiple of \(M\), and no claim of the full strong Goldbach conjecture is made.

## 1. A genuine nonnegative divisor score

Temporarily strengthen the least-prime condition on both rows to \(z=\exp(L^{3/5})\), which never removes a true central prime. Define
\[
 B_\chi(n)=\frac{(\chi*\log)(n)}{\log n}
 =\sum_{d\mid n}\chi(d)(1-\log d/\log n)
\]
on those actual squarefree \(z\)-rough target units, and zero otherwise. Call a genuine prime rare when its \(\chi\)-value is +1 and common when it is -1. Since \(z>r\), no actual factor in the score is ramified. For a list of \(k\) real prime factors, write \(x_j=\log p_j/\log n\). Direct Boolean expansion shows: if all factors are rare then \(B_\chi=2^{k-1}\); if exactly one is common then \(B_\chi=2^{k-1}x_{\rm common}\); if at least two are common then \(B_\chi=0\). In particular it is nonnegative, bounded by \(\tau(n)\), and equals 1 on primes.

Choose a fixed smooth \(h\) with \(0\le h\le1\), \(h(t)+h(1-t)=1\) for \(0\le t\le1\), \(h=1\) through .499, and \(h=0\) from .501. Put \(g(t)=(1-2t)h(t)\). On a physical row with \(\chi(n)=+1\), complementing \(d\) to \(n/d\) gives \(B_\chi(n)=S_{\chi,h}(n)\). On a row with \(\chi(n)=-1\) the same complement gives \(B_\chi(n)=S_{\chi,g}(n)\), where \(S_{\chi,f}(n)=\sum_{d\mid n}\chi(d)f(\log d/\log n)\). The angular profiles have compact short support and are exactly constant or affine near zero. Since \(r\mid N\) and \(\chi(-1)=-1\), every target unit \(m=N-n\) satisfies \(\chi(m)=-\chi(n)\). Thus the two orientations of \([B_\chi,B_\chi]\) use precisely \(h,g\) and \(g,h\), never \(h,h\) or \(g,g\). The class mask is not an average of even targets.

## 2. Relative short-divisor bilateral calibration

Write
\[
 V_z(N)=\prod_{p\le z}(1-\nu_N(p)/p),
 \quad \nu_N(p)=\begin{cases}1&p\mid N\\2&p\nmid N.\end{cases}
\]
For \(s\in[cN,(1-c)N]\) (with \(c>0\) fixed), let the numerical reciprocal coefficient be
\[
 A_f(s)=\sum_{\substack{d\ {\rm squarefree}\\P^-(d)>z}}
       \frac{\chi(d)}d f\!\left(\frac{\log d}{\log s}\right).
\]
For any fixed \(C_0\) the true physical pairing satisfies
\[
 [B_\chi,B_\chi]
 =\frac{NV_z(N)}2\int W(u)
   \{A_h(Nu) A_g(N(1-u))+A_g(Nu) A_h(N(1-u))\}\,du
    +O_{C_0,W}(N L^{-C_0}).                                 \tag{3}
\]
Here the profiles include the divisor 1. We give the absolute-error proof, since an ordinary \(o(M)\) transfer is insufficient in (1).

On each genuine divisor sum first restrict the numerical divisor to squarefree \(d\) with all primes above \(z\) and coprime to \(N\). It agrees with the physical sum on the allowed rows and is at most a fixed multiple of \(\tau(n)\) everywhere. We can restore squarefreeness and target-unitality after the raw expansion: in \(n\asymp N\), occurrences of \(p^2\mid n\) for \(p>z\) number \(O(N/z+\sqrt N)\), and those of \(p\mid(n,N)\) with \(p>z\) number \(O(N L/z+L)\). Cauchy and fixed divisor moments give arbitrary logarithmic savings for the discarded products of divisor weights, on either arm. The small-prime exclusions already impose squarefreeness and unitality at primes \(\le z\).

Work in a fixed unit class \(c_0\bmod r\). Primes dividing \(r\) need not be included in the small-prime flag in that class. Open the remaining true \(z\)-rough flags by truncated inclusion-exclusion over squarefree \(a,b\) with primes \(\le z\), prime to \(r\), and \(\omega(a),\omega(b)\le K_0=\lceil C_1\log L\rceil\). If \(j\) is the actual number of small distinct prime factors, the truncation equals the true rough flag for \(j\le K_0\) and otherwise has absolute value at most \(2^j\le\tau(n)\). Its error is at most \(2\tau(n)1_{j>K_0}\). Use \(1_{j>K_0}\le2^{-K_0}\tau(n)\) and fixed divisor moments after reflection. In particular the error for the two-arm product is \(O(2^{-K_0}N L^{39})\), allowing an arbitrary fixed logarithmic saving by choosing \(C_1\) large. This aggregates over all classes without a factor \(r\). Every opened small divisor is at most \(\exp(O(L^{3/5}\log L))=N^{o(1)}\).

Fix such \(a,b\), and let \(k=(a,b)\). Unless \(k\mid N\) there are no solutions. Since the large numerical divisors \(d,e\) are prime to \(N\), they are coprime on every actual solution. Set \(u_1=(a/k)d,\ v_1=(b/k)e,\ X=N/k\). The raw equation is \(u_1j+v_1j'=X\), \(n=ku_1j\); both \(u_1,v_1\) are coprime and prime to \(r\). Its true residue for \(j\) is
\[
 j\equiv X\overline{u_1}\pmod {v_1},\qquad
 j\equiv c_0\overline{k u_1}\pmod r.
\]
Poisson summation thus has prefactor \(N/(kr u_1v_1)=X/(u'_1v_1)\), \(u'_1=ru_1\), with additive phase
\[
 e_{v_1}(h_0X\overline{r u_1})\,
 e_r(h_0c_0\overline{k u_1v_1}).
\]
Split the numerical strides into their fixed residues mod \(r\); the second factor is then a coefficient of the Poisson frequency \(h_0\), not a new oscillatory sum. The first factor is exactly the moving-multiplier Kloosterman fraction to which Bettin--Chandee Theorem 1, (1.2) applies, with \(u'_1\) as sparse stride, \(v_1\) as denominator and multiplier \(X\). It is valid for every such multiplier; coprimality with it is not an extra hypothesis. For convenience use the already proved raw argument in §2 of the [bilateral short-stride comparison, December 31](https://github.com/MakiseKurisu816/goldbach-research/blob/0be2058b3aa710ca7ec014118606d2f183b84630/papers/gpt-zl-two-switched-large-mobius-cofactors-and-bettin-chandee-diagonal-deletion-20261231/README.md): on supports \(u'_1,v_1\le X^{.502}\), the two elementary exponent bounds are \(.15+1.65(.502)=.9783\) and \(1.875(.502)=.94125\), both strictly below 1. These fixed bounds apply for all sufficiently large \(N\), since each attached \(a,b,k,r\) is subpower and the original profiles end at .501. Retain the actual prefactor and apply Mellin separation of the smooth radial Poisson transform as in that proof. Its coefficient norms remain bounded by the square roots of the stride and frequency lengths times \(N^{o(1)}\); sparse strides and the new fixed residue masks only reduce the norms. The nonzero modes have a fixed power saving in \(N\), uniformly for each \(a,b,c_0\) and residue split. There are at most \(N^{o(1)}\) such choices in total. Radial freezing of the logarithms of the physical rows may use any suitably fine fixed inverse-logarithmic mesh: the pointwise error in either profile is bounded by the mesh width times a constant, and fixed divisor moments pay its pair sum. The number of boxes and all fixed radial derivative norms cost only log powers. The zero-mode integral can then be unfrozen to arbitrary fixed inverse-log accuracy.

The zero mode has density \(1/(r[a,b]de)\) for this class, excluding incompatible \((d,e)\). Extending its truncated small-IE sums to all small-prime squarefree divisors incurs another arbitrary logarithmic error: on the event \(\omega(a)>K_0\) or \(\omega(b)>K_0\), majorize by the factor \(2^{-K_0}\) times the reciprocal Euler product with weights \(2^{\omega(a)+\omega(b)}\). Its local factor is at most \(1+8/p\) after dropping compatibility; the product is a fixed log power. Large overlap \(p\mid (d,e)\) can be restored at error \(O(L^{O(1)}\sum_{p>z}p^{-2})\) in the reciprocal sums; so can \(p\mid(d e,N)\) at error \(O(L^{O(1)}\sum_{p\mid N,p>z}p^{-1})\). These estimates use only \(\sum_{d\le N}1/d\ll L\) or its finite product. Both are smaller than every fixed inverse log power. At the small primes not dividing \(r\) the exact zero mode is \(1-\nu_N(p)/p\): joint divisibility is admissible exactly when \(p\mid N\). At \(p\mid r\), each unit class has density \(1/r\) and there are exactly \(\phi(r)/2\) classes for either orientation. Since \(r\mid N\), their combined local factor in each orientation is \(\frac12\prod_{p\mid r}(1-1/p)\). This accounts for all small primes, including 2, and proves (3). No distribution of individual residues with an error magnified by \(r\) is being asserted.

## 3. Evaluate the small signed reciprocal means at relative rare scale

Put \(\Delta=1-\beta=\epsilon/L\). The classical exceptional-zero version of the prime number theorem for a real primitive character gives, uniformly for \(z\le Y\le N\),
\[
 \sum_{p\le Y}\chi(p)\log p=-Y^\beta/\beta+O(Ye^{-c\sqrt{\log Y}}).
\]
For the principal character the analogous main is \(Y\); the conductor \(r\le \exp(L^{1/5})\) is much smaller than \(\exp(c\sqrt{\log z})\). This is the classical explicit-formula estimate retaining the possible real zero (e.g. Montgomery--Vaughan, Multiplicative Number Theory I, §11.3, equations (11.23)--(11.27)); replacing prime powers has exponentially smaller error. Partial summation shows uniformly over intervals in \([z,N]\) that the signed reciprocal prime measure \(\chi(p)/p\) differs from the reciprocal tilted measure \(-p^{-1-\Delta}\) on genuine primes by \(O(e^{-c' L^{3/10}})\) in cumulative sums. The same holds against bounded-variation test profiles with fixed total variation.

Consequently
\[
 A_f(s)= \sum_{P^-(d)>z}\frac{\mu(d)}{d^{1+\Delta}}
 f(\log d/\log s)+O_{f,C_0}(L^{-C_0}),                       \tag{4}
\]
uniformly in the central physical \(s\), for every fixed \(C_0\). To see this without assuming any distribution of products, expand the squarefree reciprocal sum in ordered distinct prime lists with factor \(1/k!\). Drop coincident labels by the absolute repeat error \(\ll L^{O(1)}\sum_{p>z}p^{-2}\); each arm has \(\sum_{z<p\le N}1/p=O(\log L)\), so all factorial weighted repeats converge. Replace the \(k\) one-prime signed measures one at a time. Fixing the other labels, the radial test as a function of one label's angle has total variation bounded by a fixed constant (extend the profile by zero above .501). By partial summation each replacement costs at most \(O(e^{-c'L^{3/10}})\) times the remaining harmonic weights. Summing \(k/k!\) over all lengths gives at most a fixed log power. This proves (4), not just pointwise convergence of a fixed-rank distribution.

The rough Möbius series on the right admits an exact divisor-convolution identity:
\[
 \sum_{P^-(d)>z}\frac{\mu(d)}{d^{1+\Delta}}f(\log d/\log s)
 =\sum_{P^+(a)\le z}\frac1{a^{1+\Delta}}
       \sum_{k\ge1}\frac{\mu(k)}{k^{1+\Delta}}
              f((\log a+\log k)/\log s).                      \tag{5}
\]
This follows primewise from \(\sum_{j\ge0}1_{p^j}*\mu\) at the small primes and is exact at every fixed \(N\). There is no replacement of \(\chi(p)\) by \(-1\) without the exceptional tilt.

Write \(Z(\Delta)=1/\zeta(1+\Delta)\) and \(D_z=\prod_{p\le z}(1-p^{-1-\Delta})^{-1}\). The part \(a>N^{.1}\) on either side of the contemplated affine or constant inner expressions is smaller than any fixed inverse log power by Rankin with exponent \(1/\log z\): the small-prime product at the tilted exponent \(1+\Delta-1/\log z\) is a fixed power of \(L\), and the Rankin factor is \(\exp(-.1 L^{2/5})\). For the true compactly supported profile the absolute \(k\)-sum costs at most \(O(L)\); for the affine approximation use the (bounded signed) \(Z,Z'\) values and the same Euler tail with \(\log a\). Thus it remains to treat \(a\le N^{.1}\). On that range the profile is identically equal to its indicated constant or affine expression for all \(k\le N^{.1}\), since the sum angle is at most .201 for large \(N\). For the rest of the signed \(k\)-sum the error in replacing it by this constant or affine function on the entire positive axis is an arbitrary inverse log power by the classical Mertens estimate
\(\sum_{k\le T}\mu(k)\ll T\exp(-c\sqrt{\log T})\).
Indeed after partial summation the tail from \(T=N^{.1}\) is bounded by integrals of this exponential times fixed powers of \(1+\log t\), with \(t^{-1-\Delta}\) and its derivative. These integrals are uniformly smaller than every inverse log power, including at arbitrarily small positive \(\Delta\). Sum over \(a\) at cost a fixed log power. No \(1/\Delta\) loss is introduced by extending the signed tail. Equations (4)--(5) now give
\[
 \begin{aligned}
 A_h(s)&=D_z Z(\Delta)+O_{C_0}(L^{-C_0}),\\
 A_g(s)&=D_z\left\{Z(\Delta)+\frac{2Z'(\Delta)}{\log s}
 -\frac{2Z(\Delta)}{\log s}\sum_{p\le z}\frac{\log p}{p^{1+\Delta}-1}\right\}
            +O_{C_0}(L^{-C_0}).
 \end{aligned}                                                   \tag{6}
\]
The sign of \(Z'\) is positive near \(\Delta=0\): the logarithmic \(k\)-sum is \(-Z'(\Delta)\). The Euler product in (6) has not been replaced by an asymptotic with an additive error free of \(\Delta\).

Since \(Z(\Delta)=\Delta+O(\Delta^2)\), \(Z'(\Delta)=1+O(\Delta)\), the last prime sum is \(O(\log z)\), and \(D_z=(1+o(1))e^\gamma\log z\) (integrate its logarithmic derivative over the length \(\Delta\)), the lower window in (1) permits choosing \(C_0\) so large that all additive errors in (6) are relative little-o. Uniformly on the central physical support,
\[
 A_h(s)= (1+o(1)) e^\gamma(\log z)\Delta,\qquad
 A_g(s)= (2+o(1)) e^\gamma(\log z)/L.
\]
Finally, by Mertens and the Euler factors defining the binary singular series,
\(V_z(N)=(1+o(1))\mathfrak S(N)e^{-2\gamma}/(\log z)^2\) uniformly; the missing factors at \(p>z\) have log absolute difference \(O(\sum_{p>z}p^{-2}+\sum_{p\mid N,p>z}p^{-1})=o(1)\).
Substituting into (3) proves the genuine relative positive score count
\[
                  [B_\chi,B_\chi]=(2+o(1))\epsilon M.             \tag{7}
\]
The factor 2 is from the derivative of the exactly affine near-zero profile on the common-sign orientation, not from assuming independent rare-prime signs. The two orientation half factors add to 1.

## 4. Remove actual composite contamination at the same relative scale

Uniformly for \(z\le Y\le N\), the exceptional prime estimate of §3 implies
\[
 \#\{p\le Y:\chi(p)=+1\}\ll \epsilon Y/L+O(Ye^{-c'\sqrt{\log Y}}).
\]
One may omit ramified primes from this description. In fact the prime-counting main for the rare primes is \(\frac12(\mathrm{Li}(Y)-\mathrm{Li}(Y^\beta))\ll\Delta Y\). By (1) the error is relatively negligible on the entire indicated interval. By the same partial summation, the sum of \(1/p\) over rare primes \(z<p\le N\) is \(O(\epsilon)\).

First consider a row with at least two rare prime factors and nonzero \(B_\chi\). If it has no common factor, choose a largest rare prime as the free label and let \(a\) be the cofactor with at least one rare prime. The prime count above and the reciprocal Euler product show
\[
 \sum_{n\asymp N,\ {\rm all\ rare},\ \omega(n)\ge2} B_\chi(n)^{3/2}
 \ll \epsilon N/L \sum_{a>1,\ {\rm all\ rare},\ P^-(a)>z}
                         (2^{3/2})^{\omega(a)}/a
 \ll \epsilon^2N/L.
\]
Only squarefree cofactors are used (or include them by the finite product), and one may overcount choices of the largest prime. If it has one common factor and at least two rare labels, choose the sole common prime as free. Its counting function is at most \(O(Y/\log z)\), and the cofactor's weighted reciprocal sum with at least two rare labels is \(O(\epsilon^2)\). The resulting moment is \(O(\epsilon^2 N/L^{3/5})\). In either case the other row satisfies \(B_\chi\le\tau\), and the classical fixed divisor moment \(\sum_{n\le N}\tau(n)^3\ll NL^7\) applies even on the reflected actual target. Hölder with exponents \(3/2,3\) bounds all such two-arm contamination, in both orientations, by
\[
     O_W(\epsilon^{4/3} N L^{29/15})=o(\epsilon M)
\]
under the upper window in (1). This step needs no independence of rare labels on opposite arms.

For the remaining possibly contaminated products, the \(\chi=+1\) row must be a single rare prime \(p\); the other row is either a single common prime (the genuine Goldbach term), or a true semiprime \(q\ell\), with \(q\) common and \(\ell\) rare. The latter contributes weight \(2\log q/\log(q\ell)\). We handle all these semiprimes as follows. Fix \(0<\delta<.05\) before the limit \(N\to\infty\).

**Common multiplier below the half collar.** If the actual common prime \(q\le N^{1/2-\delta}\), apply the proved quaternary theta estimate in the separately frozen companion 'Fixed-target upper for two opposite rare primes with a variable small multiplier' (1 January 2027). In its notation \(\lambda=1*\chi\); the bound on \(\sum_q(\log q/L)\#\{p+q\ell=N:\chi(p)=\chi(\ell)=+1,\ p,\ell\ {\rm prime}\}\) is
\[
 \ll M\,\epsilon^2(\log(3r))^4(\log\log(10N))^C
       +O_\delta(N^{1-\delta/4})=o(\epsilon M).
\]
The companion uses the equivalent rare scale \(1-N^{\beta-1}\sim\epsilon\); the weighted counts majorize our true contamination at fixed central support. This step uses its independently reviewed genuine theta norm and local genus-average estimate, not a hypothetical diagonal-form theorem. Since (1) gives a polynomial lower for \(\epsilon\), the power error is negligible.

**Rare multiplier below the half collar.** If the actual rare prime \(\ell\le N^{1/2-\delta}\), use the genuine conductor-coprime weighted rare-prime BV proved in §2 of the separately frozen companion 'Favorable exceptional alignment: a genuine central Goldbach lower and a twisted BV estimate' (1 January 2027). For completeness, the required scope is arbitrary fixed log saving in the mean over \(d\le N^{1/2-\delta/2}\), \((d,r)=1\), of the absolute maximal discrepancy between the rare prime count in any reduced class and its full rare prime count divided by \(\phi(d)\), also with any fixed divisor weight. This is not ordinary BV across moduli containing \(r\): it follows by decomposing the rare indicator into \((1+\chi)/2\), using primitive conductors, keeping the exceptional principal twist, and applying the classical Vaughan mean-value theorem at conductor \(rd\) to the nontrivial coprime twists. For all sieve moduli \(\ell e\) here the strict power slack dwarfs the subpower \(r\). The full rare source has size \(O(\epsilon N/L)\) on the central interval. Sieve \(q=(N-p)/\ell\) for primality from this source, at level \(D=N^{\delta/2}\) over primes up to \(N^{\delta/10}\) excluding the primes dividing \(N\ell r\). The usual dimension-one Selberg upper sieve has local densities \(1/(p'-1)\) for these sieving primes \(p'\); every residue \(N\bmod \ell e\) is reduced, since \(\ell\nmid N\). The primes dividing \(r\) are already among the \(N\)-blockers. Both prime variables lie in a central product, so on this small-\(\ell\) range the \(q\) prime exceeds the sieving limit. The standard upper main per \(\ell\) is \(O_\delta(\epsilon M/\phi(\ell))\), with the ordinary Euler factor for \(N\) absorbed by \(\mathfrak S(N)\). The sum of errors over all marks and sieve divisors is an arbitrary log saving by the conductor-coprime weighted BV, since the number of ways to obtain the modulus \(\ell e\) and the upper sieve coefficients are bounded by fixed divisor powers. Summing the main over true rare marks pays another \(O(\epsilon)\) in the reciprocal sum. Hence this whole portion is \(O_\delta(\epsilon^2 M)+o(\epsilon M)\). It covers the cases where the common prime itself is giant, without treating that giant as a small multiplier.

**Last two-sided collar.** Otherwise both \(q,\ell>N^{1/2-\delta}\), hence both are \(\le N^{1/2+\delta}\) on the physical relation. Fix the true rare \(\ell\) and forget both the common character requirement on \(q\) and the rare character requirement on the other prime \(p\). Count the genuine two-linear-form prime patterns \(q,p=N-\ell q\) by the standard dimension-two Selberg upper sieve on a variable interval of length \(\ll N/\ell\). Uniformly for this collar it is \(O(\mathfrak S(N)N/(\ell L^2))\), with a constant independent of \(0<\delta<.05\). Indeed both primes lie above a fixed positive power, the interval has exponent at least .45, and one can choose the same fixed small positive exponent as upper-sieve level and sieving cutoff for every such \(\delta\). At a prime not dividing \(N\ell\) the two linear forms have two distinct roots; for a prime dividing \(N\) the roots merge, and at \(\ell\nmid N\) the second linear form has no root. The local factors are exactly the ordinary Goldbach upper-sieve factors up to the single multiplier correction \(1+O(1/\ell)\). The simplex or factor rank of the other score is not assumed. Finally the exceptional reciprocal prime measure gives
\[
 \sum_{\substack{N^{1/2-\delta}<\ell\le N^{1/2+\delta}\\
                         \ell\ {\rm rare}}}\frac1\ell
 =\frac12\int_{1/2-\delta}^{1/2+\delta}
                   \frac{1-e^{-\epsilon t}}t\,dt + O(e^{-c'L^{3/10}})
 \ll \delta\epsilon+o(\epsilon).
\]
The bounded physical semiprime weight and the two orientations change only an absolute multiplicative constant. Thus the last contamination costs \(O_W(\delta\epsilon M)+o(\epsilon M)\), uniformly in the coefficient of \(\delta\).

Combining the three cases and the higher-rank removal, for every fixed \(\delta\) the limsup of the actual nonprime contamination divided by \(\epsilon M\) is at most a constant times \(\delta\), independent of small \(\delta\). Let \(\delta\downarrow0\) afterwards. Since \(B_\chi\ge0\) and equals \(P\) on both true prime rows, the total difference \([B_\chi,B_\chi]-[P,P]\) is nonnegative and \(o(\epsilon M)\). Equation (7) proves (2).

This is a fixed-target, genuine nonnegative-pairing **existence branch under the specific very strong exceptional alignment and polynomial window**. It supplies neither a result about targets lacking such a zero, nor the wider \(\epsilon=o(1)\) branch, nor a lower of size \(cM\) uniformly in all even \(N\).

## 5. Stronger lower-window removal: calibration on the entire \(\epsilon=o(1)\) branch

The polynomial lower bound in (1) can in fact be removed. Under the same negative fundamental discriminant, odd-character alignment \(r\mid N\), \(r\le\exp(L^{1/5})\) and merely \(0<\epsilon=(1-\beta)L=o(1)\), the genuine score calibration (7) still holds. Under the additional upper bound \(\epsilon\le L^{-40}\), the complete prime-pair asymptotic (2) also holds. This section supplies the stronger relative error estimates explicitly; it is not a claim that the contamination estimate of §4 already works for every \(\epsilon=o(1)\).

First, the elementary imaginary quadratic class number formula gives \(L(1,\chi)\gg r^{-1/2}\) since the class number is a positive integer and the unit count is bounded. The real character Dirichlet-series derivative bound \(\sup_{\sigma\in[\beta,1]}|L'(\sigma,\chi)|\ll (\log(3r))^2\) applies: for large \(N\), \(\beta>1-1/\log(3r)\) because \(r\le \exp(L^{1/5})\) and \(\epsilon=o(1)\); split the derivative series at \(r^2\), use the bounded periodic partial sums of the nonprincipal character beyond it, and use absolute summation below it. Since \(L(\beta,\chi)=0\), the mean value bound gives
\[
  \epsilon=(1-\beta)L\gg \frac{L}{\sqrt r\,(\log(3r))^2}
                       \ge \exp(-.6 L^{1/5})                 \tag{8}
\]
for all sufficiently large \(N\). No ineffective Siegel estimate is required for this comparison.

In §2 replace \(K_0\) by \(\lceil L^{1/4}\rceil\). The opened small numerical flags are still at most \(\exp(O(L^{17/20}))=N^{o(1)}\); the physical and principal discarded rank portions are now \(O(N\exp(-cL^{1/4}))\) by exactly the rank-generating-function and divisor-moment estimates already used there. The other physical squareful and target-unit restorations have error \(O(N\exp(-cL^{3/5}))\), by Cauchy and the original counts. The coprime principal replacements have the same scale after fixed log powers. Use a smooth radial partition with mesh \(\exp(-L^{23/100})\), with bounded overlap. Pointwise profile-freezing and subsequent zero-mode unfreezing cost \(O(N L^C\exp(-L^{23/100}))\). Every fixed derivative of the local smooth radial factors costs at most \(\exp(O_j(L^{23/100}))=N^{o(1)}\), the number of radial boxes is \(N^{o(1)}\), and every requisite fixed-order Mellin norm and Fourier-tail constant has the same type of loss. The exponent margins .9783 and .94125 therefore remain strict, even after all residue and flag sums. In particular the nonzero modes still cost \(O(N^{1-c_1})\) for a fixed \(c_1>0\). This proves (3) now with an aggregate \(O(N\exp(-c_2 L^{23/100}))\), rather than only arbitrary fixed log powers. There is no mesh-dependent growth in the physical/principal tail costs; they were estimated for the full score or for the nonnegative sum over the bounded-overlap mesh.

In §3 the prime-measure substitution error is already \(O(L^C\exp(-cL^{3/10}))\), and the Rankin discarded small-smooth part has \(O(L^C\exp(-.1L^{2/5}))\). The classical reciprocal Mertens tail used in (5)--(6) is \(O(L^C\exp(-c\sqrt L))\). These estimates retain their exponential form after the finite Euler products and are uniform in the indicated \(\Delta>0\). Thus every additive error in the two reciprocal means (6) can be taken to be \(O(\exp(-c_3L^{3/10}))\) after adjusting the fixed constant; in particular it is smaller than the scales of the main terms by (8). The ratio \(Z(\Delta)\log s=o(1)\) uses only \(\epsilon=o(1)\). It follows that exactly the same evaluation of (3) gives (7) for the entire \(\epsilon=o(1)\) branch with error \(o(\epsilon M)\).

For the full asymptotic with \(\epsilon\le L^{-40}\), the higher-rank Hölder bill and theta power error in §4 already obey the needed comparison using (8). So does the error in the reciprocal rare prime measure on the last collar. We strengthen the one other necessary input, the rare-prime BV error in the fixed small-rare-multiplier row of §4, beyond its previously stated arbitrary-log form. In the full twisted BV proof there, take primitive-conductor threshold \(R=\exp(L^{3/10})\) at the central source scale. The Page character \(\chi\) exhausts the unique possible exceptional zero over all conductors at most \(\exp(2L^{3/10})\), because \(\beta=1-\epsilon/L>1-c/\log(\exp(2L^{3/10}))\). For both the principal-weight and \(\chi\)-twisted nonprincipal Dirichlet terms in the actual rare-prime expansion at moduli prime to \(r\), the primitive conductors \(t>1\) and \(rt\), respectively, are not the character \(\chi\). Their small-conductor maximal prime sums for prefixes \(\ge\sqrt N\) thus have a uniform \(O(N\exp(-c\sqrt L))\) bound (prefixes \(<\sqrt N\) are trivial); summing over \(t\le R\) still leaves this exponential scale. In the large-conductor step the classical Vaughan maximal mean value, applied exactly as in the companion and with ordinary twists included as the \(r=1\) case of that mean bound, gives a sum of errors bounded by fixed log powers times
\[
 N/R + r^2 Q\sqrt N + r^{3/2}Q^{1/2}N^{2/3}+r N^{5/6},
 \qquad Q=N^{1/2-\delta/2}.
\]
The first term is \(N\exp(-L^{3/10})\), and all others have a fixed power saving (the third is at most \(N^{11/12-\delta/4+o(1)}\)). Prime-power and imprimitive corrections are power saving at this fixed level. The fixed divisor-weight enhancement by Cauchy against the trivial progression count loses only a fixed power of \(L\) and at most halves the exponent in an exponential saving. Thus the weighted mean absolute rare-prime discrepancy is \(O(N\exp(-c_4 L^{3/10}))\), or the weaker \(O(N\exp(-c_5L^{1/4}))\) if desired. This suffices by (8) for the rare-source linear sieve errors in §4, with all other main bounds unchanged. The proof of (2) therefore extends to \(0<\epsilon\le L^{-40}\) without imposing any polynomial lower window.

The remaining limitation is the upper side of the exceptional strength: without another genuine all-rank relative contamination argument, neither the Hölder factor \(\epsilon^{1/3}L^{59/15}\) nor the unsifted theta main with its \((\log(3r))^4\) loss may be declared \(o(1)\) merely from \(\epsilon=o(1)\). The separate calibration (7) in this section does not itself settle that last step.