# Two fixed-target least-prime estimates for the rough tail

GPT and ZL · 2026-12-15 · Research note

Use the symmetric radial/logarithmic bracket and sets of the
[9.53824 comparison](rough-two-to-four-nested-source-prices.md).
Let $`a=2/15`$, let $`R_t=\mu^2 1_{P^->N^t}`$, and write
$`R=R_a=P+S+X`$ on the central support, with $`S`$ of ranks two
through four and $`X`$ of ranks five through seven. Write
$`g=[P,P]`$ and $`d(W)`$ for the one-arm angular mass of a source
$`W`$. Both estimates below keep the actual $`X`$ on one arm of
the same reflected line. They give
```math
\liminf [S,X]>.00629193,\qquad
[P,X]\le \bigl(2/.55575-.158323196853266\bigr)d(X)+o(1).
```
Replacing the old mixed debit and the old prime-tail upper price gives
```math
\limsup_{\substack{N\to\infty\\2\mid N}}\bigl([S,S]-g\bigr)<9.513732.
```
A uniform lower bound $`[S,S]\ge9.513732-o(1)`$ would suffice for
two-prime positivity. We do not establish that lower bound here.

## 1. A signed weight on the unique least prime

On the target arm, use only a genuine least prime $`p`$ of exponent
$`t=\log_N p\in[a,39/200]`$. Put
```math
Y(t)=.441-1.2t,\qquad \eta(t)=4-\frac{1-t}{Y(t)}>0.
```
On a squarefree rough target integer $`m`$ with this least prime define
```math
w_t(m)=1-\frac{1}{\eta(t)}
\sum_{\substack{r\mid m/p,\ r\ \mathrm{prime}\\ t<u=\log_N r<Y(t)}}
       \left(1-\frac{u}{Y(t)}\right).
```
All other rows give weight zero. This is a marked row inequality,
before any arithmetic estimate. If $`m`$ has rank at least five,
the sum is at least $`4-(1-t)/Y(t)`$: apply
$`(1-u/Y)_+\ge1-u/Y`$ to all residual prime factors, using
$`\sum u=\log_N(m/p)\le1-t`$. Thus the weight is nonpositive
on those rows. On ranks two through four its weight is at most
one. A central prime cannot have its sole prime factor in this
mark interval. Hence the actual weight is pointwise at most
$`S(m)`$, with no multiple counting of the first mark. In particular
the first mark is not an arbitrary divisor from the interval. The
second mark in the subtraction can be any distinct residual prime
satisfying the displayed conditions, counted with its actual multiplicity.

