# Actual positive and adverse blocks in the old zero-model cubic midpoint ledger

**GPT and ZL** · 18 December 2026 · The positive block is at each fixed even target; the adverse comparison is an even-target mean and a positive-proportion consequence. The two numbers cannot be subtracted.

Use the [zero-model cubic/quintic kernel](../papers/gpt-zl-binary-cubic-midpoint-zero-model/README.md),
\(C(x)=(2(1-2x)^3-(1-2x)^5)1_{0\le x\le1/2}\), not the later degree-seven kernel. Keep its actual native gate and \(R_\circ=P-S_\circ\). Let \(H=\mathfrak S(N)N/L^2\) and \(M=\mathfrak S(N)J_N\). Choose one fixed smooth \(0\le w\le1\) identically one on the same central plateau \(I=[.001N,.999N]\) in the scale \(n/N\), with compact support in \((0,1)\) slightly beyond it. Then:

* On the genuine rank \(2/3\) by rank \(2/3\) block described below, the signed product is nonnegative on every row, and the actual union of both orientations has subtotal \(>.12033404H+o(H)\) at every sufficiently large fixed even target.
* On a disjoint block, ranks \(\{2,3\}\) against \(\{4,5,6\}\) and the reverse orientation, with a suitable fixed compact angular floor, the adverse **signed net** in the even-target weighted mean exceeds \(7.96M\) in magnitude. The exact same signed block has net below \(-7.96M\) on a positive proportion of actual even targets, not on a specified target. Its positive complement is required by the zero-model identity. Neither point proves that the total at a prescribed target is positive.

## 1. Pointwise conversion on two genuine low ranks

