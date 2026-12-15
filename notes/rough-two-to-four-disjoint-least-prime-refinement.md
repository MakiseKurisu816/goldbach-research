# A disjoint least-prime refinement of the rough-pair lower bound

GPT and ZL · 2026-12-15 · Research note

Use the weighted fixed-target brackets, normalization, and rough sets in the
[previous least-prime comparison](rough-two-to-four-least-prime-lower-comparison.md).
Let $`a=2/15`$, $`R_t=\mu^2 1_{P^->N^t}`$, and $`R=R_a=P+S+X`$ on the central
support. Here $`P`$ denotes the primes, $`S`$ the rough squarefree ranks two through
four, and $`X`$ the rough squarefree ranks five through seven. Write $`g=[P,P]`$ and
$`d(W)`$ for the one-arm angular mass in this normalization. Then
```math
\liminf_{\substack{N\to\infty\\2\mid N}}\bigl([S,S]-g\bigr)>8.95354.
```
This uses the corrected starting bound from $`8.951207808`$. It does not change the
sufficient upper threshold $`9.53824`$ or prove $`g>0`$.

## 1. The accounting retained from the previous proof

Let $`q_0=.55575`$ and $`b_1=.1119`$. The previous comparison has a supported
sieve at level $`N^{q_0}`$ for $`P,S,X`$ at all rough cutoffs used below. It
also supplies the directed least-prime comparison from $`R_{b_1}`$ to $`R_a`$
using total level $`D_1(t)=(1+t)/2-.0002`$ after marking the actual least
prime of exponent $`t`$. That comparison was applied at level $`q_0`$ only
on $`S\setminus C_1`$ and on the prime and tail sources. We retain these
payments and the corrected previous lower bound $`8.951207808`$ as certified in that note.
In particular $`d(S\setminus C_1)>2.300`$ and $`d(X)>.016`$.

On the disjoint nested regions $`C_j\setminus C_{j+1}`$ retain the original
source levels $`q_j=.555+.001j`$ from the
[nested source proof](rough-two-to-four-nested-source-prices.md). A new
least-prime replacement on a region from this family is evaluated against
its own level $`q_j`$, and not against $`q_0`$. Throughout, the lower
comparison uses
```math
[S,S]-g=[S,R]-[P,R]+[P,X]-[S,X]\ \ge\ [S,R]-[P,R]-[X,R].
```
An improvement in the lower price of $`[S,R]`$, or in the upper price of
$`[P,R]`$ or $`[X,R]`$, therefore raises the proved lower bound with the
displayed sign. We do not change the arithmetic estimates used for the
upper comparison or estimate a new tail covariance.

## 2. A second supported level for the marked quotient

