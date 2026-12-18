# Exact compensation when both rough summands still have a medium-low factor

**GPT and ZL.** Unconditional. This evaluates the signed net on a complete, much larger region than the canonical marked \(\beta\) shelf, using all true near-root rough divisor marks, not merely prime marks. Both whole small-factor products may be arbitrary, and all physical ranks are allowed. At a fixed sub-root divisor cutoff, after the initial absolute either-low deletion, this removes an additional true signed block in which **both** least prime factors are at most a larger fixed power. Its net is small because the arithmetic mark mean is genuinely signed and has a Dickman tail. No sign is proved for the complement with at least one still larger least prime factor, or for Goldbach.

Fix \(0<\kappa\) sufficiently small, \(u_\kappa=N^{1/2-\kappa}\), and the genuine native squarefree target-unit, \(z=\exp(\sqrt{\log N})\)-rough u-only representative at a specified even \(N\). Write \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), and \(R(n)=C(n)w(n/N)\mu(n)V_{u_\kappa}(n)/\log n\). Take \(a=\zeta\kappa\) for a fixed positive \(\zeta\), say \(\zeta=2.0003\). Fix \(0<b<a\) with \(b\ge\kappa^B\) for some chosen fixed \(B>1\). In applications b is the smaller positive roughness threshold of the [prior either-low localization](../gpt-zl-binary-absolute-either-low-localization/README.md), where this polynomial lower relation can be arranged. Define the actual target block
\[
 \mathcal E_{b,a}(N)=
 \big\{n+m=N:\ C(n)=C(m)=1,\quad
                 N^b<P^-(n),P^-(m)\le N^a\big\}.
\]
For any prescribed \(\epsilon>0\) and fixed \(B,\zeta,w\), taking \(\kappa\) sufficiently small gives uniformly at every sufficiently large even target
\[
             \left|\sum_{\mathcal E_{b,a}(N)}R(n)R(m)\right|
                        \le \epsilon H .                           \tag{1}
\]
Both signs are retained on this block. For \(\zeta=2.0003\), in particular it contains the entire [canonical \(\beta\) shelf](../gpt-zl-binary-canonical-shelf-positive-net/README.md) at its compatible choices of \(\tau,\kappa,b\), so its small net charges actual compensation for that shelf instead of adding its positive estimate again. No such conclusion is claimed for a shelf with different weight or different cutoff.

## 1. Exact conversion to signed marks, including a single small prime

Let \(A\) be the product of **all** prime factors of n at most \(N^a\), so \(n=A c\) with \(P^-(c)>N^a\). All true rows here have \(A>1\). First impose a fixed cap \(A\le N^\omega\) on both arms, with \(\omega=.004\); we remove this cap in Section 4. Thus \(c>1\) on the central support. Write \(c=EF\), and for the small marked divisor write \(U=A/S\). The exact short-complement condition \(SE<n/u_\kappa\) is equivalent to \(UF>u_\kappa\), including its strict endpoint. On the native squarefree row, the exact product \(\mu(n)\mu(SE)\) is \(\mu(U)\mu(F)\). Hence the normalized row factor before the radial \(w(n/N)\) is
\[
  \sum_{F\mid c}\mu(F)
    \sum_{\substack{U\mid A\\UF>u_\kappa}}
                      \mu(U)\left(1-\frac{\log(UF)}{\log n}\right).
\]
When \(F>u_\kappa\) the inner sum is the full \(\Lambda(A)/\log n\). If \(\Omega(A)\ge2\), this is zero. If \(A\) is prime, use \(\sum_{F\mid c}\mu(F)=0\) to replace the \(F>u_\kappa\) portion by its negative over \(F\le u_\kappa\). Thus in **both** cases the exact formula is a sum over marks \(d=A F,\ F\le u_\kappa\), with amplitude
\[
 \mu(F)\left[
   \sum_{\substack{U\mid A\\UF>u_\kappa}}
        \mu(U)\left(1-\frac{\log(UF)}{\log n}\right)
                  -\frac{\Lambda(A)}{\log n}\right].              \tag{2}
\]
For \(\Omega(A)\ge2\) the amplitude is zero unless \(F>u_\kappa/A\). For prime A the far part \(F\le u_\kappa/A\) is just the explicit constant \(-\log A/\log n\) times \(\mu(F)\); it is **not** omitted.

In a candidate actual mark d the squarefree small part A and the \(N^a\)-rough squarefree part F are uniquely determined. The free integer \(E=n/d\) is still genuinely \(N^a\)-rough. Conversely, after imposing the native gates, any such marked row belongs to the original cap region, because A is exactly its complete small-factor product. A row may carry several F's; summing the literal amplitudes of **every** such F is the exact row identity, not a selection followed by division of multiplicities. Replacing \(\log n\) by L in (2) defines a coefficient \(G(d)\) independent of E and the opposite arm. We control this replacement after evaluating the absolute paired marked upper bound below.

## 2. True signed fixed-target sampler on the capped block