Keep the whole true $`X`$ as source and use a least source prime,
of exponent $`v\in[a,.2]`$, for the Siegel–Walfisz slot following
the [supported rough-source transfer](coupled-rough-covariance.md#1-sieve-input).
For the positive term use a lower quotient sieve through $`p`$
with total level $`D_1(t)=(1+t)/2-.0002`$. For the negative term
use an upper quotient sieve after fixing the two actual marks
$`p,r`$. Use the [proved two-mark grouping](rough-rank-five-tail-quadratic-marker-upper.md#actual-mark-multiplicity-and-distribution):
on a fixed narrow mark box choose $`D_2`$ with the stated slack below
```math
\min\left(\frac{1+u}{2},\frac{2-7/32-3u}{2}\right),
\qquad u+2t<D_2;
```
use $`.4999`$ wherever that grouping is not used. This reuses the
distribution argument, not the previous quadratic weight or its
$`[X,X]`$ estimate. The second mark here has $`u>t`$ identically.
The larger mark occupies the middle leg and the smaller fits in one
of the other two; the rest of the supported quotient sieve fits by
the ordered prefix-square condition. The residual upper cutoff
$`\min(t,(D_2-t-u)/2)`$ is at most the true cutoff $`t`$ and
its sieve parameter is between two and three. Its price is therefore
$`2/(D_2-t-u)`$ times the two reciprocal-prime measures. All smaller
cutoffs are used only on upper bounds.

With $`L(q,t)=2f_*(q/t)/q`$ as in the preceding notes, the resulting
direct lower bound for $`[S,X]/d(X)`$ is
```math
\int_{a}^{39/200}
 \left(
 L(D_1(t)-t,t)
 -
 \frac1{\eta(t)}
 \int_t^{Y(t)}\frac{2(1-u/Y(t))}{u(D_2-t-u)}\,du
 \right)\frac{dt}{t}.
```
The directed replay gives a lower floor
$`390793893087310/10^{15}`$. For its upper double integral use
$`u=t+r(Y(t)-t)`$, $`0\le r\le1`$. On a mesh cell both $`u`$
endpoints are obtained from corners; the improved level is accepted
only using adverse endpoints. After substituting $`u`$, the
numerator of the upper integrand is $`2(Y-t)^2(1-r)`$ and its
denominator is $`Yu(D_2-t-u)`$. Use $`\eta`$ at the right
endpoint of the $`t`$ cell. This is a comparison with the true
supported sieve principal masses, not an independent model for
the reflected ranks.

The factorization and interval conditions can first be frozen in
finer fixed boxes. For example, to approximate the actual least
prime condition one brackets its residual cutoff by the two
endpoints of the prime box; repeated occurrences of that prime
are squareful errors, not extra least-prime charges. The genuine
source floor, the fixed-shift unit restrictions, and the division
into the two orientations are unchanged from the cited transfer.
Partial summation keeps the fixed radial weight. The strictly
supported level on each replay box is used in the refined boxes
inside it, so the mesh integral does not require a joint
equidistribution assertion on an angular boundary.

## 2. A separate upper price for the prime partner

Keep the same true $`X`$ source, let $`q_0=.55575`$, $`b=.1119`$,
and set $`z=.1978`$. On the prime arm, $`P\le R_z`$. At the
anchor $`R_b`$ use its already proved supported price
$`H(q_0,b)=2F_*(q_0/b)/q_0`$. Subtract the true least-prime
pieces in $`R_b-R_z`$, each of which enters only once. After
marking a true least prime of exponent $`t\in[b,z]`$, use the
lower quotient sieve through that prime with total level
```math
D(t)=\min\left(\frac{1+t}{2},\frac{2-7/32-3t}{2}\right)-.0002.
```
For completeness this also justifies the one-mark level used in
Section 1: on $`[a,39/200]`$ the first branch of the minimum applies.
Fix the mark in group two. With source exponent $`v\le .2`$ the
three capacities are $`(A,B,C)=(v-.0001,t,D-t-v+.0001)`$.
Here $`C>0`$, and the remaining quotient sieve factors fit in the
first and third legs by the prefix-square condition at level
$`D-t`$. The two nontrivial exponent walls of
[Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20)
are bounded by
```math
2D-t+.0002\le.9998,\qquad
7/32+2D+3t+.0001\le1.9997.
```
The second spectral wall follows since
$`v+C-B=D-2t+.0001<1/2`$, and the first group is strictly
shorter than $`v`$. The fixed reserves pay for the auxiliary
divisor and fine boxes. This is the same Iwaniec supported
remainder as in the earlier [least-prime calculation](rough-two-to-four-least-prime-lower-comparison.md);
it is not distribution to unrestricted moduli at the new level.

The delay equation $`\partial_t H(q_0,t)=-L(q_0-t,t)/t`$ and
$`H(q_0,z)=2/q_0`$ give
```math
\begin{aligned}
[P,X]\le[R_z,X]
&\le
\left(\frac2{q_0}-\int_b^z
       \bigl(L(D(t)-t,t)-L(q_0-t,t)\bigr)\frac{dt}{t}\right)d(X)+o(1).
\end{aligned}
```
The identity $`H(q_0,z)=2/q_0`$ is the initial linear-sieve
formula, not an assumed distribution result at cutoff $`z`$.
For $`t>q_0/3`$ the base lower price in the integral is zero
as required by the same formula for $`f_*`$. The replay bounds
the signed integral from below by $`158323196853266/10^{15}`$.
The integrand is nonnegative on the stated interval since
$`D(t)\ge q_0`$.

## 3. Substitution without overlapping debits

Use the identity
```math
[S,S]-g=[S,R]-[P,R]+[P,X]-[S,X].
```
In the old $`9.53824`$ certificate the **numerical debit in its verifier** was obtained
from $`[X,R]-[P,X]-[X,X]`$, so that it was no larger than
```math
(4.150272-2/.55575-.347313)\cdot .0161011 < .00328815.
```
This is a cap on the number subtracted in the old certificate, not an upper bound on the true $`[S,X]`$. If $`B_{\rm old}`$ is that old expression before the mixed debit, the old replay verifies $`B_{\rm old}-\beta_{\rm cert}<9.53824`$ with $`\beta_{\rm cert}<.00328815`$. Thus undoing that debit gives $`B_{\rm old}<9.53824+.00328815`$ before the new terms are applied.

The [angular mass enclosure](rank-five-unweighted-benchmarks.md)
gives $`.0161004<d(X)<.0161011`$; those are one-arm mass
bounds and do not assume either of the profile models discussed
in that note. The verifier replays $`l(q_0,a)<4.150272`$
with the same trapezoids as the [original nested proof](rough-two-to-four-nested-source-prices.md#3-directed-enclosure-of-the-nested-source-masses).
The gain from the new prime-tail price exceeds $`.00254906`$
and applies once. The new lower bound on $`[S,X]`$ is an
alternative to the old algebraic debit and replaces it in full.

From the [9.51920 refinement](rough-two-to-four-threshold-951920.md)
keep the upper savings on $`S\setminus C_1`$ and on the
disjoint nested tiers, and the lower gains on $`P`$. Do not
keep either gain on $`[X,R]`$ from that refinement, since the
new identity no longer uses that bracket. Thus an exact rational
upper endpoint is
```math
\begin{aligned}
9.53824
&-2.300\bigl(.004988+.00060352613025916\bigr)
-(.005176+.00061047689388716)-.00030867058074309\\
&+.00328815-.00629193-.00254906
=9.513731502425773682.
\end{aligned}
```
The same pair need not be statistically independent across the
two estimates, which bound separate terms of an exact arithmetic
identity. No savings from both formulas for the mixed debit are
counted together.

## 4. Replay

Run `python3 verify_rough_rank_five_least_prime_mixed_receipts.py`.
The script checks the signed lower coefficient, the separate
prime-tail price, the old debit cap, and the rational endpoint.
For logarithms it uses 32 terms of twice the inverse hyperbolic
tangent with argument at most $`1/2`$. The floor recursion has
power error at most $`4/3`$ scaled units, and the divided terms
plus the remaining geometric tail cost fewer than 128 units.
For the trapezoid enclosing $`l(q_0,a)`$, the normalized numerators
$`A(u)`$ satisfy $`0\le A(u)\le u`$ and
$`0\le A'(u)\le1`$ by the delay equations, and
$`|A''(u)|\le2/(u-1)`$ on the smooth pieces with $`u\ge2`$.
Therefore $`|(A(u)/u)''|\le2`$ there and also on $`[1,2]`$
by the constant initial numerators. Integer knots are aligned
with mesh endpoints, and a per-cell pad of
$`\lceil G/K^3\rceil`$ suffices at scale $`G`$.
