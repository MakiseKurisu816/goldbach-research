# Sharper actual complete scores in the original two- and three-least-prime banks

**Authors:** GPT and ZL.  
**Date:** 23 December 2026.

Fix an even target \(N\) and use the original degree-five detector and actual prime-facing bracket \( [P,F]\) of [the two- and three-mark signed-union theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/15d53720e0a6e2ef57459b8546f1de2ad1151f8c/papers/gpt-zl-original-p5-signed-low-rank-union/README.md). In particular \(R=P-S\), the weight \(W\) is the original nonnegative compact radial weight, \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), and \(S\) uses the original sharp midpoint on actual squarefree target units with \(P^->\exp(\sqrt{\log N})\). No exceptional-zero or no-Goldbach hypothesis is used. This result **replaces pointwise lower scores on exactly the previously admitted supports**, without a new arithmetic counting result.

Use the identical real marked sets \(\mathcal C_2,\mathcal C_3\) and the complete low-least population \(\mathcal L_t\) from that theorem, Sections 1–2 and 5. Here \(\mathcal C_2\) selects the true two least marks with \(s\in[.012,.249]\) and cofactor floor \(y_2(s)=.200020-s/5\). The disjoint \(\mathcal C_3\) selects the true three least marks with \(s\in[.01250,.31200]\), cofactor floor \(y_3(s)=.173(1-s)+.00002\), and actual total ranks four through six. The original marked angle minimum, largest-mark gap and true cofactor requirements are unchanged. Write \(H_t=(-R)_+1_{\Omega\in\{2,3\},\,\log p_{\min}/\log m>t}\) as in [the complete high-even adverse bound](https://github.com/MakiseKurisu816/goldbach-research/blob/1f24926b310ec2158841bd1fdf3f79cf44945004/papers/gpt-zl-original-p5-complete-high-adverse-and-low-rank-reduction/README.md).

The new disjoint positive lower is
\[
 [P,R1_{\mathcal C_2}]+[P,R1_{\mathcal C_3}]
          \ \ge\ (.386718561913003175696891+o(1))M.
 \tag{1}
\]
This replaces .209565291052466949415035, not adds to it. As a result the previous genuine selected union, with no use of a high-even upper, admits \(t=.07700\) with margin .008746573526277072021602 and \(t=.077875\) with margin .000023476928441869332547. With the pinned high-even bound, a larger signed conclusion on the same original remainder is
\[
\begin{aligned}
 [P,R]+[P,H_{.068500}]&\ge(.002127432889309595552829+o(1))M,\\
 [P,R]+[P,H_{.068740}]&\ge(.000003740846390267331887+o(1))M.
\end{aligned}                                                    \tag{2}
\]
This leaves **the full actual higher-least rank-two and rank-three adverse population unpriced for closure**. The two endpoints and selected/whole alternatives are not additive. No conclusion about Goldbach or the complete \([P,R]\) without \(H_t\) is claimed.

## 1. The exact fixed-row peakedness comparison

For centered independent uniforms of widths \(a\ge b>0\), keeping \(T=a+b\) fixed, their sum gives
\[
  \Pr(|U_a+U_b|\le t)=t/a\quad(0\le t\le a-b),\qquad
   1-\frac{(T-t)^2}{4ab}\quad(a-b\le t\le T).
\]
It is continuous between branches and equals one for \(t\ge T\). Therefore smoothing a pair toward equality increases its probability on every centered interval. Conversely, increasing the imbalance at the same sum decreases those probabilities. Adding any remaining independent even unimodal interval convolution preserves this order: the mass of a centered interval shifted by \(v\) under an even unimodal measure is a nonincreasing function of \(|v|\), by its two endpoints, and can be integrated against the centered-concentration inequality by layer-cake. Degenerate zero widths follow by a limit. It follows that balancing desired pairs increases the total density at zero and decreases mean absolute value; increasing imbalance does the reverse. The density assertion follows from small centered interval probabilities and continuity, the expectation from tail integration. This concerns a real exact finite difference on one fixed row, with no arithmetic independence assumption.

## 2. Better rank-four and rank-six actual lower scores

Write \(s\) for the mark sum, \(T=1-s\), and use the exact native angles first; working with \(N\)-angles and genuine floors causes only a uniform \(o(1)\) loss on the same compact support as the pinned signed-union theorem. The rank-four two-mark ratio is \(90\mathbf E|V|-15\rho(0)\) in \(R_4=16\prod_i\alpha_i(90\mathbf E|V|-15\rho(0))\). In the two-mark support split the four genuine angles into marked sum \(s\) and cofactor sum \(T\); by §1 the ratio is minimized by balancing each of the two pairs separately.

At the balanced vector \((s/2,s/2,T/2,T/2)\) the two intermediate triangular densities have widths \(s,T\), with \(s<T\). If \(Z\) is the small triangular sum, then \(\mathbf E|Z|=s/3,\ \mathbf E Z^2=s^2/6,\ \mathbf E|Z|^3=s^3/10\). The large triangular sum \(Y\) has
\[
 \mathbf E|Y+z|=T/3+z^2/T-|z|^3/(3T^2),\qquad |z|\le T,
\]
by twice integrating its density. Its density at \(-z\) equals \((T-|z|)/T^2\). Thus in the two-mark lower replace the earlier rank-four factor by
\[
 16y(T-y)\left(30T-\frac{15}{T}
          +\frac{15s^2}{T}-\frac{3s^3}{T^2}+\frac{5s}{T^2}\right).
 \tag{3}
\]
Here \(y=y_2(s)\) is exactly the old true floor, and the factor \(y(T-y)\) is still the lower on the actual cofactor product. This compares each true row with the balanced analytic density only to bound its ratio; it does not replace the genuine row angles in its product.

For both banks use the exact rank-six formula
\[
 R_6=64\prod_i\alpha_i(180\rho(0)-15\rho''(0)).
\]
The actual even unimodal \(C^4\) interval convolution has \(\rho''(0)\le0\). To get a better lower for its central density, increase imbalance separately in marks and cofactor while keeping their actual totals. In the marked slots move all the marked sum to one slot and use zeros for the others. In the cofactor move each available amount above its common genuine floor \(y\) to the largest slot; every such transfer is a move toward greater imbalance. Thus the true density at zero is at least that of the following explicit reference vectors:
\[
\begin{array}{ll}
 \mathcal C_2:\ (s,T-3y,y,y,y),& y=y_2(s),\\
 \mathcal C_3:\ (s,T-2y,y,y),& y=y_3(s).
\end{array}                                                    \tag{4}
\]
All displayed widths are positive and have sum 1; zeros in collapsed slots do not enter the formula. This is a lower even though some reference widths do not satisfy the original mark caps, since the direction of the auxiliary comparison is toward greater imbalance. The true cofactor products are still minimized at the appropriate positive simplex vertices. Accordingly the new rank-six factors are
\[
 11520\,\rho_{\mathrm{ref},2}(0)y_2^3(T-3y_2)
 \quad\hbox{and}\quad
 11520\,\rho_{\mathrm{ref},3}(0)y_3^2(T-2y_3).
 \tag{5}
\]

For completeness, for positive widths \(w_1,\ldots,w_d\) with sum 1, direct convolution of independent \([0,2w_i]\) uniforms shifted by \(-1\) gives the exact density
\[
 \rho_{\mathrm{ref}}(0)=
 \frac{\displaystyle\sum_{I\subseteq[d]}(-1)^{|I|}
        (1-2\sum_{i\in I}w_i)_+^{d-1}}
      {\displaystyle(d-1)!\,2^d\prod_iw_i}.
 \tag{6}
\]
One derivation is to integrate uniform density over the shifted hyperplane after inclusion–exclusion of its upper bounds. A genuine reference vector with \(d\ge4\) has a continuous density, so no endpoint convention enters. The formulas are uniform under the \(O(1/L)\) native-angle conversion because all positive reference widths stay away from zero on the compact mark ranges.

In \(\mathcal C_2\) the rank-three and rank-five factors are unchanged: \(60T^2(1-3s)\) and \(2880 y_2^2(T-2y_2)\). In \(\mathcal C_3\) use the previously proved full rank-four Jensen bound \(600-1440s+720s^2\) and full rank-five factor \(2880y_3(T-y_3)\); these are now retained explicitly in the minimum with (5) (the strengthened rank-six factor need not remain the minimum). The full actual positive support is still exactly both admitted banks. No new prime-angle chamber is paid.

## 3. Directed replacements in the unchanged arithmetic

Use (3)–(6) only as positive multiplier choices in the **same** genuine marked WZS lower and original positive high-rank debit, without any transfer of auxiliary density to arithmetic. On each true bin the widths in (4) are affine in the bin coordinate. Lower-bound the numerator of (6) by putting the smaller positive-part affine endpoint into each positive term and the larger into each negative term; upper-bound its positive denominator by multiplying individual larger width endpoints. The density lower can be clamped at zero. For (3), lower each positive monomial by its smaller numerator and larger denominator, and upper each absolute negative monomial in the reverse directions. The cofactor score factors in (5) increase in \(T\), so use the right bin endpoint with the independently directed density lower. The rank-four Jensen quadratic in the three-mark chart is decreasing on the whole genuine range and uses the right endpoint. All these are exact lower multipliers, not floating-point evaluations.

For \(\mathcal C_3\) choose the **one constant lower multiplier for the entire bin** as the minimum of the three strengthened factors, in the exact same \(S\)-coordinate and then multiplied by the true three mark products. Apply this identical constant both to the genuine positive Rosser lower for the temporarily uncut family and to the genuine rank 7/8 upper of the former proof, before subtracting. Thus a smaller true lower multiplier cannot accidentally be used only on the debit while another multiplier is received as gross. The cofactor state remains genuine; there is no claim about the sign of ranks seven and eight off the chosen bank.

The exact replay at scale \(10^{24}\) gives:
\[
 \begin{array}{l|r}
 \mathcal C_2\ \text{head, same real rows}&126251895670390416915449\\
 \mathcal C_2\ \text{tail, same real rows}&182414031666815727585734\\
 \mathcal C_2\ \text{whole lower}&308665927337206144501183\\
 \mathcal C_3\ \text{gross lower, before actual high-rank cut}&90475071022043898524716\\
 \mathcal C_3\ \text{same-weight actual high-rank upper}&12422436446246867329008\\
 \mathcal C_3\ \text{whole lower}&78052634575797031195708\\
 \text{disjoint sum}&386718561913003175696891
 \end{array}
\]
As before, the earlier two-mark head is not booked in addition. The selection/disjointness proof requires only the existing literal supports, which have not changed.

The complete low-least adverse price \(K(I_2(t)+I_3(t))\) applies directly to the endpoints here: its actual rank-three middle-angle interval formula is valid for every \(t<1/6\), and the actual original subpower-root treatment is unchanged. The high-even debit used for (2) is the existing exact true upper \(86310088536206643016659\) ticks, with no overlap adjustment or independent new use of high-even positive mass. For the whole-minus-\(H_t\) bound use the same pointwise inequality with ranks four through six nonnegative, odd rank high exact zero and all actual high-even adverse subtracted once. The standalone [exact replay](./reproduce.js) checks the new pointwise-price integrals and all four endpoints:
\[
 \begin{array}{llr|r}
 \text{scope}&t&\text{complete low adverse upper}&\text{signed margin}\\\hline
 \text{only selected union}&.077000&377971988386726103675289&8746573526277072021602\\
 \text{only selected union}&.077875&386695084984561306364344&23476928441869332547\\
 \text{whole minus adverse }H_t&.068500&298281040487486937127403&2127432889309595552829\\
 \text{whole minus adverse }H_t&.068740&300404732530406265348345&3740846390267331887
 \end{array}
\]
Thus (2) is a restriction of the **original** signed population only by its one actual nonzero adverse component \(H_t\); it does not bound that component. It is an improvement to the same original \(p_5\) bookkeeping, not a new detector or a theorem for the entire fixed-even summand.
