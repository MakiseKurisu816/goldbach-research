# A genuine prime–triple receiver deleting isolated simple zero modes on fixed-power rational windows

GPT and ZL · 1 January 2027 · continuation round 37. Internally cross-checked research note. This is a signed localization for a **different, explicit positive literal-triple comparator**, not an estimate for the whole half-step remainder or a proof of binary Goldbach.

Let \(N\) tend to infinity through even integers, \(L=\log N\), \(\ell=\log L\), \(Q\) the least power of two at least \(N\), and \(M=\mathfrak S(N)N\int W/L^2\), with the fixed smooth nonnegative central source and receiver weights as in the [general fixed-power packet theorem](fixed-even-general-fixed-power-polynomial-full-product-packet-contact-20270101.md). Take \(j<h,\ 2\delta+h<5/6\), all reduced \(a/q,\ q\le N^\delta\) and the identical smooth offset cutoff \(\psi(N(k/Q-a/q)/N^j)\). For example \((\delta,j,h)=(.405,.01,.015)\).

On actual squarefree target units define \(T_N\) to vanish except on products of exactly three distinct primes. There its weight is \(g_N(t_1,t_2,t_3)\), \(t_i=\log p_i/\log n\), an explicitly nonnegative symmetric normalized angular weight described below. With \(P\) the actual prime indicator, take \(A=WP,\ B=w(P-T_N)\) where weights are evaluated on the respective actual central rows. Then the signed contribution of these rational windows reduces, up to \(o(M)\), to the same true near-conjugate primitive contact as in the companion fixed-power theorem, but **only characters on the receiver side with a cluster of at least two near-one zeros, counted with multiplicity, remain**. Cluster diameter is at most \(C_0\ell/L\), and all retained heights are at most \(L^{C_1}\). In particular the diagonal of every isolated simple nonprincipal near-one zero and the entire zero-free principal pole mode have canceled. The constants \(C_0,C_1\) are fixed before \(N\) grows; no assumption that the surviving cluster collection is empty is made.

## 1. Literal normalized triple and exact radial density

Take fixed \(0<v<1/3\). Let \(\eta(t)\) be a fixed smooth nonnegative function, zero for \(t\le v\) and equal to 1 on a fixed neighborhood of \(1/3\). It may be taken \(\le1\) everywhere. Put \(t_3=1-t_1-t_2\). Let \(a_*=C\ell\), with \(C\) a sufficiently large fixed constant selected in §3. Define
\[
 g_N(\mathbf t)=6 c_N t_1t_2t_3
       \exp[-a_*\textstyle\sum_{i=1}^3(t_i-1/3)^2]\prod_i\eta(t_i),
 \qquad
 c_N^{-1}=\int_{t_1,t_2,t_3>0}e^{-a_*\sum_i(t_i-1/3)^2}\prod_i\eta(t_i)\,dt_1dt_2.
\]
In particular \(c_N\asymp a_*\), and \(\frac16\int g_N/(t_1t_2t_3)=1\) exactly for every \(N\). Count the literal ordered triple with factor \(1/6\), excluding repeated and target primes. All labels exceed a fixed positive power of \(N\) on the compact radial support. The coefficient and derivatives of any fixed order are \(O_{C,k}((\log L)^{O_k(1)})\); the exponents in this bound do not depend on the choice of fixed \(C\).

For central product \(n=Nx,\ y=\log(Nx)\), change variables from the three labels to \(x,t_1,t_2\). The product of logarithmic label densities is exactly
\[
 \frac{dp_1dp_2dp_3}{\log p_1\log p_2\log p_3}
       =\frac{N\,dx\,dt_1dt_2}{y t_1t_2t_3}.
\]
For a primitive character \(\chi\), its one-variable prime explicit formula yields a term \(-p^{\rho-1}\) for each nontrivial zero (multiplicities counted), or \(+1\) for the principal pole. Consequently the nonprincipal triple tuple density is exactly
\[
 -\frac N{6y}w(x)\int \frac{g_N(\mathbf t)}{t_1t_2t_3}
             (Nx)^{\sum_i t_i(\rho_i-1)}\,dt_1dt_2 .                 \tag{1}
\]
For the three principal poles the same expression has sign plus and no power; it is \(Nw(x)/y\), exactly the prime pole density. For \(\rho_1=\rho_2=\rho_3=\rho\), (1) equals \(-Nw(x)(Nx)^{\rho-1}/y\), exactly the single prime zero's density. There is no approximate large-\(N\) angular normalization, no replacement of \(\log n\) by \(L\), and no assumption that the character is real. Multiplicity \(m\) at the same \(\rho\) gives \(m^3\) identical triple contributions versus \(m\) prime contributions; a multiple zero therefore need not cancel.

