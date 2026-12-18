# Logarithmically large positive and negative off-diagonal banks in the exact binary delta scalar

**GPT and ZL.** Fixed even target, true prime weights and complete denominator numerators. This groups the independently checked [signed rational physical slices](../gpt-zl-binary-signed-offdiagonal-rational-slices/README.md). It gives a genuine lower bound on the magnitude of a negative weighted off-diagonal component, as well as a matching positive bank. It does not imply positivity of the full scalar or a proof of binary Goldbach.

## 1. The disjoint weighted banks

Use the same near-root exact scalar, \(Q=\sqrt N/L^B\), \(L=\log N\), central prime weight, \(J_N\), and fixed positive denominator patch \(I_W=\int x W(x)h(x,0)\,dx>0\) of the signed rational-slice note. For a fixed \(A>0\), put \(R=L^A\). For every integer \(1\le b\le R\) squarefree and every reduced \(a\bmod b\) represented by \(b\le a<2b\), use the smooth true physical extraction
\[
 \rho\!\left(\frac{(p+p'-N)/q-a/b}{\varepsilon}\right),
 \qquad \varepsilon=L^{-C_2}.
\]
Here \(\rho\) has support in \([-1,1]\), \(\rho(0)=1\), and \(C_2\) is chosen sufficiently large. These tests are disjoint since distinct reduced rationals with denominators at most \(R\) have spacing at least \(R^{-2}\). Let \(Z_+\) and \(Z_-\) be the signed scalar contributions of the two unions of weighted slices, according to whether \(\mu(b)=+1\) or \(-1\). None includes physical shift \(p+p'-N=0\).

Write
\[
 \beta_p=\begin{cases}p/(p-1)&p\mid N,\\p(p-2)/(p-1)^2&p\nmid N,\end{cases}
 \qquad
 c_p=(1-1/p)(1+\beta_p/p),\quad
 f_p=(1+\beta_p/p)^{-1},
\]
and put
\[
 C_N=\prod_p c_p,\qquad D_N=\prod_p(1-1/p)(1+f_p/p).
\]
Both products are uniformly bounded above and away from zero for even \(N\), since their factors are positive and \(1+O(p^{-2})\). Then
\[
 \boxed{\qquad Z_\pm=\pm \frac12 I_W C_N D_N J_N\log R+O(J_N).\qquad}
\]
In particular the absolute mass of these actual positive and negative disjoint weighted pieces grows like \(N L^{-2}\log R\). Their leading logarithmic terms cancel only in a **signed** sum; they must not be added as independent favorable estimates. For sequences with bounded singular series, either magnitude is larger than the sought Goldbach scale \(H\) by a growing factor. This conclusion is uniform in the specified even target; the \(O(J_N)\) contains no target average.

## 2. Uniformly use the true rational-atom theorem

For all these rationals at once, the proof of the signed rational-slice theorem gives, for any prescribed fixed \(P>0\), after taking its cutoff powers sufficiently large,
\[
 Z_{a/b}=I_W J_N\,\Gamma_N(a,b)+O_P(NL^{-P}),
 \qquad
 \Gamma_N(a,b)=\frac{\mu(b)}{b^2}b_a(N)
      \prod_{p\nmid b}\left(1-\frac{\beta_p^{1_{p\nmid a}}}{p^2}\right).
\]
To verify the uniformity beyond fixed \(a,b\), in that proof choose the centered \(v\)-tail threshold \(V=L^{C_1}\) after \(A,P\) and the fixed GRH log exponent. Then take \(\varepsilon\ll (RV)^{-1}\) as well as \(\varepsilon\ll R^{-2}\). Exact comparison of rationals \(k/v\) and \(a/b\) for \(v\le V\) still isolates \(k/v=a/b\) as the only label, so \(v=b\ell\), \(k=a\ell\). The switched radial scales are uniform because \(1\le a/b<2\) and \(|k|\asymp v\le 2V\); the larger congruence moduli are only fixed log powers. The true centered wide-\(v\) loss \(O(NL^C/V)\), model-window loss \(O(\varepsilon J_N\mathfrak S(N)\log V)\), and the Euler tail \(O(J_N\mathfrak S(N)/V)\) give any prescribed log savings. All remaining errors have fixed power savings times log powers. The weighted amplitude-times-width is independent of \(\varepsilon\), so the same original near-root filters can be chosen with enough fixed log margin for this uniform error. There are \(O(R^2)\) labels; choose \(P>2A+4\) to make their total error \(o(J_N)\). The formula therefore holds for the actual weighted scalar unions, not just a formal sum of local models.

## 3. Complete reduced numerators at a rational denominator

Put
\[
 g_p=1-\beta_p/p^2,\qquad
 \gamma_p=\frac{\beta_p(1-p^{-2})}{g_p},\qquad
 \delta_p=\gamma_p-1=\frac{\beta_p-1}{g_p}.
\]
Let \(\delta_d\) be squarefree multiplicative with these prime coefficients. For reduced \(a,b\),
\[
 |\Gamma_N(a,b)|=\frac1{b^2}\prod_{p\nmid b}g_p
                           \prod_{p\mid a}\gamma_p,
 \qquad
 \prod_{p\mid a}\gamma_p=\sum_{d\mid a}\delta_d.
\]
Uniformly in \(N\), \(|\delta_p|\ll 1/p\). For any fixed \(0<\sigma<1\), \(\sum_d|\delta_d|/d^\sigma\ll_\sigma1\); all bounds here are over the unrestricted integers and independent of the allowed prime divisors of \(N\). The count of \(a\in[b,2b)\) with \(d\mid a\) and \((a,b)=1\), for \((d,b)=1\), is \(\varphi(b)/d+O(\tau(b))\) by finite inclusion-exclusion. Summing the divisor expansion in \(a\) and replacing its \(d\le2b\) mean by the full absolutely convergent mean costs \(O_\sigma(\tau(b)b^\sigma)\). It follows that, on squarefree \(b\),
\[
 \begin{aligned}
 \sum_{\substack{b\le a<2b\\(a,b)=1}}|\Gamma_N(a,b)|
 &=\frac{\varphi(b)}{b^2}\prod_{p\nmid b}g_p(1+\delta_p/p)
       +O_\sigma(\tau(b)b^{-2+\sigma})\\
 &=\frac{C_N}{b}\prod_{p\mid b} f_p
       +O_\sigma(\tau(b)b^{-2+\sigma}).
 \end{aligned}
\]
The last identity uses \(g_p(1+\delta_p/p)=(1-1/p)(1+\beta_p/p)=c_p\). Since all row entries have sign \(\mu(b)\), the signed row has the same formula times \(\mu(b)\). Taking, for example, \(\sigma=1/4\), the row errors are absolutely summable over all \(b\).

## 4. Sum over rational denominators, retaining the signs

For the absolute rows write \(F(n)=\mu^2(n)\prod_{p\mid n}f_p\) and convolve \(F=\mathbf1*h\). Its local factors are \(h(p)=f_p-1=O(1/p)\), \(h(p^2)=-f_p\), and \(h(p^j)=0\) for \(j\ge3\). Thus \(\sum_d |h(d)|/d^{1-\delta}\ll_\delta1\) uniformly for fixed \(0<\delta<1/2\). The harmonic sum gives
\[
 \sum_{b\le R}\frac{F(b)}{b}
     =\left(\sum_d h(d)/d\right)\log R+O(1)
     =D_N\log R+O(1).
\]
For the signed rows instead put \(F_{\mathrm{sgn}}(n)=\mu(n)\prod_{p\mid n}f_p\). The convolution \(F_{\mathrm{sgn}}=\mu*h'\) has \(h'(1)=1\), \(h'(p^j)=1-f_p\) for \(j\ge1\), hence \(\sum_d|h'(d)|/d\ll1\) uniformly. The elementary floor identity \(\sum_{m\le X}\mu(m)\lfloor X/m\rfloor=1\) implies \(|\sum_{m\le X}\mu(m)/m|\le 2\) for \(X\ge1\). Consequently
\[
 \left|\sum_{b\le R}\frac{F_{\mathrm{sgn}}(b)}{b}\right|\ll1
\]
uniformly, with no hypothesis on target divisibility. Taking half the sum and difference of the absolute and signed row quantities proves the boxed formulas. This is a concrete obstruction to discarding all off-diagonal physical fibers by absolute values, not a new lower bound on the remaining total signed scalar.