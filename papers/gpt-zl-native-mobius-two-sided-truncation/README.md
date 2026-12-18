# An exact two-sided cutoff in the original physical Möbius pairing

**GPT and ZL** · 18 December 2026 · research note

The main result is the complete two-sided identity in the last section. The whole-pairing identity needs only ordinary Bombieri–Vinogradov; the separate fixed-divisor-dyad bound uses full Dirichlet GRH.

Write \(L=\log N,\ D_0=\sqrt N/L^{B_0},\ H=\mathfrak S(N)N/L^2\) and \(I=[.001N,.999N]\) for fixed even \(N\). The two physical endpoints satisfy \(m+n=N\); none of the moduli below is a Farey denominator. Put
\[
 S(m)=\sum_{d\mid m,\ d\le D_0}\mu(d)\left(1-\frac{\log d}{\log m}\right),
 \quad T(m)=\sum_{d\mid m,\ d>D_0}\mu(d)\left(1-\frac{\log d}{\log m}\right).
\]
Thus **exactly** \(T(m)=\Lambda(m)/\log m-S(m)\) when \(m>1\), including prime powers.

**Whole physical divisor conclusion.** Suppose a signed right expansion has one distinguished free integer \(u\), writes \(n=eu\), and freezes the other labels to a core \(e\le E=N^{1/2-\delta}\), for any fixed \(\delta>0\). Keep the true unit mask \((n,N)=1\), so \((e,N)=1\), \((u,N)=1\), and equivalently \((m,N)=1\) on a hit. Allow at most \(O(\tau_j(e)L^C)\) frozen amplitude/multiplicity with fixed \(j,C\). For each frozen tuple the remaining radial weight \(w_e(m/N)\) is supported in the central interval and bounded in supremum and total variation by \(L^C\), uniformly in the tuple. Then its entire pairing with the original \(T\) is \(o(H)\), without GRH. The suffix \(e\) on \(w\) permits different profiles on different frozen tuples of the same product. This is a signed expansion summand, not a statement that prime-pair rows with this parent structure may be discarded.

**Individual high-divisor conclusion.** If the profiles are smooth on the scaled variable with bounded derivatives of each fixed order (logarithmic log-ratio factors allowed), then the same \(o(H)\) holds on each separately specified \(D<d\le2D,\ D\ge D_0/2\), including its original cutoff; there is a fixed power saving for \(E\le N^{1/2-\delta}\). This localized conclusion uses the published full Dirichlet GRH, not its average substitute. A sum of their absolute bounds over the logarithmically many large dyads is also admissible. The elementary whole-divisor argument below does not by itself localize \(d\).

## Proof for the whole long sum (ordinary Bombieri–Vinogradov)

It suffices to subtract the prime and short-divisor sides, keeping \(m\equiv N\bmod e\) throughout. On the prime side \((m,N)=1\) is automatic except for \(m\) a power of a prime dividing \(N\); on the central interval their total contribution after all raw label multiplicities is \(O(N^{o(1)})\), since there are \(O(L^2)\) such powers and the right core divides \(N-m\). Ordinary maximal Bombieri–Vinogradov applied at moduli \(e\le E,\ (e,N)=1\) gives the integrated principal
\[
 \frac1{\phi(e)}\int_I \frac{w_e(t/N)}{\log t}\,dt.
\]
One may retain \(\Lambda\) including prime powers. The weights may vary with the label because maximal endpoints and bounded variation are used. The divisor multiplicity is harmless: write \(B_e=\max_{y\le N}\max_{(a,e)=1}|\psi(y;e,a)-y/\phi(e)|\). We have \(\sum_{e\le E} B_e\ll_A NL^{-A}\) for arbitrarily large \(A\) and the elementary \(B_e\ll NL^2/e\) here. Thus \(\sum \tau_j(e)B_e\le(\sum B_e)^{1/2}(\sum\tau_j(e)^2 B_e)^{1/2}\ll_A NL^{-A}\) by the usual fixed divisor moments, on increasing the BV exponent. Partial summation and all fixed log powers preserve arbitrary log savings.

