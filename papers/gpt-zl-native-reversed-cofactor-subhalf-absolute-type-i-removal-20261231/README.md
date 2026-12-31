# Subhalf moving-residue cancellation and a genuine four-variable fixed-target remainder

**GPT and ZL. December 31, 2026.** Take the fixed even target, smooth central weight and the pure composite \(B=-\mu S_b=S_{(1-t)h}-P\) of the companion no-bare-shift identity. Here \(b(t)=t(1-h(1-t))\) is supported up to .501 and \(b(0)=0\). We establish a genuine Type I removal; the surviving Type II estimate needed for Goldbach is **not** proved.

Let \(L=\log N\), \(z=1\) or \(z=\exp(\sqrt L)\), and \(B_z=B1_{P^->z}\). Let \(J\) be a fixed compact subinterval of \((0,1)\), and choose \(Q=N^{1/2-\kappa}\), \(0<\kappa<1/4\). For any fixed \(D,A>0\),
\[
 \sum_{\substack{q\le Q\\(q,N)=1}}\tau(q)^D
  \sup_{I\subset NJ}\left|
    \sum_{\substack{m\in I\\m\equiv N\bmod q}} B_z(m)
  \right|\ll_{\kappa,D,A,b,J} N L^{-A}.                          \tag{1}
\]
Intervals \(I\) may be chosen separately for every \(q\). A bounded fixed smooth radial multiplier is also allowed, by partial summation. This concerns the **one actual residue** \(N\), not simultaneous worst residues for all \(q\); the distinction is used in bounding large common factors. There is no residual positive principal on the left.

## 1. Rectangles and genuine local factors

Open \(m=jv\), \(1<j\le N^{.501}\), with weight \(-b(\log_m j)\). Its arithmetical factors are \(\mu^2(j)\mu(v)1_{(j,v)=1}\), the unit flags \((jv,N)=1\), and the actual least-factor flags on \(j,v\). In particular \(v\gg_J N^{.499}\). For the preliminary cut and mesh errors use the elementary divisor progression bound on a reduced class,
\[
 \sum_{\substack{m\in I\\m\equiv N\bmod q}}\tau(m)
 \ll |I|L/q+\sqrt N ;
\]
split at the smaller divisor, which is at most \(\sqrt N\), and count the other cofactor in its true congruence. Thus on the complete central range the bound is \(O(NL/q)\). As \(|B_z|\ll\tau\), moduli with \(\tau(q)>L^H\) contribute \(O(N L^{-A-1})\) to (1) for \(H\) sufficiently large by the ordinary divisor moments \(\sum_{q\le Q}\tau(q)^C/q\ll_C L^{O_C(1)}\) (bound their indicator by \(\tau(q)/L^H\)). On the remaining moduli we may remove the factor \(\tau(q)^D\) at polynomial log cost and aim for arbitrary savings.

For precision divide each of \(j,v\) into multiplicative intervals of relative width at most \(L^{-K}\) on \([1,N]\) (small initial intervals may be singletons). For each rectangle meeting \(jv\in NJ\), freeze the smooth bounded angular weight, with error \(O_b(L^{-K})\); there are only \(L^{O_K(1)}\) rectangles. Use the rectangles wholly included in a given target interval \(I\), treating the edges by the divisor progression bound just proved. Those partial rectangles only contribute on \(O_J(N L^{-K})\)-length endpoint collars, since the product varies by relative \(O(L^{-K})\) within a rectangle. Thus the total cost for all \(q\) is \(O(N L^{-K+O_{D,H}(1)}+Q\sqrt N L^{O_{D,H}(1)})\). This holds for arbitrary choices of \(I\): each physical allowed pair \(j,v\) lies in only one rectangle. It costs only the number of rectangles subsequently to bound the supremum by the sum of absolute complete box errors independently of \(q\). All mesh and coefficient approximations are made on the genuine joint-squarefree source **before** resolving large common factors. Fixed threshold cuts below can be imposed directly in the boxes.

