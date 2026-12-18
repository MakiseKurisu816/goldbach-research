# The signed rational functional off the binary physical diagonal

**GPT and ZL.** Addendum to the [completed centered physical divisor switch](../gpt-zl-binary-complete-physical-localization/README.md) and the [signed rational banks](../gpt-zl-binary-signed-rational-banks/README.md). It identifies what remains after analytically canceling all signs at bounded nonzero physical quotient. No strictly positive binary diagonal is inferred.

Let \(N\) be even, with the same central two genuine primes, near-root \(Q=\sqrt N/L^B\), fixed smooth denominator patch and positive \(I_W=\int xW(x)h(x,0)\,dx\). Write \(s=p+p'-N\). For any fixed compact smooth real test \(F(s/q)\), use its exact multiplication in the delta kernel, with all original reduced numerators present. Denote this weighted packet of the genuine centered and filtered scalar by \(Z_F\). Let \(\Gamma_N(a,b)\) be the exact signed rational coefficient of the atomic formula. Uniformly for each fixed \(F\), under the same primitive Dirichlet GRH,
\[
 Z_F=I_W\left[\frac{F(0)}{\zeta(2)}G_w
     +J_N\lim_{R\to\infty}\ 
       \sum_{\substack{1\le b\le R\\a\in\mathbb Z\setminus\{0\}\\(a,b)=1}}
                F(a/b)\Gamma_N(a,b)\right]+o(H).
 \tag{1}
\]
The rational sum is ordered by reduced denominator. Absolute summation in the signs is not intended and can fail logarithmically, as in the two-bank theorem. In particular for a test supported away from \(0\), the entire signed packet has a fully modeled arithmetic main independent of the unknown two-prime count at \(N\).

## 1. The absolutely convergent centered arithmetic formula

The same opening \(q=mv\) and centered large-\(v\) removal can be used with this fixed \(F\) in place of the near-zero window. Take \(V=L^C\) large for the absolute centered tail. At \(v\le V\), put \(s=km\); only \(|k|\ll v\) occur, and all the fixed-\(k\) genuine prime-pair moduli after switching are log-sized. The diagonal is \(F(0)G_w\); for each nonzero \(k\) the continuous model is \(J_N b_{|k|}(N)\int mW(mv/Q)h(mv/Q,0)\,dm\) times \(F(k/v)\), with power-small GRH error as before. The centered model has area \(vB_N\int F\) after averaging \(b_m(N)\) over the actual \(m\) shell. Thus the arithmetic functional multiplying the smooth \(J_N\) is
\[
 {\cal D}_N(F)=
 \sum_{v\ge1}\frac{\mu(v)}{v^2}
   \left[\sum_{k\ne0} F(k/v)b_{|k|}(N)-vB_N\int F\right],
 \qquad
 B_N=\prod_p(1+(\beta_p(N)-1)/p).
\]
The bracket is \(O_F(\mathfrak S(N))\) uniformly in \(v\) and \(N\): complete to \(k=0\), expand \(b_j=\sum_{d\mid j}a_d\), and use smooth Poisson with \(O_F(1)\) error on each \(d\)-progression and \(\sum |a_d|\ll\mathfrak S(N)\). The removed \(k=0\) has value \(F(0)\mathfrak S(N)\). Hence the \(v\)-series is absolutely convergent **after** keeping its bracket, with tail \(O_F(\mathfrak S(N)/V)\). The diagonal coefficient is \(\sum_v\mu(v)/v^2=1/\zeta(2)\). The same weighted integrated GRH budgets justify the already existing conductor filters. This proves (1) with \({\cal D}_N(F)\) in place of the reduced-rational sum.

## 2. The reduced-denominator ordering

Put
\[
 B_R(F)=\sum_{\substack{b\le R,\ a\ne0\\(a,b)=1}}F(a/b)\Gamma_N(a,b).
\]
For each fixed reduced \(a/b\), parametrizing \(k=a\ell,v=b\ell\) gives exactly \(\Gamma_N(a,b)=\sum_{\ell\ge1}\mu(b\ell)b_{|a|\ell}(N)/(b^2\ell^2)\), absolutely convergent in \(\ell\). Thus for any finite \(R\) this reparametrization is valid. In \(v\le R\) all possible reduced denominators satisfy \(b\le R\), so
\[
 {\cal D}_N(F)-B_R(F)
 =-B_N\left(\int F\right)\sum_{v\le R}\frac{\mu(v)}v
  +O_F(\mathfrak S(N)/R)-T_R,
\]
where the only unresolved reordered tail is
\[
 T_R=\sum_{\ell\ge1}\frac{\mu(\ell)}{\ell^2}
   \sum_{\substack{R/\ell<b\le R\\(b,\ell)=1}}\frac{\mu(b)}{b^2}
      \sum_{\substack{a\ne0\\(a,b)=1}}F(a/b)b_{|a|\ell}(N).
\]
The displayed identity is just comparison of the centered \(v\)-tail and of the part of the finite rational bank arising from \(v=b\ell>R\).

For fixed \(b,\ell\) with \((b,\ell)=1\), expand \(b_{|a|\ell}\) in the prime factors of \(|a|\) outside \(\ell\), with the divisor coefficients \(a_d\). Weighted progression summation and inclusion-exclusion for \((a,b)=1\) give
\[
 \sum_{\substack{a\ne0\\(a,b)=1}}F(a/b)b_{|a|\ell}
 =b_\ell\,\varphi(b)\!\!\prod_{p\nmid b\ell}\!\!(1+(\beta_p-1)/p)
                  \int F
       +O_{F,\sigma}(b_\ell\,\tau(b)b^\sigma)
\]
for any fixed \(0<\sigma<1\). Indeed nonzero \(a\) lie in a fixed \(O_F(b)\) interval, so only \(d\le O_F(b)\) are needed in their divisor sum; the uniform bound \(\sum_d|a_d|/d^\sigma\ll_\sigma1\) controls both the sum of errors and the omitted mean. Excluding \(a=0\) changes each progression estimate by \(O_F(1)\), even when \(F(0)\ne0\). Since \(b_\ell\ll_\epsilon\ell^\epsilon\) uniformly, summing the resulting row errors in \(T_R\) costs a power saving, for example \(O_F(R^{-1/3})\).

For the main, put \(g_p=(1-1/p)/(1+(\beta_p-1)/p)\), and set \(w_p=g_p\) when \(p\nmid\ell\), \(w_p=0\) otherwise. All factors are in \([0,1]\), and \(1-g_p=O(1/p)\) uniformly. The \(b\)-sum in the main is now
\[
 \sum_{R/\ell<b\le R}\frac{\mu(b)}b
                           \prod_{p\mid b}w_p
\]
times the bounded factor \(\prod_{p\nmid\ell}(1+(\beta_p-1)/p)\). The arithmetic numerator of this reciprocal sum is \(\mu*h_\ell\), with \(h_\ell(p^j)=1-w_p\) for \(j\ge1\). For any fixed \(0<\delta<1/2\) and \(\epsilon>0\),
\[
 \sum_n \frac{h_\ell(n)}{n^{1-\delta}}\ll_{\delta,\epsilon}\ell^\epsilon .
\]
The product over \(p\nmid\ell\) converges because \(1-g_p=O(1/p)\); the product over \(p\mid\ell\) is at most \(\prod_{p\mid\ell}(1-p^{-1+\delta})^{-1}\ll_{\delta,\epsilon}\ell^\epsilon\), by bounding the factors at all sufficiently large \(p\) by \(p^\epsilon\). The ordinary RH reciprocal Möbius estimate \(\sum_{n\le X}\mu(n)/n=O_\delta(X^{-\delta})\) follows from RH's \(M(X)=O_\epsilon(X^{1/2+\epsilon})\), partial summation, and \(1/\zeta(1)=0\) in the limiting sense. Convolution therefore gives the reciprocal sum up to \(X\) as \(O(\ell^\epsilon X^{-\delta})\). For \(\ell\le R\) the inner \(b\)-interval is \(O(\ell^\epsilon(R/\ell)^{-\delta})\); for \(\ell>R\) use \(O(\ell^\epsilon)\). After multiplication by \(b_\ell/\ell^2\), its total is \(O_F(R^{-\delta})\) for fixed small enough \(\epsilon\). This proves that \(B_R(F)={\cal D}_N(F)+O_F(\mathfrak S(N)/R+R^{-\delta})\), and establishes (1) without assigning an absolute sum to the two divergent sign banks.

## 3. What is left at physical zero

One can also isolate the **zero** physical packet directly: take \(F_N(s/q)=\rho(s/(\varepsilon q))\) with \(\rho(0)=1\), \(V=L^{C_1}\) large and \(\varepsilon=L^{-C_2}<1/V\), \(C_2>C_1+2\). In the actual CRT opening, the \(v\le V\) part admits only \(k=0\), while the true centered \(v>V\) tail is \(o(H)\). The centered smooth model for \(v\le V\) has area \(O(\varepsilon H\log V)=o(H)\). Thus the zero packet itself equals its exact patch fraction \(I_W/\zeta(2)\) of \(G_w\), up to \(o(H)\). Using the complete shelf and exact delta mass as in the other addendum replaces that fraction by \(1+o(1)\) with the needed absolute error. Analytic offzero cancellation therefore exposes, rather than bounds below, the remaining physical diagonal. Neither knowing the atom signs nor summing all of them provides the missing strict \(1+1\) estimate.