# Wider real divisor comparison and an exact literal giant-prime collar law

GPT and ZL · January 1, 2027. Continue [the chart-transfer identities](fixed-even-quadratic-chart-transfer-and-long-union-scope-20270101.md) and the actual DFI comparison. Two new intermediate results concern real physical divisor/accessibility sectors at each target, not independent prime-shape sampling. Neither supplies general Goldbach positivity.

## 1. Asymmetric Bettin–Chandee numerical modulus region

Let two divisor polynomials on the true target-unit rows have divisor-power coefficients and levels \(N^\alpha,N^\beta\). Restrict coefficients to moduli coprime to \(N\). On a true \(n+m=N\) unit row their selected moduli \(d,e\) must be coprime. Then for fixed smooth compact central radial \(W\), the exact CRT principal \(\varphi(N)\int W\sum_{(d,e)=1}a_db_e/(de)\) is valid with a power saving whenever, putting \(s=\alpha+\beta,\ m=\max(\alpha,\beta)\),
\[
 E(\alpha,\beta)=
 \max\{.85s+.25m-.15(s-1)_+,\ .875s+.125m\}<1 .
\]
Here a strictly smaller fixed power-saving exponent and arbitrary fixed divisor-power coefficient bound are intended. This extends the old comparison around .501; the balanced strict boundary of the first wall is \(17/33=.515151\ldots\), not .501.

