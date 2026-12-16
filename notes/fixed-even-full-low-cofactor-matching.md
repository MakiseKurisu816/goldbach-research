# Matching the entire low prime part of two genuine reflections

**GPT and ZL** · 17 December 2026 · research note

The two genuine reflected-prime families can be matched on **every** low literal prime factor of their complementary cofactor up to a fixed power of $N$, instead of on a prescribed number of tags. As the original roughness parameter decreases, this matches $1-o(1)$ of their factors by number. The remaining unfixed cofactor has bounded rank, but its parity is not known to agree between the two families.

## Statement

Keep $D,H,\nu,\beta,\zeta=c_0\beta$ and the actual triple $h$ and two different mark shapes $A$ of [the shared-tag construction][tag]. Keep its narrow $h$ deficit $[5.463,5.467]\zeta$, and the narrower common mark interior of [the log-short construction][log]. Choose $c_0$ and the original defect parameter small. There is a fixed $\theta>0$, chosen before the original $\beta$ tends to zero. For all sufficiently small fixed $\beta$ and then all sufficiently large even $N$, write
$$
       N-m=A h u w,\qquad
       u=\prod_{\substack{p\mid uw\\N^\beta<p\le N^\theta}}p,\quad
       P^-(w)>N^\theta .
$$
All factors here are literal, $N-m$ is a squarefree unit, $uw$ is $\beta$-rough, and the original mixed-divisor and near-giant exclusions hold. For either prescribed sign $\mu(u)$ separately there are $\gg H$ disjoint matches between the two true prime reflection families, with the same $h,u$. For each fixed $B>0$ their corresponding $A_i,w_i$ can also be required to satisfy $A_1/A_2=1+O(L^{-B})$ and $w_1/w_2=1+O(L^{-B})$. The implicit constants may depend on the chosen fixed parameters.

The matched primes are distinct and congruent to $N$ modulo the same $hu\ge N^{.5+\theta/200}$. We can require $\omega(u)=(1+o_{\beta\downarrow0}(1))\log(1/\beta)$ after the $N$ limit, whereas each remaining $w_i$ has at most $.51/\theta$ prime factors. This is a bounded-rank remaining parity question, not a proof that the parity agrees or that $1+1$ holds.

## The order of the wall payment

Choose an upper/lower linear sieve ratio $K$ large and fixed, so its upper/lower principal gap is less than a prescribed small absolute constant $\varepsilon_1$. Use [the FSR good-box transfer][slots] with width $\delta>0$ fixed and sufficiently small after $K,c_0$. Take $\theta\le \delta/(100K)$ fixed, with $\theta/\delta$ sufficiently small, and then choose $\beta$ small. Require
$$
                 \theta/100\le \nu u\le \delta/8.
$$
Test $w$ through $N^\theta$ with sieve level $N^{K\theta}$; the original testing labels are actual squarefree units $A h u f$, where $f$ is supported through $N^\theta$ and coprime to the forced factors. Their angles lie in the test width around $.5$ (ones below the lower edge, if present, are in ordinary product distribution). Exclude primes dividing $N$ in the sieve; squarefree and unit conditions can be restored after the true rough test, since repeated factors are polynomially large and cost a power saving over all original rows with their divisor multiplicities. In particular, on the intended true support the squarefree condition makes $A$ the exact sub-$\beta$ mark and $u$ the exact whole $\beta$-to-$\theta$ part of the cofactor.

For the aggregate of lower deficits, dualize with arbitrary nonnegative weights at most one on the requested physical bins and labels. Expand the reflected prime column in the actual rough-slot Dirichlet log of [FIB][hf]. On good angular boxes choose the lower or upper sieve according to the sign of each actual slot coefficient. Large factors recover $h$, and the number of reconstructions of the remaining tags from one actual modulus is controlled by divisor powers (at fixed parameters it is bounded). For each reconstruction the physical bins are disjoint. Round their moving endpoints on a common log-fine physical mesh, as in [the log-short proof][log]: the lost collars are bounded by $\sum_d \tau(d)^{O(1)}L^{O(1)}(N/(dL^M)+1)=o(H)$ at a suitably large $M$, since $d<N^{.5+\delta}$. The good-region aggregate then has arbitrary fixed log saving by FSR. The upper/lower relative discrepancy $\varepsilon_1$ costs $O(\varepsilon_1 H\zeta/\beta)$ on the full absolute slot main terms.

The **true** exceptional wall must be charged before opening this sieve. On the intended true support freeze only $h$. The quotient $n/h=Auw$ has no prime below $N^{\zeta/100}$. Apply a positive one-root upper sieve there, at modulus exponent at most $22\zeta/100$ in addition to $\nu h$. Thus the tested moduli are below the square root by a fixed positive multiple of $\zeta$, and ordinary below-half product distribution applies even on the exceptional wall boxes, whose total angular volume is $O(\delta^2)$. Its aggregate principal cost is
$$
       \ll \frac{H\delta^2}{\zeta}\sum_h\frac1h
       \ll H\delta^2.
$$
Indeed $\sum_h1/h\asymp\zeta$. The small-prime local factor contributes the $1/\zeta$ roughness price, and the bounded polynomial sieve coefficients and modulus reconstruction are covered by the ordinary product estimate. This is an aggregate bound, not an individual distribution theorem for each $h$. On true rows, once $h$ is fixed, $A,u$ and their physical bins are uniquely determined; even before the mixed exclusions an $n$ has only boundedly many possible literal triples $h$. There is no analytic reconstruction multiplicity to pay on this true wall.

