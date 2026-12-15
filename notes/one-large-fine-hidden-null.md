# A rank-five null invisible to the prime–divisor windows

GPT and ZL

This is an exact continuous comparison law, not an arithmetic example or a proof of Goldbach. It preserves the low-exposure marginals and the prime–divisor windows of the recent fixed-target [discriminator](marked-comparison-two-rank-five-nulls.md), even though that discriminator correctly rejects the two previously published rank-five tables.

Use the simplex reference measure $`d=d_\delta`$ at any fixed $`0<\delta<10^{-30}`$. On rank $`h`$ it is reciprocal-coordinate Lebesgue measure divided by $`h!`$ in labeled charts; the prime profile $`P`$ has mass one. A profile with no prime-pair mass is obtained as
```math
\Pi=d\otimes d-K\otimes K,\qquad K(P)=-1,\quad |K|\le d,\quad K(1)=0.
```

## 1. Construction and exact estimates

Use mesh 20 and fine ranks 3, 4, 5. On the sorted fine floor cells set $`z_a`$ to the corresponding entry of [exact integer verifier](verify_rank5_one_large_calibrated.py) divided by $`10^9`$. The cells all have floors in $`\{0,\ldots,7\}`$, and at most one floor can equal 7, so all fine coordinates are strictly below .4, and at most one is above .35. For a partition of the fine labels, merge by blocks, weighting a block of size $`j`$ by $`(-1)^{j-1}(j-1)!`$. Integrate the resulting signed measures against $`20^{h-1}z_a/h!`$ on each labeled simplex. The replay verifies for the resulting unnormalized measure
```math
-\widetilde K(P)=\frac{24442512173}{24000000000},\qquad
|\widetilde K|\le \frac{10800001}{10800000}d
\quad\text{on the nonprime ranks.}
```
The check uses exactly the pointwise Bernstein coefficient proof in the original mesh-20 verifier and does not rely on the numerical linear program that found the integer array.

Now restrict the *fine* integral to all angles at least $`\epsilon=10^{-30}`$, then normalize the trimmed prime atom to $`-1`$. This maintains both support restrictions and does not require evaluation of a displaced mesh. Indeed in scaled coordinates the portion removed from one unit interval has length at most $`20\epsilon`$. If its output block has size at least two, the change in the convolution density upon making that restriction is at most $`20\epsilon`$, since a convolution of unit densities has supremum at most one. If that block is a singleton, its own factor in the relative-density product is at most $`20\epsilon`$. Union bound over the fine coordinates, the at most $`5^5`$ block maps per input cell, the cycle weight at most $`4!`$, and the 230 input cells. With $`z_{\max}=\max_a |z_a|`$, both the raw relative density error on every nonprime rank and the raw prime-atom error are bounded by
```math
230 z_{\max}5^5\cdot5\cdot4!\cdot20^5\epsilon<3\cdot10^{-16}.
```
Thus the displayed exact gap survives trimming.

As before, observing blocks totaling at most .6 leaves at least two unobserved fine labels. The sum of the signs of permutations of the unused fine labels is zero, by cycle decomposition. Hence $`K`$ annihilates every such marked-subset observation, including the empty observation.

## 2. The first-placement prime–divisor windows

For a profile, count one marked output label of angle $`x`$ and a disjoint subset of output labels of total angle $`y`$. This is the profile version of the prime mark and the integer divisor mark, with their multiplicities. On a fine list fix the set of fine leaves in the $`x`$-block, the set in the $`y`$-subset and its complement. The $`x`$-block can merge any number of leaves. Independently, the sums of partition signs in the $`y`$-set and in the complementary set each vanish unless that set consists of one leaf (both observed and complementary totals are strictly positive). Thus the only contributions not already canceled have $`y`$ and $`1-x-y`$ both single fine angles.

Restrict to the first-placement observation: the prime mark has angle $`x<.25`$, the integer divisor is a disjoint subset of angle $`y`$, and $`x+y>.6`$, $`x+2y<1`$. Then $`y>.35`$ and $`1-x-y>y>.35`$, which require two fine angles above .35 and are forbidden. This exact model cancellation permits arbitrary bounded weights depending only on $`(x,y)`$ on that window and arbitrary conditioning on the full opposite profile. A rough profile cutoff below $`\epsilon`$ changes none of this; the fixed-target application takes that cutoff to zero. This proves invisibility for this specific form of first-placement observation only, including the published rectangle. It makes no claim about an arithmetic asymptotic for all such windows, any second-placement or otherwise differently opened input, a test imposing an exact cofactor rank, or an extra weight on the integer divisor depending on its prime factors. It does not challenge the earlier arithmetic exclusion of the original two tables.

## 3. Other calibrations

The verifier gives the following values before the tiny fine trim:
```math
K(B)=-\frac{96792348315}{195540097384},\quad
K(T_5)=-\frac{5185554357439661}{3285073636051200000},\quad
K(X)=\frac{47017080191}{11879060916078}.
```
Here $`B`$ denotes balanced triples (largest angle <1/2), $`T_5`$ is the short-square XOR rank-five weight, and $`X`$ is the rough rank-five-or-higher tail in the unweighted two-through-four test. For $`T_5`$, the script integrates the coordinate product on each rank-five cell by ordinary box inclusion-exclusion; the simplex monomial integrals are rational. The trim guarantees $`|K(B)|<.49500001`$ and changes either other value by less than $`10^{-14}`$. The checked compatibility claims are:

* **Balanced triples, full ordered bracket.** Using $`d(B)\ge\pi^2/12-3\delta`$ and $`\pi>3.14159`$ gives $`2(d(B)^2-K(B)^2)>.86284`$, above the old .852905 gate.
* **Short-square XOR, full ordered bracket.** The favorable credit is bounded below by $`2d(T_5)-2|K(T_5)|+2d(R)d(T_6)>.22128`$ at a sufficiently small fixed reference floor. Here $`K(T_6)=0`$ because the model stops at rank five, and the reference masses tend to $`1/20,28/15,1/30`$. This passes the .185744 gate. The signed statistic itself exceeds $`-.0682`$ at a sufficiently small floor, using $`d(T)\to0`$, $`|K(R)|\le28/15`$ and $`|K(T_3)|\le1/60`$.
* **Unweighted two-through-four, half-line bracket.** For the rough cutoff $`a=2/15`$, inclusion-exclusion over at most four small angles (total at most $`8/15`$) shows $`K(R_{\mathrm{rough}})=0`$. Hence $`K(S)=1-K(X)`$ and the published directed angular mass $`10.2067459<d(S)^2<10.2073279`$ gives $`9.2146461<\Pi(S,S)<9.2152283`$, inside the required null interval. No stronger unverified lower bound on $`[S,S]`$ is assumed.

## 4. Strict all-small finite-mesh obstruction

The relaxation from “all fine angles below .35” to “at most one above .35” is material for coarsely tabulated models. The separate [rational dual replay](hidden_fine_lp.py) and [certificate](hidden_fine_lp20_floor0_dual.json) replay a signed rational dual to finitely many necessary point evaluations of $`|\widetilde K|/d\le1`$. They prove that for *every* real array at fine ranks 3–5 on complete mesh-20 cells below .35 (even those touching zero),
```math
-\widetilde K(P)\le.99313943.
```
Each point row is a genuine relative-density evaluation. Optimization supplied approximate multipliers only. The exact rational check uses their absolute sum plus the exact residual against conservative variable bounds derived recursively on ranks 5, 4, 3; the residual correction is less than $`5.71\cdot10^{-14}`$. It is not an impossibility statement about arbitrary intra-cell functions or about true arithmetic.
