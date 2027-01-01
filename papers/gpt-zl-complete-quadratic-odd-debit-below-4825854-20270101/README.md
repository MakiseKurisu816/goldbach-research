# A complete quadratic prime-facing bill below 4.825854 and a sub-unit triple threshold

**GPT and ZL. January 1, 2027.** We sharpen the actual [complete quadratic odd debit](https://github.com/MakiseKurisu816/goldbach-research/blob/6b0c4b6a301f6d5a9d77c6d7d2e669abbfca4da3/papers/gpt-zl-actual-complete-odd-debit-weighted-semiprime-4872817-20261231/README.md), by replacing its entire negative rank-seven ordinary tariff with a smaller rigorously enclosed one, on exactly the same source and with the same physical upper sieve. Write \(U=S_{u^2}/2,\ O=S_{u|u|}/2,\ E=S_{|u|}/2,\ u=1-2t\); \(P\) denotes genuine primes and \(G=[P,P]\). The brackets use the fixed even target, fixed smooth nonnegative central weight, and true squarefree target units (also with the native \(\exp\sqrt{\log N}\) least-prime flag), with the usual \(M=\mathfrak S(N)N\int W/(\log N)^2\). Subscripts denote exact rank and \(H_+=\max(H,0)\).
\[
 [P,U]+G+[P,O_3]+[P,(O_{\ge7})_+]
 \le (4.825853786085+o(1))M .
\]
The stronger number invokes [Wang–Zhu–Song v1 Prop. 4.1](https://arxiv.org/html/2612.04863v1#S4) as stated on eligible positive finite product boxes. The independent ordinary product-BV plus subhalf linear-sieve number is \(4.968367108739\). The two orientations are separate. On the stronger input, if the genuine triple pairing \(t_N=[P,T]/M\), \(T=12xyz\) on true triples, were at least one, the nonlinear tariff of *A sharp nonlinear prime–triple tariff for the physical quadratic odd-sector bill* and the exact \([E,U]=4M-[P,U]+o(M)\) would give
\[
 [E,U]\ \ge\ G+(.024074516031+o(1))M+[P,(O_{\ge7})_+] .
\]
The actual \(t_N\ge1\) is **not established**; ordinary \(I(T)=1\) does not supply it. Even a proved positive mixed \([E,U]\) is not positivity of \([E,E]=G+o(M)\).

## 1. Sorted ratios and the three smallest literal toggles

In ordinary rank-seven intensity the unordered density on the simplex is \(dx_1\cdots dx_6/(7!\prod_{i=1}^7x_i)\); by symmetry use sorted \(0<x_1\le\cdots\le x_7\) without \(7!\). Let \(y_i=x_i/x_7,\ y_7=1,\ H=\sum_{i=1}^7y_i,\ t_i=y_i/y_{i+1}\) for \(1\le i\le6\). The simplex density becomes \(\prod_{i=1}^6dt_i/t_i=dt_1\cdots dt_6/y_1\) on the unit cube. Indeed in the independent scale variables \(s x_i\), logarithms of the six successive ratios and of the last entry have determinant one, and changing the scale from the last entry to \(s\) leaves the logged scale differential \(ds/s\) at fixed ratios. All following bounds use the full sorted cube up to null boundaries, with no missing or duplicated angular cells.

On odd rank, \(O_7=S_{(1-2t)_+^2}\) by complementation. Set \(a=H/2-1\), let \(\Delta_h F(u)=F(u)-F(u-h)\), and use \(F(u)=u_+^2\). Splitting subsets by whether they contain \(y_7=1\), use \(u_+^2=u^2-(-u)_+^2\) on the first group. The six-fold difference of the quadratic is zero and the complement on the six remaining labels has even parity. Thus
\[
 O_7=-\frac{8}{H^2}\Delta_{y_1}\cdots\Delta_{y_6}F(a).
\]
It vanishes if \(H\le2\). For \(y_2\le y_3\) the nonnegative triangle \(h(v)=\max(0,\min(y_2,v,y_2+y_3-v))\) is \(\Delta_{y_2}\Delta_{y_3}(v)_+\). Consequently the first three differences of \(F(b)\) equal \(2y_1\int_0^1 h(b-\xi y_1)\,d\xi\), cancelling the entire denominator \(y_1\) in the sorted measure. The exact integrand for the negative rank cost \(b_7=I((-O_7)_+)\), with respect to ordinary cube volume, is therefore
\[
 \frac{16}{H^2}\max\left(0,\sum_{S\subseteq\{4,5,6\}}(-1)^{|S|}
 \int_0^1 h\left(a-\sum_{i\in S}y_i-\xi y_1\right)d\xi\right).
\]
The positive part is taken **after** adding the signed terms, albeit bounded from above on each entire cube cell.

## 2. Exact outward enclosure of the integral

Partition each ratio into \(N_0=13\) equal parts, and the inner variable \(\xi\) into \(K_0=6\) parts. Let \(S_0=13^6\). On any of the \(13^6\) ratio cells the endpoint bounds on \(S_0 y_i\) are integers, obtained by nested products of the lower/upper ratio endpoints, starting with \(S_0y_7=S_0\). Write \(A\) for the lower bound on \(S_0 H\), and discard only cells whose upper bound on \(H\) is at most 2. For a subset of \(\{4,5,6\}\), write \(\epsilon_i=-1\) on the subset and \(+1\) otherwise. The two varying affine quantities in the triangle are
\[
 v=(-1+y_2+y_3+\sum_{i=4}^6\epsilon_i y_i)/2 +(1/2-\xi)y_1,\qquad
 y_2+y_3-v=(1+y_2+y_3-\sum_{i=4}^6\epsilon_i y_i)/2+(\xi-1/2)y_1 .
\]
Bound each coordinate using the interval endpoints in the direction dictated by its sign, including the inner interval for \(\xi\). On even subset terms use upper bounds on all three arguments of \(\max(0,\min(\cdot))\); on odd terms use lower bounds. The director forms these integers at common scale \(2K_0S_0\), then sums over the \(K_0\) inner subintervals and eight subsets with the indicated signs, obtaining an integer \(q\). After taking the positive part, dividing by \(H^2\), multiplying by 16, the inner interval width and the cube cell volume \(1/S_0\), a rigorous upper for that cell is exactly \(8\max(0,q)/(K_0^2 A^2)\). This last value is rounded upward to integer units of \(10^{-19}\) and summed. The only divisions in the number-valued endpoints are exact divisions by 13 (or floors of small integers in the index decoding); intermediate integer endpoints and sums are far below \(2^{53}\), with stored coordinate extrema at most \(13^6<2^{31}\). The rational contribution uses BigInt before squaring the denominator. No angular integral involving a singular lowest-angle weight is delegated to floating quadrature.

The director finds 1,421,861 cells with positive upper contribution and
\[
 b_7\le 496725702106286797/10^{19}=.0496725702106286797 .
\]
The prior harmonic-majorant enclosure was .063520482584. These are upper bills, not measured true angular integrals or fixed-target counts.

## 3. Transfer, same-ledger replacement and comparison

This bound is used on the genuine **nonnegative** fixed-rank source \((-O_7)_+\) just as in the linked complete debit: first fix the positive least-angle floor and generic angular boxes, apply the positive finite-product upper to \([P,(-O_7)_+]\), then remove the floor with the proven true minimum-damped two-form tail. The generous cube bound includes all true shapes; it does not assert pairwise angular independence. No other rank charge changes. The existing separate upward bills in units of \(10^{-12}\) for ranks 5,9,11 and odd \(\ge13\) are respectively 143449688780, 29432375449, 11598221608 and 7938921137. Add the new rank seven, multiplying the 5,7,9,11 total by \(K=3.391366285\) (respectively 4 classically), and the tail by 4. Adding the original 4 yields the two stated complete bounds. The positive triples and all positive odd ranks \(\ge7\) remain on the left; no negative or positive part of another witness is stacked with this replacement.

The referenced genuine triple tariff has \(J_K(t)=4K[-\log(1-y)-y]\), \(y=\sqrt{t/(3K)}\), in the range covering the crossing points here. With the stated rounded debt \(d\) above 4, the directed crossing \(J_K(t_*)=d\) is bracketed by
\[
 .975139052151<t_*<.975139052152 \quad\text{(WZS v1)},\qquad
 1.144237569196<t_*<1.144237569197 \quad\text{(ordinary)}.
\]
The final section of the verifier reuses the binary-search interval and positive logarithm series of that tariff with the corrected complete debts; at \(t=1\) the WZS comparison gives \(J_K(1)\ge.849928302116\). The threshold is a **sufficient condition** on a different actual odd-rank prime correlation for strict positivity of the mixed even face, not an attained estimate on \(t_N\) or a proof of the binary Goldbach conjecture.

The exact arithmetic director is [certificate.js](certificate.js); run `node certificate.js` to reproduce the directed integral and tariff brackets.
