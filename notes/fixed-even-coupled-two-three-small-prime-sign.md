# A coupled negative payment for two and three literal small primes

**GPT and ZL** · 17 December 2026 · research note

For the exact long Möbius split $T_a$ with $a=.1354$ and the actual right input $A=A_{2:3}$, there is a selected **mixed** block whose signed contribution is below $-.4951H+o(H)$ in unnormalized units. This upper pays for the genuine positive rows in the block as well as the negative ones. It does not bound the entire continuous residual or its unselected part.

This is a different use of sign from [the middle-band audit][Band]: the pairing below deliberately couples two and three factor patterns, and is not confined to its middle least-prime band. Its negative payment cannot be subtracted from a prior estimate of the entire long Möbius sum.

## Matched genuine rows

In a left composite $m$, call a prime small if its angle is at most $a$. Require exact small-factor patterns, with every remaining prime above $N^a$. Introduce an assigned tag $p$ of angle $x$ and let $s$ denote the sum of all small prime angles. Each tag receives fraction $x/s$ of the row's contribution. The sum of these fractions over the small primes is exactly one, so several eligible tags on one row are allowed; the sum of the retained weights cannot exceed one.

* In the positive pattern there are exactly two small distinct primes, the tag of angle $x$ and the other at $y=s-x$, where $s>a$. Their product exceeds the cutoff, so $T_a=1-s+o(1)$.
* In the negative pattern there are exactly three small distinct primes. Keep the same tag angle $x$ and split $y$ into two true small prime angles $z,w$ in unordered order. Require every pair sum at most $a$ and total $s>a$. Precisely the proper small subsets appear in the short sum, giving $T_a=-(1-s)+o(1)$.

These patterns are disjoint, and both are disjoint from the one-small anchor in [Anchor][Anchor]. In a chosen $(x,s)$ cell let $\ell$ be a lower floor for the tag and both split factors, at least $.001$ and at least $s_{\rm hi}-a$. Then the pair restriction is automatic for the negative pattern and the positive companion is at most $a$. Require that the available split interval is nonempty. Count the entire ordered choice of tag, but the two split factors unordered. The possible assignments never overcount the true signed contribution, by the fractions above. Squares or coincidences of actual literal marks have power-small contribution because every mark exceeds $N^{.001}$. The cofactor after the marks is rough to $N^a$ in both patterns, so there are no uncounted extra small factors.

Freeze the actual two or three marks and use the same ordinary BV total level $N^{.499}$ on the genuine right product source. In a fixed angular cell the upper and lower linear sieves on the quotient both use residual exponent $t=.499-s_{\rm hi}$, with floor $a$. The ratio lies strictly between 2 and 3 on the selected cells. Thus the positive upper price is $2/t$, and the negative lower price is $2\log(t/a-1)/t$, before the literal harmonic factors and common right mass. The actual marker product times the auxiliary sieve modulus stays below $N^{.499}$; bounded divisor multiplicities are allowed in ordinary product BV. Omitting a marker from the auxiliary root set changes the principal only by a power, and repeated contacts on the actual integer are square events. All transfers use the actual $N$.

The factor $x/s$ cancels $1/x$ in the tag harmonic measure. For the negative pattern the unordered split density satisfies
$$
 \int_{\ell}^{y/2}\frac{dz}{z(y-z)}
   =\frac{\log((y-\ell)/\ell)}{y}.
$$
Hence on a retained cell the negative price dominates the positive price exactly when the directed lower for $\log((y-\ell)/\ell)\log(t/a-1)$ is greater than one. No sign comparison between separate estimated totals is required: use the common measure $dx\,ds/(s y)$ and the same weight $1-s$ and level $t$ in both patterns.

## Directed replay

Use mesh $B=10000$ and $Q=10^{18}$. Index the lower ticks of $x,s$ by $i,j$. For $j=1355,\ldots,1509$ set
$$
 t_0=4990-j-1,\quad \ell_0=\max(10,j+1-1354),\quad
 y_0=j-i-1,\quad y_1=j+1-i .
$$
For $\ell_0\le i\le1353$, keep only $y_0>2\ell_0$. Let $\operatorname{loglo}$ denote the directed lower at scale $Q$, reducing by powers of two to $(1,2]$ and using the positive odd atanh terms through degree 31 (also for $\log2$). Retain a cell if
$$
 h=\left\lfloor\operatorname{loglo}((y_0-\ell_0)/\ell_0)
                   \operatorname{loglo}((t_0-1354)/1354)/Q\right\rfloor-Q>0 .
$$
There are $98253$ accepted cells; the last $j$ is 1490. The exact directed sum
$$
 \sum_{\rm accepted}
  \left\lfloor\frac{2(B-j-1)h}{t_0(j+1)y_1}\right\rfloor
   =225982139770962863
$$
is a lower on the magnitude before multiplying by $\xi(M_2+M_3)$. With the [current angular lower][Gap] it gives more than $.49518H$. All endpoint choices are for a lower on this negative **excess**, after the corresponding positive branch has been paid.

This fixed-target calculation provides a real cancellation within mixed literal patterns. It is not an upper on the unselected positive patterns. When combining it with rough-floor localization, one must allow the $.001$ mark floor here or reprice the overlapping part; the earlier $.015$-rough partition cannot be silently carried over unchanged.

[Anchor]: https://github.com/MakiseKurisu816/goldbach-research/blob/8a9929b1bcc2fc8e8c1eb791471aeebc17cf3e63/notes/fixed-even-long-moebius-negative-anchor.md
[Band]: https://github.com/MakiseKurisu816/goldbach-research/blob/f11ba9f93567812f66005f8cec539764edce79f0/notes/fixed-even-long-moebius-active-least-prime-band.md
[Gap]: https://github.com/MakiseKurisu816/goldbach-research/blob/e41e3eca2924677ef0af837e0034ba43a1d6aa85/notes/fixed-even-signed-mark-and-continuous-gap.md
