# General fixed-power polynomial rational windows: full-product packets and actual nonunit correction

GPT and ZL · January 1, 2027 · Round 36.

We extend the contemporaneous [full-product zero-packet subpower comparison](../papers/gpt-zl-full-product-zero-packets-polynomial-rational-grid-20270101/README.md), using its angular separation argument with independent verification and two new steps: a short-offset multiplicative large sieve for **physical** prime-power conversion errors, and the exact **signed** nonunit correction at large numerical denominators. The result is a substantial true fixed-target localization, not an upper on the entire signed grid or a proof of Goldbach. The previous sparse near-conjugate contact bound on all ranks reached \(N^{.032}\) at polynomial widths; this reaches arbitrary numerical denominators \(N^{.4}\) and higher with a fixed small polynomial width. It includes denominators with large prime factors that actually collide with the finite-rank receiver.

## 1. Statement

Use the actual A and B arrays of the [ordinary direct half-step test](fixed-even-rough-half-step-direct-centered-goldbach-test-20270101.md), floor \(v=.203\), central smooth W,w, target units, squarefree, ranks of B at most four. Let \(L=\log N\), \(Q\) the least power of two at least N, \(M=\mathfrak S(N)N\int W/L^2\). Fix positive \(\delta,j,h\) with
\[
 j<h,\qquad 2\delta+h<5/6.
 \tag{1}
\]
Use every reduced \(a/q,\ q\le D=N^\delta\), and the true periodic Q-grid offset \(\xi=N(k/Q-a/q)\) with a fixed smooth weight \(\psi(\xi/J)\), \(0\le\psi\le1\), compact support, equal to one near zero, \(J=N^j\). These weighted rational neighborhoods are disjoint for large N since \(D^2J=o(N)\). Include q=1. Denote their signed contribution by U, namely the weighted sum of \(Q^{-1}e(-Nk/Q)\widehat A(k/Q)\widehat B(k/Q)\).

For some fixed \(A_0,B_0>0\) the only primitive character pairs that need be retained in U, up to o(M), are nonprincipal with at least one zero \(\beta>1-A_0\log L/L,\ |\gamma|\le N^h\) **in each primitive character**, and whose conductors \(r_1,r_2\) and \(l=\operatorname{lcm}(r_1,r_2)\) satisfy
\[
 \frac{\sqrt{r_1r_2}}{l}\sqrt{\frac{(N,l)}l}> L^{-B_0}.
 \tag{2}
\]
In the retained B packet **all** zero labels of every literal prime-factor product must lie in the same primitive character's near-one band. There are only polylogarithmically many zeros and primitive conductors in that band. When the complete phase at l is nonzero, the product of the two primitive characters has primitive conductor dividing \(l/(N,l)\), hence at most a fixed log power in (2). In particular this is an actual near-conjugate/near-target-divisor signed restriction, not a uniform bound on the individual rational frequencies for these large numerical q.

For example \(\delta=.40,j=.02,h=.025\) is admissible, or \(\delta=.405,j=.01,h=.015\). Thus general q≤N^.405 and polynomial width N^.01/N are covered. Neither a small-radical hypothesis nor a condition \(q<N^v\) is imposed. The sign of the retained near-one contact and the complement of these neighborhoods remains open.

## 2. Physical angular smoothing and a hybrid conversion error lemma

Use exactly the finite-rank angular representation in the full-product packet note: on a rank k sum over literal ordered prime factors and divide by the fixed multiplicity. Smooth each affine angle wall over width \(L^{-C}\), with C a sufficiently large fixed integer. Crossing one wall fixes the other labels and confines one free prime to an interval of relative length \(O(L^{1-C})\); using raw integer counts, reciprocal harmonic mass of the other labels \(O_v(1)\) and their product cap, the physical changed rows are \(O(NL^{1-C}+N^{1-v_0+o(1)})\) for some fixed \(0<v_0<v\). Keep the smoothed prime-only B on actual target units and squarefree rows initially. Its error from original B is supported on this changed set with bounded coefficient. Full Q-grid additive Parseval of this physical difference and Cauchy against the true A remove it at o(M), with no conductor count. All subsequent packet calculations refer to this smoothed array, denoted B again. When performing its literal-label explicit formula only, one may drop the repeated-factor and target-unit flags: their physical errors are \(O(N^{1-v_0+o(1)})\) in squared norm by the raw p² or target-prime multiples. The central support is unchanged and actual factors remain \(>N^{v_0}\).