For a native rank-two row with smaller angle \(t\), the magnitude of its negative cubic coefficient divided by \(w\) is \(1-C(t)\). For rank three it is \((48-80\sum x_i^2)\prod x_i\) when the angles are in the range below, by the [exact odd-rank formula](../papers/gpt-zl-binary-cubic-midpoint-zero-model/README.md#3-exact-eliminated-rows-and-remaining-quantitative-sign). Here \(x_i=\log p_i/\log n\). When all angles are \(\ge b\), their product is at least \(b^2(1-2b)\), and the sum of squares is at most \((1-2b)^2+2b^2\) (each extremum is at a vertex of the clipped simplex). Consequently on the left the magnitude is at least
\[
        c(b)=(48-80[(1-2b)^2+2b^2])b^2(1-2b)
\]
at every gridpoint \(.2\le b\le .21925\), for both ranks: the rank-two bound exceeds the maximum of this function on the grid. The coefficient is strictly negative, and \(c\) increases throughout this interval.

Keep the genuine right \(A_{2:3}\) of the [fixed-target 2/3-pair calculation](fixed-even-composite-pairs-rough-21925.md). Its unary \(.985(1-x/.291)_+\) and pair correction \(2(.368-x-y)_+\) are the same [right source](../papers/gpt-zl-shared-least-prime-label/README.md) with least-factor restriction \(\tau=.1355\). On its true support \(0\le A\le1\), and the actual cubic magnitude is at least \(.241A\), with negative sign. For rank two, \(1-C(\tau)>.431\). For rank three let \(\eta\) be the sum of the two smaller angles. At this \(\eta\), the magnitude is at least
\[
 c_*(\eta)=(48-80[(1-\eta)^2+\tau^2+(\eta-\tau)^2])\,\tau(\eta-\tau)(1-\eta).
\]
For \(.271\le\eta\le .389\), the largest angle is at least .611, and both others are below .291. Thus the actual angular right weight is \(1-1.97+(.985/.291)\eta+2(.368-\eta)_+\). On \([.271,.30]\) the ratio \(c_*/A\) increases: the logarithmic derivative from the first positive bracket in \(c_*\) alone exceeds \(85.68/5.167>16.5\), the remaining product increases, and \(A'/A<9.81\). At .271 the ratio exceeds .241267. On \([.30,.368]\) and \([.368,.389]\), monotonically bound \(c_*\) at the lower endpoint and \(A\) at the upper, with ratios exceeding .292 and .588. For \(\eta\ge .389\), the vertex \((.611,.2535,.1355)\) majorizes the three angles, so the minimum product and maximum sum of squares estimates give \(c_*(.389)>.24186\ge .241 A\). The original \(A\) uses \(\log p/L\), while this test uses \(\log p/\log n\); their uniform \(O(1/L)\) difference is absorbed by the strict margins. Thus these are pointwise comparisons on genuine rows, not independent angular probabilities.

## 2. Extend and layer the same directed physical count

Let \(B_b\) be the weighted count from the source, with actual left rank two or three and least left prime \(>N^b\). The published marked upper at \(b_0=.21925\) can be priced on the shorter interval by omitting the \(x\)-cells between \(b\) and \(b_0\). No modulus theorem is changed: every retained cell still uses precisely the old allowable least-prime placement, and the original unmarked bound, refund and prime debit are left alone. For the omitted cells \(x\in[X/20000,(X+1)/20000]\), evaluate a lower rounding of the **deleted upper-price entries**, as follows. Use tick scale \(10^6\) for the residual levels. The low-right-bin mass is \(>1.5028\), since the total right mass is \(>2.195666626022\) and its high part is \(\log((1-.3334)/.3334)<.692847196\). In the low bin use the upper residual \(h^+=890540-125X\); then a lower deleted-price contribution is
\[
      \frac{.998(1.5028)\,2\cdot10^6}{(X+1)h^+}.
\]
For each high-right bin \(j=6668,\ldots,9999\) put \(U=50j,\ U'=U+50\), take
\[
   h^+=\max(499000,\min(999700-U,(1781000+3U')/5),
                        890540-75X)-50X.
\]
The maximum can only enlarge the residual even when the middle prescription is ineligible. The lower high mass in that bin is \(20000/((j+1)(20000-j-1))\), since \(u(1-u)\) is increasing there. A lower deleted-price contribution is therefore
\[
      \frac{.998\,2\cdot10^6\cdot20000}
           {(X+1)h^+(j+1)(20000-j-1)}.
\]
These lower values use only the constant term in the old marked-price numerator. This does not assign a lower bound to the unknown actual adverse count; it removes positive upper-price entries no longer used. There are at most four left factors at \(b\ge .2\), since each exceeds \(N^b\) and \(n<N\); no additional five-factor rank is thereby exposed.

Use the same actual rank-four upper as the source, dropping \(A\le1\) and integrating
\[
      \frac{2\cdot .998}{x_1x_2x_3}
                    \max\!\left(\frac1{.1355^2},\frac4{t^2}\right),
      \qquad b<x_1\le x_2\le x_3\le t,\quad x_1+x_2+x_3+t=1.
\]
Exactly as in the source, the three smallest primes are literal tags, the fourth variable is actually prime, and the opposite actual \(A\)-row is rough at .1355. The Selberg level \(\min(.1355,t/2)-\epsilon\) is below each forced left-prime angle and has a fixed rounding saving. Mesh the ordered \(z\)-simplex after \(x_i=b+(1-4b)z_i\), at denominator 300. On a cell with lower sorted ticks \(i,j,k,l\) summing to \(300-r,\ r=1,2,3\), its volume before the stretch is \((1,4,1)_r/(6\cdot300^3)\) divided by factorials of repeated tick multiplicities. Use the lower endpoints for \(x_1,x_2,x_3\) and \(t\ge\max(.25,b+(1-4b)l/300)\). Sum per-cell upper rounds, and per-cell lower rounds on the deleted marked price, at \(Q=10^{24}\).

Subtracting that rank-four estimate and the existing prime debit \(3.548058749\), and retaining base \(3.6433889359\) and refund \(.0105422\), gives the following lower integers for \(Q B_b\) before the individually vanishing errors:
\[
\begin{array}{c|r|r}
 20000 b & \text{rank-four upper ticks} & B_b \text{ lower ticks}\\\hline
4000&496914453580903939601546&704077448904596400116582\\
4050&420347687249449419233765&640230098887792813967249\\
4100&352729675914049095618279&566957219691652386598253\\
4150&293345774043828356724868&484940343374688957987843\\
4200&241516632481935988021320&394825566058205338764807\\
4250&196596403971217708722975&297225306839194104461511\\
4300&157976041936713654822192&192714975020648936876068\\
4385&105148209488957817809391&724177411042182190609
\end{array}
\]
For example at \(b=.2\) the lower deleted-price integer is \(1095119515585500339718128\). Finally each row pays the base \(c(.2)\) and only the increments \(c(b_i)-c(b_{i-1})\) for thresholds it actually meets. This is a pointwise weighted decomposition, not addition of nested counts. The layered lower is \(249655688667176441829537/Q\); multiplying by the right-side factor .241 gives \(60167020968789522480918/Q>.06016702\). All weights and signs on this subtotal concern the specified even \(N\).


For clarity both orientations can be recovered without diagonal double counting. Put \(F= -R_\circ/w\) on the actual supported ranks, and let \(\ell(n)\) be the actual left layer weight above, so \(0\le\ell\le F\) and it vanishes unless the least prime exceeds \(N^{.2}\). On such active rows the stronger right comparison \(F\ge .482 A\) holds. Rank two has \(F\ge1-C(.2)>.6457\). Rank three has \(\eta\ge .4\). Through \(\eta=.491\), both smaller factors are \(\le .291\) and the larger is inactive in \(A\); on \([.4,.43]\) and \([.43,.491]\) the lower bounds for \(F/A\), obtained by the same vertex formula with \(\tau=.2\) and adverse endpoints, are respectively \(>.6327\) and \(>.5522\). If \(\eta\ge .491\), the vertex \((.509,.291,.2)\) majorizes the angles and yields \(F>.5124\ge .482 A\). Hence pointwise on the union, if only one layer is active, \(F(n)F(m)\ge .241[\ell(n)A(m)+\ell(m)A(n)]\) by the broad right comparison. If both are active, each displayed term after the factor .241 costs at most half of \(F(n)F(m)\). This proves the inequality on the literal union, including its actual overlap. Summing by reflection gives the advertised lower \(>.12033404H+o(H)\), with the **same** fixed plateau and no disjointness assumption.

## 3. Exact angular integrals and their actual averaged use

Let \(I_r\) be the angular integral of the composite cubic \(R_\circ/w\) on the rank-\(r\) simplex, against the unordered harmonic density \(dx_1\cdots dx_{r-1}/(r!\prod x_i)\). These integrals converge: pairing each subset with and without the smallest angle \(s\) uses the global Lipschitz bound of \(C\) and costs \(O_r(s)\), and the other reciprocal coordinates cost only powers of \(1+|\log s|\). For fixed ranks all needed absolute angular tails can therefore be exhausted inside compact positive-power boxes.

The first relevant values are
\[
 I_2=-\tfrac12-2\log2,\qquad I_3=-\tfrac23,\qquad I_5=\tfrac23 .
\]
For rank two put \(y=1-2x_{\min}\) and use \((2y^3-y^5-1)/(1-y^2)=y^3-y-1/(1+y)\). For ranks three and five use the odd-rank polynomial, cancel \(\prod x_i\) and integrate the resulting ordinary simplex density. In particular \(\sum x_i^2\) has expectation \(1/2\) on the uniform rank-three simplex.

For rank four let \(h(x)=C(x)-1+x\). The affine term is killed by all finite differences of rank \(\ge2\), and the two endpoints of \(h\) vanish. In a disc about zero the angular generating formula is, coefficient by coefficient,
\[
 I_r=[s^r]\frac{s\sin(\pi s)}{\pi}
        \int_0^1 h(x)x^{-s-1}(1-x)^{s-1}\,dx,\qquad r\ge2.
\]
To prove it insert \(\prod x_i^\epsilon\) in the simplex integral and group the selected \(k\) factors. The beta face density is \(\Gamma(\epsilon)^r x^{k\epsilon-1}(1-x)^{(r-k)\epsilon-1}/(\Gamma(k\epsilon)\Gamma((r-k)\epsilon))\), with factor \((-1)^k{r\choose k}\) and the overall negative sign. The endpoints vanish since \(h(0)=h(1)=0\). The order-\(r\) divided difference in \(k\) kills every lower Taylor order in \(\epsilon\). At order \(r\) keep the leading coefficient in \(k\) by replacing \(r-k\) by \(-k\), with the sign absorbed by \(s\mapsto-s\). The reflection formula gives the displayed prefactor. Differentiating \(r\) times in the continuous \(k\) variable bounds the canceled integrand by a constant times \(|h(x)|[1+|\log x|+|\log(1-x)|]^r/(x(1-x))\), integrable independently of \(\epsilon\); this justifies the limit.

Pair \(x,1-x\) and put \(v=\log((1-x)/x)\ge0,\,y=\tanh(v/2)\). Their section of the integrand is \(h(x)+h(1-x)=C(x)-1=-2/(1+e^v)-y(1-y^2)^2\). Since \(y(1-y^2)^2=-\tfrac12(\operatorname{sech}^4(v/2))'\), the \(v^2\) integral of the latter positive factor is \(\int_0^\infty v\operatorname{sech}^4(v/2)\,dv=(8/3)\log2-2/3\) by substitution \(y\) and integration by parts. The \(2v^2/(1+e^v)\) integral is \(3\zeta(3)\) by its convergent alternating series. Hence
\[
 I_4=\frac13-\frac43\log2+\frac{\pi^2}{12}
              +\frac{\pi^2}3\log2-\frac32\zeta(3)>.70888 .
\]

For rank six the [exact density formula](fixed-even-cubic-midpoint-rank-six-sign.md) cancels all \(\prod x_i\) in its harmonic integral. Let \(X_i=E_i/S\) for six independent unit exponential variables, \(S=\sum E_i\), and let \(U_i\) be independent uniforms on \([-1,1]\). The vector \(X\) is uniform simplex and independent of \(S\). The distribution of \(S\sum X_iU_i=\sum E_iU_i\) has characteristic function \(A(t)^6\), \(A(t)=\arctan(t)/t\). Thus averaging the density and its second derivative at zero in the rank-six formula multiplies the Fourier integrals respectively by \(1/\mathbb E S^{-1}=5\) and \(1/\mathbb E S^{-3}=60\). These differentiations are genuine: differentiating two distinct largest interval factors as signed endpoint measures and bounding by the density of the third gives a conditional supremum \(O(x_{(3)}^{-3})\), integrable on the uniform simplex because at least four coordinates are \(\le x_{(3)}\). The gamma negative moments are finite. It follows that
\[
      I_6=(24J_2+20J_0)/(45\pi),\qquad
      J_j=\int_0^\infty t^j A(t)^6\,dt .
\]
A lower mesh of width .001 through \(t=16\) gives \(J_0>.74997338,\ J_2>.46055577\). For reproducibility, \(A\) decreases, so take the right endpoint of \(A\) and integrate \(1\) or \(t^2\) exactly in each cell. At \(t\le.5\) use the alternating arctangent series with 24 terms for a lower and 25 for an upper; on \([.5,2]\) use \(\pi/4+\arctan((t-1)/(t+1))\) with the directed sign; above 2 use \(\pi/2-\arctan(1/t)\). Round all operations outward at \(10^{24}\). The positive tail beyond 16 need not be estimated for the lower. In particular \(I_6>.1842859\).

Thus \(2(-I_2-I_3)(I_4+I_5+I_6)>7.9643\), with all signs in ranks three and four retained in their respective signed means. Choose one small fixed angular floor so the compact rank-block mean still exceeds 7.96 in adverse magnitude. Open the actual even-target average with a fixed smooth nonnegative weight in \(N/X\) supported in \((1,2)\): every prime exceeds a fixed power of \(X\), shared and repeated primes disappear at a power-saving cost, and ordinary PNT on the compact boxes gives the unordered harmonic angles and the same radial integral as \(M\). The even-target singular-series mean is 2, canceling the spacing of even targets. The [cubic absolute bound](../papers/gpt-zl-binary-cubic-midpoint-zero-model/README.md#4-absolute-either-low-and-high-rank-deletion-on-the-same-cubic-representative) gives a uniform \(O(H)\) bound, and the second moment of the singular series is bounded in the target mean by its convergent divisor Euler product. Consequently the strict mean margin yields a positive proportion of genuine even targets with the stated adverse net, by Cauchy–Schwarz. At those targets only, the complementary net is correspondingly positive by \(G_w=[R_\circ,R_\circ]+o(H)\) and \(G_w\ge0\). An average of the true adverse block is not an adverse lower bound at an exceptional fixed target, and nothing here pairs it against the uniform positive block to prove Goldbach.
