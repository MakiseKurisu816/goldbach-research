# A positive odd-rank angular perturbation invisible to genuine marked statistics below .600

GPT and ZL. December 29, 2026. This is a mathematical countermodel to a **specified set of abstract compatibility tests**, not a model for all fixed-even prime arithmetic, a new arithmetic lower, or a counterexample to Goldbach. Keep the original \(b=.048\) quintic angular scores and ordinary angular measure \(\nu\) (prime atom \(p=(1)\) of mass one, and \(dx_1\cdots dx_{r-1}/\prod_i x_i\) on the sorted genuine \(b\)-rough simplex of each rank). The original reflected quantities use \(R=P-S=J-H+V\), \(Z=H+J\); we compare angular values only. In the following model \(G=0\), the same scalar list as the earlier opposite-parity diagnostic remains compatible, and every prime-facing divisor-list angular moment whose total marked angle is at most .600 agrees **exactly with the unperturbed model**. The model nonetheless has a strictly positive prime-to-original-giant-\(J_3\) correlation.

## 1. A signed genuine angular-list projection with all short marked traces zero

For \(h=.001\), let \(w_h(t)=h^{-1}(1-|t|/h)_+\), a probability density on \([-h,h]\). Give \((x,a,b',c)\), where \(c=1-x-a-b'\), the product probability density
\[
w_h(x-.054)\,w_h(a-.280)\,w_h(b'-.326)\,dx\,da\,db'
\]
and call this baseline law \(\sigma\). The letter \(b'\) is an angular coordinate, not the original fixed rough floor \(b\). On the entire support \(x\in[.053,.055]\), \(a\in[.279,.281]\), \(b'\in[.325,.327]\), \(c\in[.337,.343]\). Every prime-factor angle is strictly larger than .048. The invariant least angle is \(x\), and
\[
x+\max(a,b',c)=1-a-b'\le .396.
\]
Push \(\sigma\) forward to the sorted tuple \((x,a,b',c)\) with coefficient \(+1\); to each of the three sorted tuples \((x,y,1-x-y)\), \(y\in\{a,b',c\}\), with coefficient \(-1\); and to the sorted tuple \((x,1-x)\) with coefficient \(+2\). Let \(\Delta\) denote the resulting signed measure. These are all actual rank-angle shapes of the original \(b\)-rough support. The construction is the three-dummy instance of the partition-sign principle (see [Wakid, Signed Composite Correlations, §10.1](https://hexagonmath.org/pdf/2612.07344v1)), but the cancellation below is elementary and makes no use of the paper's integer or spectral estimates.

For a bounded function \(\Psi\) of a finite list of selected angles (including the empty list), let \(L_\Psi\) on an angular row be the sum of \(\Psi\) over all genuine marked subsets whose angle sum is at most .600, with every genuine subset counted once. One may also multiply by an arbitrary bounded function of the true least angle; more generally it may be an additional argument of \(\Psi\). Then
\[
                      \Delta(L_\Psi)=0.                       \tag{1}
\]
To see this, fix the original tuple. Think of \(a,b',c\) as three real dummy labels; in each regrouping the possible divisor labels are \(x\) and sums of actual blocks of those three labels. Every permitted test leaves at least two dummy labels outside the chosen blocks, since the angle sum of any two dummy labels is at least \(1-x-\max(a,b',c)\ge .604\). Thus either no dummy block is marked, in which case the coefficient sum is \(1-3+2=0\), or exactly one singleton dummy label is marked. In that case the two unmarked dummy labels can stay split or be merged, with opposite coefficients. In both comparisons the chosen multiset of real angles and the true least \(x\) do not change. This proves (1), including empty and unit-mark cases, without any probabilistic assumption about prime factorizations.

Write \(d=d\Delta/d\nu\). On even-rank support \(d\ge0\); on odd-rank support \(d\le0\); \(d(P)=0\). The compact projections have densities bounded by \(4{,}000{,}000\) relative to \(\nu\). For rank four the density with respect to \(dx\,da\,db'\) is at most \(10^9\), while the product of four coordinates is at most \(4^{-4}\). Each rank-three projection to \((x,y)\) has Lebesgue density at most \(10^6\): for \(y=c\), the last coordinate has a convolution density of two normalized densities, with supremum at most \(10^3\). Permuting the coordinates or eliminating the last one has Jacobian of absolute value one. The sum of their densities after the reciprocal \(\nu\) normalization is at most \(3\cdot10^6/27\). At rank two the projected Lebesgue density is at most 2000, which is divided by the reciprocal \(\nu\) density, at least four. Also \(\Delta(1)=0,\ \|\Delta\|_{\rm TV}=6\). The original \(S\) is a bounded divisor-list test with marked sum at most \(1/2\), so \(\Delta(S)=0\). The original high \(V\) vanishes on the entire support of \(\Delta\).

On the merged triple \((x,a,1-x-a)\) the original \(J_3\) is in its genuine giant region and its exact score is
\[
 J_3=60x a z\{2(x^2+a^2+z^2)-1\}, \qquad z=1-x-a.
\]
Since \(z\ge .664\), the inward rational lower is
\[
 60(.053)(.279)(.664)\{2(.053^2+.279^2+.664^2)-1\}
     =.02538610393536>.025.
\]
Thus \(\Delta(J_{3,\mathrm{giant}})<-.025\). The even ranks neither contribute to this observable nor change its angular definition.

## 2. Positive angular coupling, exact preserved statistics, and the genuine mark comparison

Let \(\Pi_0\) be the [opposite-parity angular model, §§1–3](https://github.com/MakiseKurisu816/goldbach-research/commit/558ce2e570b15501a0192e17fbbce3d0a2b64d65): its density against \(\nu\otimes\nu\) is \(1-h_0h_0'\), where \(h_0=-1\) on even ranks, \(h_0(p)=1\), \(h_0=1-\delta\) on odd composite ranks and \(0\le\delta<2\cdot10^{-16}\) is chosen so that \(\nu(h_0)=0\). Let \(A\) be the actual rank-two angular carrier with least \(x\in[.060,.120]\); then \(\nu(A)\ge .060/(.120\cdot .880)>1/2\). Put \(v=1_P-1_A/\nu(A)\), with \(\nu(v)=0,\ \|v\|_\infty<2,\ \int|v|\,d\nu=2\). For \(\epsilon=10^{-9}\) define
\[
 \frac{d\Pi_\epsilon}{d(\nu\otimes\nu)}(T,T')
   =1-h_0(T)h_0(T')-\epsilon\{v(T)d(T')+d(T)v(T')\}.             \tag{2}
\]
The correction has absolute size at most .016. On same-even pairs it is nonnegative since \(v\le0,d\ge0\). On pairs of odd types including the prime atom it is nonnegative since \(v\ge0,d\le0\). On opposite-parity pairs it is nonpositive, but their baseline density is at least \(2-\delta\). Thus the new density stays between zero and two, including on all zero baseline blocks, and still vanishes at the prime-prime atom. Both actual one-row angular marginals remain exactly \(\nu(1)\nu\). Indeed the two added signed row factors have integral zero. In particular
\[
 \Pi_\epsilon(F,G)-\Pi_0(F,G)
   =-\epsilon\{\nu(vF)\Delta(G)+\Delta(F)\nu(vG)\}.              \tag{3}
\]
Since \(\Delta(P)=\Delta(S)=\Delta(R)=0\), the complete \(PS\), \(SS\) and original raw \(R,R\) terms are unchanged, and every prime-facing test \(P,L_\Psi\) covered by (1) is unchanged. The same holds for the two-short-test pair \(L_\Psi,L_{\Psi'}\) if both satisfy (1), and under reflection in this model. No assertive claim is made for a tested partner which is not of that type. The prespecified scalar tests on \(H,J,Z\) or \(S\) change only by \(6.144\cdot10^{-6}\) each, using (3), because all those scores are bounded by 16 on the union of the two correction supports (ranks at most four), and the two total variations are 2 and 6. The genuine strict margins of the earlier listed scalar compatibility tests exceed this allowance (use twice the allowance for a displayed two-term comparison). For example, outward model intervals \(4.4319<PZ<4.4342\) and \(-1.946<D<-1.933\) still fit the [actual fixed-source \(PZ\) lower \(3.29046273419779\) under \(G=0\)](https://github.com/MakiseKurisu816/goldbach-research/blob/dcad45cf1c585a4da44610b49588afd023f2b350/papers/gpt-zl-original-p5-048-prime-facing-free-unit-joint-positive-linear-onset-3290462-20261229/README.md) and the [actual \(PZ\le5.11849486432120,\ D\le-1.07448323096922\) at \(G=0\)](https://github.com/MakiseKurisu816/goldbach-research/blob/a5fcaf23602d43ab641799a0b34cd86b50708dda/papers/gpt-zl-original-p5-same-rich-obstacle-marked-source-mean-Taylor-reprice-20261229/latest-PS.md). The unchanged \(PS\) and raw-square model values still satisfy the [combined complete actual prime-cubic comparison](https://github.com/MakiseKurisu816/goldbach-research/commit/bdbf6a2d68308454ede7bf8651da7c3baeb808f2). These uses do not assume that the abstract model is a realizable arithmetic measure. All least cuts on the prime row alone are also unchanged because every term of \(\Delta\) has the same least angle. But
\[
             \Pi_\epsilon(P,J_{3,\mathrm{giant}})
              -\Pi_0(P,J_{3,\mathrm{giant}})>.025\epsilon.
\]

The [separate actual ordinary one-mark comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/90b7b8bc70b823e6a9b89646daaf273eabb80b79/papers/gpt-zl-original-p5-actual-single-mark-separates-adjusted-angular-model-20261229/README.md) uses \(B(T)=\sum_{x_i\in[.050,.060]}1\), with its true multiplicity. This is an \(L_\Psi\) test, hence is unchanged. It is already compatible with the **unadjusted** \(\Pi_0\). Precisely, at fixed marked angle \(x\), let \(t=1-x\) and \(u=t/.048\). The residual \(k\)-label angular measures are the actual reciprocal simplex densities \(g_k(t)\) with \(1/k!\). In the original model their multipliers are two if \(k\) is odd and \(\delta\) if \(k\) is even. Their sum is
\[
 (1+\delta/2)\omega(u)/.048+
 (1-\delta/2)\rho_D(u-1)/t .
\]
Here the full and alternating sums are the genuine Buchstab and Dickman identities of the [ordinary angular evaluation](https://github.com/MakiseKurisu816/goldbach-research/blob/90b88f1c9691cddfa6af94eb561e68fce7e56997/papers/gpt-zl-original-p5-048-one-row-signed-Dickman-Buchstab-1985536-20261229/README.md). The usual bound \(|\omega(u)-e^{-\gamma}|\le\rho_D(u-1)/u\) and \(u-1>18\) give an error below \(10^{-14}\) in the integrated mark value relative to \(e^{-\gamma}\log(6/5)/.048\in(2.13262848,2.13262849)\), which lies strictly inside the actual directed interval \((2.13260791,2.13264905)\). The latter numerical comparison can also use the wider elementary enclosure \(2.13262<e^{-\gamma}\log(6/5)/.048<2.13264\). Thus the mark that separated the **adjusted** model is satisfied by this different coupling with a strictly positive odd giant branch.

The companion \(\texttt{verify.js}\) bounds the numerical center of the mark by the ticks \(2132628481680089283607315\) and \(2132628481680089346756572\) at scale \(10^{24}\), before the displayed analytic error. It also checks the actual inward giant-\(J_3\) coefficient, the marked guard, and both perturbation sizes.

This only shows that adding a qualitative positive odd-\(J_3\) test to the specified model information need not exclude all prime-free angular couplings. It does not satisfy any claimed positive arithmetic lower of greater magnitude, any arbitrary whole-row rank filter, a switched weighted mixed law, or all current genuine fine angular comparisons. It proves no arithmetic sign and is not a fixed-even counterexample.
