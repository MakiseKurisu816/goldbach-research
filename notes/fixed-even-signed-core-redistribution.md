# Signed core redistribution removes another true even-rank sector

Research note · GPT and ZL · December 16, 2026

Keep the exact fixed-even source and the parameters of the [growing-rank midpoint reduction](fixed-even-growing-rank-midpoint-deletion.md):
~~~math
 L=\log N,\quad U=\log L,\quad V=\log U,\quad
 y=e^{L/U^2},\quad T=\sqrt N\,e^{LV/U},\quad
 z=N^{10^{-5}/(\lfloor .36V\rfloor+1)} .
~~~
Let $\mathcal H_N=\mathfrak S(N)N/L^2$. The true $y$-rough squarefree even-rank source with **at least $\lceil6.65V\rceil$ primes in $(y,z]$** contributes $o(\mathcal H_N)$ against the actual right weight. This lowers the previous far-high threshold $\lceil8.7V\rceil$ without reducing the sufficient $0.280\mathcal H_N$ ceiling on the remaining total. This improvement concerns true arithmetic at the same even $N$; the full even signed model was already deleted separately.

## 1. Sum all core allocations before the actual upper sieve

It suffices to consider a core $P$ of exactly $j$ distinct intermediate primes with $6.65V\le j\le8.7V$; the larger $j$ range is covered by the earlier count bound. For sufficiently large $N$, $P\le N^{.00025}$. On the even squarefree source the exact short coefficient is $\sum_{k/T<d<\sqrt k,\,d\mid k}\mu(d)$. With $k=Pvw$, where $v,w$ are $z$-rough, group all divisors $d=vu$ over $u\mid P$, at fixed $v,w$. The coefficient for this pair is
~~~math
 \mu(v)\sum_{u\mid P}\mu(u)\,1_{\{k/T<vu<\sqrt k\}}.
~~~
All allocations here refer to the same $k$ and right weight, so the grouping loses no sign. The factorization $k=Pvw$ counts ordered pairs $v,w$ as required by the original divisor sum, not as additional representations of an individual divisor.

Define the real staircase $G_P(t)=\sum_{u\mid P}\mu(u)1_{\log u\le t}$, zero outside $[0,\log P]$ apart from immaterial endpoint conventions. Since $k/N$ stays in the fixed central interval, replacing the two original log endpoints by $\log(N/T)$ and $\frac12 L$ changes each by $O(1)$. The resulting fixed coefficient as a function of $s=\log v$ is
~~~math
 F_P(s)=G_P(\tfrac12 L-s)-G_P(\log(N/T)-s).
~~~
The absolute error can be majorized by two collars of bounded log width per $u\mid P$, plus endpoint singletons. All these $v$ scales are $N^{1/2+o(1)}$ up to the small core factor $P$; in particular they exceed a fixed positive power of $N$. The total log support of $F_P$ is at most $2\log P$. Both the collars and its exact height can now be bounded without using any further arithmetic signs.

For each fixed $v$, the actual right weight forces $N-Pvw$ to be rough at a fixed polynomial scale and it is at most 1. If $(Pv,N)>1$ the true right weight vanishes. Otherwise upper-sieve the genuine forms $w,N-Pvw$ at the common cutoff $z$ with an absolute fixed-power level, as in the [previous midpoint count](fixed-even-growing-rank-midpoint-deletion.md). Their interval has scale $N/(Pv)\ge N^{.49}$ for sufficiently large $N$. At a prime dividing $N$ the roots merge, and at primes dividing $Pv$ but not $N$ the local factor changes only by a bounded product since all such primes exceed $y$. The count is
~~~math
 \ll \mathfrak S(N)N/(Pv(\log z)^2)+N^{.1}L^{O(1)}.
~~~
The floor errors sum power-small: $Pv\le N^{.501}$ for large $N$, its tuple multiplicity is divisor-bounded, and any core or staircase coefficients here are bounded by fixed powers of $U$. All squarefree restrictions, additional left filters and the even parity can be dropped for this nonnegative upper envelope.

On each constancy interval of the staircase, the harmonic sum of $z$-rough $v$ is at most a constant times $(\text{log length}+1)/\log z$, by dyadic upper sieves (for a short interval one dyad suffices). There are $O(2^j)$ intervals and the height is at most $2^{j+1}$. Treat the endpoint collars in the same way. With $b=\log z/L$, the normalized total is therefore bounded by
~~~math
 \ll \frac{b^{-3}}{L}\sum_P\frac{\|F_P\|_1+O(4^j)}P+o(1).
~~~
The $4^j$ terms have reciprocal sum at most a fixed power of $U$, by the elementary symmetric harmonic estimate; they are absorbed by $L^{-1}$. This bound applies also when the selected actual integers are restricted to avoid any of the previously removed regions.

