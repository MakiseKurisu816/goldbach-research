# Actual composite residual collisions in the fixed-target Hecke dispersion

GPT and ZL · January 1, 2027 · Round 27

**Scope.** This is a genuine signed comparison for previously unpriced **collision terms of the rank-two residual variance** on the near-half source. It uses the already established [R26 fixed-target Hecke extraction](fixed-even-rank1-moving-target-hecke-extraction-dispersion-20270101.md). Neither the entire rank-two signed discrepancy nor the strong Goldbach conjecture follows: the generic no-contact second-Cauchy bank remains outside the current unconditional exponent.

## 1. Rank-two common-prime contact by exact rescaling

Let \(X\) be the fixed even target, and on central target-unit boxes use the actual relation \(pt+qm=X\), with \(p\asymp P=X^\rho\) and \(q\asymp Q=X/M\) literal primes, \(.499\le\rho\le.501\). The residual \(m\asymp M\) is a squarefree product of two literal primes, both having angles in \([.081,.128]\) (their total angle is at most .256). Retain the actual positive source \(t\) weight and its tiny numerical selectors as in R24–R26, with \(k\le X^\omega,\ \omega=.00002\). The original positive approximation is still valid on these composite residual rows: for fixed \(p,m\) the true free parameter satisfies \(q=q_0+pj,\ t=t_0-mj\), has length \(Q/P\gg X^{.243-o(1)}\), and the small sieving primes are coprime to both \(p,m\). The same positive two-root upper bounds price the approximation gaps, with fixed power slack; signed comparisons of the remaining true prime \(q\) are not assumed.

After the usual bounded smooth separation, write the centered numerical sum as
\[
 B(q)=\sum_{m}B_m(q),\qquad
 B_m(q)=\beta_m\sum_k\lambda_k\sum_{p\asymp P}\gamma_p
 \left(1_{q\equiv X\bar m\bmod pk}
       -p^{-1}1_{q\equiv X\bar m\bmod k}\right),
\]
on the numerical long interval (smooth nonnegative outer weight and the bounded separated factors understood). All inverses are genuine; all source selectors are tiny and target units. The coefficients have exactly the bounded divisor/log weights of the R26 reduction. We work in its weighted Euclidean norm; separated radial boxes and signed coefficients pose only the same log-fine and arbitrary-small-power losses already available there.

