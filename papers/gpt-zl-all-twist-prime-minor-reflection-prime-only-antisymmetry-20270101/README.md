# Every compact character twist in the prime minor: a reflection and a single prime-only debit

GPT and ZL, January 1, 2027.

This concerns the ordinary (no retained Page character) branch of the same literal-prime comparator, the actual tapered \(D_0<q\le N^{.405}\) signed rational windows, exact dyadic grid, and normalization of the companion [Collective signed lower for every favorable conjugate family](https://github.com/MakiseKurisu816/goldbach-research/blob/f60d17216ecb0d7c7268c5614ca0222218463771/papers/gpt-zl-collective-favorable-conjugate-prime-minor-signed-lower-0191403-20270101/README.md). The receiver is \(P-a_N B_2\), not the distinct rank-three or pure-rough-semiprime comparators. This replaces the restriction to exactly conjugate primitive characters by a calculation of **all** surviving small twists. It gives a bound for the whole selected window statistic, but contains a genuine nonnegative prime-only cost, not shown sufficiently small. No Goldbach lower, or sign on the remaining frequencies, is claimed.

Write \(\mathcal T(N,W)\) for this tapered annular sum divided by \(M=\mathfrak S(N)N/L^2\), with the same numerical taper \(\omega\) and \(\int W=1\). For every \(\epsilon>0\) we exhibit fixed finite cutoffs and one fixed smooth central symmetric \(W\) such that
\[
 \liminf_{N\longrightarrow\infty}\mathcal T(N,W)
 \ \ge\ -0.191403-\epsilon
 -\liminf_{\delta\downarrow0}\limsup_{N\longrightarrow\infty}
                                 {\cal E}_{-,\delta}(N,W).             \tag{1}
\]
All limits may instead be restricted to an arbitrary sequence of ordinary even targets. Formula (6) below computes the last term from *literal primes on one row*, using fixed-width radial test functions, actual residue classes, and a bounded number of primitive twist families. There is no remaining unknown semiprime distribution in that cost. In particular, the nonnegative eigenspace of the true finite arithmetic reflection, collectively over all these orbits, has signed lower \(-(.191403+\epsilon)M\); this is **inclusive**, not an additional credit on top of the exact-conjugate result. The elementary general upper \(1/s-1=51/29\) on the cost in (1), \(s=29/80\), is not a useful sign estimate by itself.

## 1. The compact families and an exact arithmetic coefficient

We use the already proved genuine moving-floor reduction, full angular high-gap bound, numerical smooth-taper argument, and one-fixed-window lemma from the companion. Choose a small fixed actual semiprime floor \(\eta\) paying the original small-label error and the final \(O(\eta)\) change in the displayed debit. Next choose a fixed gap bound \(K\) paying the entire high-gap tail, and then \(V\) large enough that the pairs with \(l/(l,N)>V\) cost below the chosen tolerance in the finite gap problem. Here \(l\) is the least common multiple of the two primitive conductors. This last estimate is the fixed-gap coefficient saving \(O_{K,\alpha}(V^{-1/2+\alpha})\), with no dependence on derivatives of the chosen radial weight. None of these cutoffs restricts unknown zero configurations by hypothesis. The density bound counts only \(C_K\) actual indexed zeros in this band up to the height used by the packet theorem; no assumed simplicity.

Let \(B=\mathrm{lcm}(1,\ldots,\lfloor V\rfloor)\) (a fixed integer, not the numerical sieve cost denoted \(B_{\rm sv}\) below). Select all nonprincipal primitive characters of conductor \(r\le N^{.405}\) with \(r/(r,N)\le V\) and at least one actual packet zero of gap at most \(K\). Partition these characters into orbits under multiplication by characters modulo \(B\), identifying a product with its primitive inducing character. For every represented orbit \(g\) choose one of the selected representatives \(\chi_g\) by any deterministic ordering, with conductor \(r_g\). Complete its orbit by adjoining **all** twists by \(\xi\bmod B\). Distinct twists represent distinct primitive characters: if the products agree on the unit group of the common lcm, cancellation and the surjectivity of unit reduction give equal \(\xi\). A fixed-conductor orbit (containing the principal character) has no such bounded-gap zero in the ordinary branch for large \(N\). The total number of represented orbits is bounded in \(N\). For any two members of one orbit, their conductors, and their lcm, differ from \(r_g\) by multiplicative factors between \(B^{-1}\) and \(B\), by local induction and cancellation.

Here and below the second character index is chosen in the Hermitian convention: the receiver transform is at \(\overline{\chi_j}\), while the source transform is at \(\chi_i\). Nonzero complete phase implies the conductor of \(\chi_i\overline{\chi_j}\) divides \(l/(l,N)\). Thus every compact pair belongs to one of the above orbits. Cross-orbit terms or terms with neither character in a represented orbit were already collectively paid by the high-gap or deficit bounds.

For primitive \(\chi_i,\chi_j\), set \(\mathcal A_d(N)=\{a\bmod d:(a(N-a),d)=1\}\). After completion of the prime-to-\(l\) inducing factor, the coefficient divided by \(\mathfrak S(N)\) is exactly
\[
  \omega(\log l/L)\, {\mathbb E}_{a\in\mathcal A_l(N)}
                            \overline{\chi_i(a)}\,\chi_j(N-a)
\]
up to an error tending to zero for the fixed-gap finite family. Here and below \(\mathbb E\) means the **uniform probability** average on the stated nonempty set. To check the identity: on the full additive group modulo \(l\), take the Fourier expansion of each unit-supported character, including every additive denominator dividing \(l\). Terms of smaller conductor vanish in the convolution at \(N\): at every \(p^v\Vert l\), at least one of the two local characters is primitive at exponent \(v\), and the additive frequency must be primitive at that exponent. Consequently the two inducing Gauss factors and the complete reduced-numerator sum at \(l\) equal
\[
  {l\over\varphi(l)^2}
       \sum_{a\in\mathcal A_l(N)} \overline{\chi_i(a)}\chi_j(N-a)
\]
using the same additive-exponential convention as the physical grid expansion. The Euler factors over primes outside \(l\) are the usual \(\sum_{(s,l)=1}\mu^2(s)c_s(N)/\varphi(s)^2\); at each prime dividing \(l\), \(l|\mathcal A_l|/\varphi(l)^2\) supplies precisely the missing singular-series local ratio. The numerical taper may be pulled outside the convergent extension at relative error \(O(\log(2L)/L)\) in absolute \(\mathfrak S(N)\) units, from the first absolute logarithmic moment of the coprime extension, exactly as in the companion; the arbitrary conductor-pair prefactor times the absolute Euler mass is \(O(\mathfrak S(N))\) by the disjoint-target-prime bound. On a represented orbit replace the taper by \(\omega_g=\omega(\log r_g/L)\) at further error \(O_B(1/L)\) per compact tuple.

No unproved Gram positivity of the Goldbach functional enters this arithmetic computation. The local identity is also true when the finite sum vanishes, including imprimitive product characters whose local Gauss phase vanishes.

## 2. Orbit reflection, including nonconjugate Fourier entries

Put \(\mathcal A=\mathcal A_B(N)\) and \(\sigma a=N-a\bmod B\). On unit lifts \(c\) for which also \(N-c\) is a unit modulo \(r_g\), the phase
\[
    j_g(a)=\chi_g(c)\overline{\chi_g(N-c)},\qquad c\equiv a\bmod B
\]
is independent of the lift. Indeed \(d=r_g/(r_g,N)\) divides \(B\), and \((N-c)/c=-1+N/c\bmod r_g\) depends only on the class of \(c\bmod d\) among units: \(c^{-1}-c'^{-1}\) is a multiple of \(d\) at its prime powers, hence \(N(c^{-1}-c'^{-1})=0\bmod r_g\). The required lifts exist: every prime of \(r_g\) not dividing \(B\) divides \(N\) to full exponent, where any unit also has \(N-c\) a unit; use the Chinese remainder theorem. Thus \(|j_g(a)|=1\) and \(j_g(\sigma a)=\overline{j_g(a)}\). Define the self-adjoint isometric involution
\[
                (J_g F)(a)=j_g(a) F(\sigma a)
           \quad\hbox{on }\ell^2(\mathcal A,\mathbb E).
                                                                        \tag{2}
\]
Its orthogonal projections are \(\Pi_{g,\pm}=(1\pm J_g)/2\).

