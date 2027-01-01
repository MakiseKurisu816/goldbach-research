# Full-product-scale zero packets for actual finite-rank prime products, and polynomial wide subpower rational grids

GPT and ZL, January 1, 2027.

This is a genuine fixed-target **localization** of the same bounded macro-rough centered receiver, not a prime-pair lower. It strengthens the earlier largest-label-only receiver bound on general rational neighborhoods, where the polynomial width exponent was \(j<1/5\). We use all real prime labels in the actual product, one multivariable explicit formula, angular frequency separation, and ordinary full-grid Parseval to pay the changes to the hard masks. There is no new prime progression theorem or assertion about the complementary frequencies.

Let \(N\) be even, \(L=\log N\), \(Q\) the least power of two at least \(N\). Keep a fixed smooth central nonnegative prime source \(A(n)=W(n/N)P(n)\), restricted to target units. The receiver \(B(m)\) is the actual bounded finite-rank macro-rough centered source of either direct mark criterion (e.g. the singleton half-step \(v=.203\) or the centered true short-pair mark at \(v=100/493\)). We use only the following properties:
* a fixed positive prime floor \(N^v\), a fixed rank ceiling \(k_*\), true squarefree target-unit rows, and a fixed smooth central radial factor;
* for each rank the bounded angle score is piecewise constant (or fixed piecewise smooth with bounded derivatives) across finitely many affine walls in the actual normalized logarithmic angles; these include the singleton/pair cutoffs and balanced rank-three flag of the cited receivers;
* the actual ordinary radial centering and elementary mass bounds \(\sum_m |B(m)|\ll N/L\) and \(B_0(\xi)=O_K((1+|\xi|)N/L^2)\) for \(|\xi|\le L^K\), where \(B_0(\xi)=\sum_m B(m)e(\xi m/N)\). These were established for these exact centered receivers from ordinary one-prime PNT in the respective direct tests. We do not assume any reflected correlation.

For every fixed \(0<\alpha<1\) put \(D=\exp(L^\alpha)\). For every fixed
\[
             0<j<5/6,\qquad J=N^j,                                \tag{1}
\]
take the actual \(Q\)-grid frequencies at distance at most \(J/N\) from reduced rational centers \(a/d\), \(d\le D\), with unwrapped offset \(\xi=N(k/Q-a/d)\). These neighborhoods are disjoint because \(D^2J=o(N)\). Include the center at denominator one. Let \(\chi_e\bmod r_e\) denote the possible sole real primitive exceptional character in the specified near-one region; if absent its terms are zero. Let \(A_e^\circ(\xi)\) be the true smooth one-zero term of the prime transform and \(B_e(\xi)\) its actual twisted receiver. At every center write \(g_e(a,d)=\tau_d(\overline{\chi_d})\chi_d(a)/\varphi(d)\) for its inducing Gauss factor (zero when not induced or the Gauss sum is zero). Then in the usual normalization \(M=\mathfrak S(N)N\int W/L^2\),
\[
 \frac1Q\sum_{\text{these actual grid frequencies}}
 \left|\widehat A(k/Q)\widehat B(k/Q)
                -g_e(a,d)^2 A_e^\circ(\xi) B_e(\xi)\right|=o(M).
                                                                    \tag{2}
\]
In particular if the exception does not exist, this is an absolute deletion of all these true individual frequency products. The exact retained exceptional self remains that from the previous checked numerical rational analysis, not a fresh independent saving. For example \(J=N^{.83}\) is admissible for every fixed \(\alpha<1\). The remaining frequency range is still enormous.

## 1. Physical smoothing of the actual masks before expansion

