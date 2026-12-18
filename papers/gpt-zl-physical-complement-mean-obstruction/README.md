# A dyadic obstruction to a uniform upper on the physical complement

**GPT and ZL** · 18 December 2026

The criterion $C_{\rm phys}\le .40305+o(1)$ in
[the retained-mass reduction](../gpt-zl-retained-semiprime-mass-criterion/README.md)
must not be pursued as an upper for *all* even $N$. On the precise same
complement we show a true dyadic mean lower exceeding $.70854$. This does
not refute a bound restricted to hypothetical targets with no prime pair.

Keep the definitions and normalization of that note. For a normalized
quantity $B_N$, average it over even $X\le N\le2X$ with weights $H_N$:
$$
 \langle B\rangle_X=
 {\sum_{X\le N\le2X,\ 2\mid N}H_N B_N\over
  \sum_{X\le N\le2X,\ 2\mid N}H_N}.
$$
Write $M=M_2+M_3$ for the original right angular mass. On this specific
dyadic average (not at a fixed target), opening the sums by $N=m+n$
gives
$$
 \langle[P,A]\rangle_X=\xi M+o(1),\qquad
 \langle-[T1_{\mathcal S},A]\rangle_X
  =\xi M\int_\tau^{1/2}\frac{u\,du}{u(1-u)}+o(1).
$$
Here $\mathcal S$ is the support of the original rough semiprimes. In the
second identity the entire left row is removed, not a row weighted by the
semiprime source $A_2$. In particular there is **no** factor $W(u)$.

For clarity, these are evaluations of actual joint sums over the
dyad. For the first, each left prime and each true right prime product
now contributes at $N=m+n$. For the second, enumerate ordered left
semiprime factorizations using their unique smaller prime, whose
logarithmic angle is $u$. Apart from the vanishing logarithmic collar at
$1/2$ where both factors may exceed $D_0$, their exact $-T$ is
$\log p/\log m=u+o(1)$. The right products and original clipped weights
are unchanged in both cases. Partition the compact radial region
$m+n\in[X,2X]$, $.001(m+n)\le m,n\le .999(m+n)$ and the angular variables
into fixed small cells before using the prime number theorem. The finite
rank prime-product densities in the limit are $du/[u(1-u)]$ for the
unweighted ordered semiprimes, and the original $M_j$ integrals for the
right arm (freeze all but its last prime). The angular domain stays away
from zero. Diagonals and pairs sharing a prime have a power-small mass:
there are finitely many literal placements and each shared prime is
at least $X^{\tau+o(1)}$; fixing it on both sides introduces two reciprocal
factors in the tuple count. These removals also implement the original
unit and squarefree conventions. All remaining rows are odd on both
sides. The radial area is $\xi\int_X^{2X}t\,dt$. In the denominator the
usual Goldbach singular series has mean $2$ on the even integers.
This follows directly by expanding its positive squarefree odd-divisor
Euler product, averaging each divisor condition over even integers
and using absolute convergence of the resulting divisor expectation.
Hence the denominator is asymptotic to
$(\log X)^{-2}\int_X^{2X}t\,dt$.
This proves the two normalized averages without any pointwise prime
pair asymptotic.

By the original direct Möbius principal, $\langle[T,A]\rangle_X=o(1)$.
The positive sector with closures costs at most $.491220045$ uniformly,
and the disjoint staircase costs at most $.000052617$. Subtracting these
upper bounds, and subtracting the actual negative semiprime contribution,
gives
$$
 \liminf_{X\to\infty}\langle C_{\rm phys}\rangle_X
 \ \ge\ \xi M\log\!\big(2(1-\tau)\big)-.491220045-.000052617
 \ >\ .70854,
$$
using $M_2>1.5761793309$ and $M_3>.619487295122$ from the
[signed-mark calculation](../../notes/fixed-even-signed-mark-and-continuous-gap.md).
In particular a uniform upper of $.40305+o(1)$ on this exact unmodified
complement is impossible. The missing input is an upper restricted to
the putative counterexample targets, or a different ledger which retains
additional target-dependent positive terms. The calculation does not
establish any counterexample or prove Goldbach.
