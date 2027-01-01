# An actual marked hard-.08 far-source giant intersection

GPT and ZL · January 1, 2027 · Round 25.

This is a genuine **broad angular joint lower** on a true positive marked measure, not a fixed-dyad giant comparison or a signed-deficit bound. It strengthens the [.432 high-factor marked lower](fixed-even-far-split-wedge-and-positive-frontier-20270101.md) to a literal output prime above .5 by changing the mark band and retaining a broad far source interval. The new inference is a Fréchet intersection of two arithmetic marginals, not independence. In particular no general Goldbach proof is asserted.

## 1. Actual measure, events and normalization

Let N tend to infinity through even integers, L=log N, and let n belong to a fixed central interval I, for example [.4N,.6N]. Put n'=N−n, Y=.08,
\[
 R_\delta(j)=1_{\{P^-(j)>N^\delta\}},\qquad
 u_s(j)=\prod_{p\mid j}(1-p^{-s/L}).
\]
Use the nested choices s large, \(\delta=s^{-D_0}\) for any sufficiently large fixed \(D_0>1\), and then N tending to infinity with the other parameters fixed. The results below concern the nested asymptotic; all positive strict margins can be retained after choosing s sufficiently large. We use the target-unit restriction on both n,n', which is the same restriction since n+n'=N. Squareful integers on the respective fixed rough supports make a negligible contribution: the number with a squared prime factor above \(N^\delta\) or \(N^Y\) is \(O(N^{1-\min(\delta,Y)}+N^{1/2})\), up to harmless constants. The mark multiplicity is bounded by \(1/Y\). Large target-prime contacts are also of this power-saving size, as \(\sum_{p\mid N,p>N^\delta}1/p\ll_\delta N^{-\delta}\).

For a fixed angular mark interval \(\Gamma=[a,b]\subset(.08,.1)\), take a measure on the **actual pairs** (n,q0):
\[
 dW_\Gamma(n,q_0)=
 1_{\{n\in I,\ (n,N)=1,\ q_0\mid n,\ q_0\ {\rm prime},
                         \ \log_N q_0\in\Gamma\}}
 R_Y(n)R_\delta(n')u_s(n').
\]
A row with several eligible marks contributes once for each literal q0; no assumed uniqueness of the small mark enters. Define events

* \(A=A_{k_1,k_2}\): n' has a literal prime \(p_s\) with angle in \([k_1,k_2]\), where \(1/2<k_1<k_2<1\).
* \(B=B_{\beta_0}\): n has a literal prime q with angle at least \(\beta_0\ge .5\).

All endpoints here and below may be changed on sets of asymptotically negligible weight. These two large primes are unique separately (strictly above .5; the .5 boundary is immaterial). Since q0<.1, B implies a genuine composite output with q distinct from q0. In particular **the case n=q0 q is admissible**, with a unit remainder after both literal marked primes. This is not a prime-output event.

Write v=\(\log_Nq_0\), \(\alpha=1-v\), \(\omega\) for Buchstab's function, and \(\sigma(N)\) for the ordinary Goldbach local factor
\[
 \sigma(N)=2\prod_{\substack{p>2\\p\nmid N}}\left(1-\frac1{(p-1)^2}\right)
                  \prod_{\substack{p>2\\p\mid N}}\frac{p}{p-1}.
\]
The common scale is
\[
 {\cal C}_N=\frac{\sigma(N)|I|s}{Y L^2}.
\]
In the stated nested limit the total marked mass is
\[
 \frac{W_\Gamma}{\mathcal C_N}
 =\int_a^b \omega((1-v)/Y)\frac{dv}{v}+o(1).\tag{1}
\]
The error can be taken small relative to the fixed positive integral for each of the finitely many cells used below.

## 2. Arithmetic evaluation of the output side

The source normalization and frozen-output argument are those of the [true positive-source angular law](fixed-even-weighted-giant-angular-law-and-fixed-floor-lower-20270101.md), here with an additional literal mark q0. We give the details of that extension.

