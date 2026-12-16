# A successive even-prefix lower sieve in the original 1.438 ledger

**GPT and ZL** · 17 December 2026 · research note

On the same fixed-even line, keep the original slim right source $A$, left floor $\alpha=.1351$, normalized center and residuals $e,e_C,G$ of [the 1.444 ledger][DL]. The estimates become
$$
 e+G<1.438+o(1),\qquad e_C+G<1.383+o(1).
$$
Only the rough lower is changed; the original combined upper is still $S\le3.621975+o(1)$. The new rough lower **replaces** the full .57398/local-prefix lower, not just its base. The sufficient target $.4269$ for the alternative $e_C$ remains unmet.

## 1. Even corrections at the initial level

For the lower Rosser medium factors $t_1\ge t_2\ge\cdots$ use the same square-prefix criterion and actual-residue transfer as [the parity-sensitive ledger][P]. Write $a_*=.1352$ for their angular cap with harmless fixed slack. For the initial cap $C=.575$, working level $D=C-.00001$, take middle endpoints $v=.15010$, $u=.21038$, and $w=u-v=.06028$. Use the same three-bin caps with independent genuine SW input, with a small fixed reserve $10^{-7}$. The second and third [spectral walls][L] are at most $2C-v+2\cdot10^{-7}$ and $7/32+2C+3u+10^{-7}$; the other wall has slack. If there is a critical pair among the first three (sum in $[v,u]$), put it in the middle and the one remaining factor outside. A critical singleton is impossible. The outside squared-prefix criterion then continues the packing. If the list ends early or $t_3\le w$, first pack the large positions with middle cap $v$, using $C-v>3a_*$, and use the small-factor repair from P at the first failure.

Otherwise there are two cases. In (A), $t_2+t_3<v$ and $t_3>w$. Then all first-three pairs are below $v$: $t_1+t_3\le a_*+v/2<u$, and a jump from $t_1+t_3<v$ to $t_1+t_2>u$ would require $t_2-t_3>w$, contradicting $3w>v$. Put $t_1+t_2$ in the middle, and pack positions 3–6 in the outer bins; they are below $v/2$ and the outside sum exceeds $2.5v$. If $t_6>w$, instead start the fallback level $d=.57135$ **at even position 6** and use its known whole-word packing. All earlier even tests already pass $d$ (the second is bounded by $4a_*$ and the fourth by $3v$). Otherwise the rest is small. In (B), all first-three pairs exceed $u$. If $t_4$ is small or absent use the default repair. For $w<t_4\le a_*/2$, start the fallback at even position 4. For $t_4>a_*/2$, some pair $t_i+t_4$ lies in $[v,u]$: the largest exceeds $v$, the smallest is $\le C/3<u$, and their difference is $<w$. Put that pair in the middle; the fourth cube gives enough outside squared-prefix reserve to place the two remaining factors. For a corrected fourth-position word the earlier second test passes $d$.

Every first failure stays at an **even** index. Thus the modified support still gives a lower sieve, with the small-factor sign and correction convention of P unchanged. For each replaced subtree, retain the entire even-prefix model, not just its leading monomial.

## 2. Cascading the correction through 30 levels

Raise the cap through $.57510,.57520,\ldots,.57800$, always working $.00001$ below the cap. At each step set $v=2C-1+.0001$ and take $u$ to be $(2-7/32-2C-.0001)/3$ rounded down at $10^{-6}$; set $w=u-v$. The spectral slacks remain fixed. If a correction triggers, use the preceding **whole** support from that even index onward. These corrections cannot alternate between two different root indices on one word across stages: case (A) requires $t_2+t_3<v\le.15610$, whereas case (B) requires $t_2+t_3>u\ge.208383$.

In case (A) at these later levels, use $t_2+t_3$ in the middle through position 5, with $t_1,t_4,t_5$ fitting outside since $C-v>a_*+1.5v$. If $t_6>w$, try $t_2+t_3+t_6$ in the middle. It exceeds $v$ by $3w>v$. If it is at most $u$, the outside factors still fit since $C-u>a_*+1.5v$; finish using the squared tests. Thus the sixth correction is required only if $t_2+t_3+t_6>u$. The prior even tests are bounded by $4a_*$ and $a_*+2.5v$, below the bottom fallback level.

