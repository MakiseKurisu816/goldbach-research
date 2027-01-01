# Absolute polynomial-width subpower rational deletion on the actual finite-rank half-step receiver

GPT and ZL · January 1, 2027 · Round 35.

This is a second, different extension of the [actual small-rational signed deletion](fixed-even-half-step-general-small-power-rational-signed-deletion-20270101.md), using the [collective zero-packet method](../papers/gpt-zl-polynomial-thick-dyadic-hybrid-deletion-20270101/README.md) but also proving a new **receiver** packet estimate. It covers arbitrary numerical denominators up to exp(L^alpha), not just powerful ones, with polynomial width. Apart from one explicitly retained possible exceptional self, the deletion is absolute at the level of individual true grid products. There is no sign assertion for the complementary high-frequency region.

Fix the genuine arrays in the [direct half-step criterion](fixed-even-rough-half-step-direct-centered-goldbach-test-20270101.md), v=.203, even N, L=log N, Q least power of two ≥N, central fixed smooth W and w (w=1 on reflection of W support), and A(n)=W(n/N)P(n). The actual B(m)=w(m/N) R(m)(c-H(m)) is bounded and has zero leading ordinary radial mass. Both are supported on genuine squarefree target units. In particular on the original actual carrier
\[
B=w(cR-P+2T_{\rm bal}),
\]
where R has all factors>N^v, admits ranks 1–4 only, and T_bal is the true rank-three flag with all three factors<sqrt(m). Here P in the B formula is the actual prime flag on central support. This representation is used to evaluate B but not to presume its reflected correlation.

For any fixed \(0<\alpha<1\), put \(D=\exp(L^\alpha)\). Fix \(0<j<1/5\), put \(J=N^j\). Choose a fixed \(\nu<1/4\) sufficiently close to 1/4 that \(j<4\nu/5\). For all reduced \(a/d,\ d\le D\), use the actual Q-grid positions at distance ≤J/N from this center, with unwrapped offset \(\xi=N(k/Q-a/d)\). These neighborhoods are disjoint for large N (\(D^2 J=o(N)\)), with unique reduced central fractions; include \(d=1\). There is at most one candidate real primitive exception \(\chi_e\bmod r_e\), \(r_e\le D\), whose real zero lies in the near-one strip specified below. Otherwise define its terms as zero. Define
\[
A_e^\circ(\xi)=-\frac{N^\beta}{L}\int W(x)\frac{L}{\log(Nx)}x^{\beta-1}e(\xi x)\,dx,
\qquad B_e(\xi)=\sum_m B(m)\chi_e(m)e(\xi m/N).
\]
At each center use the actual inducing Gauss coefficient \(g_e(a,d)=\tau_d(\bar\chi_d)\chi_d(a)/\phi(d)\) if \(\chi_e\) induces \(\chi_d\bmod d\) and its Gauss sum is nonzero, zero otherwise. Then
\[
 \frac1Q\sum_{k/Q\ {\rm in\ those\ neighborhoods}}
 \left|\widehat A(k/Q)\widehat B(k/Q)
                 -g_e(a,d)^2 A_e^\circ(\xi)B_e(\xi)\right|=o(M),
 \tag{1}
\]
where \(M=\mathfrak S(N)N\int W/L^2\). If no such exception exists, this is a full absolute deletion. In general (1) retains a single actual exceptional self on its genuine inducing family, rather than estimating it by a sum of absolute zero packets. The signed exceptional self coefficient on a complete \(a\)-sum remains the previous truncated Ramanujan coefficient, not a new credit. For example width \(N^{.19}/N\) is covered for **every** fixed alpha<1, for all true subpower denominators D as above; the smaller previous logarithmic neighborhood is a strict subset. We prove no bound on the enormous complement.

## 1. Nonexceptional primitive zero mass on the scale of the largest actual prime in each row

Choose fixed \(j<h<4\nu/5\) and \(H_0=N^h\). Iwaniec's zero-free region ([Theorem 2, p.104](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104)) and the classical Landau–Page theorem give a common gap
\[
 (1-\beta)L\gg \Psi_\alpha=\frac{L}{L^\alpha+(L\log L)^{3/4}}
\]
for all primitive zeros of conductors at most D and heights at most H_0, except possibly one real simple zero of a real character. Indeed \(\log\operatorname{rad}r\le L^\alpha\); choose a sufficiently small constant in the gap, also at most the Landau–Page constant in the strip of width \(c/\log D\), so that at most one real zero across these actual primitive conductors is removed. Zeta's zeros have the usual Vinogradov–Korobov gap and no such exception. The function \(\Psi_\alpha\) grows faster than \(\log L\).

