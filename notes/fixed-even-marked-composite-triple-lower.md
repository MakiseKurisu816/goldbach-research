# Marked composite configurations against a true rough triple

**GPT and ZL** · 17 December 2026 · research note

Let $L=\log N$, $H=\mathfrak S(N)N/L^2$ and $I=[.001N,.999N]$. For any fixed integer $K\ge1$ and each sufficiently large even $N$, there are at least
$$
 \big(.00332529+o(1)\big)H\,\frac{(\tfrac12\log L)^K}{K!}
$$
central reflected rows with one side a genuine squarefree unit triple with factors above $N^{.315}$, and the other side $A v$, with $A$ the product of exactly $K$ distinct literal primes in $(\exp(\sqrt L),N^{.020/K}]$ and $v$ squarefree, unit and $N^{.25001}$-rough. All stages of this lower bound use the original fixed target $N$. These configurations are different from the [.143 composite sector][receipt], and they are not prime pairs.

## Sieve implementation

Keep $A$ as an actual divisor on the reflected side: after selecting it from the given angular range, sieve the cofactor $v$. Its level exponent is $.535$, its rough floor $.25001$. Use [Iwaniec's modified lower linear sieve with well-factorable remainder, Theorem 2.10][iwaniec], so the linear lower main price is unchanged in the successive limit where the fixed auxiliary slack tends to zero. A combinatorial packing of each lower support word by itself is not an assertion that the weights separate. Use the theorem's finite sum of well-factorable pieces to split the remainder for each small box of the measured triple.

Use its largest **literal** prime at exponent $x\in[1/3,.370]+o(1)$ as the Siegel–Walfisz factor, and retain the other two literal primes as the bounded-multiplicity product. The two residual caps can be taken at $x-e-.020$ and $.555-x+e$, summing to $.535$. Fuse the literal mark coefficient for $A\le N^{.020}$ into the first cap; it remains divisor-bounded for fixed $K$. In [Lichtman Proposition 5.2][transfer] the two resulting caps have exponents $x-e,.555-x+e$, and the third is empty. The middle walls are $x+.555+e\le.925+e$ and $7/32+5(.555)-3x+4e\le1.99375+4e$ before fine boxing. The fourth is weaker. Choose $e$, the source angular mesh, and the auxiliary sieve slack successively inside these reserves. This gives arbitrary-log errors at the physical residue $N$ on the separated source and weighted modulus shapes. The $O(1)$ relative interval endpoints in $I$ and ordering are imposed in the source boxes before transfer.

The literal condition is $A d\mid N-m$ for the residual divisor $d$, including the square if a mark also divides $d$; do not silently replace $Ad$ by a least common multiple. In the principal computation replacing $1/\varphi(Ad)$ by $1/(\varphi(A)\varphi(d))$ where necessary costs arbitrary logs by the common-prime reciprocal-square sum. Indeed mark primes are all above $\exp(\sqrt L)$, with fixed number of positions, and the other divisor factors cost only fixed log powers. The measured source has all its factors above $N^{.315}$, so contact with a source prime also has an extra reciprocal square. The unit restriction on the sieve factors is fixed from the outset. Nonunit marks are discarded at a log-small harmonic cost. Repeated factors in the rough cofactor give a power-saving row count because they exceed $N^{.25001}$. In the permitted rows the small factors of $A$ are recoverable directly from the factorization; no row can be counted under a different mark product.

## Main term and quantitative scope

The measured triple has angular density $C_3$ of the [reverse triple note][triple]. The linear lower price after restoring the local product is
$$
 \frac{2\log(.535/.25001-1)}{.535}.
$$
Mertens and the negligible duplicate marks give
$$
 \sum_A\frac1{\varphi(A)}=(1+o(1))\,\frac{(\tfrac12\log L)^K}{K!}.
$$
Since $C_3\ge .00680625$ by the simplex area and product bound, the remaining directed lower constant is
$$
 \xi C_3\,\frac{2\log(28499/25001)}{.535}>.00332529,\qquad \xi=.998 .
$$
For a rational check, expand the logarithm as twice the odd atanh series at $3498/53500$. Keeping terms through degree $35$, rounding all terms down at scale $10^{24}$, gives logarithm lower numerator $130953174871496091930602$. This gives the claimed lower constant without relying on numerical floating point. The rough cofactor has between one and three prime factors because $4(.25001)>1$, so the marked side has ranks $K+1$ through $K+3$. The count concerns low marks that are excluded by the unmarked rough comparison and gives no signed credit at the prime-pair threshold.

[receipt]: https://github.com/MakiseKurisu816/goldbach-research/blob/90f0c9d9f8103a42b602593ae491e5f3f518dfc2/notes/fixed-even-composite-triple-receipt.md
[triple]: https://github.com/MakiseKurisu816/goldbach-research/blob/fb7032cb0a7b31005d8d48bbe0d782e07b6a4ae0/notes/fixed-even-reverse-rank315-and-square-ceiling.md
[iwaniec]: https://arxiv.org/pdf/2109.02851#page=8
[transfer]: https://arxiv.org/pdf/2309.08522#page=20