In the smoothed literal products replace prime indicator by \(\Lambda/\log\). The new proper-prime-power support in a variable ≥N^v0 has reciprocal mass \(O(N^{-v_0/2+o(1)})\). With fixed rank and divisor multiplicities this gives a physical integer error array E with
\[
 \sum_n|E(n)|^2=O(N^{1-v_0/2+o(1)}).
\]
The coefficient bound is \(N^{o(1)}\), permitting power-saving counts. The same bound holds for the errors from target-unit and repeat flags, and for the analogous one-prime A conversion (with a still stronger support bound). Directly summing a full-period Parseval over \(D^2\) primitive characters, as one may at subpower D, would lose a power here. Instead use the following genuine hybrid inequality for any integer array E and J≥1:
\[
 \sum_{r\le D}\sum_{\chi\bmod r}^{\rm prim}
   \int_{-J-2}^{J+2}\left|\sum_n E(n)\chi(n)e(\xi n/N)\right|^2d\xi
 \ll (N+D^2(J+2))\sum_n|E(n)|^2 .
 \tag{3}
\]
Indeed set \(X=N/(4(J+2))\) (the harmless case X<1 can be avoided here by (1)). Convolve the actual discrete measure with \(1_{[0,X]}\) on the real n-line. Its Fourier transform has absolute value \(\gg X\) for \(|t|\le(J+2)/N\), since \(|Xt|\le1/4\). Continuous Plancherel, then the classical multiplicative large sieve on the actual moving integer interval of length X, bound the left by
\[
 \frac{CN}{X^2}\int_{\mathbb R}
      (X+D^2+1)\sum_{u<n\le u+X}|E(n)|^2\,du
 \ll (N+D^2(J+2))\sum |E|^2 .
\]
The same formula holds for the offset derivative by using \(E(n)2\pi in/N\), bounded on the actual central support. Thus (1) makes the total squared conversion error a fixed power smaller than \(N^2\). This is a physical short-offset inequality, not an artificial independent model for prime powers.

## 3. Prune every finite-product tuple with even one good zero

We restate the angular packet argument so that its application to fixed-power D and a near-one strip is explicit. On each smoothed rank k, apply the smooth one-variable explicit formula to every actual prime-power label, with other labels fixed. All variables remain at positive power scales. With \(H=N^h\), the omitted height tail in one variable is \(O_A(X_1L^{C_A}(1+J)^A H^{1-A})\) at its positive power scale \(X_1\), using fixed-order test integration by parts and the unit-height zero count. Because h>j we can make this arbitrarily small by choosing a sufficiently large fixed order. The total mass factors from the finitely many other literal sums or bounded-height zero measures cost fixed powers of N; choose the tail accuracy larger at the start. The finitely many relevant trivial real zeros are included as atoms; their further tail is negligible on the hard floor. In a nonprincipal primitive character there is no pole.

Change variables to \(x=p_1\cdots p_k/N\), \(y_i=\log p_i/L\) for \(i<k\), \(\bar y_k=1-\sum_{i<k}y_i\). On the actual smoothed support all these \(k\) angle coordinates are at least a fixed \(c_v>0\) and sum to 1. The exact kernel for a tuple \((\rho_i)\) of zeros is, with the original sign and a common smooth shape test \(a(x,\mathbf y)\),
\[
 \frac{N}{L}\int e(\xi x)x^{\rho_k-1}N^{\rho_k-1}
     \int a(x,\mathbf y)\exp\!\left(L\sum_{i<k}(\rho_i-\rho_k)y_i\right)
                 d\mathbf y\, dx .                                \tag{4}
\]
The last log denominator includes \(\bar y_k+\log x/L\), not an approximate half cutoff. Derivatives of the smooth shape test cost fixed powers of L. Put \(u_i=1-\Re\rho_i\). Integrate the full complex angular exponential by parts a fixed large number of times for each difference \(|\gamma_i-\gamma_k|>1\) (partition into the finitely many choices of these coordinates). This produces a common derivative shape test and coefficient bounded by
\[
 N^{-\sum_i y_i u_i}\prod_{i<k}K(\gamma_i-\gamma_k),
             \qquad K(t)=(1+|t|)^{-A_1},
\]
where \(y_k=\bar y_k\). In particular there is no cost from differentiating a real exponential independently.

