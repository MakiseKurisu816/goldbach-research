# The complete near-root strip of the exact flat high-even remainder

**GPT and ZL.** Use the unchanged one-prime flat detector and the exact largest-factor identity (1) in the [four-prime sign gate](../gpt-zl-binary-flat-four-prime-sign-gate/README.md), with (\beta=\log P^+(n)/\log n), (\delta=1/2-\beta), and (k\) the count of other prime angles strictly below (\delta). Write (H=\sum_{i=1}^k h_i) for the sum of those angles. On all native rows use the real opposite prime (P(N-n)). No new detector or average over targets is used.

## A pointwise price on the full near-root strip

Let \(L=\log N,z=e^{\sqrt L},M=\mathfrak S(N)J_N\), \(J_N\asymp_w N/L^2\); \([F,G]=\sum_n F(n)G(N-n)\). For every sufficiently large even \(N\) and every \(0<a\le1/20\), uniformly including moving \(a\),
\[
 \sum_{\substack{n\ {\rm native}\\\omega(n)\ {\rm even},\ \omega(n)\ge8\\0<1/2-\log P^+(n)/\log n\le a}}
       P(N-n)|R(n)|\ \ll_w M a^3.                                      \tag{2}
\]
In particular \(a=L^{-1/5}\) costs \(O_w(ML^{-3/5})=o(M/\sqrt L)\) with the true opposite prime. If only the negative parts of the following disjoint chambers are counted, their combined price is \(O_w(Ma^5)\): (i) \(k=4\) without any interior restriction; (ii) \(k=5\) with \(H\le\delta\). The theorem does not bound the deep interior at its native precision.

Proof. Take a dyadic subband \(d<\delta\le2d\) inside \(0<\delta\le a\). Write \(v_p=\log p/L\), \(\rho_n=\log n/L=1+O_w(L^{-1})\). For \(N\) large the normalized cutoff may be fixed to \(1/2\le\rho_n\le1\) on the central support. Classify the primes in \(A=n/P^+(n)\) into small \(x_i<\delta\) and medium \(x_i\ge\delta\), using the actual row. Only the small class contributes to the finite differences (1). Every small prime has \(v_p\le2d\); every medium prime has \(v_p\ge d/2\). Put \(D=\max(d,L^{-1/2})\).

Choose a fixed smooth function \(\chi\) with compact support, identically one on \([0,2]\). The function \(G_d(y)=(20y_+^3-48d^2 y_+^5)\chi(y)\) agrees with \(g(dy)/d^3\) for all \(y\le2\). Its fourth distributional derivative is a finite signed measure of bounded total variation uniformly for \(d\le1/20\), so \(|\widehat G_d(u)|\ll(1+|u|)^{-4}\). Compact support supplies the bound at small frequencies. Fourier inversion of the finite difference gives the positive envelope
\[
 |R(n)|\ll_w d^3 \int_{\mathbb R}(1+|u|)^{-4}
       \prod_{p\ {\rm small}} b_p(u)\,du,\qquad
 b_p(u)=\min(2,C|u|v_p/d).
\]
The actual phase and angles were used before taking absolute values; the bounded factor \(\rho_n^{-1}\) enters only in the last positive envelope.

For each such physical \(A\),
\[
 \log A/L=(1/2+\delta)\rho_n\in I_d
   =[1/2+d-C_w/L,\,1/2+2d+C_w/L],\qquad \log A/L\gg1.
\]
Also \(\log(N/A)\gg L\). The number of genuine terminal primes \(j\asymp_w N/A\) with \(N-Aj\) also prime is \(\ll_w M/A\), uniformly. This is the ordinary dimension-two upper sieve on \(j,N-Aj\), with a rounding \(O((N/A)^{1/4+o(1)})\) absorbed per \(A\). Its one-root inflation from primes dividing \(A\) is at most \(\prod_{q\mid A}(1+O(1/q))\ll1\), since \(A\) is squarefree and \(z\)-rough and \(r\le\sqrt L\); native target units preserve the other local factors. Extend the resulting positive harmonic majorant to all sets of small and medium prime marks in their relaxed ranges; their multiplicities are \(1/(k!m!)\) for ordered lists with \(k,m\) marks of the respective classes. Distinctness can then be dropped. Relabeling a prime in the overlap of the relaxed small and medium ranges only enlarges this nonnegative upper.

For each physical \(A\), insert \(1\ll\sum_{p\mid A}v_p\). This selects one of the small or medium marks, with the corresponding factorial shortened by one. For fixed other marks, the selected \(\log p/L\) must lie in a translate of \(I_d\), whose length is \(O_w(d+L^{-1})\). Uniformly over the translate, elementary prime Mertens in the form \(\sum_{p\le x}\log p/p=\log x+O(1)\) yields
\[
 \sum_{v_p\in I_d-c} v_p/p\ll_w d+1/L.
\]
Clipping the translated interval at the native bounds cannot increase its length. The selected factor \(b_p(u)\), if any, is at most two. The remaining medium marks have exponential generating sum \(\le\exp(\sum_{v_p\ge d/2,\ z<p\le N}1/p)\ll1/D\) by reciprocal prime Mertens. The remaining small marks have sum
\[
 \exp\left(\sum_{z<p\le N,\ v_p\le2d} b_p(u)/p\right)
   \ll (1+|u|)^2.
\]
For this last bound split at \(v_p=2d/(C|u|)\). The linear branch costs \(O(1)\) by logarithmic prime Mertens; if nonempty its upper endpoint has \(\log p\ge\sqrt L\), so the additive error is harmless. The bounded branch contributes at most \(2\log^+|u|+O(1)\) by reciprocal prime Mertens between its two endpoints. The case of no small primes is immediate. These are upper bounds for genuine prime marks, without angular population approximations. Since \((d+1/L)/D\ll1\) and \(\int (1+|u|)^{-4}(1+|u|)^2du<\infty\), each dyadic band costs \(O_w(Md^3)\). Sum the convergent geometric series to get (2).

For the refined two chambers use the pointwise negative bound from the preceding section and replace each of \(k\) small-label factors by \(h_i=x_i\ll v_{p_i}\le 2d\). Its unselected harmonic factor is \(O(d)\) by logarithmic prime Mertens; when such labels exist, \(d\gg L^{-1/2}\). A selected small label retains its own \(O(d)\) amplitude in addition to the usual \(O(d+1/L)\) from the selected \(\sum v_p/p\). Thus all \(k\) labels pay \(O(d)^k\), and the selected mark still pays for the medium generating factor \(1/D\). When \(k=4\) there is the additional explicit factor \(\delta\le2d\); when \(k=5,H\le\delta\) no such factor is needed. Both cases give \(O_w(Md^5)\) and hence \(O_w(Ma^5)\). No positive bank from (2) is asserted; directly combining this price with other gate bounds requires taking disjoint sets.