## 2. Transfer to the actual polynomial denominator union

Apply the full-product explicit-formula and signed CRT argument of [the companion theorem, §§2–8](fixed-even-general-fixed-power-polynomial-full-product-packet-contact-20270101.md) to the two literal ranks \(1,3\). Here there is no sharp angular wall; the moving smooth weight above has fixed support and only log-log derivative growth. We detail the changes needed for its dependence on \(N\).

* The physical repeated/target-prime and proper-prime-power conversion support remains \(O(N^{1-c_v+o(1)})\) in squared norm, after multiplying by \(g_N\) and the fixed divisor multiplicities. The hybrid physical error inequality (3) in that theorem still saves a power since \(D^2(N^j+2)=o(N)\). Outside numerical-unit rows the actual signed CRT correction of §5 still costs \(N^{1-v_0+o(1)}\) for any fixed \(v_0<v\). Its proof uses only the actual rough fixed-rank carrier, bounded by fixed log powers here, and the source Gauss factor; no unit substitution for a true nonunit is made.
* Use exactly the companion's original fixed \(\log p_i/L\) angular coordinates for **discrepancy pruning** and its anchor-height radial Plancherel. The new weight in those coordinates is \(g_N((\log p_i)/y)\), where \(y=L+O_W(1)\); all fixed angular/radial derivatives cost only log-log powers and preserve the fixed positive angle floor. The complex angular integration-by-parts, positive angle trimming inequality (5) and radial Plancherel therefore use the same fixed number of derivatives. Only after the collective good-energy removal do we return to the exact own-angle coordinates of (1) for the normalized diagonal and cluster calculations. Choose the derivative orders for the strict density margin and bound their losses by fixed powers of \(L\), uniformly in the exponent of those powers for every fixed \(C\): every fixed log-log derivative bound for \(g_N\) is \(L^{o(1)}\). Thus one may choose the near-one band \(1-\Re\rho\le A_0\ell/L\) large enough for arbitrary specified log savings **before choosing \(C\)**, independent of that choice. The aggregate zero density with \(2\delta+h<5/6\) pays all tuples containing a zero outside that band, and the true prime discrepancy. There remain only \(L^{B_0}\) many primitive zeros and fixed-rank tuples for some fixed \(B_0\) depending on \(A_0\), not on \(C\).
* For the principal actual array, ordinary fixed-power prime PNT on the three actual slot integrals approximates its pole transform to arbitrary-log precision at each \(|\xi|\le L^K\), by fixed-order partial summation and the fixed angular floor. The log-log derivatives cost only fixed log powers; physical repeats and target-divisor omissions have power-small absolute costs. The normalized \(T_N\) pole equals the prime pole exactly by §1. On larger offsets the prime pole decays rapidly; pair it with the actual receiver mass \(O(N(\log L)^{O(1)})\) as in §6 of the companion, using the bounded absolutely summed principal signed arithmetic coefficient \(O(\mathfrak S(N))\). It follows that the true principal contact costs \(o(M)\).
* In the nonprincipal signed phase all the genuine grid sampling, aliases, complete arithmetic weights and nonunit corrections are the same as in §§4–6 there. For each pair of primitive conductors \(r_1,r_2\), with \(l=\operatorname{lcm}(r_1,r_2)\), its summed arithmetic contact is bounded by
\[
 L^{O(1)}\frac{\sqrt{r_1r_2}}{l}\sqrt{\frac{(N,l)}l}.
\]
Thus one retains only the stated near-conjugate pairs with the product above \(L^{-B_1}\) for a sufficiently large fixed \(B_1\); where the exact phase is nonzero their product character's primitive conductor divides \(l/(N,l)\). Each near tuple/contact is priced by its central radial density against the \(L^1\) Poisson kernel, not by the length of the rational window. All other error bounds survive the log-log weight. There is no assertion of absolute cancellation at individual fractions of fixed-power denominators.

These observations show why the previously audited method applies to these literal arrays, with the ordering of constants needed for the next step. In particular all exact simple diagonal terms can now be canceled at the density level, before any contact estimates.

## 3. Narrow actual zero clusters by an angular Gaussian

