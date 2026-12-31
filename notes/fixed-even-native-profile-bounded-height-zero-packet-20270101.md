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