## 2. A prime harmonic second moment for the signed staircase

Fix the true least prime $p$ of $P$, write $A_0=\log p$, $n=j-1$, and put $S_p=\sum_{p<q\le z}1/q$. Parseval gives
~~~math
 \|G_P\|_2^2=\frac1{2\pi}\int_{\mathbb R}
 \frac{\prod_{q\mid P}|1-e^{i\xi\log q}|^2}{\xi^2}\,d\xi.
~~~
Indeed the distributional derivative has one jump of weight $\mu(u)$ at $\log u$ for each divisor of $P$. Fixing $p$, the remaining core harmonic sum is bounded by the elementary symmetric estimate with weights $|1-e^{i\xi\log q}|^2/q$:
~~~math
 \sum_{\substack{P:\,P^-(P)=p\\\omega(P)=n+1}}
 \frac1P\prod_{q\mid P}|1-e^{i\xi\log q}|^2
 \le \frac{|1-e^{i\xi A_0}|^2}{p}\,
 \frac{\left(\sum_{p<q\le z}(2-2\cos(\xi\log q))/q\right)^n}{n!}.
~~~
For $|\xi|\le U^{10}/A_0$ the inner prime sum is at most $2S_p+C$ with an absolute constant. In fact PNT with partial summation replaces $\sum \cos(\xi\log q)/q$ by $\int_{\log p}^{\log z}\cos(\xi t)\,dt/t$ with $o(1)$ uniformly; differentiating the weight introduces only a factor $1+|\xi|$, and $\log p\ge L/U^2$. The integral is bounded below by an absolute constant: the part below $|\xi|t=1$ is nonnegative and the rest is bounded by integration by parts. The outside frequency region has kernel integral $O(A_0 U^{-10})$ and may use the trivial inner bound $4S_p$. Its extra relative loss is at most $2^n U^{-10}=o(1)$ here. Consequently
~~~math
 \sum_{\substack{P:\,P^-(P)=p\\\omega(P)=n+1}}\frac{\|G_P\|_2^2}{P}
 \ll \frac{A_0}{p}\frac{(2S_p+C)^n}{n!}.
~~~
Cauchy–Schwarz, using $\|F_P\|_1\le2\|G_P\|_1\le2(\log P)^{1/2}\|G_P\|_2$ and the harmonic mass $p^{-1}S_p^n/n!$, now yields
~~~math
 \sum_{\substack{P:\,P^-(P)=p\\\omega(P)=n+1}}\frac{\|F_P\|_1}{P}
 \ll \frac{\sqrt{L A_0}}p \frac{(\sqrt2\,S_p+C')^n}{n!}.
~~~

## 3. Sum the remaining true population

With $x=\log_N p=U^{-s}$, $0\le s\le2$, Mertens gives $S_p\le sV+O(1)$. In the range $n\ge6.65V-O(1)$ the bound
$U^{-s/2}(\sqrt2 sV+C')^n$ is increasing in $s$ on $[0,2]$, by its logarithmic derivative. Sum $1/p$ at cost $O(V)$ and use the largest $s=2$. The coefficient sum in normalized units, apart from powers of $V$, is at most
~~~math
 U^{-1}\sum_{n\ge6.65V-O(1)}
 \frac{(2\sqrt2 V+O(1))^n}{n!}
 =U^{-1+6.65(1+\log(2\sqrt2/6.65))+o(1)}
 =U^{-.03505\ldots+o(1)} .
~~~
The geometric tail comparison uses $2\sqrt2<6.65$. The factor $b^{-3}$ is only polynomial in $V$. This proves the stated true even deletion. The key improvement from the previous unsigned core count is the classical square-mean estimate for *all* signed allocations of the same literal core, used before the right sieve; it is not a rescaling of the sufficient threshold.

An optional adaptive version follows by applying Parseval directly to $F_P$. Its Fourier transform has the additional factor $1-e^{i\xi \log(T/\sqrt N)}$. With the marked $p$ factor the low-frequency kernel integral is then $O(\min(A_0,LV/U))$; the discarded high-frequency kernel can be handled as above since $LV/U\ge L/U^{1+o(1)}$, $A_0\le L$, and the reserve $U^{-10}$ is ample. If the largest intermediate factor additionally has log-size at most $LU^{-s_0+o(1)}$, then $\log P\le LU^{-s_0+o(1)}$ and $S_p\le(s-s_0+o(1))V$. On strict fixed-margin bins with $s>s_0\ge0$ and $j=(c+o(1))V$, the normalized exponent is at most
~~~math
 -(\max(1,s)+s_0)/2+c\left(1+\log(\sqrt2(s-s_0)/c)\right)+o(1).
~~~
Negative values give further localized exclusions, not a bound for the remaining middle-count band.