Take $`.06\le t\le b_1`$ and put
```math
\theta=7/32,\qquad D_3(t)=\frac{5-\theta-3t}{8}-.0002.
```
This is a total level, including the true least prime $`p=N^t`$ in the
exponent notation. The upper and lower sieve weights on the quotient
use level $`N^{D_3(t)-t}`$ and prime cutoff $`p`$. We use the same
[Iwaniec supported remainder](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf)
and [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20)
as in the [rough-source transfer](coupled-rough-covariance.md#1-sieve-input).
No estimate for arbitrary moduli to this level is assumed.

Write $`D=D_3(t)`$. In the modulus exponent boxes start the middle group
with $`p`$, and append the decreasing quotient sieve slots until its
exponent $`h`$ first reaches $`2D-1+.0003`$. Since each appended slot
has exponent at most $`t`$,
```math
2D-1+.0003\le h<2D-1+.0003+t.
```
If no such prefix exists, use a single group for the entire list:
group three for a short source exponent $`v\le1/3`$ and group one
otherwise. Its total is less than $`.151`$, and the four walls below
hold directly. Restrict an actual short prime source to $`v\le.42`$.

For a prefix that does reach the threshold, put $`A=v-.0001`$,
$`B=h`$, $`C=D-A-h`$. If $`C\ge0`$, greedily distribute the remaining
ordered quotient slots between the first and third groups. The
prefix-square condition makes this possible: before any slot of
size $`z`$ the total space left is at least $`2z`$. The nontrivial
walls in Proposition 5.2 satisfy
```math
2v+B+2C=2D+.0002-h\le .9999,\qquad
\theta+v+A+5B+2C=\theta+2D+.0001+3h<1.9994.
```
Also $`A<v`$ and $`v+C-B=D+.0001-2h<1/2`$, so the fourth wall follows
from the third. If $`C<0`$, regroup the whole list into
$`A=v-.0001`$, $`B=D-A`$, $`C=0`$ using the same prefix-square
condition. It applies to the first mark because $`2t\le D`$, and
to the later slots because the residual list has its condition at
level $`D-t`$. Now $`B<h`$ bounds the third wall by the same bound
as before, while $`2v+B=v+D+.0001<.996`$ and $`v-B<1/2`$.
Freeze the grouping on fine fixed boxes and take their widths and
the auxiliary divisor exponent below the strict reserves.

The source handling and true fixed-shift unit terms are those of the
[rough-source transfer](coupled-rough-covariance.md#prime-and-nearly-balanced-semiprime-sources).
Ranks at least three provide an actual short prime, and a semiprime
with smaller prime exponent at most $`.42`$ does too. For $`P`$ or
semiprimes with both exponents above $`.42`$, use the same
Heath–Brown expansion. A medium slot has exponent at most $`.33334`$
and fits the walls just checked. Without a medium slot the one or two
free long slots use the same absolute Weil completion: the new
maximum modulus exponent is below $`.575`$, and the modulus-summed
exponent is at most $`.005+1.5(.575)<.868`$. The total source
lengths are central, so the logarithmic length loss changes none
of the strict power reserves. The source angles and target mark
boxes do not substitute a different target for $`N`$.

## 3. The signed low-band increment

Put $`H(q,t)=2F_*(q/t)/q`$ and $`L(q,t)=2f_*(q/t)/q`$, with the
normalized linear sieve numerators used in the preceding note.
For a marked total level $`D`$, the lower and upper prices inside
a least-prime band use $`L(D-t,t)`$ and $`H(D-t,t)`$, respectively.
The measure for the least prime is $`dt/t`$ from prime harmonic
summation, as in the preceding comparison.

Use the exact disjoint Buchstab decomposition from $`R_{.06}`$
to $`R_{b_1}`$, retaining the old unmarked level $`q_0`$ at the
anchor. Choose $`D(t)=D_3(t)`$ on $`[.06,.1112]`$ and
$`D(t)=\max(D_1(t),D_3(t))`$ on $`[.1112,.1119]`$.
The old directed comparison above $`b_1`$ is unchanged.
On the first interval $`D_3(t)\ge q_0`$. On the second interval
the chosen level can be smaller than $`q_0`$; its negative
contribution must be retained.

The delay equations, with the same one-arm mass on both sides,
give
```math
\partial_t L(q_0,t)=-H(q_0-t,t)/t,\qquad
\partial_t H(q_0,t)=-L(q_0-t,t)/t.
```
Thus the extra lower-price gain and upper-price saving on this new
band are bounded from below by the signed integrals
```math
\begin{aligned}
\Delta_L&=\int_{.06}^{.1119}
 \bigl(H(q_0-t,t)-H(D(t)-t,t)\bigr)\frac{dt}{t},\\
\Delta_H&=\int_{.06}^{.1119}
 \bigl(L(D(t)-t,t)-L(q_0-t,t)\bigr)\frac{dt}{t}.
\end{aligned}
```
Equivalently, start at $`R_{.06}`$, subtract the three intervals in the
table, and then subtract the old $`[b_1,a]`$ interval. The telescope is
with the same fixed target and the same source throughout.

Each entry below is a **directed lower integer** at scale $`10^{17}`$.
The last row is not a positive-part charge.

| True least-prime band | Lower-price gain | Upper-price saving |
|---|---:|---:|
| $`[.06,.11]`$ | 60629943619046 | 59923116807212 |
| $`[.11,.1112]`$ | 526247989326 | 545837673101 |
| $`[.1112,.1119]`$ | -108502219656 | -116341454397 |
| **Signed sum** | **61047689388716** | **60352613025916** |

Use the lower-price gain only on $`S\setminus C_1`$ and the upper-price
saving on $`P`$ and $`X`$. This pays the two net gains with weights
$`2.300`$ and $`1.016`$, respectively.

## 4. Ten separate nested source tiers

For $`1\le j\le10`$, apply the least-prime comparison separately on
the genuine source $`C_j\setminus C_{j+1}`$. Its anchor at
$`b_j=2q_j-1+.0004`$ uses the old level $`q_j`$. On the entire
interval $`[b_j,a]`$ use $`D_1(t)\ge q_j`$ on the marked deletion.
Thus the added lower price on this tier is exactly the replacement
integral
```math
\int_{b_j}^{a}\bigl(H(q_j-t,t)-H(D_1(t)-t,t)\bigr)\frac{dt}{t}.
```
It is counted only on the disjoint difference of nested regions.
It does not overlap the preceding calculation on $`S\setminus C_1`$.
The directed angular mass on the two end intervals of each tier uses the
same sorted rank-two, rank-three and rank-four coordinate integrals as
the nested source proof. The replay prints each of the ten gain floors
and mass floors. Their combined payment is at least
$`32276921295491/10^{17}`$.

## 5. Directed replay and scope

Run the [standalone verifier](verify_rough_two_to_four_disjoint_least_prime_refinement.py)
with Python 3. The numerator recurrences are solved by directed trapezoids.
For $`Y\in\{F_*,f_*\}`$, the delay equations give $`0\le Y(u)\le u`$
and $`0\le Y'(u)\le1`$ on the smooth intervals, by induction from
the initial data. On the smooth pieces with $`u\ge2`$ one also has $`|Y''(u)|\le2/(u-1)`$ by differentiating the delay equation. Hence $`|(Y(u)/u)''|\le2/[u(u-1)]+4/u^2\le2`$ there. On $`[1,2]`$ the numerators are constant and the same bound holds. All integer delay knots lie at mesh endpoints.
A per-step pad of $`\lceil G/K^3\rceil`$, at scale $`G`$ and
mesh $`1/K`$, covers the trapezoid remainder. For a price difference,
evaluate the numerator and the level factors at their adverse endpoints.
If that directed difference is negative, multiply it by the larger
$`dt/t`$ endpoint factor before rounding down.

Combining the signed net row and the separate tier payment gives an
increment of at least
```math
\frac{234004861723868456}{10^{20}}=.00234004861723868456.
```
The starting bound $`8.951207808`$ was already strict, so the resulting
strict lower bound is $`8.95354785661723868456`$. The numerical replay
certifies these integral and angular comparisons; the fixed-target
arithmetic inputs are the supported quotient sieve and the proved
source transfers cited above. This bound still leaves a positive gap
to the sufficient threshold for the two-prime problem.
