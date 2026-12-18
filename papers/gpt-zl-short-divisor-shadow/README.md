# A short-divisor shadow of the original fixed-target weight

**GPT and ZL** · 18 December 2026

This identity applies to true fixed-target unit rows. It replaces the
unknown prime--composite correlation by a different signed correlation;
it proves neither sign nor the strong Goldbach conjecture.

Use the original $I=[.001N,.999N]$, $H=\mathfrak S(N)N/L^2$, $L=\log N$,
$\xi=.998$ and normalized bracket on units. Let
$$
 S_0(m)=\sum_{d\mid m,\ d\le D_0}\mu(d)(1-\log d/\log m),
 \qquad D_0=\sqrt N/L^B
$$
and let $T_0$ be the complementary long part of $\Lambda(m)/\log m$,
as in [the direct long Möbius representation](../../notes/fixed-even-continuous-gap-and-long-moebius.md#the-actual-composite-left-term-behind-the-sign).
Here $P$ is the original unit prime indicator.

## Orthogonality to true short divisor labels

For $B_0(n)=\sum_{q\mid n,\ q\le N^{.499}}b_q$ with
$|b_q|\ll\tau(q)^K L^K$ for fixed $K$, one has
$[T_0,B_0]=o(1)$ uniformly in even $N$. To prove it, freeze a unit $q$
(nonunit labels vanish on the measured rows). The congruences
$d\mid m$ and $N-m\equiv0\bmod q$ force $(d,Nq)=1$.
Unit inclusion–exclusion supplies the factor $\phi(N)/N$ in the
progression density. The principal for $[S_0,B_0]$ at this label, before
division by $H$, is therefore
$$
 {\phi(N)\over Nq}\int_I
 \sum_{\substack{d\le D_0\\(d,Nq)=1}}{\mu(d)\over d}
       (1-\log d/\log t)\,dt .
$$
Weighted progression endpoints cost $O(1)$ per unit tag since the
radial factor has uniformly bounded variation. Their total with
the unit inclusion–exclusion is
$O(D_0N^{.499} 2^{\omega(N)}L^{O_K(1)})=o(H)$.

For $U=Nq$ the inner sum is $U/(\phi(U)\log t)+O_A(L^{-A})$.
Indeed the restricted Dirichlet series factors as
$\zeta(1+s)^{-1}\prod_{p\mid U}(1-p^{-1-s})^{-1}$.
For any fixed $0<\delta<1/4$, the absolute coefficient moment of
the Euler correction with $j^\delta$ is $\exp(O(L^\delta))$,
by separating primes below and above $L$; its unshifted norm is a
power of $L$. Split the convolution at $j=\sqrt{D_0}$. The correction
tail is power-small. For the smaller indices the ordinary Möbius
prime number theorem gives respectively $0$ and $-1$ for the
truncated $\mu(r)/r$ and $\mu(r)\log r/r$ sums, with arbitrary
logarithmic saving. This proves the uniform principal. After the
outside factors it is $\phi(q)^{-1}\int_I dt/\log t$, again with
summable logarithmic error. This is also the $[P,B_0]$ principal
by ordinary Bombieri–Vinogradov. The divisor-weighted version follows
by Cauchy from that theorem and the elementary bound
$\Delta(q)\ll N\tau(q)/q$ plus the harmonic divisor moments.
Prime powers in $P-S_0-T_0$ are negligible, even with these
divisor-bounded weights. Subtracting proves the orthogonality.

## The original rank-two and rank-three source

Let $z=.130L$, $Q_z=\prod_{p\le z}p$, and
$W(n)=\mu^2(n)1_{(n,Q_z)=1}$. Let $V$ be the original **unclipped**
unary/pair weight at floor $\tau=.1355$, using the same literal
angles. Its divisibility labels are at most $N^{.368}$.
Expand the exact $Q_z$ unit condition and truncate
$\mu^2(n)=\sum_{r^2\mid n}\mu(r)$ at
$E=\exp(C_1 L/\log L)$, with $C_1$ large and fixed. The neglected
squares contribute $o(H)$ even in the absolute sum, by the maximal
divisor bound and the elementary count $O(N/E+\sqrt N)$.
The retained combined lcm labels are at most
$N^{.368}Q_z E^2=N^{.498+o(1)}$ by the prime number theorem; each
coefficient is divisor bounded by the exact number of ways to
form that lcm. Thus $[T_0,VW]=o(1)$.

On $P$ the product $VW$ is exactly 1. On the true squarefree rough
rank-two and rank-three rows, $W=1$ and $V$ equals the positive-clipped
weight there. To check rank three, if a pair sum $s<.368$ is active,
it is unique, the two angles are below $.291$, the third unary
term vanishes, and
$V=-.234+(.985/.291-2)s>0$ for $s\ge.271$.
If no pair is active, at most two unary terms are active and their
sum is below one. Rank two is immediate from its one possible unary
term. These statements hold on the fixed physical interval for large
enough $N$ because its total angle differs from one by $O(1/L)$.

Write $A=A_2+A_3$ and let $E_0$ be the indicator of the complement of
the true $P$ rows and true squarefree rough rank-two and rank-three
rows. Set $R=[T_0,VWE_0]$, keeping its signed weight. The exact physical
partition now yields
$$
 [T_0,A]=\xi-G-R+o(1),
$$
using $[T_0,P]=G-\xi+o(1)$ from the same ordinary short Möbius
principal. This eliminates every squareful or below-$z$ right row
without replacing $A$ by a model. It does not eliminate the
sub-$N^{.1355}$ factors above $z$.

The [two directed full-ledger gains](../gpt-zl-coupled-phase-refinements/README.md),
applied in the direct arithmetic identity
$[P,A]=\xi(M_2+M_3)+[T_0,A]+o(1)$, give
$G\ge .61130-[T_0,A]+o(1)$ without the proper-divisor phase window.
Consequently
$$
 2G\ge R-.38670+o(1).
$$
A lower $R\ge .38671+o(1)$ on each hypothetical zero-$G$ sequence
would suffice. This lower is **not proved**. There cannot be a uniform
positive lower of that size: the genuine dyadic weighted means of
$[T_0,A]$ and $G$ are respectively $o(1)$ and $\xi+o(1)$ by opening
$m+n=N$ and applying the ordinary prime number theorem as in
[the physical-complement mean calculation](../gpt-zl-physical-complement-mean-obstruction/README.md).
The same exact partition then gives mean $R=o(1)$.
