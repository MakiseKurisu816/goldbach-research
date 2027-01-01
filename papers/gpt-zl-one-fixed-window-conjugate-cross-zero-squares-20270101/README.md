# A fixed smooth central window for the entire coherent cross-zero matrix

GPT and ZL · January 1, 2027. This gives an arbitrarily accurate one-sided sign for a specified genuine subcomponent, not a minor-arc lower bound or a proof of Goldbach.

## 1. The window lemma

Given \(0<\tau<.02\), choose an integer \(m\ge 1/\tau\), an even nonnegative \(\phi\in C_c^\infty((-1,1))\) of integral one and numbers \(0<\delta _1<\tau/10,\;0<\delta_{k+1}<\tau^3\delta_k^2/2\). Put
\[
 W(x)={1\over m}\sum_{k=1}^m {\phi((x-1/2)/\delta_k)\over\delta_k}.
\]
This is ONE smooth nonnegative compactly central function of integral one, chosen before \(N\), before any characters and before any zero ordinates. It has no claimed uniform derivative bound as \(\tau\downarrow0\). For an arbitrary finite multiset \(s_i=\beta_i+i\gamma_i\), \(.8\le\beta_i\le1,\ \gamma_i\in\mathbb R\), arbitrary complex \(c_i\), let \(F(x)=\sum_i c_i x^{s_i-1}\). Then
\[
 \int W(x)F(x)\overline{F(1-x)}\,dx =
 {1\over m}\sum_{k=1}^m
  \left|\sum_{|\gamma_i|\delta_k\le\tau}c_i 2^{1-s_i}\right|^2
 + O_\phi\!\left((\tau+2/m)(\sum_i|c_i|)^2\right).                 \tag{1}
\]
The integral is real by the symmetry of \(W\). This is NOT an exact positive-semidefinite claim for the reflection operator.

Proof. At scale \(\delta\), call a height low when \(|\gamma|\delta\le\tau\), high when \(|\gamma|\delta^2\ge\tau^{-2}\), and intermediate otherwise. A low factor \(x^{s-1}\) differs from its midpoint value by \(O(\tau)\) throughout the support, uniformly in \(s\); here \(\delta\le\tau\) also pays the real variation. For a pair with a high height, use the phase \(\gamma_i\log x-\gamma_j\log(1-x)\) on the rescaled interval \(x=1/2+\delta t\). In case the ordinates have equal signs (including zero), the derivative has size \(\gg\delta\max(|\gamma_i|,|\gamma_j|)\); it is monotone on a bounded number of subintervals by the explicit rational formula for the second derivative. With opposite signs the second derivative has size \(\gg\delta^2\max(|\gamma_i|,|\gamma_j|)\). The first or second derivative test gives \(O_\phi(\tau)\); the compact amplitudes in \(t\) have uniformly bounded variation including their real powers. Each fixed ordinate is intermediate at most at one scale, since the intervals \((\tau/\delta_k,\tau^{-2}/\delta_k^2)\) are disjoint. Thus a given pair has at most two problematic scales, at each bounded absolutely by a fixed constant. Low-low terms on all other scales yield the displayed midpoint sums. Summing with \(|c_i c_j|\) proves (1).

For the genuine Poisson-smoothed grid kernel the other variable is \(y=1-x-z/J\), with \(J=N^{.01}\), and there is a smooth receiving cutoff \(w(y)=1\) on a neighborhood of the reflection of the support, \(w\) compactly central. The same expansion (1) with \(\int\widehat\psi(z)\,dz=\psi(0)=1\) holds up to \(O_{\phi,\psi}((\tau+2/m)(\sum |c_i|)^2)+o_{\tau,W}((\sum|c_i|)^2)\), interpreted as the displayed square main term with this error. Indeed trim to \(|z|\le J^{1/2}\), costing \(o(1)(\sum|c_i|)^2\) by the two compact radial masks and the Schwartz tail. A high pair has the identical derivative alternatives with \(1-x-z/J\) in the denominators; the bound is uniform there. Low heights are bounded by the fixed number \(\tau/\delta_m\), so moving \(y\) by \(O(J^{-1/2})\) costs \(o_{\tau,W}(1)\), uniformly. Intermediate pairs are counted as before. This avoids incorrectly approximating \(y\) by \(1-x\) at growing heights.

## 2. Application on a true fixed-power rational-window packet

