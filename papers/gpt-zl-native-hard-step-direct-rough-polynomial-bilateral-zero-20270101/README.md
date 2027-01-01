# Native bilateral hard-step divisor contacts by direct rough-polynomial insertion

**GPT and ZL — January 1, 2027.** Unconditional. This is a discontinuous midpoint result in the actual native squarefree carrier. It does not require, or claim, an absolute angular tail estimate for the jump. It is distinct from the previous Lipschitz/Besov restoration of the hard tent through finite-floor exhaustion.

Let \(N\to\infty\) be even, \(L=\log N,\ z=\exp\sqrt L\), and \(W\geq0\) a fixed smooth function supported in a compact subinterval of \((0,1)\), with positive integral. Put \(M=\mathfrak S(N)N\int W/L^2\). The brackets here retain the true \((n,N)=1,\ n+m=N,\ P^-(nm)>z\), and squarefree flags. Define
\[
 J(n)=\sum_{d\mid n,\ d\leq\sqrt n}\mu(d),\qquad
 F(n)=\sum_{d\mid n}\mu(d)(1-2\log d/\log n)_+.
\]
Then
\[
             [J,J]=[J,F]=[F,J]=o(M).                         \tag{1}
\]
In fact the direct estimates below give arbitrary logarithmic savings relative to \(N\). On the actual squarefree carrier \(J=P+O\), where \(O\) is the **signed** hard-step score on odd composite ranks and vanishes on even rank. Thus \(J\) is a discontinuous pure odd-rank detector, not a smooth approximation in an asserted absolute norm. We do not prove \([P,J]=o(M)\).

## 1. Positive rough-polynomial appropriation of the native flag

For integer \(j\geq2\), let \(R_z(j)\) be the indicator that no prime \(p\leq z,\ p\nmid N\), divides \(j\). On the target-unit support this is exactly the native least-prime flag, ignoring the immaterial strict endpoint when \(z\) is itself an integer prime; choose the sieve prime set \(p\leq z\) for the displayed \(P^->z\).

Set \(Y=\exp(L^{3/5})\), so that \(s=\log Y/\log z=L^{1/10}\). Ordinary dimension-one linear-sieve upper/lower divisor weights \(\lambda^\pm_\ell\), \(|\lambda^\pm_\ell|\leq1\), supported on squarefree products of these sieve primes with \(\ell\leq Y\), give genuine pointwise inequalities
\[
     L_z(j)=\sum_{\ell\mid j}\lambda^-_\ell
       \ \leq R_z(j)\ \leq U_z(j)=\sum_{\ell\mid j}\lambda^+_\ell .
\]
In particular \(U_z\geq0,\ D_z=U_z-L_z\geq0,\ D_z(j)\leq2\tau(j),\ U_z(j)\leq\tau(j)\). The ordinary fundamental lemma of the linear sieve at growing \(s\) gives, for any fixed \(A>0\),
\[
  \sum_{\ell}\frac{\lambda^+_\ell-\lambda^-_\ell}{\ell}
       \ll_A L^{-A}.                                          \tag{2}
\]
For example, the fundamental-lemma relative error is \(O(e^{-c s})\) with fixed positive \(c\), enough here. Its dimension-one product hypothesis for \(g(p)=1/p\) is uniform in omitted target primes, since the inverse local product only decreases when primes are omitted. It follows by termwise counting multiples, with \(O(Y)\) total rounding, that
\[
                   \sum_{j\leq N}D_z(j)\ll_A NL^{-A}.          \tag{3}
\]
Here no prime distribution is involved.

The true rough product can be replaced in any of the three signed brackets by the product \(U_z(n)U_z(m)\). Indeed
\[
 0\leq U_z(n)U_z(m)-R_z(n)R_z(m)
       \leq D_z(n)U_z(m)+D_z(m)U_z(n).
\]
Both \(|J(j)|\) and \(|F(j)|\) are bounded by \(\tau(j)\). For example the weighted error from the first term is at most a constant times
\[
 \sum_{n<N}D_z(n)\tau(n)\tau(N-n)^2
 \leq \big(\sum D_z(n)\big)^{1/2}
       \big(2\sum \tau(n)^3\tau(N-n)^4\big)^{1/2}
       \ll_A NL^{-A},
\]
by (3) and ordinary fixed divisor moments, using any larger power-log saving in (3). The reflected error is the same. Inserting or removing the squarefree flags on the **actual** true rough rows has error \(O_A(NL^{-A})\): a repeated prime must be \(p>z\), the union of such rows has cardinality \(O(N/z+\sqrt N)\) on either side, and the same divisor-moment Cauchy bound applies. We remove squarefree on the true rough product first; the sieve-polynomial approximation then uses raw all-integer rows on the target-unit support. No squarefree premise is imposed on the approximating polynomial.

## 2. Hard midpoint and genuine numerical arrays

