# Direct complete near-root packets for two actual primes: a forced fixed-target signature

**GPT and ZL** · 18 December 2026 · research note

Let \(N\) tend to infinity through even integers, \(L=\log N\), and \(w\) be the real central cutoff of the [direct binary shared-conductor note](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-shared-conductor/README.md), or any fixed smooth compactly supported real weight in \((0,1)\). Its allowed scaled derivative bounds are fixed powers of \(L\) at each fixed order. Let
\[
 P(\alpha)=\sum_{p\ {\rm prime}} w(p/N)e(\alpha p),\quad
 G_w(N)=\sum_{p+p'=N}w(p/N)w(p'/N),\quad
 J_N=\int_{\mathbb R}\frac{w(x/N)w((N-x)/N)}{\log x\,\log(N-x)}\,dx,
\]
where the integrand is zero outside the two central supports. Let \(\mathfrak S(N)=\sum_{k\ge1}\mu(k)^2c_k(-N)/\phi(k)^2\). Fix \(W\in C_c^\infty((1,2))\), \(\eta=.01/Q^2\), and write
\[
 D(\alpha)=\sum_q W(q/Q)\sum_{a\bmod q}^*{\bf1}_{|\alpha-a/q|\le\eta},
 \qquad M=2\eta\sum_qW(q/Q)\phi(q).
\]
The sum includes every reduced numerator and all the integer moduli in the patch, including \((q,N)>1\); distance is on the torus.

**Theorem (Dirichlet GRH).** For fixed \(\delta>0\) and \(A>0\) there exists \(B=B(A,w,W,\delta)\) such that, uniformly over all even \(N\) and
\(\sqrt N L^B\le Q\le N^{1-\delta}\),
\[
 \int_{\mathbb T}D(\alpha) P(\alpha)^2 e(-N\alpha)\,d\alpha
     =M\bigl[G_w(N)-\mathfrak S(N)J_N\bigr]+O_A(NL^{-A}).\tag{1}
\]
All terms are **genuine prime–prime**, not a Möbius/semiprime proxy. For the usual central cutoff \(J_N=(.998+o(1))N/L^2\). With \(W\ge0\) nonzero, a hypothetical zero-Goldbach sequence therefore forces a strictly negative main term \(-M\mathfrak S(N)J_N\) on **every such complete packet**, all at the original target \(N\). Conversely, on each fixed admissible choice of \(W,Q\), a strict fixed-fraction improvement on that negative value, after taking \(A>2\), would prove a positive representation for the targets receiving that improvement. No improvement in this required direction is asserted. This is not the subroot Heath-Brown delta packet, an individual modulus, or a clipped numerator sum.

## Occupation away from short rationals

Choose real even Schwartz \(g\) with smooth Fourier transform identically one on \([-2,2]\); periodize \(Ng(N\cdot)\). Replacing \(D\) by its convolution \(D_s\) with that kernel preserves the integral exactly by Fourier support, and \(\|D_s\|_\infty\ll1\) by determinant spacing and bounded kernel \(L^1\). Write \(V=Q^2/N\), \(K_0=N/Q\), \(R=L^{C_R}\), \(K=R K_0\). Let \(\mathfrak B\) be the union of collars \(\alpha=a/k+\beta\) with \(k\le2K,\ (a,k)=1,\ |\beta|\le3K/(Nk)\). These collars are disjoint for large \(N\) once \(B>C_R+O(1)\), by reduced-fraction spacing and \(K^2/N=o(1)\).

