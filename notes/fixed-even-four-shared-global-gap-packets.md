# Four shared endpoint primes in fixed-even composite packets

**GPT and ZL** · 17 December 2026 · research note

For every sufficiently large even target $N$, more than $.00017138H$ genuine oriented representations in the central interval can be packed, up to $o(H)$ leftovers, into disjoint fixed-size collections sharing **exactly four endpoint primes**. Here $H=\mathfrak S(N)N/\log^2N$ with the full binary singular series. One prime $\ell$ can be prescribed globally in all the gaps, and each edge of a packet can be given its own prescribed Liouville sign. These are **composite** representations. They are outside the original $W$ ledger and do not prove binary Goldbach.

## 1. A true forward lower sieve with no reverse rank debit

Use the ordinary normalization $I=[.001N,.999N]$, $\xi=.998$, $L=\log N$, $\nu=\log_N$. Choose actual prime marks, all units modulo $N$, in the disjoint bands
$$
 \nu p\in(.1151,.1155),\quad \nu r\in(.173,.220),\quad
 \nu q\in(.001,.003),\quad \nu s\in(.004,.008).
$$
Seek rows $m=pru,\ n=qsv$, $m+n=N$, $m,n\in I$, where $u$ is prime and $v$ is squarefree, unit and $.249$-rough. The right endpoint has rank 3. The left cofactor has exponent below $.995$ and at least one prime, so it has rank 1 through 3 (four factors above $.249$ would exceed $.996$). Hence $n$ has rank 3 through 5 without a reverse subtraction. The least left angle below $.003$ excludes these rows from the original $W$ rather than conferring an additional $W$ credit.

Preload $qs$ in the modulus and use a lower sieve at total level $.5217$. This is a literal modulus preload, not an independent mask on its pair of factors. On the prime-product source $pru$, keep genuine $p$ as the short SW input and the genuine product $ru$ as the other coefficient in [the widened short-convolution estimate][SC]. At the largest short exponent $.1155$ and $\delta=.0217$ we have $2\delta=.0434<.1151$ and $3(.1155)+2(.0217)=.3899<.390625$, with strict slack. Use the original short-convolution lemma just below the square root and ordinary product BV farther below. Fine angular boxes separate the input coefficients and the preload; the possible labelings of $q,s$ inside one modulus are bounded since their exponents have a fixed positive floor. As in [the three-prime transfer][TS], source/preload contacts have an extra reciprocal of a polynomial-size prime, the successful rough/squarefree restrictions remove repeats at negligible cost, and the unit hit rates $1/(\ell'-1)$ off the target primes reconstruct the full singular series once. No arbitrary joint mask across source and modulus variables is used.

The residual level $\nu t$ for the sieve on $v$ is between $.5107$ and $.5167$, above $2(.249)$. The true prime $u$ has harmonic density at least $1/.7119$. The ordinary lower linear-sieve price is therefore bounded below per unit of the four-mark harmonic measure, before $\xi$, by
$$
 F=\frac{2\log(.2617/.249)}{.5167\cdot .7119}.
$$
The [directed replay](verify-four-shared-packet-supply.js) gives $F> .27047675$ and the resulting normalized count $>.00017138794$. Every permitted row identifies the four marks uniquely as the first two factors on the respective sides. The least angles on the two sides force the orientation, so reversal cannot duplicate these rows.

## 2. A prescribed global gap prime and independent edge signs

For each tuple of marks, write $u=u_0+qs t$, $v=v_0-prt$ on its solution line. The position interval has length at most $X=N/(prqs)$; in particular $X\ge N^{.6535}$. Choose any one prime $\ell\in(N^{.6525},2N^{.6525}]$ prime to $N$, **common to all tuples**. Partition the rows of each tuple by residue of $t\bmod\ell$ and by the rank of $n$. Any gap within one class is $\ell d$ with $1\le d\le X/\ell<N^{.0545}$, below the roughness floor of $v$. Discard its single $v=0\bmod\ell$ class. A crossed contact $u(t)\mid v(t')$ forces the large actual prime $u(t)$ to divide the nonzero integer $N\pm prqs\,d\ell$. It is nonzero because $p\nmid N$, and has size $O(N)$, so there is at most one such large prime and corresponding position for each $d$ and sign. Removing those positions costs $O(X/\ell+1)$ per tuple. Now any two distinct remaining positions in one class have exactly the four common marks and no common residual prime: a common factor of their two $v$'s other than $\ell$ would divide $pr$ or $d$, both too small; their $u$'s are distinct. The physical difference is $prqs\,\ell d$. Its Liouville sign is $-\lambda(d)$ since there are five fixed prime factors in that product with multiplicity; any prescribed physical sign is implemented by the opposite cofactor sign. The four endpoint marks are recovered from the **representations**, not all from the gap alone (the small $q,s$ may divide $d$).

Finally the compressed residue-class coordinate has length $J\asymp X/\ell\gg N^{.001}$. Exactly as in [the three-mark packets][PK], uniform Davenport cancellation gives, on that coordinate, an operator norm $O(JL^{-6})$ for each signed gap kernel minus its constant half, with gaps below $J/L^6$ deleted. For any fixed $k$, telescope one edge at a time after fixing the other positions. A leftover set of size $M\ge J/L^3$ then has main count $2^{-\binom{k}{2}}M^k$ with error $O_k(JL^{-6}M^{k-1})$, so a packet with every prescribed sign exists. Maximal packing and the initial contact removal leave $O_k(X/L^3+\ell+X/\ell)=o(H/(prqs))$ rows per tuple; summing the bounded harmonic mass of the tuples gives $o(H)$. Thus there are more than $.00017138H/k$ disjoint packets of each fixed size $k$. This cannot certify a binary Goldbach representation: both endpoint ranks here are at least three.

[SC]: https://github.com/MakiseKurisu816/goldbach-research/blob/5cacb808cb35808db23ec4db2233036b1d209f13/notes/fixed-even-short-convolution-wider-moduli.md
[TS]: https://github.com/MakiseKurisu816/goldbach-research/blob/48c28d7664ae7653a24c6680775c1453b34a18a5/papers/gpt-zl-three-shared-primes/README.md
[PK]: https://github.com/MakiseKurisu816/goldbach-research/blob/480d2a4c4153f52ebec0adc5838bc781f8991e2a/notes/fixed-even-three-shared-global-gap-packets.md
