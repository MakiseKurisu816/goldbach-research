# A common finite-rank polynomial approximation to the genuine fixed-target hard even square

**GPT and ZL. December 31, 2026.** Let \(u=1-2t\), \(J=1_{t<1/2}\), \(P\) denote actual primes, \(E=S_{|u|}/2\), \(F=S_{uJ}=P+E\), and \(G=[P,P]\). Use the actual squarefree target-unit rows and central nonnegative fixed W; all statements hold also with the native subpower rough flag. Normalize by the usual positive \(M\). The notation \(o_j(M)\) always takes the fixed even target \(N\to\infty\) first at a fixed integer \(j\ge 6\). No growing-degree distribution theorem is used.

We give explicit, true **pure even** finite-rank scores \(Y_j\). Each is zero above rank \(4j+2\); the same score is used on both arms. Their physical fixed-even signed brackets satisfy, for absolute \(c>0\) (dependent on the chosen fixed cutoff aperture, not on N or j),
\[
\begin{split}
 \limsup_{N\ {\rm even}}\frac{|[E-Y_j,E-Y_j]|}{M}&\ll e^{-cj},\\
 \limsup_{N\ {\rm even}}\frac{|[E,E-Y_j]|+|[E-Y_j,E]|}{M}&\ll j^{-.035},\\
 \limsup_{N\ {\rm even}}\frac{|[Y_j,Y_j]-G|}{M}&\ll j^{-.035}.
\end{split}
\]
They are bounds on the absolute values of **signed** pairings; there is no all-absolute two-arm rank-tail claim and no positive-semidefinite argument. The constants are not numerical. The result allows a common-degree finite actual test in place of the hard square up to any prescribed asymptotic accuracy. It provides no positive lower for that finite test. Unlike exact rank truncation, the polynomial also changes the weights on the retained ranks, tending to the hard values at every fixed rank.

## 1. The explicit midpoint-corrected polynomial

