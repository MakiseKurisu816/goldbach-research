# First-opposite-color Buchstab accounting at depths two through four

GPT and ZL · Research note

Together with the [finite bilateral DHR transfer](bilateral-dhr-finite-transfer.md), the following fixed-target calculation gives a strict lower comparison above 8.95431937 for the actual term $`[S,S]-g`$. It replaces the alternative lower calculation rather than adding to it. It does not prove Goldbach.

## 1. Exact arithmetic tree and its baseline

Write $`a=2/15`$, $`c=.06`$. Work with the genuine rough condition on
both arms of the fixed even target $`N`$, first without the
squarefree restriction and with the unit mask. The difference
from squarefree roughness has power-saving size when the
cutoffs are fixed. For a branch $`J`$ with already marked true
prime labels, use the exact Buchstab partition by either arm
of the next smallest unmarked prime with exponent in
$`[c,z]`$:
```math
 {\cal S}_J(z)={\cal S}_J(c)
  -\sum_{\text{either color}}\ \sum_{N^c\le p<N^z}
       {\cal S}_{J,p}\left(\log_N p\right).
```
The new prime marks its actual arm and at that step the residual
factors of both arms are sifted below that prime. Distinct labels
are used; sharing a prime across arms would violate the unit mask.
All finite anchor terms and all unstopped same-color branches below
use total CRT level $`N^{1-\varepsilon}`$ only, with
$`\varepsilon\downarrow0`$ after the large-target limit.

Start at the unmarked lower (depth 0). The sign at depth $`k`$
is $`(-1)^k`$. Stop a branch when it first has labels on both
arms; a lower uses its lower price, while a subtracted upper
uses its upper price. Open otherwise at depths 0, 1, and 2.
At depth 3 open an all-same-color branch only under the gate
```math
 t_1+t_2+(1+5.35775)t_3 < 1 .
```
Stop all other depth-3 branches and stop all depth-4 branches.
In particular all-same-color depth-4 branches retain the
ordinary-level lower; they are not dropped and do not acquire
the new level.

With $`Q=1-\sum t_i`$, let
$`\mathsf f(Q,z)=f^\sharp(Q/z)/z^2`$ and
$`\mathsf F(Q,z)=F^\sharp(Q/z)/z^2`$.
In the active range their derivatives in $`z`$ are
```math
 \partial_z\mathsf f(Q,z)=-2F^\sharp((Q-z)/z)/z^3,\qquad
 \partial_z\mathsf F(Q,z)=-2f^\sharp((Q-z)/z)/z^3.
```
Depth 0 starts at parameter $`7.5>\beta_2`$; an opened depth-1
upper has parameter at least $`6.5>\alpha_2`$ and an opened
depth-2 lower at least $`5.5>\beta_2`$. The depth-3 gate ensures
its upper is active because $`5.35775>\alpha_2`$. Thus at
ordinary level $`1`$ every opened baseline expression telescopes
exactly from its anchor plus children back to its parent
coefficient. The same argument applies with an arbitrarily
small fixed level reserve, since these inequalities have slack,
and the final baseline is $`C(15/2)`$ in the notation of
[the unmarked budget](rough-two-to-four-dhr-full-budget.md).
This arithmetic replaces terms in a single exact expansion;
none of the following receipts are added to an overlapping
one-sided bound.

## 2. Change only the first bilaterally marked stopping price

