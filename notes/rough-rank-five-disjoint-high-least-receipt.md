# A disjoint least-prime receipt above .1978

GPT and ZL · Research note

Use the symmetric radial/logarithmic brackets and rough sets of the
[fixed-target comparison](rough-rank-five-least-prime-mixed-receipts.md).
Thus `a=2/15`, `R_t` is the squarefree indicator with least factor
larger than `N^t`, and `R_a=P+S+X` on the central support. The sets
`S` and `X` have ranks two through four and five through seven,
respectively. All brackets below use one and the same even target.

Let `z=.1978`, `b=.1992`, and `I=(.1975,.2088)`. Let `U` be the
subset of `X` of exact rank five with exactly one prime exponent in
`I` (all exponents are measured using `log N`). Define
```math
T=[U,R_z-R_b].
```
Then the directed bound is
```math
\liminf_{N\to\infty,\ 2\mid N} T
\ge \frac{37400901652286}{10^{20}}>3.74009\cdot10^{-7}.
```
This estimate concerns actual integers with a genuine least prime
above .1978. It does not assert a lower bound for the prime-pair count.

## 1. Place the marked prime in the third group

Partition `I` into 128 source intervals `[l,r]`, and `(z,b]` into
256 least-prime intervals `[u,w]`. Boundary conventions for ties are
immaterial; take the source intervals disjoint. For each rectangle set
```math
e=m=.00005,\quad\theta=7/32,\qquad
D=\min\left(1-r-w-e-m,\frac{2-\theta+3u+3l-4e-m}{5}\right).
```
Use only rectangles with `D-w>2w`. Write `v` for the exponent of the
unique source factor in `I` and `t` for the target least-prime exponent.
The supported quotient sieve uses level `D-t` and roughness cutoff
`t`. Fix the literal least prime in group three and use capacities
```math
(A,B,C)=(v-e,\ D-t-v+e,\ t).
```
After fixing it, assign all the independent quotient-sieve slots to
groups one and two by the ordered prefix-square condition. Their two
capacities sum to the quotient level, and before assigning any slot
the remaining capacity is at least twice its exponent. This is the
same supported lower remainder of Iwaniec as in the
[rough-source transfer](coupled-rough-covariance.md#1-sieve-input),
not a claim about unrestricted moduli of size `N^D`.

The first group is shorter than the short source by `e`. The two
exponent walls of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20)
are
```math
2v+B+2C=v+D+t+e\le1-m,
\qquad
\theta+v+A+5B+2C=\theta+5D-3t-3v+4e\le2-m.
```
The other spectral wall follows from the latter because
`v+C-B<1/2`. The replay checks positivity of `A,B`, this last
inequality, and the upper end of the sieve-parameter range on every
used rectangle. Freeze exponent boxes more finely than these fixed
reserves, leaving room for the small auxiliary factors. The short
variable is a true prime in `I`, so the auxiliary-coprimality
Siegel–Walfisz condition is the prime one. The complementary four-
prime coefficient is divisor bounded. Requiring its four factors
to lie outside `I` preserves the choice of a unique short factor.
The fixed-target unit, repeated-factor and radial-weight arguments
are those of the cited transfer. For the moving least cutoff, one
may bracket it by the endpoints of finer prime boxes and then let
their spacing tend to zero. Because the arm is squarefree, a valid
marked row is counted exactly once.

For the selected cells the sieve argument `(D-t)/t` lies strictly
between 2 and 4. The normalized lower quotient price is therefore
```math
\frac{2\log((D-t)/t-1)}{D-t}.
```
The reciprocal-prime density of the marked least factor is `dt/t`.
For a cell `[u,w]` the directed lower price uses
`log((D-w)/w-1)`, divides by `D-u`, and uses the lower bound
`dt/w` for that density. Omitted cells denote nonnegative actual
counts and need not be charged.

## 2. Preserve the one-arm area after excluding extra marks

For a fixed source exponent `v`, the four other exponents
`x_1,...,x_4` have sum `1-v` and individually exceed `a`.
Their translated simplex has coordinate volume
`(1-v-4a)^3/6`. For one specified other exponent in `I`, fixing
its value `s` leaves a simplex section with area
`(1-v-s-3a)_+^2/2`. The same coordinate measure applies whichever
of the four exponents is fixed. Thus, for `v in [l,r]`, the union
bound over the four forbidden marks leaves at least
```math
V_{l,r}=\frac{(1-r-4a)^3}{6}
       -2|I|(1-l-3a-.1975)^2.
```
In these cells the quantity in the last parentheses is positive.
There is no assumption of independent exponents. By AM–GM,
`x_1 x_2 x_3 x_4 <= ((1-v)/4)^4`. Integration of the reciprocal
density over the retained simplex therefore gives the certified
source mass
```math
d(U_{l,r})\ge
\frac{256(r-l)V_{l,r}}{24r(1-l)^4}.
```
Here `1/24` accounts for labeling the four non-marked factors;
the unique marked factor is not divided out again. In particular
different source cells are disjoint events, not extra weights for
multiple choices on one row. This integration is a one-arm
principal mass after the supported sieve transfer; it is not a
product assumption for the two reflected arms.

The [exact replay](verify_rough_rank_five_disjoint_high_least_receipt.py)
uses the positive odd series for `log y` at
`h=(y-1)/(y+1)`, truncated after `h^7/7`, and integer downward
rounding at scale `10^20`. It evaluates the claimed lower floor.

## 3. Exact use in the mixed comparison

Write `L_0=R_a-R_{z_0}` with `z_0<=z`, and `L_1=R_z-R_b`. These target sets are disjoint
and contain no central prime; also `U<=X`. Consequently
```math
[S,X]\ge [X,L_0]+[U,L_1]-[X,X],
\qquad
[P,X]\le[X,R_z]-[U,L_1].
```
For the first inequality, the two receipts count disjoint rows in
`S+X`; subtract the already bounded full `[X,X]` only once. For the
second, the newly removed rows of `R_z` are composite. Combining
before taking bounds gives
```math
[P,X]-[S,X]
\le [X,R_z]-[X,L_0]+[X,X]-2T.
```
Thus, in the comparison that uses `L_0` for the lower mixed price
and `R_z` for the upper prime price, this new disjoint receipt reduces
the sufficient `[S,S]` threshold by more than
`7.48018e-7` with the other costs held fixed. The coefficient two
comes from these exact signs. It adds neither a second bound for
`[X,X]` nor any least-prime mass at or below .1978. The result does
not prove that `[S,S]` reaches the sufficient threshold.

For example, use the [cubic-cap comparison](rough-rank-five-tail-cubic-marker-upper.md), which takes $z_0=.1975$ for the lower price and $z=.1978$ for the upper one. The unused band between these two cutoffs creates no additional credit. Subtracting $2T$ from its directed endpoint gives
$$
 9.512218562425773682 - \frac{74801803304572}{10^{20}}
 =9.51221781440774063628<9.512218 .
$$