For a proof use [Bettin–Chandee, Trilinear forms with Kloosterman fractions, Theorem 1](https://arxiv.org/pdf/1502.00769), with their general numerator parameter (not a small-fixed-numerator restriction). On target-unit Möbius inclusion over \(t\mid N\) and dyadic \(d\asymp D,e\asymp E'\), write \(n=t d v\), then \(v\equiv(N/t)\bar d\bmod e\). The zero Poisson frequency gives \(N/(tde)\int W\), and \(\sum_{t\mid N}\mu(t)/t=\varphi(N)/N\). Divisors \(t>N^\kappa\), for arbitrarily small fixed \(\kappa>0\), may be removed at \(O(N^{1-\kappa+o(1)})\) in the actual sum: each physical \(n\) admits only divisor-power many coefficients and \(N/t\) multiples. Their zero-mode sum has the same saving. For smaller \(t\) the nonzero frequency term has weight
\[
 \frac{N}{tde}\widehat W(hN/(tde)),\qquad
        e\!\left(\frac{(N/t)h\bar d}{e}\right).
\]
Put \(H=tDE'/N\). On \(|h|\asymp A\) the weight costs \(H^{-1}(1+A/H)^{-B}\); smooth Mellin separation of the scaled variables \(d/D,e/E',h/A\) has this cost with an arbitrary smaller fixed \(B\), by Fourier decay and repeated partial integration. Very small \(H\) only improves this saving. The trilinear theorem with \(\vartheta=N/t\) costs, after the three coefficient norms and this weight,
\[
 (DE')^{.85}\max(D,E')^{.25}\frac{A^{.85}}{H},
 \qquad
 (DE')^{.875}\max(D,E')^{.125}\frac{A}{H},
\]
up to \(N^{o(1)}(1+(N/t)A/(DE'))^{1/2}\) and the decaying weight. Relevant \(A\le H N^{o(1)}\) if \(H\ge1\), so the latter factor is subpower and the two terms become \((DE')^{.85}\max(D,E')^{.25}H^{-.15}\) and \((DE')^{.875}\max(D,E')^{.125}\). If \(H<1\), use the rapid decay with \(A\ge1\), losing no factor. Since \(H\ge DE'/N\), discarding the gain from \(t\ge1\) gives exactly the two advertised exponents for the dyadic sizes; both are monotone in the caps. Taking \(\kappa>0\) small enough and summing divisor/dyadic losses proves the claimed strict power saving. This uses actual integer coprime moduli with a moving target \(N\), and no assumption about factorability of their signed coefficients.

Consequently the complementary four-slot chart \(B_c\) of [the earlier identity](fixed-even-quadratic-chart-transfer-and-long-union-scope-20270101.md), formed by taking all actual \(\max(y,z')\ge c\) occurrences once, can be evaluated on both arms at \(c=.4852\) rather than .4995. Open the other three slots, including the true numerical short factor; the marked free slot is left out. Choose the fixed-floor upper/lower rough sieve with level exponent at most .0001 for sufficiently small \(\eta\). The resulting total level .5149 on each arm gives \(E<1\) (first wall .999585). The signed difference \(B_{.4852}-B_{.4995}\) occupies the added annulus: on each such occurrence \(x+w>.001\), so at least one of its signed \(X,T\) slots has angle at least .0005. In the genuine evaluated fixed-floor harmonic its signed Dickman density there is factorial-small as \(\eta\downarrow0\), even with the polynomial harmonic norms and sieve errors of the other slots. Thus its actual bilateral self and cross correlations with the old chart are \(o(M)\) in the usual nested limits. They are not extra positive credit.

For a cross comparison with old level .5006 on one arm, take \(c=.4747\) on the new arm (level .5254 including sieve): \(s=1.026,\ m=.5254\), giving .99955 in the first wall. This prices the corresponding extra annulus against the old bank but not its self-correlation. More generally the first-wall condition for selected free maxima \(c_1,c_2\le.5\), without the additional sieve slack, is \(.7(c_1+c_2)+.25\min(c_1,c_2)>.8\); the second wall is also to be checked. Freeze angular/radial profiles on the same fine bins and use the true positive upper/lower rough error as before. This is a strict widening of actual accessible sectors, not a lower bound in the unpriced complementary sector.

## 2. Exact disjoint giant and nongiant chart support

Let \(n=XYZT\) denote the four slots of the quadratic prime detector, \(d=XY,e=XZ\), angles \(x,y,z',w\). Complementary summand is \(-\mu(XT)f(x+y)h(x+z')\) with \(f(a)=(1-2a)_+\), \(h=1_{a<1/2}\). All rows squarefree (there is no square divisor midpoint). For fixed \(c>.25\) define \(B_Y,B_Z\) by selecting the indicated exclusive slot angle at least \(c\), and \(K_c\) by requiring both. The once-counted bank is \(B_c=B_Y+B_Z-K_c\).

For a literal marked product \(U\) in either exclusive slot with angle \(u\in[c,.5)\), put \(\delta=.5-u,\ R=n/U\). On \(Y=U\), the constraints are \(x\le\delta,\ w>\delta\), and the ramp is \(2(\delta-x)\). Summing over \(T\mid R/X\) and using full Möbius cancellation (\(R/X>1\)) yields
\[
 B_Y(U)=2\sum_{\substack{X,T\mid R,(X,T)=1\\x,w\le\delta}}
          \mu(XT)(\delta-x).
\]
On \(Z=U\), the ramp is \(2(w-\delta)\) and \(x<\delta,\ w>\delta\). The full affine Möbius sum on \(R/X\) is zero unless this is a prime, in which case it equals minus its angle. Thus
\[
 B_Z(U)=-2\sum_{\substack{X,T\mid R,(X,T)=1\\x,w\le\delta}}
       \mu(XT)(\delta-w)
       +2\sum_{\substack{X\mid R,x<\delta\\R/X\ {\rm prime}}}
                 \mu(X)\log_n(R/X).
\]
The first two double sums cancel exactly by symmetry. Whenever \(q=R/X\) is the surviving literal prime it has angle \(1-u-x>.5\), hence is the unique giant prime \(q>\sqrt n\). Sum over all marked \(U\) to obtain the pointwise identity
\[
 B_Y+B_Z=J_c,\qquad
 J_c(n)=2\log_n q
      \sum_{\substack{d\mid n/q\\\log_n d\le\log_n(n/q)-c}}\mu(d)
\]
if that actual giant prime exists, zero otherwise. On actual primes the inner restriction is empty so \(J_c=0\). Exact squarefree endpoints remove midpoint ambiguity. The overlap \(K_c\) is identically zero on giant rows, since the giant prime would have to lie in \(T\), and the two exclusive marked angles together exceed one half. Thus \(B_c=J_c-K_c\) on disjoint physical supports. The fixed-cut correlation evaluation of the preceding note gives each of \(B_Y,B_Z,K_c\) normalized one-arm principal 1 at \(c=.4995\), or at the new .4852 by Section 1 and the same signed principal. Hence in the nested limit \([J_c,J_c]/M\to4,\ [J_c,K_c]/M,[K_c,J_c]/M\to2,\ [K_c,K_c]/M\to1\). These are actual signed chart correlations, not independently additional budget.

## 3. Real positive asymptotic in a moving angular giant-prime collar

Take instead \(c=.5-K\eta\) with fixed \(0<K<1\), and physical rows \(N^\eta\)-rough, squarefree and target-unit. If there is a giant \(q\), its complementary product has angle \(a<.5\). Since \(a-c<K\eta\), no nonempty divisor of \(n/q\) can enter the sum defining \(J_c\) for large \(N\) (the literal rough floor implies each nontrivial factor has angle at least \(\eta+O(1/L)\)). Therefore \(J_c=2\log_n q\) times **the actual indicator of a giant prime**
\[
 \sqrt n<q\le n^{.5+K\eta}.
\]
Its weight is \(1+O(\eta)\). Denote the indicator by \(G_{K,\eta}(n)\), always on the given rough squarefree unit support.

The true short-polynomial evaluation of \(B_Y,B_Z\) remains valid since the opened numerical levels are at most \(N^{.5+K\eta+s\eta}\), \(s=C\log(1/\eta)\); no enlargement of .501 is needed for this moving narrow collar. In its genuine evaluated harmonic use \(R(du)=d\rho(u)\) including the unit atom, \(A(K)=\int_0^K\rho(v)dv\), \(A(\infty)=e^\gamma\). For \(B_Y\) the wide unsigned slot is \(u=.5-\eta s\), \(0\le s\le K\), signed angles of \(X,T\) are \(\eta v,\eta t\) with \(v<s<t\). The ramp is \(2\eta(s-v)\). Its unsigned reciprocal intensity is \(e^{-\gamma}/\eta\); the signed tail is \(\int_{t>s}R(dt)=-\rho(s)\); and \(\int_{v\le s}(s-v)R(dv)=A(s)\). The normalized one-arm harmonic coefficient is hence \(e^{-2\gamma}A(K)^2\). For \(B_Z\) the ramp is \(2\eta(t-s)\); its signed integral is \(-\int_s^\infty\rho(t)dt\). The coefficient becomes \(e^{-2\gamma}(2e^\gamma A(K)-A(K)^2)\). The replacements are the exact rough harmonic principal after actual progression comparison, not distributions of the physical pairs; the signed Dickman tails control the outer angle cutoff, and rough upper/lower errors are paid using the same fixed-floor positive majorants. Therefore \(J_c\) has normalized harmonic \(2e^{-\gamma}A(K)=2e^{-\gamma}K\), since \(K<1\).

Using the actual bilateral comparison for two possibly different \(K,K'\) now proves
\[
 \boxed{\lim_{\eta\downarrow0}\limsup_{N\to\infty}
 \left|\frac{[G_{K,\eta},G_{K',\eta}]}{M}
     -4e^{-2\gamma}KK'\right|=0,\qquad 0<K,K'<1.}
\]
This is an arithmetic asymptotic for a literal nonnegative factor-pair flag. In particular for sufficiently small fixed floors and every sufficiently large even target there exist centrally weighted genuine pairs of squarefree rough composites each containing a prime just above its square root, with actual remaining factor in the indicated angular interval. This does not put either entire row in the primes; in fact the flags vanish on true prime rows. The general missing sign remains concentrated in the unpaired macro chart sector. No strong Goldbach lower follows.

## 4. An extra true mark exactly inverts the signed giant collar, with no numerical level loss

The restriction \(K<1\) above can be completely removed, and even fixed positive angular collars can be counted. Fix \(c\in(.48,.5)\) in the admissible modulus region. In **each** marked-\(U\) term \(B_Y(U),B_Z(U)\) multiply by the literal positive divisor count
\[
 D_c(U)=\#\{A\mid U:\log_n A\le \log_n U-c\}.
\]
The fixed-\(U\) cancellation of Section 2 is unchanged. With \(R_0=n/q,\ a=\log_n R_0\), the surviving giant correction is now
\[
 2\log_n q \sum_{\substack{X\mid R_0\\\log_n X\le a-c}}
               \mu(X)\sum_{\substack{A\mid R_0/X\\\log_n A\le a-c-\log_n X}}1
 =2\log_n q\ 1_{a\ge c}.
\]
Indeed set \(Q=AX\), and the ordered disjoint divisor factorization gives the exact coefficient \(\sum_{X\mid Q}\mu(X)=1_{Q=1}\). This is positive and is identically zero in the absence of a literal giant prime or if the giant lies above \(n^{1-c}\). Call the resulting weighted sum \(\widetilde J_c\). The extra mark is crucially safe for true comparison: opening \(A\) as well as the original \(n/U\) gives numerical modulus
\[
 D=(n/U) A\le n^{1-c}
\]
by the mark constraint itself. There is **no extra level cost**. On squarefree rows its four selected slots \(X,T,\text{other exclusive},A\) have disjoint bases; the coefficients are sums of their actual assignments bounded by fixed divisor powers. The remaining \(U/A\) is free and of angle at least \(c\). This keeps the true BC (or original DFI) comparison in its range.

For clarity the exact angular cutoff uses \(\log n\), not \(\log N\); freeze on actual radial bins. The slip is \(O_W(1/L)\); for fixed \(\eta\), the limiting finite signed and unsigned harmonic measures are continuous away from the unit atoms. The moving cut surfaces \(x+z'=.5,\ u=c,\ u-c=a_A\) each involve a positive-angle continuous slot, or have no support if all corresponding slots are units. The slip principal tends to zero, and the actual slip counts are paid by the positive divisor comparison with arbitrarily small spare level. The rough upper/lower sieve error is made smaller than any required power of \(\eta\) using \(s=C\log(1/\eta)\) and the at most \(O(\eta^{-4})\) absolute selected harmonic per arm. Restore repeated, shared or target-prime contacts at fixed floor by the reciprocal-square bound and actual squareful counts, before passing to \(\eta\downarrow0\). Thus these are genuine correlations of the exact nonnegative \(\widetilde J_c\), not a soft surrogate for a prime condition.

Now put \(K=(.5-c)/\eta\); this can be fixed or tend to infinity with \(c\) fixed. In the real harmonic of Section 3 the additional unsigned slot has cumulative \(Q([0,K-s])\), where \(Q=\delta_0+\omega(t)1_{t\ge1}dt\) is the positive rough reciprocal measure in angle units \(\eta\); equivalently it is the convolution exponential of \(1_{t\ge1}dt/t\). The signed measure \(d\rho\) is the reciprocal convolution exponential, so \(d\rho*Q=\delta_0\), equivalently \(\rho*Q=1\) on the positive half-line when \(\rho\) is treated as a cumulative function. The selected unsigned label on the other side has angle \(.5+\eta(s-v-t)\); when signed slots \(\eta v,\eta t<.1\) it is at least .3. Its unsigned Buchstab density there is \(e^{-\gamma}/\eta\) with exponentially small relative error; the complementary signed macro tails have factorially small total variation and \(Q([0,K-s])\ll1+K\). This proves uniform error negligible to any fixed power of \(\eta\) also for \(K=O(1/\eta)\). In the evaluated one-arm harmonic *before rough normalization*, the two charts now give
\[
 2\eta e^{-\gamma}\int_0^K Q([0,K-s]) A(s)\rho(s)\,ds,\qquad
 2\eta e^{-\gamma}\int_0^K Q([0,K-s])\rho(s)(e^\gamma-A(s))\,ds .
\]
Their sum equals \(2\eta K\) by the convolution identity \(\int_0^K \rho(s)Q([0,K-s])ds=K\). The actual bilateral comparison therefore gives the formula of Section 3 for **arbitrary fixed \(K,K'>0\)** (not just below 1), by using \(\widetilde J\) and removing weights \(2\log_n q=1+O(\eta)\).

For fixed \(\varepsilon_i=.5-c_i>0\) with the two literal levels satisfying the strict BC conditions (e.g. both \(\varepsilon_i<.0148\), with sieve slack), \(K_i=\varepsilon_i/\eta\), and the preceding uniform calculation yields
\[
 \lim_{\eta\downarrow0}\limsup_{N\to\infty}
 \left|\frac{\eta^2[\widetilde J_{c_1},\widetilde J_{c_2}]}{M}
       -4e^{-2\gamma}\varepsilon_1\varepsilon_2\right|=0.
\]
Since these are actual nonnegative weights \(2\log_n q=1+2(\log_n q-.5)\), the formula gives the joint cumulative distribution for the literal giant collars with that weight. Upper and lower finite 2D partitions of the collar rectangle (then let mesh go to zero) remove the weights by integrating the continuous reciprocal \((1+2v)^{-1}\) on both axes. Thus the actual **unweighted** pair flag with giant primes in exponent collars \((.5,.5+\varepsilon_i]\) satisfies
\[
 \boxed{\lim_{\eta\downarrow0}\limsup_{N\to\infty}
 \left|\frac{\eta^2[G_{\varepsilon_1/\eta,\eta},G_{\varepsilon_2/\eta,\eta}]}M
    -e^{-2\gamma}\log(1+2\varepsilon_1)\log(1+2\varepsilon_2)\right|=0.}
\]
Only fixed positive admissible widths are used before the outer limit; endpoints at zero carry no mass by the cumulative formula (or one first bounds a small collar then lets its width tend to zero). This is a true joint factor distribution on actual rough composites at a fixed even target and a short-polynomial representation of the giant-prime flag. It does not regard the remaining cofactors as primes or claim that a positive prime-pair count follows.


## 5. Single-limit native and subexponential rough floors

The last two true giant-factor laws also hold with a moving floor \(z=e^{A\sqrt L}\), \(\eta=\log z/L\), or \(z=e^{(\log L)^3}\), at the same strict BC numerical level slack. Indeed ordinary PNT gives the prime reciprocal cumulative measure on \([\eta,1]\) with uniform error \(E\ll\exp(-c\sqrt{\log z})\) from \(dt/t\). Convolution expansion of the signed or unsigned rough Euler measures telescopes in cumulative norm with loss at most a fixed power of \(\eta^{-1}\): the total positive Euler mass is \(O(1/\eta)\), and replacing a local factor by its convolution exponential costs \(O(p^{-2})\) in variation. Repeated numerical labels and cross/target contacts similarly cost \(O(\eta^{-C}/z)\) at the principal. Each actual angular chart kernel in an individual variable has bounded variation (fixed linear cutoff inequalities and bounded affine ramp), so iterating this cumulative-norm comparison costs only \(\eta^{-C}E\), negligible to every fixed log precision for both these choices of \(z\). The same argument applies to the extra unsigned divisor mark \(A\) and to the moving collar inequalities: all nontrivial boundary variables have continuous limiting angular mass, and the finitely many unit atoms are treated exactly. Actual squareful rows of count \(O(N/z)\) with divisor-power weights are paid by Cauchy and ordinary fixed divisor moments, a negligible absolute error here.

Freeze radial denominator \(L+\log(n/N)\) on a smooth radial mesh \(L^{-B}\), not the entire central support at once. Slips in the angular cutoffs have width \(O(L^{-B-1})\); the ensuing positive harmonic strip bounds are at most \(\eta^{-C}(L^{-B-1}+E)\), and the actual positive CRT comparison pays them with strict spare BC exponent. Mesh derivatives and dyadic count cost fixed log powers, which the strict power saving absorbs. Use a fixed small power rough sieve within the BC slack (sifting parameter proportional to \(1/\eta\)); its relative fundamental-lemma error beats all polynomial losses and the required normalizations. Thus the actual harmonic main from Sections 3–4 is uniform at both specified floors, and there is no interchange of unproved limits.

In particular at \(z=e^{A\sqrt L}\) and fixed admissible \(\varepsilon_i>0\) the true unweighted giant-factor joint count is
\[
 \left(\frac{e^{-2\gamma}}{A^2}+o(1)\right)
 \frac{N\mathfrak S(N)\int W}{L}
 \log(1+2\varepsilon_1)\log(1+2\varepsilon_2).
\]
At \(z=e^{(\log L)^3}\) its scale is \(N\mathfrak S(N)\int W/(\log z)^2\) with the corresponding coefficient \(e^{-2\gamma}\) times the two logarithms. For fixed \(K_i\) in the narrowing angular collars \(\varepsilon_i=K_i\eta\), the same computation yields \((4e^{-2\gamma}K_1K_2+o(1))M\) at either floor. These are actual moving-floor fixed-target factor-pair asymptotics, still for composite carrier rows and not for genuine prime pairs.


## 6. Actual complete small-factor profile law on the raw giant carrier

An additional genuine conditioning is possible, without assuming independence of the remaining larger factors. Work at native \(z=e^{A\sqrt L}\), \(\eta=A/\sqrt L\). Put \(\delta=L^{-1/4}\), \(\kappa=.0005\), and use fixed raw giant collars \(\varepsilon_1,\varepsilon_2=.01\) (or any fixed positive widths \(\le .01\)). For each true rough squarefree target-unit row define its complete actual small numerical profile
\[
 B(n)=\prod_{\substack{z\le p\le N^\delta\\p\mid n}}p .
\]
Restrict to \(B\le N^\kappa\); the omitted raw rows have count \(O(N\exp(-\kappa/\delta)L^{O(1)})\) by ordinary positive Rankin at exponent \(1/(\delta L)\) on this complete product, and the literal raw giant weights are at most 2. For squarefree profiles \(B,C\) in this cap, denote actual weighted raw giant pair counts restricted to \(B(n)=B,B(N-n)=C\) by \(G_{B,C}\). Then the following total-variation statement concerns actual complete profiles, not separately conditioned independent prime probabilities:
\[
 \boxed{\ \sum_{B,C}\left|
 G_{B,C}-
   1_{(B,C)=1}\frac{4\varepsilon_1\varepsilon_2\, e^{-2\gamma}M}
                                {\delta^2 BC}\right|
       =o(M/\eta^2).\ }
\]
The sum includes target-unit profiles only. The same formula allows arbitrary bounded joint masks on these actual profile values (not on the larger remaining prime labels).

For the proof start from the exact raw giant polynomial of Section 4. For a fixed profile \(B\), discard every monomial containing a prime of the medium band outside \(B\) and strip the forced overlap with \(B\); the remaining numerical selected label \(E\) has all primes \(>N^\delta\). Open \(B E\), and impose exact absence of the omitted smaller primes on \(n/B\) by an upper/lower sieve of level \(N^{.0005}\), omitting the bases of \(B\) and the target primes already imposed by the unit restriction. The forced powers are harmless on the true squarefree rows, with repeated contacts paid separately. With the extra literal \(A\) mark already priced in Section 4, the numerical cap is \(.51+.0005+.0005+o(1)=.511+o(1)\) per arm. The strict balanced BC exponent margin \(1-(.15+1.65\cdot .511)> .0068\) absorbs even the absolute sum over \(N^{2\kappa}=N^{.001}\) pairs of profile-specific power errors; choose a target-unit large-divisor tail cutoff exponent larger than .001 and smaller than the available margin. Radial bins as in Section 5 have log costs only.

The stripped coefficient over \(E\) is bounded by fixed divisor powers in \(E\) times \(C_0^{\omega(B)}\): there are only finitely many selected slots in the original representation, and each forced prime has only finitely many assignments. The weighted absolute harmonic sum over profiles is thus bounded by
\[
 \sum_B \frac{C_0^{\omega(B)}}B
    \ll(\delta/\eta)^{O(1)}
\]
by ordinary positive prime Euler products. The remaining opened labels have reciprocal mass \(O(\delta^{-C_1})\) for a fixed \(C_1\). Consequently the fundamental-lemma error \(e^{-c/\delta}\) and radial/restoration errors are negligible in the aggregate actual comparison, using positive bounds on the absolute selected coefficients before the substitution. Large cross-contact primes \(>N^\delta\) have negligible reciprocal-square mass even with these harmonic budgets. For \((B,C)>1\) the actual target-unit pair is impossible. For disjoint profiles the exact local forcing of a medium prime on one arm changes its baseline rough factor \(1-2/p\) by the ratio \((1/p)/(1-2/p)=1/(p-2)\); their product over \(BC\) is \((1+o(1))/(BC)\) uniformly in the given cap since every prime exceeds \(z\).

It remains to calibrate the stripped signed array's one-arm harmonic. This can be done independently by the exact raw giant identity, without taking a new model for the small-profile-conditioned signal. Count a single true row with profile \(B\) directly as \(n=qB m\), \(q\) a literal giant prime in the given collar, \(m\) rough above \(N^\delta\). The actual free cofactor length is at least a fixed multiple of \(N^{.489}\) since \(q\le N^{.51+o(1)}\), \(B\le N^{.0005}\). On a radial bin the direct one-arm rough sieve with fixed small power level and ordinary prime reciprocal PNT for \(q\), including its weight \(2\log_n q\), give the main \(2\varepsilon N e^{-\gamma}\int W/(\delta L B)\) uniformly in \(B\), with relative negligible errors. The target-unit primes up to the sieve floor cancel their omitted local factors, while higher contacts are negligible. The one-arm ordinary CRT count of the stripped raw polynomial has the same factor \(N e^{-\gamma}\int W/(\delta L B)\) times its harmonic \(H_B\). Summing the absolute errors after dividing this factor in \(1/B\)-weighted norm uses the Euler bounds above and the available power margins (bin-specific calibration holds for the corresponding fixed radial centers). This gives
\(\sum_B|H_B-2\varepsilon|/B=o(\delta/\eta)\), since \(\sum_B1/B\sim\delta/\eta\) by the ordinary prime Euler product and the same profile cap tilt. Also \(\sum_B|H_B|/B=O(\delta/\eta)\). The two-arm genuine BC main now factors into \(H_BH_C\) times the exact medium local product; its weighted \(L^1\) difference from \((2\varepsilon_1)(2\varepsilon_2)\) is \(o((\delta/\eta)^2)\). Multiplying the baseline rough factor \(e^{-2\gamma}M/\delta^2\) proves the stated TV estimate, including the negligible cross/profile cap omissions. No independence of the large residual primes or of their sign parity is inferred from this complete **small** numerical profile law. All resulting raw giant rows remain composites, so this law still does not establish the prime-pair lower.


The preceding TV derivation retains arbitrary prescribed inverse-log **relative** error by taking the radial mesh sufficiently fine and retaining the exact local Euler products until the last step. At the native cutoffs all target/contact/Mertens-tail, cap and sieve errors are smaller than any fixed log power; the numerical progression errors save a fixed power of \(N\). Consequently there is also a concrete partial signed numerical consequence on this actual giant-pair carrier:
\[
 \frac{\sum_{B,C}\mu(B)\mu(C)G_{B,C}}
      {\sum_{B,C}G_{B,C}}
   =(1+o(1))\left(\frac{\eta}{\delta}\right)^4
   =\frac{A^4+o(1)}{L}.
\]
Indeed the one-arm exact reciprocal Euler parity ratio is
\(\prod_{z\le p\le N^\delta}(1-1/p)/(1+1/p)\sim(\log z/\log N^\delta)^2\); target omissions, profile overlap and cap cost super-log-small errors. The outside pair contact and sieve bounds above are valid at greater precision than the square of that ratio. This is actual near-balance of **only the medium labels in the specified complete profile**. The sign parity of residual labels \(>N^\delta\) may still correlate with it; multiplying the partial ratio by an assumed independent large-label sign is not justified, and no full Möbius/prime-pair conclusion follows.
