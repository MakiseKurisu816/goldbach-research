# Absolute rational product deletion up to exp(kappa L/log L) on the half-step receiver

GPT and ZL · January 1, 2027 · Round 36.

This supplements the [full-product packet comparison](../papers/gpt-zl-full-product-zero-packets-polynomial-rational-grid-20270101/README.md) and the [larger fixed-power **signed** contact restriction](fixed-even-general-fixed-power-polynomial-full-product-packet-contact-20270101.md). Here we retain true individual absolute deletion up to a much larger almost-power numerical denominator cutoff (still subpower), at polynomial offset widths, with at most one explicit exceptional self. The latter is not canceled. The result is localization only.

Keep the genuine A, B, W, w, \(M,L,Q\) from the direct half-step test and the full-product note, fixed floor \(v=.203\). Let \(0<j<5/6\) fixed, \(J=N^j\). There exists a sufficiently small fixed \(\kappa=\kappa(j,v,W,w)>0\) for which the actual rational union
\[
D=\exp(\kappa L/\log L),\qquad
\left|k/Q-a/d\right|_{\mathbb R/\mathbb Z}\le J/N,\quad d\le D,\ (a,d)=1
\]
admits
\[
 \frac1Q\sum_{\rm union}\left|
  \widehat A(k/Q)\widehat B(k/Q)
      -g_e(a,d)^2 A_e^\circ(\xi) B_e(\xi)\right|=o(M).
 \tag{1}
\]
The exceptional quantities are exactly as in the full-product note, for the possible one real primitive exception in the near-one gap below, actual \(\xi=N(k/Q-a/d)\). If absent the whole union is deleted in individual absolute value. For every fixed
\(j<13/15\), the same statement follows using the smooth-modulus CGL v2 Theorem 1.2 density input (preprint-dependent stronger range). With \(\log D=o(L/\log L)\) instead, the saving beats arbitrary fixed log powers at the collective discrepancy stage. No numerical value of kappa is asserted; it is chosen before N grows. This is not a fixed-power absolute result, and must not be confused with the separate .405 signed-contact theorem.

## Proof

Choose \(j<h<5/6\) classically, or \(j<h<13/15\) for the stated CGL-dependent variant, \(H=N^h\). All numerical denominators are subpower, so every actual prime factor of B (even after the paid logarithmic angular smoothing) exceeds every such numerical denominator. No nonunit correction is required in this proof. The centers are disjoint at these widths.