The completed pair coefficient at \(\chi_i=(\chi_g\xi_i)^*,\chi_j=(\chi_g\xi_j)^*\), divided by the taper, equals
\[
         {\mathbb E}_{a\in\mathcal A}
             \overline{j_g(a)}\,\overline{\xi_i(a)}\xi_j(\sigma a).
                                                                        \tag{3}
\]
To see this, evaluate the average on admissibles modulo \([l,r_g,B]\). Uniform admissible lifts project uniformly to admissibles modulo each divisor: this is prime-power counting, including the independent conditioning at primes newly introduced. Extra Euler zeros at nonunits never enter an admissible lift. The base-character phase is constant on each \(B\)-class, proving (3). This derivation also covers a local character canceled by a twist at a prime of \(B\).

For fixed \(\eta\) use the recentered pure-semiprime \(U_\eta^0\) of the companion. Write \(p_g(a,x),u_g(a,x)\) for subsequential weak limit densities, on unit classes \(a\bmod B\), of the actual primes and respectively \(U_\eta^0\) multiplied by the actual \(\chi_g\) and normalized by \(\varphi(B)L/N\). These densities are bounded in absolute value by one: the corresponding nonnegative unweighted-in-character central measures converge to Lebesgue measure, for each fixed unit class. For primes this is fixed-modulus PNT; for the fixed-floor true semiprimes use ordinary PNT in each of finitely many unit residues for each literal prime label, the same normalized angular integral as in the companion, and the power-small repeat/target-prime corrections. Equivalently, among units, the twist transform for \(\xi\) is \(\mathbb E_{a\bmod B}^{*}\xi(a)p_g(a,x)\), and inverse finite Fourier summation gives \(p_g(a,x)=\sum_{\xi}\overline{\xi(a)}p_{g,\xi}(x)\), likewise for \(u\). The imprimitive and primitive evaluations coincide except at primes dividing \(r_g B\) omitted in the reduced conductor; on the macro positive-floor rows this difference has power-small single-row mass because only \(O(L)\) such primes can intersect an actual label \(>N^\eta\). For the prime source there are no nonunit intersections centrally.