Use a smooth nonnegative radial partition with bounded overlap, subordinate to intervals of relative width \(L^{-K}\) on the fixed compact radial support, with \(K\) an arbitrarily large fixed constant. On each cell center \(v_0=n_0/N\), freeze \(J(n)\) at the literal numerical cutoff \(d\leq\sqrt{n_0}\), and on the reflected side at \(e\leq\sqrt{N-n_0}\). A discrepancy between the exact and frozen midpoint is possible only if some actual divisor \(d\mid n\) with \(d\asymp\sqrt N\) satisfies
\[
                     |n-d^2|\ll NL^{-K}.
\]
Writing \(n=dt\), this gives \(|t-d|\ll\sqrt N L^{-K}\), so the **union** of all such rows has cardinality \(O(NL^{-K}+\sqrt N)\), independently of the number of cells. This includes the literal equality at the midpoint. Use bounded overlap and fixed divisor moments, including the two upper sieve polynomials, to pay the physical boundary by \(O_A(NL^{-A})\) on choosing \(K\) large. This is a direct discretized half-jump argument; there is no limit of smooth kernels with unbounded and untracked absolute tails.

For \(F\), freezing \(\log n\) at \(\log n_0\) throughout a cell costs \(O(L^{-K-1})\) per divisor by its globally Lipschitz hinge. The same holds on the reflected side and fixed divisor moments pay the approximation.

Each frozen product \(U_z(n)J_{n_0}(n)\) is now an exact numerical divisor polynomial:
\[
 U_z(n)J_{n_0}(n)
 =\sum_{\ell\leq Y,\ d\leq\sqrt{n_0}}\lambda^+_\ell\mu(d)
                   1_{[d,\ell]\mid n}.
\]
For \(F_{n_0}\) insert the independent bounded weight
\((1-2\log d/\log n_0)_+\); its numerical support is the same. Coefficients on \(a=[d,\ell]\) are bounded by \(\tau(a)^2=N^{o(1)}\); \(a\) is squarefree, and we restrict to \((a,N)=1\) on target-unit rows. Entire support is \(a\ll \sqrt N Y=N^{.5+o(1)}\). Reflected arrays are independent and identical in their support bounds.

We may therefore use the raw part of the verified [bilateral Bettin--Chandee two-stride comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/0be2058b3aa710ca7ec014118606d2f183b84630/papers/gpt-zl-two-switched-large-mobius-cofactors-and-bettin-chandee-diagonal-deletion-20261231/README.md), §2 through equation (4), **before** its separate smooth physical restoration. For both numerical arrays with caps \(x=y=.514\) the two strict exponents are \(0.15+1.65(.514)=.9981<1\) and \(1.875(.514)=.96375<1\). Thus the result applies to the actual arbitrary divisor-power coefficients just constructed (in fact with support \(.5+o(1)\)), to each smooth radial mesh weight including its polylogarithmic derivatives, with a fixed power saving relative to \(N\). The true target-unit inclusion-exclusion \(k\mid N\) and its Poisson prefactor remain as in that proof. Sum the fixed power of \(L\) many mesh cells. Dirichlet coefficients, sieve masks, radial cutoff and the hard midpoint are now all genuine independent numerical arrays on the two arms.

The raw zero mode in each cell is exactly
\[
 \varphi(N)\int W_{\rm cell}\,
     \mathbb E_*\!\left[ U_z(\mathcal L)\,H_{1,n_0}(\mathcal L)
                        U_z(\mathcal R)\,H_{2,N-n_0}(\mathcal R)\right],
                                                               \tag{4}
\]
where \(H_i\) is \(J\) or \(F\) and the finite configuration law \(\mathbb P_*\) assigns, independently at each prime \(p\leq 2N,\ p\nmid N\), the labels left only, right only or neither with probabilities \(1/p,1/p,1-2/p\); the prime 2 is excluded since \(N\) is even. This is just the literal harmonic coefficient \(1/(ab)\) for coprime squarefree \(a,b\) and zero for overlapping factors. Divisor polynomials on a configuration count all squarefree products of its selected primes with the same frozen numerical supports. It is the CRT principal, not an assertion about the distribution of actual rough pair factorizations.

## 3. Exact rough replacement in the principal, and blocked zero return