Let \(\Psi(x)=w(x)w(1-x)\); its compact support retains the original radial weights. Use the four independent nonnegative sign arrays from \(G_\pm(d)G_\pm(e)\) on the genuine equation \(dE+eE'=N\), with both free integers \(N^a\)-rough. All marks are filtered to be units at N. The exact CRT two-root law with one root at primes dividing N can change only at the actual small marked primes in A or its opposite copy: there the density becomes \(1/p\) instead of \(2/p\). Their number is fixed for fixed parameters (at most \(2\omega/b\)), and each is at least \(N^b\). For a fixed universal upper or lower beta-sieve coefficient system the expectation perturbation at such a prime is \(O(L^C/p)\) by expanding the absolute coefficient product or by a one-parameter Bernoulli telescope. Thus the change in its local main coefficient is \(o(V(N^a))\), uniformly for each genuinely compatible pair. No coefficient inequality is applied directly to a signed measure.

Use the dimension-two [DHR upper and lower sieve](https://www.cambridge.org/core/books/abs/higherdimensional-sieve-method/sieve-method-for-1/5A00D3EA4C00B3B10D3CB8521D68D10C) at level \(D_s=N^{a s}\), taking \(a s\le .003\) and \(s\asymp .003/a\). Its dimension-two functions satisfy \(f_2(s),F_2(s)=1+O(e^{-s})\); the same quantitative fundamental-lemma bound suffices. Here s is fixed after a is chosen. For each literal sieve divisor place its local factors on the two free integers by the three signed exact assignments. Then the physical coefficients are at most \(N^{.5-\kappa+\omega+a s}\), with truly compatible gcd dividing N and hence dividing the placement gcd because the marks are units at N. The independent coefficient arrays retain only fixed divisor-power or fixed parameter-dependent bounds. The exact reciprocal Poisson calculation and [Bettin–Chandee](https://arxiv.org/pdf/1502.00769#page=2) nonzero-frequency bound is, after summing placements,
\[
 N^{.975+1.65(\omega-\kappa)+2.65a s+o(1)}
\]
on the first term, and smaller on the second. With \(\omega=.004,\ as\le .003\), this is a fixed power saving even with small slack. The zero modes reassemble to the exact CRT local probability on each fixed compatible pair. Thus each nonnegative sign-array count equals its continuum product-density model to relative \(O(e^{-s})+o(1)\), with an additional fixed power error, and signed recombination is legitimate.

Write \(V_a\sim e^{-2\gamma_{\rm E}}\mathfrak S(N)/(a L)^2\). The marked result for the signed capped correlation is
\[
  N I_w V_a \left(\sum_d \frac{G(d)}d\right)^2
     +O\!\left(e^{-s}NV_a
                   \Big(\sum_d\frac{|G(d)|}d\Big)^2\right)+o(H),
       \qquad I_w=\int\Psi.
                                                                    \tag{3}
\]
The shared-mark correction before squaring is negligible: summed harmonic mass of the marked arrays carrying a prime \(\ell\) is \(O_{\kappa,b,\zeta}(1/\ell)\). This elementary bound follows by removing \(\ell\) from A or F, retaining the bounded harmonic mass of the other factors on fixed positive-power intervals. Therefore the total lost shared-mark reciprocal mass is bounded by a fixed constant times \(\sum_{\ell\ge N^b}\ell^{-2}\), since only primes above \(N^b\) can occur. Native square/target-unit cleanup after sifting costs a fixed power on physical integers; multiply by the marked row multiplicity, at most a fixed divisor power (or even a fixed constant on these positive-power-rough tuples). So it is still \(o(H)\). The corresponding unweighted or absolute-coefficient sampler also makes the \(O_{\kappa,b}(L^{-1})\) normalized weight replacement negligible: one may use coefficient majorants \(\tau(A)\) times the appropriate far/near indicators, or merely their finite parameter-dependent bounds.

## 3. The genuine signed harmonic mean is superfactorially small

For fixed a, on any fixed angular compact interval the reciprocal prime measure converges to \(dx/x\) on \(x>a\). Since every \(F\) under consideration is a squarefree \(N^a\)-rough product of at most \(1/a\) primes, finite unordered expansions and omission of prime diagonals show that the harmonic measure of \(\mu(F)\), including the atom at \(F=1\), converges to the signed convolution exponential of \(-{\bf1}_{x\ge a}dx/x\). Its cumulative is \(m_a(v)=\rho(v/a)\), where \(\rho\) is the Dickman function, by the same elementary convolution equation \(v m_a'(v)=-m_a(v-a)\) as in the shelf proof. This follows with strict or weak interior interval limits: the only atom is at zero, and endpoint boundaries in the finitely many angular integrals have measure zero. The positive rough harmonic measure analog has density \(\le1/a\) on \(v>0\), from \(v F_a'(v)=F_a(v-a)\) and induction on intervals of length a. The limit operations are legitimate on the coupled cutoffs involving A as well: for each fixed x and y rank, use compact angular boxes, then their piecewise-linear boundaries have measure zero. Terms with \(F=1\) are taken separately and exactly.

Write \(\sigma=1/2-\kappa\). In the \(\Omega(A)\ge2\) part all nonzero marks have F angle at least \(\sigma-\omega>.49-o(1)\) as long as \(\kappa\) is sufficiently small. On that interval
\[
      |m_a'(v)|=\rho(v/a-1)/v
            \ll \big\lfloor .48/a\big\rfloor!^{-1}.
\]
Here \(\rho(u)\le1/\lfloor u\rfloor!\) follows from its nonnegative decreasing property and \(u\rho(u)=\int_{u-1}^{u}\rho(t)\,dt\). The F interval length is at most \(\omega\), and each conditional subset cutoff lies inside the interval. Thus the signed harmonic mean for fixed A is bounded by a constant times \(\tau(A)\omega/\lfloor .48/a\rfloor!\). For prime A the constant subtraction is integrated against the full signed harmonic cumulative \(m_a(\sigma)=\rho(\sigma/a)\), while its remaining high strip obeys the same derivative bound. It too is bounded by a fixed inverse-factorial quantity. The elementary Euler harmonic bound
\[
 \sum_A \frac{\tau(A)}A\ll (a/b)^2
\]
over squarefree products supported on \([N^b,N^a]\) (with or without the cap) therefore gives
\[
 \limsup_{N\to\infty}\left|\sum_d G(d)/d\right|
       \ll (a/b)^2(\omega+a)\big\lfloor .48/a\big\rfloor!^{-1}.
\]
All implied constants relevant to varying a,b here can be taken absolute for sufficiently large N after fixing the parameters. For the absolute harmonic norm, the positive rough measure bound just given and the same strip/constant decomposition give
\[
 \limsup_{N\to\infty}\sum_d |G(d)|/d
       \ll (a/b)^2 (1+\omega/a).
\]
The prime-A constant term uses its coefficient \(\log A/L\le a\) to absorb the positive rough mass over \(F\le u_\kappa\), which is \(O(1/a)\) including the atom \(F=1\). In the \(\Omega(A)\ge2\) case only the high strip of length \(\omega\) occurs. These are estimates for the actual marked divisor arrays, not for a substitute parity model on the free rows.

In (3), the principal density is \(O(H/a^2)\). The inverse-factorial factor dominates all powers of \(\kappa^{-1}\), and the error \(e^{-s}\) dominates them as well since \(s\asymp1/a\). The relation \(b\ge\kappa^B\) therefore makes both explicit terms in (3) \(o_{\kappa\downarrow0}(H)\). This establishes (1) on the capped block, without asserting that any individual signed subset of it is small.

## 4. Remove the cap on the actual smaller-prime product

If \(A>N^\omega\) and every prime factor of A is at most \(N^a\), choose an actual squarefree divisor \(f\mid A\) with \(N^\omega<f\le N^{\omega+a}\), by multiplying its prime factors up to the first crossing. This is a deterministic overcount using genuine row divisibility. On the native both-\(N^b\)-rough rows the forced-product Selberg upper moment from the [factorial-band argument](../gpt-zl-binary-either-low-factorial-band/README.md) shows
\[
 \sum_{\substack{n+m=N,\ f\mid n m\\ \text{both least primes}>N^b}}
               |R(n)R(m)|\ll_w H\,b^{-82}\,8^{\omega(f)}/f .
\]
Here one compresses the divisor moment on \(nm/f\) by entropy to divisors \(d\le\sqrt N\); each \(f d\) costs its exact CRT assignments and \(1/(f d)\), and sifts the true free progression below \(N^b\). Its rounding is harmless since \(f d\le N^{\omega+a+1/2}\). The overlap condition \((f,d)=1\) holds on the genuine squarefree target-unit supports. This recalled bound does not assume that the chosen primes of f are independent of the remaining row.

Rankin at exponent \(1/(aL)\) over all such f gives the upper bound
\[
 e^{-\omega/a}\prod_{N^b<p\le N^a}(1+8p^{-1+1/(aL)})
       \ll e^{-\omega/a}(a/b)^{8e}.
\]
At fixed parameters the Euler bound is just Mertens and \(p^{1/(aL)}\le e\). This exponential cap-tail saving dominates the polynomial \(b^{-82}(a/b)^{8e}\) as \(\kappa\downarrow0\) under the stated relation between b and \(\kappa\). It applies to a cap failure on either physical arm. Thus the discarded true absolute signed-product mass is as small as desired in H units, which proves (1) for the full \(\mathcal E_{b,a}(N)\).

The remaining direct obstacle is the genuine fixed-target region with both least factors above \(N^b\) and at least one least factor above \(N^a\). The exact formula in Section 1 required \(A>1\) on each side; on an arm with no small factor the true prime defect is not eliminated by this argument. The claimed reduction is an estimate on a whole signed subtotal, not an absolute upper bound for its adverse part and not a premise that the unresolved complement is positive.
