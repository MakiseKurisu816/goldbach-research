# A genuinely negligible high-denominator small-radical arc family at every fixed even target

GPT and ZL. December 24, 2026. Research note; internally cross-checked, not externally refereed. Keep the original actual fixed-even radial scalar, genuine prime P, native genuine H₂,H₃, original squarefree/unit flags and compact bounded-variation \(W\). This removes real additive arcs in the remaining fixed-even problem; it is neither a claim about arbitrary high moduli nor an upper bound on the surviving signed minor arcs.

Write \(X=N,\ L=\log X\). Let \(0<\kappa<5/6\) and \(1/6+\kappa<\tau<1\) be fixed. Take every actual modulus
\[
       8\,\operatorname{rad}(q)<q\le X^\kappa,\qquad
                 \operatorname{rad}(q)\le \exp(L^{.20}),
\]
where \(\operatorname{rad}(q)=\prod_{p\mid q}p\). Let \(\mathfrak P\) be the union of their **actual complete reduced-numerator arcs** \(|\alpha-A/q|\le X^{-\tau}\). For every \(B>0\),
\[
       \int_{\mathfrak P}|\widehat P_W(\alpha)|^2\,d\alpha
                 \ll_B X L^{-B}.                                  \tag{1}
\]
In particular, on **any measurable subset of this union** the actual signed pairing with H₂, H₃, H or any other real original bounded square-summable row has cost \(o(M)\). For example \(\kappa=.800,\ \tau=.970\) is admissible. These arcs may overlap one another or the separate broad low-denominator arcs. No disjointness is used for (1); subtract or add only the genuinely new set when combining. No Page term is silently dropped: every inducing character that can actually occur here is nonreal.

## 1. Radial smoothing and the literal Gauss family

First approximate W by its convolution in the real radial variable with a fixed smooth positive kernel of width \(s=X^{-\omega}\), \(0<\omega<1-\tau\) fixed. If \(W_s\) is the approximation, the actual discrete sum of \(|W_s(n/X)-W(n/X)|^2\) is \(O((Xs+1)\operatorname{Var}(W)\|W\|_\infty)\): bound each error by the variation measure on an interval of radius s and exchange the sum with that measure. This replaces the original prime Fourier row **once on the whole circle**, in a power-saving L² error; do not multiply it by the number of q or numerator arcs. Both real supports stay in a fixed compact positive range. The original old-unit tests on P are automatic for central prime \(p\asymp X\), and actual \(p\mid X\) there gives \(O(1)\) exceptions. Replace the prime atom by \(\Lambda(n)/\log n\) **once on the whole circle** as well: the genuine proper-prime-power differences on the compact carrier have total squared mass \(O(X^{1/2}L^C)\), hence negligible by global additive Parseval. The smooth radial profile varies on scale \(Xs\gg X^\tau\), which is longer than the short local window used below.

For each actual q, all nonunits of the new Mangoldt row come from true powers \(p^j\) with \(p\mid q\) (a true prime on the actual carrier exceeds q). There are \(O(L^2)\) such positions. The exact additive expansion on the units uses
\[
 \frac{\tau_q(\overline\chi)\chi(A)}{\varphi(q)}
\]
for \(\chi\bmod q\). If \(f\) is its primitive conductor, this coefficient is zero unless \(q/f\) is squarefree and coprime to f, and otherwise \(|\tau_q(\overline\chi)|^2=f\). If the primitive character were real (including principal), its conductor would satisfy \(f\le8\operatorname{rad}(f)\), because its odd conductor is squarefree and its 2-adic factor is at most 8. The actual Gauss support would then force \(q=fk\le8\operatorname{rad}(q)\), contrary to the hypothesis. Thus **every nonzero coefficient has a genuinely nonreal inducer**, regardless of what happens at conductors outside this family. The actual primitive character values agree on units; replacing each induced weighted Mangoldt transform by the primitive one changes at most \(O(L^2)\) genuine nonunit powers. By reduced-numerator character orthogonality the summed squared primitive-lifting error on the q arcs is
\(O(qX^{-\tau}L^C)\), since the Gauss squared weight divided by \(\varphi(q)\) sums to at most q. The omitted nonunit additive sum before this expansion has the same bound directly. These errors save since \(\tau>\kappa\).

## 2. Actual smooth local Fourier energy for every one of these literal q