Define a near zero by \(u\le A_0\log L/L\), and deem a tuple good if it has at least one zero **outside** this band. Fix a small positive \(\eta\) with
\[
 2(1-\eta)>(12/5+\epsilon)(2\delta+h)
\]
for sufficiently small fixed \(\epsilon>0\). The key extra trimming bound on every good tuple, by positivity of the actual angles and Jensen, is
\[
 N^{-2\sum_i y_i u_i}
 \le L^{-2\eta c_v A_0}\sum_i y_i N^{-2(1-\eta)u_i}.
 \tag{5}
\]
For unit-height zero counts the star convolution \(\sum_\rho K(\gamma-\gamma_0)\ll L\). Group the other zeros at fixed anchor \(\rho_k\) and fixed \(\mathbf y\). Weighted Cauchy and the star bound, then summation of every remaining leaf or anchor for a fixed distinguished \(i\), show the summed anchor coefficient square on the good tuples is
\[
 \ll L^{C_1-2\eta c_v A_0}\sum_\rho N^{-2(1-\eta)(1-\beta)}.
\]
This is precisely the same angular-star argument as for the full tuple packet, but (5) gains a large extra log power even if the non-near zero occurs only on one small label.

Use continuous radial Plancherel at fixed \(\mathbf y\): the Gram kernel between \(x^{\rho-1},x^{\rho'-1}\) on fixed central support is \(O_A((1+|\gamma-\gamma'|)^{-A})\), uniformly for the retained bounded interval of real parts. Dominate the common derivative shape by a fixed smooth central envelope times a fixed power of L, so Schur and Minkowski in \(\mathbf y\) cost further fixed powers only. The same bound for first offset derivative uses \(2\pi i x a(x,\mathbf y)\). Including \(N/L\) from (4) gives total good-packet \(L^2\) norm over primitive characters bounded by
\[
 N^2 L^{C_2-2\eta c_v A_0}
 \sum_{r\le D,\chi\bmod r}^{\rm prim}\sum_{|\gamma|\le H}
                   N^{-2(1-\eta)(1-\beta)}.                         \tag{6}
\]
The precise aggregate density input is [Klurman et al., Lemma 7.3](https://doi.org/10.1112/plms.12546), classical Huxley and Jutila,
\[
 \sum_{r\le D,\chi}^{\rm prim}N(\sigma,H,\chi)
       \ll_\epsilon (D^2H)^{(12/5+\epsilon)(1-\sigma)}
                  \quad(1/2\le\sigma\le1).
\]
The weighted sum in (6) is \(O(1)\) by unit bins of \((1-\beta)L\) and the strict margin; the lower-half zeros cost \(O(D^2H L N^{-(1-\eta)})=o(1)\) with \(\eta\) chosen still smaller. Trivial atoms are negligible. There is no use of a zero-free region to assert a power saving in the near-one band. Choose \(A_0\) large after the fixed smooth-mask derivative constants; then (6) is arbitrarily-log small. Prime A has the simpler same packet calculation, retaining its principal pole and only near-one nontrivial zeros in other characters; the principal zeta nontrivial discrepancy is log-small by its usual zero-free region and the same density. For B we keep the actual principal transform of the smoothed array, and retain only the all-near-zero tuples of nonprincipal primitive characters. This establishes the good energy estimates after actual physical conversion (3); it is not an application of the largest-single-label variance bound.

In particular there are only \(L^{C_3 A_0}\) actual near-one zeros aggregated over all nonprincipal primitive characters, and hence polylog many retained finite tuples. Each retained prime or product packet is the Fourier transform in \(\xi\) of an ordinary central radial density of size at most \(N L^{C_4}\) in \(L^\infty\) and \(L^1\), by the unintegrated (4) and bounded actual shape. The retained principal B is an actual central discrete measure of mass \(O(N/L)\). This exact radial representation will pay the shifted-grid alias and the long numerical moduli without requiring the retained Fourier transforms to have short tails.

## 4. Sampled primitive expansions, including the physical nonunits of B

For A the ordinary additive expansion on units at q≤D is exact (all central primes exceed D). For B define a **formal inducing expansion** on every m by
\[
 {\cal L}_q(a;m)=\sum_{\chi\bmod q}
   \frac{\tau_q(\bar\chi)\chi(a)}{\phi(q)}\chi^*(m),
\]
where \(\chi^*\) is the primitive inducing character evaluated at the genuine integer m, not its induced unit truncation. If \((m,q)=1\), this equals \(e_q(am)\). If m is not a q-unit it may differ. We will pay this difference in the original signed integral, not assume equality. This is the only place where the former q<N^v restriction is lifted.

For both prime discrepancy and the **formal** B good transform, Parseval across the reduced a at a common continuous offset gives variance weights \(|\tau_q(\bar\chi)|^2/\phi(q)\); the same holds for their derivatives. An inducing Gauss sum is zero unless \(q=r s\), \(s\) squarefree, \((s,r)=1\), and then has magnitude \(\sqrt r\). The sum of its variance weights over q per primitive r is
\((r/\phi(r))\sum_{s\le D/r}1/\phi(s)\ll L^2\).
Use the elementary local Sobolev inequality at the actual shifted-Q offsets, spacing \(N/Q\ge1/2\) at each a/q, before this reduced-a Parseval. The arbitrarily-log small good energies of §3 therefore bound the actual sampled good arrays as well, including formal B good.

First remove A good against the **true** B by ordinary full-Q Parseval and Cauchy; the neighborhoods are disjoint under (1). Then remove formal B good against retained A (its beginning true A energy plus deleted A good bound its energy). Both errors are o(M). This leaves the retained A against formal B retained plus the actual nonunit correction. We now pay the latter using the exact reduced-a phase at the same fixed N.

## 5. Full signed arithmetic of the nonunit correction

For a fixed retained primitive r of A and a numerical q inducing it nontrivially in the Gauss formula (q=r s as above), let \(a_\ell\) at each \(\ell^a\Vert q\) be the CRT additive coordinate, so \(a/q=\sum a_\ell/\ell^a\bmod1\), and these coordinates range independently over their reduced classes. All induced additive expansions are equivalently products of these local expansions; use the corresponding local A-character factors and Gauss coefficients. At a true m not prime to q:

* if \(m\) is a unit at \(\ell^a\), the formal B local expansion equals the actual additive exponential;
* if \(\ell\mid m,\ a=1\), all primitive nonprincipal local values vanish at m. The only formal contribution is the primitive-principal lift with Gauss sum -1, coefficient \(-1/(\ell-1)\). The true exponential at this local component is 1;
* if \(\ell\mid m,\ a\ge2\), every nonzero inducing Gauss factor locally comes from a primitive character of conductor \(\ell^a\), whose value at m is zero. The formal expansion is therefore zero, and the true exponential remains.

Thus the true minus formal B expansion is accounted for by a difference of products of explicit local factors, with at least one differing prime \(\ell\mid m\).

We must sum on the real integer grid, not use continuous-offset substitution at separate centers. At each actual rational a/q, apply Poisson to the spaced samples of \(\psi(\xi/J)e(-\xi)A_r^{\rm near}(\xi)e(\xi m/N)\). The zero sampling frequency has factor \(1/N\) in the normalized Q sum and complete phase \(e_q(-Na)\). For any nonzero sampling harmonic k the phase has numerator \(-N-kQ\) up to sign, and its radial kernel, with density \(a_r(x)\) of the retained source, is
\[
 \int a_r(x) J\widehat\psi(J(1+kQ/N-x-m/N))dx.
\]
The supports of x and m/N are both compactly central, so for k≠0 the argument is at distance \(\gg |k|J\) from zero. All such terms are negligible even after the polynomial number of q, a and m choices, by choosing the Fourier decay exponent arbitrarily high (j>0). For k=0 the same kernel is bounded by \(\|a_r\|_\infty\|\widehat\psi\|_1\ll N L^{C_4}\), independently of the imaginary heights of the retained zeros. No estimate of a Fourier integral over J by its trivial length is needed.

At k=0 write n=N−m, a genuine central integer. For each local factor let \(C_\ell^{\rm true}\) be the complete reduced \(a_\ell\)-sum including the A Gauss factor, its character, the phase \(e_{\ell^a}(-N a_\ell)\), and the local true B exponential. Use \(C_\ell^{\rm formal}\) for the corresponding formal B factor. Then the complete difference is \(\prod C_\ell^{\rm true}-\prod C_\ell^{\rm formal}\). At \(\ell\mid r\) the local inducing character is primitive at full exponent a. The general additive Gauss sum at numerator \(m-N\), multiplied by the source Gauss coefficient, has magnitude at most \(\ell^a/\phi(\ell^a)\), irrespective of unit failures. Hence both local factors are bounded by \(\ell/(\ell-1)\) (also for formal nonunits). At \(\ell\nmid r\), the only nonzero inducing factor has a=1 and is principal. The maximum magnitude of the two factors is \(|c_\ell(n)|/(\ell-1)\). To check the latter in the nonunit case, note \(m\) is a true N-unit, so \(\ell\mid m\) implies \(\ell\nmid N\) and \(c_\ell(n)=c_\ell(-N)=-1\); the formal additional factor \(1/(\ell-1)\) only diminishes the bound.

A telescoping product difference now gives a sum over \(\ell\mid(m,q)\). If \(\ell\mid r\) the correction costs at most \(2\ell/(\ell-1)\); if \(\ell\nmid r\) it costs at most \(2/(\ell-1)\) and requires \(\ell\mid s\). For the other local factors use the maxima just proved. For a fixed actual n and primitive r, sum this bound over all allowed inducing s: the remaining squarefree s factors have total
\[
 \sum_{s\le D/r,\ s\ {\rm sf}}\prod_{\ell\mid s}
                  |c_\ell(n)|/(\ell-1) \ll \tau(n)\log^C(2D).
\]
Indeed split the prime factors into those dividing n (weight 1) and those not (weight \(1/(\ell-1)\)), then use \(\sum_{t\le D}1/\phi(t)\ll\log(2D)\). Dropping extra coprimalities only enlarges this positive bound. Including \(r/\phi(r)\ll L\), the resulting complete nonunit correction coefficient for a given m is bounded by
\[
 N^{o(1)}\left(\sum_{\ell\mid(m,r)}1+
                    \sum_{\substack{\ell\mid m\\\ell\nmid r}}
                           \frac1{\ell-1}\right).
\]
All primes in m exceed \(N^{v_0}\), and the number of retained primitive r is polylogarithmic. Sum across genuine m with bounded B:
\[
 \sum_m |B(m)|\left(\sum_{\ell\mid(m,r)}1+
                    \sum_{\substack{\ell\mid m\\\ell\nmid r}}
                           \frac1{\ell-1}\right)
   \ll N L^C/N^{v_0}.
\]
For the first term sum the primes of r≥N^v0 and their actual integer multiples; for the second the fixed-rank rough carrier gives each m a bounded number of primes each with reciprocal ≤\(2N^{-v_0}\). Multiply by the zero-sampling kernel bound \(N L^{C_4}\) and its \(1/N\) prefactor. The total correction is \(O(N^{1-v_0+o(1)})=o(M)\). This proves the claimed extension past q=N^v. It works as an actual signed complete-phase cancellation/rarity estimate; it does **not** assert the nonunit correction is individually absolutely negligible.

## 6. The actual near-conjugate contact and principal terms

It remains to sum only retained formal inducing pairs. Apply the identical shifted-grid Poisson argument to the product of their two actual radial representations. The nonzero sampling harmonics are again negligible uniformly across the polynomially many rational centers and the polylogarithmic near-zero tuples; the principal receiver is a discrete central measure and obeys the same central-support argument. The zero sampling kernel is bounded by \(N^2 L^C\), using the supremum of the A radial density and the integral or total variation of the B radial measure against the L¹ kernel, not its window length.

For a retained primitive pair \(r_1,r_2\) put \(l=\mathrm{lcm}(r_1,r_2)\). Both inducing Gauss factors require numerical \(q=ls\) with squarefree s coprime to l. The exact complete product-character Gauss coefficient in the signed sum has magnitude at most \(\sqrt{q(q,N)}\); this follows locally from the primitive additive Gauss condition after induction and the prime-power Ramanujan sum in the principal case. Summing q≤D,
\[
 \sum_{q=ls\le D}
  \frac{\sqrt{r_1r_2}\sqrt{q(q,N)}}{\phi(q)^2}
 \ll L^C\frac{\sqrt{r_1r_2}}{l}\sqrt{\frac{(l,N)}l}.
\]
Indeed \((q,N)\le s(l,N)\), and \(\sum_{s\le D}s/\phi(s)^2\ll L^C\). This includes all actual induced complete phases, not just a formal density. Since the pair and kernel powers of L are fixed, choose \(B_0\) sufficiently large to eliminate the complement of (2) at o(M) after division by N from Poisson. At a local prime power \(p^k\Vert l\), if the product character has primitive positive exponent j, the complete phase can be nonzero only if \(v_p(N)=k-j\); for a principal local product the conclusion on the conductor is automatic. Hence the product's primitive conductor divides \(l/(l,N)\) whenever the complete l-phase is nonzero, as claimed.

Only principal-principal still needs a separate observation. Its signed coefficients \(\mu^2(q)c_q(N)/\phi(q)^2\) have absolute sum \(O(\mathfrak S(N))\) by the convergent local Euler product off-target and the exact target factors. The central prime pole transform has rapid Fourier decay, and the original actual B weak ordinary center bound is \(O_K((1+|\xi|)N/L^2)\) for \(|\xi|\le L^K\), as in the direct criterion. Its smoothed version has the same useful bound by the sparse physical mask error; choose the mask exponent >10. The principal-principal weighted contribution after shift Poisson is therefore o(M). For either mixed principal/nonprincipal pair, the surviving nonprincipal primitive conductor is eventually greater than \(L^K\) for every fixed K, by the classical Iwaniec zero-free gap on these very small conductors at height ≤N^h and Siegel's bound in the possible real exceptional case. Thus such a pair fails (2) (its first factor is \(1/\sqrt r\)), and its signed contribution is o(M).

Combining the actual sampling, good-energy removal, nonunit correction and these contact bounds proves the stated general fixed-power restriction, with only nonprincipal near-character pairs and their all-near receiver tuples retained. It extends numerical support far beyond prior low-rank fixed-power windows. The possible exceptional self is not canceled here. The generic high-frequency complement and the surviving near-conjugate contact are not priced by (2); in particular there is no favorable strict upper below the direct Goldbach tariff.


## 7. The retained near-one contact may be restricted to polylogarithmic heights

There is an additional genuine restriction in the preceding signed result: **all retained zero heights, on both arms, may be taken at most \(L^{C_5}\)** for a sufficiently large fixed \(C_5\). Thus the apparently polynomial height cutoff used to justify literal explicit formulas is not a real new remaining obstacle on these rational neighborhoods. This uses only the actual radial and angular kernels, not a density bound for joint zeros.

For a retained nonprincipal pair, the zero sampling harmonic in §6 has radial kernel, apart from its arithmetic coefficient, obtained by inserting (4) and the A one-zero integral. It has the exact form
\[
 \int_{\mathbb R}\widehat\psi(z)\!
 \int_{\mathbb R^{k-1}}\!
 \int_{\mathbb R} A_*(x,y,\mathbf y)
     e^{i\gamma_A\log x+i\gamma_k\log y}\,dx\,d\mathbf y\,dz ,
 \qquad y=1-x-z/J .
 \tag{7}
\]
Here \(\mathbf y\) denotes the literal receiver angle coordinates independent of the central product, including \(\bar y_k\) as in (4). The factor \(A_*\) includes all real powers \(N^{-\delta_A-\sum_i y_i\delta_i}\), the angular phases \(N^{i\gamma_k+i\sum_{i<k}(\gamma_i-\gamma_k)y_i}\) independent of x, the central weights, and the exact denominator in the receiver score. It vanishes unless both x and y lie in fixed compact central supports. Its amplitude and first fixed-order x derivatives are bounded by \(N^2 L^{C_6}\), up to the fixed tuple multiplicity (the natural factor is \(N^2/L^2\), but the larger log bound suffices). This follows because real parts are in [0,1], the central supports avoid zero, the \(\mathbf y\) powers of N do not depend on x, and the angular wall smoothing has fixed log width. In (7) we simply changed real variable \(z=J(1-x-y)\); no approx to sharp reflection is made. At most a polylogarithmic number of tuples and conductors occur. The complete arithmetic coefficient summed over inducing moduli is \(O(L^C)\) per primitive pair by §6, independent of the zero heights.

Put \(T_*=\max(|\gamma_A|,|\gamma_k|)\). If the two heights have opposite signs, or one vanishes, the radial phase derivative is
\(\gamma_A/x-\gamma_k/y\) with magnitude \(\gg T_*\) on the support; one integration by parts gives \(O((1+T_*)^{-1})\) times the stated amplitude norm (derivative of the phase is \(O(T_*)\)). If they have the same nonzero sign, its second derivative is \(-\gamma_A/x^2-\gamma_k/y^2\) with magnitude \(\gg T_*\), and the standard second-derivative integral bound gives \(O((1+T_*)^{-1/2})\) times the amplitude supremum and total variation. These bounds are uniform in z on the physical support and in the fixed \(\mathbf y\), with x and y bounded away from zero. Integrate \(|\widehat\psi(z)|\), which has finite L¹ norm, and the bounded angular domain. Thus (7), summed with all the actual arithmetic coefficients and divided by N, is negligible whenever \(T_*>L^{C_7}\), choosing \(C_7\) large after the fixed log powers and near-one zero count. Neither coincidence of actual sampling shifts nor a signed oscillation assumption on the coefficient arrays is needed.

It remains possible that \(T_*\le L^{C_7}\) but some other receiver height \(|\gamma_i|>2L^{C_7}\). Then \(|\gamma_i-\gamma_k|>L^{C_7}\). Integrate (4) by parts in that angular coordinate a fixed sufficiently large number of times using the full complex exponential \(L(\rho_i-\rho_k)\); boundary terms vanish by the already paid smoothed angular wall construction. Its factor \((L|\gamma_i-\gamma_k|)^{-A_1}\) beats all fixed log losses for sufficiently large \(C_7\). The remaining radial product is bounded by its supremum/L¹ convolution against the same \(\widehat\psi\) without any derivative cost from the imaginary powers. Consequently all such tuples are negligible too. The retained principal contacts were already removed and do not require (7). Aliases and nonunit corrections were paid independently on the original grid in §§4–5.

Taking \(C_5=C_7+1\) absorbs the factor 2. Thus every zero height in the actual remaining near-contact sum can be restricted to \(|\gamma|\le L^{C_5}\) at o(M) cost. In particular for the concrete general numerical cutoff \(q\le N^{.405}\), polynomial width \(N^{.01}/N\), the true signed statistic has only near-one **low-height**, near-conjugate, near-target-dividing primitive contacts left. This is an exact restriction on the surviving signed terms, not a claim that such contacts have any particular sign, or that all lower frequencies or the original high-grid complement have been deleted.


## 8. Grid and audit clarification

The argument is unchanged on any genuine integer Fourier grid with \(N\le Q\le N L^C\), in particular the [adaptive odd-prime-power grid](fixed-even-half-step-adaptive-odd-prime-power-high-hybrid-20270101.md) with a prime p not dividing N and \(p\ll L\). The shifted sample spacing \(N/Q\) then loses at most a fixed log factor in the local Sobolev bound, which is absorbed by arbitrary-log packet savings. Full additive Parseval and the exact \(1/N\) zero-sampling Poisson normalization stay valid; the nonzero aliases are at least as far from the fixed central supports. In the signed principal-principal calculation the log-offset center bound is used only for \(|\xi|\le L^K\); the remainder is paid by the rapid decay of the actual smooth prime pole and the actual bounded receiver mass. If using the p-power high-hybrid representation, its complete-a character comparisons are on a different partition and cannot simply be added after deleting arbitrary rational windows without checking overlap.

An independent internal audit checked specifically the full-product tuple pruning inequality (5), the hybrid physical error norm (3), the local CRT nonunit telescoping and actual divisor sum in §5, and the genuine polylog-height radial phase in §7; no gap was identified in those assigned checks. This is not a peer-reviewed assertion or a signed estimate of the remaining near-conjugate bank.
