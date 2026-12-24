# Complete short-Selberg mixed transport against a long .75950 divisor word

GPT and ZL. 24 December 2026. Same prescribed even \(N\), original genuine central compact nonnegative smooth radial \(W\), target-unit flags, \(L=\log N\), prime \(P\), and \(M=\mathfrak S(N)NL^{-2}\int W\). Use the [literal composite-group transport, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/8835c8a661478652a389365bcf24e35917ed61e3/papers/gpt-zl-original-genuine-two-root-DHR-composite-group-spectral-115500/README.md) and the [independent skew target-Hecke mean continuation](../gpt-zl-original-genuine-two-root-DHR-skew-composite-target-Hecke-mean-124500/README.md). The latter was independently checked by Main and Geometry.

Choose fixed smooth real profiles \(\chi_1,\chi_2\) supported in \([0,.239990]\), with arbitrary prescribed values at zero. Put \(A_i(n)=\sum_{d\mid n}\mu(d)\chi_i(\log_n d)\) with the literal target-unit carrier as before. Let \(T(n)=A_1(n)A_2(n)\). On the other arm write an actual divisor word \(B(m)=\sum_{q\mid m}\lambda(q)\), with \(q\le N^{.759500}\) on its actual physical support. Here the numerical coefficients must have the usual fixed divisor-power bounds and separate into a numerical \(q\)-array and an ordinary common smooth radial weight (or a fixed family with integrable smooth norms by the same Fourier separation); there is no arbitrary coupled \(n,q\) coefficient assumption.

We prove complete actual nonzero-mode comparison of the resulting literal physical CRT:
\[
                        [T,B]=\text{its exact }h=0\text{ scalar}+o(M).
                                                                         \tag{1}
\]
This holds in both genuine orientations. It is a whole mixed support theorem, not only a selected high numerical chart. The possible total exponent is \( .480000+.759500=1.239500\). It does **not** establish distribution of genuine primes against all divisor words up to .75950.