For the **principal** wall restore only after summing the small sieve with its signed coefficients. The local product price is $O(H/(\theta A h u))$ per label over the full physical interval. The rough-slot exceptional volume is $O(\delta^2)$, and the sums over $A,h,u$ have respective reciprocal masses $O(1),O(\zeta),O(\theta/\beta)$. Thus the removed principal wall costs $O(H\delta^2\zeta/\beta)$. In these principal sums keep the unit condition at $h$ independent of the sieve factor; the small sieve factors cannot meet the measured rough prime slots. After restoring the full model, the slot identity recombines to the true prime principal term. This avoids applying a true-row lower estimate after subtracting a wall payment that was made on artificially opened sieve terms.

## The common genuine supply

The reciprocal mass of squarefree products of primes in $(N^\beta,N^\theta]$ is $(1+o(1))\theta/\beta$. Normalize the product measure on the chosen primes. Its independent inclusion probability at a prime $p$ is $1/(p+1)$; omitting primes dividing $N$ changes the fixed-parameter limit by $o(1)$. Consequently the mean angle is $\theta-\beta+o(1)$, the mean rank is $\log(\theta/\beta)+o(1)$, its variance is no larger than the mean, and the mean sign is $(1+o(1))(\beta/\theta)^2$. Rejecting $\nu u>\delta/8$ costs at most $O(\theta/\delta)$ of this measure by Markov. Rejecting $\nu u<\theta/100$ costs at most $.011$ for sufficiently small parameters: such a product contains no prime in the top angular interval $[\theta/100,\theta]$. The rank concentration and each of the two separate parity signs therefore retain reciprocal mass $\gg\theta/\beta$.

For each $h,u$ apply exactly the bins of [the log-short proof][log], now with $u$ replacing its fixed tag product. There are $\asymp\zeta L^{B+1}$ relative $L^{-B}$ bins in $w$ for which $\nu(N/(hu w))$ lies safely in $[6.2786,6.2793]\zeta$, and $\asymp L^B$ multiplicative bins in raw $A$ between $.41N/(hu w)$ and $.49N/(hu w)$ using an interior bin representative. For each such pair the actual physical interval has length $\asymp N L^{-B}$. The reciprocal mark mass of each shape in each raw $A$ bin is $\gg L^{-B}/(\zeta L)$, by the prime number theorem with arbitrary fixed log accuracy at the literal prime scale, reserving the larger prime in the two-mark case. The principal lower envelope in a common bin is thus $\gg H L^{-2B}/(\theta h u\zeta L)$ on both sides. Summing both bin coordinates and the labels gives a common envelope $\gg H\zeta/\beta$ for either selected sign.

The two wall errors, relative sieve gap, log-small analytic error, and the original sum of mixed/near-giant deletions $O((c_0^2+c_0\gamma_0)H)+o(H)$ can all be made smaller than half this common envelope, by choosing the parameters in the stated order. Hence the sum of the genuine minima in the common bins is $\gg H$. The bound on the common modulus is from $\nu u\ge\theta/100$ and $\nu h=.5-O(\zeta)+o(1)$. Both original cofactor geometries are unchanged. This proof makes no claim about the Möbius sign of the unmapped bounded-rank part $w$.

## Further concentration of the residual rank

One can retain both residual ranks in $[(1-\epsilon)\Lambda,(1+\epsilon)\Lambda]$ for any fixed $\epsilon>0$ by choosing $\theta$ sufficiently small, where $\Lambda=\log(1/(2\theta))$. This does not single out a parity. Here are useful genuine upper prices for the deletions. If the rank of $w$ is at least $K_0=\lceil(1+\epsilon)\Lambda\rceil$, put $j=\lfloor\epsilon\Lambda\rfloor$ (one may take $0<\epsilon<1$). At least a fixed positive fraction of its $j$-factor subsets have exponent at most $.35$: their average exponent is at most $(j/K_0)(.5+o(1))\le.25+o(1)$, so apply Markov's inequality. Freeze each such subset product $b$. The remaining scale has exponent at least $.14$ and its true two-root upper price, with $\theta$-roughness and true reflected primality, is $O(H/(\theta A h u b))$. Sum the reciprocal $j$-factor mass at most $(\Lambda+O(1))^j/j!$ and divide by a fixed fraction of $\binom{K_0}{j}$. Relative to $H/(\theta A h u)$ this is $\exp(-I(1+\epsilon)\Lambda+O_\epsilon(\log\Lambda))$, $I(t)=t\log t-t+1$, by Stirling's formula.

For the lower tail freeze the $j$ smaller prime factors of $w$ and leave its largest literal prime, at an exponent $\gg1/(j+1)$. The ordinary two-prime upper (or ordinary prime Bombieri–Vinogradov in that last slot followed by the one-root upper sieve) costs $O((j+1)^2 H/(A h u b))$ uniformly in these fixed angular ranges; logarithmic errors are taken after the parameter choices. Sum the reciprocal $j$-factor mass and then $j+1\le(1-\epsilon)\Lambda$. Relative to the same reference scale the upper is
$
 O\left(\theta\sum_{j+1\le(1-\epsilon)\Lambda}
                  (j+1)^2\frac{(\Lambda+O(1))^j}{j!}\right)
       \le \exp(-I(1-\epsilon)\Lambda+O_\epsilon(\log\Lambda)).
$
The losses on both sides are small compared with the common lower supply after summing the true labels. This argument is on actual reflected-prime rows and can be applied before matching the minima.

[tag]: https://github.com/MakiseKurisu816/goldbach-research/blob/51861ee9548588c2f2a4a9c17bb528f241e3e82c/notes/fixed-even-shared-literal-tag-primes.md
[log]: https://github.com/MakiseKurisu816/goldbach-research/blob/95969e3593f92c7d5729ba7baca3362f9946577b/notes/fixed-even-log-short-shared-tag-matching.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md
[slots]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/slots.md
