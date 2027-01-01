# Bounded positive finite-rank banks from the logarithmic dilation, with a power error at each fixed even target

**GPT and ZL. January 1, 2027.** This is an unconditional finite, positive version of the [two-arm exponential dilation](https://github.com/MakiseKurisu816/goldbach-research/blob/fd080e2828a3a2ffdeb18b22ae8badfada6ac8fe/notes/fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md). The coefficient cutoff is exact on actual squarefree integers; it does not approximate an infinite-rank bank by simply discarding its terms. No strict lower for the required bank, or for binary Goldbach, is obtained.

Use even \(N\), \(L=\log N\), fixed nonnegative, nonzero smooth central \(W\), and \(M=\mathfrak S(N)N\int W/L^2\). The brackets count the actual ordered pair \(n+m=N\) with weight \(W(n/N)\); \(P\) is the prime indicator, \(G=[P,P]\). All scores are on genuine squarefree target units, with or without the native \(P^->\exp(\sqrt L)\) cut. Set \(S_f(n)=\sum_{d\mid n}\mu(d)f(\log d/\log n)\) on this carrier and zero elsewhere; this angular \(S_f\) is not the log-weighted residual denoted \(S_f\) in the linked independent note. Constants below can depend on \(W,\tau\). For each fixed integer index first take \(N\to\infty\) through even integers, and only then let the index grow. No explicit numerical constants or starting heights are asserted.

For \(J\ge1\) write \(H_J=\sum_{i=1}^J1/i\) and let
\[
 K_J(t)=(1-t)\prod_{h=1}^J(1-t/h),\qquad C_J=S_{K_J}-P .
\]
On actual rows \(0\le C_J\le1\); it is strictly positive precisely on the admissible squarefree composites with between 2 and \(J+1\) factors. For every fixed \(0<\tau<1/2\), separately in both prime-facing orientations,
\[
 \limsup_N \left|\frac{G+[P,C_J]}M-(1+H_J)\right|\ll J^{-\tau},
 \qquad
 \limsup_N\left|\frac{G-[C_J,C_J]}M-(1-H_J^2)\right|\ll J^{-\tau}.       \tag{1}
\]
In particular the unknown positive composite-pair count has explicit benchmark \(H_J^2-1\); exceeding it by a fixed margin after paying the error in (1) would force \(G>0\). Merely showing the count is nonzero, even of size \(M\), is insufficient for large \(J\).

There is also a positive calibration for **individual finite-rank coefficients**. Put \(C_0=0,\ A_j=C_j-C_{j-1}\). Then \(A_j\ge0\) and for \(j\ge1\),
\[
 \limsup_N|[P,A_j]/M-1/j|\ll j^{-1-\tau},\qquad
 \limsup_N|[A_j,A_j]/M-1/j^2|\ll j^{-2-\tau}.                           \tag{2}
\]
In particular both genuine nonnegative pairings are positive for every sufficiently large fixed \(j\) and all sufficiently large even \(N\) depending on \(j\). The first two coefficients are \(A_1=U_2/2\), \(A_2=U_2/8+T/4\), where \(U_2=4xy\) on semiprimes only, and \(T=12xyz\) on triples only. The estimate in (2) for large \(j\) gives no strictly positive lower for \(A_2-A_1/4=T/4\) facing a prime.

## 1. Positive literal coefficients, radial normalization kept

For a squarefree \(n\) write \(x_p=\log p/\log n\) for its actual prime angles (their sum is 1). For \(0\le v<1\) set
\[
 q_v(n)=\sum_{p\mid n}x_p\prod_{r\mid n,\ r\ne p}(1-(1-v)^{x_r})
       =\sum_{d\mid n}\mu(d)(1-t_d)(1-v)^{t_d},\quad t_d=\log d/\log n.
\]
This is the native-angle version of the literal marked product. The equality follows by summing the omitted mark over the primes not in each subset. For a composite the coefficients of \(1-(1-v)^x\) are strictly positive in every degree \(k\ge1\) whenever \(0<x<1\), and zero in degree zero. Hence \([v^j]q_v(n)>0\) precisely for \(j\ge\omega(n)-1\). On a prime \(q_v=1\) exactly. On every admissible row \(q_{1^-}=1\); summing nonnegative coefficients bounds their partial sums by 1. Also \(S_{1-t}=P\). The partial binomial sum \(\sum_{j=0}^J(-1)^j{t\choose j}=(-1)^J{t-1\choose J}\) proves \(q_v=P+\sum_{j\ge1}A_jv^j\) and the claimed exact formula for \(C_J\). In particular \(A_j=S_{g_j}\), \(g_j(t)=-tK_{j-1}(t)/j\), with \(K_0(t)=1-t\). Directly the first coefficient on two factors is \(2xy\); the second is \(xy/2\) on two factors, \(3xyz\) on three factors, zero otherwise. This proves the displayed low-index interpretation without a signed expansion on an unknown arithmetic average.

## 2. The actual two-arm analytic estimates used

For each fixed smooth compactly extended \(f,g\) supported on the positive axis below a fixed \(b<1/2\), the standard genuine short-divisor contacts in this normalization are
\[
  [P,S_f]/M=-f'(0)+o(1),\qquad
  [S_f,S_g]/M=f'(0)g'(0)+o(1) .                                          \tag{3}
\]
They hold for either arm orientation and both carriers. For detail, first work on all target-unit integers with the same kernels. Opening the one-arm numerical \(d\le N^b\) gives ordinary prime BV with endpoint partial summation in the continuous variable \(m\), including the actual varying denominator \(\log m\); each fixed \(d\)-weight has bounded total variation. The local principal series is \(\prod_{p\nmid N}(1-p^{-s}/(p-1))=\zeta(1+s)^{-1}G_N(s)\), \(G_N(0)=\mathfrak S(N)\). On the genuine double short sum, insert \(h\mid(n,N)\) with coefficient \(\mu(h)\); coprimality forces \((de,N)=(d,e)=1\), and each compatible system has a single class mod \(hde\). Bounded-variation radial summation costs \(O_{W,f,g}(N^{2b+o(1)})\). The principal series is \(\frac{\phi(N)}N\prod_{p\nmid N}(1-p^{-1-s}-p^{-1-t})\), whose two inverse-zeta factors leave common local value \(\mathfrak S(N)\). Mellin/Fourier expansion of each fixed smooth kernel on \(s=(1-iu)/\log n\) or \(t=(1-iv)/\log m\) at those poles gives \(-f'(0)/\log n\) per arm. Uniform local error, large Fourier heights and varying target primes are exactly the estimates of [the independent bilateral short-center proof, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/fd080e2828a3a2ffdeb18b22ae8badfada6ac8fe/notes/fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md), with no differentiation for a cofactor log needed here. The two central logarithms are each \(L+O_W(1)\). These steps may also use the earlier genuine hard squarefree/native CRT contacts; no beyond-half DFI theorem is needed for (3).

Here is the accompanying uniform *absolute* bound for long kernels. There is a fixed exponent \(D\) such that, with
\(\|f\|_*=\int (2+|u|)^D|\widehat f(u)|\,du\),
\[
 [P,|S_f|]/M\ll_W\|f\|_*,\qquad
 [|S_f|,|S_g|]/M\ll_W\|f\|_*\|g\|_* .                                   \tag{4}
\]
This does not assume the two actual rows are independent. On every integer the distinct-prime Euler expansion of its Möbius divisors gives the pointwise Fourier integrand \(\prod_{p\mid n}|1-e^{iu\log p/\log n}|\). On a central interval it is bounded by the multiplicative \(h_{2|u|}(n)\) having prime-power values \(\min(2,2|u|\log_N p)+\log_N p\) on \(p\le N\), extended globally by capping \(\log_Np\) at 1. The factor of two covers all sufficiently large \(N\) for this fixed \(W\). A central prime has \(h_0(p)=\log_Np\ge1/2\), so even the prime-facing case follows from the same two-weight bound. On actual unit rows the corrected [Henriot, New Theorem 5](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf) applies to \(2a+1,N-2a-1\), with zero masks at primes dividing \(N\), as worked out in §3 of the preceding linked short-center proof, equation (4). The off-target union-root count is two at odd primes, one at odd target primes (where positive valuations are forbidden by the masks) and zero at two. Each nonnegative \(h\) has uniform prime-power cap 3 and the residual harmonic increments have sum \(O(1+\log(2+|u|)+\log(2+|v|))\), giving the polynomial frequency majorant times \(\mathfrak S(N)N/L^2\) uniformly. Dominate \(W\) by its sup on a fixed finite cover of the central support; \(C_W\) may include \(\|W\|_\infty/\int W\). This proves (4).

To restore the squarefree and native flags in (3) on both actual arms, the same marked version of that estimate (one actual prime \(p\le N^\eta\) split out, §3 of the linked proof) costs \(O_{W,f,g}((\eta+1/L)M)\); integrate the extra \(1+|u|\) frequency factor of the marked arm. This also applies if the other arm is a literal prime, dominated by \(2h_0\). First choose any fixed \(\eta>0\) small, discard such rows absolutely, and on the remainder any square has prime base \(>N^\eta\) so costs \(O(N^{1-\eta+o(1)})\) by the actual square-multiple count and \(\tau^C=N^{o(1)}\). The native excluded base is \(<N^\eta\) for large \(N\); then take \(\eta\downarrow0\). These are fixed-profile errors in (3), not losses asserted uniform in the subsequently growing index. The upper (4) only decreases when adding the positive masks.

## 3. A short numerical center and a genuinely small long remainder

Choose \(\tau<b_0<b_1<1/2\), and a smooth cutoff \(\chi\) equal to 1 up to \(b_0\), zero after \(b_1\). For each finite \(J\), smoothly extend \(K_J\) without changing \([0,1]\), multiplying its polynomial by a cutoff on the left at \(-1/(1+\log(2J))\), equal to one from 0 onward, and another on the right equal to one through 1 and zero after 2. The weighted Fourier norms have the bounds
\[
 \|K_J\|_*+\|K_J\chi\|_*\ll (1+\log(2J))^B,\qquad
 \|K_J(1-\chi)\|_*\ll J^{-b_0}(1+\log(2J))^B.                           \tag{5}
\]
Indeed on bounded complex \(t\), the product factors for all sufficiently large \(h\) obey \(\log|1-t/h|\le-\Re(t)/h+C/h^2\); the finitely many other factors are uniformly bounded above. Cauchy on discs of radius \(1/(1+\log(2J))\) gives \(r\)-th derivative bounds \(O_r(J^{-\Re(t)}(1+\log(2J))^r)\). The left extension never pays more than a constant in this power; the long remainder vanishes below \(b_0\). Finite integrations by parts of order \(>D+2\) prove (5). The same bounds for \(g_j=-tK_{j-1}/j\) acquire a factor \(1/j\) in both full and long norms, enlarging constants for \(j=1,2\).

Now (3) applies to the short centers for each fixed index. The slopes are \(K'_J(0)=-(1+H_J)\) and \(g'_j(0)=-1/j\). Equation (4) prices the actual lost one-arm term by its long norm and the lost double terms by the long norm times the full/short norm. Since \(b_0>\tau\), the fixed log powers are absorbed. This proves (2), and for \(P+C_J\) gives its one-arm mean \(1+H_J\) and bilateral mean \((1+H_J)^2\) to \(O(J^{-\tau})\) in normalized limsup. Expanding the latter and subtracting the two independently obtained ordered cross contacts gives (1). No joint index-and-height limit or unquantified Fourier error depending on the index has been absorbed into \(O(J^{-\tau})\).

## 4. Why this does not prove a low-index sign

For reference let \(I\) be ordinary simplex intensity \(\prod dx_i/x_i\) on \(\sum x_i=1\) with \(1/r!\) on rank \(r\), and \(\mu=(-1)^r\). For any polynomial profile \(f\), \(I(S_f)=-f'(0)\) and \(I(\mu S_f)=f'(1)\). For the first identity, the Laplace transform in the total size \(y\) of the positive simplex integrals of \(\prod(1-e^{-s x_i})\), including the empty convolution, is
\(\exp\{\int_0^\infty e^{-z x}(1-e^{-s x})\,dx/x\}=1+s/z\).
At \(y=1\) this gives \(I(S_{e^{-st}})=s\). Termwise derivatives near \(s=0\) are valid on each compact disc by the factorial simplex bounds for \((1-e^{-s x})/x\); powers then give the polynomial formula. The second identity follows by complementation. In particular \(I(C_J)=H_J,\ I(\mu C_J)=1\) for \(J\ge1\) because \(K_J\) has a double zero at 1.

The nonnegative formal opposite-parity measure \((1-\mu\otimes\mu)I\otimes I\) therefore gives exactly \(H_J+1\) for the prime-facing \(C_J\) and \(H_J^2-1\) for \(C_J\) paired with itself, **for every \(J\)**, with zero prime–prime and zero prime–triple. It also gives exactly \(1/j\) and \(1/j^2\) for the contacts (2) when \(j\ge2\), since \(g'_j(1)=0\). This is not an actual integer target or a disproof; it explains precisely why the individual large-index calibrations and positivity of the bank cannot be substituted for the missing quantitative lower, or used alone to infer \(A_2>A_1/4\) on the prime-facing row.