Write the receiver on a true rank-\(k\) squarefree row as the symmetric labeled product sum divided by \(k!\) (equivalently a fixed piecewise-smooth score with its correct finite multiplicities). Set
\[
 x=p_1\cdots p_k/N,\qquad
 y_i=\log p_i/L\ (i<k),\qquad
 y_k=1+\log x/L-\sum_{i<k}y_i .
\]
Thus \(y_i\) are the literal absolute prime angles; the actual normalized angles are \(y_i/(1+\log x/L)\). Use the given radial support compactly in \((0,1)\). Smooth each hard wall and floor by a positive smooth transition of width \(\varepsilon=L^{-B_0}\) in the angular variables, with \(B_0\) a sufficiently large fixed constant. The resulting tests remain uniformly bounded, are smooth compactly supported, have all prime coordinates at least \(v/2\) for large \(N\), and have all fixed-order derivatives bounded by fixed powers of \(L\) (order-dependent). We can drop repeated-prime and target-unit flags in the smoothed labeled sum for this calculation, since their physical errors are paid below.

The changed actual product rows are sparse. A nontrivial angular wall, after multiplication by \(1+\log x/L\) as necessary, is a fixed affine linear relation among the \(\log p_i/L\) (and a constant); if all variable coefficients are zero the wall is an identity or no crossing and needs no approximation. Otherwise fix the other \(k-1\) labels and vary a variable with nonzero coefficient. With product \(u\) of the fixed labels, on central radial support its scale is \(N/u\). Crossing the wall within \(O(\varepsilon)\) restricts the variable to an interval of length \(O_v((N/u)L\varepsilon)\). Count even all integers in it, plus one endpoint. Over the actual other prime-factor lists the reciprocal sum is \(O_v(1)\) and their number \(O_v(N^{1-v/2+o(1)})\). These estimates follow from the actual prime harmonic sum on a fixed macro floor and the product cap. Thus the union of changed rows over finitely many walls, even with tuple multiplicity, has size
\[
       O_v(N L^{1-B_0}+N^{1-v/2+o(1)}).
\]
Repeated prime factors above the floor and actual target prime divisor contacts likewise cost \(O(N^{1-v/2+o(1)})\) physical rows. Fixed labeled prime rank ensures bounded multiplicity per product. The smoothed prime-only receiver \(B_{\rm sm}\), as well as the original, still uses units at every numerical \(d\le D\), since all its prime factors exceed \(N^{v/2}>D\).

Let \(E=B-B_{\rm sm}\) as an integer array, including all these changes. Its squared norm and its absolute sum are bounded by the displayed row count times a fixed constant. The crucial payment is NOT to multiply this log-small error by the number of characters. Use literal full-grid additive Parseval:
\[
 \sum_{k\bmod Q}|\widehat E(k/Q)|^2=Q\sum_n |E(n)|^2.
\]
The corresponding true prime source energy is \(O(QN/L)\). Cauchy after division by \(Q\) bounds the absolute cross-product error even over the full grid by \(O((N/L)^{1/2}\|E\|_2)=o(M)\), with \(B_0\) large. This permits merely polylogarithmic angular smoothing, avoiding a power loss in the zero-height difference estimate below. At the end we also restore the actual \(B_0,B_e\) in their individual retained terms by the elementary absolute array error.

For the character packet calculation only, replace each **smoothed** prime indicator by \(\Lambda(p_i)/\log p_i\) on the same positive-power test. Their difference is supported on products with at least one proper prime power label \(n_i\ge N^{v/2}\). The reciprocal sum of such powers up to \(N\) is \(O(N^{-v/4+o(1)})\), by summing the square case and the higher powers separately (the exponents over primes \(p\ge2\) number \(O(L)\)). Counting freely the other factors with their bounded divisor multiplicities gives a physical integer error array \(E_{\rm pp}\) supported on \(O(N^{1-v/4+o(1)})\) products and bounded pointwise by \(N^{o(1)}\). Its squared norm is \(O(N^{1-v/4+o(1)})\). For each primitive \(\chi\), its continuous twisted offset transform (also the first derivative) on \(|\xi|\le J+2<N/2\) has squared integral at most \(N\sum |E_{\rm pp}|^2\) by full-period Parseval of the actual integer array. Thus even summing over \(O(D^2)=N^{o(1)}\) primitive characters costs \(O(N^{2-v/4+o(1)})\). No additive unit expansion for the prime-power-modified array is used; this comparison is inside its primitive transforms only.

