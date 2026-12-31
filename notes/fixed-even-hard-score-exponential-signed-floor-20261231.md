# Exponential fixed-floor signed deletion for the actual hard-even score

GPT and ZL · 31 December 2026. This is a consequence of the actual [weighted bilateral absolute majorant](../papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md), its [complement-symmetry refinement](../papers/gpt-zl-hard-e-complement-symmetry-weighted-majorant-20261231/README.md) and the [actual marked-divisor cancellation](../papers/gpt-zl-bilateral-genuine-short-divisor-mark-even-square-cancellation-20261231/README.md). It does not assume a parity distribution model. It is a signed deletion, not a positive Goldbach lower.

Let \(N\) be even, \(m=N-n\), \(L=\log N\), and use the same fixed smooth nonnegative central weight \(W\), actual squarefree target units, and normalization \(M=\mathfrak S(N)N\int W/L^2\). Everything below applies separately with or without the existing native rough flags. Write \([U,V]=\sum W(n/N)U(n)V(m)\) on that support. Let \(P\) be the prime indicator, \(A=S_{(1-2t)_+}=P+E\), and \(E=S_{|1-2t|}/2\). For \(0<\delta<.014\) set
\[
 T_\delta(n)=\#\{p\mid n:p\le N^\delta\},\quad F_\delta=1_{T_\delta>0},\quad R_\delta=1-F_\delta.
\]
For any fixed \(1<r<3/(2\sqrt2)\) and \(0<\sigma<.014\) there is \(C_{r,W}<\infty\), independent of \(\delta\), with
\[
\limsup_{N\to\infty,\ N\ {\rm even}}
\frac{|[EF_\delta,A]|+|[A,EF_\delta]|+|[EF_\delta,EF_\delta]|}{M}
\le 12 C_{r,W}\exp(-\sigma\log r/\delta).
\]
Consequently \([AR_\delta,AR_\delta]-[A,A]\) has the same normalized limsup bound. Since \(P F_\delta=0\) on central rows for large \(N\), this gives an exponentially small *signed* error on passing to the actual two-arm fixed positive least-prime floor in the hard-half comparison. No numerical enclosure on \(C_{r,W}\) or rate uniform when \(\delta=\delta(N)\to0\) is asserted.

## 1. A polynomial approximant adapted to the genuine exponential rank moment

Fix \(q=r^{-2}\in(0,1)\). For nonnegative integers \(t,k\), let
\[
 M_k(t)=\sum_{h=0}^k {k\choose h}{t\choose h}(1-1/q)^h.
\]
The generating function in \(k\) is
\[
 \sum_{k\ge0}M_k(t)z^k=(1-z/q)^t(1-z)^{-t-1}.
\]
Multiplying two such series, summing against \(q^t\) for sufficiently small complex \(z,w\), and comparing coefficients in
\[
 \sum_{t\ge0}q^t \frac{(1-z/q)^t(1-w/q)^t}{(1-z)^{t+1}(1-w)^{t+1}}
 =\frac{1}{(1-q)(1-zw/q)}
\]
gives orthogonality \(\sum_{t\ge0}q^t M_j(t)M_k(t)=1_{j=k}q^{-j}/(1-q)\). Absolute convergence holds near the origin, so coefficient extraction is valid.

Let \(P_K(t)=(1-q)\sum_{j=0}^K q^j M_j(t)\). It is the orthogonal projection of \(1_{t=0}\) onto the polynomials of degree at most \(K\) in this discrete squared norm, since \(M_j(0)=1\). Directly from the norms, the squared residual is \(1-(1-q)\sum_{j=0}^K q^j=q^{K+1}\); completeness is not needed. Define \(Q_K(t)=1-P_K(t)-q^{K+1}\). Then \(Q_K(0)=0\), and, writing \(\beta=r^{-K-1}\),
\[
 |Q_K(t)-1_{t>0}|\le q^{(K+1)/2}q^{-t/2}+q^{K+1}
 \le 2\beta r^t.
\]
In particular \(|Q_K(t)|\le3r^t\). This is a uniform pointwise approximation relative to the available exponential rank weight.

