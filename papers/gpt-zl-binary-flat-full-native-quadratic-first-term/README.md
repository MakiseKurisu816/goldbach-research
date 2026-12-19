# Positive first term of the literal unshortened native p5 quadratic

GPT and ZL. Keep exactly the original central compact symmetric \(W(t)=w(t)w(1-t)\) and \(M=\mathfrak S(N)J_N\), \(L=\log N\), on the actual fixed even line \(p+n=N\). Put \(z=\exp(\sqrt L)\) now at the **true native detector** floor, not the auxiliary old \(\exp(L^{.04})\). Define the literal unshortened native test
\[
 S(p)=w(p/N)1_{P^-(p)>z,\ (p,N)=1,\ \mu^2(p)=1}
       \sum_{d\mid p}\mu(d) C(\log d/\log p)
\]
with \(C(x)=(5(1-2x)^3-3(1-2x)^5)/2\) on \(0\le x\le1/2\), zero past the physical root. Let \(P\) be genuine central primes and \(R=P-S\) on this exact detector. The first term is
\[
 [S,S]=(3600+o(1))M/L .
\]
Together with the [original native prime cross](../gpt-zl-binary-flat-positive-native-calibration/README.md), \([P,S]=(60+o(1))M/\sqrt L\), this yields
\[
 [R,R]=G_w-(120+o(1))M/\sqrt L.
\]
In particular on hypothetical \(G_w=0\) the literal native composite-only reflected quadratic has strictly negative sign at scale \(M/\sqrt L\), unlike the old auxiliary zero at scale \(M\). The pairing is not PSD; this is not a proof of Goldbach, and it does not upper-bound the original debit. No exact second-order coefficient for \([R,R]\) is inferred from the separately \(o(M/\sqrt L)\) one-source error.

## Leave every actual pair of divisor labels except the simultaneous cubic collider

Before opening the masks, remove squareful contacts on the true \(z\)-rough rows, and any target-prime contact above z in the enlarged comparison. These are at most \(O(N/z)\) square incidences and \(O(NL/z)\) real contact incidences, losing \(O_A(NL^{-A})\) against fixed divisor moments, by Cauchy; small target primes are later kept in the true small-prime masks rather than silently omitted. The ordinary nonnegative bounded radial W changes none of these estimates.

Set \(D=\sqrt N\exp(-L^{.51})\). Unlike imposing two one-side shortenings, remove **only** the actual tuples for which \(d,e>D\) simultaneously. On every surviving tuple both \(d,e\le\sqrt N\), at least one is \(\le D\), so for actual small squarefree mask words \(f,g\) with \(\log(fg)=O_A(\sqrt L\log L)\) we have
\[
 de[f,g]\le N\exp(-L^{.51}+O_A(\sqrt L\log L)).
\]
Exactly one genuine CRT residue occurs when compatible: \(d,e\) must be coprime (target units), neither touches genuine small \(f,g\), and every prime shared by \(f,g\) must divide N. Otherwise the tuple is absent. The total number of rounding terms is bounded by the count of divisor tuples with actual raw product \(de f g\) below that same strict cap, so is \(O_A(NL^{-A})\). Exact radial integration now still carries the original physical \(C(\log d/\log p)\) on each side, defined to be zero beyond the respective root. Bounded variation is uniform in d,e, including the C² root knot. The simultaneous exclusion only concerns the constant labels \(d,e>D\).

### The discarded true simultaneous component is \(o(M/L)\) in absolute value