For any fixed \(C>0\), the configuration cardinalities \(\omega_{\mathcal L},\omega_{\mathcal R}\) satisfy
\[
 \mathbb E_*\,2^{C(\omega_{\mathcal L}+\omega_{\mathcal R})}
       \leq\prod_{p\leq2N}\big(1+O_C(1/p)\big)\ll_C L^{C'}
                                                               \tag{5}
\]
for a fixed \(C'\). The same holds under independent one-arm laws below. The linear-sieve pointwise inequalities are true on every such configuration, as they are inequalities for subsets of the sieve prime set. Its marginal equalities \(\mathbb E_*D_z(\mathcal L)=\sum(\lambda^+_\ell-\lambda^-_\ell)/\ell\) and the reflected equality are exactly (2). Bound each polynomial absolutely by \(2^{\omega}\), and repeat the nonnegative Cauchy argument of §1 using (2) and (5). Then the expectation in (4) changes by \(O_A(L^{-A})\) when the two \(U_z\) factors are replaced by the two literal no-small-prime configuration events. The number of radial weights is polylogarithmic (or use their nonnegative integrals summing to \(\int W\)); all savings remain arbitrary.

Condition now on neither side choosing a prime \(p\leq z\). This has probability \(\prod_{p\leq z,p\nmid N}(1-2/p)\leq1\); importantly the prime laws above \(z\) stay unchanged. At every \(p>z,\ p\nmid N\), replace the mutually exclusive assignment by independent Bernoulli left and right choices of probability \(1/p\). The two local laws have total variation \(2/p^2\). A product coupling makes the probability of any disagreement at most \(2\sum_{p>z}p^{-2}\ll1/z\). Applying Cauchy to the exceptional configurations with (5) under each law, the change in the conditional expectation of the product of the two divisor scores is \(O(z^{-1/2}L^{C'})\), hence smaller than every log power. No coprime-disjointness error is estimated by a signed main term.

Under the independent high-prime laws each expectation factorizes. The \(J\) factor at either true radial center is exactly
\[
 T(X)=\sum_{\substack{d\leq X,\ P^-(d)>z\\(d,N)=1}}\frac{\mu(d)}d,
                  \qquad X=\sqrt{n_0}\asymp\sqrt N
             \quad\hbox{or }X=\sqrt{N-n_0}.
\]
We have uniformly \(T(X)\ll_A L^{-A}\) for every fixed \(A>0\). Here is the precise blocked Möbius return, including the massive native sieve primorial. Let \(K_0=N\prod_{p\leq z}p\), and \(h_{K_0}(e)=1\) when all prime factors of \(e\) divide \(K_0\), zero otherwise, with \(h_{K_0}(1)=1\). Euler factors give the exact identity
\[
          \mu(d)1_{(d,K_0)=1}=(\mu*h_{K_0})(d).
\]
Hence
\[
 T(X)=\sum_{e\leq X}\frac{h_{K_0}(e)}e
                         \sum_{u\leq X/e}\frac{\mu(u)}u .
\]
At \(\gamma=1/\log z=L^{-1/2}\) the support-restricted Euler product
\[
 \sum_e\frac{h_{K_0}(e)}{e^{1-\gamma}}
       =\prod_{p\mid K_0}(1-p^{-1+\gamma})^{-1}\ll L^{C}
\]
uniformly in the target. Indeed for \(p\leq z\) one has \(p^\gamma\leq e\), so Mertens and convergent higher powers bound it by a fixed power of \(\log z\); for the extra \(p\mid N,\ p>z\) there are at most \(L/\log z\) of them, each \(p^{-1+\gamma}\leq \exp(1-\sqrt L)\). For any fixed \(0<\xi<.1\), the tail \(e>N^\xi\) in the reciprocal supported sum is at most \(L^C\exp(-\xi\sqrt L)\), negligible even after multiplying by the trivial \(O(L)\) bound for the inner harmonic sum. On the remaining \(e\) one has \(X/e\gg N^{1/2-\xi}\). The ordinary prime number theorem for the Möbius function, in its reciprocal form \(\sum_{u\leq B}\mu(u)/u\ll_A(\log B)^{-A}\) (zero-free-region error and partial summation), gives arbitrarily many uniform log powers. Summing with the displayed harmonic bound proves the claim.

The independent \(F\) factor, when present, is bounded in absolute value by the polylogarithmic first moment of \(2^{\omega}\); thus any of the three products with a \(J\) factor has conditional expectation \(O_A(L^{-A})\). Combining this with (4), the rough replacement costs, the physical hard-cut and squarefree restoration, the result is \(O_A(NL^{-A})=o(M)\). This proves (1) on the one fixed even target, with no average over targets and no absolute angular rank tail.

## 4. What the additional contact does and does not give

For \(n\) squarefree \(>1\) with even rank, squarefree divisor complementation pairs each short divisor with a long divisor of the same Möbius sign, and the full divisor Möbius sum is zero; there is no equality divisor for a squarefree \(n>1\). Hence \(J(n)=0\) on that entire even-rank set. For odd rank it is a signed integer; on primes it is exactly one. Write \(J=P+O\) with \(O\) supported on odd composite rank. In the established hard-even-square convention \(F=P+E\) with \(E\) supported on even composite rank. The new native contacts give, for symmetric radial weight,
\[
 G+2[P,O]+[O,O]=o(M),\qquad
 [P,O]+[E,O]=-2M+o(M).
\]
The second follows from the existing \([E,P]=2M-G+o(M)\) and the new \([F,J]=o(M)\). For an asymmetric weight retain the two explicit reflected orientations instead of doubling. Also \(K=F-J=E-O\) is zero on primes and has \([K,K]=4M+o(M)\) by the existing \([F,F]=4M+o(M)\) and all three new contacts. These are signed physical identities only; \(O\) need not have one sign or a finite unweighted absolute rank tail.

The prime-facing hard jump \([P,J]\) is **not** established by this argument: replacing a prime by a raw short polynomial would be circular, and multiplying the sieve mask into the near-root modulus exceeds the ordinary BV range. If that further contact were proved to vanish it would imply \(G=[O,O]+o(M)\), an alternative signed odd-composite square, but (1) does not prove it, and neither a same-parity strict lower nor Goldbach follows here.