Use the fixed-power true-grid packet and its compact-gap refinement [Round 37, §§1, 3](https://github.com/MakiseKurisu816/goldbach-research/blob/dd20c68b8e369e935f103d5a8612670718dc5fc9/notes/fixed-even-half-step-fixed-gap-compact-conjugate-diagonal-sign-20270101.md); all changes here are to its surviving continuous zero components, not to an integer count or a formal free coupling. The original physical target masks, numerical modulus extension and Poisson sampling with \(\psi(0)=1\) are as there. Use \(D=N^{.405}, J=N^{.01}, H=N^{.015}\) and restrict each selected actual zero to \(b_i=L(1-\beta_i)\le K,\ |\gamma_i|\le H\), with \(K\) fixed and \(L=\log N\). Aggregate log-free zero density in the predecessor gives at most \(C_K\) indexed occurrences across all primitive characters, including multiplicities; no such uniform finite bound is assumed for all \(b_i>K\).

For each primitive nonprincipal \(\chi\) write
\[
 c_i=N^{\rho_i-1}=e^{-b_i+iL\gamma_i},\qquad
 \mathcal Q_\chi(W)={1\over m}\sum_{k=1}^m
       \left|\sum_{i\in\mathcal Z_{K,\chi}:\,|\gamma_i|\delta_k\le\tau}
           c_i\,2^{1-\rho_i}\right|^2 .
\]
Consider the full source-zero sum of \(\chi\), paired with receiver \(\bar\chi\). On the receiver retain, for every indexed zero \(j\) of \(\chi\), the \(\bar\rho_j\) prime occurrence and when the receiver has rank \(k\ge2\) the tuple whose every literal prime factor bears precisely that conjugate indexed occurrence \(j\). The SOURCE index \(i\) is arbitrary and is NOT required to be \(j\). Thus every \(i\ne j\) cross term with a coherent receiver participates. If a zero has multiplicity \(d\), exactly \(d\) fully coherent indexed tuples are retained among the \(d^k\) equal-value tuples at receiving rank \(k\); the rest are not claimed. Indexing is just the usual expansion with positive integer multiplicities and does not rely on a distinguished order.

There are three applications, none an identification with the moving subpower \(P-K_N\) high window:

* For the actual \(P\)-by-\(P\) double-zero packet, the factor multiplying the form (1) is \(+1\). In this case there is NO receiver coherence restriction: it is the entire pair of fixed-gap zero sums of the two conjugate primitive characters. Each single prime-zero density carries the original negative sign; their product is positive before the arithmetic coefficient. This is a projection of the true fixed-even prime-pair spectrum, not a sign for its complementary terms.
* For the *existing* fixed-floor \(R_U=w(P-U/I_g)\) of [the pure-semiprime comparator](https://github.com/MakiseKurisu816/goldbach-research/blob/3c419a4456e89478cca40a642975893d483c3f79/notes/fixed-even-pure-semiprime-chen-angular-spectral-comparator-20270101.md), the factor is \(+2\): each receiver prime occurrence has sign minus and the same indexed occurrence on both actual semiprime labels has sign plus in \(U/I_g\). Its density is exactly the unit angular mass times \((Ny)^{\bar\rho_j-1}/\log(Ny)\), since the pointwise product of the two powers depends only on their product. Subtraction gives minus two; multiplying the negative source zero gives plus two. The fixed central \(W\) here is one of the admissible choices for the same physical Chen tariff of this comparator, not a change of receiver.
* For the existing fixed-floor half-step \(B=R(c-H_0)\) in Round 37, the factor instead is \(-C_{\rm par}\), \(C_{\rm par}=I(\mu B)>0\), from the signed sums of the actual ranks; the compact radial variation is \(O_K(1/L)\) as there. Only coherent tuples of every receiving rank enter.

Specifically for the full numerical modulus interval \(q\le D\), the signed leading contribution summed over a set \(\mathcal C\) of such primitive characters is
\[
 {N\over L^2} \;h\sum_{\chi\in\mathcal C} A_\chi(N;D)\,
                         \mathcal Q_\chi(W)+O(\varepsilon M)+o_{K,\varepsilon}(M),
 \qquad M={\mathfrak S(N)N\over L^2},                              \tag{2}
\]
where \(h=1,2,-C_{\rm par}\) respectively and
\[
 A_\chi=\chi(-1){r c_r(N)\over\varphi(r)^2}
      \sum_{\substack{s\le D/r\\(s,r)=1}}
              {\mu^2(s)c_s(N)\over\varphi(s)^2},\qquad
 r=\operatorname{cond}(\chi).
\]
Here \(c_d(N)\) is the Ramanujan sum. To obtain any preassigned \(\varepsilon>0\) choose \(\tau=\tau(K,\varepsilon,\phi,\psi,h)\) sufficiently small, and \(m\ge1/\tau\). The density bound and the predecessor's \(|A_\chi|\ll\mathfrak S(N)\) let us pay the universal menu error using \(\sum_\chi(\sum_{i\in\mathcal Z_{K,\chi}}|c_i|)^2\le C_K^2\). Errors from replacing \(\log(Nx),\log(Ny)\) by \(L\) and central angular integrals by their values at radial log one are \(o_{K,W}(M)\). The already justified nonunit and nonzero-alias errors are not newly estimated by the window lemma.

The truncated \(s\) factor is strictly positive by the true target/non-target split and \(\exp(\pi^2/24)-1<1\) bound in Round 37. Hence ALL coherent terms in the favorable class \(\{h\chi(-1)c_r(N)\ge0\}\) together have real lower bound \(-\varepsilon M+o_{K,\varepsilon}(M)\); the other sign gives the analogous upper. The theorem does not assert an exact zero error at any one \(\varepsilon\)-independent weight. For the actual minor of \(R_U\), use the annulus \(D_0<q\le D\) in Round 37 §3. On its no-original-retained-exception branch and any fixed height cut, all fixed-gap surviving conductors exceed \(D_0\), so the same full \(s\) coefficient applies. This remains valid with the polynomial height cutoff used above up to \(O(\varepsilon M)\): any potentially remaining \(r\le D_0\) must have height exceeding *any fixed constant* (by the fixed-height zero-free result); for this fixed \(W\), every such pair containing that high ordinate has radial cost \(o_{K,W}(M)\) after taking the fixed-height cutoff to infinity, by the predecessor's uniform \(O_W((1+\max|\gamma|)^{-1/2})\) estimate for a coherent pair. The sharp annular coefficient is bounded by \(O(\mathfrak S(N))\) also before this removal (difference of two full-prefix upper bounds). There is no inference that a truncated cofactor SUM DIFFERENCE is positive when \(r\le D_0\). Fixed \(K,\varepsilon,W\) precede the even-\(N\) limit; no global tail with \(K\to\infty\) is small by this reasoning.

## 3. An exact arithmetic clarification and the missing tuples

If only \(q\mid N,\ q\le D\) are retained, the complete numerical unit-numerator sum is zero unless the two induced characters are conjugate (ordinary character orthogonality since the target phase is one). At exact conjugate, the induced Gauss factors vanish unless \(q=rs\) with \((r,s)=1,\ \mu^2(s)=1\). The combined arithmetic coefficient is
\[
 {\bf1}_{r\mid N}\chi(-1){r\over\varphi(r)}
     \sum_{\substack{s\mid N,\ s\le D/r\\(s,r)=1}}{\mu^2(s)\over\varphi(s)}.
\]
Its absolute value is \(\ll\mathfrak S(N)\) uniformly: extend the sum to its target-prime Euler product, use \(r/\varphi(r)=\prod_{p\mid r}(1-1/p)^{-1}\), and compare \(\prod_{p\mid N}(1-1/p)^{-1}\) with the usual even-target singular series. In the prime-prime case (2) on these windows is thus entirely a *difference* of an even-character and an odd-character nonnegative squared bank for the nonprincipal/nonprincipal fixed-gap part, up to the stated error; no nonconjugate double-zero terms are omitted *on this divisor subfamily*. One must not infer that the even bank dominates the odd bank. Principal/pole terms, gaps beyond \(K\), and frequencies not in these windows are not included.

For the semiprime comparator the missing near-coincident receiver tuples cannot simply be priced by the sign of the diagonal. To see the obstruction algebraically (NOT an assertion that any such zeros exist), take two conjugate-family simple occurrences of equal gap \(b\), with frequencies \(\gamma_0\pm a/L\). Set \(\gamma_0=0\) for the formal example. The dimensionless leading product of the full two-occurrence source with the full rank-one plus rank-two comparator receiver, after removing the positive factor \(e^{-2b}\), is
\[
 (2\cos a)\left(2\cos a+4\int \cos(at)\cos(a(1-t))\,d\nu_g(t)\right),
\]
where \(d\nu_g\) is the normalized positive angular measure for \(U\). The radial factors tend uniformly to one on any fixed central support: they do not resolve a gap \(2a/L\). At \(a=\pi/2\) the integral is strictly positive because \(0<t<1\); by continuity the product is strictly NEGATIVE just to the right of \(\pi/2\). Thus sign control of all coherences does not furnish the sign of the entire genuine semiprime tuple family without additional arithmetic information about zeros. Nonconjugate primitive pairs off the divisor subfamily, larger gaps, principal components not covered by the selected statistic, and the rest of the actual minor remain unbounded here. In particular there is no new pointwise \(G>0\) estimate.