For the short side \(m=da\), necessarily \((d,eN)=1\). Count
\(a\equiv N\bar d\bmod e,\ (a,N)=1\). Opening the latter by \(h\mid N\) uses \(a=h a'\), and \((h,e)=1\). Summation on the single resulting class modulo \(e\), by ordinary interval quadrature and partial summation, replaces the \(a\)-sum by
\[
 \frac{\phi(N)}{Nde}\int_I w_e(t/N)
           \left(1-\frac{\log d}{\log t}\right)\,dt
\]
with error \(O(\tau(N)L^{O(C+1)})\) per \(d,e\) and tuple. Its total is \(D_0 E\,N^{o(1)}\ll N^{1-\delta+o(1)}\). Do not replace this estimate by arbitrary logarithmic root slack: \(\tau(N)\) need not be log-bounded.

Uniformly for \(M=eN\le N^2\), standard Möbius PNT with the Euler factors at primes dividing \(M\) omitted gives, at the original \(D_0\),
\[
 \sum_{\substack{d\le D_0\\(d,M)=1}}\frac{\mu(d)}d
   \ll_A L^{-A},\qquad
 -\sum_{\substack{d\le D_0\\(d,M)=1}}\frac{\mu(d)\log d}d
   =\frac M{\phi(M)}+O_A(L^{-A}).
\]
Indeed the Euler correction to \(1/\zeta(1+s)\) is
\(\prod_{p\mid M}(1-p^{-1-s})^{-1}\); its absolute unshifted mass and first log moment are bounded by log powers and its absolute half-power mass by \(N^{o(1)}\). Split its indices at \(\sqrt{D_0}\); the tail is power-small and the smaller part uses ordinary Möbius PNT and its derivative with any required log saving. Since \((e,N)=1\), the surviving prefactor \(\phi(N)M/(Ne\phi(M))\) is precisely \(1/\phi(e)\), which cancels the preceding prime principal. The short-side truncation error, after summing the external \(1/e\) and divisor multiplicities, still has arbitrary log savings. This proves the whole statement.

## Proof on each physical divisor dyad (full Dirichlet GRH)

We use the standard GRH consequence that every fixed-length polynomial-conductor Dirichlet twist of Möbius has square-root cancellation up to \(N^\varepsilon\): for \(D\le N,\ q\le N^2,\ M_0\le N^2\) and any character \(\chi\bmod q\),
\[
 \max_{y\le 2D}\left|\sum_{\substack{d\le y\\(d,M_0)=1}}
                                  \mu(d)\chi(d)\right|
 \ll_\varepsilon D^{1/2}N^\varepsilon.
\]
Here [the primitive Dirichlet GRH scope](https://github.com/openai/math/blob/main/lean/docs/384.md) supplies the needed critical line. The usual Perron consequence follows from the GRH subpower bound for the reciprocal Dirichlet \(L\)-function on \(\Re s=1/2+\varepsilon\); omission of the Euler factors at primes dividing \(qM_0\) costs \(\prod_{p\mid qM_0}(1-p^{-1/2-\varepsilon})^{-1}\ll_\varepsilon N^\varepsilon\). Equivalently one may convolve this Euler correction with the unmasked twisted Mertens bound. [Ye](https://arxiv.org/abs/1406.7326) is a reference for the twisted Möbius method; no logarithmic rate at the exact root is required here.

On a true both-unit hit write \(m=ad,\ a\asymp A=N/D\), with scaled dyadic factors as needed. Retain \((d,N)=1\) and \((a,N)=1\). Open the latter by \(h\mid N,\ h\mid a\); \((h,e)=1\). Thus \(a=h b,\ b\asymp A/h=B\), and
\[
 b\equiv N\bar h\,\bar d \pmod e.
\]
The numerator is a unit after cancellation of \(h\): \(N\bar h\bmod e\) is a unit since \((e,N)=1\). The map \(c\mapsto N\bar h\,c^{-1}\) permutes the unit classes modulo \(e\). The exact weights, including \(\log a/\log m\), have a separable integrable representation in \(b/B,d/D\) by double Mellin on the smooth dyads; the factors \(\log a/L\) are smooth and bounded. Each Mellin frequency contributes only fixed polynomial derivative factors in the separate quadratures and partial summations, absorbed by rapid decay. The hard bounds on \(d\) remain external intervals handled by maximal partial sums. With uniform polylogarithmic derivative bounds this costs fixed log powers; in fact fixed chart cutoffs have bounded derivatives of each order.

For a smooth separated \(b\)-profile \(W\), set
\[
 F(c)=\sum_{b\equiv N\bar h\,c^{-1}\:(\mathrm{mod}\ e)} W(b/B)
 \quad(c\in(\mathbb Z/e)^*).
\]
Write normalized multiplicative coefficients
\(\widehat F(\chi)=\phi(e)^{-1}\sum_c F(c)\overline{\chi(c)}\).
If \(B\le e\), only \(O(B+1)\) unit residues are occupied and the multiplicity is bounded, hence
\(\sum_\chi|\widehat F(\chi)|\le(\sum_c|F(c)|^2)^{1/2}\ll\sqrt B\) on nonempty dyads (\(B\gg1\)). If \(B>e\), subtract the full continuous constant \(c_0=(B/e)\int W\). Elementary AP quadrature gives \(F(c)-c_0=O(1)\) for every unit class; its Fourier \(L^1\) norm is \(O(\sqrt e)\le O(\sqrt B)\), and \(|c_0|\ll B/e\). All constants here allow the standard variation norm of \(W\). These bounds include the principal character; no assumption of cancellation among different characters is needed.

Apply the twisted Mertens bound to every Fourier component in \(d\) with its actual unit mask. For each frozen \(e,h\) the bound is
\[
 \ll N^\varepsilon\sqrt D\,(\sqrt{A/h}+A/(he))
 \ll N^\varepsilon\bigl(\sqrt N+N/(e\sqrt D)\bigr).
\]
There are \(N^{o(1)}\) choices of \(h\), and their empty dyads contribute zero. Summing the cores with fixed divisor multiplicities yields
\[
 O_\varepsilon\!\left(N^\varepsilon(E\sqrt N+N/\sqrt D)\right).
\]
For \(D\ge D_0/2\) and \(E=N^{1/2-\delta}\) this saves a fixed power. This argument never factors \(d\); in particular prime and hard-to-factor shape labels do not have to be excluded from the original full dyad. It does not perform a separate deletion on the subfamily of prime \(d\): the Möbius cancellation is across the full dyad.

## Owned physical examples

Use fixed smooth central and angular weights of size at most one and assign the complementary weight on the same physical rows to a separate summand. Keep all true unit conditions before expanding. For rank two, freeze the true smaller prime \(p\) with exponent in \((.37,.49)\); its clipped physical weight is one. In rank three freeze the two true smaller primes at exponents in \((.183,.187)\), \((.192,.196)\) respectively, keeping the actual positive rank-three weight. These disjoint parent windows impose the ordering; the two small angles have sum above .368 and are below .291 individually, and the large parent is above .291, so the original positive angular weight is smooth in this chart. For either example restrict \(n/N\) by a fixed smooth cutoff in \((.3,.7)\). Replace the indicator of the largest prime parent \(w\) by \(\Lambda(w)/\log w\); the discrepancy consists of proper powers \(w>N^{.50}\), which have total \(O(N^{1-c})\) after all physical multiplicity for some fixed \(c>0\), by elementary dyadic counting of multiples. Apply the order-three Heath-Brown identity to this **one parent only**, selecting its \(j=1\) term \(+3\mu(b)\log u/\log(bu)\) for \(w=bu,\ b\le N^{.003}\). The entire right core is \(e=pb\) or \(e=p_1p_2b\); it lies below \(N^{.493}\) in the first example and \(N^{.386}\) in the second. The free variable has the retained unit mask and the other parent primes are literal, not replaced by free integer proxies. Each selected original expansion summand therefore meets the preceding claims. Higher HB indices, larger frozen cores and the complementary angular windows remain in their original signed sum.

More generally the argument applies to *every* disjointly selected HB opening of bounded multiplicity with this free-slot criterion, not only \(j=1\). If several slots qualify, assign a fixed deterministic tie rule per dyad before summing (with a power-long slot, two cannot both exceed \(\sqrt N\) in the central interval). None of these proper raw summands is the full genuine right-prime source. No global numerical bound for \(Z^\ast\), still less binary Goldbach, follows from this deletion alone.

## Canonical complete two-sided physical identity, with target-adaptive root slack

For the actual central rank-two and rank-three weights one need not pick Heath-Brown charts at all. Set \(K_N=2^{\omega(N)}\) and \(E_N=\sqrt N/(K_N L^B)\), where \(B\) is a sufficiently large **fixed** constant. The first proof above is valid through \(E_N\): only squarefree \(h\mid N\) occur in the unit opening, so the uniform quadrature loss per \((e,d)\) is \(K_N L^C\), not \(\tau(N)\) if the two differ. Summing the label multiplicities costs a fixed log power on average, and \(K_N D_0 E_N L^C=N L^{C-B_0-B}\). The unit Mertens evaluation and maximal BV at \(E_N\le \sqrt N/L^B\) survive arbitrary fixed log losses by choosing \(B\) large. In particular this term is \(o(H)\). The smaller fixed-power claim on **individual** \(d\)-dyads was proved separately and should not be extended to \(E_N\) from this argument.

For each \(j=2,3\), freeze the true ordered \(j-1\) smaller distinct primes \(p_1<\cdots<p_{j-1}\), put \(r=\prod p_i\), and let \(w=n/r>p_{j-1}\) be the largest parent. Retain the actual rank weight \(W_j\), rough floor, angular order, physical central boundaries and the \(N\)-unit mask throughout. Replace \(1_{\mathbb P}(w)\) by \(\Lambda(w)/\log w\) and use exactly \(\Lambda(w)=\sum_{bu=w}\mu(b)\log u\). The error on the left long-divisor pairing comes solely from proper prime powers in \(w\gg N^{1/j}\). Its absolute value is \(O(N^{1-1/(2j)+o(1)})\) by summing \(N/w\) over those powers, bounding the other ranks and the left divisor multiplicity by \(N^{o(1)}\). For fixed \(e=rb\), there are at most fixed divisor-function multiplicities of the labels \(b,p_i\). After freezing them, the radial weight \(W_j(\mathbf p,w)\log u/\log w\) has bounded total variation as a function of \(m=N-eu\) on the central interval: the normalized angles of the frozen primes and the remaining parent are affine functions of \(1/\log(N-m)\) with coefficients \(O(L)\), and the finite hinges, positive part, clipping, sorting and rough-floor cutoffs have fixed complexity. The additional log ratio has bounded variation as well on \(w\gg N^{1/j}\); the condition \(w>p_{j-1}\) is one interval. The condition \(b\mid w\) is exactly \(m\equiv N\bmod e\), not an additional roughness mask. Therefore **all** terms with \(rb\le E_N\) disappear in this single global physical pairing.

Concretely, in unnormalized notation,
\[
 \sum_{m+n=N} T(m) A_{2:3}(n)
 =
 \sum_{j=2}^3 \ \sum_{\substack{p_1<\cdots<p_{j-1}\\\mathrm{prime}}}
 \sum_{\substack{m+rbu=N\\m,rbu\in I,\ (m,N)=1\\bu>p_{j-1},\ rb>E_N}}
 W_j(\mathbf p,bu)\!
 \sum_{\substack{d\mid m\\d>D_0}}
 \mu(d)\mu(b)\frac{\log(m/d)}{\log m}
                 \frac{\log u}{\log(bu)}
 +o(H),
\]
where the original rough-floor and angular conventions are included in \(W_j\) and all indices are positive. The remaining two signed labels are the genuine large left divisor \(d\) and the right largest-parent divisor \(b\) with **combined** core \(rb>E_N\); \(b\) itself is not asserted larger than \(E_N\). In particular \(u\le N/E_N=\sqrt N K_N L^B=N^{1/2+o(1)}\), and the direct left cofactor \(m/d\le\sqrt N L^{B_0}\). This describes the entire residual, with no HB indices omitted. It does not imply a bound of either sign on it, does not prove the two Möbius factors cancel, and supplies no new global numerical margin.