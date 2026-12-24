# Genuine complete polynomial prime–native arcs: only near-conjugate colours with bounded target defect survive

GPT and ZL. December 24, 2026. Research note; internally cross-checked, not externally refereed. This concerns the original fixed even \(N\), genuine \(P\) and \(H_j\) (\(j=2,3\)), compact central radial carrier \(W\), and the same scalar \(M\asymp N\mathfrak S(N)/L^2\), \(L=\log N\), as the native narrow-arc identity. Fix a smooth \(U\) equal to one on the reflected compact support of \(W\). Use \(e(t)=e^{2\pi it}\), Fourier signs \(+\) in both transforms, and outer \(e(-N\alpha)\). Define the actual arc union
\[
 {\cal A}(\mathcal Q)=\bigcup_{q\in\mathcal Q}\bigcup_{(A,q)=1}
 \{|\alpha-A/q|\le N^{-.99950}\},\qquad
 \mathcal Q\subseteq[1,N^{.03220}]\cap\mathbb Z .
\]
Allow any denominator subset, even \(N\)-dependent, but the **complete reduced numerator family and common band** for each included denominator. These arcs are disjoint. No arbitrary numerator subfamily is asserted.

**Result.** For every tolerance \(\varepsilon>0\), there are constants \(D_0,G_0,B\), independent of \(N,\mathcal Q\), such that the exact signed original integral on \({\cal A}(\mathcal Q)\), within \((\varepsilon+o(1))M\), is the following genuine finite sum:
\[
 \sum_{\chi,\psi}
   \left(\sum_{q\in\mathcal Q} A_q(\chi,\psi;N)\right)
   \int_{\mathbb R} P_\chi(u)\, H_{j,\psi}(N-u)\,du, \tag{1}
\]
restricted to \(d=[\operatorname{cond}\chi,\operatorname{cond}\psi]\) with
\[
 d/(d,N)\le B,\qquad \operatorname{cond}(\chi\psi)\mid d/(d,N). \tag{2}
\]
Pair terms with incompatible lifts are zero. Each primitive prime measure retains its literal pole if principal and **all its actual zeros** with \(L(1-\beta)\le D_0\), \(|\gamma|\le G_0\), with their exact signs and multiplicities. There are \(O_\varepsilon(1)\) such zeros in all conductors together. The named real Page zero, if any, is simply one of these actual modes. No uniform gap at high conductors is assumed. In (1) one may additionally drop every native zero tuple with spread of imaginary parts greater than \(L^{-1/2}\); this optional deletion is \(o(M)\). Formula (1) retains the original angular restrictions and depends on the actual \(N\), not on averaging even targets. It provides a finite reduction, not an upper or lower sign on retained nonprincipal pairs.

## 1. Actual primitive zeros and safe full smooth expansions