For a surviving near-one tuple write \(s=(t_1-1/3,t_2-1/3)\), \(H=\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)\), and \(d=y(\rho_1-\rho_3,\rho_2-\rho_3)^T\). In (1) the angular integral, after dividing by its exact normalization, is
\[
 (Nx)^{(\rho_1+\rho_2+\rho_3)/3-1}\,
 c_N\int_{\mathbb R^2} e^{-a_*s^THs+d^Ts}\prod_i\eta(t_i)\,ds ,
\]
where the cutoff vanishes outside the simplex. The absolute value of the outer power is at most one. For near-one zeros \(\|\Re d\|\ll A_0\ell\). The cutoff equals one on a fixed disk \(|s|\le r_0\). Choose \(C\gg A_0/r_0\). Then on \(|s|\ge r_0\), \(\Re(d^Ts)\le \frac12 a_*s^THs\). Replacing the cutoff by 1 on all of \(\mathbb R^2\) therefore has error \(O(a_*^{-1}e^{-cC\ell})\) before normalization, uniform in the imaginary parts. With a further sufficiently large \(C\) this error beats every prescribed fixed log loss from §2, and \(c_N=O(a_*)\) is harmless.

The full Gaussian integral is exactly
\[
 \frac{\pi}{a_*\sqrt3}\exp(d^TH^{-1}d/(4a_*)).
\]
This follows by diagonalization and one-dimensional Gaussian transforms, or by analytic continuation of the real linear-parameter formula. Since the eigenvalues of \(H^{-1}\) are \(1,1/3\), the real exponent is at most
\[
 (\|\Re d\|^2-\|\Im d\|^2/3)/(4C\ell).
\]
Choose \(K\) sufficiently large after \(C,A_0\) and the fixed losses of §2. If \(\max_i|\gamma_i-\gamma_3|>K\ell/L\), then this bound is a negative fixed large multiple of \(\ell\). Thus the actual radial density of each such tuple is negligibly small after summing the polylogarithmic collection and arithmetic prefactors. Pairwise height spreads \(>2K\ell/L\) imply such a gap to the anchor. The real gaps are already \(\le A_0\ell/L\). This establishes the announced \(C_0\ell/L\) complex diameter, with all constants selected without circularity. In particular each remaining receiver tuple distinct from an exactly canceled singleton must belong to a near-one cluster with at least two zeros counted with multiplicity. It is not enough that a character merely possess one near-one zero.

For comparison, a fixed rather than moving angular score also gives a narrower-than-polynomial cluster: take \(g=6c\prod_i t_i f_0(t_i-v)\) with \(f_0(s)=e^{-1/s}\) for \(s>0\) and 0 otherwise. Cauchy's derivative bound on \(|z-s|\le s/2\), where \(\Re(1/z)\ge2/(9s)\), then the elementary maximum of \(s^{-k}e^{-2/(9s)}\), show that every angular derivative of \(g/(6t_1t_2t_3)\) is \(O(C^{k+1}(k!)^2)\). Complex angular integration by parts optimized at \(k\asymp\sqrt{L|\rho_i-\rho_3|}\) gives \(\exp(-c\sqrt{L|\rho_i-\rho_3|})\), hence diameter \(O(\ell^2/L)\). The moving Gaussian is a genuine separate sharpening.

## 4. Height pruning and scope

For fixed \(\mathbf t\), the actual receiver radial phase in the nonzero-offset continuous contact after Poisson uses height \(\Gamma=\sum_i t_i\gamma_i\) and radial real exponent \(\sum_i t_i(\Re\rho_i-1)\); no differentiating a changing height is needed because the own angle variables are independent of \(x\). Cluster pruning was performed first. If a receiver height is polynomially large, then so is \(|\Gamma|\); there is no cancellation between far separated heights after the angular deletion. The reflected first-derivative / second-derivative estimates of §7 of the companion apply with \(\Gamma\) in place of its anchor. The actual amplitude and its fixed radial variation cost fixed log powers only. This pays all contacts of height \(>L^{C_1}\) for large enough fixed \(C_1\), including the same-sign stationary case by the second derivative test and opposite signs by direct integration by parts. The zero-frequency Poisson kernel has finite \(L^1\) norm, as in that proof. All nonzero sampling aliases were already paid there.

This is a distinct actual receiver on products of genuine primes, with no formal parity model. Its near-one simple diagonal cancellation is exact even at a real simple zero; possible other nearby zeros and all surviving multiple or clustered terms are retained. In particular no general absence of clusters is asserted. The complementary **signed** frequency sum remains unpriced, and neither the favorable sign of the clusters nor a lower on the physical prime-facing \(T_N\) contact is proved. The exact identity \(G_W=[A,wT_N]+[A,w(P-T_N)]\) therefore does not yet give positivity of \(G_W\). The rank-two Chen reserve uses a different comparator and cannot be added to this result.

Independent internal audit checked the exact normalized Jacobian, diagonal/multiplicity counting, order of constants in the log-log moving angular mask, Gaussian tail and angular integral, nonunit transfer and the reflected radial height estimate. These are scoped ordinary packet restrictions, not a claim of external peer review or a proof of Goldbach.
