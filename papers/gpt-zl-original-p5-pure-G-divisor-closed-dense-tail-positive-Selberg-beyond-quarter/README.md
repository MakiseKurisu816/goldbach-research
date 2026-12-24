# Complete positive Selberg calibration beyond the quarter cutoff using a divisor-closed dense tail

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. All counts below refer to the same prescribed even \(N\), fixed nonnegative \(W\in C_c^\infty((0,1))\) of positive integral, \(L=\log N\), \(M=\mathfrak S(N)NL^{-2}\int W\), and \([F,H]=\sum_nW(n/N)F(n)H(N-n)\). \(P\) is the genuine prime indicator on target units, \(G=[P,P]\). This is a distinct positive pure-prime criterion, not an improvement to the original signed .048 square and not an achieved prime-pair lower.

## 1. The literal divisor-closed support and exact Selberg weight

Fix \(B_0=.249999950\), \(B_1=.258000000\), and \(T=.270000000\). Take a fixed positive \(b\) sufficiently small as specified below, set \(z=N^b\), and use only squarefree divisors whose primes exceed \(z\) and are actual units modulo \(N\). Write \(t(d)=\log_N d\). On the actual prime list of \(d\), let
\[
 \Delta(d)=\max_{p\mid d}\left(\log_N p-\sum_{\substack{q\mid d\\q<p}}\log_N q\right),\quad \Delta(1)=0.
\]
Admit \(d\) if \(t(d)\le B_0\), or if \(t(d)\le B_1\) and \(t(d)+\Delta(d)\le T\). This finite actual set \(\mathcal D\) is divisor-closed: the latter condition is exactly the checked full-square test \(2\log_N p+\sum_{q\mid d,q>p}\log_N q\le T\) at every included prime, and deletion only improves remaining tests. A divisor above \(B_0\) in this set has genuine subset-sum gaps no greater than \(T-t(d)\). Indeed for sorted ascending angles the real translates of \([0,\Delta]\) by all subset sums cover \([0,t+\Delta]\) inductively, because each new angle is at most the old sum plus \(\Delta\). In particular for \(0<u\le t\) there is a genuinely recoverable subset sum in \([u-\Delta,u]\). Removing any subset preserves \(t+\Delta\le T\) (even if its remainder is below \(B_0\)); we use the **actual remaining** \(t\) in the new gap bound.

On the allowed primes write \(g(p)=1/p\), \(h(p)=g(p)/(1-g(p))=1/(p-1)\), and extend multiplicatively to squarefree integers. Let
\[
 \mathcal G=\sum_{d\in\mathcal D}h(d),\qquad
 \lambda_d=\frac{\mu(d)\prod_{p\mid d}(1-g(p))^{-1}}{\mathcal G}
  \sum_{\substack{(r,d)=1\\dr\in\mathcal D}}h(r)
   \quad(d\in\mathcal D),\qquad \lambda_d=0 \text{ otherwise}.
\]
This is the genuine finite Selberg optimum on the present divisor-closed support. Indeed put \(y_r=\sum_{r\mid d}\lambda_d g(d)\) on the support; the one-root ideal square is \(\sum_r y_r^2/h(r)\), by the genuine identity \(1/g((d,e))=\sum_{r\mid(d,e)}1/h(r)\). Möbius inversion on the divisible support gives \(\lambda_1=\sum_r\mu(r)y_r=1\). Cauchy yields \(\sum y_r^2/h(r)\ge1/\mathcal G\), with equality \(y_r=\mu(r)h(r)/\mathcal G\); inversion gives the displayed weight. This ideal calculation is used only after the arithmetic transport below. Put
\[
 A(n)=\sum_{d\mid n}\lambda_d,\qquad
 Q(n)=1_{(n,N)=1,\ P^-(n)>z}\,A(n)^2,\qquad J(n)=Q(n)-P(n).
\]
On central eligible primes \(A(n)=1\), so \(J\) is genuinely nonnegative, is zero on primes, and is supported only on actual composites. We prove, with \(c_{N,b}=e^{-\gamma}/(b\mathcal G)\),
\[
 [P,Q]=c_{N,b}M+O(\epsilon_b M)+o_b(M),\qquad
 [Q,P]=c_{N,b}M+O(\epsilon_b M)+o_b(M),\qquad
 [Q,Q]=c_{N,b}^2M+O(\epsilon_b M)+o_b(M),                                    \tag{1}
\]
where \(\epsilon_b\to0\) as \(b\downarrow0\) after all level margins below. The specialized \(\lambda\) cutoff does not change the prime atom.

