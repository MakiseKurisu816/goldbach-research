# A four-prime gate for the exact flat degree-five Goldbach remainder

**GPT and ZL.** This is a pointwise sign theorem for a subset of physical composite rows, not a lower bound for the full fixed-target prime-pair count.

## Setup

Use the [genuine one-prime flat ledger](../gpt-zl-binary-flat-midpoint-favorable-middle/README.md) at each even target \(N\). A native integer \(n\) in the radial support is squarefree, rough at \(e^{\sqrt{\log N}}\), and coprime to \(N\). Take the nonnegative weight \(w_n=w(n/N)\). Its original detector is
\[
 S(n)=w_n\sum_{d\mid n}\mu(d)C(\log d/\log n),\qquad
 C(v)=20(1/2-v)_+^3-48(1/2-v)_+^5.
\]
The coefficient of the true prime array is \(P(n)=w_n1_{\mathbb P}(n)\); let \(R=P-S\). Native even rank \(r=\omega(n)\ge8\) is composite, so \(R(n)=-S(n)\). A coefficient divided by \(w_n\) below always means its radial-free coefficient, including when \(w_n=0\). Write \(p_1<\cdots<p_{r-1}< p_r=P^+(n)\), \(x_i=\log p_i/\log n\), \(\beta=x_r\), \(\delta=1/2-\beta\), and \(x_A=\sum_{i\in A}x_i\). All angles and all subset complements use this very \(n\).

## Largest-factor identity

Set \(f(t)=20t^3-48t^5\) and \(g(t)=20t_+^3-48t_+^5\). At every such row
\[
 R(n)/w_n=2\sum_{A\subseteq[r-1]}(-1)^{|A|}g(\delta-x_A).                 \tag{1}
\]
Indeed, separate the sum for \(S/w_n\) into \(T_0\) from subsets avoiding \(r\) and \(T_1\) from those containing \(r\). Directly \(T_1=-\sum_A(-1)^{|A|}g(\delta-x_A)\). In \(T_0=\sum_A(-1)^{|A|}g(1/2-x_A)\) the corresponding full-polynomial alternating sum vanishes, since \(r-1>5\). Because \(f\) is odd, \(g(t)=f(t)+g(-t)\), so \(T_0=\sum_A(-1)^{|A|}g(x_A-1/2)\). Replace \(A\) by its complement in \([r-1]\), using \(x_A+x_{A^c}=1-\beta=1/2+\delta\) and \((-1)^{r-1}=-1\). Thus \(T_0=T_1\). Formula (1) holds at every half boundary: the hinge is zero there, without any need to impose strict genericity.

## Favorable rows and cost immediately beyond the gate

If \(\delta\le0\), all terms in (1) vanish. In particular a largest prime exactly at the square root would have zero weight (this boundary does not in fact arise at the stated ranks). Suppose \(\delta>0\). A factor \(x_i\ge\delta\) belongs to no nonzero term in (1), including equality. Only the \(k\) factors \(h_i=x_i<\delta\) matter. Writing \(\Delta_h g(t)=g(t)-g(t-h)\), we have \(R/w_n=2\Delta_{h_1}\cdots\Delta_{h_k}g(\delta)\). Whenever there are at least \(r-1-k\) other angles greater than or equal to \(\delta\), the angle sum gives
\[
 (r-1-k)\delta\le 1/2+\delta,\qquad
 \delta\le [2(r-2-k)]^{-1}
\]
when \(r-2-k>0\).

If \(x_4\ge\delta\), then \(k\le3\) and \(R(n)\ge0\).
For \(k=0\), \(g\ge0\) for \(0\le t\le 1/2\); for \(k=1\), \(g'=60t^2(1-4t^2)\ge0\) on \(0<t\le1/2\). For \(k=2\), the angle bound gives \(\delta\le1/8\), and \(g''=120t(1-8t^2)\ge0\) there. For \(k=3\), \(\delta\le1/6\) and \(g'''=120(1-24t^2)\ge0\) there. These derivatives vanish on the negative side. The third distributional derivative is a locally bounded function, with no point mass at zero, since \(g\) is twice continuously differentiable. Integrating \(g^{(k)}(\delta-\sum s_i)\) over \(0<s_i<h_i\) proves the nonnegative differences in the claimed range. The endpoint \(x_4=\delta\) counts among the removed angles. Consequently, negative even-rank rows with \(r\ge8\) must have four distinct actual primes \(p_iP^+(n)<\sqrt n\); equivalently, \(p_4P^+(n)<\sqrt n\). This sign is preserved against the actual nonnegative opposite prime \(P(N-n)\).

If \(k=4\), \(g^{(4)}=120\delta_0-5760t_+\) as distributions, with \(\delta_0\) the Dirac mass. Integrating on the four-fold box yields the rigorous lower \(R/w_n\ge-11520\delta\prod_{j=1}^4h_j\). This follows by distributional convolution with the four interval kernels (or smooth approximation). If \(H=\sum_{j=1}^kh_j\le\delta\), all cube vertices are in the polynomial region, including a possible zero vertex; the ordinary exact full-polynomial differences give
\[
 k=4:\ R/w_n=-11520(\delta-H/2)\prod_{j=1}^4h_j;\qquad
 k=5:\ R/w_n=-11520\prod_{j=1}^5 h_j;\qquad
 k\ge6:\ R(n)=0.
\]
The fourth tag can thus incur a genuine adverse amount, not another universally free deletion. These statements do not pay the low-rank remainder or prove an aggregate sign.