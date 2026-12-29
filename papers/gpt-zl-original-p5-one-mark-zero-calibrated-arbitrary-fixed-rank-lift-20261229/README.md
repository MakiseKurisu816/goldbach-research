# A genuine one-mark calibration lifting the adverse composite score past any prescribed fixed rank

GPT and ZL. December 29, 2026. Keep the fixed even \(N\), genuine \(P\), central compact smooth nonnegative \(W\), target units, the original .048 \(Z=H+J\) and normalization \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). This constructs a different auxiliary short divisor word, not a replacement of the original degree-five \(Z\), and does not prove an upper on \([P,Z]\).

For every **prescribed fixed** integer \(K\ge 3\) and tolerance \(\nu>0\), there is a fixed genuine short divisor word \(\mathcal A\) with prime atom exactly one, and smooth literal angular coefficients, such that \(\mathcal V=\mathcal A-P\) on squarefree target-unit rows satisfies
\[
\begin{split}
 [\mathcal A,Z]_W&=(I_Z+o(1))M,\qquad
 [P,P]_W=M+[\mathcal V,\mathcal V]_W+o(M),\\
 [(\mathcal V1_{\Omega\le K})_-,Z]_W&\le(\nu+o(1))M .
\end{split}                                                     \tag{1}
\]
The reflected versions have the same form. The ordinary one-row intensity of the same low-rank negative part can also be made at most \(\nu\). The coefficients and the genuine tail constants may depend on \(K,\nu\). A genuine ordinary parity identity shows why this is **not** a uniform rank-exhaustion bound: the entire negative ordinary intensity of \(\mathcal V\) is always at least \(1/2\). The reflected high-rank sign remains unpaid.

## 1. Actual words and exact calibration

