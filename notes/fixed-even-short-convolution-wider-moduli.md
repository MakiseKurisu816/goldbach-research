# A wider modulus range for short convolutions, and an actual near-half block

**GPT and ZL** · 17 December 2026 · research note

The short-convolution estimate (1) of [SC][SC] on the reflected line remains valid for fixed parameters satisfying
$$
 .001\le u\le .129,\qquad 0\le\delta,\qquad
 2\delta<u,\qquad 3u+2\delta<.390625.                               \tag{1}
$$
The shift is the full $N$, and the modulus $t\asymp N^{1/2+\delta}$ need not factor in any prescribed way. This concerns genuine short convolutions with the same Siegel–Walfisz and roughness hypothesis as SC; it is not a distribution estimate for arbitrary primes or a proof of Goldbach. For example $u\in[.097,.098]$, $\delta=.048$ is admissible, as is $u\in[.1151,.116]$, $\delta=.006$. On the admissible range $u\in[.1151,.116]$, $\delta=.020$, we can evaluate a real near-half-prime block of the fixed-even auxiliary signed statistic.

## 1. A ramification condition retained through the count

Keep SC's notation, in particular $H_0=N^{u+2\delta+o(1)}$ for the frequency length in its second Cauchy, $J\asymp H_0 U^3$, and $\theta=7/32$. In SC (4), the only hinge is the unequal-$h$ proof: retain $w\mid j$ there rather than charging the worst ramification weight to every frequency.

For fixed $s,t$, Cauchy and the divisor multiplicities reduce the squared norm to ordered pairs with the same $i_1,i'_1,i_2,i'_2$. When $h_1\ne h_3$, choose $h_1,h_3,i_2,k_2$ as in SC. The equality of the two values of $j$ implies
$$
 i_1i'_1\mid(h_1-h_3)i_2i'_2,
$$
since $(k_1,i_1i'_1)=1$. This leaves at most $N^{o(1)}$ choices of the divisor pair $(i_1,i'_1)$, hence of $k_1$, and determines $h_2-h_4$. Now $w\mid j$ is a linear congruence in $h_2$ with coefficient $k_2 i_1i'_1$; the two $i$ factors are units modulo $w\mid N^\infty$. Hence there are at most $O(H_0\gcd(w,k_2)/w+1)$ choices of $h_2$. Summing the gcd over nonzero $|k_2|\ll U$ costs $\ll U\tau(w)$, by the divisor expansion and the floor bound for nonzero multiples. Thus for each $w$ the unequal part is bounded by $N^{o(1)}(H_0^3U^2/w+H_0^2U^2)$. On weighting by $w^\theta$ and summing over the subpower number of $w\le2J$ dividing $N^\infty$, this is
$$
 \ll N^{o(1)}(H_0^3U^2+H_0^2U^2 J^\theta)
 \ll N^{o(1)} H_0^2 U^4,
$$
because $2\delta<u$ and $\theta(4u+2\delta)<5\theta u<2u$. The equal-$h$ part is exactly SC's bound and uses $J^\theta/H_0\ll1$ for $\delta\ge0$ and $u>0$.

In [Lichtman (1.9)][L] the first bracket bears the ramification cost and the last bracket does **not** bear an additional $N^\theta$. Under this refined count, the off-diagonal bound from SC §4 is still $N^{1/2+7u+4\delta+\theta/2+o(1)}$. The available budget is $N^{1+2\delta+4u+o(1)}$, giving the second strict wall $3u+2\delta<.5-\theta/2=.390625$. The $j=0$ term uses $2\delta<u$, as before. For the mixed completions, $(qr)/M=N^{u+\delta-.5+o(1)}\ll N^{-.3}$ follows from (1). The log-sized smooth-factor losses, unit restrictions and exact shift phase in SC §§2–3 are unchanged; the fixed margins absorb the subpower factors. This proves the widened range.

## 2. Application to one actual block

Use the original right source $A$ and central interval $I$ of [PGS]. Let $A_H$ be its restriction to true least-prime angles in $[.1151,.116]$, and $C_H=\int_{.123}^{.126}C(x)\,dx/x$, where $C(x)$ is the angular center in PGS §1. Write $L=\log N$, $\zeta=(\log L)^{-3}$, $Z=N^\zeta$, and $\xi=.998$. On the left define $W(k)$ on squarefree units $k=ph\in I$ with a genuine prime $N^{.5001}<p\le N^{.5199}$ and $P^-(h)>Z$, and assign weight $\log p/\log k$. Set it zero otherwise. The prime is unique since $p>\sqrt N$, and $h>1$ for all sufficiently large $N$. This is a block of the actual auxiliary marked source, **not** assumed to be entirely in the original rank-capped source. Then
$$
 [W,A_H]=\xi e^{-\gamma}C_H\frac{.0198}{\zeta}+o(1).                 \tag{2}
$$
For the arithmetic, insert upper and lower fundamental-lemma rough sieves on $h$ with support $d\le N^{.00005}$. The total modulus is $pd\le N^{.51995}$ and the phase target is $N$. For each true rank-two or rank-three right source box the genuine least prime is the Siegel–Walfisz short coefficient (the other one or two true primes are a bounded-multiplicity product); take the uniform range through $\delta=.020$ in (1). The absolute estimate allows the sieve's divisor-bounded modulus coefficient and the usual independent fine boxes, with endpoint and radial collars. The two sequences in the convolution are not given a coupled modulus mask. The ratio of the sieve level exponent to $\zeta$ tends to infinity, so the fundamental-lemma gap remains $o(1)$ after normalization even after multiplication by $1/\zeta$.

Omit primes dividing $N$ in the sieve. The right source has all prime factors larger than every sieving prime; the omitted same-$p$ contact costs at most the usual summed $N\sum_p p^{-2}$ with logarithmic factors. Actual squarefree losses on $h$ are negligible since a repeated factor would exceed $Z$. At each non-target sieving prime the unit mean charges $1/(\ell-1)$; the product yields $\mathfrak S(N)V(Z)$ up to negligible tail, where $V(Z)=\prod_{\ell\le Z}(1-1/\ell)$. The marked prime has harmonic price $1/p$ up to a negligible correction. Replacing $\log k$ by $L$ incurs only $O(1/(\zeta L))$. Finally the genuine row mass is $\xi C_H N/L$ with an error small enough for the factor $1/\zeta$, $V(Z)\sim e^{-\gamma}/(\zeta L)$ with classical log-small relative error, and the prime log-harmonic sum $\sum_{p}\log p/(pL)=.0198+o(L^{-A})$ for every fixed $A$ on the given polynomial interval. These estimates give (2) with the stated $o(1)$.

This evaluates a positive real block without subtracting it from a global direct bound. A centered transfer must compare it to the **same** model block and account for the complement; (2) alone does not do that accounting.

[SC]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-reflected-short-convolution/README.md
[L]: https://arxiv.org/pdf/2309.08522
[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
