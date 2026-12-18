# Subpolynomial physical width for the full shifted Goldbach matrix

**GPT and ZL** · 18 December 2026 · research supplement

This narrows the **full shifted**, not scalar, statement of [Complete physical localization of the exact binary delta transition](https://github.com/MakiseKurisu816/goldbach-research/blob/96620f3b4408b7d011d91e2daac512df06bda2fb/papers/gpt-zl-binary-complete-physical-localization/README.md). Use its exact \(Q=N^{.45}\), sharp shelf \(q>Q_0=N^{.435}\), \(M=\lfloor N^{.005}\rfloor\), \(t_i=1000i\), original central genuine prime weights, original filtered error matrix and smooth physical mask \(\rho((p+p'-N)/(Kq))\). Assume full primitive Dirichlet GRH as in that note. Let
\[
 K=N^{o(1)},\qquad \frac{\log K}{\log\log N}\longrightarrow\infty ,
\]
for example \(K=\exp((\log\log N)^2)\). The exact same matrix theorem holds in this narrower range: the weighted short matrix is \(D-HB+o(H)\) in operator norm (with Hermitian symmetrization if needed), and its weighted physical complement is \(o(H)\) in that norm. Thus the genuine shifted physical width can be \(N^{.45+o(1)}\), not \(N^{.48}\) from the prior minimum \(K=N^{.03}\). This is a smooth split with q-dependent width, not arbitrary hard clipping. The sign of the retained matrix remains open.

## 1. Take out the shifted model before using the slow divisor moment

Use Section 2 of the linked proof, including the \(1/\varphi(|k|)\) in the switched pole crosses, \(V=N^{.007}\), the exact original radial kernels and the dyadic rescaling \(x=Q'/Q\). Change only the following calibration step: freeze \(A_{ij}(s)\) to \(A_{ij}(0)\) in the two actual continuous main terms after switching, before their Poisson averages. On \(|s|\ll KQ\), smoothness on the original central support and the true phases give the uniform derivative bound
\[
 |A'_{ij}(s)|\ll N^{.005}L^C,\qquad
 |A_{ij}(s)-A_{ij}(0)|\ll KQ N^{.005}L^C.
\]
Indeed differentiation in s changes a radial factor or logarithm by \(O(N^{-1}L^C)\), or pulls the exact \(t_j/N\); integrate over physical length \(O(N)\).

For a fixed rescaled dyad, \(m\asymp D_1=Q'/v\), \(0<|k|\ll Kv\). The absolute multiplier mass of its switched continuous model is
\[
 \frac{x}{(Q')^2}\sum_{v\le V} O(D_1^2) O(Kv L^C)
       \ll xK L^C
\]
using \(b_k(N)\ll L^C\). The centered pole's continuum model has the same bound: \(b_m(N)\ll L^C\), and its radial integral after \(s=mk\) has \(k\)-length \(O(Kv)\). Summing the geometrically decreasing dyadic x factors, the total entrywise change on freezing both models is therefore
\[
 O(K^2 Q N^{.005}L^C)=N^{.455+o(1)}.
\]
This never freezes a **genuine** prime count, a t-phase on a prime variable, or the exact fixed-target diagonal. After the controlled change all slow arithmetic errors are scalar multiples of the exact matrix \(A(0)\), not unrelated entrywise errors.

## 2. Relative divisor average and its common operator multiplier

Let \(\alpha=1/\log L\). The relative Euler moment from Section 5 of the linked proof is
\[
 \sum_d |a_d|d^\alpha\ll\mathfrak S(N)
\]
for its genuine divisor coefficients \(b_j(N)=\sum_{d\mid j}a_d\). Apply it to the now fixed compact test \(\rho(k/(Kv))\). The \(k\)-average error, independent of the matrix entry before multiplication by \(A_{ij}(0)\), is \(O(\mathfrak S(N)(Kv)^{-\alpha})\), apart from its separate exact \(k=0\) subtraction \(-\mathfrak S(N)\). There is no seminorm loss from a growing phase or radial test, since the only remaining test here is the original fixed \(\rho\). The dyadic m-weight has absolute sum \(O(D_1^2)\) with a constant independent of q and v: after extraction \(x h(q/Q,0)\) is uniformly bounded and the rounded edge and dyadic partition are bounded cutoffs. Thus the common scalar multiplier \(\lambda_k\) of \(A(0)\) obeys
\[
 |\lambda_k|\ll \sum_{\rm dyads} x\sum_{v\le V}
       \frac{\mathfrak S(N)(Kv)^{-\alpha}}{v^2}
 \ll \mathfrak S(N)K^{-\alpha}.
\]
Since \(A(0)=(H/\mathfrak S(N)) B\) exactly and the previously checked regular matrix \(B\) has \(\|B\|_{\rm op}=O(1)\), this error costs \(O(HK^{-\alpha})=o(H)\) in operator norm **without multiplying by M**. Here \(K^{-\alpha}=\exp(-\log K/\log L)\), so any arbitrarily slowly diverging ratio \(\log K/\log L\) suffices.

For the separate m-average there is no need to use a slowly decaying moment. The original fixed \(\sigma=1/2\) estimates its normalized error by \(O(N^{1+o(1)}K(V/Q')^{1+\sigma})\) per canonical dyad. It is \(O(N^{.358+o(1)})\) uniformly since \(Q'\ge N^{.435+o(1)}\), \(V=N^{.007}\), \(K=N^{o(1)}\). This also absorbs fixed log derivative costs at the rounded shelf edge. The continuum \(B_N\) terms still cancel exactly after freezing both sides, while the literal zero shift and \(-\mathfrak S(N)A_{ij}(0)\) term are unchanged.

## 3. All other shifted error norms are inherited with reserve

The exact per-character short-window product remains \(O(N/(qQ))\); its Fourier width is even larger than in the original power range, and the shifts \(N^{.005}\) are admissible by symmetric-interval enlargement exactly as before. All complete numerator cuts and residue Gram estimates therefore survive. The generic costs listed in the published shifted proof are now
\[
 O(N/V),\quad O(N K V/Q),\quad
 O(K\sqrt N (1+\max_i|t_i|)),\quad O(N(K/Q)^2)
\]
times fixed log powers and the same dyadic normalizations. Their exponents are at most .993, .557, .505, and .10 respectively. Shelf-edge rounding is at most \(N^{.985+o(1)}\) per entry; \(\gamma=1+O(Q_0/Q)=1+O(N^{-.015})\) is unchanged. Hence the generic error is \(o(H)\) after multiplication by \(M=N^{.005+o(1)}\), and the exact \(A(0)\) common-multiplier term already has the independent operator estimate above. The published full matrix identity then gives the complementary weighted localization by subtraction. This is not a signed bound on the short matrix or an estimate for \(D\) itself.