### Exact preparation of its numerical coefficients

Here \(b\) is fixed before \(N\to\infty\); the number of allowed labels in any individual \(d\) or auxiliary \(r\) is therefore a fixed constant. Since each prime exceeds \(N^b\), \(\prod(1-g(p))^{-1}=1+o_b(1)\), even uniformly in actual labels. For arbitrary-log weight accuracy one may retain these local factors exactly. The auxiliary exclusion \((r,d)=1\) can be dropped *inside the returned numerical \(\lambda_d\) coefficient only*, at \(O_b(N^{-b})\) absolute cost in its auxiliary reciprocal sum; the actual lcm labels of different divisor indices are not dropped. To see the coefficient is admissibly separable, fix actual ranks and merged order for the d labels and r labels in the auxiliary sum. The tests for \(dr\in\mathcal D\) are a finite union or difference of real affine comparisons in their genuine angles; the square tests use ordinary linear inequalities. Partition d-label angles at width \(L^{-K}\), with K chosen arbitrarily large after fixed b. Comparisons involving only d are kept exact (either split into exact membership patterns, or insert the true log-product Fourier/Perron separation below). For every comparison involving an r label with nonzero coefficient, freezing all other true r labels leaves a collar for that label of length \(O(L^{-K})\) in its angle when replacing d by the representative of its mesh box. Its reciprocal is \(O(L^{1-K}+N^{-b})\) even by the integer harmonic bound; the other auxiliary reciprocals are bounded by a constant depending only on b via \(\prod_{N^b<p\le N}(1+C/p)\). This gives uniform arbitrary-log accuracy after refining K, treating the true auxiliary unit exactly. The same reasoning separates actual order boundaries. Thus each main auxiliary coefficient is a scalar on finitely many d membership patterns and polylogarithmically many actual label boxes. \(\mu(d)\) and its local factors then separate on actual slots.

For an exact deterministic comparison retained inside a mesh cell, use the usual compact log-Fourier separation of an exact step in a genuine fixed rational log-product inequality: clear its fixed rational exponents, and use a half-integer threshold for its actual integer test. This has \(L^1\ll L\) and may be truncated at polynomial height with arbitrary small power error (the true polynomially separated endpoints permit a sufficiently thin transition); equivalently use the exact finite comparison from the linked joint-frequency papers. The number of comparisons is fixed at fixed b. In the prime-facing estimate these modulus twists never affect the source Siegel–Walfisz variable. Both \([d_1,d_2]\) and \([d_3,d_4]\) below are physical squarefree least common multiples: the common primes of two labels on an arm are each assigned exactly once, with membership in either or both original labels and all true corresponding gates retained. Moduli with nonconstant multiplicity have fixed divisor-power bounds; here the labeled multiplicity of a fixed rough modulus is even bounded by a constant at fixed b. Arbitrary-log discarded coefficient errors are paid on the actual rows by fixed shifted divisor moments, and separately in the ideal reciprocal harmonic. This preparation proves the applicability of actual independent numerical factor arrays, not distribution for arbitrary weights of the lcm.

## 2. The full prime-facing root with actual large moduli

Take a positive fixed trial exponent \(\epsilon_0<10^{-9}\) and then choose \(b\ll\epsilon_0\). Use upper and lower dimension-one fundamental-lemma polynomials for the **actual** \(P^-(m)>z\) mask on the Q arm, at trial level \(N^{\epsilon_0}\); the local model for \([P,Q]\) on the trial primes is \(g_N(p)=1/(p-1)\) if \(p\nmid N\) and 0 otherwise. The two pointwise signs can be inserted because \(A^2\ge0\). For the actual \([P,Q]\) open the two labels of \(A^2\), with squarefree lcm \(q\), and append the literal trial integer \(f\) as a whole numerical factor. Its primes are at most \(z\), hence disjoint from the other fixed labels. When \(t(q f)\le 2B_0+2\epsilon_0<.5\), ordinary weighted prime BV suffices. Divisor moments and Abel bound the weighted remainder with arbitrary log saving. All remaining \(q\)'s have exponent \(>.49959\); at least one constituent label is above \(B_0\). No claim is made about arbitrary moduli beyond the root.