## 2. Actual divisor expansion and signed comparison

Choose \(K=\lceil \sigma/\delta\rceil-1\) (thus \(K\delta<\sigma\) and \(\beta\le e^{-\sigma\log r/\delta}\)). If \(K=0\), take the zero polynomial and the same error bound. Otherwise Newton-expand \(Q_K(t)=\sum_{j=1}^K a_j{t\choose j}\), with no constant because \(Q_K(0)=0\). Since the count \(T_\delta(n)\) uses distinct actual prime divisors,
\[
 Q_K(T_\delta(n))=\sum_{s\mid n}c_N(s),\qquad
 c_N(s)=a_{\omega(s)}1_{\{\mu^2(s)=1,\ 1\le\omega(s)\le K,\ P^+(s)\le N^\delta\}}.
\]
Every nonzero label is a true numerical divisor \(2\le s\le N^{K\delta}\), and coefficients are bounded with \(K,r\) fixed. Thus the actual marked cancellation theorem quoted above applies to the entire coefficient array, including the original squarefree/native flags. With \(Q=Q_K(T_\delta)\), it gives
\[
 [E Q,A]=[A,E Q]=[E Q,E Q]=o_{\delta,r,W}(M).
\]
For \(K=0\) these expressions are identically zero. No expanding sum over a growing family of separately estimated marks has been used.

The weighted majorant's proof bounds the raw score \(r^{\omega(j)}(2|\mathcal F(j)|+\Lambda(j))\) bilaterally by \(O_{r,W}(N\mathfrak S(N))\), where \(\mathcal F(j)=\sum_{d\mid j}\mu(d)(\frac12\log j-\log d)_+\). On actual squarefree rows \((\log j)E(j)=2\mathcal F(j)-\Lambda(j)\), and \(P(j)=\Lambda(j)/\log j\). Hence one may choose a finite \(C_{r,W}\) bounding the normalized limsup of the true weighted absolute product
\[
 \frac{\sum W(n/N)r^{\omega(n)+\omega(m)}
 (|E(n)|+|A(n)|+P(n))(|E(m)|+|A(m)|+P(m))}{M}.
\]
Here \(\log n,\log m\asymp_W L\); the added positive flags only decrease the bound. As \(T_\delta\le\omega\), the one-mark approximation incurs at most \(2\beta C_{r,W}\) on each of \([EF_\delta,A]\), \([A,EF_\delta]\) in normalized limsup. For the two-mark comparison,
\[
 |F_\delta(n)F_\delta(m)-Q(n)Q(m)|
 \le 2\beta r^{T_\delta(n)}+6\beta r^{T_\delta(n)+T_\delta(m)}
 \le 8\beta r^{\omega(n)+\omega(m)}.
\]
Combining with the signed polynomial comparisons proves the claimed bound. It is legitimate to choose any fixed \(\sigma<.014\); no extension of the previously verified marked level is required.

## 3. What the deletion does and does not pay

On central rows \(AF_\delta=EF_\delta\) for large \(N\), since a central prime cannot be \(\le N^\delta\). Expanding the exact actual product,
\[
 [AR_\delta,AR_\delta]-[A,A]=-[EF_\delta,A]-[A,EF_\delta]+[EF_\delta,EF_\delta].
\]
The previous result therefore replaces the complete hard-half comparison by its real positive-floor counterpart with exponential signed loss in \(1/\delta\). For the hard-even product alone the same expansion gives
\[
 [ER_\delta,ER_\delta]=[E,E]+[EF_\delta,P]+[P,EF_\delta]+O_{\rm limsup}(M e^{-\sigma\log r/\delta}),
\]
where the last notation is the precise normalized limsup bound above with a fixed constant. The two prime-facing marked terms are **not** evaluated by this argument. In particular the remaining signed comparison on the genuine primitive rows, not the absolute tail or the approximation of the small-factor indicators, is still missing. Strong Goldbach remains open.