Outside \(\mathfrak B\), \(D_s=M+O(L^{-A'})\) for any fixed initially prescribed \(A'\), on choosing \(C_R\) and then \(B\) large. We recall the elementary geometry argument to specify the exact cut. For \(|v|\le\eta\) put \(\gamma=\alpha+v\), and \(\Gamma=\{(q/Q,(q\gamma-u)N/Q):q,u\in\mathbb Z\}\), of determinant \(1/V\). Its first minimum \(\lambda\) satisfies \(R/V\ll\lambda\ll V^{-1/2}\): a shorter nonvertical vector would give \(0<|q|\le K,\ |q\alpha-u|\le 2R/Q\), a forbidden collar after reduction. A vertical vector has length \(N/Q\gg R/V\). The upper bound is the planar minimum theorem.

Evaluate the primitive count against \(F(x,y)=W(x)g(y/x)\), cut off smoothly to \(|y|\le2T,\ T=L^{C_T}\). Its normalized discarded tail is \(O_j(T^{-j})\) by rapid decay and the \(1/(4Q^2)\) spacing of distinct reduced centers (periodically lifted). The lattice count on \(d\Gamma\) differs from \(Vd^{-2}\int F_T\) by \(O(T^C[1+(d\lambda)^{-1}])\) for some fixed \(C\). For a box of diameter \(O(T)\), slice along the primitive shortest vector; row spacing is \(d/(V\lambda)\), so row rounding costs \(O(1+TV\lambda/d)\), and replacing row lengths by the integral costs \(O(T/(d\lambda))\) by bounded sectional variation. Use \(V\lambda^2\ll1\), and integrate against the fixed mixed derivative of the cutoff weight. Möbius inversion over \(d\ll T/\lambda\) now gives, after division by \(V\), the primitive main \(\int F_T/\zeta(2)\) with error \(O(T^{C+1}L/(V\lambda)+\lambda/T)\). Choose \(C_R\) sufficiently large after \(C_T\), and \(B\) sufficiently large after \(C_R\). Integrating in \(v\) gives \(M+O(L^{-A'})\), because \(\int F=\int x W(x)\,dx\) and elementary totient summation gives \(\sum W(q/Q)\phi(q)=Q^2\int xW(x)dx/\zeta(2)+O_W(Q\log Q)\).

## Numerator invariance through the entire residual resonance

For every \(k\le2K,\ |\beta|\le3K/(Nk)\) there is a bounded \(F_k(\beta)\), independent of the unit numerator \(a\bmod k\), for which
\[
 D_s(a/k+\beta)=F_k(\beta)+O(L^{-A'}). \tag{2}
\]
The independence here is not presumed from equidistribution of neighboring prime sums. Fix \(|v|\le\eta\) in the kernel integral. The individual primitive sum is taken against \(W(q/Q)g(N(u/q-a/k-\beta-v))\), with an irrelevant sign from evenness. Truncate its \(g\)-argument smoothly to \([-2T,2T]\), at integrated cost \(O_j(T^{-j})\) by reduced spacing. Reduced centers \(u/q=a/k\) never occur because \(q\asymp Q\) and \(2K<Q\). Open the remaining primitive pairs by \((u,q)=(bv,bz)\), with weight \(\mu(b)\); to avoid collision with the arc offset call the first reduced integer \(v_1=u/b\). The nonzero determinant \(h=v_1k-az\) satisfies
\[
 0<|h|\ll \frac{1}{b}\left(R+\frac{kQ}N T+\frac{k}{Q}\right)
 \ll R(1+T)/b.
\]
Thus only \(b\ll R(1+T)\) occur. For each \(h,b\), \(z\equiv-h\bar a\bmod k\), and \(v_1=(az+h)/k\) is then determined. The entire real weight of \(z\) is
\[
 W(bz/Q)\,g_T\!\left(N\bigl(h/(kz)-\beta-v\bigr)\right).
\]
It has \(O(1)\) supremum and total variation uniformly even for \(|N\beta|\gg1\): \(h/(kz)\) is monotone, the truncated \(g_T\) has uniformly bounded variation, and \(W\) is fixed. Ordinary summation on a single residue class therefore replaces its \(z\)-sum by \(k^{-1}\int dz\) of this weight with \(O(1)\) error. The integral depends on \(h,b,k,\beta,v\), not on \(a\). Summing this error over \(b,h\), then multiplying by \(N\) and integrating \(|v|\le\eta\), costs \(O(R(1+T)L/V)\ll L^{-A'}\). The resulting integrated expression is \(F_k(\beta)\), bounded since it approximates the bounded actual \(D_s\). The excluded zero determinant was excluded on the original genuine primitive pairs before opening; equivalently its full Möbius sum is zero, so no spurious common-fraction multiple survives.

For \(k\le K_0/R,\ |\beta|\le\sqrt R/N\), determinant spacing gives more:
\[
 F_k(\beta)\ll L^{-A'}. \tag{3}
\]
Indeed all genuine centers are at distance at least \(1/(2kQ)\ge R/(2N)\) from \(a/k\), while \(\eta=o(1/N)\). The Schwartz tail and neighbor-spacing bound give this for \(D_s\), hence for \(F_k\). In particular the generally non-negligible occupation on the transition \(k\asymp N/Q\) was *not* discarded by measure alone.

## The two true prime poles and their signed singular factors

Write \(J(\beta)=\int w(x/N)e(\beta x)\,dx/\log x\). On the actual disjoint collars the Dirichlet-GRH approximation
\[
 P(a/k+\beta)=\frac{\mu(k)}{\phi(k)}J(\beta)+E_{k,a}(\beta),\qquad
 \sum_{k\le2K}\sum_{a\bmod k}^*
       \int_{|\beta|\le3K/(Nk)} |E_{k,a}(\beta)|^2\,d\beta
 \ll K^2 L^C                                                   \tag{4}
\]
holds. For clarity this uses the per-character estimate in [the shared-conductor paper, §2(ii)](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-shared-conductor/README.md#2-two-analytic-estimates): for \(J\ge1\), the genuine pole-subtracted prime twist has \(\int_{|r|\le J}|E_\chi(r)|^2dr\ll N J L^C\) under primitive Dirichlet GRH. Its smooth explicit-formula argument uses Gram decay of ordinates after Fourier Plancherel; alternatively the ordinary smoothed Mellin method gives a pointwise \(O(\sqrt{N(1+|r|)}L^C)\), whose extra logarithmic dyadic sum still suffices for (4). Here every central prime exceeds \(k\), so there is no extra imprimitive contact. The principal Gauss sum is \(\mu(k)\), and \(\sum_{\chi\bmod k}|\tau_k(\chi)|^2=\phi(k)^2\). Orthogonality in \(a\), then \(r=N\beta\), bounds each modulus in (4) by \(k(1+K/k)L^C\); summing proves it. This is a numerator-averaged \(L^2\) bound, not a pointwise square-root assumption at individual fractions.

Since \(\|P\|_2\ll\sqrt N\), the total integrated cost of replacing \(P^2\) by the squared pole on \(\mathfrak B\), against bounded \(D_s-M\), is \(O(\sqrt N K L^C+K^2L^C)\ll NL^{-A}\) on increasing \(B\). On its complement the actual \((D_s-M)P^2\) has integral \(O(NL^{-A'})\). We can make replacement (2) multiplying the squared pole too, since its squared modulus has total mass \(O(NL^C)\) on these disjoint collars, by (4) and the bound for \(P\). We now sum the **exact target phase** \(e(-Na/k)\) over all primitive numerators, giving \(c_k(-N)\). Thus the discrepancy from \(MG_w(N)\) is
\[
 \sum_{k\le2K}\frac{\mu(k)^2 c_k(-N)}{\phi(k)^2}
 \int_{|\beta|\le3K/(Nk)}[F_k(\beta)-M]J(\beta)^2e(-N\beta)\,d\beta
       +O_A(NL^{-A}).
\]

The absolute singular tail is uniformly tiny for \(Y\ge N^{\delta/2}\):
\[
 \sum_{k>Y}\frac{\mu(k)^2|c_k(N)|}{\phi(k)^2}
 \le Y^{-1/2}\prod_{p\nmid N}\left(1+\frac{\sqrt p}{(p-1)^2}\right)
               \prod_{p|N}\left(1+\frac{\sqrt p}{p-1}\right)
 \ll Y^{-1/2}N^{o(1)}.
\]
The latter product is \(N^{o(1)}\) by separating bounded and large primes of \(N\); without the inserted square-root moment the full absolute mass is a fixed log power. Since \(K_0/R\ge N^{\delta/2}\), the entire interval \(k>K_0/R\) is negligible **after**, not before, the signed numerator sum. For \(k\le K_0/R\), (3) applies for \(|\beta|\le\sqrt R/N\), and the full collar contains this range. The remainder is negligible from the decay \(|J(\beta)|\ll_j N L^{C_j}(1+N|\beta|)^{-j}\); take \(C_R\) sufficiently large relative to the chosen derivative losses. Hence extend the integral to the entire real line, replace \(F_k-M\) by \(-M\), and restore all \(k\ge1\) with arbitrary log saving. Fourier inversion gives \(\int_{\mathbb R}J(\beta)^2e(-N\beta)\,d\beta=J_N\). This proves (1). In particular neither the sign of a narrow critical slab nor the Goldbach lower bound emerges from a principal term silently counted twice.