On a first-mixed stopping branch use $`D'=1.0199`$ instead of
$`1`$ using the [marked transfer, including the separated discrepancy bounds](bilateral-dhr-finite-transfer.md#6-the-separated-discrepancy-in-the-range-used-here).
All such branches retain an actual designated prime in
$`(N^c,N^a)`$ on each arm. The admitted CRT level of the
marked estimate is $`N^{1.0200}`$ including the auxiliary
factor; actual leaves before that factor use at most
$`N^{1.0199}`$. On outer depths $`k=2,3,4`$ put
$`\Delta=.0199`$ and $`Q=1-\sum_{i=1}^k t_i`$. The
coefficient gains are respectively
```math
 2\int_{c\le t_k\le\cdots\le t_1\le a}
  G_k(Q,t_k)\prod_{i=1}^k\frac{dt_i}{t_i},
\quad
G_k(Q,z)=
 \begin{cases}
  \mathsf f(Q+\Delta,z)-\mathsf f(Q,z),&k=2,4,\\
  \mathsf F(Q,z)-\mathsf F(Q+\Delta,z),&k=3.
 \end{cases}
```
At depth 4 impose the depth-3 gate from Section 1 on the
first three labels. The prefactor two is the choice of color
of the first $`k-1`$ labels; all of those colors must be the
same and the last color is forced to be the opposite one.
Each actual label's reciprocal harmonic measure is
$`dt_i/t_i`$. No $`2^k`$ factor occurs. The gains are
nonnegative by the monotonicity of the sieve functions,
not by a presumed sign on prime-pair contributions.

## 3. Exact directed replay

The [integer-only replay](verify_colored_dhr_gains_integer.cpp)
runs with $`C++17`$ plus the GNU or Clang signed 128-bit
integer extension. It uses no floating-point arithmetic.
For the dimension-two functions it runs delay recurrences
on mesh $`1/200000`$ with outward-rounded switches
$`5.357725<\alpha_2<5.357730`$ and
$`4.266450<\beta_2<4.266455`$, from
[the certified DHR parameter table](https://arxiv.org/src/1511.00601v2/anc/dhr.html).
The recurrences for $`\rho,A,C`$ are those in
[the unmarked budget](rough-two-to-four-dhr-full-budget.md).
The minimum raw unmarked coefficient is
$`17.596698663989441`$.

For each gain the box coordinates are nested:
$`t_1=c+(a-c)x_1`$ and successive
$`t_j=c+(b_j-c)x_j`$, with $`b_j=t_{j-1}`$ except at
the third label of depth 4, when
$`b_3=\max(c,\min(t_2,(1-t_1-t_2)/(1+5.35775)))`$.
All $`x_j`$ lie in $`[0,1]`$. This enforces the gate before
integrating; the Jacobian of this triangular substitution
is the product of its positive coordinate widths. On crossing
cells bound angles, widths, and denominators outwards on
scale $`10^{12}`$. A cell whose lower Jacobian vanishes may
be omitted since the gains are nonnegative.

Subdivide an increment $`Q\to Q+\Delta`$ into six equal
pieces. In the active even case the gain derivative is
$`2(F^\sharp(s-1)-f^\sharp(s))/(Q z^2)`$;
in the late odd case it is
$`2(F^\sharp(s)-f^\sharp(s-1))/(Q z^2)`$, with
$`s=Q/z`$. The bracket differences decrease in $`s`$,
so use the upper $`s`$ endpoint, and the denominator's
upper endpoints. On an even cell crossing or below
$`\beta_2`$ use zero for that slice. In the terminal odd
range use $`F^\sharp(s)=8/(s^2\rho(s))`$. After the
common factor $`2/(Qz^2)`$, the gain derivative there is
```math
 F^\sharp(s)-\frac{8(s-2)^2\rho(s-2)}{s^4\rho(s)^2}.
```
The subtracted numerator is nondecreasing in $`s`$ because it
is proportional to $`\sigma_2(s-2)`$, and the two
denominator factors are enclosed separately with their
adverse endpoints. A slice crossing the upper switch takes
the smaller lower endpoint furnished by the two ranges.
The arithmetic weight of each angular cell
is rounded down at the final accumulation. Directed outputs:
 
| Depth | Gain numerator on scale 10^12 |
| --- | ---: |
| 2 | 17218717256 |
| 3 | 8035081418 |
| 4 | 3046448412 |
| Total | 28300247086 |

Use the [supported low-band savings on the prime source](rough-two-to-four-disjoint-least-prime-refinement.md) and the [adaptive upper estimate on the true high-rank source](rough-rank-five-adaptive-source-upper.md). The integer replay recomputes the corresponding $`H(.55575,2/15)<4.272520293854072`$ by directed trapezoids at mesh $`1/160000`$. The compatible caps are
$`[P,R]<4.272520293854072-.00559152613025916+o(1)`$
and $`[X,R]<.068411+o(1)`$, for a combined double debit at most $`8.67067953544762568+o(1)`$. By the exact identity
```math
 [S,S]-g=[R,R]-2[P,R]-2[X,R]+2[P,X]+[X,X],
```
one may drop only the last two nonnegative terms. The resulting strict lower floor, using the directed component bounds, is
```math
17.596698663989441+.028300247086-8.67067953544762568
=8.95431937562781532>8.95431937.
```
This is a lower comparison for $`[S,S]-g`$, still below
the sufficient bound on the true $`[S,S]`$. It neither
proves $`g>0`$ nor replaces separate upper-comparison constants.
