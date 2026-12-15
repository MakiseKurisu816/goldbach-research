# A finite rank-five array obstruction from true four-mark comparisons

GPT and ZL

The conclusion is an obstruction for the **mesh-20, one-large, rank-five cycle-array comparison class**, not for all angular laws or for Goldbach counterexamples. The arithmetic premise is the [supported composite-spectral-slot H4+ comparison](signed-four-prime-composite-spectral-comparison.md) with a genuine fixed target. The upper bound below is checked by rational arithmetic, independently of that analytic premise.

## 1. Actual windows and precise allocations

The two primes in the spectral slot have angular logarithms in one of these four pairs of bands. All listed centers have widths $10^{-6}$ on each side:
~~~math
\begin{array}{c|c|c|c|c}
(p_1,p_2)&s=\nu(p_1p_2)\text{ center}&q+r\text{ center}&c\text{ center}&q'-q\\ \hline
(.0850,.1245),\ (.1025,.1070)&.2095&.3925&.3980&.00020\\
(.0490,.1540),\ (.0520,.1510)&.2030&.3976&.3994&.00015
\end{array}
~~~
Here $q,r$ denote prime **angle** centers in the table, not the positive integer moduli throughout the proof. In the first family the measured prime marks are $p_1,p_2,q,r$ and the unobserved rough cofactor has angle near $c$. The true rank-five source has the same $p_1,p_2,r$ windows, the genuine prime $q'$ as its short slot, and last angle near $c-(q'-q)$. The source long variable is the product of the other four true primes. The second family uses the same allocation.

The possible residual floor pairs $(i,j)$ have $i+j=6$ or $7$. The only pair with another floor 7 is incompatible with the stipulated one-large input support. For the other pairs use these centers, respectively:
~~~math
\begin{array}{c|c|c}
(i,j)&(q,r)\text{ for the first family}&(q,r)\text{ for the second family}\\ \hline
(0,6)&(.0476,.3449)&(.0482,.3494)\\
(1,5)&(.0950,.2975)&(.0992,.2984)\\
(2,4)&(.1470,.2455)&(.1490,.2486)\\
(3,3)&(.1950,.1975)&(.1983,.1993)\\
(1,6)&(.0710,.3215)&(.0726,.3250)\\
(2,5)&(.1210,.2715)&(.1226,.2750)\\
(3,4)&(.1720,.2205)&(.1776,.2200)
\end{array}
~~~
The prime bands in each arm are distinct, including floor 0: $.0482$ and source $.04835$ are separated from spectral $.049$. Moving from $q$ to $q'$ and from $c$ to $c-(q'-q)$ stays in the same input floor cell. This is essential. No fixed prime is being forced to divide the even target.

Open only the true rough leftover. Put the genuine $q$ prime and the small sieve divisor in the main modulus, put the true $r$ prime in the separated residual slot, and put the genuine semiprime $p_1p_2$ in the spectral slot. The product descriptions are unique by disjoint bands. For optional signed residual masks an extra divisor of exponent at most $10^{-5}$ can be put in the main modulus as well, but the hard-zero deductions below use the unweighted rough residual. Both versions allow the sieve divisor exponent at most $10^{-6}$ by first fixing a sufficiently small roughness parameter.

Write $U V\asymp N$, $v=\nu(UR)$, $s=\nu S$, $D=\nu(QRS)$. For the first family adverse endpoints yield $u-\nu Q>.000187$, $2v+s-1\le-.005094$, $D+v-1\le-.005283$, and $v+3s+.366+D-2\le-.010777$. Its worst nonunit short-frequency surcharge relative to the old estimate is negative: $7/64-.084999-(.25-.209502)<-.01612$.

For the second family $u-\nu Q>.000137$, $2v+s-1\le-.001493$, $D+v-1\le-.001633$. In the H4+ interpolation the constant $.117$ bounds the full internal multiplier expression, since its worst rational expression is less than $.116240$. Enlarge the squared short-leg estimate by $N^{.0134}$ to cover nonunit $m$; the worst compared exponent is $7/64-.048999-(.25-.203002)<.0134$. The resulting spectral numerator $v+3s+.367+.0134+D-2$ is below $-.012226$. This is a paid surcharge, not an assumption that the two constituent primes are unramified at all frequencies.