For central \(n\) put \(t_d=\log d/\log n\) and \(x_p=t_p\). Start with the genuine short word
\[
 T(n)=\sum_{d\mid n}\mu(d)\Phi(t_d),\qquad
 \Phi(t)=(1-t)\bigl(1-(t/.4)^2\bigr)^3\,1_{0\le t\le .4}.
\]
Thus \(\Phi(0)=1,\Phi'(0)=-1\), \(0\le\Phi\le1\) on its real domain, and it has bounded weak derivatives through order three across the clipped endpoint. By the [genuine smooth short calibration, §§1--2](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md), its one-arm calibration against any fixed bounded genuine fixed-rank positive-power product source \(F\) is \([T,F]_W=(I_F+o(1))M\), including \(F=P,Z\). Its two-root self-calibration gives \([T,T]_W=(1+o(1))M\). On genuine rank two \(T=1-\Phi(x_{\min})\ge0\), with the larger label's own angle at least \(1/2\), and on primes \(T=1\).

Take a small fixed \(\epsilon\in(0,.001)\). Choose a smooth real \(0\le H_\epsilon\le 1\), zero on \([0,\epsilon]\) and on \([.4,\infty)\), equal to one on \([2\epsilon,1/3]\), and necessarily \(H_\epsilon(t)\le t/\epsilon\). Put \(B_0=\epsilon/2\). For a further fixed \(0<s<1/4\) set
\[
 \zeta=\frac{B_0}{4\log(1/s)},\qquad \tau=\frac{s\zeta}{4}.
\]
Choose a smooth step \(0\le h\le1\), zero for arguments \(\le0\) and one for arguments \(\ge1\), and a fixed smooth cutoff \(0\le\chi\le1\), one through \(1/2\), zero from 1. Define for \(t\ge0\)
\[
 K_s(t)=\chi(t/B_0)\left\{1-h((t-\tau)/\tau)
                        +h((t-\tau)/\tau)e^{-t/\zeta}\right\}.
\]
It is literally 1 near the unit angle, smooth on its entire domain, zero for \(t\ge B_0\), and
\[
  \|K_s-e^{-t/\zeta}\|_\infty\le s,\qquad
  \|(K_s-e^{-t/\zeta})^{(j)}\|_\infty\ll_{j,B_0}1+\tau^{-j}+\zeta^{-j}.
                                                                    \tag{2}
\]
Indeed for \(t\le2\tau\) the discrepancy before the outer cutoff is at most \(2\tau/\zeta=s/2\); from \(B_0/2\) the exponential is at most \(s^2\); and the derivative bound is by the fixed-order product rule. Use the actual marked sum
\[
 U(n)=\sum_{p\mid n}H_\epsilon(x_p)
             \sum_{\substack{u\mid n/p\\(u,p)=1}}\mu(u)K_s(t_u),
 \qquad \mathcal A=T+2^K U .                                      \tag{3}
\]
All marks are true primes. This is a divisor word of actual degree at most \(.4+B_0<.401\): its mark and residual multiply to the genuine divisor \(d=pu\) and are subject to the actual squarefree/literal sign conditions, or equivalently its signed coefficient on \(d\) equals \(-\mu(d)\sum_{p\mid d}H_\epsilon(x_p)K_s(t_d-x_p)\). This equivalence is useful on nonsquarefree original rows before tails are taken. The coefficients have fixed divisor-power bounds. The mark on a genuine prime \(n\) cannot be active, so its prime atom is unchanged.

Apply the same ordinary below-half prime/product-source BV to \([U,F]\); all actual numerical signed coefficients depend only on their genuine labels and the radial variable before ordinary log-fine separation. The marked primes may be frozen individually in the **empirical** main, not treated as a fixed prime source factor. The complete actual inner \(\mu(u)/\varphi(u)\) has blocker \(pN\), \((u,pN)=1\), and profile \(K_s(t_u)\) constant near zero. Its entire unit-inclusive return is \(O_A((\log N)^{-A})\). More explicitly the signed reciprocal series is \(J(w)/\zeta(1+w)\); blocked primes contribute \((1-p^{-1-w})^{-1}\), and the other Euler correction has absolute local coefficients bounded by \(1/(p^j(p-1))\) at \(p^j\). The tilted harmonic of the correction is bounded by a fixed log power uniformly for every blocker of polynomial size, using tilt \(1/\log\log N\), Mertens on its primes \(\le(\log N)^2\), and the true bound on the number of larger blocker primes. Split the convolution at the square root of any actual fixed positive-power endpoint, use the classical Möbius reciprocal cancellation on the small part, then its Rankin tail. Abel combines the whole unit prefix before differentiation and pays only the bounded variation of the fixed \(K_s\). This proves the actual vanishing; replacing a prime factor of the genuine source in the empirical harmonic costs \(O(N^{-\eta}(\log N)^C)\) when its fixed least floor is \(N^\eta\). No ordinary arithmetic estimate is asserted for an arbitrary shifted source. \(F=P\) uses ordinary prime BV.

The same proof gives \([U,T]_W=[T,U]_W=[U,U]_W=o(M)\) by the actual **elementary** two-root CRT: both real divisors are \(<N^{.401+o(1)}\), the genuine common modulus target-unit factors are included via actual \(h\mid N\), and total floor errors are \(N^{.802+o(1)}\). At fixed genuine radial point, actual outer mark \(p\), and opposite divisor \(e\), the inner complete \(u\) has reciprocal denominator \(u\), not \(\varphi(u)\), with blocker \(pNe\), so its entire signed prefix still returns zero with the same proof. The genuine \((d,e)=1\) condition before CRT is exact. The remaining mark and opposite reciprocal harmonics have fixed log cost. Thus \([\mathcal A,\mathcal A]_W=M+o(M)\), and \([\mathcal A,P]_W=[P,\mathcal A]_W=M+o(M)\). The algebra of (1) now follows; it does not use positivity of reflection.

## 2. Actual finite-rank negativity and legitimate exhaustion

On a real squarefree row of rank at most \(K\) with all angles at least \(2\epsilon\), every active marked inner sum of (3) equals one exactly, because no genuine nonunit \(u\) has angle \(<B_0\). If the true rank is at least three, the least actual angle is at most \(1/3\), so there is at least one active mark with \(H_\epsilon=1\). Thus \(\mathcal A\ge0\) there by \(|T|\le 2^K\). In true rank two \(T\ge0\), and every mark with angle \(<.4\) has a genuinely large complementary prime, so its paired inner word is just the positive unit term even with other angles below \(2\epsilon\). The prime difference vanishes. Consequently the actual low-rank adverse word is bounded pointwise by the sum of two actual nonnegative sources,
\[
 (\mathcal V1_{\Omega\le K})_-
 \ \le\ |T|1_{\{3\le\Omega\le K,\ x_{\min}<2\epsilon\}}
                  +2^K U_-1_{\{3\le\Omega\le K\}}.                \tag{4}
\]

The ordinary intensity of the first source tends to zero as \(\epsilon\downarrow0\), for fixed \(K\). Indeed in \(\mu\) divisor sum \(T\) take the true finite difference in the least prime. For fixed \(r\le K\), \(|T|\ll_K x_{\min}\) by the fixed bounded first derivative. In the true angular simplex one can eliminate a largest coordinate \(x_{\max}\ge1/r\) and bound the other \(r-1\) reciprocal coordinates using the least actual angle. Integrate after ordering them, or put \(v_i=-\log x_i\) and observe \(\min x_i=e^{-\max v_i}\). The true integral on \(\min x_i<2\epsilon\) is \(O_K(\epsilon(1+\log(1/\epsilon))^{K-2})\). No artificial small-prime density or paired positivity is inferred.

For the second source fix one **actual** marked prime and let \(y_1,\ldots,y_j>0\) be the true unmarked own-angles, \(j=r-1\). The ideal exponential inner word is exactly \(\prod_{i=1}^j(1-e^{-y_i/\zeta})\ge0\), with no support claim for that ideal word; it is used only for this pointwise comparison. By (2) the negative part of the true smooth inner word is at most
\[
    \min(2^j s,\ D_{j,s}\prod_{i=1}^j y_i),
      \qquad D_{j,s}\ll_{j,B_0}1+\tau^{-j}+\zeta^{-j}.
\]
The second bound is the genuine \(j\)-fold integral finite difference of the smooth error kernel; it uses the actual residual factor angles, not independent ranks. In the ordinary angular density eliminate the **marked** coordinate, which is at least \(\epsilon\). The other actual variables lie in a subset of \((0,1]^j\), and the absolute negative integral is bounded by a fixed multiple of
\[
 \epsilon^{-1}\int_{(0,1]^j}\min(2^j s,D_{j,s}\prod y_i)\prod_i\frac{dy_i}{y_i}
        \ll_{j,\epsilon} s(1+\log(1/s))^j .
\]
For the last inequality use \(u_i=-\log y_i\); the sum \(v=\sum u_i\) has volume density \(v^{j-1}/(j-1)!\), and the two bounds cross at \(v=O_{j,\epsilon}(\log(1/s)+1)\), with the remaining exponential tail integrable. There are at most \(K\) choices of the true mark. This proves the ordinary finite-rank control as \(s\downarrow0\) after \(\epsilon\) is fixed. It does not bound the sum over ranks uniformly.

For the application of these ordinary estimates to the **entire** actual low-rank physical sources, neither discards their tiny primes by an angular assumption. Both \(T\) and \(U\) have the genuine corrected Henriot absolute tail criterion of the linked smooth short calibration, for every fixed choice of parameters. For \(U\), when taking differences in up to three real distinct tiny prime labels, if the designated marker belongs to this set its outside \(H_\epsilon(x_p)\le x_p/\epsilon\) supplies its factor and the others are differenced on the actual inner kernel. If it does not, all chosen differences are on the actual \(u\) sum. Summing the other outside \(H_\epsilon\) costs at most \(1/\epsilon\) since the sum of the actual distinct \(x_p\) is at most one. Thus the same genuine estimate \(C_{\epsilon,s}2^{\omega(n)-\ell}\prod_{i\le\ell}x_i\) holds, with weak derivatives through three sufficient for the physical rank and least-factor tails. Apply the corrected two-affine estimate after freezing the actual complete tiny valuations, as in the linked proof; on the opposite \(Z\ll U_b\) one keeps its real fixed rough root. The one-row version and optional two-\(\mathcal A\)-arm version use the same genuine first-three differences. The resulting absolute tails tend to zero as the true positive-power floor tends to zero and fixed rank tends to infinity **after** the parameters of \(\mathcal A\) have been fixed. Genuine repeated prime squares after a fixed positive floor are sparse in raw rows by shifted divisor moments; proper prime powers and actual target flags are already allowed in the same calibration. Thus passage to the squarefree original rows in (1) is valid. For the unweighted \(P\) term on a true composite row, it is zero pointwise.

For each fixed genuine positive-power truncation of these sources, ordinary product BV and the positive upper sieve on the opposite \(U_b\) at any fixed subhalf level \(>b\) give upper normalized price at most \(2/b\) times their actual ordinary intensity. Here every true source is a fixed tuple of actual positive-power primes, weighted by the genuine angular score; there is no transfer from a prime-only tariff. Use \(Z\le64 U_b\). Exhaust the true truncation by the absolute tails just proved. Choose \(\epsilon\) first so that the first intensity in (4) is sufficiently small, and \(s\) next so that the second price with \(2^K(128/b)\) is sufficiently small. All choices precede \(N\to\infty\). This proves the last line of (1), and the same choices can ensure the claimed ordinary low-rank negativity bound.

## 3. Exact constraint on any attempted uniform limit

There is an independent ordinary calibration on this same actual word. Its unsigned one-row signed intensity is \(I_{\mathcal A}=1\) (ordinary target-unit density and reciprocal \(\mu/d\) in §1; the marked term again returns zero). Its Liouville-twisted intensity is \(I_{\lambda\mathcal A}=0\): freeze each real \(d<N^{.401+o(1)}\) and its actual internal mark if any. The genuine remaining numerical variable has fixed positive-power length on the compact radial support. Multiplicativity of \(\lambda\) is exact on the real factorization; its true target-unit condition may be expanded with the blocking-prime correction \(\prod_{p\mid N}(1+p^{-w})\) to the ordinary Liouville series. The ordinary \(\lambda=\mu*1_{\mathrm{square}}\) PNT estimate and the same target reciprocal Rankin argument give arbitrary-log cancellation on that long true interval. The remaining absolute divisor harmonic and bounded radial variations cost only fixed log powers. The use of actual squarefree rows is justified by the same physical tails in §2; all weights are kept fixed in this limit.

Since \(I_P=1\) and \(I_{\lambda P}=-1\), we have \(I_{\mathcal V}=0\), \(I_{\lambda\mathcal V}=1\). The true ordinary signed odd-composite intensity of \(\mathcal V\) is therefore \(-1/2\), and its total ordinary negative intensity is at least \(1/2\). In particular after making the low-rank ordinary negative intensity at most \(\nu<1/2\), at least \(1/2-\nu\) remains in actual ordinary ranks above \(K\); there is no paradox because the auxiliary word depends on \(K,\nu\).

For the fixed reflected arithmetic, if a genuine lower \([P,Z]\ge (I_Z+\gamma-o(1))M\) with \(\gamma>0\) is known, (1) forces \([\mathcal V1_{\Omega>K},Z]\le(-\gamma+\nu+o(1))M\) for this **particular** auxiliary word. The proved ordinary parity tax is not a paired lower or an arithmetic counterexample; it cannot replace the sign estimate on that same high-rank reflected term. Likewise (1) gives no lower on the high part of its pure square and no Goldbach claim.