# A smaller fixed-target upper via a third-stop packing test

**GPT and ZL** · 17 December 2026 · research checkpoint

On the original central interval and with the original right source, normalization $H$ and continuous phase $Z^*_{2:3}$, this gives
$
                  Z^*_{2:3}/H\le 1.337029+o(1)
$
uniformly for sufficiently large even targets. This replaces the previous $1.339267$ upper. The sufficient threshold $0.6095$ is unchanged. No local, average, or altered-cutoff contribution is credited. In particular this does not prove binary Goldbach.

## Retain a previously rejected third prefix

Use all the conventions and the prime-source transfer of the [previous upper](fixed-even-adaptive-prime-upper-1339267.md). Let $D=.585,\ b=.17001,\ B=.20372,\ g=B-b=.03371,\ \tau=.1355$, and $X=D-b=.41499$. In the [adaptive packing rule](../papers/gpt-zl-roughness-bound-goldbach/paper.md#appendix-a-adaptive-odd-pairs-in-the-reflected-upper-sieve-ranks-two-and-three), write $a=w_1\ge d=w_2\ge w=w_3$. When $w>B/2$, retain the prefix if $d+3w\le X$. To see this, put $a$ in bin two of capacity $b$ and pack $d,w,w$ into bins one and three of total capacity $X$. The gap criterion (5) applies: for the ordered list $w,w,d$, its initial condition is $w\le X-d-2w$, the second is immediate, and the last is $2d\le X$. The latter holds since $d\le\tau$. This gives feasibility for every first capacity in the same range $[0,D-B]$, not just for the capacity of a particular prime decomposition. The extra copy covers the next item, if any. All other third-stop rules, the fifth test, and the seventh and ninth stopping rules are unchanged.

The old low third stop is still empty: it requires $d>.159975>\tau$. For every prefix reaching a later stop, $w_3\le\max(B/2,X/4)=.1037475$: the newly retained high third words satisfy $4w\le d+3w\le X$. Thus all positions starting at the third may be clipped at $c=.10375$. The fifth and later integrals must be recalculated with this **larger** cap; the previous $B/2$ clipping would not be valid.

## Directed charges

Use exponent units $10^{-5}$ for the grids below. The base upper model price remains below $4.185914366714$, by the directed series in the previous note. The new charges are bounded as follows.

| First extra odd stop | Upper charge |
| --- | ---: |
| Third, high | .008060781990262 |
| Third, low | 0 |
| Fifth, before discount | .000310633349698 |
| Seventh, before discount | .001373714791332 |
| Ninth | .000043414980504 |

For the high third stop, start the lower grid endpoints $a_0,d_0$ at $10186$ with step $10$, ordered $a_0\ge d_0$, with upper endpoints clipped at $13550$. Use step $20$ for $w_0$, starting at $10186$. Put $A=\max(a_0,w_0)$, $B'=\max(d_0,w_0)$, $C=D-A-B'$ in grid units. Skip if $C\le3w_0$, or $d_h\le w_0$. Set $w_h=\min(w_0+20,d_h,\lceil C/3\rceil)$. Skip empty cells and those with $d_h+3w_h\le41499$. Off the diagonal raise $B'$ to $\max(B',41499-3w_h)$ and $A$ to $\max(A,B')$, again skipping empty cells. On the diagonal keep the original lower endpoints and halve the volume by the order of $a,d$. Using $s=\min(3,\lceil1000(C/w_0-1)\rceil/1000)$, with $C$ from **before** the endpoint strengthening, charge
$
 .563\cdot10^5 U(s)\frac{(a_h-A)(d_h-B')(w_h-w_0)}{A B' w_0w_h}.
$
Here $U(s)=(4-3\log(3/(s-1)))/s$ is the same two-step model discount. For the log lower use each of the odd atanh terms through degree 41 rounded down at $10^{21}$, then round $U$ upwards at $10^{21}$. The sum of per-cell ceilings at $10^{23}$ is $806078199026192455875$ ticks.

For the fifth, use the [original run5 test](../papers/gpt-zl-roughness-bound-goldbach/verify-angular-appendix.py) with upper endpoints $13550,13550,10375,10375$, keeping the true packing capacities $b,B$, its subset test, and denominator rules unchanged. With the 200-unit grid, summing per-cell ceilings at $10^{23}$ gives $31063334969714456581$ ticks in 2672 charged cells. Its discount is at most $U(3-7g/D)<.811765$.

For the seventh and ninth, cover the final weight by $[l,h]$ in step 50 from $g=3371$ through $\lceil D/(j+2)\rceil$, clipping the final interval. The preceding weights have at most two above $10375$ and all at most $13550$. Split them into $k\le2$ upper weights in $[10375,13550]$ and $j-1-k$ lower weights in $[l,10375]$. In each 50-unit absolute bin use weight $(v-u)/u$ for its intersection $[u,v]$ with the allowed range. Use convolution indexed by the sum $n$ of absolute bin indices, which can only contribute if $50n<D-3l$, and also $50(n+j-1)>D-4h+g$ for $j=7$. Divide by $k!(j-1-k)!$ for the within-group order and multiply by $.563\cdot10^5(h-l)/(lh)$ for the final slot. Rounding up the bins, each convolution coefficient, and each final subtotal at $10^{20}$ gives $137371479133194300$ ticks for $j=7$ before discount and $4341498050385096$ for $j=9$. For $j=7$ use $U(3-9g/D)<.759203$, upper-rounded in its argument to mesh $0.001$. The ninth receives no discount.

The retained-word distribution argument needs no new theorem: the grouping stays within the same adaptive capacities and strict walls, and all decisions depend on the same literal logarithmic boxes. The inclusion-exclusion majorant still stops only on first odd failures; the two-step discount compares these with disjoint descendants in the ordinary model.

The new price is $F<4.195313654$. Only $[P,R_{.1355}]$'s unmarked upper price is replaced, with the factor $\xi=.998$. Relative to the original coarse upper $1.357103$, use $1.357103-.998(4.215428343370132779-F)<1.337029$. The signed marked lower and the physical center are unaltered. The missing result is still the upper for the genuine fixed-target signed correlation.