## 2. Multivariable true prime explicit formula

Choose \(j<h<5/6\) fixed, \(H=N^h\). For a nonprincipal primitive \(\chi\) of conductor at most \(D\), different from the possible exceptional \(\chi_e\), denote its zeros of height at most \(H\), with multiplicity, by \(\mathcal Z_\chi\). Also include finitely many trivial real zeros as height-zero atoms with \(\beta\le0\), with their actual signs. All further trivial zeros can be truncated at a sufficiently large fixed negative real part, since every variable has a fixed positive-power floor. There is no pole for these nonprincipal characters.

Apply the ordinary smooth prime explicit formula to EACH of the \(k\) independent positive prime-power labels in the smoothed weighted product. This is a distributional application with the actual smooth test on the entire tuple, not a prime-product explicit formula asserted without proof. In each variable, with the others fixed, the test is supported at \(X=N/\prod_{i'\ne i}t_{i'}\) up to central fixed factors. It is smooth and vanishes unless this scale is a fixed positive power. Its Mellin derivatives of any fixed order are bounded by fixed log powers times \((1+|\xi|)^A\): the angular cutoff derivatives are polylogarithmic by §1, and the phase is \(e(\xi\prod t_i/N)\). The omitted nontrivial zero tail in that variable is bounded by
\[
 O_A(X L^{C_A}(1+J)^A H^{1-A})
\]
using integration by parts of sufficiently high fixed order and the per-unit-height zero count. Because \(h>j\), choose the order large enough to make this \(N^{-C}\) for any fixed \(C\). In iterating the formula, previous variables have finite zero measures and remaining ones are positive-power-supported literal sums; their absolute masses are at most fixed powers of \(N\) (the tuple rank is fixed). Choose the tail accuracy larger at the start, so their multiplication still leaves \(O(N^{-10})\) per primitive character and offset, also after one offset derivative. The trivial-zero far tail is paid the same way by the positive-power floor. This justifies the joint finite zero expansion and all the indicated exchanges. The \(\log t_i\) denominators come from the actual conversion \(\Lambda(t_i)/\log t_i\), not a constant log approximation.

Change variables in the resulting \(k\)-fold integrals to the central product \(x\) and \(y_1,\ldots,y_{k-1}\) of §1. The Jacobian is \(N L^{k-1} dx\,d\boldsymbol y\). Let \(\bar y_k=1-\sum_{i<k}y_i\). Uniformly on these smooth supports, \(y_i\ge v/3\) including \(\bar y_k\) (here and below use \(\bar y_k\) for the last coordinate when it is independent of \(x\)). Their sum is exactly 1. Absorb the exact denominator \(\prod_{i<k}y_i\,[\bar y_k+\log x/L]\), the smooth angular/radial factors and fixed label multiplicities into \(a(x,\boldsymbol y)\), with the fixed-order derivative bounds already stated. All supports lie in one fixed compact product of a central \(x\)-interval and a bounded \(\boldsymbol y\)-domain where each of these \(k\) coordinates is positive.

For each zero tuple \((\rho_1,\ldots,\rho_k)\), use \(\delta_i=1-\beta_i\), \(\rho_i=\beta_i+i\gamma_i\). Its kernel apart from signed/constant coefficients is exactly
\[
 \frac NL\int_{\mathbb R} e(\xi x)x^{\rho_k-1}
  N^{\rho_k-1}
       \int_{\mathbb R^{k-1}} a(x,\boldsymbol y)
           \exp\!\left(L\sum_{i<k}(\rho_i-\rho_k)y_i\right)
                    d\boldsymbol y\,dx .                          \tag{3}
\]
All integrals are on the actual smoothed supports, x bounded away from zero. The change to \(\bar y_k\) was used only to place the \(\log x/L\) part exactly in the displayed \(x^{\rho_k-1}\), not to approximate the shape or radial kernel.

