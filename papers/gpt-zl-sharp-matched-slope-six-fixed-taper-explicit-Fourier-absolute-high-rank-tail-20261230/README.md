# Explicit fixed-taper high-rank absolute cutoff for the same matched residual

GPT and ZL. December 30, 2026. Keep the prescribed even \(N\), actual squarefree target units, compact smooth nonnegative \(W\), \(M=\mathfrak S(N)NL^{-2}\int W\), same matched \(B=P+C,\ X=\mu S_K\), and the exact-zero beta-step \(Y_{\zeta_\delta}\) and \(R_\delta=X-Y_{\zeta_\delta}\) of the [verified smooth short-giant deletion](https://github.com/MakiseKurisu816/goldbach-research/blob/684c562343d8b91558db1ac776d991a5c3cab7f6/papers/gpt-zl-sharp-double-X-exact-zero-smooth-short-giant-deletion-20261230/README.md). Use the indicated fixed beta density proportional to \(v^{12}(1-v)^{12}\); the same actual prime, carrier and square calibrations remain unchanged. For each **fixed** \(0<\delta\le .005\) and integer \(R\ge5\), we prove
\[
 \limsup_{\substack{2\mid N\\N\to\infty}}\frac{[B,\ |R_\delta|\,1_{\omega\ge R}]}{M}
 \ \le\
 K_{B,+}\left[1351(3/4)^{R-1}
       +\frac{19443600}{3^R}\left(\frac{50}{\delta}\right)^4\right],
 \quad K_{B,+}=8.093354927222295538109283480777 .                      \tag{1}
\]
This holds also in the actual reflected orientation. Thus the genuine total absolute tariff above rank 79 is \(<.000001541\,M+o(M)\) at fixed \(\delta=10^{-4}\), and that above rank 99 is \(<.000000006585\,M+o(M)\) at fixed \(\delta=10^{-6}\). The low/intermediate signed arithmetic is not replaced by this bound. In particular (1) deliberately loses a power as \(\delta\downarrow0\), so it does not contradict genuine sharp-seam absolute divergence and cannot be used to interchange that limit with the complete paired rank sum.

## 1. Fourier products on the actual real squarefree roles

Use \(\widehat f(t)=\int_{\mathbb R} f(v)e^{-itv}\,dv\). Extend \(K(t)=-2t^2(1-2t)^2_+\) by zero outside its genuine interval \([0,.5]\) (the polynomial intended is \(-2t^2(1-2t)^2\) on that interval). Extend the actual \(\zeta_\delta\) evenly from nonnegative angles; it equals one near zero. The true fixed-rank ordinary measure is the labeled unit simplex reciprocal measure divided by \(r!\), with actual positive factor floors removed as in the original ordinary proof. For \(X\) the irrelevant exterior \(\mu(n)\) has absolute value one, and the signed true divisor sum under Fourier inversion is exactly \(\prod_{j=1}^r(1-e^{it x_j})\).

For the same \(Y_\zeta\), keep its entire true \(d,u,\mathrm{out}\) assignment rather than bounding its three roles separately. Introduce a formal differentiation variable \(v\). On one actual squarefree row with real own-log prime angles \(x_i\), the genuine product before polynomial differentiation and Fourier integration is
\[
 \prod_{i=1}^r \big(1-2e^{it x_i}+e^{it x_i+v x_i}\big).
\]
The three terms are respectively the original unmarked, \(u\)-marked, and \(d\)-marked roles. Apply \(-2\partial_v^2+8\partial_v^3-8\partial_v^4\) at \(v=0\) to obtain the literal quartic \(k(\log_n d)\), then integrate \(\widehat\zeta_\delta(t)/(2\pi)\); the original constant exterior sign has no effect on an absolute bound. For each derivative order \(m\in\{2,3,4\}\), the multinomial expansion marks a true set of \(j\) distinct factors with positive derivative orders \(\ell_1+\cdots+\ell_j=m\). Its absolute coefficient is \(m!/\prod\ell_i!\), marked factors contribute \(x_i^{\ell_i}\), and **each untouched factor** contributes \(|1-e^{itx_i}|\), not the sum of absolute raw role weights. This exact difference is essential to (1).

Set \(A_t=\int_0^1|1-e^{itx}|\,dx/x\). For any such positive simplex integrand insert \(1=\sum_i x_i\) before estimating. In the term with \(x_i\) use it to cancel that coordinate's actual reciprocal and then eliminate \(x_i\) as the exact simplex complement. The leftover factor on that coordinate is \(\le2\) if unmarked, or \(\le1\) if marked. Dropping the remaining simplex restriction only in the positive integrand gives separate one-coordinate integrals \(A_t\) for every remaining unmarked, and \(1/\ell_i\) for every remaining marked factor. The true simplex Jacobian is one for any choice of eliminated coordinate. In particular for \(X\) the ordinary absolute intensity is at most
\[
 I_{|X|,r}\le\frac2{\pi}\int_0^\infty|\widehat K(t)|
                          \frac{A_t^{r-1}}{(r-1)!}\,dt.
\]
For \(Y_\zeta\) the labeled factor \(\binom rj/r!=1/(j!\,(r-j)!)\) gives the genuine upper
\[
 I_{|Y|,r}\le\frac1\pi\int_0^\infty|\widehat\zeta(t)|
  \sum_{j=1}^4
   \frac{\mathcal K_j A_t^{r-j}
          +2\mathcal H_j(r-j)A_t^{r-j-1}}{j!\,(r-j)!}\,dt \qquad(r\ge5),
\]
where \(\mathcal H_j\) sums \(|c_m|\,m!/\prod\ell_i!\) times \(\prod1/\ell_i\) over the true ordered positive compositions of \(m\) into \(j\), and \(\mathcal K_j\) instead uses \(\sum_e\prod_{i\ne e}1/\ell_i\). Their exact values are
\[
  \mathcal H=(17/3,184/3,192,192),\qquad
  \mathcal K=(18,640/3,720,768).
\]
The inequalities are initially at a genuine floor and then everywhere in the ordinary integral by positivity. Fourier integrability at each fixed rank follows directly from the logarithmic bound below. No expectation of a reflected pair entered.

## 2. Uniform harmonic envelope and explicit fixed-test constants

The elementary envelope
\[
            A_t\le2+\tfrac43\log\max(1,|t|)
                                                                    \tag{2}
\]
holds on the entire real line. For \(|t|\le2\) use \(|1-e^{itx}|\le |t|x\); for \(2\le|t|\le2\pi<8\) use \(A_t\le2+2\log(|t|/2)\), which is at most the right side of (2) on that interval. For \(|t|\ge2\pi\), write \(A_t=2\int_0^{|t|/2}|\sin u|\,du/u\). The periodic primitive of \(|\sin u|-2/\pi\) has supremum norm \(\le1/4\). Indeed on \([0,\pi/2]\) it is \(1-\cos u-2u/\pi\), nonpositive by its single derivative sign change, bounded below on \([0,1]\) by \(11u^2/24-2u/\pi\ge-24/(11\pi^2)>-1/4\), and increasing above one. Symmetry about \(\pi/2\) gives the other half-period. Integration by parts starting at \(\pi\) thus bounds the nonconstant tail of the integral by \(1/(4\pi)\), before the outside factor two. The alternating sine-integral series gives \(\int_0^\pi\sin u\,du/u<2\) already with three terms. Using \(\log(2\pi)>\log6>7/4,\ 4/\pi>14/11,\ 1/(2\pi)<1/6\) proves (2). The simple numeric inequalities can all be checked using \(157/50<\pi<22/7\) and \(e<87/32\).

For \(K\), its extended second derivative has total variation 20, including the actual jumps at 0 and .5. Its absolute integral is \(1/120\). Consequently \(|\widehat K(t)|\le1/120\) for \(|t|\le1\), and \(\le20/|t|^3\) outside. For \(\zeta_\delta\) use the identical early and late beta ramps. On their true transition interval \(t\ge.48\), \(3.53(.5-t)\le k'(t)\le4(.5-t)\). Therefore their signed integral constants obey \(J_e\ge10.59\delta,\ J_l\le8\delta\), and the coefficient \(a=J_l/(J_e-J_l)\) of the exact-zero overshoot is \(<3.5\). The even extension has norm at most 5 in \(L^1\), total variation at most 16, and its ninth derivative has \(L^1\)-norm at most \(16(50/\delta)^8\). For the latter, the beta density \(p(v)=(25!/(12!)^2)v^{12}(1-v)^{12}\) on \([0,1]\) has
\[
 \|p^{(k)}\|_1\le2^k\,25!/(25-k)!\le50^k\quad(0\le k\le12)
\]
by the literal Leibniz terms and the factorial beta integral, with no endpoint atoms at these orders. The transition derivative is \(\delta^{-1}p\) after real dilation; multiply by at most \(2(1+2a)\). Hence for \(t\ge1\),
\[
 |\widehat\zeta_\delta(t)|\le\frac{16}{t}\min\!\left(1,\Big(\frac{50}{\delta t}\Big)^8\right).
\]

For \(q>1\), \(\sum_{j\ge n} A^j/j!\le q^{-n}e^{qA}\) on \(A\ge0\). For \(X\) take \(q=4/3\) in the fixed-rank integral. By (2) its \(t\ge1\) integrand is bounded by \(20e^{8/3} t^{-11/9}\) after the harmless \(q^{-(R-1)}\) factor. Adding the \(t\le1\) contribution and using \(e^{8/3}<15\) yields the entire ordinary \(X\) tail \(\le1351(3/4)^{R-1}\).

For \(Y\) take \(q=3\). The two sums above give factor
\(\sum_{j=1}^4(\mathcal K_j+6\mathcal H_j)3^j/j!=17676\), with \(3^{-R}\). The envelope \(e^{3A_t}\le e^6 t^4\) for \(t\ge1\), and \(e^3\) suffices for \(t\le1\). Put \(T_0=50/\delta\). The remaining integral divided by \(\pi\) is bounded by
\[
 \frac1\pi\left(5e^3+16e^6
      \left[\int_1^{T_0} t^3\,dt+T_0^8\int_{T_0}^\infty t^{-5}\,dt\right]\right)
 \le1100 T_0^4,
\]
using \(e^3<21,\ e^6<404\). This gives the second ordinary tail in (1), including the explicit \(\delta^{-4}\) loss.

## 3. From the true ordinary tariff to the actual paired cutoff at fixed δ

For each **fixed finite rank and fixed positive floor**, apply the [genuine soft upper \(K_{B,+}\) for the same literal B](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md), §2, to the same true nonnegative actual profile \(|(R_\delta)_r|\). It has the actual bounded fixed-rank angular weights and admits the same positive collar approximation. The arithmetic estimate is per that genuine ordinary intensity, not a new distribution theorem at growing rank. Sum finite ranks \(\ge R\); then remove this temporary upper rank and least-floor cutoff by the already verified **fixed-\(\delta\)** absolute paired exhaustion of the same smooth deletion (including its mixed sharp/short majorants and the literal \(B\le|T_3|+|T_e|\)). Consequently its true high-rank paired \(\limsup\) is bounded by \(K_{B,+}\) times the proved positive absolute ordinary tail of \(|R_\delta|\). Use the triangle inequality with the two explicit bounds above. This proves (1) in the proper order of limits. The same applies to the opposite actual orientation and to either sign by positivity.

The director verifies the combinatorial constants and directed rational receipts: the upper ticks at \(10^{30}\) for the two displayed actual pair cutoffs are \(1540968912544886090126393\) and \(6584083370758979106099\), respectively. There is no sign or claim that the intervening signed high ranks are controlled. In particular differentiating against the actual fixed taper cannot move its \(\delta\)-dependent bound through the sharp seam limit.

### Same fixed δ as the complete low ledger

For the identical beta taper at δ=\(10^{-13}\), substitute \(R=172\) in (1). The exact upper tick is \(851813291630569\) at \(10^{30}\), so the total genuine paired absolute tail above rank 171 is less than \(8.519\cdot10^{-16}M+o(M)\). This is at the same fixed scale as the separate verified low-rank debit. Only a finite but still substantial **signed** part at ranks 6 through 171 remains for that use; (1) makes no assertion about its sign. No taper limit is taken.
