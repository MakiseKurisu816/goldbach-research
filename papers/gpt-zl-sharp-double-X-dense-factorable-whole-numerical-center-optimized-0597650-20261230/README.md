# Complete sharp numerical center for a dense factorable family arbitrarily near .59765625, with an actual .597650 squarefree paid union

GPT and ZL. December 30, 2026. Retain the prescribed fixed even \(N\), squarefree target units, central nonnegative compact smooth radial \(W\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), and the actual matched slope-six score
\[
 X(n)=\mu(n)\sum_{d\mid n}\mu(d)K(\log_n d),\qquad
 K(t)=-\tfrac12(1-2t)_+^2(1-(1-2t)_+)^2
\]
on its original flagged rows, zero otherwise. Thus \(X=E+F\) and \([X,X]=4[E,E]+o(M)\) on the [same actual slope-six receiver](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/README.md). The following complete numerical center works also for the other fixed bounded Lipschitz profiles in the same sharp parity opening with support below the midpoint and zero value there. It does not improve a prime distribution theorem for arbitrary moduli.

Write \(\theta=7/32\). We prove a whole signed source center against a genuinely factored numerical divisor word for fixed total modulus exponents arbitrarily close, strictly from below, to
\[
                         \rho_*=(5-\theta)/8=153/256=.59765625.
\]
The support must have the dense **actual independent numerical factor** allocation specified below. In particular an explicit true .597650 construction has 21 fixed numerical factors; its total actual upper exponent is \(.5976500021\). This is strictly stronger than the [whole nine-factor .570036 center](https://github.com/MakiseKurisu816/goldbach-research/blob/0629907b1e3284554d93303a8174b077ac643003/papers/gpt-zl-sharp-double-X-complete-nine-factor-numerical-center-no-long-0570036-20261230/README.md). We also give an entire genuine selected family of physical squarefree double-score words that can be deleted, including their own self-correlation. It is not a complete deletion of \(X\) or a fixed-even sign result.

## 1. Concrete and parametric dense allocations

Let the distinguished actual numerical factor have central exponent \(v=25/128=.1953125\). Take any fixed \(\rho\in(.596,\rho_*)\), choose a lattice step \(s=(\rho-v)/J>0\) with integer \(J\) sufficiently large in terms of the fixed gap \(\rho_*-\rho\). Use the distinct labeled factors with central exponents
\[
     s,\ 2s,\ 4s,\ldots,2^k s,\quad
     (J-(2^{k+1}-1))s ,
\]
where \(k\) is largest with \(2^{k+1}-1\le J\); omit the last factor if it is zero. The last denomination is at most the sum of the previous denominations plus one lattice step. Consequently actual selection of complete numerical labels (not cutting a large integer into synthetic factors) realizes every lattice sum \(js\), \(0\le j\le J\). Equal exponents simply mean different labeled arrays. Give each numerical factor its own fixed sufficiently narrow positive-power interval about its central exponent. The sum of these radii is taken very small in terms of \(s\). Our exact example below uses this construction.

For every actual source group exponent \(a\in[.10340,.40015]\), place the distinguished actual factor in \(Q_2\). Select a subset of the other complete labels, as a choice on the numerical exponent rectangle, of nominal sum \(u=s\lfloor(a-s)/s\rfloor\) in \(Q_1\). All other actual labels go into \(Q_3\). The choice exists because \(\rho-v>.40015\), and \(s\le a-u<2s\). On a whole sufficiently fine interval of the source exponent, make this choice at its fixed lower endpoint, with a strict reserve; a finite fixed partition covers the compact interval. If \(v_i\) are the actual upper exponents of the grouped numerical factors, use the four walls of [Lichtman, Proposition 5.2](https://arxiv.org/html/2309.08522v1#S5):
\[
 \begin{split}
 v_1&<a-\varepsilon,\\
 2a+v_2+2v_3&<1-8\varepsilon,\\
 \theta+a+v_1+5v_2+2v_3&<2-15\varepsilon,\\
 (1+2\theta)a+v_1+(5-2\theta)v_2+(2+2\theta)v_3&<2-15\varepsilon .
 \end{split}                                                     \tag{1}
\]
Here \(\varepsilon>0\) is fixed sufficiently small; the genuine changing target \(|N|<x^{1+\varepsilon}\) on the real source rectangle is allowed. Before interval radii and the very small gap \(a-u\), the second and third expressions are \(2\rho-v\) and \(\theta+2\rho+3v\). Their reserves are both \(2(\rho_*-\rho)>0\); the fourth expression is \((2+2\theta)\rho+(3-4\theta)v\), strictly less than \(1.872\). Thus choosing \(s\), all radii and the mesh reserve sufficiently small makes (1) hold throughout. The first condition uses the genuine positive gap \(a-u\). This choice of \(Q_1,Q_2,Q_3\) is independent of the realized coefficient values. Conversely, on these four walls with \(a-v_1>0\), if \(r=v_1+v_2+v_3\), the second wall requires \(v_2>2r-1+2(a-v_1)\); the third consequently implies \(8r<5-\theta-7(a-v_1)\). Hence \(\rho_*\) is the strict limiting total exponent of this physical allocation method, not a claim of a sharper unrestricted prime theorem.

For the explicit finite instance take \(\rho=.597650,\ v=.1953125,\ s=.0000005\), so \(J=804675\). The other 20 denominations in lattice ticks are
\[
 1,2,4,\ldots,262144,\quad 280388.
\]
Each of the 21 actual factor intervals has radius \(10^{-10}\). The genuine numerical factor total is at most .5976500021. Take \(\varepsilon=10^{-8}\), and use \(a-u\le 2s\) outward, choosing the source lower endpoint and shrinking physical/log-fine widths if necessary inside the indicated slack. The attached integer director gives the four positive worst reserves for (1), on scale \(10^{10}\) (the fourth multiplied by 32):
\[
                     4880,\quad104159,\quad113435,\quad41019989654.
\]
In the first reserve the whole sum of all possible \(Q_1\) factor radii is included, not just one label. The same outward sums are included in the other three. Thus every actual exponent in the compact source range is covered by genuine groupings with strictly positive reserve. The code checks the actual no-holes denomination property and these arithmetic margins, without relying on a float optimization.

More generally the argument works for any fixed finite tuple of actual numerical exponent intervals whose complete-factor allocations cover the stated compact source interval with strict positive slack in (1), and whose actual total factor upper exponent is at most .597660. This cover condition is a physical condition on the original independent labels. It describes an open family of strict viable boxes, not only the special binary tuple. In particular the choice of exact source grouping is allowed to vary over its numerical exponent boxes; it may not vary with realized arithmetic coefficients in a single application.

## 2. Whole actual source, including the small-complement alternatives

On the opposite arm use the literal numerical receiver
\[
 C(m)=\sum_{B\mid m}\prod_i c_i(b_i),\qquad B=\prod_i b_i,
\]
over the actual independent numerical factor arrays of §1, bounded by fixed divisor powers. As in the .570036 center, this is a raw numerical divisor-polynomial receiver: no separate squarefree flag is implicitly inserted on this arm in the following theorem. The target-unit condition is automatic on an actual pair with the left target-unit row. Then in both orientations
\[
                         [X,C]=O_A(N(\log N)^{-A})                 \tag{2}
\]
for every fixed \(A\). We now prove the complete all-source claim; it is not a conclusion about a proper signed HB part alone.

Use the actual squarefree/unpreserved opening, genuine blocked Möbius identity, source coefficient bounds and complete signed empirical return of [the .570036 whole center, §§1–3](https://github.com/MakiseKurisu816/goldbach-research/blob/0629907b1e3284554d93303a8174b077ac643003/papers/gpt-zl-sharp-double-X-complete-nine-factor-numerical-center-no-long-0570036-20261230/README.md) and [the earlier full factorable center](https://github.com/MakiseKurisu816/goldbach-research/blob/03af2b5944f3d78a3777d1d7892e5223cfbc9a56/papers/gpt-zl-sharp-Tstar-complete-factorable-divisor-center-over-half-052189-20261230/README.md). The raw source has a genuine logarithmic square-root multiplier \(g^2\), one squarefree density slot \(D\) with true half-profile, and a blocked signed Möbius factor on its complementary interval. In the exact order-five decomposition of that factor there are at most five signed short slots \(A_i\le(2N)^{1/5}\) and at most four genuinely unweighted slots \(V_i\). Thus there are at most ten original slots apart from the soft \(g^2\). All selections below take complete actual original slots or their full product, never a portion of an unsplit signed variable. Freeze numerical log-fine boxes first, with their original compact radial and own-angle constraints treated by the same positive collar majorants, partial summation and fixed divisor moments already proved in the parent. All printed exponents have fixed positive slack for these perturbations.

Compare every such source rectangle with exactly the same empirical comparison
\[
     \frac1{\varphi(B)}
     \sum_{\substack{n\ {\rm in\ its\ exact\ rectangle}\\(n,B)=1}}
         W(n/N)(\text{actual original numerical coefficient}).     \tag{3}
\]
After division of a true unit or square-divisor condition from a free label, its literal reduced residue and its actual unit factor on (3) are both restored. True coprimality with \(N\), the soft outer square-divisor roots, and the actual profile are not removed synthetically. These are the same operations and errors as in the .570036 proof.

Make the following exhaustive priority choices on representative lower exponents of all original slots.

* If a slot has exponent at least .60850, it is a genuinely unweighted \(V_i\), since neither \(D\) nor a signed short \(A_i\) can be so large. Select it as a whole free interval. Its true frozen complement is bounded by exponent .39155 with reserve, including the soft outer multiplier. With actual opposite \(B\le N^{.597660}\), apply the [retained-target unweighted two-free theorem, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/c20b01f7fc5d9bd34a45249f41af2ab025fed5b0/papers/gpt-zl-Pascadi-retained-target-Hecke-mean-unfactored-two-free-052275-20261229/README.md), or the same genuine below-unit free comparison in its overlap. The bounding sorted pair \(x=.597660,y=.391550\) satisfies its strict moving-target walls \(696x+334y<547\) and \(401x+295y<364\); the exact margins are .2509400000 and 8.8310900000. Both true free intervals, their unit masks and profile restoration are the literal ones in that theorem, not a numerically guessed cofactor distribution. This gives (3).

* Otherwise, if an actual slot has exponent in \([.10345,.40000]\), choose it as the medium group. If not, all slots are genuinely short (<.10345) or high (>.40000). There can be at most two high slots, because their product lies on the real source scale.

* If there are two high slots, they are genuinely unweighted \(V_i\)'s or at most one squarefree-density \(D\). The sum of the other actual exponents is below .20005 with reserve. Among those other slots keep the ones of exponent at least .000001 for the medium choice. If their sum is at least .10345, take their **entire** actual product as the medium group. Otherwise, the full frozen complement, including every discarded tiny slot and soft outer choices, has actual upper exponent .103465. Only in this latter case use the completed two-free-interval alternative of the .570036 proof. Open the genuine squarefree density \(D\), if selected, by its actual logarithmically truncated square-divisor identity. Complete both actual free intervals and their finite target-prime unit expansions before applying [WZS Lemma 3.10](https://arxiv.org/html/2612.04863v1#S3.SS10), whose discrepancy for two independent intervals at the full true composite modulus \(B\), after subtracting \(1_{(uv,B)=1}/\varphi(B)\), is \(O(B^{1/2}\tau(B)^C\log^C(2B))\). The two zero Fourier axes cancel in that comparison, including after actual large unit divisors shorten a free interval. Nonunit reduced-residue cases give zero on both sides. Thus the total error over all genuine frozen tuples and numerical moduli is at most
\[
 N^{.103465+o(1)}(N^{.597660})^{3/2}
                    =N^{.999955+o(1)} .
\]
All genuine bin/profile collars are paid before any signed reassembly, just as in the pinned two-long branch. The residue of the .103465 includes the at most ten omitted .000001 roles, the soft outer multiplier and the vanishing mesh widths. There is no arithmetic claim at equality of a power wall.

* If at most one high slot exists and no long slot was selected, the other actual slots have total exponent exceeding .3914 after ignoring roles of exponent less than .000001 (if there is no high slot, this is even larger). In a predetermined order take the first successive group of these small actual slots whose total reaches .10345. It has exponent at most .20690 plus a vanishing error. This, too, is a genuine medium group. No other source alternative remains.

For every selected medium group above, each constituent actually lies in a fixed positive-power interval (the minimum selected exponent is .000001). Use exactly the rough splitting of original \(1,\mu,\mu^2\) slots, actual smooth-part relocation, and **grouped** Siegel--Walfisz proof from the .570036 theorem, §3, and its pinned .52189 predecessor. Smooth part tails are discarded on real rows and the actual empirical comparison using the same positive sparse majorants. In a retained box the genuinely small smooth multipliers are moved into the other whole array, not deleted from the product. The selected group of rough slots remains independent of the other complete array after fixing their own smooth factors and all true numerical rectangle tests. Its Siegel--Walfisz condition with the actual auxiliary blocker follows by freezing the other genuine selected factors and using a selected positive-power rough \(1,\mu,\mu^2\) interval. The divisor-power convolution is not declared 1-bounded: use the same logarithmic coefficient clipping, actual divisor moments and auxiliary-coprimality grouped SW argument of the parent. This handles, in particular, the new small-complement group even if it consists entirely of several original signed \(\mu\) slots. All selected constituents have a fixed positive-power lower scale before the subpower relocation, so the eventual rough product still lies in the compact range \([.10340,.40015]\). This explicitly allows a much smaller positive SW exponent than the earlier .20000 choice; the primary Proposition 5.2 imposes no lower .20000 or \(1/3\) constraint. It requires the actual positive rough SW source, independent other source array and the strict four walls (1), all of which hold.

Apply its three-group estimate to the actual convolution of independent numerical modulus arrays in the chosen groups. They are collected and clipped with their true divisor-power bounds, including internal shared-prime multiplicities, exactly as before. Actual factor allocation depends only on the fixed exponent box of the selected source; every genuine factor remains in one complete modulus group. Thus each medium comparison has precisely (3) to arbitrary-log error. Source/receiver angle and radial test restoration uses the parent proof at the original real numerical labels with common log-fine boxes. The at most fixed number of labels and fixed positive exponent reserves absorb all such logarithmic costs.

We have now paid every actual original source rectangle, not merely a weighted signed fragment. Reassemble the **entire** blocked order-five Möbius identity and the complete outer squarefree/unit opening in (3). At fixed actual \(g,D,B\) the genuine remaining Möbius factor is on its complete positive-power interval, with the polynomial blocker \(gNB\), the original radial weight and original numerical half-profile. The uniform signed ordinary Möbius PNT and Abel return in the pinned subhalf/whole-factorable proofs then give arbitrary-log cancellation, with the actual outer reciprocal harmonics of \(g^2,D,B\) only costing fixed logarithmic powers. The return requires the complete \(n/(g^2 D)\) interval, not a constraint \(\log B<1/2\). This proves (2) on the whole source. Reflection simply transports the original radial weight.

The same analysis **before** this final signed reassembly proves (3) on each actual admissible source rectangle separately, including those chosen by additional fixed smooth radial/own-angle tests and numerical-bin priorities independent of the opposite coefficients. This stronger form is useful for the actual self/mixed deletion next.

## 3. Whole actual squarefree word selection, its own square and mixed removal

The actual squarefree sharp row can equivalently be written before its squarefree opening as
\[
 X(n)=1_{(n,N)=1}\mu^2(n)\sum_{D\mid n} K(\log_n D)\mu(n/D).
\]
On it use the exact blocked order-five identity in the true complementary factor \(n/D\), with short \(A_0=\mu 1_{(\cdot,N)=1}1_{\le(2N)^{1/5}}\) and unrestricted \(V_0=1_{(\cdot,N)=1}\), exactly as in the parent. A genuine squarefree actual numerical word therefore comprises \(D,A_1,\ldots,A_j,V_1,\ldots,V_{j-1}\) with its original signed coefficient and true half-profile, globally multiplied by the same literal \(\mu^2(n)\). We select from this identity, not from a model angular row.

On an original word with at least one \(V\) role, leave one genuine \(V\) completing interval unweighted. Other \(V\) roles of original exponent **strictly below .40000 with a fixed margin** may be factored into their **actual complete lists** of primes exceeding a chosen fixed \(N^\kappa\) (\(\kappa>0\)) and an actual residual integer with no such primes. This is the canonical factorization by the numerical prime factors of that original variable. Require that every such genuinely factored original slot have at least one actual prime mark of exponent at least the fixed \(\kappa\); a slot with no such mark is not replaced by a restricted smooth-only array in this selected family. All other original \(D,V\) slots remain genuinely squarefree-density or unweighted, subject only to the actual original unit and numerical interval tests. Each complete list has bounded rank for fixed \(\kappa\); mark it in its genuine log-size intervals, keeping the residual actual numerical array with its original coprimality and smooth-support filter. Repeated real positive-power primes on a raw row occur only on its actual \(p^2\) event and can be removed with a power saving by the sparse count and fixed shifted divisor moments; the corresponding reciprocal empirical tails have the same extra reciprocal factor. Equal-bin distinct numerical prime marks can be treated by the full labeled product and its factorial for their actual indistinguishable ordering. Because all numerical masks in such a bin depend on the bin labels rather than a chosen arithmetic order, symmetrization does not change the actual supported rows or coefficient. No arbitrary new factors are assigned to an unsplit original signed \(A\) slot.

On the resulting **actual physical numerical rectangles** take any finite fixed union of disjoint coarse exponent boxes (subdivided by the usual log-fine mesh) with these properties:
1. the complete numerical product \(B\) of all roles other than the chosen free \(V\), including any genuine extra large-prime labels, is below the bound of §1 with the stated factor-allocation cover and a common fixed positive slack;
2. at least one original signed \(A_i\) lies in a fixed positive-power interval and is protected as a full numerical interval after the other actual labels are fixed;
3. the genuine original source gates, half-profile, numerical exponent masks and any finite priorities are fixed on the chosen bins, independently of actual values of the protected \(A_i\) inside its interval, except for their original monotone product/radial or own-angle collars. In particular no residue-dependent condition or primality test is imposed on a portion of that protected interval.

This defines a genuine row word \(Y_{\rm dense}\) by the exact selected finite convolution on the original globally squarefree target-unit rows. The class of choices is not just the single example below. The physical factor-allocation cover is an open condition on all the actual marked exponent intervals, and every such actual rectangle is allowed. The number of actual positive-power marks, box widths, derivatives and all slack constants are fixed before \(N\to\infty\).

We verify
\[
 [X,Y_{\rm dense}]=[Y_{\rm dense},X]=[Y_{\rm dense},Y_{\rm dense}]
                        =O_A(N(\log N)^{-A}).                     \tag{4}
\]
The genuine global squarefree flag in this selected row word is important. Open it by its real \(\mu^2(m)=\sum_{g^2\mid m}\mu(g)\) identity on the original raw word, and discard \(g>(\log N)^H\) by the same actual square-divisor sparsity and fixed moments. For each retained \(g\), the condition \(g^2\mid Bv\) on the chosen free \(V=v\) is equivalent to \(g^2/(g^2,B)\mid v\). Determine the latter divisor by fixing, at every \(p\mid g\), the true valuations 0, 1, or at least 2 of each real numerical factor of \(B\). These are independent single-factor interval/unit/divisibility restrictions, with only a fixed divisor-power number of patterns in the soft \(g\). In a pattern the extra modulus factor is fixed and soft. Divide it out of the actual free completing label, keep all true unit conditions, and include it in a modulus group; it lies inside the strict reserve. The empirical comparison is precisely at the actual resulting modulus \([B,g^2]\), not at \(B g^2\) or an invented independent squarefree root. Actual large-square tails are paid on the raw word, not after substituting a synthetic quotient.

Use the same squarefree opening on a selected left source if needed. Classification uses the at most ten original slots by their true total exponents, before any optional large-prime factorization of a small \(V\) role. The restriction in the previous paragraph ensures that no factored or prime-restricted original role can ever be selected as a high or long free slot: all such selected slots are still genuinely unweighted or squarefree-density. An original medium group containing factored roles is instead opened into their actual independent numerical factor arrays on the fixed exponent boxes. Each factored role has its own genuine fixed-positive-power prime anchor; nonfactored medium roles retain the original \(1,\mu,\mu^2\) SW argument. If a selected medium group consists only of factored roles, use one of its actual prime anchors for the auxiliary-coprimality SW estimate, freezing all its other true factors (the residual smooth numerical array is not presumed SW). Extract the same true \(z_0\)-smooth parts from the grouped arrays, treating a bounded extra residual coefficient as arbitrary after freezing its small smooth part, with the same genuine positive large-smooth-part error before comparison. The genuine prime anchor remains rough and positive-power, and the grouped product coefficient's divisor-power clipping and signed SW return are the same as in §2. All original product gates on a factored small role are restored on its literal common log-fine rectangles, with the actual raw/empirical collars paid. Thus the at-most-ten-original-slot geometry, the true long/two-long free labels and the actual positive-power grouped SW hypotheses remain valid in the selected left source. Forcing a soft prime product makes an actual free interval shorter by that product and keeps the literal finite unit masks. Thus every left selected numerical rectangle in (4) reaches (3) by the proof of §2, whether the left source is the whole original \(X\) or another selected numerical HB word. For a whole \(X\) source one could reassemble its signed empirical Möbius return directly. This time, **also for the selected-by-selected self comparison**, return instead the protected signed interval on the numerical opposite arm after (3).

Specifically, at fixed actual source integer \(n\), put \(m=N-n\) and freeze the other right physical labels. Write the actual modulus as a fixed integer \(B_0\) times the remaining protected \(a\) or its quotient by a fixed soft forced prime product from the \(g\)-pattern. If a valuation forces a square in a signed slot, its Möbius coefficient is zero. Otherwise extract its fixed squarefree soft multiplier, keep its literal coprimality flags and exclusions, and the same true positive-power interval remains, after division. In all cases the resulting comparison has the actual reciprocal \(1/\varphi(B_0 a)\) and the actual condition \((n,B_0a)=1\). The latter is a genuine blocker on \(a\). The actual completing \(v=m/(B_0a)\) and all original numerical/profile tests give monotone interval intersections and bounded variation weights after these labels and \(m\) have been fixed. The bin selection keeps the whole such protected interval; the usual log-fine weight separation, product collars and radial restoration of the original proof apply before taking its signed reciprocal return.

Do not assume that \(a\) is automatically coprime to \(B_0\). On squarefree \(a\) the exact local identity is
\[
 \frac{\mu(a)}{\varphi(B_0 a)}
 =\frac{1}{\varphi(B_0)}
       \frac{\mu(a)}{\varphi(a)}
       \prod_{\substack{p\mid a\\p\mid B_0}}(1-1/p).
\]
Thus the numerator's signed reciprocal series differs from the ordinary \(\mu(a)/a\) series by good local corrections \(O(p^{-2})\), the literal polynomial blocker factors from \(n,g,N\) and the forced multipliers, and at primes of \(B_0\) by the exact displayed contact factor. These Euler corrections have the same arbitrary-log tails/tilted absolute moments as the [verified actual positive-power blocked signed return](https://github.com/MakiseKurisu816/goldbach-research/blob/e80f1303135d6ab1dcdba34ddc905f8422450f83/papers/gpt-zl-sharp-parity-double-square-exact-paid-union-residual-057005-20261230/README.md). Uniform ordinary reciprocal Möbius PNT and Abel on the complete real positive-power interval give \(O_A((\log N)^{-A})/\varphi(B_0)\) for this signed factor. All other actual reciprocal harmonics, fixed soft valuation patterns and raw source moments cost a fixed logarithmic power. This proves every comparison in (4), including the self term, without substituting a zero obtained only from a whole \(X\) source into a selected-by-selected pair.

The physical masks of any previously paid row union in the cited e80f1303 proof can be fixed as priorities, and its genuine HB numerical rectangles compared against the new right words exactly as above. Consequently one may take a disjoint union with those previous **row-removable** HB words and retain the exact same square after subtraction. This does not turn a merely bilateral selector into a row-removable one, and it is not a statement for an unrelated arbitrary signed auxiliary such as the independent clean smooth-short \(Y_\zeta\). In particular
\[
            [X-Y_{\rm dense},X-Y_{\rm dense}]=[X,X]+o(M)
\]
for the present actual squarefree row deletion, or its disjoint compatible paid union. There is still no sign of the remaining square.

## 4. Explicit real above-.5976 numerical word

In the actual right \(j=5\) term choose the following central exponents of the real original roles:
\[
\begin{array}{c|c}
 D'&.140194\\
 (A'_1,\ldots,A'_5)&(.1953125,.131072,.065536,.032768,.016384)\\
 V'_1,V'_2&.008192,\ .004096\\
 V'_3&\text{product of 13 true distinct primes, angles } 2^j(.0000005),\quad 0\le j\le12\\
 V'_4&\text{whole completing interval (exponent about .402350).}
\end{array}
\]
Every specified individual angle is in an inner positive-width actual interval of radius less than \(10^{-10}\), and the original slot \(V'_3\) is restricted to exactly that genuine prime product, which has exponent .0040955. This is a legitimate positive-power subset of its original unrestricted \(V_0\) role; use the true distinct prime arrays, not an arbitrary factorization of every integer in its interval. The thirteen angles are distinct, so their roles are genuine. The five \(A_0\) intervals all lie strictly below the source cutoff .2. Protect \(A'_1\), for example, retaining its entire true interval. The original \(D'\) lies below the half-root; for the matched slope-six profile its score is not identically zero there. The nine original frozen numerical roles, after the actual factorization of \(V'_3\), give the 21 actual factor labels of §1, with the \(A'_1\) factor distinguished. The numerical product exponent is .597650; the actual squarefree opening adds only the soft factors already proved in §3. The true \(V'_4\) is the original unweighted completing role. This word is distinct from the earlier .570 and .572 examples and lies in the full open admissible family just described. Its selected signed zero and self removal are (4), not a whole \(X^2\) sign or a prime pair.

Run the finite companion to reproduce the exact dense lattice, four factor-allocation wall margins, complete source alternatives' arithmetic margins and literal original right-role exponent receipts. All signed empirical returns, fixed-\(N\) arithmetic hypotheses, squarefree openings and scope checks are analytic parts of the proof, not conclusions of the finite director.