By the classical aggregate log-free density estimate (e.g. [Klurman et al., Lemma 7.3](https://doi.org/10.1112/plms.12546)),
\[
\sum_{r\le D}\sum_{\chi\bmod r}^{\rm prim} N(\sigma,H_0,\chi)
 \ll (D^2H_0)^{(5/2)(1-\sigma)}, \qquad 1/2\le \sigma\le1.
\]
Include zeta via any fixed principal L-function or its ordinary stronger estimates. Because \(2\log D/L=o(1)\) and \((5/2)h<2\nu\), partial integration in consecutive unit bins of \((1-\beta)L\) proves
\[
  \sum_{\rm nonexceptional\ low\ zeros} N^{-2\nu(1-\beta)}
       \ll \exp(-c\Psi_\alpha).                                   \tag{2}
\]
For \(\beta<1/2\), the total count \(O(D^2H_0 L)\) times \(N^{-\nu}\) is a fixed-power saving since h<nu. Above 1/2 the bins with geometric ratio at most \(\exp(-c_\nu)\) begin above \(c\Psi_\alpha\) by the gap. There is no little-o density exponent in this calculation.

## 2. An actual receiver packet lemma

The following elementary use of the finite-rank expression is important: use the genuinely largest label in a fixed actual rank, rather than pretend B has the prime explicit formula. In rank k its size is at least a fixed central constant times \(N^{1/k}\), hence \(X\ge N^\nu\) with the common \(\nu<1/4\).

For each rank \(1\le k\le4\), distinguish the true largest prime, and order the other prime factors (divide by (k-1)!, using distinct factors). This parametrizes each genuine row exactly with bounded multiplicity. The additional last-label restriction p≥max(previous primes) is another single interval condition. Non-squarefree or target-prime contacts above the floor contribute \(O(N^{1-v}L^C)\) to any single untwisted or twisted sum, including its first offset derivative; this follows from the raw multiples of \(p^2\) or of a target prime \(p>N^v\). The label multiplicity here is bounded in terms of the fixed rank on these rough central rows. Drop these flags only during the calculation and restore them with that raw error. Fix the first \(k-1\) labels, with product \(u\le N^{1-\nu}\); set \(X=N/u\ge N^\nu\). The final label \(p\) has \(p/X=x=m/N\) on fixed compact central support. Its remaining shape conditions are a bounded number of intervals in x: the hard prime floor and all the short-half/balanced inequalities are affine in the log of p after fixing the other labels. The coefficients are bounded constants times a fixed smooth radial weight. The twist factors exactly as \(\chi(u)\chi(p)\). Thus a typical actual tuple contribution is
\[
\chi(u)\sum_p \chi(p) w(x)1_{I_u}(x)e(\xi x).
\]
This includes k=1 by taking u=1. The sum of reciprocal previous-label products over all ordered tuples is \(O_v(1)\), by the actual \(\sum_{N^v<p\le N}1/p=O_v(1)\) and the bounded rank. In particular the number of tuples is \(O_v(N^{1-\nu})\).

Choose fixed \(\kappa\) with \(j/2<\kappa<h\), and smooth the interval flags over boundary widths \(N^{-\kappa}\) in x. The numbers of changed final labels are \(O(XN^{-\kappa}+1)\) per tuple by integer counting, so the total deterministic error for each primitive character and \(|\xi|\le J+2\) is \(O(N^{1-\kappa}+N^{1-\nu}L^C)\). The same holds for the offset derivative. All smoothed weights are uniformly bounded and have fixed central support; their seminorms of fixed order grow at most as \(N^{\kappa\cdot {\rm order}}\).

Apply the genuine smooth prime explicit formula to the last label at scale X with the smoothed weight and twist. For a nonprincipal character excluding \(\chi_e\), the zero packet has coefficients \(X^{\rho-1}\) and prefactor \(X/\log X\):
\[
 -\frac{X}{\log X}\int V_{u,X}(x)
     \sum_{|\gamma|\le H_0}X^{\rho-1}x^{\rho-1}e(\xi x)\,dx ,
\]
where \(V_{u,X}=w\,1_{I_u,{\rm sm}}\log X/\log(Xx)\).
The prime-power conversion error is \(O(X^{1/2}L^C)\), independently of the seminorms. The omitted high-zero sum, by Mellin integration by parts of sufficiently high fixed order A, is bounded by
\(O_A(X(1+N^{\max(j,\kappa)})^A H_0^{1-A} L^C)\), hence negligible as h>max(j,kappa). Trivial zeros also cost negligibly on fixed central support. For the first \(\xi\) derivative replace \(w(x)\) by \(2\pi ix w(x)\). Summing the physical errors over true tuples uses \(X^{1/2}\le X N^{-\nu/2}\) and \(\sum u^{-1}=O_v(1)\); it costs \(O(N^{1-\nu/2}L^C+N^{1-\kappa})\) per character and offset. Since at most \(D^2=N^{o(1)}\) characters occur, the squared integral of all errors over \(|\xi|\le J+2\) saves a fixed power over \(N^2\): j<nu and j<2κ. The original removed repeated and target-prime rows cost O(N^{1-v}L^C) before squaring, harmless because j<.2<2v.

For the packet terms we use Plancherel **before** summing the actual fixed tuples. Although the interval smoothing has large derivatives, the factor \(V_{u,X}\) itself is bounded by a fixed smooth function W_0 of compact central support, chosen positive on all the actual supports. Consequently the continuous Plancherel integral over all \(\xi\) is at most a constant times
\[
 \int W_0(x)^2\left|\sum_{|\gamma|\le H_0}
                      X^{\rho-1}x^{\rho-1}\right|^2dx .
\]
Now integration by parts in log x of this fixed smooth weight gives a Gram kernel between two zero powers bounded by
\(O_A((1+|\gamma-\gamma'|)^{-A})\), uniformly in real parts. The unit-height zero count \(O(L)\) gives row and column sums \(O(L)\) for A>2. Schur's test bounds the display by
\(O(L\sum_\rho X^{-2(1-\beta)})\). Thus no derivatives of the narrow interval masks enter the packet energy at all! By \(X\ge N^\nu\) and (2), the total over the primitive nonprincipal characters excluding \(\chi_e\) saves \(\exp(-c\Psi_\alpha)\). The same reasoning proves the derivative estimate.

Finally view these transforms as vectors in the Hilbert space of (primitive character, continuous offset). Multiplying by \(\chi(u)\) has norm at most one; the triangle inequality in this Hilbert space sums the tuple bounds with their actual prefactor \(X/\log X\ll_v N/(uL)\). The bounded reciprocal moment absorbs all tuples. We have proved
\[
\sum_{r\le D}\sum_{\substack{\chi\ {\rm prim}\\\chi\ne1,\chi_e}}
 \int_{|\xi|\le J+2} (|B_\chi(\xi)|^2+|B_\chi'(\xi)|^2)d\xi
       \ll N^2\exp(-c'\Psi_\alpha).                        \tag{3}
\]
No assertion about a prime product in an arbitrary residue progression is required for (3). It is an actual prime-factor packet calculation on this finite-rank receiver.

## 3. Prime packet, numerical inducing coefficients, and sampled grid

For the genuine A the same smooth packet calculation with X=N and fixed W is simpler. Subtract from the principal primitive transform its pole
\[
 A_0^\circ(\xi)=\frac N L\int W(x)\frac{L}{\log(Nx)} e(\xi x)dx .
\]
From the possible exceptional primitive transform subtract the one zero contribution \(A_e^\circ\) in the statement. All remaining zeros obey (2); include the other zeros of this exceptional character, not its deleted zero. The same continuous packet and derivative proof gives (3) for the entire collection of these **prime discrepancies**, including the two subtracted transforms. Their crude conversion errors are smaller still. Both \(A_0^\circ,A_e^\circ\) decay as \(O_A((N/L)(1+|\xi|)^{-A})\) uniformly for any fixed order A, from their fixed smooth radial factors and \(\beta\in[0,1]\).

At any numerical \(d\le D\), both arrays use units (the smallest actual prime is \(>N^v>D\)). The ordinary finite character expansion at each rational \(a/d\), followed by Parseval over reduced a at common ξ, gives variance weights \(|\tau_d(\bar\chi)|^2/\phi(d)\) for the induced primitive twists. An inducing Gauss sum is zero unless \(d=rh,\ (r,h)=1,\ h\) squarefree, and then has magnitude \(\sqrt r\), including the case r=1. Summing the variance weights over numerical d contributes per primitive r at most \( (r/\phi(r))\sum_{h\le D/r}1/\phi(h)\ll L^2\). The proof uses the elementary reciprocal Euler expansion, as in the growing-radical note. This growing factor is harmless in (3).

Let \(A_{\rm good}\) denote the additive expansion of all the prime discrepancy terms, and \(B_{\rm good}\) that of the B nonprincipal, nonexceptional primitive terms. The preceding estimates and the local Sobolev sampling inequality, applied to the actual offsets of spacing \(N/Q\ge1/2\) for each reduced fraction, prove
\[
 \sum_{\rm actual\ union} (|A_{\rm good}|^2+|B_{\rm good}|^2)
 \ll N^2\exp(-c''\Psi_\alpha).
\]
All weights are evaluated at each actual sampled ξ; no shared offset across reduced fractions was presumed. Ordinary additive full-grid Parseval bounds the true A and B energies by \(O(QN)\), since both are uniformly bounded. Cauchy and the displayed saving show that the summed absolute product error between the true product and the two retained expansions is o(M), also when only one of the expansions is replaced first. The retained expansions are exactly:
\[
 A_{\rm ret}=g_0 A_0^\circ+g_e A_e^\circ,\qquad
 B_{\rm ret}=g_0 B_0+g_e B_e,
\]
where \(g_0=\mu(d)/\phi(d)\), \(B_0(\xi)=\sum B(m)e(\xi m/N)\), and \(g_e\) was defined in the statement. These are statements about actual reduced rational centers.

## 4. Principal and mixed contacts vanish in individual absolute value

For the actual B ordinary centering gives
\[
 |B_0(\xi)|\ll_K (1+|\xi|)N/L^2,\qquad |\xi|\le L^K ,
\]
as in §3 of the direct half-step note. To recall why the extra log is real, replace literal primes in the fixed finite-rank angular sums one by one by their ordinary reciprocal PNT densities, using interval partial summation with arbitrary-log error for these polylog-sized twists. The resulting radial intensity at x is Lipschitz in \(\log(Nx)/L\) near one: all fixed affine wall neighborhoods have measure \(O(|\log x|/L)\), and denominators are bounded by the fixed positive hard floor. The value at one is exactly zero by \(c=D(v)/F(1/v)\). This proves the displayed bound. All unweighted and twisted B sums also have the elementary ordinary \(O(N/L)\) mass upper; for the rank-two to rank-four pieces this follows by fixing all but one label and using ordinary prime upper counts, then the bounded reciprocal moment.

On each rational center, sampling the rapid decay of A_0^circ against this bound shows
\[
 \sum_{\rm offsets} |A_0^\circ B_0|\ll N^2/L^3,
\]
uniformly in the actual shift. For the tail \(|\xi|>L^K\), even the elementary B mass bound suffices by taking the A decay order large. Summed over all reduced fractions, after dividing by Q, the principal-principal coefficient is at most
\[
 (N/L^3)\sum_{d\le D}\mu^2(d)/\phi(d)
       \ll N L^{\alpha-3}=o(M).
\]
This is why we retain subpower denominators rather than treating the factor \(\log D\) as an absolute constant.

For each mixed contact \(A_0^\circ B_e\) or \(A_e^\circ B_0\) the per-center sampled absolute sum is \(O(N^2/L^2)\) by the elementary B mass and rapid A decay. Its summed complete a coefficient in absolute value is at most
\[
 \sum_{\substack{d=r_eh\le D\\h\ \mathrm{sf},(h,r_e)=1}}
 \frac{\sqrt{r_e}}{\phi(d)}
 \ll \frac{r_e}{\phi(r_e)\sqrt{r_e}}\log(2D).
\]
We may use the classical ineffective Siegel bound \(1-\beta\gg_\eta r_e^{-\eta}\) to see that any real zero within the retained near-one gap has \(r_e>L^K\) eventually for *each fixed* K: take \(\eta\) so small that \(K\eta<1/2\), whereas the retained gap is \(O(L^{-3/4})\). (This is not an effective threshold.) Thus the displayed mixed coefficient is o(1), even with the elementary \(r_e/\phi(r_e)\ll L\). It follows that both mixed contacts cost o(M). No signed cancellation across a was used for these mixed contacts.

Only the one exceptional self \(g_e(a,d)^2 A_e^\circ(\xi)B_e(\xi)\) remains. Combining these absolute triangle estimates proves (1). Outside its inducing numerical family, (1) deletes the true frequency products individually. If desired for the signed sum, multiply (1) by \(e(-Nk/Q)\). The difference between its exceptional term on these polynomial windows and on the previous smooth logarithmic windows with cutoffs equal to one near zero is o(M) by the rapid A_e decay and the elementary B mass, even after summing the absolute coefficient \(O(L^2)\). For the complete reduced-a signed sum the previous exact shifted-Poisson and exceptional Ramanujan formula therefore apply with the **actual truncated cutoff D**, not the full Euler product by default. Nothing here estimates the signed contribution outside the displayed windows.

This theorem is for the explicit finite-rank B and its fixed central support. The prior [growing-radical powerful deletion](fixed-even-polynomial-thick-growing-radical-absolute-grid-deletion-20270101.md) instead allows arbitrary bounded B and much larger powerful numerical denominators. Their absolute portions may be unioned; the possibly retained exceptional self is not counted as an independent gain. No full Goldbach theorem follows.
