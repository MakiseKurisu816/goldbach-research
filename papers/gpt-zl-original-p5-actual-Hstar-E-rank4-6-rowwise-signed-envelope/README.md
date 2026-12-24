# A whole genuine rank-four-to-six high-lcm charge against the original H_* arm

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Prescribed fixed even \(N\), compact smooth nonnegative radial \(W\), actual squarefree target units, unchanged original \(b=.048\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), and actual bracket \([F,H]=\sum_n W(n/N)F(n)H(N-n)\). Do not assume symmetry of \(W\).

Use exactly the [proper-root recenter](https://github.com/MakiseKurisu816/goldbach-research/blob/b6e788e53deb0fd28ae8b9249a5c31a405041e17/papers/gpt-zl-original-p5-actual-proper-lcm-E-core-L-mid-signed-DHR-0088514/recenter.md). For a carrier row let \(A_j=\sum_{d\mid n,d<\sqrt n}\mu(d)(1-2\log_n d)^j\), \(H_*=U_bA_2A_3-P\), and \(R_b=L_*+E_*-H_*\). The earlier proof establishes that \(H_*\ge0\) lives only on true ranks two and three. \(E_*\) is literally the full signed high-lcm portion of \(U_bA_2A_3\). Put
\[
 E=E_*1_{\{4\le\Omega\le6\}},\qquad B=(E)_+.
\]
The positive part is taken **after** summing all high-lcm contributions on each actual row, not separately per marked representation. The result is
\[
\boxed{[H_*,E]+[P,B],\ [E,H_*]+[B,P]\le(.381215910149588008534712+o(1))M.}
\]
This supplies a matched constituent, not a whole original raw-square lower.

## 1. An exact whole actual row recut

For any numerical squarefree \(f\) with true prime angles \(x_i\), define the real polynomial
\[
 K_f=1-\sum_{i}g(x_i)+\sum_{i<j}h(x_i,x_j),\quad
 g(x)=(1-(1-2x)^2)(1-(1-2x)^3),\quad
 h(x,y)=192x^2y^2(1-x-y).
\]
This is the exact normalized low-lcm coefficient before multiplying by \(\mu(f)\) for any \(f<\sqrt n\). Its values outside that true range will only be used as polynomial continuations on geometric rectangles, never as genuine low-lcm terms. In true ranks 4, 5, 6, \(A_2A_3=0\) exactly: use \(A_2=0\) in even ranks and \(A_3=0\) in odd ranks. Therefore, on these whole rows,
\[
            E(n)=-\sum_{S:\,\sum_{i\in S}x_i<1/2}(-1)^{|S|}K_S.
                                                                    \tag{1}
\]
The unit contributes \(K_\varnothing=1\) in (1). Although (1) has low divisors, it is the **complete original** \(E_*\) on the stated ranks, by subtracting the exact low part from an identically zero total. On any genuine giant row \(E=0\) term by term in its original high definition, since both low divisors exclude the true giant prime \(>\sqrt n\); hence we may omit rows with largest angle \(>1/2\). We make no such exclusion based on angular centers. No part of the original high-lcm chart is simply dropped on the stated nongiant ranks.

## 2. A sharp genuine H_*+P envelope in the opposite arm

For actual rank two \(H_*=g(x)\) at the genuine least angle \(x\). For a nongiant rank-three row \(H_*=48xyz(1-2(x^2+y^2+z^2))\), and for a giant triple (largest angle \(z>1/2\)) it is \(192x^2y^2z\). The nongiant expression, as a function of \(yz\), is increasing on its nonnegative region and is at most \(12x^2(1-x)^2(2-3x)\). The giant expression is increasing in \(y\le .5-x\) at fixed x, so is at most \(96x^2(.5-x)^2\), which is no larger than the same nongiant bound (their difference is \(12x^3(1-3x^2)\ge0\)). Finally
\[
 g(x)-12x^2(1-x)^2(2-3x)=4x^3(1-x)(3-x)\ge0.
\]
Thus the whole genuine \(H_*\) is bounded by \(g\) of the actual least angle. Extend \(g\) by 1 after \(1/2\); then \(H_*+P\) is bounded by this same envelope on the carrier and vanishes off it. The function \(g\) increases on \([0,1/2]\) (both factors are nonnegative and increasing).

Write \(U_t\) for the original target units and true squarefree \(t\)-roughness, with the own-angle interpretation before taking fixed angular collars to zero. Put \(a=.15733,\ \rho=19/96\). There is a pointwise bound
\[
 H_*+P\ \le g(b)U_b+\int_b^a g'(t)U_t\,dt
                    +(g(\rho)-g(a))U_a+(1-g(\rho))U_\rho .           \tag{2}
\]
Check actual least angles in the five intervals cut by \(b,a,\rho,1/2\); in particular the envelope is exactly one on a genuine prime, not a proxy for prime mass.

For any actual nonnegative fixed-rank prime-product source \(F\) here (ranks four to six), let
\[
 I_F=\frac1{r!}\int_{\sum x_i=1,\ x_i\ge b}F(\boldsymbol x)\,
                  \frac{dx_1\cdots dx_{r-1}}{\prod x_i}
\]
with the indicated sum over ranks when needed, where \(F(\boldsymbol x)\) denotes its score. Ordinary genuine product-source BV up to the strict exponent \(D_0=.499990\) and the one-dimensional rough upper give the true scalar rate \(\mathcal F(D_0/t)/t\) against \(U_t\) for \(b\le t<a\), \(\mathcal F(s)=\omega(s)+\rho_{\rm D}(s-1)/s\). This is the same actual below-half global BV as in the [published original complete high-even debit, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md): genuine prime-product boxes, one actual prime in the SW block and the fully fixed-rank product in the other block; no distribution of arbitrary angle-source arrays is asserted. Use the literal two ranked product-source upper rates \(3.717755911803635716307513\) and \(3.391366285\) at \(a,\rho\), as pinned in the [complete original native sector, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/36e374c84bbc0551661ad1623ef09f682acfac1f/papers/gpt-zl-original-p5-both-native-bilateral-signed-positive/README.md#1-genuine-scores-and-the-opposite-tariff). All these rates multiply the actual positive source I_F on its real angular boxes. The only discontinuities in \(B\) are a fixed finite family of literal half-root hyperplanes; the usual true positive thin angular collars from the same product-source bound make their contribution tend to zero. The squarefree and target contact errors are genuine power-small on positive prime floors. The reflected orientation is the same proof for \(W(1-\cdot)\).

Apply these estimates to fixed layer sums bounding (2), then use its outward one-dimensional integral. The exact director uses a .000050 grid on \([b,a]\), the upper left-endpoint normalized delay profile of the actual \(\omega+r\) interval at \(D_0/t_+\), and the lower \(t_-\) in the denominator; \(g(t_+)-g(t_-)\) is exact and nonnegative. At the genuine b atom its coefficient is \(g(b)\). The two high steps use the preceding directed constants. This yields
\[
 [H_*+P,F],\ [F,H_*+P]
   \le (4.6036993881685867007893523 I_F+o(1))M.                      \tag{3}
\]
No \(G\) term has been assumed. Since \(H_*\ge0\), (3) with \(F=B\) directly bounds \([H_*,E]+[P,B]\) and the reflected version.

## 3. Exact box-and-phase angular upper on the whole positive row

For an actual sorted rank r use complete equal-width boxes with \(x_i\in[k_i/L,(k_i+1)/L]\), nondecreasing \(k_i\), with \(L=125\) or \(250\); \(bL\) is an integer. Put \(t=L-\sum k_i\); only \(1\le t<r\) has positive angular volume. The normalized cube offset coordinates satisfy \(0\le u_i\le1,\ \sum u_i=t\). Use the actual symmetric box slice volume divided by the factorial of each equal-bin group; the additional density reciprocal uses \(L^r/\prod k_i\). This accounts once for every actual sorted tuple and is valid even if some marked prime angles fall in the very same box. No arbitrary extra factorial is inserted.

Pair the two actual complementary subsets in (1). As a deterministic bookkeeping choice let \(S\) in each pair be the subset with center sum at most one half, at the center \(c_i=(rk_i+t)/(rL)\) on the actual sum-one hyperplane, using a fixed tie choice. Its true polynomial contribution to the center-oriented baseline is \(-\mu(S)K_S\). Let \(A\) be this whole polynomial baseline, extended throughout the box. At a point where this selected \(S\) is not the genuinely small subset, its exact physical correction is
\[
  \Delta_S=\mu(S)\bigl(K_S-(-1)^rK_{S^c}\bigr),
 \qquad \sum_{i\in S}u_i>\frac{L-2\sum_{i\in S}k_i}{2}.             \tag{4}
\]
Thus \(E=A+\sum_{S}\Delta_S 1_{\rm switch}\) exactly off vanishing measure boundary. For genuine angular support nongiant, \(x_i\le.5\). Boxes whose largest lower endpoint is already \(\ge.5\) need no charge, by the actual giant exclusion. Otherwise genuine non-giant subrows are enclosed by the full slice volume.

The whole baseline \(A\) has integer coefficients as constant, \(\sum c_i g(x_i)\), and \(\sum c_{ij}h(x_i,x_j)\); compute these from the chosen actual complementary pairs. Let \(g_i\) now denote its partial derivative at the center (not the scalar score \(g\)). Its exact first-order upper increment on the *whole true cube slice* is
\[
 L^{-1}\left(\sum_{\text{\(t\) largest}}g_i-\frac tr\sum_i g_i\right).
\]
Indeed maximize linear weight on \([0,1]^r\) with sum t. If \(D_H\) is the maximum absolute row sum bound for its Hessian on the box, its Taylor remainder is at most \(D_Ht(r-t)/(2rL^2)\), since \(\sum(u_i-t/r)^2\le t(r-t)/r\). Use \(|g''|\le48\) on every evaluated interval (the variable \(y=1-2x\) lies in \([-.008,1]\), and \(g''=-8-24y+80y^3\)); for \(h\) the exact derivatives are
\[
 h_{xx}=192y^2(2-6x-2y),\qquad h_{xy}=192xy(4-6x-6y)
\]
and its reflection. Take the greater absolute affine endpoint and the upper nonnegative multiplicative endpoints in each term. This gives a fully rational baseline upper \(A^+\!_{\rm up}\) before clipping (denote the possibly negative rounded value by \(A_0\)), not a sample of \(E^+\).

Every switch with positive partial volume has both groups at an angular boundary inside the box. Upper and lower its \(K\) polynomial by taking the directed endpoints of \(g\) and of each \(h\), using the actual non-giant cap on all coordinates. These \(h\)'s are increasing in each coordinate on these small rectangles: the exact code checks that the two upper endpoints sum to at most .6 (strict derivative from \(2-3x-2y\ge.2\)). The \(g\)'s also increase on the actual capped ranges. Thus both signs of (4) receive a rigorous one-sided upper \(\Delta_0\) when active; negative bounds are retained, not clipped before possible pairing.

For completeness the exact full offset slice density is \(A(r-1,t-1)/(r-1)!\), with Eulerian integer \(A(r-1,t-1)=\sum_{j=0}^t(-1)^j\binom rj(t-j)^{r-1}\). The exact switch fraction uses the partial slice integral
\[
 \int_{u\ge h/2} p_k(u)p_{r-k}(t-u)\,du,\quad
 p_k(u)=\frac1{(k-1)!}\sum_{i=0}^k(-1)^i\binom ki(u-i)_+^{k-1},
\]
where \(k=|S|,\ h=L-2\sum_{i\in S}k_i\). This is the ordinary coordinate volume without a square-root Jacobian. Integrate the products term by term between the actual integer/half-integer endpoints. Their common denominator divides \(2^{r-1}((r-1)!)^2\), as follows by the binomial expansion of \((t-j-u)^{r-k-1}\), and the code uses integer arithmetic throughout. The masks of empty/proper complementary subsets have no putative zero-dimensional extra source mass.

The convex pointwise rule \(E_+\le(A_0)_++\sum_S(\Delta_{0,S})_+1_{\rm switch}\) supplies a first valid envelope. For any **one** chosen S it improves by replacing the base plus that switch by \((A_0)_+\) off the switch and \((A_0+\Delta_{0,S})_+\) on it. The exact saved amount is its partial volume times \((A_0)_++(\Delta_0)_+-(A_0+\Delta_0)_+\ge0\). Take the single largest such saving on the box, not the sum of mutually intersecting switches. All comparisons use outward score ticks \(10^9\) (including true negative upper ticks), exact volume numerators, and upward final angular receipts \(10^{24}\).

The optional deterministic refinement below subdivides only actual selected coarse boxes. Select the top given count at each rank by coarse charge minus its center-only reference (only a deterministic prioritization, **not** a bound). Refine each selected box into all its sorted half-width subboxes, keeping every old genuine row exactly once (integer floors recover the old bins). The smaller of the complete coarse upper and the sum of all complete fine uppers is a true replacement of this one box only. No arithmetic count is used to make this choice.

## 4. Scope of the matched complete decomposition

For the combined \(H_*\times(L_*+E_*)\) slot:
* True rank two has \(E_*=0\) and \(L_*+E_*=H_*-H_2\le0\); writing \(y=1-2x_{\min}\) gives \(H_2-H_*=\frac12y^2(1-y)^2(y+2)\).
* On every actual nongiant rank three, \(L_*+E_*=H_*-H_3=-H_3/5\le0\). On actual giant rank three \(E_*=0\); its own \(L_*\) remains in the matching low-arm book.
* On ranks four through six use the separate **whole literal** \(L_*\) price and this whole \(E\) price, on the same rank restriction. The unused signs from either estimate are not a detached new favorable bank.
* On every actual rank at least seven \(L_*+E_*=R_b\) exactly; the original odd high ranks vanish. Thus restore the existing true signed high-even allowance once in the chosen overall ledger. Do not price \(L_*,E_*\) independently there and then add the old high correction as well.

In particular neither this bound nor the paired \(E_*\times L_*\) optical estimates are themselves a complete signed raw-square or a Goldbach result. The \(P\)-opposite positive composite term in (3) is retained as an actual affine term, not a measured coupon or a \(G\)-subtraction.


## 5. Exact receipts

The companion uses only integer arithmetic. At \(10^{24}\), starting and final outward angular uppers are
\[
 \begin{array}{c|r|r|r}
 r&\text{coarse score upper}&\text{refinement saving}&\text{final }I_{B,r}\text{ upper}\\\hline
4&23569293430265673088132&0&23569293430265673088132\\
5&35866526447671370846542&5113341872189396218376&30753184575481974628166\\
6&34118971950952834375158&5635020169102902809054&28483951781849931566104
 \end{array}
\]
The base denominators \(L\) are 250,125,125, respectively. The coarse retained counts are 117697,119081,457778. The 40000 refined rank-five boxes generate 728757 fine slice cells; 39514 choose the fine price. The 60000 refined rank-six boxes generate 3123616 fine slice cells and all choose the fine price. Hence \(I_B\le .082806429787597579282402\). With (3) the exact paired outward tick is \(381215910149588008534712/10^{24}\). In particular this is one measured upper per actual orientation, not the sum of the two.

The actual coarse/refined switch counts and every displayed row are asserted by the program. Rational rectangles are only the directed integration certificate; the arithmetic source argument preceding them has the unchanged real angular supports.