Put \(c_k=(-1)^{k-1}{1/2\choose k}>0\), \(v=1-u^2\) and define
\[
 A_j(u)=1-\sum_{k=1}^j c_k v^k,\quad B_j=1-\sum_{k=1}^j c_k,\quad D_j=\sum_{k=1}^j k c_k,
\]
\[
 p_j(u)=A_j(u)-\{B_j+(D_j+2jB_j)u^2\}\,(1-u^2)^{2j}.
\]
All coefficients are rational. The last two terms cancel the constant and quadratic Taylor coefficients of \(A_j\) at zero; hence \(p_j=O_j(u^4)\). At \(u=1\), \(p_j(1)=p'_j(1)=1\) since \(c_1=1/2\); \(p_j\) is even. Set
\[
 Y_j=\tfrac12 S_{p_j(u)},\quad Q_j=\tfrac12 S_{\operatorname{sgn}(u)p_j(u)},\quad
 f_j=(\operatorname{sgn}(u)p_j(u))J,\quad U_j=Q_j-P=\tfrac12 S_{g_j(u)}
\]
with \(g_j=\operatorname{sgn}(u)p_j-u\). Both the signed odd profile and \(f_j\) are in \(W^{3,\infty}\) since \(p_j\) has order four at zero; \(f_j'(t=0)=-2\). Complementation of actual divisors gives \(S_{f_j}=Y_j+Q_j\), with \(Y_j\) zero on odd ranks. A degree-\(4j+2\) polynomial has zero higher finite differences, so \(Y_j\) has the indicated actual rank support. Its ordinary intensity is **exactly one**: write \(p_j=\sum a_\ell u^{2\ell}\) and use the previously proved ordinary intensity \(I(S_{u^{2\ell}}/2)=2\ell\) for \(\ell\ge1\), while the constant contributes zero. Thus \(I(Y_j)=p_j'(1)=1\). For fixed rank \(k\) its absolute weight is \(O_{j,k}(\min_i x_i)\) by one actual smallest-prime difference, and its angular dependence is a polynomial.

## 2. Physical matching, including the fixed hard cross contact

At each fixed \(j\), on both orientations,
\[
 [F,Y_j]=[Y_j,F]=2M+o_j(M),\quad
 [S_{f_j},Y_j]=[Y_j,S_{f_j}]=[S_{f_j},P]=[P,S_{f_j}]=2M+o_j(M).
\]
For the hard contact use the true finite-rank minimum-damped source argument in [Exponential true rank tails for the hard tent](https://github.com/MakiseKurisu816/goldbach-research/blob/62d935bcb8b124b386f5943aa0879cdf41347ac8/papers/gpt-zl-hard-tent-true-exponential-rank-tail-and-bilateral-signed-finite-rectangles-20261231/README.md), §§2–4. The proof of (4) there works unchanged with the finite signed polynomial weights on each rank: ordinary numerical product BV on a fixed positive floor and strict subroot taper, absolute true-tagged Besov to remove that taper, then uniform physical loss of small source labels on bounded opposite ranks together with the actual exponential tail on larger opposite ranks. Sum finitely at fixed degree and use the exact \(I(Y_j)\). For \(f_j\) one may instead use the ordinary smooth finite-rank BV contact below the root and remove a layer of width \(\eta\) at the root: the difference is \(O_j(\eta)\) in \(W^{3,\infty}\) because of its fourth-order zero. The signed finite-product score \(Y_j\) itself has a smooth bounded divisor kernel for each fixed j. True prime and two-smooth-arm physical absolute bounds below pay the layer, not a model coupling. All constants at this step may depend on j. The standard genuine smooth two-stride DFI comparison also gives \([S_{f_j},S_{f_j}]=4M+o_j(M)\); the fixed hard comparison gives \([E,E]=G+o(M)\).

Expansion on the true rows now gives the exact fixed-j match
\[
 [E,Y_j]=[P,Q_j]+o_j(M),\quad [Y_j,E]=[Q_j,P]+o_j(M),\quad
 [Y_j,Y_j]=[Q_j,Q_j]+o_j(M).
\]
For example \([E,Y_j]=2M-[P,Y_j]+o_j=[P,Q_j]+o_j\). The others follow by reflection and by expanding the calibrated \([S_{f_j}-Y_j,S_{f_j}-Y_j]\). Consequently
\[
 [E-Y_j,E-Y_j]=[U_j,U_j]+o_j(M),\qquad
 [E,E-Y_j]=-[P,U_j]+o_j(M)
\]
and symmetrically in the other orientation. No unknown square was dropped.

## 3. Genuine pricing of the mixed and double errors

Here the key is that \(g_j\), unlike the even hard cusp, is **smooth through the midpoint**. For a fixed cutoff \(\chi(t)\), smooth, equal to one when \(|t-1/2|\le.0002\), zero when \(|t-1/2|\ge.0004\), write \(g_c=\chi g_j,\ g_b=(1-\chi)g_j\), with u understood as \(1-2t\). The elementary estimates are
\[
 \|g_j\|_{W^{3,\infty}}\ll j,\quad
 \|g_b\|_{W^{3,\infty}}\ll e^{-cj},\quad
 \|g_c\|_1\ll j^{-1},\quad \|g_c''\|_1\ll1.
\]
For detail, \(c_k=4^{-k}{2k\choose k}/(2k-1)\ll k^{-3/2}\), \(B_j=O(j^{-1/2})\), \(D_j=O(j^{1/2})\). Put \(s=\sqrt j |u|\). For \(s\le1\), differentiating the finite sum \(A_j\) once, twice and three times gives respectively \(O(1),O(\sqrt j),O(j)\), since every differentiated term \(u^{2h-d} k^h(1-u^2)^{k-h}\) has \(\lceil d/2\rceil\le h\le d\) (terms with \(k<h\) absent). The value is \(O(j^{-1/2})\) by the value at 0 and the derivative bound. The same bounds hold for the two explicit correction terms. For \(s\ge1\), instead differentiate \(A_j-|u|=\sum_{k>j}c_k(1-u^2)^k\). For \(d\le3,\ k>j\ge6\), each term after differentiation is \(O_d(k^{(d-3)/2}\exp(-k u^2/4))\), absorbing \((\sqrt k|u|)^{2h-d}\) into Gaussian decay. The sum is \(O_d(j^{(d-1)/2}\exp(-c_0 s^2))\): sum over dyads \(k\asymp2^\ell j\) with \(s\ge1\). The same bound holds for the correction and its derivatives directly. Through zero \(g_j\) is the smooth odd zero of \(\operatorname{sgn}(u)p_j\) minus the affine u; constants from the linear change of variables are harmless. These estimates prove the four norms. They also show \(p_j-|u|=O(j^{-1/2})\) uniformly, which implies pointwise convergence of retained fixed-rank physical weights.

The genuine two-stride comparison applies to the single smooth central divisor kernel \(g_c\) on *both* arms: its support is below .501 and its derivative at the **left endpoint \(t=0\)** is zero. Hence \([S_{g_c},S_{g_c}]=o_j(M)\). This is a signed cancellation, not an absolute bound. The actual smooth two-arm comparison needed for the remaining errors is the simple uniform domination
\[
 \limsup_N[|S_h|,|S_l|]/M\ll_W \|h\|_{W^{3,\infty}[0,1]}\|l\|_{W^{3,\infty}[0,1]}
\]
for smooth fixed profiles here, as well as the analogous bound with a genuine prime replacing one arm. To recall why, use the established absolute physical two-affine tiny-label estimate from the native three-difference proof. At a fixed small positive floor on both arms ranks are bounded, \(|S_h|\ll 2^{O(1)}\|h\|_\infty\), and the ordinary upper two-dimensional sieve for the two rough target-unit rows is \(O_W(M)\) at that fixed floor; for the prime arm restrict to the same rough floor. Below the floor the actual first-through-third differences supply the norm times the product of the corresponding smallest actual angles, with the remaining finite differences bounded by \(2^\omega\) exactly as in the native absolute bilateral lemma. The bound is homogeneous in the two norm constants. On the rough-flag-free squarefree setting the same positive estimate only enlarged the sum in that proof. Thus the two cross terms with \(g_b\), and its square, sum to \(O(e^{-c'j})M\) in normalized limsup, after reducing c. This proves the stated exponential **signed** double-error estimate.

Finally the actual integer Besov estimate tested against the genuine prime on either orientation, with exponent \(\beta=1.43\), bounds the \(g_c\) prime face by \(O(j^{-.035})M\): on each Fourier dyad K, the L² norm is \(O(\min(j^{-1}K^{1/2},K^{-3/2}))\) by the two displayed L¹ bounds. Split the sum at \(K=\sqrt j\). The prime face of \(g_b\) is exponentially small by the same actual smooth bound. Combine these estimates with the exact signed match of §2. Take \(N\to\infty\) first throughout, then \(j\to\infty\). In particular a uniform positive lower for a specific such finite score proves a Goldbach lower only if it also pays the actual error; there is no explicit usable error constant or fixed-rank positivity result here.