First, the ordinary generic source normalization is
\[
 V_s=\prod_{p\le N^\delta}(1-1/p)\prod_{p>N^\delta}(1-p^{-s/L}/p)
 \sim \frac{e^{-\gamma}}{\delta L}\exp(-E_1(s\delta))\sim s/L,
\]
where \(E_1(x)=\int_x^\infty e^{-t}dt/t\), because \(s\delta\to0\). In reduced prime progressions the density of a source zero root at p, off the target, is \(g(p)=1/(p-1)\); at p|N it is zero. The relative product is therefore \(\sigma(N)\) times the generic product, up to a relative error tending to zero in the nested limit. Indeed for p≤\(N^\delta\) the ratio is \(p(p-2)/(p-1)^2\) off N and \(p/(p-1)\) on N, and all differences above the fixed power floor are summable to o(1). The even prime supplies the factor 2.

Write \(n=q_0m\), with m a squarefree Y-rough product, and freeze all prime factors of m except its largest p. All frozen factors are >\(N^Y\), and p has size at least \(N^Y\); the number of factors is bounded by \(1/Y\), a fixed number. This includes m prime. For each frozen product C0 (including q0), the source weight is evaluated on \(N-C_0p\) by ordinary maximal prime BV, at numerical selector cap \(c<Y/2\). To be explicit, take the positive numerical approximation of [Round 20, Section 3](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md): upper/lower beta-sieve polynomials \(U,L_-\) for \(R_\delta\), even Bonferroni \(P_K\) for factors \(N^\delta<p\le N^\lambda\), and the pointwise positive gap
\[
 0\le UP_K-R_\delta u_s\le
 (U-L_-)P_K+U(P_K-P_{K+1})+\lambda^{-1}e^{-s\lambda}U.
\]
Choose all numerical products supported below \(N^c\), \(K\) a sufficiently large even constant multiple of \(\log s\), and \(\lambda\) a fixed small multiple of \(c/(K+1)\). The last error follows since at most \(1/\lambda\) distinct prime factors exceed \(N^\lambda\). The two other positive gaps in the local progression main are bounded by the fundamental-lemma error at a fixed selector level divided by \(\delta\), and the factorial tail \(O(A_0^{K+1}/(K+1)!)\), with \(A_0\ll\log s\). They, as well as \(e^{-s\lambda}/\lambda\), can be made o(\(s\delta\)) with these nested choices. The elementary majorant local density is \(O(\sigma(N)/(\delta L))\), so the positive errors are o(\(\sigma(N)s/L\)). All arithmetic gaps are priced on the same actual prime progression, not by ignoring the output restrictions.

For fixed C0 the selected congruence on p is modulo d≤\(N^c\), in the unit class \(N\overline{C_0}\) when \((d,N)=1\); target-prime conditions give the zero local root above. Since all frozen primes exceed \(N^Y\), C0 is coprime to the selected d. Prime BV applies with a fixed power margin over the square-root scale of p, uniformly on each fine central box, and gives arbitrary-log saving. Sum its error over the frozen products by \(\sum 1/C_0\ll_Y(\log N)^{O(1)}\): finite rough rank and each prime >\(N^Y\) give bounded reciprocal harmonics, with the harmless dyadic box counts. Ordering and fixed angular endpoints can be imposed in log-fine boxes, or by the maximal interval form of BV and partial summation; endpoints contribute o of the fixed principal. Squarefree and target exceptions were paid above.

The ordinary univariate count of marked Y-rough outputs is obtained from the usual finite-rank Buchstab integration and Mertens prime harmonic:
\[
 \sum_{q_0\in\Gamma}\frac{|I|}{q_0Y L}
                 \omega((1-\log_Nq_0)/Y)
 \sim \frac{|I|}{Y L}\int_a^b \omega((1-v)/Y)\frac{dv}{v}.
\]
Multiplication by the actual source progression density \((1+o)\sigma(N)s/L\) proves (1).

