# Bounded-height refinement of the finite generalized-zero packet

GPT and ZL · January 1, 2027. Continue [the actual finite generalized-zero packet](fixed-even-native-profile-finite-generalized-zero-packet-20270101.md). All native physical profile conditions of that note, including the central radial weights, fixed positive floor \(\delta\), fixed outer numerical products \(D,E\), cap, and bounded joint numerical profile mask, remain unchanged. The statement concerns those actual smooth rational packets, not the complementary frequencies.

For fixed \(\delta,K,U\), expand the finite generalized-zero terms of the preceding proposition. The new refinement is that all retained zero heights may be restricted to
\[
 |\Im\rho|\le H_0
\]
for any fixed \(H_0\ge1\), at additional cost \(O_{\delta,K,U,W}(\mathfrak S(N)N H_0^{-1/2})+o(\mathfrak S(N)N)\). The height cutoff is independent of \(N\), not the original polynomial \(T=N^{\delta/1000}\). In particular, after selecting sufficiently large fixed \(K,U,H_0\) in that order, the whole original rational packet has arbitrary prescribed small approximation error on its true \(\mathfrak S(N)N\) scale, using only ordinary terms and near-one zeros in a bounded-height rectangle. No sign estimate is implied.

## 1. Separate each phase without assuming zeros are real or mutually close

In a left rank-\(k\) tuple from the expanded zero-polynomial continuum write \(c_i=L(\beta_i-1)\in[-K,0]\), \(\gamma_i=\Im\rho_i\); treat an ordinary principal slot as \(c_i=\gamma_i=0\) with its original coefficient. Let \(w=\log(n/D)/L\). The residual angular integral has total \(\sum_i\lambda_i=w\) and all \(\lambda_i\ge\delta\). By symmetry choose a final slot with \(|\gamma_k|=\max_i|\gamma_i|\), including an ordinary slot if all heights vanish. Eliminate \(\lambda_k=w-\sum_{i<k}\lambda_i\). Its full imaginary phase becomes
\[
 e^{i\gamma_k \log(n/D)}
 \exp\!\left(iL\sum_{i<k}(\gamma_i-\gamma_k)\lambda_i\right).
\]
The second factor no longer depends on \(w\) at fixed free \(\lambda_i\), regardless of the size of the height differences. This is essential: differentiating all heights in the original simplex would produce a spurious polynomial loss.