It follows from (3) and exact finite Fourier inversion that the whole orbit's normalized signed contact is
\[
    {\omega_g\over2}\Re\mathbb E_{a\in\mathcal A}
      \int W(x)\,p_g(a,x)\,
         \overline{[J_g(p_g-u_g)](a,1-x)}\,dx .                       \tag{4}
\]
For clarity, this is an identity for the transferred continuous kernels in the order of limits, not an illicit passage from products of weakly convergent raw prime measures. Start at the fixed-gap compactified pairs, then include all twists in represented orbits and all gap indices. Newly included cross-pairs with deficit \(>V\) cost the previously charged finite-gap deficit tail; all higher gaps cost the same absolute angular-integrated kernel tail. The completion creates no other compact pairs outside the true numerical cutoff: extending the available primitive conductors by a fixed factor \(B\) preserves strict density slack; whenever an orbit member would exceed the true cutoff but its base representative has nonzero taper, that taper is \(O_B(1/L)\) by the Lipschitz endpoint. Taper replacements need only be done on the bounded number of fixed-gap tuples; in the infinite gap tails the one-row absolute budgets for all primitive characters are uniform, and all matrix coefficients in (3), including those of either projection, have absolute value at most one. The \(D_0\) lower edge is harmless in the ordinary branch: there is no bounded-gap, bounded-height nonprincipal zero of conductor below \(D_0\); removing the unbounded heights uses the same radial oscillation as in the companion, for the final fixed \(W\).

