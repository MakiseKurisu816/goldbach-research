# Complete physical localization of the exact binary delta transition

**GPT and ZL.** Addendum to the [all-moduli short-cofactor identity](https://github.com/MakiseKurisu816/goldbach-research/blob/81493308649e29bc64eedc9a92a3a7d5bf9bca15/papers/gpt-zl-binary-all-moduli-short-cofactors/README.md), not a modification of that paper. The argument uses its actual two prime weights and full primitive Dirichlet GRH. It establishes that the **complementary weighted physical component** of the exact delta transition is negligible. It is not a pointwise assertion about individual shifts, a statement about an unrelated Fourier band, or a lower bound for Goldbach.

## 1. Full scalar and shifted statements

Use \(L=\log N\), \(H=\mathfrak S(N)N/L^2\), exact delta scale \(Q\), and the real even smooth physical \(\rho\) of the linked note with \(\rho(0)=1\), supported on \([-1,1]\). In its true, centered and filtered two-error scalar, insert \(\rho((p+p'-N)/(Kq))\) in the physical delta kernel for **every** shelf modulus, with no clipping of its reduced numerators. Denote the result by \(Z^{\rm short}\).

* Scalar: take \(Q=\sqrt N/L^B\) with the original shelf \(q>Q/L^D\) and fixed sufficiently large \(B,D\). For sufficiently large fixed \(C_0,C_1,C_2\), one may take \(V=L^{C_1}\) in the proof, with any \(K\) in
\[
 \exp\{C_0\log L\,\log\log L\}\ \le K\le Q/L^{C_2}.
\]
Here \(C_2\) is chosen large after \(C_1\), both after the fixed GRH and smoothing exponents. Then \(Z^{\rm short}=G_w-\mathfrak S(N)J_N+o(H)\), so the complementary weighted physical component \(Z-Z^{\rm short}=o(H)\). At the lower endpoint this localizes the scalar to \(|p+p'-N|\le\sqrt N\exp(O(\log L\log\log L))\), up to the stated smooth cutoff.
* Shifted operator: take the existing shifted test \(Q=N^{.45}\), shelf \(Q_0=N^{.435}\), \(M=\lfloor N^{.005}\rfloor\), shifts \(t_i=1000i\). Use \(V=N^{.007}\) and any \(N^{.03}\le K\le N^{.43}\). With \(D\) the actual two-prime matrix and \(H B\) its exact smooth model, the short matrix equals \(D-HB+o(H)\) in operator norm (or after Hermitian symmetrization). The complementary weighted physical matrix is \(o(H)\) in operator norm. This is the already validated shifted test at \(Q=N^{.45}\); it does not assert the same full shifted theorem at the scalar logarithmically shaved square-root scale.

The window parameter bounds describe an interval of admissible smooth splits of the same scalar. Different admissible splits are not additive improvements.

## 2. Improved calibration on a rescaled patch

Use the exact centered CRT opening of the linked note with \(q=mv\), and its notation \(b_j(N)\), \(b_0(N)=\mathfrak S(N)\), \(B_N=\sum_d a_d/d\), \(b_j=\sum_{d\mid j}a_d\). Write \(Q'\) for the denominator size on the patch, \(D_1=Q'/v\), and \(F(m/D_1)\) for its fixed smooth weight after rescaling. In a shifted matrix entry replace \(J(N+s)\) by the exact two-phase smooth density
\[
 A_{ij}(s)=\int
  \frac{w(x/N)w((N+s-x)/N)
   e((t_i x+t_j(N+s-x))/N)}
       {\log x\,\log(N+s-x)}\,dx
\]
on the central supports, and in the scalar use the same formula at \(t_i=t_j=0\). The actual diagonal is exactly \(D_{ij}\) (since \(t_j\) is an integer), and \(\mathfrak S(N)A_{ij}(0)=HB_{ij}\).

The radial displacement that occurs in every model is \(|s|\ll KQ\). For the scalar range and stated shifted range, \(KQ(1+\max_i|t_i|)/N\ll 1\). Any fixed-order scaled derivatives in the tests used below therefore remain bounded by \(N\) times fixed powers of \(L\), uniformly in every entry. The modified Fourier width is at least \(N/(2KQ)\), which in the shifted range is polynomial and far larger than \(N^{.005}\). In the divisor-switched progression terms the width is \(N/T\) with \(T=|k|Q'/v\le KQ\), so the same assertion holds. Symmetric-interval GRH integrated bounds apply to these genuine shifted errors by enlargement. In the scalar its least width is at least a large log power, so the same estimate applies without a frequency translation.

There are two refinements of the linked patch proof:

1. **Keep the continuous displaced density through both arithmetic averages.** For real \(m\asymp D_1\), apply the \(k\)-divisor Poisson step to the test \(\rho(u)A_{ij}(Kmv u)\), rather than approximating \(A_{ij}(km)\) by \(A_{ij}(0)\). The main from the nonzero \(k\) labels is
\[
 B_N\int_{\mathbb R}\rho(k/(Kv))A_{ij}(mk)\,dk
               -\mathfrak S(N)A_{ij}(0).
\]
Then in the centered pole model make the exact substitution \(s=mk\). This gives the *same* continuous \(k\)-integral multiplied by \(b_m(N)\). Average \(b_m(N)\) against the smooth test
\[
 mF(m/D_1)\int_{\mathbb R}\rho(k/(Kv))A_{ij}(mk)\,dk.
\]
Its normalized fixed-order derivatives cost \(O(N K v L^C)\) in addition to the factor \(D_1\) from \(m\). The common \(B_N\) terms cancel exactly. The \(k=0\) term is still the actual prime-pair matrix, not part of this continuous approximation. If \(\mathcal E(S)=\sum_d |a_d|\min(1,d/S)\), the \(k\)-averaging error is \(O(N L^C\mathcal E(Kv))\) before the patch's \(m\)-weight (the unshifted test can use \(O(N/L^2)\) since the radial \(w\) collars and fixed test derivatives are only needed for an integration by parts beyond zeroth order, as clarified in §3). The \(m\)-averaging error is \(O(N K v D_1 L^C\mathcal E(D_1))\) before dividing by \((Q')^2\).
2. **Keep the factor \(1/\varphi(|k|)\) in each switched cross.** On switching \(m=(p+p'-N)/k\), the scale test has amplitude \(D_1\) and width \(T=|k|D_1\). Exactly as before, the centered residue-square term costs \(O(D_1 N L^C)\). The crossed prime error is now bounded by
\[
 O\!\left(D_1 T\sqrt N(1+|t_i-t_j|) L^C
              \frac{\tau(|k|)}{\varphi(|k|)}\right).
\]
Indeed the reflected pole on the other arm has the actual \(1/\varphi(|k|)\), while outer unit exclusion costs only \(\tau(|k|)\) prime-in-progression errors. The factor \(1+|t_i-t_j|\) accounts for translating the radially decaying \(\Phi\) under partial summation in the other arm. Using \(\sum_{0<|k|\le Kv}|k|\tau(|k|)/\varphi(|k|)\ll Kv L^C\), the switched crosses after the canonical \((Q')^{-2}\) and \(v\)-sum cost only \(O(K\sqrt N(1+\max_i|t_i|)L^C)\).

For clarity, \(\mathcal E(S)\) comes directly from Poisson summation on \(d\mathbb Z\): when \(d\le S\), use an arbitrary fixed order of Fourier decay, and when \(d>S\), use the bounded number of integral intersections and the main's \(O(S/d)\) size. Different fixed-order seminorm estimates at the two bounds are allowed. No new arithmetic assumption is used. The other parts of the patch proof do not change: \(v>V\) costs \(O(NL^C/V)\) in the canonical shell normalization; restoring the pole on \(v\le V\) costs \(O(K\sqrt N(1+\max_i|t_i|)L^C)\); the switched centered term costs \(O(N K V/Q'\, L^C)\); and the small-physical \(\eta\)-replacement costs \(O(N(K/Q)^2L^C)\) at the original complete scale. The characterization of the filtered scalar remains valid, since the short Fourier amplitude times its width on the original \(q\) is \(O(N/Q^2)\) before the \(h\)-weight.

## 3. Arithmetic errors at both scales

Fix \(\alpha=1/\log L\) for the scalar range. Multiplicativity and the local factors in the linked paper yield
\[
 \sum_d |a_d|d^\alpha
  \le \prod_{p\mid N}(1+p^\alpha/(p-1))
       \prod_{p\nmid N}(1+p^\alpha/(p-1)^2)
  \ll(\log L)^{C}.
\]
For the first product split \(p\mid N\) at \(p=L\): \(p^\alpha\le e\) below, and at most \(L/\log L\) above, where \(p^{-1+\alpha}\le e/L\). The second is uniformly bounded. Then \(\mathcal E(S)\le S^{-\alpha}(\log L)^{C}\). For the **scalar \(k\)-average** use this estimate without incurring derivative powers of \(L\): throughout \(|s|\le KQ\), the compact central density obeys \(\|A(s)\|_\infty\ll N/L^2\) and \(\operatorname{Var}_{|s|\le KQ} A(s)\ll (N/L^2)\cdot (KQ/N)L^{C_w}\). This follows by differentiating the fixed-order smooth weight; in the near-root log-width range \(KQ/N\le L^{-C_2-2B}\) makes the displayed derivative cost harmless. Ordinary bounded-variation progression summation gives an error \(O(N/L^2)\) uniformly when \(d\le S\), but to get the fractional power above use fixed order two or higher of smooth Poisson summation: all scaled derivatives of \(\rho(u)A(Kmv u)\) of those fixed orders are \(O(N/L^2)\) after the same choice of \(C_2\). For \(d>S\) the trivial bound is also \(O(N/L^2)\). Thus the error in the scalar \(k\)-average is \(O((N/L^2) (Kv)^{-\alpha}(\log L)^C)=o(H)\) after outer normalizations, by the lower endpoint on \(K\) and bounded sum of the dyadic factors described below. The \(m\)-average uses \(D_1\gg (Q/L^D)/V\), so \(D_1^{-\alpha}\) beats every fixed log loss including derivatives at the rounded edge. The errors \(N/V,\ NK V/Q,\ K\sqrt N,\ N(K/Q)^2\), each with fixed log factors, are all \(o(H)\) by the prescribed upper bound on \(K\) and choices \(C_1,C_2\).

In the shifted power range use a fixed moment \(\sigma=1/2\): \(\sum_d|a_d|d^{1/2}=N^{o(1)}\), hence \(\mathcal E(S)\le S^{-1/2}N^{o(1)}\). The \(k\) error after normalizations has exponent at most .985, since \(K\ge N^{.03}\). For the \(m\)-average \(Q'\ge N^{.435+o(1)}\) and \(V=N^{.007}\); at \(K\le N^{.43}\) the normalized \(m\) exponent is at most \(1+.43-(3/2)(.435-.007)=.788\). The largest generic exponent is .993 from \(N/V\). Indeed \(N K V/Q\le N^{.987}\), \(K\sqrt N(1+\max_i|t_i|)\le N^{.935+o(1)}\), \(N(K/Q)^2\le N^{.96}\); every rounding and bare smooth-sum error is smaller. Multiplying by \(M=N^{.005+o(1)}\) yields an \(o(H)\) operator error. No \(\lambda_N\) model separation is needed for these conservative constants.

## 4. From rescaled patches to the complete transition

At \(q>Q\) the selected physical window has \(h(q/Q,y)=h(q/Q,0)=0\), since \(K<Q/2\) and \(|y|\le Kq/Q^2<q/(2Q)\). At every retained \(q\le Q\), \(|(x\partial_x)^j h(x,0)|\ll_j1/x\) for \(x=q/Q\), by differentiating the defining bump sum (only \(O(1/x)\) summands with summation index times \(x\) in fixed support). Smoothly round the lower sharp shelf at relative width \(L^{-A}\) and partition into dyads \(q\asymp Q'=xQ\). The smooth patch weight \(x\,h(q/Q,0)\) times its dyadic and edge cutoffs has only log seminorm losses. The original \(Q^{-2}\) normalization and the extracted \(1/x\) from \(h\) together give an external \(x\) times the canonical \((Q')^{-2}\) shell estimate. Thus the switched centered error \(NK V/Q'\) becomes \(NK V/Q\) per dyad, the \(k\)-averaging error loses no power of the number of dyads (their \(x\)'s sum to a constant), and all other shell errors have already been allowed their fixed log factors. In particular this scaling is essential at the smaller polynomial shifted denominator edge. The filtered per-character integrated width on a dyad is
\[
 (Kq/Q^2)\cdot (N/(Kq))\cdot O(Q/q)=O(N/(qQ)),
\]
the same budget as the corresponding original delta denominator. This also validates the original common-conductor deletion and the near-root independent/product cuts on the extracted packet, using integrated rather than pointwise Cauchy on the independently projected arms as in the linked paper.

At most \(O(q_0/L^A+1)\) moduli lie in the rounded lower edge, and each contributes at most \(O((N/Q)L^C)\) in absolute value to the weighted scalar or one matrix entry by complete unit Parseval, the above radial budget and \(q\) as the numerator factor. The edge adjustment is negligible in the claimed norms. The exact diagonal multiplier is
\[
 \frac{c_Q}{Q^2}\sum_{q_0<q\le Q}\varphi(q)h(q/Q,0)
    = 1+O(q_0/Q).
\]
Indeed the full sum equals \(1\) by the exact delta identity at integer \(0\), and \(h(q/Q,0)\ll Q/q\) bounds the omitted mass. For the scalar \(q_0=Q/L^D\) choose \(D\) large, and for the shifted \(q_0=N^{.435}\) the error is \(O(N^{-.015})\), harmless even with entrywise generic bound \(O(NL^C)\) and \(M=N^{.005}\). Thus the exact short weighted scalar or matrix has the same centered diagonal-model difference as the original transition, up to \(o(H)\) or \(o(H)\) operator error. Subtracting gives the claimed complementary **weighted physical** estimate. Neither its calibration nor a separate treatment of the remaining weighted physical packet determines the missing strict lower bound.

## 5. Narrow scalar localization: K can be only a slowly growing power of L

This is a separate **unshifted scalar** extension of the lower width range, not a change to the large K upper range or to the polynomial shifted operator statement. Keep the same complete weighted q shelf, choose V=L^{C_1} and q_0=Q/L^D with C_1,D large, and take K=N^{o(1)} satisfying
```
log K / log L → ∞.
```
For example, K=L^{logloglog L} works for all sufficiently large N. The same calibrated short packet equals G_w−S(N)A(0)+o(H). In particular the original signed scalar may be replaced by the genuine smooth physical extraction supported within |p+p'−N|≤KQ, and the difference with multiplier 1−ρ((p+p'−N)/(Kq)) is o(H). This is a weighted-complement statement, not arbitrary hard clipping at a common endpoint. At the near-root choice Q=√N/L^B this is a width of √N times a slowly growing power of L, rather than a fixed power larger than √N.

The refinement is a **relative** divisor moment. Set α=1/log L. Then for even N
```
 Σ_d |a_d| d^α ≪ S(N).
```
For primes not dividing N, the product of (1+|a_p|p^α)/(1+a_p) is bounded uniformly when α≤1/2; p=2 belongs to N. At p|N this ratio is exactly 1+(p^α−1)/p. For p≤L use p^α−1≪log p/log L and Σ_{p≤L}(log p)/p≪log L (partial summation from Chebyshev suffices). For p>L, there are at most L/log L such divisors of N and p^(-1+α)≤e/L. These give bounded logarithm of the full ratio to ∏_p(1+a_p)=S(N).

For a scalar test normalized by G_*=N/L², this gives progression-Poisson error O(S(N) S^(-α)) at scale S provided its compact smooth seminorms of fixed order are bounded. Indeed each d-term gives O(min(1,d/S)); the bound by (d/S)^α has an absolute constant valid all 0<α≤1. The requisite tests have bounded normalized seminorms here. On each dyad q∼Q'=xQ the radial test has |s|≪KQ' and normalized derivatives of fixed order j are O_j((KQ'/N)^j L^{C_j}) for j≥1 (and O(1) for j=0), which stay bounded even for the original logarithmic collars since K=N^{o(1)} and Q≤√N. With dyadic cutoff and `F=x h(q/Q,0)`, the k-test is ρ(u)A(Kmv u)/G_*; the m-test, after dividing by D_1 K v G_* with D_1=Q'/v, is tF(t)∫ρ(u)A(KQ'tu)du/G_*. Both therefore meet the test bound.

At fixed m and v the k-error is O(H(Kv)^(-α)). The m-weight on that dyad has integral O(D_1²); after the original shell rescaling x/(Q')² and summing v≤V, it costs O(x H K^(-α)). The dyad sum of x is bounded geometrically, so there is no number-of-dyads loss in this particular remainder. The m-error has factor D_1^(-α) with D_1≫(Q/L^D)/V; this factor is exp(−Ω(L/log L)) and absorbs the edge and fixed log losses. The other errors from §2 remain o(H): N/V is paid by C_1, while NKV/Q, K√N, and N(K/Q)^2 each have a fixed power saving for these narrow scales.

Thus K^(-α)=exp(−log K/log L)→0 is sufficient, regardless of how slowly that ratio grows. A **fixed** K=L^C yields from this proof only a fixed O(e^(−C)H) arithmetic error, not o(H) with C fixed. At the other end one may still use Section 1's large log-reduced upper scale K≤Q/L^{C_2}, with the original proof of the smooth weighted cancellation. Neither endpoint statement bounds the sign of the remaining diagonal-model difference.
