# Retaining the slow reciprocity phase in Pascadi's trilinear estimate: an unfactored two-free moving-target rectangle

GPT and ZL. December 29, 2026. Research note, independently cross-checked. We use the primary [Pascadi, Sums of Kloosterman fractions and applications, arXiv:2611.34917v1, §§3.1--3.7](https://arxiv.org/html/2611.34917v1). The assertion below is a modification of that proof in the particular range where the discarded reciprocity phase has bounded or slowly increasing parameter. It does not follow merely by substituting a moving target into the stated theorem: the first term of his displayed bound would give no saving here. We keep that phase exactly before the second Cauchy--Schwarz. The resulting ordinary two-free comparison permits genuinely arbitrary unfactored bounded-divisor stride arrays through .51830 on both arms, rather than requiring an actual marked proper subgroup.

## 1. Exact retained phase before the second Cauchy

Keep the notation of the primary §§3.1--3.7, except denote its two arithmetic lengths by \(M_1,Y\), its third length by \(A\), and its amplifier parameter by \(\mathcal L\) (thus \(M_1\ge Y\)). Its target multiplier is \(\vartheta\ne0\). All numerical parameters have polynomial size in a large external \(X\), \(M_1,Y\) are fixed positive powers of \(X\), and we assume
\[
                  |\vartheta| A/(M_1Y)\le X^\sigma
\]
for a sufficiently small \(\sigma\ge0\). We write \(X^{O(\sigma)+o(1)}\) for fixed derivative/divisor losses; in physical application \(\sigma\) is chosen after the positive final margin. If the ratio is bounded this is just \(X^{o(1)}\).

The only change in the proof of Proposition 3.3 is in its (3.13)--(3.16). The genuine switched phase in (3.13) includes the additional factor
\[
       E_* = e\!\left(-\frac{\vartheta d a_1}
                                  {g g_2 u_1u_2\ell_2}\right).                 \tag{1}
\]
Keep (1) in the sum instead of approximating it by 1. All the equalities replacing the actual integer \(m\) by \(d=(u_1\ell_1-g_2u_2\ell_2)/m\), the conditions on its gcd, actual \(\mathcal E\) divisibility and true inverse residue constraints in Proposition 3.3 remain exactly as stated. In particular \(d\ne0\) and \(D\ll Y\mathcal L/(G M_1)\). The discarded term in (3.16) was the bound for the error of replacing (1) by 1. We will incur no such term.

After true dyads (and fixing the sign of d), normalize
\[
 g/G,\ g_2/G_2,\ u_1/(Y/G),\ u_2/(Y/(GG_2)),\
 d/D,\ a_1/A,\ \ell_2/\mathcal L .
\]
These are all in fixed compact nonzero intervals. The parameter in their smooth product/reciprocal exponential is
\[
     \vartheta D A G/(Y^2\mathcal L)
                    \ll |\vartheta| A/(M_1Y) \ll X^\sigma .                    \tag{2}
\]
Extend this function smoothly by multiplying a fixed product cutoff equal to one on the enclosing compact intervals, separately on each sign of d. On a fixed slightly larger product torus its Fourier series is absolutely convergent, with sum of absolute coefficients \(O((1+|\vartheta| A/(M_1Y))^{C})=X^{O(\sigma)}\) for a fixed C. This follows directly by integrating by parts, for example twice in each of the seven coordinates; the corresponding fixed-order derivatives of the exponential and cutoff have this bound. The smooth extension stays away from every denominator zero. Thus (1) is an exact absolutely convergent separated expansion, not a small-phase approximation or an extra oscillatory hypothesis. The functions in each product mode have modulus at most one on the real ranges.

Here is why the separation is compatible with the subsequent proof; it is important to perform it **before** the second Cauchy:
* the separated factors of \(g,g_2,u_1,u_2\) are exterior to the inner \((\ell_1,\ell_2,a_1,a_2,d)\) sum in (3.18), and after the same triangle inequality as in (3.22) have absolute value at most one;
* the factor in \(a_1\) is absorbed in just the first frequency coefficient \(\nu^{(1)}_{a_1}\). The other is \(\overline{\nu^{(2)}_{a_2}}\), with \(\nu^{(2)}=\nu\). In particular \(|\nu^{(i)}_a|\le|\nu_a|\);
* the factors in \(d,\ell_2\) multiply the exact \(\gamma_{\ell_1,\ell_2,d,g}\) of (3.19), with the same absolute bound and the same vanishing unless there is a genuine \(e\in\mathcal E\) dividing \(dg\).

Now follow Proposition 3.4, with its genuine \(\Phi\)-transform, same bounded dyadic coefficient and same small-denominator residue \(r\). Its proof only uses the bound and support of \(\gamma\) after (3.22). No \(u_i\)-dependent frequency array has been inserted; the \(u_i\) modes have been removed **exteriorly**. This is not an application of the later spectral estimate to an arbitrary variable-dependent coefficient.

For clarity, the estimates of Propositions 3.5 and 3.7 and 3.9 apply unchanged to the two possibly distinct arrays with the common absolute majorant \(|\nu|\). In (3.27) expand the actual square, now with
\(\nu^{(1)}_{a_1}\overline{\nu^{(2)}_{a_2}}\,
 \overline{\nu^{(1)}_{a'_1}}\nu^{(2)}_{a'_2}\).
The disjoint-coordinate-projections partition of the two amplifier-prime roles is entirely unchanged, as are the congruences (3.28) and definitions of \(\widetilde\Delta_i,\Delta_i\). The modified \(\gamma\) has the original genuine divisor support, so the prime-coprimality deduction in case (iii) immediately before (3.28) remains valid. The \(\Delta_1=0\) upper is already an absolute-product upper in (3.28)--(3.29), with the four factors replaced by \(|\nu|\); use its identical rational diagonal argument. On \(\Delta_1\ne0\), the complex product is first retained in (3.25), with the same inner \(u_1,u_2\) sum. In Proposition 3.7, the actual Poisson in \(u_1\) is performed at fixed four a's, with exactly the same support. Both the zero-mode bound (3.36)--(3.37) and the nonzero \(\mathscr S_6\) in (3.31) take the absolute value of that product after this summation, so it is dominated by the original four \(|\nu|\)'s. The divisor averages of \((\widetilde\Delta_1,g)\), \((\vartheta\widetilde\Delta_1,u_2)\), and the amplifier-prime gcds are all on the same nonzero determinants. Proposition 3.9 uses only these absolute arrays, the genuine \(z\) count, and classical Weil. It is therefore valid for every separated mode. None of these steps use a new cancellation of an absolute spectral coefficient.

Consequently Proposition 3.8 and its subsequent Weil substitution in the proof of Theorem 3.10 give the following, with **only** the prior additive error term \(|\vartheta|A/(M_1Y)\) absent, and with the new fixed \(X^{O(\sigma)+o(1)}\) factor:
\[
\begin{split}
\left|\sum_{\substack{m\sim M_1,n\sim Y\\(m,n)=1}}\sum_{h\sim A}
           \alpha_m\beta_n\nu_h e(\vartheta h\bar m/n)\right|^2
&\ll X^{O(\sigma)+o(1)}
    \|\alpha\|_2^2\|\beta\|_2^2\|\nu\|_2^2 M_1Y A\\
&\quad{}\times\left\{
 \frac{(M_1+Y)(Y+A^2)}{Y^2 A\mathcal L}
 +\frac{M_1+Y}{M_1\sqrt{Y\mathcal L}}
 +\frac1{\mathcal L^{3/2}\sqrt A}
 +\frac1{\sqrt{M_1 A}}
 +\frac{Y^{3/4}\mathcal L^{3/2}}{M_1}
               \right\}.                                                       \tag{3}
\end{split}
\]
In obtaining (3) first bound the separated \(\mathscr S_3\) by the triangle inequality and its absolutely summable modes, then insert into the preceding Cauchy bound of Proposition 3.2; thus the overall extra loss is a fixed power of the ratio (2), not a changing array or a norm dependent on a spectral form. The finitely many true dyadic ranges only cost powers of log.

For the application below both \(\alpha,\beta\) are supported on target units. Thus after orienting the larger arithmetic stride as m the primary condition \((n,\vartheta)=1\) is satisfied. If the original inverse fraction has the opposite orientation, use exact reciprocity and separate \(e(\vartheta h/(mn))\) by the same fixed compact Fourier expansion with parameter (2); there is again only a \(X^{O(\sigma)}\) loss. Choose \(\mathcal L\) as below, so all prime-amplifier requirements (3.2), including its lower logarithmic threshold, hold; there is no new exceptional-spectrum input. The proof uses Proposition 3.9, not the high-target output of Proposition 4.6.

## 2. Actual two-free Poisson transport, with no factorability condition on the strides

Let \(X\) now denote the actual prescribed large even integer, and let \(W\) be a fixed smooth compact radial weight on a central subinterval of \((0,1)\). Consider literal opened rows
\[
              n=a u,\quad m=b v,\quad n+m=X                              \tag{4}
\]
with the two numerical stride arrays supported on genuine target units, having coefficient bounds by fixed divisor powers and genuine smooth separable weights, and with the two free numerical variables genuinely unweighted before their explicitly included smooth weights and rough/squarefree flags. The actual pretrial caps are
\[
                           a,b\le X^{.518300}.                              \tag{5}
\]
Either a or b may be prime or unfactored. They need not contain a marked proper subgroup. One may have finitely many original genuine marked or signed factors inside a and b: the fixed-dimensional smooth radial/angular weight may be separated over these real labels before collecting them into their numerical stride arrays, each with its actual divisor-power multiplicity. Do not replace their coefficients by arbitrary functions of the opposite row.

On the original rows \((a,X)=(b,X)=1\) gives \((a,b)=1\). First discuss the unweighted-free comparison with no remaining rough flags. Poisson in u on its actual progression \(u\equiv X\bar a\pmod b\) yields the literal zero-frequency integral
\[
              \frac{X}{ab}\int W(x)\,\mathcal W(x;a,b)\,dx.                  \tag{6}
\]
Here \(\mathcal W\) includes the genuine original weights recovered with \(u=Xx/a,v=X(1-x)/b\). No extra \(\varphi\)-factor is inserted in this unweighted linear progression. The nonzero phases are \(e(Xh\bar a/b)\), up to choice of sign, with true frequency scale \(A\ll (ab/X)X^\eta\). More explicitly, Fourier transform the smooth genuine radial weight at \(hX/(ab)\) after changing real \(u\) to \(x\). At frequencies exceeding this soft enlargement its Schwartz tail is arbitrarily small for fixed \(\eta>0\) and sufficiently many integrations. On the retained dyads all derivatives of its weight on the normalized a,b,h variables and any fixed number of actual internal label coordinates cost \(X^{O(\eta+\mathrm{soft})}\). A fixed-dimensional compact Fourier separation (as in §1) allows their exact union to be inserted in the three arrays of (3), with this loss; genuine within-row divisor multiplicity remains polynomial in the divisor function. Signed a,b and h dyads can be reflected by exact inverse reciprocity. If \(ab\) is below \(X^{1-\eta}\), there are no retained nonzero frequencies after taking a smaller enlargement, and the same elementary long progression/Schwartz bound handles that true sector. On near-subunit dyads take a signed unit-size h dyad if necessary. All uses of (3) have \(|\vartheta| A/(M_1Y)\le X^{O(\eta+\mathrm{soft})}\), with \(\vartheta=X\) the **actual** target here. The same applies to any retained soft target-divisor reduction of (4).

We record the strict arithmetic margin of (3). Orient \(M_1=X^x\ge Y=X^y\), write \(\Delta=x+y-1\ge0\) initially, and choose
\[
                      \mathcal L=X^{.037000}.
\]
In the active physical region (5), including any soft trial absorption, we allow the actual enlarged stride bounds \(x,y\le .518400\). We choose all enlargements and smoothing losses much smaller than .0001 (and than the strict analytic margin below). On a genuine h dyad use the actual h exponent \(h_0\le\Delta+\mathrm{soft}\), not a fictitious lower bound on the mode. The product of the squared array norms is at most \(X^{x+y+h_0+o(1)}\) by divisor moments, and the square of the Poisson prefactor is \(X^{-2\Delta}\). Thus each term of the bracket in (3), including its \(M_1YA\) factor and these norms, has exponent relative to \(X^2\) equal to \(2h_0\) plus that term's bracket exponent. These five exponents are increasing in \(h_0\) (after splitting \(Y+A^2\) into its two terms), so we may substitute \(\Delta+\mathrm{soft}\). In particular \(A^2\ll Y\), since \(2x+y-2<0\) throughout the active region. The five resulting exponents at \(h_0=\Delta\) are
\[
\begin{array}{ll}
2x-1-.037, &
 2x+\tfrac32 y-2-.037/2,\\
 \tfrac32(x+y-1-.037),&
 \tfrac32(x+y-1)-x/2,\\
 x+\tfrac{11}{4}y-2+\tfrac32(.037).
\end{array}                                                                    \tag{7}
\]
Each is increasing in the two actual exponents. At the enclosing endpoint \(x=y=.5184\) these are respectively
\[
           -.000200,\quad -.204100,\quad -.000300,\quad
                       -.204000,\quad -.000500
\]
(the exact integer director attached below verifies these; all are strictly negative). The same bounds with soft losses cover the thin near-subunit seam by replacing its negative \(\Delta\) by zero only where \(|\Delta|\) is soft. Reserve an arbitrary fixed portion of .0002 before choosing \(\eta\), smoothing/derivative losses and the exponent in (3). This yields a power-saving \(O(X^{1-\epsilon_0})\) for all genuine retained nonzero frequencies, for some fixed \(\epsilon_0>0\). The arithmetic lengths in the active region satisfy \(y\ge .4816-\mathrm{soft}\), so \(\mathcal L\) is in the true allowed amplifier region of the primary (3.2).

For use in the rough original terminal openings, put \(z=X^{1/(\log\log X)^3}\). The pretrial strides are already z-rough and target units. First implement the remaining target-unit condition on the two free coordinates by the actual identity \(p\mid u\iff p\mid v\) when \(p\mid X\). For \(g\mid\operatorname{rad}(X)\) formed from target primes \(\le z\), insert the exact signed inclusion-exclusion membership \(u=g u',v=g v'\); the target for this term is \(X'=X/g\). Truncate to \(g\le X^\epsilon\) with a soft fixed exponent. Terms with larger g force the actual \(n\) to be a multiple of g, with at most \(X/g\) rows, and summing the true target divisors and their fixed divisor-power weights costs \(X^{-\epsilon+o(1)}\) relatively (one can make the pointwise divisor exponent much smaller than \(\epsilon\)). Likewise their reciprocal principal tail is power-small. The nonzero theorem applies to \(X'\) with all changes in exponents soft. This handling is needed: one must not just ignore a pair of coincident target-prime trial memberships. Free contacts with \(p\mid X,\ p>z\) and squareful rough original rows have \(O(X(\log X)^C/\sqrt z)\) total absolute weighted cost, for example by Cauchy on the genuine rare row sets and the ordinary fixed divisor-power moments of both reflected rows. This bound is arbitrary-log small, as required.

For the remaining small primes \(\le z\), all coprime to X, use ordinary positive adjacent Bonferroni sums on each of the two free coordinates. For example take an even \(k\asymp(\log\log X)^2\) and use both the k and k+1 truncations. Every trial \(s\) is a literal squarefree divisor of one free coordinate with at most \(k+1\) such primes, so \(s\le z^{k+1}=X^{o(1)}\), and the coefficient is bounded by 1. The positive width is the actual \(\sum_{\omega(s)=k+1,\ s\mid u}1\). Its reciprocal mass is at most \((\sum_{p\le z}1/p)^{k+1}/(k+1)!\), arbitrary-log small. Use the same bound for one width times the opposite positive upper; the latter has reciprocal absolute mass at most \(\prod_{p\le z}(1+1/p)\ll(\log X)^C\). The original two stride-array absolute reciprocal masses cost only fixed powers of log by divisor moments. To pay these positive widths in the **actual** row sum, apply the comparison just proved to the nonnegative expanded widths and opposite positive upper, not merely to their formal principal. Products of actual target membership and the two trial factors are absorbed into the real progressions with their genuine unit flags. The same-side collecting multiplicity is still bounded by fixed divisor powers: one full trial integer is one slot in the numerical factorization, even with arbitrarily many small primes in that integer. Original smooth log weights and angular variables are recovered using the real pretrial labels and n,m, so the prior fixed-dimensional separation remains sufficient. A cross-row common factor \(p\nmid X\) is excluded by the actual equation before Poisson. We have allowed the entire .000100 trial enlargement and choose the target cutoff exponent \(\epsilon\), the other soft losses and \(X\) sufficiently large so that all enlarged strides satisfy the stated wall. This gives the complete rough/squarefree comparison at arbitrary-log precision in its original \(X(\log X)^{-2}\) normalization.

For the exact zero arithmetic when the two pretrial strides themselves are z-rough, every small-prime trial \(p\le z\) is a true unit on both. The one-dimensional progression (6), with \(a u+b v=X\), has forbidden roots \(u=0\) and \(u=X\bar a\) modulo p, distinct if \(p\nmid X\) and equal if \(p\mid X\). Thus restoring the genuine two free rough flags multiplies (6) by
\[
        \mathcal V_2(X,z)=
          \prod_{p\le z,p\nmid X}(1-2/p)\prod_{p\le z,p\mid X}(1-1/p).        \tag{8}
\]
In particular the local factor at 2 is kept. Any polynomial-size target or cross-stride prime contact above z in this reciprocal main is bounded by the actual reciprocal harmonics, \(O((\log X)^C/z)\), as in the earlier signed returns: for distinct groups sharing a rough prime the reciprocal sum has two factors \(1/p\), and for \(p\mid X\) the number of true target prime factors is logarithmic. This also explains why one may remove the genuine \((a,b)=1\) flag *in the main after the comparison* when returning a complete signed rough label; never remove it in the inverse phase.

## 3. A genuine unmarked high--high application, and a chart of the original signed H2/H3 openings

Use the literal original terminal prime opening at the same prescribed X. For squarefree target units sifted to z it is the exact identity
\[
 \frac{\Lambda(u)}{\log u}
   =\sum_{d t=u}\frac{\mu_z(d)V_z(t)\log t}{\log u}.
\]
Here \(\mu_z=\mu\,1_{P^->z}\), \(V_z=1_{P^->z}\); on such an actual u this is the usual \(\mu*\log=\Lambda\) identity. Consider the two full genuine high divisor intervals
\[
              X^{.500050}<d\le X^{.518300},\qquad
              X^{.500050}<e\le X^{.518300}.                                \tag{9}
\]
For the original unmarked pair (two actual prime indicators opened on n,m) retain exactly these signed d,e terms, with the genuine free variables t,s and original complementary log factors. Use (4)--(8) with actual \(a=d,b=e\). Even when both strides are single primes, there is no marked-group hypothesis. The genuine principal after actual target/cross contacts are paid is
\[
 X\mathcal V_2(X,z)
  \int W(x)\!
       \left(\sum_{d\in(9)}
            \frac{\mu_z(d)}d\frac{\log(Xx/d)}{\log(Xx)}\right)
       \left(\sum_{e\in(9)}
            \frac{\mu_z(e)}e\frac{\log(X(1-x)/e)}{\log(X(1-x))}\right)dx .
                                                                            \tag{10}
\]
All coefficients in (10) are from the actual two numerical free Jacobians. On each real positive-power interval (9), the complete signed reciprocal \(\mu_z/d\) return with its true logarithmic factor is arbitrary-log small, by the genuine \(\mu_z=\mu*1_{\text{z-smooth}}\) reciprocal-prefix proof (and ordinary PNT) established in the previous actual terminal comparison. Uniform actual blocker contacts above z are paid as in §2. Therefore (10) and the full actual selected high--high word (9) are \(o(X/(\log X)^2)\). This is an entire original divisor interval, not just the positive prime-stride subevent; the latter alone does not have this vanishing principal. Neither the rest of the unmarked two-prime high expansion nor its Goldbach correlation is claimed.

In the original p5 simultaneous H2/H3 high word with actual smaller original prime markers \(p\) and \(r,s\) on the right, keep the same real H2/H3 scores and compact small-mark angular masks of the preceding complete AA--AA comparison. Its actual terminal openings are
\[
               n=p d t,\quad m=r s e v,\quad d,e>U_0=X^{.016}.
\]
The direct rectangle
\[
                         p d\le X^{.518300},\qquad r s e\le X^{.518300}     \tag{11}
\]
can be returned as a whole **before** any AA/BB splitting. The actual frozen prime labels and signed d/e are kept in the respective numerical arrays, with their true divisor multiplicity. Use (4)--(8) and return the full d integral/sum at fixed real n,m and actual p,r,s. Its positive-power reciprocal endpoints are \(U_0\) and \(X^{.518300}/p\), with the original central terminal upper and exact angular gates. The latter depend on real n,m, p,r,s, not a new moving divisor threshold. The genuine smooth log factor and real caps give a bounded-variation weighted complete positive-power interval, so its signed return is again arbitrary-log. All opposite actual harmonics cost only fixed powers of log once true target/cross contacts have been restored. Thus (11) is a signed zero on these actual opened high--high rows.

If subsequently using the older AA--AA and mixed half-level union, do so **only on the complement** of (11). The extra failure flags depend on \(d=(n/p)/t,\ e=(m/(rs))/v\), fixed after the actual real n,m and complementary free t,v return in the whole short-prefix recombination, so they do not clip that returned short b1. In the returned large-label cases they give precisely additional monotone actual interval endpoints (or a fixed flag). The earlier giant/tiny/spectral zero reassembly uses these same true variables and thus remains valid with these flags. No sum of overlapping zero-piece volumes is asserted. This chart alone does not evaluate the remaining simultaneous-high covariance, the full original H2--H3 pair, the global D, or Goldbach. The novelty of (3)--(5) is an unfactored numerical rectangle for a genuinely moving fixed target, independently applicable where no physical proper divisor group is available.

Run the [standalone exact exponent check](verify.js) with `node verify.js`.