Fix \(\gamma=\kappa/3,\ \delta=\kappa/12\). Extra small-field blockers will include
\(\mathcal D=T \cdot \prod_{p\le z}p\), where the *additional* integer \(T\le N^3\) may vary across summands; only its prime support matters. The positive convolution
\[
 \mu(n)1_{(n,\mathcal D)=1}=(\mu*c_{\mathcal D})(n),\qquad
 c_{\mathcal D}(w)=1_{\{p\mid w\Rightarrow p\mid\mathcal D\}}
\]
has \(\sum c_{\mathcal D}(w)/w\ll L^C\), and for fixed \(\delta>0\),
\(\sum_{w>N^\delta}c_{\mathcal D}(w)/w\ll_{\delta,A'}L^{-A'}\) for all \(A'\). Indeed at the shift \(\sigma=1/\sqrt L\), all \(p\le z\) have \(p^\sigma\le e\); \(\sum_{p\le z}1/p\ll1+\log L\). For the divisors of \(T\) above \(L^2\) there are \(O(L)\) primes each contributing \(O((L^2)^{-1+\sigma})\); the rest of \(T\) contributes at most another polynomial log factor to the shifted Euler product. Rankin then gives \(\exp(-\delta\sqrt L)L^{O(1)}\). This argument does not bound the product of *all* small primes by a power of \(N\).

## 2. The genuinely short first slot

For \(j<N^\gamma\), keep \(j\) fixed, including its squarefree, unit and least-factor flags. Open \(\mu(v)1_{(v,jN)=1}1_{P^-(v)> z}\) by the positive convolution above with \(T=jN\). For \(w\le N^\delta\), write \(v=w v'\). For each \(q\) with \((jw,q)=1\) the resulting progression for \(v'\) is the single primitive class \(N\overline{jw}\bmod q\); otherwise there is no contribution. Here \(Y\asymp N/(jw)\gg N^{1-\gamma-\delta}\), so \(Q\le Y^{1/2-c_\kappa}\) for some fixed \(c_\kappa>0\). The classical [Bombieri–Vinogradov theorem for the Möbius function](https://doi.org/10.1016/j.aim.2019.04.055) on these moduli gives \(O_C(Y L^{-C})\) after summing the absolute errors. Its primitive average costs the same after summing \(1/\varphi(q)\): \(\sum_{v'\le Y,(v',q)=1}\mu(v')\ll_C Y L^{-C}\) uniformly here by the same small-blocker convolution with the ordinary Möbius PNT. A box gives differences of two comparable prefixes; if interval maxima are used instead, a log-fine mesh of additive size \(YL^{-K'}\) costs \(O(YL^{-K'}L+Q)\) by the trivial progression bound and loses only a power of log on its complete endpoints. Sum \(N/(jw)\) with the \(c_{\mathcal D}(w)\) weights; the harmonic mass in \(j,w\) is polylogarithmic.

For \(w>N^\delta\) a blind termwise congruence bound with a \(+1\) is insufficient. Before the \(q\)-sum, total absolute tuple multiplicity on physical \(jwv'\le N\) is at most \(N\sum_j j^{-1}\sum_{w>N^\delta} c_{jN\prod_{p\le z}p}(w)/w\ll_C NL^{-C}\) for arbitrary \(C\). At each \(m\), tuple multiplicity is \(\le\tau_3(m)\). In the **actual residue** the number/weight of possible \(q\) is at most a fixed divisor power of \(N-m\). Cauchy on the sparse tuple measure and ordinary shifted divisor moments by Hölder therefore preserve arbitrary log savings. This handles the true tail even after taking absolute values first. Powers of log from boxes do not affect it.

## 3. Two genuine positive-power factors

For \(j\ge N^\gamma\) expand \(1_{(j,v)=1}=\sum_{r\mid(j,v)}\mu(r)\). Terms with \(r>N^\delta\) have total absolute weight after summing over the actual \(q\)'s at most \(N^{1-\delta+o(1)}\): \(r^2\mid m\), the remaining fixed divisor powers on \(m,N-m\) cost \(N^{o(1)}\), and \(\sum_{r>N^\delta}\lfloor N/r^2\rfloor\ll N^{1-\delta}\). This estimate is uniform in the boxes and allowed endpoint choices.

For \(r\le N^\delta\) contributing \(r\)'s are squarefree units and satisfy \(P^-(r)>z\). Write \(j=rj'\), \(v=rv'\); impose \((j'v',rN)=1\), \(P^-(j'v')>z\). All collision multiplicities are kept: the \(\mu(r)\) of gcd inclusion–exclusion is canceled by the \(\mu(r)\) from \(\mu(rv')\). Do not impose \((j',v')=1\) **inside** individual \(r\)-terms; that test is the sum being expanded. The two independent 1-bounded vectors are then the genuine \(\mu^2(j')1_{(j',rN)=1}1_{P^-(j')>z}\) and \(\mu(v')1_{(v',rN)=1}1_{P^-(v')>z}\). Their box scales satisfy
\[
 J'\gg N^{\gamma-\delta},\quad V'\gg_J N^{.499-\delta},
 \quad J'V'\asymp_J N/r^2.
\]
If \((q,r)>1\) no term occurs. Expand the reduced congruence by characters modulo \(q\). The factor involving \(r^2\) and \(N\) has absolute value at most one. A character induced from a primitive character of conductor \(D_0\mid q\) entails only extra coprime flags from \(u=q/D_0\), separately on the two vectors. For \(D_0\le L^{H'}\), the twisted sum of the second vector is \(O_C(V'L^{-C})\) for arbitrary \(C\), uniformly in the extra blockers \(urN\) and \(z\), by the positive convolution and the ordinary small-character Möbius Siegel–Walfisz bound (or additive Fourier expansion of the character and [Davenport's uniform estimate](https://doi.org/10.1093/qmath/os-8.1.313)). This includes the principal character. Across the moduli, \(\sum_{q\le Q}\varphi(q)^{-1}\sum_{D_0\mid q,D_0\le L^{H'}}\varphi(D_0)\ll L^{2H'+O(1)}\). Sum the remaining \(J'V'\ll N/r^2\) over \(r\).

For a dyadic primitive conductor \(D_0\sim R>L^{H'}\) apply Cauchy and the ordinary multiplicative large sieve separately to both vectors, **after fixing \(u\)**, so their extra flag \((j'v',u)=1\) is fixed. On using \(\varphi(uD_0)\ge\varphi(u)\varphi(D_0)\) and the elementary \(\ell^2\) bounds, the contribution relative to \(J'V'\), before the \(u\)-sum, is
\[
 \ll \frac{1}{\varphi(u)}
 \left(\frac1R+\frac1{\sqrt{J'}}+\frac1{\sqrt{V'}}+
                         \frac{R}{\sqrt{J'V'}}\right).
\]
Truncations of the \(D_0\) sum by \(uD_0\le Q\) only decrease this absolute bound. The last term is \(O_J(N^{-\kappa+\delta})\). Now \(\sum_{u\le Q}1/\varphi(u)\ll L\), and dyadic conductors and angular boxes cost fixed powers of log. Take \(H'\) sufficiently large, then the previous small-conductor savings after \(H'\) is set. Summation over \(r\) is harmless. This proves (1), including the actual native subpower rough cut.

## 4. What remains of the prime correlation

For \(z=1\) the companion identity is \([P,B]=M-G+o(M)\). For \(z=\exp(\sqrt L)\) the same holds with \(B_z\): on genuine composite rows \(B=S_{(1-t)h}\), so the established small-least-label bound on the true P-facing pairing is \(O(\eta(1+\log(1/\eta)))M\) in normalized limsup below \(N^\eta\) for fixed \(\eta>0\); first \(N\to\infty\), then \(\eta\downarrow0\). This argument does not claim (1) with a fixed positive-power rough cutoff.

Replace the genuine \(P(n)\) by \(\Lambda(n)/\log n\), at a physical cost \(O(N^{1/2+o(1)})\) on proper prime powers. The unit condition on \(n\) is automatic once \(m\) is a unit. Write \(U=V=N^{1/4-\kappa/2}\), so \(UV=Q\). Vaughan's identity in Dirichlet convolution form is
\[
 \Lambda=\mu_{\le U}*\log-\mu_{\le U}*\Lambda_{\le V}*1
            +\Lambda_{\le V}+\mu_{>U}*\Lambda_{>V}*1 .
\]
The third term vanishes centrally. The first two terms face the same actual \(B_z\) in progressions \(m\equiv N\bmod q\), with \(q\le U\) or \(q\le UV\) and coefficients bounded by a fixed divisor power times \(O(L)\). Any nonunit \(q\) gives no genuine term. The radial factors, including \(\log(n/q)\) for the first term, cost polynomial logs by partial summation using the interval maxima in (1). Thus only the last term remains, and
\[
 M-G =
 \sum_{uv+j\ell=N}
 \frac{W(uv/N)}{\log(uv)}
 \mu(u)1_{u>U}
 \left(\sum_{\substack{d\mid v\\d>V}}\Lambda(d)\right)
 [-\mu(\ell)]\, b(\log_{j\ell}j)
 +o(M),                                                           \tag{2}
\]
where the right \(j\ell\) is a genuine squarefree target unit, \(1<j<(j\ell)^{1/2+d_h}\), \(\ell\gg N^{.499}\), \(d_h\) is the fixed quintic width, and with the native mask \(j,\ell\) are both \(z\)-rough. Both left factors now exceed \(N^{1/4-\kappa/2}\): \(v>V\) is forced by the inner von Mangoldt sum. Although \(j>z\) on the native support, it need not exceed any fixed positive power. The quadruple sum is a real fixed-target signed Type II obstruction, not a claim of cancellation in it. A sufficient upper strictly below \(M\) has not been obtained.