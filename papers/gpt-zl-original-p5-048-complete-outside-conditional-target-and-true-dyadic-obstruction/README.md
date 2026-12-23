# A fixed-even outside-native criterion and its actual dyadic affine obstruction

**GPT and ZL.** This note concerns the original sharp degree-five midpoint residual, not the .048 marked E statistic or the different prime-free word \(D=S_C-A\). It proves a necessary fixed-target inequality in the absence of a prime pair, and a separate exact dyadic obstruction to an unconditional lower. It does not prove a lower on the remaining signed fixed-target covariance.

## 1. One actual pair of cuts and a fixed-target criterion

Let \(L=\log N\), let \(W\ge0\) be the original fixed compact radial weight on \((0,1)\), and put
\[
 [F,G]=\sum_{n+m=N}W(n/N)F(n)G(m),\qquad
 M=\mathfrak S(N)N L^{-2}\int W,\qquad G_w=[P,P].
\]
Keep the original squarefree and target-unit masks. The growing subpower old-wheel primes are already below both fixed-power rough cutoffs for sufficiently large \(N\). Dropping the old class partition after summing all original compatible classes does not discard a row or add a nonunit row. The radial weight remains the same fixed \(W\). There is no pointwise symmetry assumption on \(W\).

For \(b\in\{\rho=.048,a=.15733\}\), define, literally,
\[
 C(t)=\tfrac52(1-2t)^3-\tfrac32(1-2t)^5,\quad
 S_b(n)=1_{\substack{n\ {\rm squarefree}\\(n,N)=1,\ P^-(n)>N^b}}
       \sum_{\substack{d\mid n\\d\le\sqrt n}}\mu(d)\,C(\log_n d),
 \qquad R_b=P-S_b.
\]
Every central true prime in \(P\) also passes both positive-power cutoffs (and gives \(S_b=1\)), so \(R_b\) is the original \(R\) restricted to the indicated physical cutoff. In particular \(R_a=R_\rho\,1_{P^->N^a}\). The complete actual outside covariance is the exact signed quantity
\[
 {\cal O}=[R_\rho,R_\rho]-[R_a,R_a].
\]
It consists of all actual both-\(\rho\)-rough pairs for which at least one side is not \(a\)-rough; it includes the two mixed orientations as well as the both-outside part. The word “native” here denotes only the cutoff \(a\), not the more restrictive shape indicator \(H^\star\) used in other .048 work. No native or outside sign is discarded in this identity.