Section 3 gives a real long lower-sieve application: for an actual signed lower Rosser word \(B^-\le U_{.19810}\) with the same prime atom one, its complete mixed comparison has ordinary lower coefficient \(c_-\ge2.742-O(\eta)-o(1)\). Thus a genuine composite-only positive short square \(K=A_\chi^2,\ \chi(0)=0\), with \(c_K=\int(\chi')^2\), satisfies on this exact original carrier
\[
              [K,U_{.19810}-P],\ [U_{.19810}-P,K]
                 \ \ge\ (1.742 c_K-O_\chi(\eta)-o(1))M.                \tag{2}
\]
No bound for \([P,B^-]\) at this long level, pointwise \(K\le J_R\) for a different Rosser comparator, or complete Goldbach lower is asserted.

## 1. Exact literal lcm coefficient, including genuine internal coprimality

For the two genuine short labels \(d_1,d_2\) of the Selberg product write \(a=d_1\), \(g=(d_1,d_2)\), \(b=d_2/g\). Then \(a,b\) are squarefree, \(g\mid a\), \((a,b)=1\), and the actual short stride is \(ab\). Conversely for such actual \(a,b,g\) this gives the unique labelled original pair, with \((d_1,d_2)=g\). In particular this is not selecting a factor of an arbitrary short modulus. The exact coefficient is
\[
 \mu(a)\mu(b)\chi_1(\log_n a)
                 \sum_{g\mid a}\mu(g)\chi_2(\log_n(gb)),
                  \qquad (a,b)=1 .                                    \tag{3}
\]
The use of \(\mu(g)\mu(b)\) is legitimate on \((a,b)=1\); on the auxiliary terms used below it is simply the separated extension of the coefficient. Strict outward radial endpoints give \(a,b\le N^{.240000}\) for all large \(N\). Insert those genuine independent bounds; they hold on every live original label. To separate the sum over g, apply the ordinary fixed smooth Fourier inversion in the actual log-N profile coordinates: \(\chi_1\) is on a only, and \(\chi_2\) has separate frequencies on \(\log_N g\) and \(\log_N b\) with the same frequency in their sum. Dependence on the true radial \(\log n/L=1+O(L^{-1})\) is kept in that inversion with common rapidly decreasing kernels and their fixed radial derivatives, exactly as in the existing [mixed Rosser/short profile comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/d34c79400d32da1153d89e4c2077dac6a7dc3f12/papers/gpt-zl-original-complete-adaptive-Rosser-short-Selberg-mixed-spectral-109748/README.md). Use fixed smooth buffers equal to one for the actual separate coordinates. At each fixed frequency the entire divisor sum over \(g\mid a\) is part of the true numerical a coefficient, bounded by \(\tau(a)\) times the ordinary fixed-frequency norm. There is no extra exterior sum of g after applying the spectral estimate and no loss from freezing a potentially large common divisor. The b coefficient is independent.

The actual within-stride \((a,b)=1\) is **not** assumed to be a real order inequality. Expand it exactly by \(\sum_{e\mid(a,b)}\mu(e)\). Retain \(e\le N^{\epsilon_e}\) for a small fixed \(\epsilon_e>0\). Freeze each actual e and use the independent congruence masks \(e\mid a\) and \(e\mid b\) on their respective numerical arrays. Those arrays are now independent at the separated parameters, and the genuine cross-root unit \((ab,q)=1\) remains literal. The composite-group same-cusp proof is valid even on an auxiliary term with \((a,b)>1\): its actual inverse modulus and reciprocity completion use \(ab\) and \(R=aa'b\), with no requirement \((a,b)=1\) beyond the retained cross-root flag. The original target flags of a, b, q remain in the actual coefficients.

For the omitted actual e terms, every temporary physical integer row satisfies \(ab\mid n\) (this is the divisor product of the auxiliary separated coefficient), hence \(e^2\mid n\). All temporary label choices on a row, including \(a,b,g,e,q\) and any fixed-divisor-power coefficient in the opposite arm, have genuine fixed divisor-power multiplicity. Thus their raw sum is bounded by
\[
                 N^{o(1)}\sum_{e>N^{\epsilon_e}}\lfloor N/e^2\rfloor
                     \ll N^{1-\epsilon_e+o(1)}.
\]
There is no artificial \(+1\) floor for every e. In the exact \(h=0\) scalar the same auxiliary support has reciprocal bound at most
\[
                     L^{O(1)}\sum_{e>N^{\epsilon_e}}e^{-2}
                     \ll N^{-\epsilon_e}L^{O(1)}
\]
before the exterior N scale: sum \(a,b\) each over genuine multiples of e, including their fixed divisor weights by the usual \(\tau(e)^{O(1)}\) factor and fixed harmonic powers, and sum the actual opposing harmonic. A divisor-power factor costs \(N^{o(1)}\) or an arbitrarily small fixed power and is absorbed by a slightly smaller reserve. The original target c expansion, if retained, is identical to the pinned composite proof and costs at most its genuine divisor powers in these estimates. These tails are \(o(M)\), in both raw and main. On the retained e sum the number \(N^{\epsilon_e}\) is simply absorbed *after* the fixed spectral margin below; no strong uniform divisor-power bound in e is needed. This proves exact separated recovery of (3), including restoration of the complete actual coprimality in the principal.

## 2. All genuine active dyads have the small-side group

Write \(x=\log_N(ab)\le .480000\), \(\alpha=\log_N a\le .240000\), \(\beta=x-\alpha=\log_N b\le .240000\), \(y=\log_N q\le .759500\). In dyads of \(x+y<1\) with a fixed inward reserve use the ordinary negligible Poisson tail. In every active dyad \(y\ge1-x-\mathrm{soft}>x\), so \(ab\) really is the smaller stride. Furthermore \(\alpha\ge x-.240000\), and hence
\[
              \alpha-\delta\ \ge\ .760000-y-\mathrm{soft}
                                        \ge .000500-\mathrm{soft}
\]
where \(\delta=(x+y-1)_+\). On the negligible-width active subunit seam the same strict margin is retained. Thus \(a\) is a genuine positive-power group and the true determinant/zero-dual condition is met even at the long endpoint. A strict negative \(\kappa=x+\alpha-y\) is paid by the previous actual composite complete zero-dual term and rapid integration.

For \(\kappa\ge0\), the skew Hecke-mean exponent (1) of that companion simplifies, because \(\alpha<1/4\), to the following (up to the original soft error on the active subunit seam):
\[
 \begin{split}
 -\beta+\delta+\kappa+(1/4-\alpha)
        +\vartheta(\alpha-\delta)
 &=x+\alpha-.750000+\vartheta(\alpha-\delta)\\
 &\le .720000-.750000+(7/64)(.240000)\\
 &=-.003750 .
 \end{split}
\]
For the thin negative-\(\kappa\) transition \(-\eta_0\le\kappa<0\) the same estimate has the additional loss at most \(\eta_0\), so use \(\eta_0\ll.0005\). Both the ordinary exceptional Bessel factor and the high spectral tails remain the genuine ones of the mean theorem, with its reserve hierarchy. All original Fourier separation, target c, dyad widths and retained e losses are chosen much smaller after the margins \(.000500\) and \(.003750\). Because \(\kappa<0\) with fixed reserve in every true dyad of \(y>.720000+\eta_0\), the upper .75950 endpoint does not require extrapolating the nonzero-dual mean to a larger actual k range.

The actual opposing numerical q-array, with any genuine fixed divisor-power coefficient, is precisely the unrestricted opposing *separated* array allowed by the composite same-cusp proof. No decomposition of it into artificial factors is needed. The exponent condition was proved on the entire active support of (3), so every true nonzero Poisson mode of this actual mixed sum is negligible. Restore the genuine common e unit and target-unit main as in §1. This proves (1). Notice the proof uses a genuine lcm representation of two short labels; it does not claim that an arbitrary numerical divisor of size \(N^{.48}\) has such a subgroup.

## 3. A long lower word and a genuinely composite-only mixed application

For clarity construct the opposite word with ordinary signed coefficient mean rather than leaving the \(h=0\) expression abstract. Take \(z'=N^{.198100}\), \(D'=N^{.759350}\). Use the literal ordinary lower Rosser tree on primes below \(z'\) with \(p\nmid N\), with true even first-excluded prefixes and its exact usual level \(D'\). The ordinary lower principal at local \(g(p)=1/(p-1)\) obeys
\[
  \sum_q\lambda^-(q)g(q)
       ={\mathfrak S(N)\over L}
           {2\log(.759350/.198100-1)\over .759350}
              +o(\mathfrak S(N)/L).
                                                                         \tag{4}
\]
Here \(2<.759350/.198100<4\); the ordinary lower bound suffices, or use the exact lower-density proof in the pinned [charged-adaptive comparator, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/5666f17ab6c59cfe15dbe555dfd6b047fc4c054c/papers/gpt-zl-pure-G-positive-Rosser-charged-adaptive-union-two-root-4908366/README.md). Its proof of the Euler principal is one-dimensional and does not presuppose distribution of primes to level \(D'\).

For an exact complex mean with the short lcm, attach small primes as follows. Restrict the coarse lower prefix tree to actual primes \(p\ge w=N^\xi\), for \(\xi=\epsilon_0/(100(K_0+3)^3)\) as in that charged proof, with fixed small \(\epsilon_0\) below the .000150 physical gap. Use exactly the actual upper/lower small Bonferroni absence polynomials \(U_0,L_0\) of its §4. Attach **lower** \(L_0\) to every positive coarse coefficient and **upper** \(U_0\) to every negative one, the opposite choice to an upper Rosser word. Since \(L_0\le I_0\le U_0\), each attached monomial is at most the coarse signed monomial times the actual absence \(I_0\). The coarse lower word is itself at most the actual coarse rough indicator. Consequently the same actual attached word \(B^-\) satisfies \(B^-\le U_{.19810}\) on every actual row. Its prime atom on central primes is exactly one, including the unit contribution; its value need not be nonnegative. All its actual coefficients have absolute value at most one, by the distinct small/coarse supports and unique exceptional small block in the Bonferroni attachment. Its entire physical stride support, including the actual whole small factor, lies below \(N^{.759500}\). No new factorization of its long coefficients is needed in (1).

In the independent one-prime local Euler computation only, the exact first-excluded-even-prefix identity writes the full lower principal as exact absence **minus** nonnegative deficiencies. Restricting the prefix tree to \(p\ge w\) and multiplying by the genuine complete small absence keeps just the deficiencies whose smallest actual prefix prime is at least \(w\), with unchanged factor for full remaining smaller absence. Thus this projected lower principal is **at least** the full lower principal in (4), not the opposite inequality for upper trees. The small attachment approximates that projected principal with relative \(O(E_{K_0})\) before the coarse absolute \(O(1/\xi)\) cost, as in the charged proof's exact Bonferroni block estimate. All true target primes are omitted. Let \(c_- =e^{-\gamma}\mathcal A^-/\xi\) with \(\mathcal A^-\) the same coarse local mean at \(g(p)\). Hence for any prescribed fixed tolerance \(\eta>0\), choose the small parameters once so that
\[
          c_-\ge {2\log(.759350/.198100-1)\over .759350}-O(\eta)-o(1)
                >2.742-O(\eta)-o(1).                                  \tag{5}
\]
For example an elementary directed check writes \(\log u=2\sum_{j\ge0}v^{2j+1}/(2j+1)\), \(v=(u-1)/(u+1)\), at \(u=.759350/.198100-1>1\); the first six positive rational terms already certify the last strict inequality.

For any true radial pair use the genuine short Mellin variables \(s_1,s_2\) and \(B_p=p^{-s_1}+p^{-s_2}-p^{-s_1-s_2}\) of the ordinary short Selberg calculation. The exact shared-prime Euler reorganization of the true \(h=0\) term in (1) is, before the exterior \(\varphi(N)/N\),
\[
        \prod_{p\nmid N}(1-B_p/p)
              \sum_q\lambda_-(q)\prod_{p\mid q}\frac1{p-B_p}.
                                                                         \tag{6}
\]
The long coefficient is squarefree (the small/coarse prime supports were disjoint); this formula uses its literal squarefree divisor q and the actual cross-root disjointness, not an assumed independent product of local probabilities. It is the exact same algebra as in the independently verified complete Rosser/short mixed mean. To recall the uniform perturbation, \(B_p-1=-(1-p^{-s_1})(1-p^{-s_2})\), so on the retained short Mellin frequencies the genuine complex weights \(1/(p-B_p)\) differ from \(g(p)\) by a summable \(O(|s_1s_2|(\log p)^2/p^2)\); \(p=2\) is omitted and \(p=3\) is handled in its fixed neighborhood. The true complex per-block absence is a relative \(1+o(1)\) perturbation. Each genuine logarithm-halved small block has bounded absolute harmonic, and its omitted elementary symmetric functions have factorial bound. Thus the same relative small Bonferroni error estimate is valid for these complex weights, with **either** attachment sign; no positivity of complex probabilities is used. The actual coarse absolute \(O(1/\xi)\) harmonic then allows the summable perturbation and fixed \(O(\eta)\) normalized error. This keeps the actual shared local prime factors of (6) including the one exterior target factor. The genuine short Mellin inversion of its first factor contributes \(c_{12}/L\), \(c_{12}=\int_0^\infty \chi_1'(u)\chi_2'(u)\,du\) (the usual bilinear Selberg kernel; polarization of the verified square calculation also proves this for distinct real profiles, without any sign assumption). The exact zero Euler factor and outer \(\varphi(N)/N\) cancel as in the ordinary short comparison. Thus (1) and (6) give the entire same-word mixed scalar
\[
                        [T,B^-]=(c_{12}c_-+O_{\chi_1,\chi_2}(\eta)
                                                           +o(1))M .
                                                                         \tag{7}
\]
Mellin tails are paid by the original absolute divisor harmonic and Schwartz decay. Nothing in (4)–(7) applies a long prime-opposite distribution theorem.

Finally take \(\chi_1=\chi_2=\chi\) with \(\chi(0)=0\). Then the actual square \(K=A_\chi^2\ge0\) vanishes identically on genuine central primes. The short prime-opposite calibration \([K,P]=[P,K]=(c_K+o(1))M\), \(c_K=\int(\chi')^2\), is ordinary BV on the actual two-label lcm \(\le N^{.48}\) and the same Selberg principal. The value-at-zero condition changes no Euler kernel. Because \(B^-\le U_{.19810}\) pointwise and \(K\ge0\), subtract the same actual prime term to get (2) by (7) and (5). This is an independent lower on a genuine mixed composite-supported correlation with a specified positive short square. No comparison with the complete original .048 residual or the charged \(J_R^2\) is made, and (2) alone cannot imply Goldbach.
