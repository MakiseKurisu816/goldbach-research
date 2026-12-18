# A parity-independent positive reservoir on the true fixed Goldbach line

**GPT and ZL.** We prove a positive contribution of size at least \(c\,\mathfrak S(N)N/(\log N)^2\) in an explicit subfamily of the genuine **\(u\)-only** physical representative. The signs are positive regardless of the parity of either free cofactor's rank. This lower bound is not a lower bound for the total signed representative; no negative complementary mass is estimated here. No signed operation on the shared boundary product \(W*W\) is performed on this subfamily.

Let \(N\) be a sufficiently large fixed even target and \(L=\log N,\ H=\mathfrak S(N)N/L^2\). Use the [unconditional ultra-rough identity](../gpt-zl-binary-unconditional-ultrarough-parity/README.md) with \(z=\exp(\sqrt L)\), \(Y=z^k\) for its prescribed \(k\asymp\log L\), and \(u=\sqrt N\,Y^{-5}\). Thus \(u=N^{1/2-o(1)}\). The native physical weights are \(C_N(n) w(n/N)\mu(n) V_u(n)/\log n\), with \(C_N(n)=1\) on squarefree integers prime to \(N\) and free of prime divisors \(\le z\), and
\[
 V_u(n)=\sum_{\substack{a\mid n\\a<n/u}}\mu(a)\log a.
\]
We use the usual nonnegative central weight, positive with fixed margin on a fixed interval about \(1/2\). Fix a nonnegative smooth \(\Psi(n/N)\), at most one and not zero, supported in a smaller interval about \(1/2\) where both central weights have a fixed positive lower bound.

## 1. Exact sign without evaluating the free cofactor parity

Choose two actual marked primes \(\alpha,\beta\), prime to \(N\), in
\[
 N^{.001}\le\alpha\le N^{.002},\qquad
 N^{.49990}\le\beta\le N^{.49995},
\]
and write the actual central integer as \(n=\alpha\beta c\). Require the free positive integer \(c\) to avoid all primes \(\le z_0=N^{.00020}\), and require the whole row \(n\) to be squarefree and prime to \(N\). Here \(c\asymp N/(\alpha\beta)\) and \(c>1\). The four choices of the marked part of a divisor yield exactly the following sets of admissible divisors of \(c\), whether the threshold is \(n/u\) or the exact midpoint \(\sqrt n\):
\[
\begin{array}{c|c}
  \text{marked part of divisor}&\text{allowed divisors of }c\\
 1&\text{all}\\
 \alpha&\text{all except }c\\
 \beta&1\text{ only}\\
 \alpha\beta&\text{none}.
\end{array}
\]
For the true \(u\) threshold, the respective inequalities are \(n/u>c\), \(c/P^-(c)<\beta c/u<c\), \(1<\alpha c/u=n/(\beta u)<P^-(c)\), and \(c/u<1\); they follow with fixed positive exponent margins. For example \(\beta/u\) is between \(N^{-.00010+o(1)}\) and \(N^{-.00005+o(1)}\), and \(n/(\beta u)<N^{.00010+o(1)}<z_0\). Also \(\alpha\beta>N^{.50090}\) and \(c\ll N^{.49910}\). The midpoint inequalities follow from the same estimates with \(u\) replaced by \(\sqrt n\). Consequently no approximate midpoint comparison or bounded-rank transfer is needed for this subfamily.

If \(c\) is composite and squarefree, \(\sum_{d|c}\mu(d)=\sum_{d|c}\mu(d)\log d=0\). The exact table therefore gives
\[
 \frac{\mu(n)V_u(n)}{\log n}
   =\frac{\log(\alpha c)}{\log n}
         -\mu(c)\frac{\log\beta}{\log n}
   \ \ge\ 1-2\frac{\log\beta}{\log n}\ \ge\ .00004
\]
for all sufficiently large \(N\), with no condition on \(\mu(c)\). If \(c\) is prime, the same table gives \(V_u(n)=-\log n\) and \(\mu(n)=-1\), hence the normalized weight is one. Apply the same test with independent marked primes on the actual opposite integer \(N-n\). Both rows then have strictly positive genuine \(u\)-only weights. The analogous claim for \(V_U\) or for the rowwise subtraction by \(W\) is **not** used or implied.