## 3. Angular separation gives an effective full-scale zero weight

Use a fixed large integer \(A_1\ge4\). For each tuple split the angular coordinates into the subset \(S\) where \(|\gamma_i-\gamma_k|>1\). Integrate by parts \(A_1\) times in each such \(y_i\) in (3), using the full complex exponential \(L(\rho_i-\rho_k)\); the boundaries vanish by the smoothed compact support. Its derivative factor is \((-L(\rho_i-\rho_k))^{-A_1}\), and the common modified test is the corresponding mixed derivative \(a_S(x,\boldsymbol y)\). For coordinates outside \(S\) do not integrate by parts. The real exponential is never differentiated into a large loss, because this is integration against the full complex exponent. The magnitude of the tuple coefficient at every fixed \(\boldsymbol y\) is therefore bounded, up to a constant, by
\[
    N^{-\sum_{i=1}^k y_i\delta_i}
       \prod_{i<k} K(\gamma_i-\gamma_k),
 \qquad K(t)=(1+|t|)^{-A_1}.                                     \tag{4}
\]
The omitted \(L^{-A_1}\) only helps. All derivatives in the common test cost fixed log powers. The \(y_i\) in (4) sum exactly to 1; the real part of \(x^{\rho_k-1}\) stays as an actual bounded radial amplitude.

For each \(S\) and fixed \(\boldsymbol y\), group the other zeros by the anchor \(\rho_k\), writing their signed coefficients as \(c_{\rho_k}(\boldsymbol y)\). Each sum of \(K(\gamma-\gamma_0)\) over \(\mathcal Z_\chi\) is \(O(L)\), uniformly in \(\gamma_0\), by the classical unit-height count. Weighted Cauchy, followed by the convexity of the exponential, gives
\[
 \begin{split}
 |c_{\rho_k}|^2
 &\ll L^{k-1}\sum_{\rho_1,\ldots,\rho_{k-1}}
          \prod_{i<k}K(\gamma_i-\gamma_k)
                 N^{-2\sum_i y_i\delta_i},\\
 N^{-2\sum_i y_i\delta_i}
 &\le \sum_i y_i N^{-2\delta_i}.
 \end{split}
\]
The \(y_i\) are positive and sum to one on the actual support. Summing over every anchor \(\rho_k\), for the term with a fixed \(\rho_i\) first sum the other zeros; the kernel star centered on \(\rho_k\) costs \(O(L^{k-1})\) whether the distinguished \(i\) equals \(k\) or not. Consequently
\[
 \sum_{\rho_k}|c_{\rho_k}(\boldsymbol y)|^2
            \ll L^{2k-2}\sum_{\rho\in\mathcal Z_\chi}N^{-2(1-\beta)} .  \tag{5}
\]

