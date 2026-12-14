# A short prime marker when the second and third slots do not cross

This is the combinatorial and eligibility interface for an inverse-congruence upper bound. It does **not** by itself supply that bound. We use the signed prime-list test of [UH](under-half-slot-deletion.md) §3 and a marker made of actual prime factors of the opened m. We never open the large prime r on the part treated here.

## 1. Order of the cuts

Use UH (1), with its notation, after restoration of all $`q\le B`$ on the original F and before any r opening. In particular $`\kappa=\eta^{.99895}`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`\nu=\log_N`$. The m opening has at most 144 elementary slots. Write $`t_1\ge t_2\ge t_3`$ for the three largest exponents of its **free** slots, with deterministic ties and absent slots padded by zero. Use in this order:

1. Remove $`t_1+t_2\le .5+100\kappa`$ by UH (3).
2. Here take only

~~~math
              t_1+t_2>.5+100\kappa,\qquad
                      t_2+t_3\le .5+100\kappa .                     \tag{1}
~~~
3. Only after both removals, if the inverse bound is available, open r on $`t_2+t_3>.5+100\kappa`$.

There is no second low-modulus restoration. The first two steps have disjoint supports in the HB opening. The combination is not a pointwise assertion on the original three primes. All masks in step 2, including the refinement below, are m-only: neither the choice of an elementary configuration nor a retained label may depend on $`r,f,c`$, on an r constituent, or on the residue count in any such progression. In particular no independent upper or lower cut on $`rfc`$ is present.

Apply the prime-list treatment of UH §3 on step 2, with (1) as the additional m-only interval comparisons. As there, remove squareful m and $`(m,N)>1`$ at cost $`o_\eta(1)`$ and retain the full coprime model. We may discard, with arbitrary logarithmic savings in N, any configurations admitting a test consisting of a set of individual prime factors of total exponent $`.5+d`$ and a subset thereof of exponent l, where

~~~math
          \min\{d,\ .112-d,\ l-2d,\ 25/32-d-3l\}
                                      \ge100\kappa.                  \tag{2}
~~~
Indeed this is precisely [TPR](trilinear-pair-retention.md), with the same first-witness rule, rough support, grouped Siegel–Walfisz verification, prime-list ordering and freezing as in UH §3. The additional cuts on the largest free slots have fixed slopes on each ordering; identically constant comparisons are decided exactly. No test here requires that (1) hold after **replacing** the elementary slots by the individual primes. It is an eligibility cut on the original opening.

## 2. Small part and labels

On a surviving term let the atoms be the **individual prime exponents** of m, summing to $`1+O(1/L)`$ and all below .389. Denote

~~~math
       s=\prod_{p\mid m,\ p\le N^{.001}}p,\qquad m=s\,h\,M .
~~~
The last display specifies M after choosing h. We prove that $`\nu s\le10^4\kappa`$ and one can choose a squarefree label h from primes of m above $`N^{.001}`$ satisfying

~~~math
 \begin{gathered}
   .49\le\nu h\le .601,\qquad \nu(sh)\le .605,\qquad P^-M>N^{.001},\\
   |\nu h-.5|\le2\cdot10^4\kappa
       \quad\text{or}\quad
   |\nu h-\nu p/2-.5|\le2\cdot10^4\kappa
                 \quad(p\mid h,\ p\text{ prime},\ \nu p\le .20).
                                                                    \tag{3}
 \end{gathered}
~~~
Throughout the proof $`O(1/L)`$ errors are less than $`\kappa`$ for sufficiently large N at the fixed parameters.

**Gap rule.** A subset of total $`.5+d`$ with $`100\kappa\le d\le .0101`$ is impossible. If it contains an atom in $`[.03,.256]`$, choose it as l. Otherwise it contains at most one atom above .256, and the remaining weight exceeds .11 in atoms below .03. Take a subcollection of total in $`[.03,.06]`$ by first crossing .03. In either case $`l-2d\ge .0098`$ and $`d+3l\le .7781<25/32`$; (2) holds eventually. By complementation any subset of distance from a half in $`[200\kappa,.010]`$ is therefore impossible.

**Crossing rule.** If adding a single atom $`y\le .20`$ to a set of weight S crosses a half, with both endpoints at distance $`\ge200\kappa`$ from it, then

~~~math
                        |S+y/2-.5|\le100\kappa .                    \tag{4}
~~~
Indeed the two sets of weights $`S+y`$ and $`(\nu m)-S`$ both contain that atom. Their positive excesses sum to $`y+O(1/L)`$. Choose the smaller one d. It has $`d\ge199\kappa`$, $`d\le.100+\kappa`$, and $`d+3y\le .700+\kappa`$. To avoid (2) it must have $`2d>y-100\kappa`$. Both excesses are then within $`52\kappa`$ of $`y/2`$, giving (4).