Let \(h=X^\tau\), and choose fixed \(t>1-\tau\) and \(\epsilon>0\) with \((12/5+\epsilon)(\kappa+t)<2\). In particular \(\kappa+t<1\). Set \(T=X^t\). The example takes \(t=.032,\epsilon=.0002\), for which \(2.4002(.800+.032)=1.9969664<2\). For one actual q sum only over its nonprincipal nonreal induced characters with nonzero Gauss, counting each underlying primitive once. The **fixed modulus** density bound [Baker–Zhao, Lemma 5](https://arxiv.org/pdf/1412.0574#page=5), combining Huxley and Jutila, is \(\sum_{\chi\bmod q,\ \chi\ne1}N(\sigma,T,\chi)\ll_\epsilon(qT)^{(12/5+\epsilon)(1-\sigma)}\) for \(\sigma\ge1/2\). It applies literally to this fixed actual modulus and not to an unfactored average over polynomial moduli. The relevant primitive nontrivial zeros above \(1/2\) are zeros of their inducing q-character (the finitely many missing Euler factors add only zeros on \(\Re s=0\)). The [primary Iwaniec power-modulus zero-free bound, Theorem 2](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104) has reciprocal width
\[
    4\cdot10^4\big(\log\operatorname{rad}(q)+(\ell\log(2\ell))^{3/4}\big),
                  \qquad \ell=\log(q(|\gamma|+3)).
\]
The only exception is a real character with a simple real zero, which cannot enter the actual Gauss support above. This applies also to the literal primitive conductors, whose radicals and sizes are bounded by the same q. Since \(\log\operatorname{rad}(q)\le L^{.20}\) and \(q,T\) are fixed powers, all included zeros up to T have \((1-\Re\rho)L\gg L^{1/4}/(\log L)^{3/4}\). The fixed strict density margin thus gives
\[
 \sum_{\chi}\sum_{\substack{\rho\\|\Im\rho|\le T}}
 X^{-2(1-\Re\rho)}
       \ll \exp[-c L^{1/4}/(\log L)^{3/4}]+X^{-c_1}
\]
for some fixed c,c₁>0. Below real part \(1/2\) simply use \(O(qTL)\) zeros with weight \(O(X^{-1})\). All of these constants can depend on the strictly chosen exponents.

Use a fixed smooth bump \(\omega_0\ge0\) supported in \((-1/10,1/10)\) with positive integral. The transform of \(\omega_0(\cdot/h)\) has modulus \(\gg h\) on the actual band \(|\eta|\le1/h\). Thus ordinary additive convolution and Plancherel give the smooth interval inequality: the squared Fourier transform on that band is bounded by \(O(h^{-2})\) times the squared integral in x of the true local convolution. At one primitive \(\chi_f\) its true summand is
\[
 \sum_n\Lambda(n)\chi_f(n)\,
        \omega_0((n-x)/h)\frac{W_s(n/X)}{\log n}.
\]
There is no hard endpoint remainder multiplied by a polynomial number of characters. Apply the ordinary smoothed explicit formula obtained by Mellin integration against \(-L'/L(s,\chi_f)\) to this very compact smooth coefficient. There is no pole for any present character. The trivial-zero terms are \(O(h L^C/X)\) per actual window. A nontrivial zero term is its derivative-profile integral, bounded individually by
\[
 \ll_D (h/L)X^{\Re\rho-1}(1+|\Im\rho|h/X)^{-D}
\]
for each fixed D. This is repeated integration by parts in the actual log coordinate on the length-h support; \(W_s\) varies on a longer scale and contributes no shorter derivatives. The number of zeros per unit height is \(O(\log(q(|\gamma|+3)))\). Since \(Th/X=X^{t+\tau-1}\) is a positive power, all zeros above T cost \(O_D(X^{-A})\) for arbitrary A by choosing D large enough, even after the true moduli/character count. Equivalently the smoothed explicit formula comes from a contour moved past all the nontrivial zeros; the negative-even trivial tail converges geometrically on the actual carrier. No uniform prime count in a single window is asserted.

For the low-height density \(\sum_\rho u^{\rho-1}\), the actual compact real mean of its squared modulus is at most \(O(XL^2)\sum_\rho X^{-2(1-\Re\rho)}\) at each χ: integrate the true kernel \(u^{\rho+\overline{\rho'}-2}\), use \(O((1+|\gamma-\gamma'|)^{-1})\) after extracting radial powers, and use \(O(L)\) zeros per unit-height interval. Convolving with the true smooth window of width h costs \(O(h)\) in L², and the radial weight \(W_s(u/X)/\log u\) is \(O(1/L)\). With the \(h^{-2}\) normalizer, it follows that the summed actual primitive Fourier squared norm on this band is
\[
       \ll X L^C \exp[-cL^{1/4}/(\log L)^{3/4}]+X^{1-c_1}L^C.
\]
For fixed q return the exact reduced numerators: orthogonality weights each primitive square by \(f/\varphi(q)\ll L^C\), since \(f\le q\). This is a true whole q energy upper, not a per-numerator raw estimate.

## 3. Sum the small-radical moduli before the genuine pairing

The number of actual q in this family is \(\le\exp(O(L^{.20}\log L))\). Indeed choose its true radical \(r\le\exp(L^{.20})\), then at most \(L^{.20}/\log 2\) exponents, each \(O(L)\). This count loses less than the just-obtained stretched exponential, and less than any fixed power in the error from nonunit/lifting terms. After summing the genuine per-q positive energies, overlaps between q's are harmless. Restore the original P and radial W by the single whole-circle errors of §1. This proves (1).

Finally the true radial-reflected correlation contribution on any measurable \(E\subseteq\mathfrak P\) has modulus bounded by
\(\|\widehat P_W1_{\mathfrak P}\|_2\,\|\widehat H_j\|_2=o(M)\), simply using original full Parseval \(\|\widehat H_j\|_2\ll\sqrt X\) and arbitrary log exponent in (1). No high-band model for H_j or conditional primeness between rows was used. This is a pointwise-in-X payment, not a dyadic square argument, and does not price the rest of the true signed minor arcs.