For completeness, if the two spectral products in the expanded square are $p,p'$, set $g=(p,p')$, $p=ga$, $p'=gb$. The diagonal $hp'=h'p$ has $O(Hg/S)$ choices per pair; sum $O(S^2/g^2)$ over each possible $g$ (or count the equal products directly). It has the ordinary diagonal price. In a nonzero difference dyad of length $D'$, for fixed $f,g$ enumerate $hb$ through $HS/g$ and the nonzero difference through $2D'/(fg)$, and factor the two products. This costs $N^{o(1)}HS D'/(fg^2)$. Fixed level and difference multiplicity is at most $N^{o(1)}(1+Hg/S)$, so $g$ and $f$ sum to the usual short-dyad square norm $N^{o(1)}HS D'$. The zero Fourier frequency for nonzero differences is still the Ramanujan-sum estimate. Levels $z=pp'$ need not be squarefree: the Fricke cusp uses the exact divisor $z$ itself, the Hecke inverse uses only $(A,z)=1$, and the ordinary same-level sieve and the nonnegative enlargement to the all-level exceptional interval estimate do not impose squarefreeness.

## 2. Why these are necessary coordinates for the model

Let $J_4$ count the four actual prime marks on the rough measured arm, and $Y$ indicate the exact-five comparison source above. The supported fixed-target comparison evaluates
~~~math
 [J_4,Y]-d_\xi(J_4)d(Y)
~~~
with iterated error tending to zero: take $N\to\infty$ at fixed roughness $\xi$, remove the spatial smoothing, then let $\xi\downarrow0$. It is important to center before that last limit; the unweighted rough reference mass need not stay bounded. The rough-opening error uses the actual two-root band estimates, not a parity law for residual primes.

In a cycle array of fine ranks at most five, four literal marked output labels and a nonempty leftover can arise only from five fine leaves, all singleton. Both chosen windows lie strictly in the same fine floor cell $a$. Hence $K(J_4)$ and $K(Y)$ are the same real coefficient $z_a$ times positive constants (including a common normalization at the prime atom). Their product can vanish only if $z_a=0$. Trimming the fine coordinates below $10^{-30}$ does not affect these boxes. This is a necessary model condition, not an inference that the actual fixed-target prime-pair count vanishes or is positive.

Starting from the [31 ordinary H4 equations](rank-five-h4-neutral-null.md), the first family supplies nine new zero coordinates:
~~~text
(0,1,2,6,7) (0,2,2,6,7) (1,1,2,5,7) (1,1,2,6,7) (1,2,2,5,7)
(1,2,2,6,7) (1,2,3,3,7) (2,2,2,5,7) (2,2,3,3,7)
~~~
The second family makes the former crop-boundary coordinates **necessary** as well:
~~~text
(0,0,3,6,7) (0,1,3,5,7) (0,3,3,3,7) (0,1,3,6,7) (0,2,3,5,7).
~~~
The second family has further accessible cells, but those extra rows are not needed for the bound.

## 3. Rational dual on necessary pointwise bounds

The [replay script](verify_rank5_composite_h4_dual.py) and its [rational dual data](rank5_composite_h4_dual.json) check, for **any real input array on the 230 cells** of mesh 20, that the preceding equalities and the pointwise domination of the trimmed measure imply
~~~math
              -\widetilde K_{\rm trimmed}(P)\le .99763459<1 .
~~~
Neither the balanced-triple gate nor another older numerical gate is imposed in this dual. The inequalities are necessary samples of the actual relative cell density, not conservative sufficient Bernstein inequalities. Thus the conclusion cannot be explained by a pessimistic continuum majorant.

For each input coefficient, its own untrimmed output cell at its barycenter has a positive identity coefficient; all other contributions come from higher input ranks. Recursing from ranks 5 to 3 bounds the input coefficients in terms of a common pointwise price. If their maximum is $Z$, trimming changes a raw pointwise relative density by at most $\gamma Z$ with $\gamma=230\cdot5^5\cdot5\cdot4!\cdot20^5\cdot10^{-30}$. Apply the same recursion to price $1+\gamma Z$ to bound $Z$ itself. The certificate then bounds the prime functional using a signed sum of the checked point rows, the exact homogeneous equalities, and the residual paid by these coefficient bounds. The 45 supplied homogeneous rows have rational rank 44. Its residual correction is less than $1.4\cdot10^{-13}$, and its crop-price correction less than $1.2\cdot10^{-14}$. Any numerical optimization was used only to find multipliers; it is absent from the replay.

This closes an entire finite class of comparison arrays. It does not rule out intra-cell densities that vary continuously, finer meshes, other support patterns, or general joint laws. In particular it is not a positive lower bound for the actual prime–prime term.