Write \(\kappa=.03220,\ \omega=.00050,\ T=N^{.001}\), and \(\xi=.15720\) below the native lower prime-factor angle \(a=.15733\). Use Matti Jutila, [On Linnik's Constant, Math. Scand. 41 (1977), p. 46, Theorem 1 (1.8)](https://journals.msp.org/mscand/article/download/1943/1942/1974#page=2): for \(4/5\le\sigma\le1,T\ge1\), the grand primitive density is \(\ll_\eta(Q^2T)^{(2+\eta)(1-\sigma)}\), with no logarithmic multiplier. This is the actual primary \(Q^2T\) formula, not a \(Q\)-only corollary. For \(.5\le\sigma\le.8\) use [Koukoulopoulos, Primes in Short Arithmetic Progressions, (1.2) on p. 2](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2), recording the Montgomery–Huxley grand exponent \(12/5+\eta\) with a fixed log power. For \(Q=N^\kappa\) the base has exponent .06540; \(2.001\cdot .06540=.1308654<\xi\) and \(2.401\cdot .06540=.1570254<\xi\). Below one half the individual zero count summed over primitive characters costs \(O(N^{.06540}L^C)\), beaten by \(N^{-\xi/2}\). Thus, summing multiplicities and writing \(S_\chi=\sum_{|\gamma|\le T}N^{-\xi(1-\beta)}\), 
\[
 \sum_\chi S_\chi\ll1,\qquad
 \sum_{\chi}\sum_{\substack{|\gamma|\le T\\L(1-\beta)>D_0}}
       N^{-\xi(1-\beta)}\ll e^{-cD_0}+N^{-c'}
 \tag{3}
\]
for fixed \(D_0\), with strict positive constants. Partial summation in \(s=(1-\sigma)L\) gives the first-tail estimate on the true near-one range; the middle and lower ranges are power-small. The count of zeros with \(L(1-\beta)\le D_0\) is \(O_{D_0}(1)\). The pole is handled separately, once, at conductor 1.

Here are explicit smoothing and actual-contact steps that precede (3)'s use in a Fourier integral.

* For the original fixed BV \(W\), positive log-fine mollification on scale \(L^{-K}\) changes the discrete squared radial norm by \(O(NL^{-K}+1)\) (integrate the variation across the true neighbourhood, then use boundedness). Smooth native floor/clipping on width \(L^{-K}\); for ordering it suffices to use the symmetric bounded score and count distinct ordered tuples with factor \(1/j!\). Any changed angle collar counts \(O(NL^{-K+C}+N^{1-\xi}L^C)\) actual tuples: freeze the other real factors, each possible changing variable is in a multiplicative interval of relative width \(O(L^{1-K})\), and the fixed cofactor is \(O(N^{1-\xi})\). The derivative of its own angle is bounded below by a constant divided by \(L\) in logarithmic coordinates on this floor collar. Clipped polynomial scores can equivalently be mollified with uniform error \(O(L^{-K})\) away from the floor. The angular total weights, scores, and sharp support stay bounded. Repeats and target contacts of the true native source are supported on \(O(N^{1-\xi+o(1)})\) integers; the old unit condition is automatic on true factors since \(Q_{\rm old}=N^{o(1)}\). All these changes cost \(o(M)\) on **any** arc subset by the single ordinary additive Parseval and Cauchy; take \(K\) large.
* In each now-smooth dyadic prime slot insert the auxiliary von Mangoldt measure divided by \(\log v\). The proper powers added in any slot occupy \(O(N^{1-\xi/2+o(1)})\) tuples: its dyadic scale \(P\gg N^\xi\) has \(O(P^{1/2}L^C)\) proper powers, and other coordinates with product \(O(N/P)\) have \(O((N/P)L^C)\) tuples. Pointwise multiplicity is at most \(N^{o(1)}\), also after all the other slots are similarly replaced (a slot value is one actual prime power). The same **one global Parseval** makes the change \(o(M)\); it is not paid once per rational. To expand the resulting actual sums on units modulo each genuine \(q\), drop the terms with a slot not coprime to \(q\), and restore their analogues on reducing its character to the inducing primitive character. For either step use the actual bases \(p\mid q\) and their at most \(O(L^2)\) total power choices \(p^v\) in each support. Each live choice is \(\gg N^\xi\), so there are \(O(N^{1-\xi}L^C)\) terms per \(q\) and character, including the residues in the dropped raw sum. Summing at most \(q\) Gauss coefficients bounded by 1 and integrating over total measure \(O(N^{2\kappa-1+\omega})\), even the trivial \(O(NL^C)\) other arm gives error \(O(N^{1-\xi+3\kappa+\omega}L^C)=o(M)\). This explicitly restores the genuine prime input globally and the rational-local auxiliary nonunits separately.
* On each smooth positive-power dyadic prime slot apply the smoothed explicit formula to \(\Lambda(v)\chi(v)\). Its genuine continuum replacement on the slot is 
\[
     \left(1_{\chi=1}-\sum_{|\gamma|\le T}v^{\rho-1}\right)\frac{dv}{\log v}.
\]
The formula follows by Mellin of the compact smooth test against \(-L'/L\), moving past the pole, nontrivial and trivial zeros. For each fixed \(J\), every required normalized derivative of the test is \(O_J(L^C(1+N^\omega)^J)\), uniformly in the other true slots: this is the actual additive phase with product \(\asymp N\) and the chosen log-fine smooth functions. In logarithmic coordinate, integration by parts \(J\) times against the imaginary part of the discarded zeros, followed by the individual local zero count \(O(\log(f(|t|+2)))\) per unit interval, gives \(O(P L^C N^{J\omega}T^{1-J})\) per slot. Trivial-zero/gamma contributions at positive-power scale are negligible (on a compact interval away from 1 the usual trivial-zero terms have absolute \(O(1)\) density of order \(v^{-1}\) or smaller). With fixed large \(J\), after summing the polynomial number of all arcs and inducing Gauss terms this is power-small. Replace variables successively, not by an absolute sum of the untruncated distributions. Divisor/dyadic counts cost log powers, while the already-replaced finite continuum slots have total variation \(O(P/L)\) by (3). All bounds are uniform in \(\mathcal Q,N\).

After the full finite continuum replacement, sum the dyadic partition and restore the **exact** continuum angular floor and scores. Its angular Jacobian at \(m=\prod v_i\), \(z_i=\log v_i/\log m\), is \((dm/\log m)\prod_i z_i^{-1}dz_1\cdots dz_{j-1}\), with \(z_j=1-\sum_{i<j}z_i\). The true floor keeps every \(z_i\) positive. The angular collar costs \(O(L^{-K})\) in this density; radial mollification costs \(O(L^{-K/2})\) in normalized continuum \(L^2\). These errors are summed by the exact Gauss bound below, not absolute post-lifting pointwise bounds. In particular the profiles are once again the original \(W,U\), native angular scores, and real angular domain.

## 2. Exact complete numerator Gauss sum and target-defect attenuation

For a primitive inducing \(\chi\) of conductor \(f\), set \(C_{q,\chi}(A)=\chi(A)\tau_q(\bar\chi)/\phi(q)\), with induced character in the Gauss sum and zero for an unavailable lift. For genuine units this is the exact Fourier expansion of \(e(An/q)\). For two colours put \(d=[f,g]\) and define
\[
 A_q(\chi,\psi;N)=\sum_{A\bmod q}^{*}
          e(-AN/q)C_{q,\chi}(A)C_{q,\psi}(A).
\]
Nonzero lifts require \(q=dk\) with \(k\) squarefree and coprime to \(d\); at \(p^r\Vert d,\ r\ge2\), both colours must have that same conductor exponent. The exterior magnitude is exactly \(|c_k(N)|/\phi(k)^2\), including the actual target prime factors. For the local \(p^r\Vert d\) factor set \(v=\min(v_p(N),r)\) and let \(s\) be the conductor exponent of the reduced product \(\chi\psi\) at \(p\).
If \(s>0\), write an actual reduced numerator as \(A=a+p^s b\); summing \(b\) first forces \(v=r-s<r\). The primitive Gauss magnitude is then \(p^{(r+v)/2}\). If \(s=0\), the local sum is Ramanujan: zero unless \(v\ge r-1\), bounded by \(p^{(r+v)/2}\) when \(v<r\), and exactly \(\phi(p^r)\) when \(v=r\). CRT units multiplying \(N\) in this calculation do not change \(v\). Thus every nonzero \(A_q\) forces the divisibility in (2), not just a bound on conductors.

The two local input Gauss factors have squared-product magnitude at most \(p^r\) before division by \(\phi(p^r)^2\). Dividing the resulting **local magnitude** by the genuine binary singular factor at \(p\) gives at most
\[
 1\ (v=r),\qquad
 \frac{p}{p-1}p^{-(r-v)/2}\ (0<v<r),\qquad
 \frac{p}{p-2}p^{-r/2}\ (v=0,\ p>2).
\]
For all \(p\ge11\) each is at most \(p^{-(r-v)/3}\), and the four smaller primes cost one absolute constant; \(p=2,v=0\) is impossible for the even target. Summing the actual exterior squarefree \(k\) majorant gives a bounded multiple of the remaining singular product: at \(p\mid N\) its Euler factor is exactly \(1+1/(p-1)\); off \(N\) its ratio to the local singular factor is \(1+O(p^{-2})\). Consequently
\[
 \sum_{q\in\mathcal Q}|A_q(\chi,\psi;N)|
 \ll\mathfrak S(N)\bigl(d/(d,N)\bigr)^{-1/3}. \tag{4}
\]
No log factor and no hidden target average. This holds for any subset of denominators because actual complete numerators already gave the local coefficient.

The original common hard \(\eta\) band factors out of the complete numerator sum. Define \(K_\chi(v)=1_{\chi=1}-\sum_\rho v^{\rho-1}\) initially with the full same height cap. Then \(P_\chi(u)=W(u/N)K_\chi(u)/\log u\). The profile \(H_{j,\psi}(m)\) is \(U(m/N)/\log m\) times the literal actual ordered angular integral of the native score against \(\prod_i K_\psi(m^{z_i})\,dz/\prod_i z_i\). Thus any native term chooses one zero per actual slot of **the same character**, with individual heights allowed to differ. The pole is one term only, assigned to the principal character. By (3) the sum of all these profile norms is \(O(\sqrt N/L)\) separately for both arms, counting individual pole/zero tuples absolutely; a profile family containing a zero with \(L(1-\beta)>D_0\) has summed norm \(O((e^{-cD_0}+N^{-c'})\sqrt N/L)\). Indeed all slot coordinates are at least \(N^\xi\) after \(N\) sufficiently large and the finite native angular mass is bounded. Fourier Cauchy and real-line Parseval on the actual \(\eta\) band, then (4), discard these tuples and all pairs with \(d/(d,N)>B\) at cost \(O((e^{-cD_0}+B^{-1/3})M)+o(M)\). This also justifies the exact-continuum restoration in §1. The remaining formulas use fixed \(D_0,B\), chosen before \(N\).

## 3. A true bounded-height reduction on the original hard band

For each of the now \(O_{D_0}(1)\) native zero tuples, allow a principal pole in formulae as \(\beta=1,\gamma=0\). Fix \(m/N\) in its compact support. If the spread \(\Delta\) between two slot heights is \(>L^{-1/2}\), move their two actual \(z\)-coordinates in opposite directions, preserving sum one and the other coordinates. The exact phase has derivative \(\pm(\log m)\Delta\). Along this segment the genuinely ordered angular simplex gives finitely many endpoints and the bounded piecewise polynomial score times \(\prod z_i^{-1}\) has uniformly bounded BV; the real zero exponent has bounded variation depending only on \(D_0\). One-dimensional integration by parts bounds the density by \(O_{D_0}((L\Delta)^{-1}/L)\). This discards all such tuples via (4) and actual Fourier \(L^2\) at \(o(M)\). On the rest factor \(m^{i\gamma_1}\) out of the angular integral. After rescaling \(m=Nt\), including \(1/\log m\), the remaining amplitude times \(L\) is bounded BV uniformly (and has fixed compact support); differentiation in \(t\) of the residual angular phase costs \(O(\Delta)\), not \(O(L\Delta)\). On the prime arm similarly factor \(u^{i\gamma}\) and the remaining scaled amplitude is bounded BV; its constant \(N^{i\gamma}\) has modulus 1.

In rescaled variables the kernel of the true hard band is \(J_{B_N}(t+s-1)=\int_{-B_N}^{B_N}e(\lambda(t+s-1))\,d\lambda\), \(B_N=N^\omega\). At fixed \(y=t+s\), the inner phase is \(\gamma\log t+\gamma_1\log(y-t)\). Throughout the actual compact support away from zero, if the two signs agree its second derivative has magnitude \(\gg \Gamma=\max(|\gamma|,|\gamma_1|)\); if opposite, its first derivative has magnitude \(\gg\Gamma\) and is monotone after at most one split. Uniform one-variable van der Corput with BV weights gives \(O_{D_0}((1+\Gamma)^{-1/2})\) for the inner integral. Since the compact-interval \(L^1\) norm of \(J_{B_N}\) is \(O(\log(2+B_N))\), all pairs with \(\Gamma>B_N^{1/4}\) are \(o(M)\) by (4); no bogus bounded hard-band \(L^1\) assertion is made.

For \(\Gamma\le B_N^{1/4}\), use instead the actual radial Fourier tail on the rescaled axis. Before factoring the height the amplitude variations of both profiles after multiplying by \(L\) are \(O_{D_0}(1+\Gamma)\). Therefore the absolute \(\lambda\)-tail of their product beyond \(B_N\) is \(O_{D_0}((1+\Gamma)^2/B_N)=o(1)\). The extended band yields precisely the real overlap at \(y=1\). The same van der Corput estimate now costs \(O_{D_0}((1+\Gamma)^{-1/2})\), with **no** \(L\). Choose a sufficiently large fixed \(G_0\) after \(D_0,B\) to discard \(\Gamma>G_0\) at the prescribed tolerance. To state the result using \(|\gamma_i|\le G_0\) for every individual slot, test the largest absolute height in the tuple instead of its first; after the angular deletion the two differ by at most \(L^{-1/2}\), and the same inequality with \(G_0-1\) suffices. The radial support, original signs, \(M\), and fixed even \(N\) were never changed.

Nothing in (1) proves cancellation for near-conjugate modes whose conductor shares most of its prime powers with the actual \(N\). In particular it does not assert a clean generic upper on higher-denominator primitive minor arcs or a positive conclusion for the original \(1+1\) problem.