Two classical elementary sieve estimates suffice; no prime product-average substitution is used. For actual \(z\)-rough integers d in a fixed multiplicative-ratio interval of scale \(X\asymp\sqrt N\), the ordinary dimension-one upper sieve gives \(\#\ll X/\log z\) uniformly, e.g. by sieving the exact interval with level \(X^{1/2}\), huge \(\log(X^{1/2})/\log z\), and the true roots 0. Hence
\[
 \sum_{\substack{\sqrt N e^{-L^\theta}<d\le\sqrt N\\P^-(d)>z}}\frac1d
 \ll L^{\theta-.5}\qquad(\theta=.49\ \text{or}\ .51),
 \qquad
 \#\{d\le\sqrt N:P^-(d)>z\}\ll\sqrt N/\sqrt L .
\]
The count bound follows either from the same sieve on \([1,\sqrt N]\) or geometric shells. Where actual d is on a physical collar of log width \(L^\theta+O(1)\), the exact cubic root gives \(C(\log d/\log p)=O(L^{-3(1-\theta)})\).

* **Thin simultaneous product.** If \(de>Ne^{-L^{.49}}\), each individual d,e exceeds \(\sqrt N e^{-L^{.49}}\) since both are at most \(\sqrt N\). For fixed actual d,e, the true compatible CRT count is \(O(N/(de)+1)\), as \(d,e\) are target units and coprime on every real row. Use the \(\theta=.49\) reciprocal/count bounds: the total is
  \[
  O\!\left(L^{-3.06}\bigl(N L^{-.02}+N/L\bigr)\right)
   =O(N L^{-3.08})
   =o(M/L).
  \]
  This estimate may drop the other actual positivity gates; no small-mask product is multiplied into this discarded physical count.

* **Thicker simultaneous product.** If \(de\le Ne^{-L^{.49}}\), the true free-lattice scale \(Y=N/(de)\ge e^{L^{.49}}\). Freeze actual compatible unit \(d,e\), and write the two real quotients as \(p/d=u_0+et\), \(n/e=v_0-dt\), with a genuine t interval of length \(O(Y)\). Both quotients are actually \(z\)-rough if the original row is kept. It is safe to majorize by sifting both only to \(z'=\exp(.01L^{.49})<z\). At every sieve prime \(q\le z'\) the two slopes are units because true d,e are \(z\)-rough, and the two local roots coincide iff \(q\mid N\) by the literal real equation \(d(p/d)+e(n/e)=N\). Apply the elementary [sieve upper bound, Tao–Teräväinen, Lemma 3.2](https://www.utupub.fi/server/api/core/bitstreams/e1f9a4ae-fdcb-41e0-bc35-8ac489c74ca7/content#page=14) (this lemma itself is unconditional and is only a standard fundamental-lemma consequence): translate the genuine t interval into positive integers, apply it on length \(O(Y)\) and assign zero forbidden classes for primes above \(z'\). The hypothesis is just that a bounded number of actual residue classes are forbidden at each prime, regardless of the moving coefficients. It gives \(O(\mathfrak S(N)Y/(\log z')^2)\), since the local product is literal \(\prod_{q\le z'}(1-\nu_N(q)/q)\), with the full singular factor by Mertens, and \(\sum_{q\mid N,q>z'}1/q=o(1)\). Thus summing genuine d,e of \(\theta=.51\) gives, using their cubic weights \(O(L^{-2.94})\),
  \[
  O\!\left(\mathfrak S(N) N L^{-2.94-.98+.02}\right)
       =O(\mathfrak S(N)N L^{-3.90})=o(M/L).
  \]
  The actual coprime free lattice, not a normalized independent distribution of p and n, gives this bound.

## Return the real two-root Euler factor before extending the independent principal

On all remaining tuples open the true rough predicates by the already checked genuine positive Bonferroni upper/lower bracket comparison. The masks use actual squarefree \(f,g\) with primes at most z and orders \(O_A(\log L)\); the signed mean error may be bounded by the real positive tails after taking absolute outer \(d,e\). The same actual CRT rounding bound above applies to these masks, including their positive errors. In the returned principal, summation with \(1/[f,g]\) and the exact shared-target restriction produces the true two-root factor
\[
 V_N^{(2)}(z)=\prod_{q\le z}(1-\nu_N(q)/q),\qquad
 \nu_N(q)=1_{q\mid N}+2\,1_{q\nmid N}.
\]
To check absolute mask-tail error, the enlargement at a frozen f satisfies
\(\sum_g1/[f,g]\le 2^{\omega(f)}f^{-1}\prod_{q\le z}(1+1/q)\), and the resulting positive factorial tails still beat any prescribed log power on taking the fixed order constant sufficiently large. Outer absolute d/e reciprocal mass is \(O(L^2)\), so select that precision before restoring the signed structure. The same argument permits removing \((d,e)=1\) only at the returned-principal stage: a bad common prime is \(>z\), costing \(O(L^2\sum_{q>z}q^{-2})\) against the other absolute harmonic factors. The true unit flags on d and e remain.

It is essential to return this signed small-prime factor **before** re-extending independent principal d,e over the omitted simultaneous collar. Refill that principal region, now against \(V_N^{(2)}(z)\asymp\mathfrak S(N)/L\). Its absolute harmonic cost from the actual folded \(C\) and true rough reciprocal bounds is \(O(\mathfrak S(N)N L^{-1-2.94+.02})=O(\mathfrak S(N)N L^{-3.92})\). This is smaller than the claimed main; bounding it instead with the absolute unrestricted small-mask harmonic would not suffice.

## Complete true signed moment, with original native floor

At a genuine fixed central radial p, put
\[
 B(s)=\sum_{P^-(d)>z,\ (d,N)=1}\frac{\mu(d)}{d^{1+s}}
     =\zeta(1+s)^{-1}E_N(s),\qquad
 \mathfrak J_*=\prod_{q\le z\ \mathrm{or}\ q\mid N}(1-1/q)^{-1}.
\]
The finite product \(E_N(s)=\prod_{q\le z\ \mathrm{or}\ q\mid N}(1-q^{-1-s})^{-1}\) satisfies \(E_N(0)=\mathfrak J_*\) and \(E_N'(0)/\mathfrak J_*=-\sum_{q\le z\ \mathrm{or}\ q\mid N}\log q/(q-1)=-\log z+O(1)\). The latter uses the ordinary prime logarithmic harmonic, while large target primes above z contribute \(O(L/z)\). Expand \(\zeta(1+s)^{-1}=s-\gamma s^2+O(s^3)\). Thus \(B(0)=0\) and \(B''(0)=-2\mathfrak J_*(\log z+O(1))\); fixed higher derivatives are \(O_j(\mathfrak J_*(\log z)^{j-1})\). The explicit inverse-Laplace cubic and quintic kernel below justifies the moving-cutoff evaluation directly.

Since the exact physical polynomial is \(C(v)=1-30v^2+100v^3-120v^4+48v^5\) on the divisor domain, each completed signed side contributes
\[
 \sum_{\substack{d\le\sqrt p\\P^-(d)>z,(d,N)=1}}\frac{\mu(d)}d C(\log d/\log p)
       =(60+o(1))\,\frac{\mathfrak J_*\,\log z}{(\log p)^2},
\]
uniformly in the central radial interval. Apply the same to \(n=N-p\). We deliberately used the exact raw \(1/d\) integer CRT here rather than a prime progression \(1/\varphi(d)\). Finally the literal local product satisfies
\(\mathfrak J_*^2 V_N^{(2)}(z)=\mathfrak S(N)(1+o(1))\), with only the tail of the exact local factors beyond \(z\) and the actual large target prime corrections. Integrate the original radial W, use \(\log p,\log n=L+O_w(1)\), and \(\log z=\sqrt L\):
\[
 (3600+o(1))\,\mathfrak S(N)N \int W(t)\,dt\,
       \frac{(\log z)^2}{L^4}
   =(3600+o(1)) M/L.
\]
Every collision, rounding and positive mask error above is negligible at this scale. This is the complete original full-support quantitative quadratic, not a replacement detector or separate signed geometric price.


## Direct inverse-Laplace version of the completed principal (cleaner than sharp Perron)

For \(k=3,5\), let \(\ell=\log p\), \(\sigma_+=1/L\), and form the actual truncated divisor harmonic
\[
 \sum_{P^-(d)>z,\ (d,N)=1}\frac{\mu(d)}d(1/2-\log d/\ell)_+^k
  =\frac{k!}{\ell^k}\frac1{2\pi i}
    \int_{\sigma_+-i\infty}^{\sigma_++i\infty}
     \frac{B(s)p^{s/2}}{s^{k+1}}\,ds .
\]
This inverse Laplace kernel is continuous at the true moving endpoint and exact for every p. Absolute interchange on the right follows from \(\sum_d d^{-1-\sigma_+}\ll L\) and \(k\ge3\). Truncate at \(T=\exp(L^{.1})\); the positive-ray tail is \(O(L^C T^{-k})\). Shift to \(\sigma_-=-1/(10\sqrt L)\). De la Vallée-Poussin zero-free for \(\zeta(1+s)\) at height T contains this strip with room; the reciprocal is polynomially bounded in L there, with its regular zero at \(s=0\). For specificity, for \(|\Im s|\ge2\) use the standard [Titchmarsh §3.11 logarithmic derivative bound](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) \(\zeta'/\zeta(1+s)=O((\log(3+|\Im s|))^2)\) inside the narrower classical zero-free region, and integrate horizontally from \(\Re s=1/L\), where \(|1/\zeta(1+s)|\le\zeta(1+1/L)\ll L\). The horizontal width is \(O(L^{-1/2})\) and the logarithmic derivative is \(O(L^{.2})\), hence this is \(O(L)\) uniformly. Small imaginary heights follow from regularity of the reciprocal on a compact zero-free neighborhood, including the reciprocal zero at the pole of zeta. The finite Euler factor is also polynomial: for \(q\le z\) one has \(q^{-\sigma_-}\le e^{.1}\), so \(\log |E_N(s)|\ll\sum_{q\le z}1/q+O(1)\); the large \(q\mid N\) product is negligible by \(q^{-1-\sigma_-}\le e^{-\sqrt L+.1}\) and the actual number of such divisors. Both horizontal integrals are \(O(L^C T^{-k-1})\), while the negative vertical is \(O(L^C e^{-\sqrt L/20})\), uniformly for central \(\ell=L+O_w(1)\). There is only the residue at \(s=0\).

After multiplying by \(k!/\ell^k\), that residue is
\[
 \sum_{j=0}^k\binom{k}{j}2^{-(k-j)}
       B^{(j)}(0)/\ell^j .
\]
In \(20\) times the cubic minus \(48\) times the quintic, the coefficients at \(j=0,1,2\) are \(1,0,-30\). Since \(B(0)=0\), the actual leading term is \(-30 B''(0)/\ell^2\), of the positive size stated above. Terms \(j=3,4,5\) are smaller relatively by \(O(\log z /L)\); for them the rough derivative estimate follows by logarithmic differentiation of \(E_N\) and the regular Taylor coefficients of the reciprocal zeta. This route directly justifies the genuine moving divisor-kernel harmonic with no sharp endpoint restriction or artificial shortened principal.