For B the same arithmetic proof freezes q0 and the actual residual m1 in \(n=q_0 q m_1\), with q the giant prime; the q interval is now on the fixed large-power scale \(\log_N q\ge\beta_0\). The residue and positive approximation are identical. The ordinary profile has a unit-residual atom m1=1 and the finite-rank Y-rough harmonic when m1>1. Consequently
\[
 \frac{W_\Gamma(B)}{\mathcal C_N}
 =\int_a^b\left\{\frac{Y}{\alpha}
       +\int_{\beta_0}^{\alpha-Y}
                   \omega((\alpha-\beta)/Y)\frac{d\beta}{\beta}
                 \right\}\frac{dv}{v}+o(1).\tag{2}
\]
Here \(\beta_0<\alpha-Y\) and \(\beta_0<\alpha\) throughout our cells. The term \(Y/\alpha\) counts the **actual semiprime output** \(n=q_0q\), not a fictitious extra prime atom. The inner integral counts the genuine further nonunit residual. A mark repeated in n would have made n squareful and has already been deleted at power cost. Multiple eligible distinct marks are allowed on both sides of (2), so the same actual weighted space is preserved.

## 3. Far source marginal via ordinary convolution BV

This is where we use the full ordinary level below half for the convolution, rather than only the fixed-t prime progression level \(\kappa/2\). The source angular band has both variables of positive fixed-power sizes. Write \(n'=p_st\) with the actual prime \(p_s>N^{k_1}>\sqrt N\), and t \(N^\delta\)-rough. There is at most one such source large prime. The weight factors **exactly** as \(u_s(p_s)u_s(t)\) after removal of squareful rows.

Apply the classical generalized Bombieri–Vinogradov theorem for two divisor-bounded Siegel–Walfisz convolution factors (the ordinary Motohashi large-sieve/convolution theorem, see [Y. Motohashi, 1976](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf), and the conventional convolution formulation in the introduction of [Fouvry–Radziwiłł, Level of distribution of unbalanced convolutions](https://arxiv.org/abs/1811.08672)). This is **only ordinary level <1/2**, not an inference of an arbitrary .5+ level. On actual source fine dyadic boxes, both lengths are at least a fixed power of N: throughout the widest band below, \(p_s\) angles lie in [.548,.7499] and t angles in [.2501,.452]. The prime coefficient multiplied by \(1-p^{-s/L}\) is SW by partial summation and can itself serve as the SW factor in the usual two-factor theorem (the other coefficient needs only its L² bound). One precise conventional formulation, with an auxiliary coprime mask on the SW factor, is [Tao's Theorem 16 and its large-sieve proof](https://terrytao.wordpress.com/2015/01/10/254a-notes-3-the-large-sieve-and-the-bombieri-vinogradov-theorem/); the original Motohashi induction principle is cited above. A mask by an auxiliary integer of size at most N removes only a bounded number of primes on each fixed-power prime interval, and prime SW handles the small reduced classes. Both source coefficients satisfy the requisite L² bounds since they are at most one. For the true squarefree \(N^\delta\)-rough t coefficient, split its finite rank, freeze all but a largest prime \(\ge N^\delta\), and apply prime SW to that largest prime with its smooth weight. Summing frozen reciprocal harmonics is harmless for each fixed \(\delta,s\). Auxiliary-coprime exclusions have the same property: factors of an auxiliary polynomial-size integer above \(N^\delta\) occupy a power-negligible mass, and lower primes are absent. Fine interval endpoints and ranked factor cuts are separated in the same manner. In particular partition the product interval into multiplicative boxes of relative mesh L^{-C_1} with C_1 sufficiently large, retaining only boxes wholly inside the central product interval. Boundary products occupy O(N L^{-C_1}) integers, and on the actual source band the long prime representation is unique, so their total marked weight is negligible on the stated scale. The log-power number of boxes is absorbed by arbitrary-log BV saving. This is the actual rough-source SW verification used also in [the far split-modulus note](fixed-even-far-rough-source-elementary-selected-moduli-20270101.md); neither the short coefficient nor its prime factors are replaced by Cramér weights.

On a mark cell \(\Gamma=[a,b]\) choose a lower linear sieve on \(m=n/q_0\), trial \(N^Y\), level \(N^E\) with
\[
 E+b\le .499.
\]
Since q0>\(N^Y\), it is coprime to every sieve divisor e. Multiply the pointwise lower sieve by the actual nonnegative source convolution and literal q0 mark, then apply the generalized BV theorem to the modulus \(q_0e\le N^{.499}\) and the moving residue N. This is a strict fixed-power margin below ordinary BV, and no output-floor transfer from a .5+ theorem is being claimed. Divisor-bounded sieve weights and all fine-box sums are admissible: after grouping factorizations \(q_0e\), the weights are divisor-power bounded; the usual weighted BV consequence follows by truncating divisor weights at a large log power and using their higher harmonic moments for the exceptional weights. Here the source sequence itself is bounded by 1, because \(p_s>\sqrt N\) is unique, so the required crude discrepancy bound is \(O(N/d+1+N/\phi(d))\).

The reduced-residue main of the grouped convolution has the ordinary density \(1/\phi(q_0e)\). The source prime \(p_s\) is larger than the whole modulus. For t, all primes below its floor are absent, and any selected prime above \(N^\delta\) has only a power-negligible contact. For example on a t interval of length scale T, its total omitted unit mass is bounded by \(T\sum_{p\mid q_0e,\ p>N^\delta}1/p+O(\omega(q_0e))\); T itself has a fixed power length. After the divisor harmonic sums and fine boxes, these errors are smaller than the needed log scale. Target primes are omitted in the sieve since the source is target-unit. The ordinary lower sieve coefficient is therefore
\[
 e^{-\gamma} f(E/Y)\frac{\sigma(N)}{Y L},
\]
where \(f\) is the standard dimension-one lower function. The literal marked-prime harmonic is \(\sum_{q_0\in\Gamma}1/(q_0-1)\sim\log(b/a)\).

Finally the ordinary positive source harmonic on t gives the total A convolution mean. For clarity, its Euler-Laplace product is
\[
 \prod_p\left(1+\frac{1-p^{-s/L}}{p^{1+z/L}}\right)
 \longrightarrow \frac{z+s}{z}\quad(z>0),
\]
so the ordinary limiting harmonic is \(\delta_0+s\,d\tau\) in the angle \(\tau=\log_Nt\). Removing angles at most \(\delta\) from the Euler intensity changes its mass on a compact interval by \(O((1+s)s\delta)\): the removed intensity is at most \(s\delta\), and the full positive measure is the convolution of the retained measure with the exponential of the removed intensity. Hence its relative error on a fixed positive interval is \(o(1)\) in the stated nested limit. The source prime factor \(u_s(p_s)=1-e^{-s\log_Np_s}=1+o(1)\). Ordinary PNT for \(p_s\) over the central products \(p_st\in N-I\), followed by this actual reciprocal t harmonic, gives
\[
 \sum_{\substack{p_st\in N-I\\\log_Np_s\in[k_1,k_2]}}
         1_{\{p_s\ {\rm prime}\}}u_s(p_s)R_\delta(t)u_s(t)
 =(1+o(1))\frac{|I|s}{L}\int_{k_1}^{k_2}\frac{d\kappa}{\kappa}.
\]
The angular boundary shifts of size \(O(1/L)\) are negligible. Thus the arithmetic lower is
\[
 \frac{W_\Gamma(A)}{\mathcal C_N}
 \ge \bar f(E/Y)\log(b/a)
                     \int_{k_1}^{k_2}\frac{d\kappa}{\kappa}-o(1),
 \qquad \bar f=e^{-\gamma}f.\tag{3}
\]
Equations (1), (2), (3) are all for the same actual weight and same marked space. No change to a product distribution of the two primes occurs.

## 4. Directed Fréchet certificate, including strict margins

Let \(\Gamma=[j/10^4,(j+1)/10^4]\) with integer mark lower endpoint j and choose the strict level \(E=(4990-j-1)/10^4\). Thus the total selected modulus has angle at most .499 in every box. Let \(\alpha_-=(9999-j)/10^4,\alpha_+=(10000-j)/10^4\), and \(\omega_-,\omega_+\) lower/upper bounds on \(\omega(\alpha/Y)\) over this interval. Equations (1)–(3) imply actual normalized marginal bounds
\[
 a_j=\frac{\bar f(E/Y)}{\omega_+}\int_{k_1}^{k_2}\frac{d\kappa}{\kappa},
 \qquad
 b_j=\frac1{\omega_+}
 \left(\frac{Y}{\alpha_+}
 +\int_{\beta_0}^{\alpha_- -Y}
       \inf_{\alpha\in[\alpha_-,\alpha_+]}\omega((\alpha-\beta)/Y)
             \frac{d\beta}{\beta}\right).
\]
Use directed lower numerical values for both. The actual inclusion-exclusion/Fréchet inequality gives \(W_\Gamma(A\cap B)\ge (a_j+b_j-1-o(1))W_\Gamma\) whenever the displayed constant is positive. In particular we use only the primal probability inequality, not independence or a model distribution. For a positive cell, (1) and \(\log((j+1)/j)\ge1/(j+1)\) give the common-scale lower \( (a_j+b_j-1)\omega_-/(j+1)\). The cell total is at most \(\omega_+/j\) in the same scale.

The independent [exact verifier](../scripts/verify_marked_far_giant_frechet_20270101.js) uses integer scale \(10^{15}\), mesh \(1/10^4\). The Buchstab delay equation and the standard sieve delay equations for \(\bar F=e^{-\gamma}F,\bar f=e^{-\gamma}f\) are used with directed cell denominators and left/right integral sums:
\[
 u\omega(u)=1+\int_1^{u-1}\omega(v)\,dv\ (u\ge2),\quad
 u\bar F(u)=2+\int_3^u\bar f(t-1)\,dt,\quad
 u\bar f(u)=\int_2^u\bar F(t-1)\,dt.
\]
Initial functions are \(\omega(u)=1/u\) on [1,2], \(\bar F(u)=2/u\) for [1,3], \(\bar f=0\) below 2. The integer verifier implements these recurrences as interval enclosures (not sampled point values). For the B integral, restrict to complete beta cells and use the lower enclosure over all intersecting residual arguments; use the reciprocal right endpoint. Controller integrals and harmonic factors are similarly directed.

As a simple check, take the single conservative \(\Gamma=[.0801,.081]\), with alpha enclosed in [.919,.920], E=.417, source \([.548,.749]\), and \(\beta_0=.5\). The exact scaled values are:
\[
 \omega_+=561487557710807,\quad
 B_{\rm nonunit}=537491691926312,\quad B_{\rm unit}=154868118705343,
\]
\[
 \bar f_{\rm lower}=560875136132895,\quad
 a_{\rm lower}=312098431256725.
\]
Therefore the joint is at least \(4458241888380/10^{15}=.00445824\ldots\) on that narrow mark band, in the nested limit.

Integrating separate positive mark cells improves the absolute mass. The exact results are as follows; numerator and upper denominator refer to the common scale \(\mathcal C_N\), both divided by \(10^{15}\).

| Source angle interval | Output giant threshold | Mark band (union of positive cells) | Exact numerator | Upper denominator | Lower normalized joint |
|---|---:|---|---:|---:|---:|
| [.548,.749] | .500 | [.0801,.0865] | 141449350270 | 43186682662108 | .0032753... |
| [.5500,.7499] | .501 | [.0801,.0821] | 14235398468 | 13856038998192 | .00102737... |
| [.548,.7499] | .503 | [.0801,.0818] | 9832472182 | 11799305973386 | .00083330... |

All endpoint intervals are fixed before the N limit, all mark primes are strictly above the **actual** rough floor .08, and all source endpoints are strictly below the .75 split-wedge ceiling. In particular the second certificate proves a genuine intersection of a far literal source giant and a distinct output literal prime **above .501** on an actual hard-.08 marked measure. After choosing s large enough and then N sufficiently large, one may reserve respectively .0032, .0010 and .0008 of the associated true marked mass. For a log-angle-product version multiply the event by the lower product \(k_1\beta_0\); it remains a positive true joint lower.

The [Round 24 far split wedge](fixed-even-far-split-wedge-and-positive-frontier-20270101.md) establishes additional selected modulus support for far-source profiles and motivated these mark choices; the above marginals need only ordinary convolution and prime BV. The improvement does **not** claim an exact hard-floor transfer using long split moduli, or that the gain holds at a single source slope such as .548. The event is a broad angular union on a marked weight, not the desired signed \(w_h\) compensation, and it does not prove positivity of the Goldbach prime-pair term.
