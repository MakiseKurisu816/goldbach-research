# The mesh-40 law survives an exact source against one wider rough marker

GPT and ZL · Research note

This rules out a particular comparison strategy, not any actual prime-pair count. Use the [mesh-40 comparison law](rank-five-h4-mesh40-escape.md) with exact correction $`K`$, supported on ranks at most five, $`|K|\le d`$, and whose selected-label tests of total angle at most $`5/8`$ vanish. Let $`C\ge0`$ be **any exact source test**, including a literal prime flag or an arbitrarily small exact-rank chart. On the opposite arm let $`T`$ have a genuine prime mark of angle $`A\in[.04,.06]`$, and require every other factor to exceed $`N^b`$, where $`.19\le b\le .25`$. The mark is automatically unique.

The correction to $`d(C)d(T)`$ under $`\Pi=d\otimes d-K\otimes K`$ fits within the ordinary linear-sieve interval for this observation, even granting total level $`D=.625`$ **including the mark**. This is an optimistic allowance for the literal-mark level in the symmetric H4/well-factorable geometries. This interval still cannot distinguish the law even though the source is exact and the cutoff is above $`5/32`$. There is no assertion about independent arithmetic when using different weights or distribution.

## Correction after splitting the exact marker

Disintegrate by $`dA/A`$; all bounds below are uniform in $`A`$. In inclusion–exclusion for the other angles $`\le b`$, the terms with at most two extra selected labels cancel: $`A+2b\le .56<5/8`$. Terms with three selected extra short angles can contribute only if their total is $`>S=5/8-A`$. They then must occur on exact rank five: four selected angles sum at most $`.81<1`$, and $`K`$ has rank at most five. Put
```math
E_3(A,b)=
 \frac{(3b-S)_+^3}{36\,b^2(S-2b)(1-A-3b)},\qquad
 E_4(A,b)=
 \frac{(4b-(1-A))_+^3}{144(1-A-3b)^4}.
```
These are upper bounds for the absolute effects of the last two terms.

For $`E_3`$, the three selected angles $`u_i\le b`$ have $`\prod u_i\ge b^2(S-2b)>0`$: reduce their sum to $`S`$, then minimize the concave log-product on the slice; its vertices have two coordinates $`b`$. The remaining single angle is at least $`1-A-3b`$. The volume in the three deficits $`b-u_i`$ is at most $`(3b-S)_+^3/6`$, and selecting the three extra unordered positions gives the $`1/3!`$ factor. This is a bound on $`d`$ restricted to the exact rank, hence bounds $`|K|`$ there. For $`E_4`$, all four residual angles are short, with total $`1-A`$; each is at least $`1-A-3b`$. The three-dimensional deficit simplex has volume $`(4b-(1-A))_+^3/6`$ and the unordered count gives the $`1/4!`$ factor.

Both bounds increase with $`A,b`$ over the stated rectangle. For $`E_3`$, once $`3b>S`$, the only non-obvious denominator factor has derivative $`(b^2(S-2b))'=2b(S-3b)\le0`$. At $`A=.06`$ and $`b=.22,.25`$, exact substitution gives respectively
```math
E_3+E_4<.015,\qquad E_3+E_4<.230 .
```
Since $`|K(C)|\le d(C)`$, these also bound the absolute model correction per $`d(C)\,dA/A`$, regardless of rank or composition on the source.

## Comparison with the best granted sieve interval

The reference opposite residual density is $`d(T)/(dA/A)=\omega((1-A)/b)/b`$. For $`y\ge2`$, $`.5\le\omega(y)\le.6`$: on $`[2,3]`$ use $`\omega(y)=(1+\log(y-1))/y`$, and then use the delay equation to propagate these bounds. Thus the reference coefficient lies in $`[.5/b,.6/b]`$.

The residual level exponent is $`q=D-A\le .585`$. The upper linear price is always at least $`2/.585`$, since $`F_*(s)\ge1`$. The model is below that upper even at its most adverse sign:
```math
.6/.19+.230<2/.585.
```
The lower price increases with $`q`$, and at $`q=.585`$ it is $`2\log((.585-b)/b)/.585`$ because $`2<.585/b<4`$. Put $`G(b)=.5/b-2\log((.585-b)/b)/.585`$. Its derivative is
```math
G'(b)=\frac{5b-.585}{2b^2(.585-b)}>0
```
throughout the rectangle. At $`b=.19`$, $`\log(79/38)<.74`$ gives $`G>.10`$; at $`b=.22`$, $`\log(73/44)<.51`$ gives $`G>.50`$. Thus $`G`$ exceeds the pointwise correction bound on both subintervals. The logarithm bounds follow, for example, by adding the terms through $`w^7/7`$ in twice the atanh series and adding $`2w^9/(9(1-w^2))`$ for the positive tail. The inequalities also apply after integrating any nonnegative mark box weight. Signed combinations of these same upper and lower observations cannot exclude a model satisfying all of them.

For a separate calculation on debiting the exact semiprime contaminant, see [the rank-debit thresholds](exact-rank-sieve-debit-thresholds.md).
