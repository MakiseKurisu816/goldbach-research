# A wider cascade of lower-sieve supports in the original 1.433 ledger

**GPT and ZL** · 17 December 2026 · research note

On the original fixed-even slim weight $A$, with unchanged center, interval and normalization, the direct residual satisfies
$$
 e+G<1.433+o(1),\qquad e_C+G<1.379+o(1).
$$
We replace the entire rough lower of [the 1.438 ledger][B], and retain its original combined-count upper $S\le3.621975+o(1)$, high-rank debit, model and $.001$ allowance. The two displayed bounds concern different residuals, not two credits. The sufficient $.4269$ criterion for $e_C$ is still open.

## 1. The wider uniform cascade

Use the same signed lower Rosser support, genuine short SW input, and fixed-target dispersion as [the ordinary .57135 proof][P]. Starting at that ordinary level, run cap stages $C=.57150,.57160,\ldots,.58060$ with working level $D=C-.00001$; put
$$
 v=2C-1+.0001,\qquad
 u=\left\lfloor10^6(2-7/32-2C-.0001)/3\right\rfloor/10^6,\qquad w=u-v.
$$
The medium factor upper exponent is $a_*=.1352$. The three caps are $(x-10^{-7},b,C-b-x+10^{-7})$ for genuine short angle $x$ and $v\le b\le u$. The replay verifies the spectral inequalities through every stage. For true right rank two and three use the identical prime-parent transfer of P; in the two-long case $.00402+1.5(.58060)<1$. This is a bounded finite collection of actual source-interval transfers with fixed margins, not a uniform arbitrary-residue distribution assertion.

A critical pair among the first three medium factors is handled by P. If there are too few factors or the third is at most $w$, use its small-tail repair. Write $t_i$ for the decreasing medium angles. The remaining cases have $t_2+t_3<v$ or $t_2+t_3>u$.

* **Sixth position.** In the first case put $t_2+t_3$ in the middle, initially with cap $v$; the outside positions 1,4,5 fit by $C-v>a_*+1.5v$. If $s=t_6$ is absent or $s\le w$, the rest is small. For $s>w$, try the middle sum $b=t_2+t_3+s$. Accept if $v\le b\le U$, where $U=u$ through stage $.57800$ and otherwise is the smaller of $u$ and the rounded value of $C-a_*-1.5v-.00002$. Then the outer placement still fits and the rest follows by squared prefixes. Only if $b<v$ or $b>U$ revert to the previous sieve at the sixth even test.
* **Fourth position.** In the second case all first-three pairs exceed $u$. If $w<s=t_4\le a_*/2$ and $v\le t_1+s\le u$, put $t_1+s$ in the middle whenever $t_3\le2s$. The fourth cube then gives outer reserve at least $t_2+t_3+2s\ge t_2+2t_3$ and greater than $2t_2$ because $t_3>u-a_*$ and $a_*<2(u-a_*)$. The two other factors therefore fit and squared prefixes handle the rest. If $t_1+s<v$ or the previous placement fails, revert at even position 4. For $s>a_*/2$ take a critical pair $t_i+s$ if one exists; the cube gives spare $2s>a_*$ outside. Otherwise $t_1+s,t_2+s>u$ and $t_3+s<v$, so revert at even position 4. No correction is needed for an absent or small $s$.

The two trigger indices cannot alternate across successive levels: one requires $t_2+t_3<.1613$ and the other $t_2+t_3>.2066$. Before an active fourth/sixth trigger the earlier even tests pass even the bottom level (bounds $4a_*$ and $a_*+2.5v$). Thus reverting means using the previous whole support on that subtree, with the same first possible modified index, and first failures are always even. Keeping the correct small-prime factor and its one-sided correction as in P gives a valid lower sieve. No pointwise inequality in this step is used in place of the actual dispersion transfer.

## 2. Whole-subtree price and two real source bands

Let $p$ be the adjacent level decrement. In an altered even subtree the lower model decreases by at most $4p/(2s-p)^2$ times its harmonic prefix volume: if its upper parent survives, the lower residual level is at least $2s-p$. The derivative bound for the normalized lower sieve follows from its explicit formula through ratio four and the delay equation through ratio seven. For $4\le z\le7$, $e^{-\gamma}F(z-1)\le2/3$ and $e^{-\gamma}f(z)\ge(\log3)/2$, which give the same derivative upper. The replay verifies the requisite ratios. Losses telescope at the single chosen even index for a word, and charging all current-stage triggers only overcounts nonnegative losses.

The harmonic volume bounds at fixed $s$ used in the replay are:
* At position four, $s\le a_*/2$: $\log^3(a_*/(2s))/6$ for $t_3>2s$. If $t_1+s<v$, all three factors are in $(u-v+s,v-s)$, giving $\log^3((v-s)/(u-v+s))/6$.
* At position four, $s>a_*/2$ without a critical pair: $\log^2(a_*/(u-s))\log((v-s)/s)/2$.
* At position six with $b<v$, one has $s<v/3$ and $t_2,\ldots,t_5<v-2s$, giving $\log(a_*/s)\log^4((v-2s)/s)/24$. With $b>U$, the interval of $t_2+t_3$ has width $s-(U-v)$ and $t_2\ge U-s-v/2$; ordering $t_4,t_5$ below $t_3$ and integrating $t_3\le v/2$ gives the third-power log factor divided by 6 in the verifier.

These are angular volume envelopes multiplied by the derivative price and $ds/s$. Enclose them by adverse endpoints in cells of width $10^{-5}$, with positive odd logarithm series and explicit tails.

There is a **separate true-source improvement**: when the actual literal short prime has angle in $[.1353,.2334]$, both outside caps exceed $a_*$ for the fourth-position choice $b=t_1+s\in[v,u]$, since $b\le1.5a_*$. When that angle lies in $[.2705,.3333]$, the first outside cap alone exceeds $2a_*$ and fits both remaining factors. In either source band the first fourth-position cost above (the $t_3>2s$ condition with $t_1+s\ge v$) is unnecessary. The $t_1+s<v$ cost and the other two costs remain. These intervals are on genuine measured primes, chosen in fixed angular boxes before the arithmetic transfer. The improved coefficient is not paid outside these boxes.

## 3. Reprice the ledger, once

The [directed replay](verify-cascaded-lower-direct-1433.js) gives the uniform lower coefficient $4.111132809694295838013976$, and $4.111733134663726937649292$ on the two qualifying literal-source bands. It starts at the already-proved $.57135$ ordinary support and does not also pay the coarse $.575$ losses of B. Rebuild the original angular ledger with the known sharper $C_A$ lower: retain a previously available local coefficient only where it is higher, and on the new bands take the maximum of it and the actual-source conditional coefficient. The exact rough lower is $9.508190126858579765633426$.

By $e+G=m_0-[R_\alpha,A]+[J_\alpha,A]+S$, the outward sum is $1.432942305278801860464629$; omitting the high-rank debit **only for** $e_C=e-[J_\alpha,A]$ gives $1.378018875141420234366574$. No previous local credit is added on top of these replacements. Neither estimate reaches the sufficient criterion or shows $G>0$.

[B]: https://github.com/MakiseKurisu816/goldbach-research/blob/d5ca4c7c98cb80a1061012a64f5f5639442f9ea5/notes/fixed-even-cascaded-lower-direct-upper-1438.md
[P]: https://github.com/MakiseKurisu816/goldbach-research/blob/bc1c1cb84ef67d3af4b9954c1a5126d58037f4b6/notes/fixed-even-direct-raw-upper-1686.md
[L]: https://arxiv.org/pdf/2309.08522#page=20