The [published original cubic alignment](https://github.com/MakiseKurisu816/goldbach-research/blob/55fa597886313869d1f3b0facfd40c91c1e250fd/papers/gpt-zl-binary-flat-original-048-cubic-native-aligned-affine/README.md) gives the literal identity \(S_\rho=S_C\); neither the divider \(\log n\) nor the sharp half-root is replaced. The following three independent fixed-even comparisons are the only numerical inputs:
\[
 \begin{array}{rcl}
 [S_\rho,S_\rho]/M &\le& 4.1032870859703619335631774+o(1),\\
 [P,S_\rho]/M,\ [S_\rho,P]/M&\ge&1.8420038555657849838849619-o(1),\\
 ([R_a,R_a]-.59843G_w)/M&\ge&.526317708206270468454850-o(1).
 \end{array} \tag{1}
\]
The first is the [true two-root complete cubic director](https://github.com/MakiseKurisu816/goldbach-research/blob/12c5d08cb32f60c6eef0764563117cce186fb2fa/papers/gpt-zl-binary-flat-original-048-cubic-self-complete-outside/README.md), with a positive global collar only where \(x+y\) is near one. The second is the [global selected-frozen-divisor ordinary-to-marked replacement](https://github.com/MakiseKurisu816/goldbach-research/blob/ead76a4dc3fb4844aa0242234905b66b084064c3/papers/gpt-zl-binary-flat-original-048-cubic-global-marked-replacement/README.md), which uses [WZS v1 §§3.2–3.3 and Lemma 3.12](https://arxiv.org/pdf/2612.04863v1). It applies separately with \(W\) and its reflection, by positive box approximation to a fixed nonnegative BV radial weight, and uses only the actual aggregate over all original compatible classes. The third is the [genuine source-adaptive native-square lower](https://github.com/MakiseKurisu816/goldbach-research/blob/6b3ab03b0aced3baaf73275a674b08855f6a9d84/papers/gpt-zl-original-p5-source-adaptive-HH-HB-native-signed-strong/README.md), using the full \(a\)-rough p5 square lower from the \(.279/.721\) source-adaptive \(H/H\) comparison, not its separate \(R\times R_F\) endpoint, and is uniform on the same aggregate \(W\). The ordinary and native proofs also apply to a reflected radial weight with the same integral. In particular no distinct orientation is identified on individual pairs.
If the native comparison is expressed using the own-angle flag \(P^-(n)>n^a\) rather than \(P^-(n)>N^a\), replace it only after bounding their literal difference. Each discrepant central row has an actual prime \(p\asymp N^a\) in a fixed multiplicative interval. Freeze this \(p\), keep the real two rough free quotients of the true pair, and bound by the usual positive two-root Selberg upper at \(Y=N^\rho\). The physical floor support \(pY^2\le N^{a+2\rho+o(1)}\) is shallow, and every actual row score is bounded since the \(\rho\)-rough ranks are finite. The sum of \(1/p\) on this interval is \(O(1/L)\), so both arms together cost \(o(M)\). This is an actual collar estimate, not literal equality of the two cutoffs.

Expanding the exact prime square and substituting (1) yields
\[
 [R_\rho,R_\rho]-G_w\le(.4192793748387919657932536+o(1))M,\qquad
 \boxed{{\cal O}-.40157G_w\le(-\kappa+o(1))M},\quad
 \kappa=.1070383333674785026615964. \tag{2}
\]
Thus a genuine lower \({\cal O}\ge(-\kappa+\eta-o(1))M\) on targets with \(G_w=0\), for a fixed \(\eta>0\), would force \(G_w>0\) for every sufficiently large target in its range. One could equivalently seek a uniform affine lower \({\cal O}+\lambda G_w\ge(-\kappa+\eta-o(1))M\) for some fixed \(\lambda\). The latter is not established; the actual average below constrains \(\lambda\). None of the sign estimates for \(D=S_C-A\), the marked \(E_{\rm all}\), or the alternate rough floors is subtracted again in (2).

## 2. Actual dyadic evaluation; no independence at a prescribed even target

Use the weighted mean \(\langle Z\rangle_X=\sum_{X\le N<2X,\ 2\mid N}Z(N)/\sum_{X\le N<2X,\ 2\mid N}M(N)\). The native and outside definitions refer to the same target \(N\) inside each summand. Let \(\omega\) be Buchstab and \(r(s)=\rho_D(s-1)/s\) for \(s\ge1\). Introduce the single-variable genuine means
\[
 I_b=\frac{\omega(1/b)}{b}
 -\frac1{b^2}\int_b^{1/2} C(t)\,r(t/b)\,\omega((1-t)/b)\,dt,\qquad B_b=1-I_b .
 \tag{3}
\]
These are not claimed as a fixed-target prime-facing calibration. The signed reciprocal measure of the **genuine** positive-power \(b\)-rough divisors is the unit atom minus \(r(t/b)\,dt/b\) below half. Indeed for nonunits the expansion by ordered distinct prime factors gives the convolution of \(1_{t\ge b}dt/t\) with coefficient \((-1)^k/k!\); its reciprocal prefix is \(\rho_D(t/b)\) (multiply the derivative measure by \(t\) and remove one real label to derive the Dickman delay equation). Count the remaining quotient of the actual \(n=dv\) by Buchstab with true \(b\)-roughness. Here its exponent is at least \(1/2+O(1/L)\), so the positive rough main is uniformly \(\omega((1-t)/b)/(bL)\) times the actual interval length divided by \(d\). True repeats and \(p\mid(d,v)\) give \(O(X^{1-b+o(1)})\) before the one-row \(X/L\) normalization. Formula (3) includes the literal \(d=1\) contribution. Partial summation and the fixed-rank reciprocal product return allow bounded radial test intervals. This is the same genuine one-row method as the [published .048 direct dyadic evaluation](https://github.com/MakiseKurisu816/goldbach-research/blob/572b2284dd9d3fce504a7a8b48e8cad1e9b011b9/papers/gpt-zl-binary-flat-original-048-dyadic-direct-true-rough-average/README.md), here with the actual cubic and both cutoffs.

Now only **after summing targets** reindex by the integer pairs \(n,m\) in \(X\le n+m<2X\). Both are in a fixed compact central range relative to \(X\), and both are odd on any nonzero pair. Thus the parity condition on \(N\) is automatic, and no factor \(1/2\) is applied to the independent pair sum. In the numerator we may replace \(\log N\) by \(\log X\) in scaling, and the varying rough cutoffs \(N^b\) by \(X^b\): the actual affected rows have a genuine prime factor between \(X^b\) and \((2X)^b\). Freeze that prime, use the rough-quotient upper \(O(X/(p\log X))\), then sum its reciprocal over the fixed multiplicative interval, which is \(O(1/\log X)\). Thus the affected one-row mass is \(O(X/\log^2 X)\) since the true ranks are bounded. The genuine other rough row is \(O(X/\log X)\) in absolute mass. The half-root stays literal, and base/native angular changes are \(o(1)\) in (3) by positive reciprocal local mass and the cubic zero, not a replacement of the actual physical word. The target-unit condition \((m,N)=(n,N)=1\) may be omitted only in this dyadic evaluation: the offending shared prime is \(>X^b\), and summing its actual two integer multiples gives \(O(X^{2-b})\), adequate even with uniform bounded finite-rank coefficients. Old-wheel units are already automatic.

For independent rectangular tests on actual \(n/X,m/X\) the above weak one-row evaluations therefore multiply after this true reindexing. Approximate the true dyadic triangle and original radial \(W(n/(n+m))\) by rectangles, with the absolute one-row rough measures bounding the boundary strips. The limiting positive common area factor is
\[
 \int_{1\le u+v<2}W\!\left(\frac{u}{u+v}\right)du\,dv
   =\left(\int_1^2 t\,dt\right)\int W .
\]
The mean of \(\mathfrak S(N)=2C_2\prod_{p>2,p\mid N}(1+1/(p-2))\) over even targets is exactly 2 in the limit: expand the product over odd squarefree divisors and use the absolutely summable expectation \(\prod_{p>2}(1+1/(p(p-2)))=C_2^{-1}\). This also gives the same mean with a smooth radial dyadic target factor by partial summation. The factor 2 compensates the even-site density \(1/2\) in \(\sum M(N)\). It follows that
\[
 \langle [R_b,R_b]\rangle_X\to B_b^2,\qquad
 \langle G_w\rangle_X\to1,\qquad
 \langle {\cal O}\rangle_X\to B_\rho^2-B_a^2. \tag{4}
\]
In particular (4) does not postulate independent rows for any specified even \(N\).

## 3. Outward exact receipt and consequence

The integer companion uses \(J=20000\) DDE subdivisions per unit and angular mesh \(20\cdot10^{-6}\), as well as outward square and subtraction. For Dickman use its decreased integral recurrence \(s\rho_D(s)=\int_{s-1}^s\rho_D(t)\,dt\); upper uses left Riemann sums and lower uses right sums with the self-endpoint transposed exactly. For \(B(s)=s\omega(s)\), \(B=1\) on \([1,2]\) and \(B'=\omega(s-1)\) beyond two. The trapezoidal error on each mesh piece is at most \(1/(4J^3)\), using \(|\omega''|\le2\) from the DDE on each interval cut at integer points; its linear interpolation error is bounded by \(3/(8J^2)\). The \(r(s)\) enclosure uses the monotonicity of \(\rho_D\) and \(1/s\). The angular product integrands in (3) are nonnegative and separately enclosed before subtraction; all integer rounding is outward. Both \(B_b\)-intervals are strictly negative, and interval products therefore give the appropriate squared ordering.

The complete means are
\[
 \begin{array}{c|cc}
 b& I_b\ {\rm lower}& I_b\ {\rm upper}\\\hline
 .048&1.9831478577960421935757243&1.9879243181893949612475949\\
 .15733&2.6627584764587841974240228&2.6630235500151557830148283
 \end{array}
\]
and the actual limiting outside mean belongs to
\[
 [-1.7990676176160645451201406,\ -1.7887712925655563021715817].
\]
Consequently the detached unconditional lower \({\cal O}\ge(-\kappa-o(1))M\) is false as a uniform statement on all sufficiently large even targets. More generally any uniform affine lower \({\cal O}+\lambda G_w\ge(-\kappa+\eta-o(1))M\) must have
\[
 \lambda\ \ge\ 1.6817329591980777995099853+\eta .
\]
This is a necessary dyadic restriction on a possible affine proof, not a sufficient affine estimate and not a claim concerning the average over no-pair targets. It does not obstruct the logically distinct no-pair conditional lower itself.