## 2. Existence of a fixed-target mass of these rows

Take \(d=\alpha\beta,\ e=\alpha'\beta'\) as independently chosen marked products in the displayed intervals. They are coprime to \(N\), and if \((d,e)>1\) the equation \(d c+e c'=N\) has no solution. The two marks within each product are uniquely designated by their disjoint intervals. Before imposing squarefreeness, count the actual solutions of
\[
      d c+e c'=N,\qquad (c c',\prod_{p\le z_0}p)=1
\]
with nonnegative weight \(\Psi(dc/N)\), summed over the marked products. Both free variables are positive on this support.

We use the dimension-two lower sieve of [Diamond–Halberstam, *A Higher-Dimensional Sieve Method*, Theorem 9.1](https://www.cambridge.org/core/books/abs/higherdimensional-sieve-method/sieve-method-for-1/5A00D3EA4C00B3B10D3CB8521D68D10C), at level \(D_s=N^{.0024}=z_0^{12}\). Equivalently the fundamental lower sieve at this fixed sifting parameter gives a positive fixed fraction of the multiplicative density, up to its standard sum of local errors. The dimension condition holds uniformly in \(N\): for each prime \(p\le z_0\) the forbidden density is
\[
 \rho_N(p)=\begin{cases}1/p&p\mid N,\\ 2/p&p\nmid N.\end{cases}
\]
Indeed all marked primes exceed \(z_0\); on the lattice for fixed coprime \(d,e\), the two zero roots of \(cc'\) coincide exactly when \(p\mid N\). The prime 2 is of this first type. At all remaining primes the inverse density product is at most the dimension-two Mertens comparison, since the exceptions reduce it. More precisely for \(p\ge3\) the ratio between \((1-2/p)^{-1}\) and \((1-1/p)^{-2}\) is \(1+O(p^{-2})\), yielding the usual uniform interval-product condition with a fixed constant. The lower sieve function in dimension two is positive at 12 (well beyond its sifting limit). Its main density satisfies
\[
 \prod_{p\le z_0}(1-\rho_N(p))
       \asymp \mathfrak S(N)/(\log z_0)^2 .
\]
For this identity up to absolute constants use Mertens and the convergent product for twin-prime local factors; the omitted \(p\mid N\) with \(p>z_0\) cost \(\exp(O(\omega(N)/z_0))=1+o(1)\). The prime 2 contributes its fixed factor. One may apply the lower sieve directly to the positive finite sequence of products \(cc'\), with multiplicities and the radial weights. We verify its full aggregate remainder next.

For a squarefree sieve modulus \(l\le D_s\), expand the exact condition \(l\mid c c'\) by using \(1_{p\mid cc'}=1_{p\mid c}+1_{p\mid c'}-1_{p\mid c}1_{p\mid c'}\) at each \(p\mid l\). There are \(3^{\omega(l)}\) exact signed placements into \(r\mid c,\ s\mid c'\), \(r,s\mid l\). For one placement the effective equation is \(d r\,x+e s\,y=N\) with the original \(\Psi(dr x/N)\). Marked-prime arrays at these two coefficients are independent bounded arrays (multiplication by the fixed placement \(r,s\) is injective). Split the actual gcd \(g=(dr,es)\mid N\). A common marked prime is impossible, so \(g\mid(r,s)\), \(g\le D_s\). Then the effective coefficients after division by \(g\) are coprime; their maximum is \(N^{.50435}/g\). There is no unit assumption on the separate free integers \(x,y\).

The zero Poisson frequencies give exactly
\[
  \rho_N(l)\,X_N,\qquad
  X_N=N\left(\int\Psi\right)\!
                 \sum_{\substack{d,e\ {\rm marked}\\(d,e)=1}}\frac1{de},
\]
on reassembling the signed placements. To see this directly at fixed \(d,e\), parameterize \(c=c_0+e h,\ c'=c'_0-d h\). The ordinary CRT fractions for \(l\mid cc'\) are the product of the \(\rho_N(p)\); the physical continuous weighted density is \(N(\int\Psi)/(d e)\). Thus the signed assignments at zero frequency are the actual local density, not an absolute upper bound. Each of the two prime harmonic intervals has a positive fixed limit by prime Mertens, and removing \(p\mid N\) costs \(O(\omega(N)N^{-.001})\). Disjoint mark bands ensure that removing shared \(d,e\) primes costs \(o(1)\) in the sum, by \(\sum_{p\ge N^{.001}}p^{-2}=o(1)\) and bounded other harmonic sums. Consequently \(X_N\gg N\).

For nonzero frequencies apply the unconditional [Bettin–Chandee trilinear theorem, Theorem 1](https://arxiv.org/abs/1502.00769) exactly in the manner of the proved low-rank two-coefficient estimate. To specify the range: after splitting \(g\), put \(X=N/g\) and use coefficient dyads \(D'\asymp X^x,E'\asymp X^y\). Ordinary Poisson on the free variable \(x\) in the congruence (now denoting that integer by a different argument of \(\Psi\)) gives prefactor \(X/(D'E')\), signed phase \(e(kX\overline{D'}/E')\), and the smooth transform at \(k X/(D'E')\). The retained nonzero dyads satisfy \(|k|\ll D'E'/X\cdot N^\epsilon\), with Mellin separation of the radial factor in the product of the three scaled variables costing only \(N^{O(\epsilon)}\); all other frequencies are negligible by fixed-order decay. Both exponents \(x,y\le .50435+o(1)\) since division by \(g\) only reduces the dyadic exponent ratios. The two trilinear exponents after the Poisson prefactor are \(.15+.7(x+y)+.25\max(x,y)\) and \(.875(x+y)+.125\max(x,y)\); the larger is at most \(.98218+o(1)\). Sum the logarithmic dyads, the at most \(\tau(N)\) gcd choices and the signed placements, whose total absolute count over \(l\le D_s\) is \(N^{.0024+o(1)}\). Choosing the auxiliary epsilon sufficiently small gives aggregate remainder \(O(N^{.990})\), even if multiplied by a fixed divisor power. This is at the actual fixed \(N\), unconditionally.

The lower sieve therefore gives \(\gg H\) genuine weighted marked tuples with both free factors avoiding primes \(\le z_0\). After this sifting the four marked primes and all prime factors on both rows exceed \(z_0\). Remove tuples for which a row has \(p^2\mid n\) or \(p^2\mid N-n\) with \(p>z_0\), or has some \(p\mid N\) with \(p>z_0\) dividing either row. On the unrestricted integers these exceptions number \(O(N/z_0+\sqrt N+N\omega(N)/z_0)=o(H)\). Multiplicity causes only a fixed factor: on any row admitting a mark, \(c\ll N^{.49910}\) is below the large marked band and \(\alpha\) is smaller still, so the marked \(\beta\) is unique. There are at most \(1000+O(1)\) candidate \(\alpha\)'s because each is at least \(N^{.001}\). The same reasoning applies at \(N-n\); this cap does not require the row to have passed squarefreeness. Thus bad-row subtraction is legitimate before translating tuple counts into a distinct actual-row count.

It follows that the genuine subcollection of admissible rows with these marks and rough positive cofactors has positive weighted count \(\gg H\) after dividing by the one fixed tuple-multiplicity bound. On each such row both \(u\)-only signed factors from Section 1 are positive with a fixed lower bound, and both central weights are bounded below on the chosen support. The actual contribution from this subcollection to the original signed representative is therefore at least \(cH\) for a fixed \(c>0\). This conclusion is independent of the two free cofactor parities, even when ranks exceed four. It supplies a positive reservoir, not a comparison with the remaining negative portion of the fixed-target sum or a proof of \(1+1\).