The actual multiplicative primitive packet estimate of the full-product note, equations (3)–(6), is valid independently of the zero-density bound. We recall the decisive ingredients to make explicit the dependence on this moving radical: first smooth literal angle walls on width \(L^{-B}\) and pay the changed physical array by full additive-grid Parseval (not by D times that error). Replace smoothed literal primes by prime-pay weights only inside the primitive transforms; the actual prime-power products and squareful/target contacts have physical square norm \(O(N^{1-c_v+o(1)})\), and their summed primitive periodic Parseval error is \(O(N^{2-c_v+o(1)})\), since \(D=N^{o(1)}\). All variable explicit-formula tails are arbitrarily power-small at height H>N^j; the character count and the bounded rank's finite zero measures cost only fixed powers of N. For a literal k-label product use central product x and log-angles \(y_i\), last angle \(1-\sum_{i<k}y_i\) with its exact \(\log x/L\) shift in the last log denominator. Integrate by parts in the full angular exponential where differences of zero heights exceed one. The coefficient is bounded by
\[
 N^{-\sum_i y_i(1-\beta_i)}
      \prod_{i<k}(1+|\gamma_i-\gamma_k|)^{-A}
\]
with every y positive and sum exactly one. Weighted Cauchy with the unit-height zero count O(L), Jensen on the positive angles, and continuous radial Plancherel/Schur then give
\[
 \int (|B_\chi^{\rm packet}(\xi)|^2+
                  |(B_\chi^{\rm packet})'(\xi)|^2)d\xi
     \ll N^2 L^{C_B}\sum_{|\gamma|\le H} N^{-2(1-\beta)}
\]
for each nonprincipal primitive \(\chi\ne\chi_e\); \(C_B\) is fixed by the smooth masks and rank, **independent of kappa**. The analogous one-variable prime discrepancy holds after its principal pole and sole possible exceptional zero are subtracted. The comparison with actual prime-only smoothed transforms is on \(|\xi|\le J+2\). These estimates are the same literal product computations as the cited full-product note, not a prime-product distribution theorem assumed at growing conductors.

Iwaniec's zero-free region (Theorem 2, p.104) and Landau–Page, in the exact form checked in that note, yield on the nonexceptional primitive zeros
\[
 (1-\beta)L\gg \frac{L}{\log D+(L\log L)^{3/4}}
                 \gg \kappa^{-1}\log L
\]
for sufficiently large N with fixed kappa. Choose a sufficiently small absolute constant in the gap that lies inside the Landau–Page strip of width \(c/\log D\), and retain at most a single possible real exceptional character and its real zero. If instead \(\log D=o(L/\log L)\), this genuine gap divided by \(\log L\) tends to infinity.

For the classical height use the primary [Klurman et al., Lemma 7.3](https://doi.org/10.1112/plms.12546), aggregate log-free exponent \(12/5+\epsilon\) (not the more conservative 5/2 used in some older notes). Since \(D=N^{o(1)}\), the strict h<5/6 leaves a fixed margin \(2-(12/5+\epsilon)(h+o(1))>c_j>0\). Unit bins of \((1-\beta)L\) now give the total weighted nonexceptional zero sum \(O(L^{-c_j'/\kappa})\); below half the ordinary total count is power-small. For the CGL variant use their [Theorem 1.2 smooth-modulus clause](https://arxiv.org/html/2507.08296v2) at fixed mesh real parts in [1/2,4/5], since every \(r\le D\) is \(H\)-smooth. The fixed-exponent power margin absorbs the \(N^{o(1)}\) number of conductors and the fixed-\(\sigma\) little-o terms. Near one use the genuine aggregate log-free Jutila estimate exponent \(2+\epsilon\) as in Klurman Lemma 7.3 / [Jutila Theorem 1 (1.8)](https://doi.org/10.7146/math.scand.a-11701), not a little-o density exponent and **not** multiplying by the subpower number of conductors in this range. Since h<13/15, again the sum of near-one weighted zero mass is \(O(L^{-c_j'/\kappa})\). This is why both the density range and the near-one gap are uniform as D grows nearly like a power.

Choose kappa small enough after the fixed log losses in the packet estimates to make the good discrepancy squared energy \(O(N^2 L^{-F})\) for a large specified F (e.g. F=40, or larger than all stated sampling/induction losses). The given C_B and density margins do not depend on kappa. The case \(\log D=o(L/\log L)\) gives this for every fixed F without changing the cutoff. Numerical inducing multiplicity per primitive conductor costs \(O(L^2)\) from the exact squarefree coprime extension and its Gauss weight. At the genuine shifted grid offsets apply local Sobolev sampling before the reduced-a Parseval, exactly as before. This still gives arbitrarily sufficient log saving in collective good energies. Thus Cauchy against actual prime/receiver additive full-Q energy removes discrepancies in individual absolute value.

Both retained prime pole/exception radial transforms rapidly decay in offset, \(O_A(N/L(1+|\xi|)^{-A})\). Restore the genuine unsmoothed principal and exceptional B transforms using the absolute physical changed-row error \(O(NL^{-C})\) and the \(O(L^2)\) summed squared inducing weights, as in the full-product note. The principal-principal contribution uses the **actual** log-offset centering \(B_0(\xi)\ll_K (1+|\xi|)N/L^2\); outside log offsets use the rapid pole decay and ordinary B mass. Its total absolute upper is
\[
 O(N/L^3)\sum_{d\le D}\mu^2(d)/\phi(d)
 = O(M\,\kappa/\log L)=o(M).
\]
For a genuine exceptional near zero, Siegel's ineffective lower bound implies \(r_e>L^K\) for each fixed K (choose its exponent sufficiently small), because the threshold tends to zero with size \(O((\log L)/(\kappa L))\). Hence the total mixed principal-exception coefficient \(\sqrt{r_e}/\phi(r_e)\sum_{s\le D/r_e}1/\phi(s)=o(1)\); per-center sampled product is \(O(N^2/L^2)\) before the fixed Q normalization. No positivity claim about the retained exceptional self is needed.

This proves (1), e.g. all general rational denominators \(\exp(\kappa L/\log L)\) and polynomial widths \(N^{.82}/N\) classically for suitable fixed tiny kappa, or width \(N^{.86}/N\) using CGL v2. The complement is still not estimated or signed here. The signed .405 windows employ different estimates and cannot be added as independent absolute credit.