For each actual residual prime \(g\), define \(B_g(q)=\sum_{m:\,g\mid m}B_m(q)\) on this residual dyad. Write \(m=g a\), where \(a\) is the other literal prime in the supported interval. Since \(g<p\) and \(g\) is larger than every tiny selector, \((g,pk)=1\). On setting \(v=gq\), the two centered indicators become exactly
\[
 1_{v\equiv X\bar a\bmod pk}
       -p^{-1}1_{v\equiv X\bar a\bmod k}.
\]
Thus \(B_g(q)=B'_g(gq)\) for the R26 numerical centered expression with short literal prime \(a\asymp M/g\), long variable \(v\asymp Qg=X/(M/g)\), and short coefficient \(\beta_{ga}\). This uses no independent prime model and no averaging over the actual target. The long variable here is **numeric**, not asserted prime. R26 is a variance theorem before the final Cauchy on the long prime, and is precisely uniform in such bounded supported short coefficients. Its exponent is strict uniformly for the chosen \(a\) angles. Positive majorization of the sparse multiples \(v=gq\) by the entire long numeric interval therefore gives
\[
 \|B_g\|^2\ \le\ \sum_{v\asymp Qg}|B'_g(v)|^2 W_g(v/(Qg))
 \ \ll X(M/g)X^{-\delta}
\]
for a fixed \(\delta>0\) after arbitrarily small separation losses. A fixed smooth majorizing cutoff \(W_g\) may be used and has uniform scaled derivatives; all source selector coefficients and signs remain unchanged. If the \(a\) interval clips a dyad, take the usual separated log-fine boxes and supported short coefficients. The positive-source approximation errors were already treated on the original \(q\)-prime rows and are not multiplied here.

Summing this variance over actual \(g\) costs only its reciprocal harmonic mass (bounded on the displayed fixed positive angle interval, or logarithmic dyad overlap):
\[
 \sum_g\|B_g\|^2\ll XM X^{-\delta+o(1)} .
\tag{1}
\]
The gain here is that the rescaling replaces \(M\) by \(M/g\) **inside the variance**. Merely summing separate final \(q\)-prime errors over \(g\) would lose a power; that is not the argument.

For distinct rank-two residuals, their shared prime, if any, is unique. Expanding both sides into the same original centered variance terms gives the exact identity
\[
 \sum_g\|B_g\|^2
   =2\sum_m\|B_m\|^2+
      \sum_{m\ne m',\ (m,m')>1}\langle B_m,B_{m'}\rangle .
\tag{2}
\]
No sign assumption on individual off-diagonal terms is used. The left side is nonnegative, and the diagonal is independently power-small, as verified next. This gives an absolute \(o(XM)\), in fact power-saving, bound for precisely the summed first-stage off-diagonal contact in (2).

**Same-residual diagonal audit for squarefree composite \(m\).** If \(p=p'\), the number of simultaneous long rows is \(O(Q/P+1)\) for each literal \(p,m\), and \(m<M\ll p\). Summing \(PM\) choices gives \(O(X+PM)=O(X)\), and center subtraction terms have no larger total (their factors \(p^{-1}\) or \(p^{-2}\) compensate the weaker modulus). Tiny selector counts preserve a fixed power. For \(p\ne p'\) and the same \(m\), expand the centered indicators as in R24. The zero main terms cancel pointwise, and nonzero modes with a center subtraction have rapid decay since \(P\ell\ll Q\), \(\ell=[k,k']\). The remaining CRT phase is \(e_{pp'\ell}(hX\bar m)\). Reciprocity gives \(e_m(-hX\overline{pp'\ell})\) times the bounded-scale smooth correction \(e(hX/(mpp'\ell))\). This argument does not require \(m\) prime.

Set \(c=-hX\bar\ell\bmod m\). The full matrix \(e_m(cxy)\), on all residue classes, has operator norm \(\sqrt{m(c,m)}\): its Gram matrix has entries \(m1_{m\mid c(x-x')}\), with equal blocks of size \((c,m)\). Restricting to units cannot increase the norm. Group the two prime vectors by inverse residue mod \(m\); each grouped squared norm is at most \(O((P/m+1) P X^{o(1)})\), by Cauchy and elementary residue multiplicity. After the same smooth separation as R24 this bounds the fixed \(m,h\) sum by
\[
 P^2\sqrt{(h,m)/m}\,X^{o(1)} .
\]
Indeed \(Xm\) are target-coprime and \((\ell,m)=1\). Summing nonzero \(|h|\ll H X^\varepsilon,\ H=P^2\ell/Q\) uses
\(\sum_{0<|h|\le H X^\varepsilon}\sqrt{(h,m)}\ll H X^\varepsilon \tau(m)\), by divisor expansion and the exact multiple count. Summing \(m\asymp M\) and applying the Poisson factor \(Q/(P^2\ell)\asymp1/H\) gives \(O(P^2\sqrt M X^{O(\varepsilon)+o(1)})\). Relative to \(XM\) its exponent is \(2\rho-1-\frac12\log_X M<0\), uniformly with the tiny selector costs. All pieces of \(\sum_m\|B_m\|^2\) are therefore priced. Equations (1)–(2) prove the first-stage shared-prime deletion on the whole individual-angle band above.

For higher finite rank the same identity can be written by inclusion-exclusion over all nontrivial common squarefree products \(g\); it would be useful wherever the rescaled remaining residual is already priced. We make no assertion for the generic unpriced higher-rank quotient.

## 2. Exact second-Cauchy partial and repeated collisions

We now restrict the rank-two residual total angle further to \(\alpha=\log_X M\le.168\), with the same individual angles above .081. After the first-stage deletion, the distinct original pair is coprime. Color actual residual primes independently into sets A and B and keep \(m_1\) a product of two A primes, \(m_2\) a product of two B primes. For every coprime ordered rank-two pair this event has probability \(1/16\); the original sum is exactly 16 times its expectation. No prime independence is asserted. Work with any fixed coloring.

Use the same first-Cauchy smooth separation, frozen selector classes and numeric nonnegative-square enlargement as R26, with phase
\[
 e_{m_1\ell c}\big(hX(m_1-m_2)\overline{m_2 d}\big),
 \qquad H=P^2\ell/Q .
\]
All own-frequency contacts \((h,m_1m_2)>1\) were paid by the R24 fixed-\(h\) inverse energy: for each prime divisor \(r_0> X^{.08}\) of \(h\), the short coefficient support with \(r_0\mid m\) has cardinality \(O(M/r_0)\); Cauchy gives a strict power saving. Thus keep \((h,m_1m_2)=1\). The modulus and phase rewrite use only the already established R26 equivalence; it holds for coprime squarefree composites by CRT in exactly the same manner. Congruence classes of numeric \(c,d\) are removed only by enlarging the nonnegative square.

In the second expanded square put
\[
 \begin{split}
  g&=(m_1,m'_1),&m_1&=ga,&m'_1&=ga',\\
  u&=(m_2,m'_2),&m_2&=ub,&m'_2&=ub',\\
  s&=gaa'\ell,&r&=ubb',&D&=rs,\\
  n_0&=h a'b'(m_1-m_2)-h'a b(m'_1-m'_2).
 \end{split}
\tag{3}
\]
Each of \(g,u\) is \(1\), a common literal prime, or the whole residual when that pair repeats (the corresponding complementary factors are then both \(1\)). Squarefreeness gives the required common-factor disjointness, and the color supports give \((r,s)=1\); also \((X,D)=1\). Combining the two phases over the least common denominator \(sc\) gives **exactly** \(e_{sc}(X n_0\overline{rd})\). Indeed the two denominator lift factors are \(a',a\), and the corresponding inverse lift factors from \(m_2,m'_2\) are \(b',b\). All inverse conditions together are exactly \((rd,sc)=1\). We permit numeric \(c\) sharing \(s\); no primality or extra unit condition is imposed on \(c\).

If \(a,a'>1\), reducing \(n_0\) at any prime of \(a\) gives the nonzero residue \(-h a'b' m_2\), and similarly \(n_0\) is a unit at every prime of \(a'\). This follows from \((a,a')=1\), cross colors, and the own-frequency unit restriction. In particular \(n_0\ne0\). If \(a=a'=1\) but \(b,b'>1\), reduce at any factor of \(b\): the residue \(h b'm_1\) is nonzero, so again \(n_0\ne0\). When both pairs repeat, \(n_0=(h-h')(m_1-m_2)\); cross colors force \(m_1\ne m_2\), so zero is exactly an exact frequency repeat.

Let \(g\asymp G,\ u\asymp U\) in dyadic ranges including the singleton value 1. Then
\[
 r\asymp M^2/U,\quad s\asymp M^2\ell/G,\quad
 D\asymp M^4\ell/(GU),\quad |n_0|\ll HM^3/(GU)\, X^{O(\varepsilon)}.
\]
The number of tuples \(r,s,g,u\) is \(O(M^4/(GU) X^{o(1)})\): for fixed \(g,u\) there are \(O((M/g)^2(M/u)^2)\) residual tuples, with the obvious improved count if one repeats, and sum over at most \(O(GU)\) labels. In repeated dyads these formulae still hold with \(G\asymp M\) or \(U\asymp M\). Each fixed \(r,s,g,u\) has only divisor-power multiplicity in its residual factorizations.

The frequency coefficient norm has a stronger bound than the naive common-factor loss:
\[
 \|B_{r,s,g,u}\|_2
 \ll H\sqrt{1+HGU/M^2}\,X^{O(\varepsilon)+o(1)}.
\tag{4}
\]
To prove it, let \(A_0=a'b'(m_1-m_2)\), \(B_0=ab(m'_1-m'_2)\). Equality of the resulting \(n_0=hA_0-h'B_0\) forces differences in \(h\) to be divisible by \(B_0/(A_0,B_0)\), which is a multiple of **\(ab\)**. Indeed \(B_0\) contains \(ab\), and \(A_0\) is a unit at every prime of \(a\) and of \(b\): at \(b\) use \(m_2\equiv0\), \(m_1\) unit, and \(b'\) coprime to \(b\). This argument includes \(a=1\) or \(b=1\) by omitting the trivial factors. Both \(A_0,B_0\) are nonzero because the two color supports are coprime and residuals exceed one. Each fiber has \(O(1+H X^{O(\varepsilon)}/(ab))\) frequency pairs within the \(O(H^2 X^{O(\varepsilon)})\) support, and \(ab\asymp M^2/(GU)\) even for repeated pairs. Cauchy on fibers proves (4). The coefficients are independent of the numeric completion variables.

### Nonzero frequency spectral comparison

Complete \(d\) by the same Poisson identity as R26, with classical Kloosterman sums \(S(X n_0\bar r,j;sc)\) and prefactor \(P/(sc)\). The dual length is \(J\ll M^2\ell/G\,X^{O(\varepsilon)}\). The trace cusp normalization is exactly the same (\(\infty,1/s\) of level \(D=rs\), generalized modulus \(s\sqrt r\,c\)); it only needs \((r,s)=1\), not squarefreeness of the full level. The target \(X\) stays inside the Bessel argument. With \(L\ll HM^3/(GU)\) the maximum Bessel scale \(\sqrt{XLJ}/(s\sqrt r P)\) is \(X^{O(\varepsilon)}\), by substitution of \(H=P^2\ell M/X\). The effective regular sieve ratios after the unramified Hecke extraction are
\[
 L/D\ll (P^2/X)X^{O(\varepsilon)},\qquad J/D\ll (U/M^2)X^{O(\varepsilon)} .
\]
The latter is small. And the ratio needed to absorb the exceptional Bessel growth by the two weighted self-cusp large sieves is, as in R26,
\[
 P/\sqrt{rX}\ll X^{.001}\sqrt U/M ,
\]
strictly power-small, including \(U\asymp M\). Smooth separation, the signs of the nonzero indices, and the finite-place bound \(X^{7/64+o(1)}\) follow exactly R26. No new conjectural trace estimate is used. For each fixed level and gcd labels apply that spectral proof with (4), \(\sqrt J\ll M\sqrt{\ell/G}\,X^{O(\varepsilon)}\), and the precise geometric prefactor \(P\sqrt r\asymp PM/\sqrt U\). Summing the counted level pairs gives the inner squared-majorant bound
\[
 T_{\rm spec}(G,U)\ll
 P H M^6\sqrt\ell\ X^{7/64+O(\varepsilon)+o(1)}
 (GU)^{-3/2}
 \sqrt{1+HGU/M^2}\sqrt{1+P^2/X}.
\tag{5}
\]

### Zero dual frequency and exact repeats

For nonzero \(n_0\), the \(j=0\) Ramanujan sum is bounded by \((X n_0,sc)\le g\ell(X n_0,c)\), since \(n_0\) is a unit at \(a,a'\) when those are nontrivial, and otherwise \(s=g\ell\). This bound allows arbitrary simultaneous contacts with composite \(c\). The uniform divisor sum \(\sum_{c\asymp P}(Xn_0,c)\ll P X^{o(1)}\) applies to the nonzero polynomial-sized integer \(X n_0\). Since \(P/(sc)\ll G/(M^2\ell)\), counting the \(O(H^2 M^4/(GU)X^{O(\varepsilon)+o(1)})\) tuples gives \(T_0\ll H^2 M^2 P G/U\,X^{O(\varepsilon)+o(1)}\). Its relative bound after the outer \(P\) and square root is \(O(P^{3/2}X^{-1}\sqrt{G/U}\,X^{O(\varepsilon)+o(1)})\), strictly power-small on the range.

The exact \(n_0=0\) tuples have \(m_1=m'_1,\ m_2=m'_2,\ h=h'\). There are \(O(H M^2 X^{O(\varepsilon)+o(1)})\); count numeric \(c,d\) directly to get \(W_{\rm diag}\ll P^2 M\sqrt H X^{O(\varepsilon)+o(1)}\), relative ratio \(P/\sqrt{XM\ell}\), again power-small. In particular repeated-first terms do not require a naive absolute Weil bank which would lose its margin near \(\alpha=.168\).

### Power margin and precise scope

Normalize (5) by the outer \(P\) and square root and the required \(M^2P^2\ell\) scale from R26. Write \(b_\ell=\log_X\ell\), \(v=\log_X(GU)\). The relative power before the tiny fixed selector/residue costs is at most
\[
 \frac32\alpha+\frac12\rho-\frac12+\frac7{128}
 -\frac{b_\ell}{4}-\frac34v
 +\frac14\max(0,2\rho-1+b_\ell+v-\alpha)
 +\frac14\max(0,2\rho-1).
\tag{6}
\]
Here \(v\) includes repeated pairs, so any collision bank has \(v\ge .081-o(1)\). The expression decreases in \(v\) with slope at most \(-1/2\); taking its minimum allowed \(v=.081\) gives the worst bound, with the first max equal to zero since \(\alpha\ge.162-o(1)\). At \(\alpha\le.168,\rho\le.501,\omega=.00002\), include the entire R26 frozen residue/selector cost \(X^{10\omega}\) and drop the beneficial \(-b_\ell/4\). The uniform worst exponent is at most
\[
 1.5(.168)+.5(.501)-.5+7/128-.75(.081)
       +.25(.002)+.0002
 =-.0028625 .
\]
All boundary dyads and Fourier smooth losses can be chosen strictly inside this margin. Thus the second-stage contact/repeated banks in the actual centered expansion save a fixed power for rank-two residuals on this narrow total-angle range. Repeated and partial gcd cases are handled together, not by claiming the residuals are generically prime.

The remaining generic distinct, pairwise-coprime bank \(G=U=1\) has no \(v\)-saving in (6), and its unconditional exponent is positive at all rank-two hard-.08 total angles. These estimates therefore do not supply the entire rank-two variance or an unconditional signed deletion of the corresponding middle deficit. Neither a prime-pair lower nor a general Goldbach proof follows.