Here is complete physical packing for the high part, uniformly in the actual Heath–Brown source scale \(u\) of [Wang–Zhu–Song v1 §§3.7–3.11](https://arxiv.org/html/2612.04863v1#S3). Their exact rank-one opening of a prime over a bounded central radial interval either has a genuine rough integer slot (coefficient \(1,\mu\) or \(\log\) in their Lemma 3.9) with SW and exponent \(u\) in the medium range, \(u\le .33350\) on the present true scale, or the no-medium contribution uses the actual one/two free-variable completion of their Lemma 3.11. The latter only needs \(t(qf)<.600\) and bounded-divisor weights; its strict one/two-free absolute floors apply here since \(t(qf)<.517\). For the medium case use the literal moving target \(N\) [Lichtman v1 Proposition 5.2](https://arxiv.org/html/2309.08522v1#S5), with \(\theta=7/32\). Its four walls on true group exponents \(a,c,d\) are \(a<u\), \(2u+c+2d<1\), \(\theta+u+a+5c+2d<2\), and \((1+2\theta)u+a+(5-2\theta)c+(2+2\theta)d<2\); as usual choose the primary soft parameters once strict margins are verified. In the source's tiny medium edge its original \(u\) exceeds the primary power reserve, so a unit first group is admissible. All other group choices below have a fixed .00020 first reserve and all true numerical comparisons have fixed scalar buffers (at a switching endpoint either allocation has reserve).

**One ordinary and one dense label.** Put \(x=t(d_{\rm ordinary})\le .25\) and \(k=t(d_{\rm dense}/(d_{\rm dense},d_{\rm ordinary}))\). The true remaining dense label is of size \(k\ge .24959\), \(k\le .258\), and has subset gaps \(\le .270-k\le .02041\). For \(u\le .25050\), put the whole ordinary label in group 2, choose from the true dense complement group 1 with exponent \(a\le\max(0,u-.00020)\), within its gap of \(\min(k,\max(0,u-.00020))\), and put everything else including \(f\) in group 3. Thus \(u-a\le\max(.270-k+.00020,u-k,.00020)\). The third wall is at most
\[
 .21875+1.25+\max(2k+.270-k+.00020,\ k+.25050)+2\epsilon_0
 \ \le\ 1.99695+2\epsilon_0.
\]
The second is at most \(.25+2(.258)+2(.02061)+2\epsilon_0<.808\), and the fourth at most \(4.5625(.25)+2.4375(.258+\epsilon_0)+1.4375(.02061)<1.800\).
For \(u>.25050\), place the whole ordinary label in group 1 and select group 2 from the true dense complement by an actual subset in \([.197,.218]\). Such a subset exists just below .218, since its gap is at most .02041; place the rest and \(f\) in group 3. The second wall is at most \(2(.33350)+2(.258+\epsilon_0)-.197<.987\), the third at most \(.21875+.33350+.25+3(.218)+2(.258+\epsilon_0)<1.973\), and the fourth at most \(1.4375(.33350)+.25+2.125(.218)+2.4375(.258+\epsilon_0)<1.822\).

**Two dense labels.** Put their shared lcm primes in label 2, i.e. take its whole true size \(y\le .258\), and let \(k\ge .49959-.258=.24159\) be the size of label 1 minus their common primes. Its gap is at most .02841. Choose group 1 from this complement as in the preceding small-u case. Independently choose group 2 from the whole of label 2 in \([.197,.218]\); this needs only its own gap at most \(.270-B_0<.020001\). The rest and \(f\) go in group 3. Put \(w=u-a\). If \(u-.00020\ge k\), take the whole complement \(a=k\); then \(2w+2(k+y)=2u+2y\) and \(w+2(k+y)=u+k+2y\). Otherwise \(w\le .02861\), including the unit edge. Therefore the second wall is at most
\(\max(2(.33350)+2(.258),\,2(.02861)+4(.258))-.197+2\epsilon_0<.987\),
and the third at most
\(.21875+3(.218)+\max(.33350+3(.258),\, .02861+4(.258))+2\epsilon_0<1.981\).
The fourth is bounded by \(1.4375(.09191)+2.125(.218)+2.4375(.516+\epsilon_0)<1.855\).
These chosen subsets can be selected in a fixed actual order from the bounded rank representations; all membership gates have the already described exact log-product separation. Appending \(f\) to group 3 has already been charged. The genuinely independent SW source is never twisted by the modulus label gates. Thus every actual high prime-facing coefficient is transported by the primary. No arbitrary moving modulus assumption is used. Reflection gives identical leading main for the other orientation.

The resulting empirical principal is the true prime count divided by \(\varphi(qf)\); central primes exceed the physical moduli and hence are units. On actual q primes \(p>N^b\), replacing \(1/(p-1)\) by \(1/p\) in the **returned square harmonic** costs \(O_b(N^{-b})\) by actual reciprocal Euler factors, even in absolute sums of the label coefficients (finite rank and \(|\lambda_d|\le 2\)). The trial local model at primes \(\le z\) remains exactly \(g_N\). Its Euler factor is \((1+o_b(1))\mathfrak S(N)e^{-\gamma}/(bL)\) by Mertens and the literal target prime exclusions. Independence of the two prime sets in this returned model is now exact, including the true lcm \(q\), so the Selberg part is \(1/\mathcal G\). The actual prime PNT and the two trial signs prove the first two relations in (1), with relative fundamental-lemma error tending to zero as \(\epsilon_0/b\to\infty\).

## 3. The complete literal two-root arithmetic

Apply upper/lower dimension-two fundamental-lemma polynomials on the actual positive product \(A(n)^2A(N-n)^2\) and the same true two-root trial primes \(\le z\), level \(N^{\epsilon_0}\). For each real trial prime outside \(N\), assign its two mutually exclusive events to one true root, as in the [genuine finite-DHR proof, §§1 and 4](https://github.com/MakiseKurisu816/goldbach-research/blob/8b494af5e270353c8d7414706f42fbd6c18c28fa/papers/gpt-zl-original-global-two-root-DHR-beyond-unit-106650/README.md). This is just the fixed high-index fundamental lemma, not the finite DHR extremizer. Its physical independent slot separation follows directly from that proof: genuine ordered prime product tests, freeze the retained very-small smooth part and its true memberships, and separate fixed-rank physical label gates as above. Trial arithmetic subpower costs and an arbitrarily small fixed power loss may now be borne by the new spectral power savings, not by an unquantified SW constant. Original target-unit flags use actual \(c\mid\operatorname{rad}(N)\), \(c\mid n\), with the same true sparse c-tail before Poisson and c reciprocal tail in the zero mode. Real trial and lcm labels are disjoint; incompatible shared primes between the two true opposite strides give exact zero.

If neither stride uses an actual dense-tail label, the true combined numerical product including all trial labels has exponent at most \(4B_0+\epsilon_0<1\); the literal signed CRT floor covers the entire sector (even counting both numerical trial ranges separately would be harmless with our margin). Otherwise consider only true active pairs near or above the unit product wall; the strictly subunit pairs have negligible nonzero terms by smooth Poisson. Each actual stride exponent is at most \(.516+\epsilon_0\), and the active opposing exponent at least \(.484-o(1)\) with soft margins. On a stride with an actual dense-tail label, take a genuine subproduct of that label just below exponent .085, hence in \([.064,.085]\) since its gap is \(<.020001\). This selected product is a whole true numerical group (each original shared label appears once); the remainder, including trial factors, is the other group. For either orientation on this selected stride, the parameters \(x,y,\alpha,\delta,\kappa\) of the [same-cusp composite-group proof](https://github.com/MakiseKurisu816/goldbach-research/blob/8835c8a661478652a389365bcf24e35917ed61e3/papers/gpt-zl-original-genuine-two-root-DHR-composite-group-spectral-115500/README.md) have true \(\delta\le .032+\epsilon_0<\alpha\), \(0<\kappa=x+\alpha-y<2\alpha\) and
\[
 x-\alpha > .398,\qquad
 \frac7{64}+\delta+\frac\kappa2+\frac7{64}(\alpha-\delta)<.212 .
\]
Indeed \(x,y\in[.484-o(1),.516+\epsilon_0]\) and \(\kappa\le.117+o(1)\); the first strict lower remains true on a sufficiently thin active subunit edge. These are exactly the composited same-cusp inequalities, without any new Hecke estimate. All orientation/order tests can be frozen before the genuine arithmetic by the actual numerical separations. Thus all active nonzero frequencies of the real weighted pair have the uniform fixed power saving, including when the only dense-sided stride is the larger one. The square is transported in full, not just the selected dyads.

In its zero mode \(\varphi(N)/N\) times the true trial Euler factor is
\[
 \frac{\varphi(N)}N
 \prod_{\substack{p\le z\\p\nmid N}}(1-2/p)
  =(1+o_b(1))\frac{e^{-2\gamma}\mathfrak S(N)}{b^2L^2}.
\]
On the good large primes, replacing the two disjoint opposite lcm laws by the independent model \(g=1/p\) changes the signed harmonic by \(O_b(N^{-b})\): the additional literal shared-prime terms have at least a genuine squared denominator \(p^{-2}\), and all other absolute local products are bounded by a fixed power of \(1/b\). This replacement is solely in the returned harmonic; the true physical flags and target singular series have already been handled. Thus the exact remaining independent ideal square factors are \(\mathcal G^{-2}\). The polynomial width is relative to that same positive ideal, so the error tends to zero as \(b/\epsilon_0\to0\). This proves the last formula in (1).

## 4. Explicit actual added mass and the final criterion

For the ordinary tail below \(B_0\) the actual angular reciprocal limit at fixed \(b\) (with \(N\to\infty\) first) gives \(1+\int_b^{B_0}\omega(t/b)\,dt/b\). This follows by finite genuine prime reciprocal integration at fixed \(b\): the ordered rank pieces, divided by their actual permutations, satisfy the Buchstab recurrence, including the genuine one-prime endpoint. Squarefree and target-prime omissions and \(h(p)\) instead of \(1/p\) cost \(o_b(1)\) by actual \(p>N^b\). Since \(\omega(v)\to e^{-\gamma}\), upon multiplication by \(b e^\gamma\) the ordinary term tends to \(B_0\) as \(b\downarrow0\). These same real reciprocal limits apply on any fixed positive interval for the genuine rough seed.

For a disjoint genuinely admitted added subset, take an actual rough squarefree seed \(r\) of exponent in \([.009,.013]\), then real ordered prime labels
\[
 [.014,.020],\quad [.024,.034],\quad [.045,.055].
\]
Their combined exponent with the seed is \(s\in[.092,.122]\). Take the fourth real prime angle in
\([(.251-s)/2-.006,\, (.251-s)/2-.001]\);
then take the fifth true distinct prime so that the whole exponent lies in \([.251,.257]\). The fourth is \(>.055\) on the entire box and at most .0785; the fifth strictly exceeds the fourth and is at most .0915. All five labels are uniquely recovered from the actual integer, as the seed's every prime is at most .013. The growing-prefix deficits of the first three labels are at most .011,.011,.008 respectively; both final labels are smaller than the earlier combined sum. Seed labels have deficit at most .013. Thus \(t+\Delta\le.257+.013=.270\) and the entire genuinely produced word is admitted above \(B_0\). Actual overlapping interval endpoints do not create new terms; one can take fixed inward endpoint limits after the true PNT/reciprocal main. Its normalized contribution to \(b e^\gamma\mathcal G\), after the ordinary seed return as \(b\downarrow0\), is at least
\[
 .004\frac{.006}{.020}\frac{.010}{.034}\frac{.010}{.055}
       \frac{.005}{.0785}\frac{.006}{.0915}
    =\frac{7200000}{26863485000000}>.000000260 .
\]
This is a true reciprocal-product main of disjoint prime factors of a single integer, not a Hardy–Littlewood independence assumption on shifted pairs. In particular choose \(b\) small enough, then \(N\) large enough, that \(b e^\gamma\mathcal G\ge B_0+.000000250=.250000200\). One may simultaneously ensure the total fixed errors in (1) used in the identity below are \(<.000001 M\), because the choice of the trial exponent and all shape margins preceded \(b\downarrow0\). At this fixed b all subsequent asymptotics are in \(N\) only.

Expanding the actual \(J=Q-P\) gives
\[
 G=[J,J]-(c_{N,b}^2-2c_{N,b})M+O(\epsilon_bM)+o_b(M),\qquad
 c_{N,b}\le\frac1{.250000200}.
\]
The resulting genuine positive composite criterion has a sufficient independent lower on its actual \([J,J]\) of \(7.999990M\) with fixed margin; indeed \(1/(.250000200)^2-2/(.250000200)=7.9999808000307\ldots\). The formal criterion is for this new detector and not a lower on the earlier short smooth \(J^2\). No lower of the stated size is obtained, and this does not alter the original signed .048 direct gap.