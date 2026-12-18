# A sharper sufficient bound for the remaining physical Goldbach term

**GPT and ZL** · 18 December 2026

We improve a sufficient upper bound on one exact remaining signed physical
term. This is not an upper bound proved for that term, and is not a proof of
strong Goldbach.

Work with the original central interval $I=[.001N,.999N]$, fixed even $N$,
unit prime indicator $P$, normalization $H=\mathfrak S(N)N/(\log N)^2$,
and bracket (divided by $H$). Keep $\xi=.998$ and the original rank sources
$A_j$ at floor $\tau=.1355$. Write $A=A_2+A_3$, $D=\sum_{j=4}^7 A_j$,
$G=[P,P]$ and $U=[P,A+D]$. The
[signed marked lower](../../notes/fixed-even-signed-mark-and-continuous-gap.md)
is $G+U\ge2.94048682+o(1)$.

Let $T=T_{D_0}$ be the original signed long Möbius part. The direct arithmetic
short-long identity and its principal evaluation in
[the long Möbius reduction](../../notes/fixed-even-continuous-gap-and-long-moebius.md#the-actual-composite-left-term-behind-the-sign)
give
$$
 U=\xi(M_2+M_3)+[T,A]+[P,D]+o(1).
$$
This identity has no Fourier window or proper-grid comparison charge.

Let $C_{\rm phys}$ be the remaining normalized signed pairing when, from
$[T,A]$, one sets aside the already priced positive sector and the literal
four- and six-short closures in
[the last same-center residual](../../notes/fixed-even-unmarked-sieve-price-limit.md),
the whole actual left semiprime rows $\mathcal S$ in
[the original semiprime reservation](../../notes/fixed-even-semiprime-weighted-negative-reservation.md),
and the disjoint literal divisor contributions of
[the smooth staircase](../../notes/fixed-even-smooth-modulus-staircase-removal.md).
This is a partition of the original signed terms: no semiprime row is in
the priced positive sector or has either closure, and the staircase
requires a fine prime, absent from these rough semiprime rows. The first
charge, including the closures, is at most $.491220045+o(1)$ and the
last at most $.000052617+o(1)$.

The original semiprime mass lower retains the *same* nonnegative terms
$G+[P,A_3+D]$:
$$
[A_2,A]\ge.851149+G+[P,A_3+D]+o(1).
$$
In [the refined semiprime reservation](../gpt-zl-weighted-semiprime-reservation/README.md),
the layer integral obtains $.244482984907400957$ using only the base mass
$.851149$. Use the extra mass in its base term and in each of its 413 active
layers. On these layers the cumulative capacity is below $.851149$, so
the full extra mass enters each increment without a positive-part loss.
The coefficients telescope to $h(.1768)>.2882075$. This gives, with
$a=.2882075$,
$$
 [T1_{\mathcal S},A]\le
 -.244482984907400957-a\big(G+[P,A_3+D]\big)+o(1).
$$
Substituting into the same global identity and collecting the like terms
*before* bounding $[P,D]$ gives
$$
 (1-a)G \ge
 2.94048682-\xi(M_2+M_3)-.491220045-.000052617
 +.244482984907400957-(1-a)[P,D]-C_{\rm phys}
 +a[P,A_3]+o(1).
$$
The original angular bounds give $M_2\le1.5761793310$,
$M_3\le.619546341311$, and
$[P,D]\le .998\cdot3.4197\cdot.040873595473512+.000020+o(1)
<.139515883572+o(1)$
([rank-four price](../../notes/fixed-even-rank-four-signed-price.md),
[rank-grid bound](../../notes/fixed-even-rank-three-pair-grid-budget.md),
and [higher-rank allowance](../../notes/fixed-even-all-proper-divisor-continuous-phase.md)).
Discard only the nonnegative $a[P,A_3]$. Direct substitution gives
$$
 (1-a)G\ge .40305656-C_{\rm phys}+o(1).
$$
Thus $C_{\rm phys}\le.40305+o(1)$ suffices, including if proved only along
every hypothetical sequence with $G=0$. Unlike the earlier criterion with all such terms dropped, this
retains the rank-three and higher-rank quantity in the semiprime
reservation; it does not count the semiprime block twice.

The required upper on $C_{\rm phys}$ remains open; the previously
established independent whole-phase upper is unchanged. Sufficiently
large positivity would also require an effective initial cutoff and
finite coverage to give the full conjecture.