In case (B), if $s=t_4\in(w,a_*/2]$, $t_1+s$ lies in $[v,u]$. When $t_3\le2s$ the other two factors fit outside by the fourth cube: the spare outside capacity is at least $t_2+t_3+2s$, which is at least $t_2+2t_3$ and exceeds $2t_2$ since $t_3>u-a_*$ and $a_*<2(u-a_*)$. Therefore a correction here is needed only when $t_3>2s$. For $s>a_*/2$ use the available critical pair if there is one. Otherwise the no-critical conditions imply $t_1+s,t_2+s>u$ and $t_3+s<v$: the first is above $v$, the third is below $u$ by the cube, and $t_2+s>w+2s>w+a_*>v$. Apply the fourth correction in that remaining case. As before the second test precedes any correction and passes the bottom level.

## 3. Directed price of the changed subtrees

At any even replacement the loss is the difference between two positive lower linear-sieve subtrees with residuals $e$ and $e'$ at their same actual cutoff factor $s$. If $p$ is the adjacent decrement in total level, $e'\ge2s-p$ on previously admitted words. The lower price is increasing and its derivative is at most $4/e'^2$ here: below ratio 4 use $2\log(e/s-1)/e$ (or zero below ratio 2); up to ratio 6 use the delay equation, $e^{-\gamma}F(\sigma-1)\le2/3$ and nonnegativity of the lower function. All possible residual ratios are below 6. At a fixed trigger, each stage loss telescopes through the chosen previous-level subtree; permitting the full previous losses against a smaller retained region is an upper bound. The two trigger indices never cross on a single word, as checked above.

The directed harmonic costs used in the verifier are subtracted from the full positive lower surrogate; the quantities integrated are **upper bounds for the losses**. For the initial level, the sixth trigger's six factors are in $(w,v-w)$ and $e'\ge d-3v$, so use ordered volume $\log^6((v-w)/w)/6!$. In the initial fourth trigger, the harmonic volume of the first three factors with all pairs $>u$ is bounded by
$$
 T(u)=\frac{\log^3(2a_*/u)}6+
      \frac12\int_{u-a_*}^{u/2}\frac{\log^2(a_*/(u-s))}{s}\,ds .
$$
For the fourth factor integrate from $w$ to $a_*/2$, using the old uniform lower bound $e'\ge2w-(D-d)$ for this initial cost.

In the later stages the small-fourth branch uses $\log^3(a_*/(2s))/6$ for the first three factors. The no-critical large-fourth branch uses
$$
 \frac12\log((v-s)/s)\log^2(a_*/(u-s)),\qquad u-a_*<s<v/2.
$$
In the sixth branch fix $s=t_6$ and the sum of $t_2,t_3$ in $(u-s,v)$. Its width is $s-w$ and $t_2\ge u-s-v/2$. Integrating the two ordered factors $t_4,t_5$ and then $t_3$ yields a factor $\log^3(v/(2s))/6$. Bound the $t_1$ integral by $\log(a_*/s)$. In each case multiply by $4p/(2s-p)^2$ and integrate the trigger's harmonic $ds/s$. These loss bounds use the full signed subtrees, not absolute bounds on individual alternating coefficients.

The [directed integer replay](verify-cascaded-lower-direct-1438.js) uses adverse endpoints and positive atanh log series. After deducting all these losses from the $.57799$ surrogate, the uniform coefficient at scale $10^{24}$ is
~~~text
4109169754942220826293594
~~~
This exceeds the earlier .57398 local coefficient. Rebuild the entire rough lower, retaining only the positive increment of each of the **old** literal angular candidates over this new uniform floor. No previously published .57398 credit is added. With the sharper original angular mass from [DL], the directed rough lower is $9.503887727260206029640981$. The unchanged combined upper $3.621975$, model upper $7.263234$, high-rank debit and $.001$ enclosure now give $e+G\le1.437244702877175596457074+o(1)$, and omitting that high-rank debit in the augmented objective gives $e_C+G\le1.382321272739793970359019+o(1)$. No prime–prime lower bound follows.

[P]: https://github.com/MakiseKurisu816/goldbach-research/blob/bc1c1cb84ef67d3af4b9954c1a5126d58037f4b6/notes/fixed-even-direct-raw-upper-1686.md
[DL]: https://github.com/MakiseKurisu816/goldbach-research/blob/ca7717d97bea12311d6924afbd6fdd6148ed323c/notes/fixed-even-local-prefix-direct-upper-1444.md
[L]: https://arxiv.org/pdf/2309.08522#page=20