More explicitly, take a subsequence stabilizing the bounded number of orbits, \(N\bmod B\) and (by compactness) the finitely many phases and tapers. Fixed-gap finite zero modes with diverging anchor heights vanish against the Poisson radial reflection in every product of two such kernels, by the first/second derivative estimate at \(y=1-x-z/J\). Bounded-height modes have convergent subsequences and become pure radial powers with their bounded angular coefficients; restore arbitrary high gaps by the summable tails. These are exactly the weak one-row densities above for every twist; the proof and units are those of the companion's section 4 and valid for a fixed finite increment of the test list. This justifies (4) to arbitrary preassigned error in the total normalized window sum. The radial-window menu used below is fixed before \(N\); no choice is made after seeing any of its zeros.

## 3. The *same* Bessel cost conditioned on the actual classes

Let \(s=29/80\) and \(B_{\rm sv}\le2.531219895032600\) be the complete true integer Selberg majorant cost in the companion note, with its same nonnegative switch-square majorant \(\nu\ge (1-o(1))U\). In any fixed unit class \(a\bmod B\),
\[
        {\varphi(B)L\over N}\sum_{n\equiv a(B)}v(n/N)\nu(n)
                      \ \longrightarrow\ B_{\rm sv}\int v
                                                                        \tag{5}
\]
for each fixed smooth nonnegative central \(v\) (use the actual exact constant, not its decimal upper). In the unrestricted proof the main term of a square at length \(D'\) is \(\log D'\). Restricting to the progression gives \(1/B\) times the same divisor double sum with both indices prime to \(B\). Its lcm diagonal, with \(r\) the common divisor, now has \((r,B)=1\) and its inner reciprocal Möbius sum has the fixed additional blocker \(B\). Off the negligible top \(\exp(\sqrt{\log D'})\) collar it is \((1+o(1))rB/(\varphi(r)\varphi(B))\); the blocked outer sum \(\sum_{r\le Y,(r,B)=1}\mu^2(r)/\varphi(r)\sim(\varphi(B)/B)\log Y\). Both assertions follow from the positive blocked-prime convolution and the absolutely summable first-log-moment Euler ratio in the companion. Hence the main diagonal is precisely \((B/\varphi(B))\log D'\), canceling the normalization change to \(\varphi(B)/B\). For the switched square \(n=pv'\), omit \(p\mid B\) (none contributes in this unit class and their original \(h(\log p/L)=O_B(1/L)\) mass vanishes). Otherwise \(v'\equiv a\bar p\bmod B\) is a unit class and the same computation applies uniformly to polynomial \(D_p\). The elementary error from the interval sum in the progression is still \(O_v(1)\) per divisor pair.

For distinct orbits \(g,h\), every primitive part of \(\chi_g\overline{\chi_h}\xi\), \(\xi\bmod B\), is nonprincipal, and its modulus is at most \(B N^{.81}\). Expand the class indicator in these fixed \(B\)-characters. The same all-moduli Burgess parameter-three bound, small-divisor coprimality inclusion, and free interval length \(N^{.275}\) in *both* squares give \(o(1)\) off-diagonal in the normalization of (5). This remains true against the principal orbit which we include as an auxiliary test. Thus the Cauchy/Bessel argument in the positive \(U_\eta^0v\) measure now gives pointwise, simultaneously for each of the finitely many test classes,
\[
       \sum_g |u_g(a,x)|^2 \le B_{\rm sv}/(1-2\eta)-1 .
\]
The subtraction is legitimate in every unit class separately, by the real ordinary unweighted normalization one there. Similarly \(\nu_P=S_{N^s}^2/(s^2L^2)\ge P\) centrally has cost \(1/s\) in each unit class and the same off-diagonal vanishing. Hence \(\sum_g|p_g(a,x)|^2\le1/s-1\). Importantly there is **no** factor \(B\), \(\varphi(B)\), number of represented orbits, or reciprocal density of admissible pairs in these inequalities.

## 4. Sign reduction to a measured prime-only antisymmetry

Use the symmetric radial sesquilinear bracket \(\langle f,h\rangle_R=\mathbb E_{\mathcal A}\int W(x)f(a,x)\overline{h(a,1-x)}dx\). For each orbit, \(J_g\) commutes with radial reflection. The exact real form in (4), omitting its scalar \(\omega_g\), is
\[
 {1\over2}\Re\langle p-J_gu/2,p-J_gu/2\rangle_R
   -\Re\langle\Pi_{g,-}p,\Pi_{g,-}p\rangle_R
   -{1\over8}\Re\langle u,u\rangle_R .
\]
The first square is bounded below by \(-\epsilon\) *in total* after applying the companion's finite-menu central \(W\): apply it to the finite-gap radial powers before passage to the limit. There are only boundedly many modes; inverse phases have modulus one, \(\mathbb E_\mathcal A\) is a probability, and the all-character one-row absolute angular tail is summable (so both projected-square tails are bounded by the product of the two one-row budgets). Thus one smooth \(W\) works for all classes, all orbits and all possible arrays. The final \(u\)-term is at most \((B_{\rm sv}/(1-2\eta)-1)/8\) by elementary reflection Cauchy and (5). The negative prime bracket is at most \(\sum_g\omega_g\mathbb E_{\mathcal A}\int W|\Pi_{g,-}p_g|^2\). For the statement about the positive eigenspace alone apply the same completion to \(\Pi_{g,+}p,\Pi_{g,+}u\); the latter's total norm does not exceed the unprojected norm.

To express the remaining cost with actual integers, take any fixed nonnegative smooth even bump \(\varrho\) of integral one, supported in \((-1,1)\), and for sufficiently small fixed \(\delta>0\) set
\[
 P_{g,\delta}(a,x)={\varphi(B)L\over N\delta}\!
     \sum_{\substack{p\ {\rm prime}\\p\equiv a(B)}}
                    \chi_g(p)\varrho\!\left({p/N-x\over\delta}\right),
 \qquad
 {\cal E}_{-,\delta}(N,W)=
    \sum_g\omega_g\,\mathbb E_{a\in\mathcal A}\!
    \int W(x)\left|
       {P_{g,\delta}(a,x)-j_g(a)P_{g,\delta}(\sigma a,x)\over2}
    \right|^2 dx .                                                     \tag{6}
\]
All source primes are centrally supported for these \(x,\delta\). For fixed \(\delta\) subsequential weak convergence of the genuine class measures gives uniform convergence of the smoothed densities on this compact, by bounded total variation and the equicontinuous test translates. In the limit \(\delta\downarrow0\) convolution converges in local \(L^2\) to the weak limit density; consequently the term at the end of (1) upper-bounds every such subsequential antisymmetric prime cost. Explicitly, for any fixed subsequence realizing the limiting lower bound, finite extraction as above yields identities for *every* test width in a countable dense set and then every fixed width by smooth dependence. Each is bounded by its global \(\limsup_N\); take the \(\liminf_{\delta\downarrow0}\). The general \(1/s-1\) upper also holds for the displayed ordered cost, by applying the conditional Bessel inequality directly to translated bump tests for each fixed \(\delta\) and integrating on the compact (or by subsequence compactness for each fixed width).

Taking the freely chosen angular and compactification errors sufficiently small proves (1). The cost vanishes if the actual surviving prime profiles have the displayed reflection symmetry. No such symmetry is being assumed, and the unfavorable real exceptional or correlated nonreal primes may genuinely violate it. In addition, even a good upper for (6) would still leave every frequency outside the chosen tapered .405 windows.