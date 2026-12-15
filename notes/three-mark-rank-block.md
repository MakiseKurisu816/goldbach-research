# A distinct rank-three-to-four rough pair block

GPT and ZL · Research note

This uses the [finite marked DHR transfer](bilateral-dhr-finite-transfer.md)
at working level $`1.0199`$, and the same genuine marked linear-sieve
upper controls as the existing rough lower comparisons.

Put $`a=2/15`$ and $`b=.1355`$. Let $`T_j`$ be the squarefree integers
with exactly $`j`$ true prime factors in $`(N^a,N^b)`$ and all
remaining prime factors greater than $`N^b`$. On the fixed radial
support put $`S_j=S\cap T_j`$ and $`X_j=X\cap T_j`$. Both
$`T_1,T_2`$ are composite because a product of those marks alone
cannot lie in the central interval. Thus $`T_j=S_j+X_j`$.
The exact identity
```math
 [S_2,S_1]=[T_2,T_1]-[X_2,T_1]-[T_2,X_1]+[X_2,X_1]
```
lets us remove the tail using two upper estimates and discard
only the last nonnegative term. The left factor in this block
has rank three or four; the right has rank two through four.

To lower bound $`[T_2,T_1]`$ mark the actual two left primes and
the actual one right prime, then sieve the actual remaining
cofactors jointly through $`N^b`$. For angular exponents $`t,u,v`$
with $`a\le t,u,v\le b`$ the marked DHR coefficient is
$`C((1.0199-t-u-v)/b)/(1.0199-t-u-v)^2`$ with reciprocal
measure $`dt\,du\,dv/(tuv)`$ and a factor $`1/2`$ for the
unordered pair on the left. The genuine designated primes are
in $`(N^a,N^{.1355})`$; the old admitted-$`1.0200`$ marked
spectral comparison permits this slightly wider upper endpoint
since the unbalanced remaining long product has exponent
at least $`.54-.1355=.4045`$. Marked factors and squareful
remainders are handled exactly as in the earlier least-band
DHR comparison. Squarefree count replaces the actual nonnegative
sifted count, not individual signed coefficients.

For $`[X_2,T_1]`$ keep the genuine $`X_2`$ source and use the
single-mark supported upper price with total level
$`D_1(t)=(1+t)/2-.0002`$ and residual cutoff $`b`$. Its numerator
is two in the normalized linear-sieve range.
For $`[X_1,T_2]`$ keep the actual $`X_1`$ source and mark both
target least primes. Put the larger exponent $`u`$ in group
two; the smaller $`t`$ and remaining sieve slots fit groups
one and three by the supported prefix-square check:
$`u+2t\le3b<D_2(u)=(1+u)/2-.0002`$, and subsequent slots use
the prefix-square condition after both original marks.
The geometric spectral walls have the usual reserves since
$`u\le .1355<.195`$ and the source least exponent is below
$`b`$. The residual parameter $`(D_2(u)-u-t)/b`$ is between
one and three, so its upper numerator is again two.
Sieve cutoff $`b`$ acts on the cofactors; if a marked prime
appears again it would force its square in the actual row,
an ignorable genuine error. This is the same one/two-mark
arithmetic input used in the [mixed-tail receipts](rough-rank-five-least-prime-mixed-receipts.md).

If $`B_r(w)`$ is the ordinary angular mass of rank $`r`$
on a simplex with slot floor $`1/w`$, the one-arm tail masses are
```math
 d(X_1)=\int_a^b\frac{\sum_{r=4}^6 B_r((1-t)/b)}{t(1-t)}\,dt,\quad
 d(X_2)=\frac12\int_a^b\int_a^b
 \frac{\sum_{r=3}^5 B_r((1-t-u)/b)}{tu(1-t-u)}\,dt\,du .
```
They are multiplied respectively by the two-mark and single-mark
upper prices. The [integer replay](verify_three_mark_rank_block.cpp)
gives (scale $`10^{15}`$) gross lower $`10219235284`$ and
total upper debit $`9082689448`$. Thus 
```math
 \liminf [S_2,S_1]\ >\ 1.13654\cdot10^{-6}.
```
This block is disjoint from the earlier diagonal at least-band
cutoff $`.153`$, as the depth-two left arm has two prime
factors below $`.1355`$. Neither genuine subblock is an
automatic add-on to the unrestricted $`[S,S]`$ comparison.