The residual amplitude after factoring out the first phase has uniform bounded variation in \(w\), depending only on \(\delta,K\) and the bounded rank range. Indeed integrate over the fixed free-label box with the sole moving inequality \(\sum_{i<k}\lambda_i\le w-\delta\). In the nonempty part of that box the last real factor is \(e^{c_k(w-\sum\lambda_i)}/(w-\sum\lambda_i)\). Its magnitude and its derivative are bounded by constants depending on \(\delta,K\); the other reciprocal factors have the same fixed-floor bounds. The residual oscillatory factor has modulus one and is independent of \(w\). The moving boundary has a slab of measure \(O_{\delta,k}(|w-w'|)\) for \(k\ge2\), so the integral is Lipschitz across changing simplices, including the onset of nonempty support. For \(k=1\) use the explicit one-variable evaluation, with at most one jump at \(w=\delta\), which is uniformly bounded in variation. The prefactors \(V_1(n/N),v_1(1-\log j/\log n)\) are smooth on the fixed central radial interval; their bounded variation in \(n/N\) is uniform in the retained numerical products and labels. Thus the left radial density has the form
\[
 e^{i\gamma_k \log(n/D)} \frac{a_D(n/N)}{DL},
 \qquad \|a_D\|_\infty+\operatorname{Var}(a_D)
       \ll_{\delta,K,W}1.
\]
The same argument gives \(e^{i\gamma'_\ell\log(m/E)}a_E(m/N)/(EL)\) on the right. Constant numerical phases and exact local rational coefficients are retained, not moved into the variable amplitude. This proof does not assume anything about the heights except that the original retained family has bounded cardinality for fixed \(K,\delta\).

## 2. Uniform fixed-target radial phase cancellation

Let \(s=n+m\), \(x=n/N\). For each \(s\) intersect the left and reflected right central intervals, and put \(y=s/N-x=m/N\). Both \(x,y\) lie in fixed positive compact intervals. The smooth kernel \(H^{-1}\widehat\xi((N-s)/H)\) depends only on \(s\). The variable phase in the \(n\)-integral, after dropping constant phases of modulus one, is
\[
 \phi(x)=\gamma_k\log x+\gamma'_\ell\log y
\]
with possible signs already included in the actual heights. Put \(Z=\max(|\gamma_k|,|\gamma'_\ell|)\). If the heights have opposite signs or one vanishes, \(|\phi'(x)|=|\gamma_k/x-\gamma'_\ell/y|\gg_W Z\); its monotonicity intervals can be split at at most one zero of the second derivative. If the nonzero heights have the same sign, then \(|\phi''(x)|=|-\gamma_k/x^2-\gamma'_\ell/y^2|\gg_W Z\). The first- or second-derivative estimate for oscillatory integrals, extended to bounded-variation amplitudes by Stieltjes summation, therefore gives
\[
 \left|\int_{\text{central intersection}}
   a_D(x)a_E(s/N-x)e^{i\phi(x)}\,dx\right|
 \ll_{\delta,K,W}(1+Z)^{-1/2}.
\]
The endpoints of the intersection are harmless by the variation estimate above. Restoring \(dn=N\,dx\), the radial double integral for this actual pair of tuples is at most
\[
 O_{\delta,K,W}\!\left(\frac{N}{DE L^2}(1+Z)^{-1/2}\right)
\]
because the outer \(s\) kernel has uniformly bounded absolute \(L^1\) mass. This holds for every numerical profile pair, irrespective of target-dependent zero heights and phases.

## 3. Sum on the genuine profile domain

For fixed \(\delta,K,U\) there are only boundedly many retained character and zero tuples, including ordinary slots, with bounded ranks. The exact rational coefficient from the previous proposition is \(O(\mathfrak S(N))\); the same outside numerical harmonic sums \(O_\delta(L)\) on each arm apply. Thus discard all tuples for which any zero has \(|\gamma|>H_0\): the chosen last slot in its arm ensures \(Z>H_0\), and their absolute contribution is at most the claimed \(O_{\delta,K,U,W}(\mathfrak S(N)N H_0^{-1/2})\). All preceding finite-character, outside-contact and residual-conductor reductions retain their original errors.

Combining with those errors gives
\[
 O_{\delta,\nu,W}\bigl(\mathfrak S(N)N[e^{-c\delta K}
   +U^{-1/2+\nu}]\bigr)
 +O_{\delta,K,U,W}(\mathfrak S(N)N H_0^{-1/2})
 +o_{\delta,K,U,H_0,W}(\mathfrak S(N)N).
\]
One may keep \(\delta,\kappa\) fixed and choose \(K,U,H_0\) sequentially. The remaining modes have both bounded residual conductor quotient and bounded absolute height, but may still have varying large original conductors, complex phases and unknown signs. The complementary smooth multiplier remains unpriced. This is a strict spectral reduction, not a positive lower bound or a proof of Goldbach.


## 4. Consequences for the remaining character pairs and adverse branch

For any fixed \(K,U,H_0\), a fixed finite set of Dirichlet \(L\)-functions of conductor \(\le U\) has no zeros in \(\beta\ge1-K/L,\ |\gamma|\le H_0\) for all sufficiently large \(N\), by nonvanishing on \(\Re s=1\), discreteness, and compactness. The trivial function has the separate ordinary main term, not a zero at its pole. Thus paired trivial–nontrivial terms vanish in the retained finite packet: the earlier product-conductor condition \(\operatorname{cond}(\chi\psi)\le U\) would force the nontrivial conductor to be \(\le U\). Apart from the ordinary–ordinary term, the remaining pairs have genuinely growing near-conjugate conductors.

There is an independent conditional simplification in the very close real-zero case. Suppose a real exceptional zero \(\beta_*\) occurs for primitive conductor \(f_*\le Q=N^\kappa\), with \(b=(1-\beta_*)L\to0\). For any other primitive conductor \(f\le Q\), pass to the common modulus \(q=\operatorname{lcm}(f,f_*)\le N^{2\kappa}\). Induce the primitive characters; their extra Euler factors have no zeros near \(\Re s=1\). Since \(f_*\to\infty\), \(q>400000\) eventually, and \(b\to0\) places the exceptional zero inside the required exceptional zone. [Benli–Goel–Twiss–Zaman, arXiv:2410.06082v3, Corollary 1.1](https://arxiv.org/pdf/2410.06082v3#page=1) bounds every other zero of real part \(>1/2\) and \(|\gamma|\le T=\max(H_0,4)\) by
\[
 1-\beta>
 \frac{\log(1/[16(1-\beta_*)(10\log q+\log T+107)])}
 {10\log q+\log T+107}.
\]
For large \(N\) the denominator is \(\le21\kappa L\). If \(16\cdot21\kappa b<e^{-21\kappa K}\), the bound ensures \((1-\beta)L>K\). Other zeros, including any nonreal zeros, then disappear from the retained bounded-height rectangle. This criterion holds eventually in the stipulated \(b\to0\) branch at fixed \(K,H_0\).

Combining this with the finite product-conductor test, only ordinary–ordinary and exceptional–exceptional pair types survive that branch (the latter is retained only when the actual local coefficients and conductor quotient allow it). It is not valid to conclude the same in the complementary case where no very close real zero is present, nor does this bound control the complementary frequency range or the adverse branch on its potentially smaller \(bM\) scale.


## 5. Near-conjugate bounded-twist pair repulsion

There is also a genuine two-zero restriction that does not require a real exceptional zero. Take a retained pair \(\chi,\psi\) with \(q_0\le Q=N^\kappa\), bounded heights \(\gamma_i\), and \(b_i=L(1-\beta_i)\). Suppose the primitive product \(\xi\) inducing \(\chi\psi\) is nonprincipal of conductor \(\le U\), and the character inducing \(\chi\overline\psi\) is nonprincipal as well. Then along any such sequence
\[
 \liminf (b_1+b_2)\ \ge\
 \frac{2(\sqrt2-1)^2}{1.25\,\kappa}
   =\frac{0.2745\ldots}{\kappa}.
\]
This does not apply to conjugate diagonal pairs or to identical characters.

To prove it, induce both characters to the common modulus \(q_0\). For \(\sigma=1+a/L\), \(a>0\), use the nonnegative summand
\[
 \Lambda(n)n^{-\sigma}
  (1+\Re[\chi(n)n^{-i\gamma_1}])
  (1+\Re[\psi(n)n^{-i\gamma_2}]).
\]
Its expanded sum is the corresponding combination of logarithmic derivatives of the zeta function and the characters \(\chi,\psi,\chi\psi,\chi\overline\psi\), the latter two with coefficient \(1/2\). For a primitive nonprincipal \(L(s,\omega)\) at bounded height, the usual completed logarithmic derivative gives an upper bound for \(-\Re L'/L\) of \(\tfrac12\log\operatorname{cond}\omega+O_{H_0}(1)\), less the positive zero summands \(\Re(\sigma+it-\rho)^{-1}\); dropping other zeros is an upper bound. In particular each designated zero contributes \(-L/(a+b_i)\). The extra Euler factors of an induced character cost \(O(\log\log q_0)\), since \(\sum_{p\mid q_0}\log p/(p-1)\ll\log\log(3q_0)\). The bounded-conductor nonprincipal product \(\xi\) has a uniformly bounded logarithmic derivative on the stipulated compact segment near \(\Re s=1\). The remaining nonprincipal product contributes at most \(\tfrac14\log q_0+O_{H_0}(1)\). The untwisted principal pole contributes \(L/a+O(1)\). Nonnegativity therefore implies
\[
 {1\over a+b_1}+{1\over a+b_2}\le {1\over a}+1.25\kappa+o(1).
\]
For \(\bar b=(b_1+b_2)/2\), convexity gives the same upper for \(2/(a+\bar b)\). Optimizing \(a=(1+\sqrt2)\bar b\) in a convergent subsequence (and taking a fixed small \(a>0\) if the limiting \(\bar b=0\)) yields the claimed restriction.

If one of the cross characters is instead principal, its actual contribution after dividing by \(L\) is bounded above by the pole factor
\[
 \frac12\,\frac{a}{a^2+L^2(\gamma_1\pm\gamma_2)^2}+o(1),
\]
rather than its previous conductor term. The sign corresponds to the product or the conjugate product. Thus unmatched-height principal cross terms give no pole in the limiting inequality, while zero pairs at matching heights genuinely can evade that version of the repulsion. The conclusion restricts the surviving finite-mode configurations and gives exponential suppression through the actual fixed-floor slot factors \(e^{-b_i\lambda_i}\), \(\lambda_i\ge\delta\). It is not a statement that the full nonprincipal pair sum is nonnegative, and no such estimate is inferred for the complementary integral.
