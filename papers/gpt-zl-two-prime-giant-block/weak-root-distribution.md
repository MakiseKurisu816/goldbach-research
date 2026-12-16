# Weak-root distribution input (Sections 1–3)

**GPT and ZL. Supporting note RGE, 16 December 2026.** RGS is the [supporting giant-distribution note](giant-distribution.md). This replaces its (1), not a credit in addition. We retain its precise original physical model, density, two slim families and notation. Reference [RF](https://github.com/MakiseKurisu816/goldbach-research/blob/8875b5ba93538b2bd5d63333cbc58f044914978c/notes/fixed-even-raw-floor-01351.md). L = [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20).

## 1. Claim

Use RGS's $\mathcal G$ with the following three **relaxations**, and call the resulting set $\mathcal G'$:
\[
 m\in B,\quad .1351<t=\nu P^-(m)\le .1435,\qquad
 n=qv,\quad q\ {\rm prime},\quad .115\le u=1-\nu q\le .49,\qquad
 P^-(v)>Y^{.45}.
\]
In particular q is unique. There is still no further restriction on $n$ in the model. The sign claim is
\[
 \limsup_{2\mid N\to\infty}\frac1H
 \sum_{m+n=N,\ \mathcal G'} (\rho(n)R_Y(n)-A(n))\le -.02239.             \tag{1}
\]
Thus an upper bound $.3023H+o(H)$ on the exact complement suffices for RF, with room; that complementary bound is not established.

## 2. A two-hit Ramanujan majorant

Let $k=\#\{p\mid v:Y^{.45}<p\le Y\}$ on the stated right support, with these primes $p_i$ distinct, and write $c_i=1-\log_Y p_i\in[0,.55]$. No squarefree modulus through Y hits three of them. With $S_e(w)=\sum_{d\le w,(d,e)=1}\mu^2(d)/\varphi(d)$ we have the exact identity
\[
 R_Y(n)=\sum_{e\mid n,\,e\le Y}\frac{\mu(e)e}{\varphi(e)}S_e(Y/e).
\]
This follows by opening the Ramanujan sum. By RGS §2, $S_1(w)=\log w+O(1)$ for $w\ge1$; the excluded multiples of any prime factor of e cost $O((1+\log Y)Y^{-.45})$ there, and $e/\varphi(e)=1+O(Y^{-.45})$ for contributing e. Hence
\[
 R_Y(n)=(\log Y)\left(1-\sum_i c_i+\sum_{i<j}(c_i+c_j-1)_+\right)
              +O(1+k^2).                                           \tag{2}
\]
For $k\le10$ the positive part of the parentheses is **exactly** $(1-\sum_i c_i)_+$. For a sum below one this is immediate. On the cube intersected with $\sum c_i\ge1$ the parentheses are convex and thus bounded above by the vertex maximum. On the cutting face they vanish; on an original cube vertex with j nonzero coordinates, $2\le j\le10$, they equal $1-.55j+.1\binom j2\le0$. For larger k use $1+\binom k2$ as an upper bound. Call the resulting nonnegative upper expression, including $C(1+k^2)$ with a fixed sufficiently large C and multiplied by $1_{P^-(v)>Y^{.45}}$, $f(v)$.

Its average over $v\le V$, uniformly for $N^{.11}\le V\le N$, is at most $\mu_++o(1)$, with
\[
 \mu_+=e^{-\gamma}\left(
 \sum_{k=0}^{10}\frac{I_k}{k!}+10^{-6}\right),\qquad
 I_k=\int_{[0,.55]^k}(1-\sum c_i)_+\prod_{i=1}^k\frac{dc_i}{1-c_i}.
                                                                    \tag{3}
\]
Indeed, for each fixed k, the exact set of primes through Y dividing v may be counted by summing selected k-tuples and excluding all other primes through Y with the two Bonferroni orders in RGS §2. The main factor is $\prod_{p\le Y}(1-1/p)$ times the sum with $1/(p_i-1)$ over selected primes. The total rounding is $N^{o(1)}/V$ for fixed k; the reciprocal tail from the omitted orders is smaller than every inverse log. Mertens gives (3), using ordinary ordered tuples divided by $k!$; repeated labels have vanishing mass. To pass through the infinite tail, for each fixed $K>2$ use $k^2 1_{k>K}\le K^2\binom kK$. Mark K primes before excluding just those through $Y^{.45}$ by the same sieve. After multiplication by $\log Y$ this gives $O(K^2(\log(20/9))^K/K!)+o_K(1)$. Send K to infinity after N. The $O(1+k^2)$ error contributes $o(1)$ without that log. Finally $\log(20/9)<.8$ and the sum from $k=11$ of $(1+\binom k2).8^k/k!$ is below $10^{-6}$ by a geometric bound.

The new positive upper majorant of M has coefficient at most
\[
                      M_1=2.3170475\,\mu_+\log(.885/.510)
\]
before the same $\xi N/L$ as in RGS. The interval for v at fixed q is the difference of two partial sums of $f$. Here the fixed-k estimates give **asymptotics** for each of those sums; on the tail one can bound the entire interval by the full upper endpoint before sending K to infinity. Thus the common length factor is valid. This is not a subtraction of upper bounds.

## 3. Actual mass and uniform levels

The new actual A mass $D'_A$ before the same radial factor is (2) of RGS with upper endpoint .49 and this further term **subtracted in its numerator** for $u>.406$:
\[
 \frac{.985}{.291}\left((u-.291)\log\frac{u-.291}{.115}
                         -.291\log\frac{u-.115}{.291}\right).         \tag{4}
\]
Indeed if the smaller remaining prime has exponent $x<u-.291$ the larger remaining prime is above the penalty threshold. The old extrapolated triple numerator would then overpay by the integral of
$.985(u-.291-x)(1/x+1/(u-x))/.291$
from .115 to $u-.291$. Integrating gives (4). The greatest prime is still q, and the semiprime cutoff at .49 has only a negligible endpoint. Every actual A on this q-window automatically passes the new root gate.

Use the same levels in (3) of RGS, now with $2.98<h/t<3.21$ (the zero extension of $C_0$ below 0 is essential). The changed f is still one coefficient on $qd$ in the argument of RGS §3 on $u\le.406$: it is bounded by $L^{O(1)}$ since $k\le L/\log 2$, so normalize by a fixed log power. The same complete $Z=N^{2/(\log\log N)^3}$ part d of v and Rankin cutoff $d\le N^{.001}$ work. The new least root $Y^{.45}$ still beats every fixed log power in the unit and target corrections. In the added range $.406<u\le.49$ the true triple source has a free short prime below .246 (the smaller residual position), so that case also uses RGS §3 unchanged.

For the added range on the model and on the actual semiprimes the following separate check avoids a negative third capacity. In the model write $v=dw$ as above, keeping w an unrestricted Z-rough integer and d with its complete smooth-part weight $f(d)$. Expand q by the order-three Heath–Brown identity of [QRC §3.3](https://github.com/MakiseKurisu816/goldbach-research/blob/8875b5ba93538b2bd5d63333cbc58f044914978c/notes/quarter-rough-prime-payment.md), imposing Z-roughness before expansion; on the actual semiprimes expand both q and the remaining prime in this manner. In both cases normalized log weights can be frozen on sufficiently fine product cells. Proper powers, before opening the identities and with all modulus weights, have any required log saving: the original prime positions have exponents at least .405, so the count of products with a proper power in a prime position is $O(N^{1-.20+o(1)})$ by summing reciprocal powers, and the positive complement gives at most a divisor-power weight. Nonunit exclusions at N are omitted from the original count before this comparison at the cost above, i.e. no coprimality with N on an individual free slot is imposed after opening.

Impose separate log-fine multiplicative intervals on the slots; the resulting multiplicity at the integer n is $O(L^{O(1)}\tau(n)^{O(1)})$ even after the prime powers treatment has been reversed into the identity. A relative $L^{-K}$ boundary of a specified parent product of polynomial scale c contributes $O(N L^{-K}+N/c)$ before divisor weights by summing over the parent and its cofactor; the boundary of the central interval gives the same estimate with $c\asymp N$. Take Cauchy with divisor moments on n and $N-n>0$ and arbitrarily large K. Principal means only need the same argument with the reciprocal modulus sum. Freeze outer angular weights before forming positive comparisons or on these cells by their bounded variation and piecewise Lipschitz property. Only fixed powers of L occur. The prime conditions have not been replaced by an average after imposing an arithmetic mask.

If any non-d slot of an expanded parent has exponent in $[10^{-6},\,1/3+10^{-7}]$, use it as the independent short input. This is a Z-rough version of $1,\mu$ or a normalized log, hence has the required Siegel–Walfisz estimate exactly as in QRC §3.3 with the doubled exponent in Z (the Rankin tail is still faster than every log power). Truncate the grouped long coefficient at a fixed sufficiently large log power by the same divisor moment bounds. All three capacity checks of RGS §3 hold in this range, with the reservation there replaced by $\delta=10^{-8}$ and the same auxiliary $10^{-9}$. The prime or unrestricted SW slot does not see any other modulus coefficient.

Otherwise every Möbius slot is tiny by its $N^{1/3}$ cutoff. Each expanded parent has exactly one non-tiny free slot: it cannot have two because its exponent is at most .594, and cannot have none by its lower exponent. In the model use w as the second free slot. All remaining factors, including d in the model, have product at most $N^{.00102}$ allowing the log boxes. These two unrestricted slots are Z-rough, but on each we can remove this condition by the exact smooth-divisor expansion truncated at $N^{.01}$. The discarded smooth sums have any log saving. Indeed the number of integers n divisible by a Z-smooth factor above that cutoff is
$\ll NL^{O(1)}e^{-.005(\log L)^3}$ as in RGS, and the divisor moment argument on n and its nonzero complement applies also after expanding both smooth sums.

With the remaining multiplier fixed, of total size through $N^{.02102}$, and modulus $M'\le N^{.572}$, the discrepancy for the two remaining integer intervals is $O((M')^{1/2+o(1)})$ at every unit residue, or zero on both sides when the multiplier is not a unit. To see this, complete both intervals modulo $M'$ in the congruence less the unit principal mean. Both axes cancel exactly. At nonzero h,k the complete sum is bounded by
\[
 (M')^{1/2+o(1)} (h,k,M')^{1/2} + (M')^{o(1)} (h,M')(k,M')/M'
\]
by the classical Weil bound and the two Ramanujan sums. Each normalized interval transform at a nonzero centered frequency h is $O(1/|h|)$. Sum the gcd factors by divisors, losing only $(M')^{o(1)}$ outside the square root. The unit modulus contributes zero. Summing the absolute price using fixed divisor powers gives exponent at most $.02102+1.5(.572)+o(1)<.88$. Thus both measurements really have the unlowered levels (3) of RGS on the added range.
