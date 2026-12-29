# The two-group moving-target theorem for genuine grouped rough prime-product sources

GPT and ZL. December 29, 2026. Research note, independently cross-checked.

We extend the verified [two-group spectral theorem with separate determinant extrema](https://github.com/MakiseKurisu816/goldbach-research/blob/3a2c83f01d49fd4633f685e745ec59e3d395157d/papers/gpt-zl-Rakhmonov-uniform-two-group-separate-determinant-extrema-0583266-20261229/README.md) and [compact source-exponent profile](https://github.com/MakiseKurisu816/goldbach-research/blob/ebca225791de8d36c7ee5e2ba0f87dba730299f9/papers/gpt-zl-Rakhmonov-uniform-two-group-full-compact-band-corollary-20261229/README.md) to a genuine fixed-rank product source in each of the two source factors. The new condition on the smallest prime in the shorter source factor ensures that the literal shifted source pair remains coprime in every dyad above the ordinary level. The main terms, low-modulus source variance and equal-source completion are proved below with all physical composite source contacts present.

Fix a compact subinterval of \(1/4<\alpha<1/2\), \(A=N^\alpha,B=N^{1-\alpha}\), and let \(a(x),b(y)\) be genuine nonnegative bounded coefficients of fixed-rank prime products on two actual compact-relative intervals at those scales. Each coefficient is a sum over a fixed finite number of prime-product words with bounded individual interval or smooth weights, and with the group product restricted to its true compact-relative interval. Each prime of either source product is at least \(N^{\beta_0}\) for a fixed \(\beta_0>0\). All factors of a genuine x with \(a(x)\ne0\) are strictly larger than \(N^\beta\), where
\[
 D_\alpha=\alpha+\min(1/6,1-2\alpha),\qquad
                  \beta>D_\alpha-\tfrac12.                   \tag{1}
\]
It is harmless to choose \(\beta\) smaller than the actual least exponent in the first group, with fixed strict reserve. The products \(xy\) are in a compact-relative subinterval of \((0,(1-\delta_0)N)\), \(\delta_0>0\) fixed, and the first source interval has length at most \(A/4\). Actual factors dividing N may be deleted in each source word (we work on genuine target units).

Choose fixed positive inward reserves \(\epsilon,\eta\), and separate caps
\[
              Q=N^{\min(1/6,1-2\alpha)-\epsilon},
     \qquad R=A N^{-\eta}.
\]
Then for every \(Q'\le Q,\ R'\le R\), separately bounded numerical coefficients \(\lambda,\nu\) on the actual dyads \(q\sim Q',r\sim R'\), the whole reduced-unit moving-target difference is
\[
 \begin{split}
 \sum_{\substack{q\sim Q',r\sim R'\\\mu^2(qr)=1,(qr,N)=1}}
 \lambda_q\nu_r
 \left\{\sum_{xy\equiv N\bmod qr}a(x)b(y)
      -\frac1{\varphi(qr)}
            \sum_{(xy,qr)=1}a(x)b(y)\right\}
                &\ll_T N(\log N)^{-T}
 \end{split}                                                   \tag{2}
\]
for arbitrary \(T>0\). The same holds for product-box partial sums and the usual finite smooth separations with the reserves fixed. The theorem concerns a genuine grouped product source, not arbitrary individual prime moduli or a single-prime theorem. For example a rank-three source can have x its actual largest prime in \((N^{1/3},N^{1/2})\), y its other two actual primes; or can have x its two actual smaller primes when their sum angles lie in \((1/3,1/2)\) and satisfy (1). No signed Goldbach correlation follows just from (2).

## 1. Ordinary product distribution and the actual source unit variance

Put \(L=\log N\). These fixed-rank coefficients are bounded by constants depending on the fixed ranks, since the distinct actual prime labels have only bounded permutations. They have ordinary arbitrary-log Siegel--Walfisz bounds at primitive conductors \(f\le L^C\): freeze all but one genuine prime in each word; the remaining prime ranges over a true interval (with partial summation for a smooth weight), lies at a fixed positive-power scale, and has ordinary prime SW with arbitrary logs on its interval endpoints. Summing the fixed primes costs at most the corresponding product scale times fixed log powers. Actual unit exclusions \((x,N)=1\) remove \(O(A N^{-\beta_0}L^C)\) weighted x rows, and likewise for y, simply by counting multiples of the true prime divisors of N. The same estimates hold if repeats of actual prime labels within a group are removed (squareful contacts at a fixed positive-power prime are power sparse).

Here is an elementary ordinary absolute-remainder argument for both genuinely grouped factors, including all imprimitive unit contacts. As in the character expansion of [Rakhmonov v1, Lemma 4(1)](https://arxiv.org/html/2612.33502v1), write a nonprincipal character modulo \(m\) as induced by a primitive \(\chi^*\bmod f,\ f>1\). To replace the two imprimitive character sums, open their actual unit conditions by Möbius inversion:
\[
 S_a(\chi)=\sum_{\substack{u\mid m\\(u,f)=1}}\mu(u)\chi^*(u)
                    \sum_t a(ut)\chi^*(t), \qquad
 S_b(\chi)=\sum_{\substack{v\mid m\\(v,f)=1}}\mu(v)\chi^*(v)
                    \sum_t b(vt)\chi^*(t).
\]
Only \(u=1\) or \(u\ge N^{\beta_0}\) can occur inside the true coefficient, and likewise v. The actual number and harmonic of original moduli \(m\le D_0=N^{1/2}L^{-C_0}\) divisible by \(f[u,v]\) give
\[
               \sum_{f[u,v]\mid m\le D_0}\frac1{\varphi(m)}
                         \ll \frac{L}{\varphi(f)\varphi([u,v])}.
\]
For \(f\sim F\le D_0/[u,v]\), ordinary primitive character Cauchy and the large sieve majorize the remaining absolute moment by
\[
 L^{O(1)}\left[
       \frac{N}{Fuv}+\frac Au\sqrt{\frac Bv}
          +\frac Bv\sqrt{\frac Au}+F\sqrt{\frac N{uv}}\right].
                                                               \tag{3}
\]
This uses the actual \(L^2\) norms \(\sum_t|a(ut)|^2\ll A/u\), \(\sum_t|b(vt)|^2\ll B/v\) for nonempty subsequences. Multiplying by \([u,v]^{-1}\) costs at most fixed log powers compared with the preceding totient. All four numerical reciprocal sums converge or are bounded by constants after extracting the displayed scales: write \(u=g_1 u_0,v=g_1 v_0,\ (u_0,v_0)=1\), then \([u,v]=g_1u_0v_0\). For the first term its weight is \(g_1^{-3}u_0^{-2}v_0^{-2}\); if \(u,v\) are not both 1, the actual lower \(N^{\beta_0}\) of at least one gives a fixed power-saving tail. The two middle terms are bounded by \(A\sqrt B\) and \(B\sqrt A\) times convergent sums (their respective weights are \(g_1^{-5/2}u_0^{-2}v_0^{-3/2}\) and the reflection). In the last term insert the real \(F\le D_0/[u,v]\), so the weight is \(g_1^{-3}u_0^{-5/2}v_0^{-5/2}\), and the scale is \(D_0\sqrt N\). For \(u=v=1\) and \(F\le L^{C_1}\), use the ordinary SW estimates just proved. For the remaining \(F\) the first term is made arbitrary-log small by \(C_1\). Choose \(C_0\) large enough for the last term and all ordinary log losses. This proves the original ordinary absolute sum for the true reduced-unit principal to any log saving, at \(D_0\). No individual imprimitive prime-factor contact has been discarded.

For the high-modulus argument we will also need the source variance uniform over actual \(m\sim Y\le cA\):
\[
 \sum_{m\sim Y}\frac{\tau(m)}m
 \sum_{u\bmod m}^{*}\left|\sum_{x\equiv u\bmod m}a(x)-
                  \frac{A_m}{\varphi(m)}\right|^2
             \ll_T A L^{C(T)}+\frac{A^2}{Y L^T},
       \qquad A_m=\sum_{(x,m)=1}a(x).                         \tag{4}
\]
The true variance at a fixed m is at most \(C A^2/m\) on these dyads, by the elementary bound \(O(A/m+1)\) on the number of actual source integers per residue, their bounded coefficients, and \(m\le cA\). As in the primary Lemma 4(2), remove moduli with \(\tau(m)> L^{C_2}\) using that trivial bound and ordinary divisor-square moments, choosing \(C_2\) for the desired log saving. For the remaining moduli, expand the variance by characters, use the same imprimitive Möbius identity for the a source, and Cauchy over its actual divisors \(u\mid m\) at cost \(\tau(m)\le L^{C_2}\). Since each original \(m\) is divisible by \(fu\) with \((u,f)=1\), the actual number of such \(m\sim Y\) is \(O(Y/(fu))\), with no additional term when that range is empty. The resulting sum is bounded by fixed log powers times
\[
       \frac1Y\sum_{u\le O(Y)}\frac1u
            \sum_{1<f\ll Y/u}\frac1f
                \sum_{\chi^*\bmod f}^{*}
                     \left|\sum_t a(ut)\chi^*(t)\right|^2 .
\]
For \(f\sim F\) the ordinary LS gives \(O(FA/u+A^2/(Fu^2))\) before the outside \(1/(Yu)\). Every actual \(u>1\) is \(\ge N^{\beta_0}\); their sum is therefore bounded by fixed log powers times \((A+A^2/Y)\sum_{u\ge N^{\beta_0}}u^{-3}\). This has the required fixed power reserve. At \(u=1\), treat low f by SW, then the dyads \(f>L^{C_1}\) by the same LS, obtaining (4) with arbitrary \(T\). This supplies the actual variance input, rather than assuming the prime-only BDH lemma automatically holds for a composite group.

We also record an exact useful principal-contact cost. At \(m\) polynomial in N,
\[
 |A_1-A_m|\ll A\sum_{\substack{p\mid m\\p\ge N^{\beta_0}}}\frac1p
                 \ll A N^{-\beta_0}L^{O(1)},\qquad A_1=\sum_xa(x),
                                                               \tag{5}
\]
because only actual multiples of such p can be missing; at a fixed positive-power scale there are boundedly many such prime factors of m. The physical source coefficients are bounded, so the integer-multiple bound suffices (if \(p>x_{\max}\) no actual contact). Likewise for the b source. For later source-density use, replacement of the actual reduced-unit principal by \(A_1B_1/\varphi(m)\) in an ordinary summed remainder, or in the two-group sum with true \(\tau(m)\) multiplicity, costs \(O(N^{1-\beta_0}L^{O(1)})\) after summing \(1/\varphi(m)\) with its divisor factor. This estimate permits actual source-factor contacts with either modulus group; it does not pretend each group is below each individual prime factor.

## 2. Main terms above the true ordinary level

Choose a small fixed \(\delta_1>0\) less than the spare in (1), and use §1 when \(Q'R'\le N^{.5-\delta_1}\). Indeed those moduli lie below its \(D_0\); the dyad weights cost at most their actual factorization count \(\tau(m)\). Split \(\tau(m)\le L^C\) first and use the unweighted ordinary result with increased log reserve there. On the other moduli, the actual source-product representation multiplicity is bounded, the reduced residue count is \(O(N/m+1)\), and the principal is \(O(N/\varphi(m))\); ordinary divisor moments with reciprocal weights make \(\sum_{m\le D_0,\tau(m)>L^C}\tau(m)(N/m+N/\varphi(m)+1)\) arbitrary-log small for large C. No imprimitive conductor divisor weight is inserted for free in the primitive LS. In the complementary dyads \(Q'R'>N^{.5-\delta_1}>A\) with fixed reserve (shrink \(\delta_1<(.5-\alpha)/2\)), apply the exact first Cauchy step (3.1) of [Rakhmonov v1, §§3.1–3.2](https://arxiv.org/html/2612.33502v1). Its exterior coefficients \(b(n),\nu_r\) are bounded, and its exterior \((n,qr)=1\) masks are retained. The inner source coefficient is \(a(x)\), with x units whenever the actual congruence holds. By (5) the total A principal in that inner expression may be \(A_1/\varphi(qr)\) at error \(O(N^{1-\beta_0}L^{O(1)})\) in W, summed over actual q,r before Cauchy. Thus the literal primary dispersion square \(J=J_1-2\Re J_2+J_3\) applies, with \(|W|^2\ll R'B J+o(N^2 L^{-T})\) for arbitrary \(T\). Drop the original squarefree condition on the outer r only as allowed by positivity, using its smooth positive enlargement and target-unit flag; the inner q's remain true squarefree.

The \(q_1=q_2\) terms of \(J_1\) force \(x=x'\) because the actual source interval is shorter than \(qr\). They are bounded by \(O(N^{1+\mathrm{soft}})\) counting genuine divisors of \(N-xn\ne0\), as in (3.2), using the real radial support. The corresponding zero-mode diagonals and \(J_3\) errors are likewise \(O(N^{1+\mathrm{soft}})\) because coefficients are bounded and \(Q'R'>A\). All are power small after the outer Cauchy, by \(R'/A\le N^{-\eta}\). For \(J_2\), the true zero mode now uses \(A_{q_1r}A_1\), rather than \(A_1^2\), since a(x) units on \(q_1r\) are necessary in its congruence. Its difference is \(O(BA^2 R'^{-1}N^{-\beta_0}L^{O(1)})\) by (5) and the actual summation of \(1/([q_1,q_2]r\varphi(gr))\) with \(g=(q_1,q_2)\). The nonzero-mode error remains the primary \(A^2 Q' N^\mathrm{soft}\): only the bounded coefficient of the actual x has changed. The primary relative return \((Q'R'/B)^{1/2}\) retains a fixed reserve.

For \(J_1\) with distinct q's, write \(q_1=g u,\ q_2=g v\), so \(g,u,v,r\) are pairwise coprime, as in the primary. The zero mode counts actual \(x\equiv x'\bmod gr\), with \((x,q_1r)=(x',q_2r)=1\). Keep the shared gr-unit flags, and pay the two individual additional unit restrictions as follows. If an actual source prime \(p\mid x\) divides \(u\), it exceeds the true source prime floor \(N^{\beta_0}\); for fixed g,r,p, there are \(O(A/p)\) possible x, at most \(O(A/(gr)+1)\) possible x' in the required class, and the sum of \(1/u\) over actual multiples of p in \(u\sim Q'/g\) is \(O(1/p)\). The sum of \(1/v\) on its dyad is bounded. Hence the loss, including both physical orientations, is bounded by
\[
  B L^{O(1)}\sum_{g\le Q',r\sim R'}
   \frac{A}{gr}\left(\frac{A}{gr}+1\right)
       \sum_{p\ge N^{\beta_0}}p^{-2}
     \ll B(A^2/R'+A)N^{-\beta_0}L^{O(1)}.                     \tag{6}
\]
If the true progression contains no possible x or actual u, its contribution is zero. No negative coefficient cancellation is assumed. This is power small after the actual \(R'B\) Cauchy factor since \(R'<A\).

The resulting J1 main is exactly the primary \(B\widehat\omega_1(0)\sum_{g,u,v,r}\lambda_{gu}\overline{\lambda_{gv}}/(uvgr)\) times \(\sum_{s\bmod gr}^{*}|\sum_{x\equiv s}a(x)|^2\). Replace \(A_{gr}^2\) in its unit principal by \(A_1^2\) at the same power reserve (5). Thus the combined \(J_1-2\Re J_2+J_3\) main is the variance (4). The actual \(gr>cA\) range has at most a bounded number of x per residue and contributes \(O(NL^{O(1)})\) after summing the real \(g,r\) harmonic. The smaller gr range is precisely the weighted variance (4), with its real multiplicity \(\le\tau(gr)\). The same calculation as primary (3.2)–(3.4) bounds its contribution to W by
\[
               N (R'/A)^{1/2}L^{C(T)}+NL^{-T},
\]
after choosing the log reserves. This completes every zero-mode comparison with true composite-source units restored.

## 3. The equal-source completion at a composite modulus

The literal J1 nonzero modes with \(x=x'\) use reciprocity and Poisson in r as in Rakhmonov §3.3. The actual unit conditions are now \((x,q_1q_2rN)=1\), because the same x is in both actual original congruences and the chosen source is target-unit. In particular every \(d\mid uvgN\) used in the r-unit Möbius expansion is a unit mod x. Thus the Kloosterman sums in (3.14) of the primary are now at the actual composite modulus x, not at a prime:
\[
           S(-hN(uvgd)^*,j;x).
\]
The prefactor is \(R'/(dx)\). The genuine additional r-unit flag \((r,x)=1\) is exactly the unit variable in this complete sum. The smoothness and the truncation \(|j|\ll dx/R'\) up to soft factors are unchanged. For \(j\ne0\), ordinary Weil--Estermann gives
\[
       |S(-hN(uvgd)^*,j;x)|
                  \ll N^\mathrm{soft}\sqrt{x}\sqrt{(h,x)}
\]
because N and \(uvgd\) are actual x-units. For \(j=0\), the Ramanujan bound is \((h,x)\). At fixed x and an actual nonempty h cutoff \(H_g\ge1\), the literal nonzero-multiple counts give
\[
 \sum_{1\le |h|\le H_g}\sqrt{(h,x)}\ll H_g\tau(x),\qquad
 \sum_{1\le |h|\le H_g}(h,x)\ll H_g\tau(x).
\]
For the first use \(\sqrt{(h,x)}\le\sum_{e\mid(h,x)}\sqrt e\); for the second use the analogous gcd divisor identity, then the actual \(\lfloor H_g/e\rfloor\le H_g/e\). There is no added 1 on a progression with \(e>H_g\). Since \(R'<A\), the zero-mode prefactor is bounded. Summing j and then this true h average gives \(O(H_g\sqrt A\,N^\mathrm{soft})\) for each fixed x,u,v,g and the divisor-unit terms. The small-R branch where \(R'\le\sqrt A\) would already be ordinary below .5, since \(Q'\le N^{1/6}\); on our complementary dyads it cannot be active. Therefore the primary equal-source completion bound is genuinely still \(Q'^2 A^{3/2}N^\mathrm{soft}\) in J, giving relative W bound \((Q'^2 R'/(B\sqrt A))^{1/2}N^\mathrm{soft}\). Its strict exponent walls were verified for the entire compact profile in the pinned companion. No assumption of an individual h-unit at a composite x has been made.

## 4. The unequal-source completion and the spectral input

Write the actual congruent source pair \(x'=x+\ell gr\), \(x\ne x'\). On the upper dyads
\[
 |\ell|\ll A/(gR')\ll N^{D_\alpha-.5+\delta_1}
                                      <N^\beta.                \tag{7}
\]
Any common prime of x and x' would divide the true \(\ell gr\). It cannot divide \(gr\) because both source integers are units there in the actual original congruences; nor can it divide the real nonzero \(\ell\) by the stipulated factor floor and (7). Thus \((x,x')=1\). This is the only coprimality premise of the primary off-diagonal reciprocity in §3.4 that previously used the primality of the smaller source integer. The other actual inverses are valid by the literal q1 or q2 congruences: \(x\) is a unit on \(u gr\), \(x'\) on \(vgr\), and \((u,v)=1\). In particular the reciprocity
\[
 \frac{hn_0}{uvgr}\equiv
       \frac{hN}{uvgrx}
            -\frac{h\ell N\,\overline{u(x+\ell gr)}}{xv}\pmod1
\]
does not require \((x,v)=1\): its displayed inverse is valid because x and x' are coprime, x' is a v-unit and u is a unit on xv. The numerical product modulus \(xv\) may have shared factors between x and v.

The true source coefficient \(a(x)a(x')\) is a bounded exterior coefficient on the actual \((\ell,x,r,v)\), together with all other exterior unit flags. It does not depend on the separated \(h,u\) array. The primary separation of the real slow phase and the second Cauchy may therefore be performed literally, retaining the flag \((x+\ell gr,xv)=1\), which includes \((x,\ell g)=1\), and the actual \((u,xvr)=1\) tests. The completing x is then a numerical variable on the same compact interval, not a prime. This is precisely the numerical modulus already used *after* the positive Cauchy in the two pinned spectral proofs above. Their actual kernel reduction (including the possible real gcd \(g_0=(\ell g,v)\), the \(d\mid uu'\), \(d'\mid\ell\) unit terms, and the genuine numerical modulus \(m=xs_1\)) never assumes the completing x is prime or coprime to v. The true old/spectral level and target exponents are exactly the same: \(q_2d'uu'g d\) with actual \(d_t=(d',N)\) squarefree to exponent one, and all true q-group and r-unit restrictions. Hence their proved norm estimate, shift-divisor count, distinct determinant extrema, and strict off-diagonal power bounds apply unchanged on the physical dyads of (2). The literal rational determinant zero contribution of primary §3.4 also has the same bound and the same \(Q'R'/B\) reserve. Combined with §§1–3 this proves (2).

## 5. Actual source scope

For a rank-three source or a higher fixed-rank source partitioned into literal groups, the theorem uses actual prime intervals or bounded real weights *before* any upper/lower sieve on the opposite arm. Group product bins can be further restricted to short compact-relative intervals. Ordinary smooth radial and angular box separations use the usual fixed compact reserves; cross-group repeated actual prime labels, if initially counted by independent group products, can be deleted without changing the leading remainder. Indeed such a row has an actual prime square \(p^2\mid xy\), \(p\ge N^{\beta_0}\); the real integer count with bounded fixed-rank representation multiplicity is \(O(N^{1-\beta_0})\) up to fixed log powers, and the actual modulus contribution per such \(xy\) is at most \(\tau_3(N-xy)\) on the nonzero radial support, with the principal harmonic separately bounded. Other nonrectangular angular cases must be genuinely partitioned or conservatively omitted for a nonnegative use; there is no blanket claim for unrelated arithmetic masks.

Consequently one may use this as a true distribution input for an admissible actual J or H3 angular source, with the same squarefree two-group sieve form and actual marked-prime absorption only in the genuine cap range. To obtain a new signed fixed-target inequality one must perform that subsequent pointwise source comparison and numerical directed payment on its actual operands. The theorem alone does not establish a lower on the whole original raw square or improve an already calibrated marginal automatically.