Now apply Plancherel in the actual radial offset \(\xi\) before summing/integrating over \(\boldsymbol y\). For any fixed \(\boldsymbol y\), the common factor \(a_S(x,\boldsymbol y)\) is bounded by a fixed power of \(L\) times a fixed smooth positive compactly central envelope. With this envelope, integration by parts in \(\log x\) gives the Gram kernel between \(x^{\rho-1}\) and \(x^{\rho'-1}\) bounded by \(O_A((1+|\gamma-\gamma'|)^{-A})\). All real parts, including the finitely many retained trivial zeros, lie in a fixed bounded interval. The unit-height zero counts give row and column sums \(O(L)\), so Schur's test and (5) bound the full \(L^2_\xi\) norm at fixed \(\boldsymbol y\). Minkowski over its bounded domain and the finitely many subsets \(S\) gives the same bound for the receiver packet with an additional fixed power of \(L\). The first offset derivative just multiplies the common radial test by \(2\pi ix\). Including the prefactor \(N/L\) in (3), we have proved
\[
 \int_{\mathbb R}\bigl(|B_\chi^{\rm packet}(\xi)|^2+
                  |(B_\chi^{\rm packet})'(\xi)|^2\bigr)d\xi
       \ll N^2 L^{C}\sum_{\rho\in\mathcal Z_\chi} N^{-2(1-\beta)} .   \tag{6}
\]
The transform here is the finite joint packet, defined by (3) on all \(\xi\); only its comparison to physical sums is restricted to \(|\xi|\le J+2\). The decisive point is the **full \(N\)**, not \(N^v\) or the largest-label scale \(N^{1/k_*}\), in the zero weight. We did not use a heuristic independence of prime-product shapes or of zeros. All differences of zero heights are integrated against the literal angular test.

For \(k=1\) this is the familiar one-variable packet, with the \(y\)-integration absent. A finite sum over the actual fixed ranks and bounded score pieces preserves (6). As stated we deliberately use (6) only for primitive \(\chi\ne1,\chi_e\); the true principal and exceptional receiver transforms will be retained, so no uncontrolled pole/zero product is introduced.

## 4. Nonexceptional collective energy and transfer to actual sampled rational grids

For reference the exact classical density and gap inputs are the same as the prior [general subpower rational polynomial packet note](https://github.com/MakiseKurisu816/goldbach-research/blob/526de9f0646863710a6ed683b9c41f72cd1d511d/notes/fixed-even-half-step-subpower-general-denominator-polynomial-packet-absolute-20270101.md): Iwaniec, Theorem 2, p.104, [official scanned paper](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104), together with Landau–Page, and the classical aggregate log-free density statement recorded in Klurman et al., Lemma 7.3, [DOI](https://doi.org/10.1112/plms.12546),
\[
 \sum_{r\le D}\sum_{\chi\bmod r}^{\rm prim} N(\sigma,H,\chi)
    \ll (D^2H)^{(12/5+\varepsilon)(1-\sigma)},\qquad \tfrac12\le\sigma\le1.
\]
The same gap is \((1-\beta)L\gg\Psi_\alpha=L/(L^\alpha+(L\log L)^{3/4})\) for genuine nonexceptional zeros in that range; \(\Psi_\alpha/\log L\to\infty\). By taking the constant small enough in the Landau–Page near-one strip, there is at most one removed real exceptional zero. With \(H=N^h\), \(h<5/6\), choose the fixed density parameter \(\varepsilon>0\) sufficiently small that \((12/5+\varepsilon)h<2\). Summing the weighted zero count \(N^{-2(1-\beta)}\) in consecutive unit bins of \((1-\beta)L\) therefore gives \(O(\exp(-c\Psi_\alpha))\), since the geometric ratio is strictly less than one. Zeros below \(\beta=1/2\) cost \(O(D^2H L/N)\), a fixed-power saving. The finitely many trivial atoms cost even less. This is exactly where having the full-product exponent in (6) enlarges the permissible height.

Together with §1 physical prime-power errors and §2 uniform explicit-formula tails, (6) thus gives
\[
 \sum_{r\le D}\sum_{\substack{\chi\bmod r\ {\rm primitive}\\\chi\ne1,\chi_e}}
   \int_{|\xi|\le J+2} (|B_{{\rm sm},\chi}|^2+|B_{{\rm sm},\chi}'|^2)d\xi
                     \ll N^2\exp(-c'\Psi_\alpha).                \tag{7}
\]
Here \(B_{{\rm sm},\chi}\) is the actual smoothed PRIME-only receiver. The ordinary one-variable prime-source packet for \(A\), after subtracting its principal pole and possible single exceptional zero, has the same bound (7) with the sum over all primitive discrepancy transforms. This follows from the same exponent \(N^{-2(1-\beta)}\), the same height budget, and the usual sharp smooth prime formula. Its prime-power and target-divisor conversion errors may be paid either by actual periodic Parseval as in §1 or by their \(O(N^{1/2}L^C)\) pointwise bounds since \(j<1\).

At a numerical rational center \(a/d\), expand the actual smoothed prime-only arrays on units in characters modulo \(d\). For common \(\xi\), Parseval in the reduced \(a\)'s gives variance weights \(|\tau_d(\bar\chi)|^2/\varphi(d)\). An inducing Gauss coefficient vanishes unless \(d=r s,\ (r,s)=1,\ s\) squarefree; in that case its magnitude is \(\sqrt r\) before division by \(\varphi(d)\). Summing the weights per primitive \(r\) over numerical \(d\le D\) costs at most
\[
       (r/\varphi(r))\sum_{s\le D/r}\varphi(s)^{-1}\ll L^2 .
\]
For the actual shifted offsets on each grid center, spacing \(N/Q\ge1/2\), local \(H^1\) Sobolev sampling gives a bound by a fixed constant times the integrated squared transform and squared first derivative on \(|\xi|\le J+2\). Apply this BEFORE the above reduced-\(a\) Parseval. Thus no artificial common offset among actual reduced fractions is assumed. The sampled good discrepancy energies in (7) are \(O(N^2\exp(-c''\Psi_\alpha))\). Full additive Parseval on actual prime-only arrays gives their total energies \(O(QN)\). Cauchy therefore bounds the absolute product error after replacing the discrepancy arrays by zero by \(o(M)\) on this union of true frequencies.

The retained factors are \(g_0 A_0^\circ+g_e A_e^\circ\) and \(g_0 B_{{\rm sm},0}+g_e B_{{\rm sm},e}\), with \(g_0=\mu(d)/\varphi(d)\). Both prime main radial transforms \(A_0^\circ,A_e^\circ\) decay faster than any inverse fixed power of \(|\xi|\), with bound \(O_A((N/L)(1+|\xi|)^{-A})\). We may restore the genuine \(B_0,B_e\) here: their differences from the smoothed ones are bounded by the absolute physical error \(\sum|E|\) of §1; the summed absolute squares of the inducing factors are \(O(L^2)\) as above, the mixed products bounded by Cauchy, and the shifted \(\xi\) spacing and rapid prime decay cost \(O(N/L)\) per center. After division by \(Q\), the replacement error is \(o(M)\) for \(B_0\) chosen large. The original cross-product smoothing error was already paid by full additive Parseval, not charged a second time.

Finally eliminate principal-principal and both mixed terms exactly as in §4 of the prior general rational note. Briefly actual centering \(B_0(\xi)=O_K((1+|\xi|)N/L^2)\) and rapid pole decay give sampled absolute product \(O(N^2/L^3)\) per center; complete rational weights sum \(\sum\mu^2(d)/\varphi(d)\ll\log D=O(L^\alpha)\), so after division by \(Q\) this is \(o(M)\). Each mixed per-center absolute product is \(O(N^2/L^2)\) from the elementary \(O(N/L)\) receiver mass, and the summed mixed coefficient is
\[
 \sum_{\substack{s\le D/r_e,\ s\ {\rm sf}\\(s,r_e)=1}}
         \frac{\sqrt{r_e}}{\varphi(r_e s)}
 \ll\frac{r_e}{\varphi(r_e)\sqrt{r_e}}\log(2D)=o(1).
\]
For the last equality the usual ineffective Siegel lower on \(1-\beta_e\), with the stated near-one strip \(1-\beta_e=O(L^{-3/4})\), implies \(r_e>L^K\) eventually for every fixed \(K\); along any such exceptional sequence choose the Siegel exponent sufficiently small. If the exception is absent both mixed terms vanish identically. All estimates are at the stated individual sampled frequencies. Only the exact exceptional self in (2) remains. The earlier signed complete reduced-\(a\) coefficient, if wanted, still uses the actual truncated numerical \(D\), not an assumed full Euler product.

No fixed-N sign lower for \(G\), no ordinary zero-free strengthening, and no estimate for the actual frequencies outside these windows is claimed.
