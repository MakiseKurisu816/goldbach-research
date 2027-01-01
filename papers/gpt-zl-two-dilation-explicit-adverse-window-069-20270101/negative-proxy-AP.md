# Negative-sign rough proxy AP and a marked positive-composite cross comparison

GPT and ZL, January 1, 2027. This is a companion to the independently reviewed [general real-character completed-hyperbola \(\lambda\) AP](../gpt-zl-all-alignment-small-conductor-exceptional-macro-floor-20270101/positive-rough-proxy-AP.md). It extends that particular elementary AP proof to the negative sign gate, and gives an explicit weighted marked cross main useful for the fixed small-conductor exceptional-window optimization. The earlier external project note [aed26de](https://github.com/MakiseKurisu816/goldbach-research/blob/aed26de928118656eb787d87a46c0ba487327c55/notes/fixed-even-exceptional-all-target-b-to-zero-20270101.md) also treats both proxy signs and broader conductors. No novelty priority, unconditional prime distribution theorem, or ordinary Goldbach claim is made.

Keep \(L=\log N,\ r\le\exp(L^{1/5})\), \(\chi\bmod r\) primitive real nonprincipal, \(z_0=\exp(L^{3/5})\). Write \(\lambda=1*\chi\), \(T(n)=\lambda(n)R_{z_0}(n)\), and
\[
 Y_-(n)=1_{\chi(n)=-1}R_{z_0}(n)\,(\chi*\log)(n)/\log n
\]
for \(n>1\). This score is nonnegative on actual units, including prime powers, and equals 1 at the common primes \(\chi(p)=-1\). Let
\[
 J_z(s)=L(s,\chi)\prod_{p\le z_0}(1-1/p)(1-\chi(p)p^{-s}),\quad
 m_z=J_z(1),\quad m_z'=J_z'(1).
\]
For \(N^c\le X\le N\), \(c>0\) fixed, \(D\le X^{2/3-\eta}\), \(\eta>0\) fixed, reduced progression \(a\bmod d,\ (d,r)=1\), and arbitrary subset \(\mathcal A\) of unit classes mod \(r\), we have the same fixed-divisor-power weighted maximal AP discrepancy as (1) in the companion for the following main:
\[
 \sum_{\substack{n\equiv a(d)\\ n\bmod r\in\mathcal A}}Y_-(n)w(n/X)
 =
 \frac{|\mathcal A_-|}{\varphi(r)\varphi(d)} X
 \int w(u)\left(m_z+\frac{2m_z'}{\log(Xu)}\right)du
 +{\cal E}_{d,a,\mathcal A},
 \qquad
 \sum_{d\le D}\tau(d)^H\max|{\cal E}_{d,a,\mathcal A}|
 \ll X\exp(-c_1L^{1/4}).                                     \tag{1}
\]
As there \(\mathcal A_-=\{c\in\mathcal A:\chi(c)=-1\}\). In this formula the \((X,d)\) family denotes genuinely numerical moduli on the respective physical scale \(X\); it is not a property of actual primes to exponent two-thirds.

If \(\beta=1-a\) is an exceptional real zero with \(b=aL\) bounded above, \(b>0\), then uniformly also for \(b\to0\) under the class-number lower,
\[
 m_z=(1+o(1))a,\qquad m_z'=(1+o(1)).
 \tag{2}
\]
These are the classical exceptional-tail Euler estimates at subpower floor; \(a\log z_0=o(1)\) even for fixed \(b\). The errors in (1) are negligible on the relative scales under consideration.

## 1. Actual negative gate and harmonic derivative

Use the fixed smooth complementary gate \(\eta(x)+\eta(1/x)=1\), equal to one below \(1/2\) and zero above 2. On an actual \(\chi(n)=-1\) unit row \(n=de\),
\[
 (\chi*\log)(n)/\log n
 =\sum_{de=n}\chi(d)\eta(d/e)(1-2\log d/\log n).
 \tag{3}
\]
It follows by complementing \(d,e\), since the signed logarithmic weight and the character both change sign. It is valid even at \(d=e\), where the logarithmic weight is zero. Unlike a literal hard angular jump the ratio gate has a uniform short/long bound \(d\le2e\). Use the actual nonnegative score in (3) when applying upper/lower Bonferroni to roughness, not the individually signed summands. Positivity follows from the prime-power formula in the first relative macro-floor note.

Open the elementary Bonferroni polynomials of degree \(K\asymp L^{1/4}\) at primes \(p\le z_0\), excluding \(p\mid dr\) already blocked by the progression classes. Distribute the literal \(p\mid de\) as \(1_{p\mid d}+1_{p\mid e}-1_{p\mid d}1_{p\mid e}\), with \(\alpha\mid d,\gamma\mid e\) the resulting numerical assignment. All attached divisors and the number of terms are \(N^{o(1)}\). The scale after \(d=\alpha x,e=\gamma y\) is \(X/(\alpha\gamma)\), and the reduced class pair is multiplied by \((\alpha\gamma)^{-1}\). The original character factor becomes \(\chi(\alpha)\chi(x)\). On each dyadic box \(x\asymp U,y\asymp V\), the original gate \(d\le2e\) allows \(U\ll(\gamma/\alpha)V\), in particular \(U\le N^{o(1)}V\). Its rescaled derivatives, including the logarithmic weight, are bounded uniformly at every fixed order; the original \(\log n\asymp L\). If the ratio gate transitions on a box, this follows by differentiating in scaled coordinates where \(d/e\asymp1\); elsewhere it is constant.

Now apply exactly the elementary two Poisson completions and the Weil bound of §1 in the positive \(\lambda\) companion **with the original character on the first variable only**. The same per-modulus \(N^{o(1)}\tau(d)^2\sqrt d\) error holds, because the former \(U\ll V\) is relaxed by at most \(N^{o(1)}\), which simply multiplies the bound \(U/d+r\) or its rapidly decaying small-\(H_0\) variant by that factor. Splitting by actual sign classes and their subsets as there costs \(N^{o(1)}\), not an unproved prime character sum. All nonzero frequencies, dyadic boxes and attached sieve terms summed in \(d\le D\) retain a fixed-power saving.

The zero-frequency \(y\)-integral in a fixed original class \(c_0\bmod r\) with \(\chi(c_0)=-1\) becomes
\[
 \frac{X}{rd}\frac{\chi(\alpha)}{\alpha\gamma}
  \int w(u)\sum_{(x,d)=1}
  \frac{\chi(x)}x\,\eta(\alpha^2x^2/(Xu))
   \left(1-\frac{2\log(\alpha x)}{\log(Xu)}\right)\,du .
\]
The cutoff is one through \(x\ll \sqrt X/\alpha\) and zero from a constant multiple of that endpoint. Since \(\alpha=N^{o(1)}\), the same periodic partial sums extend both the ordinary and logarithm-weighted reciprocal sums at fixed-power cost. Let \(L_d(s)=L(s,\chi)\prod_{p\mid d}(1-\chi(p)p^{-s})\). The new zero principal for this assignment is
\[
 \frac{X}{rd}\int w(u)
 \left\{\frac{\chi(\alpha)}{\alpha^s\gamma}L_d(s)
 +\frac{2}{\log(Xu)}\frac{d}{ds}\left(\frac{\chi(\alpha)}{\alpha^s\gamma}L_d(s)\right)
 \right\}_{s=1}du.
\]
This displays both the sign and the \(\log\alpha\) translation exactly; omitting the marked-divisor derivative would change the answer. If a prime of \(dr\) divides the chosen numerical \(\alpha\gamma\), that assignment has no solutions and is omitted.

The local event \(p\mid de\) in the variable \(s\) has multiplier
\(g_p(s)=\chi(p)p^{-s}+1/p-\chi(p)p^{-s}/p\), precisely the earlier positive AP multiplier at \(s=1\). Thus the full product is
\(\prod_{p\le z_0,p\nmid dr}(1-g_p(s))=\prod(1-1/p)(1-\chi(p)p^{-s})\).
The Bonferroni value and its first derivative differ from this product and its derivative by stretched-exponential factorial tails: \(\sum g_p(1)\ll\log L\) and \(\sum |g_p'(1)|\ll\log z_0\), so differentiation removes one label and only introduces a fixed log power. \(L_d(1), L_d'(1)\) are bounded by fixed log powers using the ordinary periodic character estimates and finite Euler blockers. As in the positive AP proof, the zero errors retain the reciprocal \(d\)-weight and actual radial integral, not its smooth derivative seminorm; summing fixed divisor powers of \(d\) costs only log powers on this part. This justifies the use of subpower radial cells later.

Summing the imposed \(|\mathcal A_-|\) classes, the missing primes dividing \(r\) contribute exactly the factor from \(r\) to \(\varphi(r)\); none carry a character derivative. The \(d\)-factors give \(\varphi(d)^{-1}\) and \(\prod_{p\mid d,p>z_0}(1-1/p)(1-\chi(p)p^{-s})\). The latter differs from one by \(O(L/z_0)\) at 1 and its first derivative is \(O(L^2/z_0)\), both absorbed in the AP error. This proves (1).

For (2), the retained exceptional PNT gives \(\log\) of the tail Euler ratio \(-E_1(a\log z_0)+o(1)\) and logarithmic derivative \((1+o(1))e^{-a\log z_0}/a\). The initial Mertens factor then gives \(m_z\sim a\) and \(m_z'\sim1\). This is also the equivalent signed tilted reciprocal calculation with \(Z(a)=1/\zeta(1+a)\) and \(Z'(a)\sim1\). No uniform additive approximation to \(L(1,\chi)\) is divided by a possibly much smaller quantity.

## 2. Actual directional marked split-prime cross principal

Let \(N\) be any even target and \(U_{-+}\) its exact sign-class subset from the all-alignment note, with fraction \(P_{-+}=|U_{-+}|/|U|\). Fix \(\delta>0\) small. For actual split (rare) primes \(\ell\) with \(z_0<\ell\le N^{1/3-\delta}\), and any bounded nonnegative fixed angular weight \(k(\log_N\ell)\), consider the genuine marked pairing
\[
 {\cal C}=\sum_{\ell}\,k(\log_N\ell)
   \sum_{n+\ell t=N}
     W(n/N)\,Y_-(n)\,\lambda(t)R_{z_0}(t)
         1_{\{n,\ell t\ {\rm units},\ \chi(\ell t)=+1\}} .
\]
One may keep or remove actual squarefree masks at the stated error. This includes the marked least-split-prime representation of a positive composite against a genuine common prime, after replacing that prime by \(Y_-\) and relaxing the least condition positively. In the original squarefree row \(\lambda(\ell t)/2=\lambda(t)\); no extra factor two belongs to this composite weight. The mark here is an actual prime in its true factorization, not an arbitrary numerical modulus.

Exactly as in §2 of the independent all-alignment proof, expand the positive \(t\)-sign \(\lambda(t)=2S_{\chi,h}(t)\) with smooth complementary angular cutoff supported through \(1/2+\delta/10\); open only the \(t\)-roughness with degree-\(K\) small IE, keep \(Y_-(n)\) on scale \(N\), and retain the true sign class of \(n\) and \(\ell t\). The resulting actual modulus \(\ell e d\le N^{2/3-2\delta/5+o(1)}\) fits (1). Here \(e\) is the small roughness divisor and \(d\) the short large-label divisor of \(t\); they are coprime, and repeated/shared target-factor contacts cost the aggregate stretched-exponential divisor-moment error exactly as in that earlier proof. Freeze the smooth kernel on a subpower radial mesh if desired; the numerical modulus multiplicities are fixed divisor powers, so (1)'s weighted error, with the true harmonic/cell-sum treatment of its soft error, is relative-small. There is no reliance on the shorter scale \(N/\ell\) having level two-thirds for the longer divisor of the opposite arm; the proxy AP is on scale \(N\).

The actual small-prime sieve factor for \(e\) is \(\prod_{p\le z_0,p\nmid Nr}(1-1/(p-1))\); its extra conductor factor is canceled exactly by \(|U|/\varphi(r)\), leaving \(P_{-+}e^{-\gamma}\mathfrak S(N)/\log z_0\) after multiplication by the class density. The signed short \(d\)-harmonic return is \((1+o(1)) e^\gamma a\log z_0\), proved by the genuine tilted reciprocal measure, rough Möbius inverse convolution and ordinary Mertens tail in §2 of the all-alignment note, uniformly in the frozen \(t\asymp N/\ell\). The error is relative-small for bounded positive \(b\), also \(b\to0\) under its class-number lower; \(a\log z_0=o(1)\). The AP main of the opposite \(Y_-(n)\) is \((|\mathcal A_-|/\varphi(r))N/\varphi(\ell e d)\int W[u](a+2/\log(n))(1+o(1))\). Since \(\log n=L+O_W(1)\), all factors combine to give
\[
 {\cal C}=(2P_{-+}+o(1))\, b(b+2)M
       \sum_{\substack{z_0<\ell\le N^{1/3-\delta}\\\chi(\ell)=+1}}
          \frac{k(\log_N\ell)}{\ell}
       + o(b^2M).                                             \tag{4}
\]
For \(b\) in a fixed bounded interval away from zero the last error is simply \(o(M)\). In the smaller window its indicated relative precision follows from the stretched-exponential errors; the rare reciprocal sum is \(O(b)\). The formula is uniform also if the actual sign sector is empty, interpreted with absolute \(o(b^2M)\) error. In the adverse odd alignment \(r\mid N\), exactly \(P_{-+}=1/2\), hence the coefficient is \(b(b+2)\) times the actual split reciprocal mass. This is an explicit true weighted directional principal (and thus a positive upper for the marked genuine positive-composite/true-common-prime contamination). It is not a lower for the true prime pair and cannot be stacked with another upper for the same marked cells.

One may instead interchange the proxy roles and use the positive \(\lambda\) AP on scale \(N\) with a true negative \(Y_-\) cofactor gate, retaining the derivative in the short harmonic, whenever the actual mark sign and target sector permit it. Formula (4) is the specified split-mark comparison and no unsigned negative-source distribution has been inserted.
## 3. Entire split-cofactor mark with a negative residual gate

An independent second directional comparison will be useful when the actual marked object is not a prime but the entire all-split squarefree cofactor \(t>1\) of the negative arm. Assume \(P^-(t)>z_0,\ (t,N)=1,\ \chi(p)=+1\) on all its prime factors, hence \(\chi(t)=1\). Keep \(t\le N^{1/3-\delta}\), with \(\delta>0\) fixed, and the genuine nonnegative weight \(\lambda(t)\). Write \(y=\log t/L\). Consider
\[
 {\cal D}=\sum_t\lambda(t)\sum_{n+tq=N}
  W(n/N)\,\frac{T(n)}2\,Y_-(q)\frac{\log q}{\log(tq)}
 1_{\{n,tq\ {\rm units},\ \chi(n)=+1,\ \chi(tq)=-1\}}.
\]
It majorizes the true negative-composite rows in this range of the whole cofactor \(t\) with actual common prime \(q\), since \(Y_-(q)=1\) there. Its principal is
\[
 {\cal D}=(P_{+-}+o(1))\, b M
      \sum_t \frac{\lambda(t)}{\phi(t)} \{b(1-y)+2\}
     +o(b^2 M).                                               \tag{5}
\]
Here the two common signs of \(q\) and \(tq\) coincide. In the adverse aligned odd case \(P_{+-}=1/2\), the two reflected directional main terms therefore have combined coefficient \(bM\sum_t\lambda(t)/\phi(t)\{b(1-y)+2\}\).

Proof: on the required negative class of the residual \(q\), its exact proxy gate is \(Y_-(q)=R_{z_0}(q)S_{\chi,g}(q)\), where \(g(x)=(1-2x)h(x)\) and \(h+h^*=1\), \(h\) supported through \(1/2+\delta/10\) as in §2. Thus \(g=1-2x\) in a fixed neighborhood of zero. Open only this residual gate and its small roughness IE, keeping the positive \(T(n)\) AP on scale \(N\) from the positive companion. This is important: do not require the opposite short divisor to fit an AP at scale \(N/t\). The true modulus \(t e d\le N^{2/3-2\delta/5+o(1)}\) fits the same positive AP theorem. All numerical factors may be made prime to each other, \(Nr\): the small \(e\) and large \(d\) are disjoint, \(t\) is rough, and \((t,d)=1\) is automatic on genuine squarefree original product \(tq\). Restoring that contact after opening costs the same aggregate raw repeated-prime error from some \(p>z_0\) dividing \((t,q)\). At a physical row its occurrence is within the \(p^2\mid N-n\) tail; every possible true \(t\mid N-n\) and all attached divisor and weight multiplicities are bounded by fixed divisor powers. A variable numerical AP modulus \(te d\) can have at most a fixed divisor-power number of factorizations into \(t,e,d\), even with the factor \(\lambda(t)\le\tau(t)\). Thus the stated fixed-divisor-power relative AP remainder applies without a separate factor \(t\)-range. All non-squarefree, large blocked and truncated rough flag errors are paid in exactly this global manner.

The fixed extra logarithmic coefficient \(\log q/\log(tq)\) has bounded scaled radial derivatives on these cells because \(\log q\asymp L\). Freezing the smooth angular weight on the same subpower partition incurs only the already paid stretched-exponential physical error. After the genuine AP principal, the signed rough divisor harmonic for \(g\), at central \(s\asymp N/t\), is
\[
 \sum_{\substack{d\ {\rm sf},\ d\ z_0\text{-rough}\\(d,Nt)=1}}\frac{\chi(d)}{\phi(d)}
          g(\log d/\log s)
 =(1+o(1)) e^\gamma(\log z_0)\left(a+\frac{2}{\log s}\right).
\]
This follows by the same tilted rough Möbius convolution as §2 of the all-alignment note, now with its near-zero affine kernel. Explicitly the exact two near-zero terms are \(D_z[Z(a)+2Z'(a)/\log s-2Z(a)\sum_{p\le z_0}\log p/(p^{1+a}-1)/\log s]\); the last sum term is relatively \(o(1)\) since \(a\log z_0=o(1)\). The removed \(t\)-blockers are harmless uniformly, even at large rank: all \(p\mid t\) exceed \(z_0\), their harmonic loss is \(O(L/z_0)\). The usual small \(e\)-sieve product and actual unit subset density cancel the extra conductor omissions and leave \(P_{+-}e^{-\gamma}\mathfrak S(N)/\log z_0\), now with no extra factor two because \(T(n)\) is halved and the positive AP on a split class has factor two. Multiply \(m_z\sim a\) and this signed harmonic, then \(\log q/\log(tq)=(1-y)+O_W(1/L)\) with \(\log s=(1-y)L+O_W(1)\). This is precisely the factor \(b[b(1-y)+2]/L^2\) in (5); all signs and normalization follow from the exact actual gate. Formula (5) prices the full marked cofactor family rather than only prime \(t\). It also applies restricted to any bounded nonnegative angular weighting of the actual marked \(t\)'s. The genuine harmonic mass \(\sum_t\lambda(t)/\phi(t)\) is \(O_B(b)\) for bounded \(b=aL>0\), so the relative errors quoted at scale \(b^2M\) are valid uniformly. No favorable sign of the unpriced complement is inferred by this comparison alone.