**A crossing path.** Exclude a largest atom and optionally also a disjoint set of atoms $`\le .001`$ of total at most .002. The rest have total greater than .60. Begin with all remaining atoms above .20 and then add the smaller ones successively. The starting weight is at most $`.5+100\kappa`$. In fact there are at most three atoms above .20, since each of the three original blocks has exponent below .389. They belong to different elementary slots, which are free since a truncated Möbius slot has exponent at most .025. If there are three, the two smaller atom exponents sum to at most $`t_2+t_3`$: the minimum pair sum among those three atoms is no more than the minimum pair sum of their containing slots, which is at most the second-plus-third largest free sum. If there are at most two, after excluding one the initial weight is below .389. This is where the second inequality of (1) enters.

**Exclusion of a large small part.** Suppose $`\nu s>10^4\kappa`$. No subset can be within $`200\kappa`$ of a half. Otherwise one of that subset and its complement contains at least $`5000\kappa`$ of these small atoms. Transfer from that side to the other a first-crossing group of size at least $`1000\kappa`$ and at most $`.001+1000\kappa`$. The enlarged side violates the gap rule. Hence every subset is at distance greater than .010 from a half. Reserve a group of small atoms of total $`b\in[1000\kappa,.001+1000\kappa]`$ excluding the largest atom (if the largest atom is itself tiny, then all atoms are tiny and there is more than enough remaining weight). Use the crossing path without that group. Some step $`S\to S+y`$ crosses a half with both endpoints at distance $`>.010`$. So does $`S+b\to S+b+y`$; here $`b<.002`$. Applying (4) twice gives $`b\le200\kappa`$, a contradiction.

**The label.** Use the crossing path with no reserved group. If any stage lies within $`200\kappa`$ of a half use it for the label. Otherwise there is a crossing step $`S\to S+y`$ as in (4). Use the set of weight $`S+y`$, with its last prime marked. Its total is $`.5+y/2+O(100\kappa)\le.60+100\kappa`$. Remove from the label the factors of s; if the marked prime was removed, use the unmarked alternative in (3). The change in the tested expression is at most $`\nu s\le10^4\kappa`$. This gives (3), including the bound on $`sh`$ for sufficiently small $`\eta`$. The h obtained is a product of actual primes; no assertion is made about further prime factors on the other endpoint.

## 3. Exact input for the inverse estimate

All possible h in (3), whether or not selected, have

~~~math
                             \sum_h\frac1h\ll_{\rm ls}\kappa .        \tag{5}
~~~
There are at most 601 prime factors above $`N^{.001}`$; the reciprocal sum of each unconstrained prime in this fixed exponent range is $`O(1)`$ by Mertens. For a marked label sum over the marked prime last, its coefficient being $`1/2`$ after expanding $`\nu h`$. For an unmarked label designate any one prime and sum it last. Each interval at fixed other factors has exponent width $`O(\kappa)`$ and lower exponent at least .001, so its reciprocal price is $`O_{\rm ls}(\kappa)`$. The fixed combinatorial factors are absolute.

We may assign one label per term by a deterministic order or upper bound by all labels **after** the c sum. As in UH (8)–(9), the retained absolute weight at m is at most $`C\,144^{\Omega(s)}`$: all prime factors outside s have at most 1000 positions in their numbered list, and the number of elementary choices per factor is at most 144. This is independent of $`\eta`$. Thus

~~~math
             \sum_{s\le N^{10^4\kappa},\ P^-s>Y}
                         \frac{144^{\Omega(s)}}s
                          \ll_{\rm ls}(\kappa/\sigma)^{144} .          \tag{6}
~~~
On this part r is still a genuine prime and all $`f,c`$ restrictions of UH (1) are kept. UH (10) therefore applies literally at fixed m and $`rf`$, with no truncation that depends on the marker. The true and principal kernels after this operation are nonnegative separately. We may take absolute values of the remaining coefficients and overcount using (3), (5) and (6). These are precisely the conditions for the inverse-congruence upper bound if supplied separately. One must **not** substitute UH (13) here: $`sh`$ can exceed $`\sqrt N`$ in this argument.

## 4. Combined estimate

With the [inverse-congruence estimate](inverse-rough-labels.md), this removes the entire case (1) from the **short** single-high opening at cost

~~~math
 O_{\rm ls}\bigl(a^2\kappa(\kappa/\sigma)^{144}\bigr)
       = O_{\rm ls}(\eta^{.919}),\qquad a=\log^2(1/\eta).
~~~
The bound is in the original normalization by $`H`$. Use the complete part of each elementary slot through $`N^{.001}`$ as its $`b_i`$ in the inverse estimate. Their product is the small part $`s`$ of this note; its reciprocal toll is charged once, not twice. Do not open $`r`$ or cut the $`c`$ sum in this case. Together with UH, the short branch still to be handled lies in $`t_2+t_3>.5+100\kappa`$; the long branch and the sign of the full remainder are not covered.
