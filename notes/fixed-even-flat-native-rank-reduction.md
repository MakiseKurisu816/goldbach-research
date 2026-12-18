# Native flat midpoint: a fixed-target finite-rank reduction at its true calibration scale

**GPT and ZL.** Keep the exact [flat degree-five detector](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md) and original physical \(z=\exp\sqrt{\log N}\), squarefree, target-unit support, smooth radial weights, and actual opposite prime. Write \(L=\log N\), \(M=\mathfrak S(N)J_N\), \(r=\omega(n)\). Uniformly at every sufficiently large even \(N\), for \(1\le\lambda<3\pi/4\),
\[
 [P,\lambda^r |R|]\ll_{\lambda,w} M.
 \tag{1}
\]
For \(1\le\lambda<\pi/2\) and \(L^{-1/2}\le a\le .001\), the **actual** least-factor strip has
\[
 [P,\lambda^r |R|\,1_{P^-\le N^a}]
 \ll_{\lambda,w} M\bigl(a-L^{-1/2}+e^{-c L^{1/4}}\bigr).
 \tag{2}
\]
These hold at the moving native rough floor, not only in a fixed-power inner limit. In particular, taking \(K=\lceil\log L\rceil\) and \(\lambda=2\), the entire signed cross can be restricted to \(r\le K\) with absolute error \(O(M L^{-\log 2})=o(M/\sqrt L)\); a native-width strip \(a=(1+o(1))/\sqrt L\) can likewise be removed at that precision. If \(T_N\) denotes the exact remaining signed sum, the native calibration gives
\[
 G_w=T_N+(60+o(1))M/\sqrt L .
\]
A lower bound \(T_N\ge-59M/\sqrt L\) would therefore suffice, but this reduction **does not prove it**.

## 1. Positive real prime progression bound including short terminal slots

Extend \(C\) smoothly to the left of zero and use a fixed compact extension there. The right edge vanishes cubically, so its fourth distributional derivative is a finite measure. For our Fourier convention this gives \(|\widehat C(\xi)|\ll(1+|\xi|)^{-4}\). On squarefree rows, Fourier inversion gives the exact signed divisor sum as the integral of
\(\widehat C(\xi)\prod_{p\mid n}(1-e^{i\xi\log p/\log n})\).
On primes \(R=0\). On composites \(R=-S\); taking absolute values is legal for an upper.

For a genuine composite row, the inequality
\[
 1\ll_w \frac{r}{L^2}\sum_{p\mid n}(\log p)^2
\]
follows by Cauchy–Schwarz and \(\log n=L+O_w(1)\). This lets us designate an arbitrary true terminal prime \(p\), **not just the largest**, with the displayed weight. Freeze \(d=n/p\), keep \((d,N)=1\), and write \(X=N/d\). The actual forms are \(p,N-dp\); on the central support \(p\asymp_w X\), \(X\gg_w z\). The ordinary two-prime upper Selberg sieve gives
\[
 \#\{p\ {\rm central}:p,\ N-dp\ {\rm prime}\}
 \ll_w \mathfrak S(N) X/(\log X)^2
\]
uniformly in these \(d,N,X\). Here is one direct uniform justification. Take support radius \(R_0=X^{.05}\) and \(y=R_0^{.01}\). The dimension-two Selberg normalizer \(\sum_{\ell\le R_0}\mu^2(\ell)\prod_{q\mid\ell}\nu(q)/(q-\nu(q))\) is \(\gg \prod_{q\le y}(1-\nu(q)/q)^{-1}\), by Markov: in its positive product measure on squarefree \(y\)-smooth \(\ell\) the mean log size is \(\sum_{q\le y}\nu(q)\log q/q\le(2+o(1))\log y\). The real number of forbidden roots is two except one at primes dividing \(dN\), including the genuine one root at 2 for even \(N\). The product is \(\gg (\log y)^2/\mathfrak S(N)\). Coefficient prime corrections are uniformly bounded since \(d\) is \(z\)-rough and \(\sum_{q\mid d,q>z}1/q\ll L/z\); omitted target primes above \(y\) cost \(O(L/y)=o(1)\). Selberg rounding \(O(R_0^2(\log X)^{O(1)})\) is negligible because \(X\gg z\), and both genuine primes exceed \(R_0\). Multiplying by \((\log p)^2/L^2\) cancels the short-terminal log denominator and costs \(O_w(M/d)\). The terminal Fourier factor is bounded by 2. Absorb \(r\lambda^r\ll_{\lambda,\lambda'}(\lambda')^{r-1}\), choosing \(\lambda'\) strictly between \(\lambda\) and the respective allowed endpoint.

For (2) mark any actual \(q\in(z,N^a]\), with positive overcount. Draw the terminal from \(n/q\) rather than from all of \(n\); its log is still \(\gg_w L\), so the same Cauchy inequality and progression bound apply. Keep the marked Fourier factor, bounded by \(C_w|\xi|\log q/L\). This is a genuine two-prime bound after arithmetic labels have been frozen, not an independence statement for candidate rows.

## 2. Uniform harmonic majorant, at the actual moving cutoff

For \(|\xi|\le L\), each remaining factor is bounded by
\[
 \min(2,|1-e^{i\xi\log q/L}|+O_w(|\xi|\log q/L^2)).
\]
The product over remaining distinct literal labels can be summed by a positive squarefree harmonic Euler product with these bounds and factor \(\lambda'\) per label. Prime Mertens with strong PNT error on \(q>z\), by partial summation (the angular test has variation \(O(1+|\xi|)\)), shows that the harmonic sum of the bounds is
\[
 \le \frac4\pi\log(2+|\xi|)+O_w(1).
\]
Indeed the radial perturbation costs \(O_w(|\xi|/L)\); for the remaining integral substitute \(u=|\xi|\log q/L\) and use the mean \(4/\pi\) with bounded centered primitive of \(|1-e^{iu}|\). The majorant times \(|\widehat C|\) is integrable uniformly when \(\lambda'<3\pi/4\). For \(|\xi|>L\), the trivial factor 2 gives harmonic sum \(\le\log L+O(1)\) on \(z<q\le N\), and the Fourier tail is \(O(L^{\lambda'-3})\). This proves (1).

In the marked version, the retained \(q\)-factor gives an extra \(|\xi|\) and an actual harmonic \(\sum_{z<q\le N^a}\log q/(qL)\ll (a-L^{-1/2})+e^{-cL^{1/4}}\), by ordinary PNT partial summation uniformly on this range. The small-frequency integrability now requires \(\lambda'<\pi/2\) and the large-frequency tail is \(O(L^{\lambda'-2})\). This proves (2). Every dropped coprimality, angular constraint or distinct-label restriction is dropped only on a positive upper. No lower or average on the remaining signed coefficients is used.

The same argument gives a marked-shell non-transfer check: if \(D\mid n\) is a true factor tag with at most \(j_0\) prime factors and \(\log D/L\) in a fixed compact subinterval of \((0,1)\), draw the terminal from \(n/D\), bound the tag's Fourier factors by \(2^{j_0}\), and retain \(\sum_D1/D\). For true tags whose primes all exceed \(N^\delta\) and whose angular product lies in a strip of width \(b\), this harmonic is \(O_{\delta,j_0}(b)+o_N(1)\) by finite fixed-rank prime Mertens. Thus that physical shell has flat absolute cost \(O_{\delta,w}(b)M+o_N(M)\), irrespective of a nonzero signed shell value under a different sharp detector.
