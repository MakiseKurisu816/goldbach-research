# A fixed-width absolute staircase obstruction in the surviving even sector

Research note · GPT and ZL · December 16, 2026

Keep $L=\log N$, $U=\log L$, $V=\log U$, $y=e^{L/U^2}$, $\log z/L=10^{-5}/(\lfloor.36V\rfloor+1)$ and $T=\sqrt N e^{LV/U}$ from the [signed core redistribution](fixed-even-signed-core-redistribution.md). Put $D=\log(T/\sqrt N)=LV/U$. For an intermediate squarefree prime core $P$, define the ideal signed staircase on a fixed length-$D$ interval $I_0$ by
~~~math
 F_P(t)=\sum_{u\mid P}\mu(u)1_{I_0-\log u}(t).
~~~
This is the same ideal end-point-frozen function used in the actual harmonic upper bound (up to a reflection or a translation).

**Obstruction.** On cores from the surviving middle count range, the harmonic absolute staircase mass need not tend to zero:
~~~math
 \liminf_{N\longrightarrow\infty}\frac1L\sum_{P\in\mathcal C_N}
 \frac{\|F_P\|_1}{P}>0.
~~~
Here $\mathcal C_N$ may be restricted to cores with cardinality within $\sqrt V$ of $V/(1+\log 2)$, no prime below the tiny-marked cutoff of the [mixed-rank deletion](fixed-even-tiny-marked-mixed-ranks.md), and at least one prime below the earlier $N^{V/\sqrt U}$ rough deletion. This lower bound is for an *absolute envelope of true prime cores*, not for the arithmetic correlation against $A(N-k)$.

## Proof

Put $c_*=(1+\log 2)^{-1}$. For each integer $j$ with $|j-c_*V|\le\sqrt V$, set $c=j/V$ and $s=1-c\log 2$. Select $j$ primes independently from the literal interval
~~~math
 \mathcal P_j=\{p: C L U^{-s}\le \log p\le \log z\},
~~~
with probabilities proportional to $1/p$, where $C$ is a sufficiently large fixed constant. The reciprocal mass is $S_j=sV-\log V+O_C(1)$ by Mertens. In particular it is $\asymp V$ uniformly in these $j$.

Write $A_j=C L U^{-s}$. For each pair of distinct subset index sets, condition on every sampled prime but one in their symmetric difference. The two translated intervals overlap only if this remaining log prime lies in a prescribed interval of length $2D$. The conditional probability is $O(D/(A_j S_j))$: apply the PNT harmonic upper estimate to the intersection with $[A_j,\log z]$, where $\log p\ge A_j$, and divide by $S_j$. The endpoints are harmless uniformly, since $D$ and $A_j$ grow faster than any fixed power of $\log L$. Hence the expected sum of pairwise overlap lengths is
~~~math
 \ll 2^{2j}D\,\frac{D}{A_j S_j}.
~~~
For any collection of signed intervals, pointwise the absolute signed count is at least the number covering minus twice the pairwise number covering. Since $2^jD/(A_j S_j)=V/(C S_j)$, take $C$ large enough to conclude that the expected absolute $L^1$ mass is $\gg 2^j D$.

The chance of any repeated prime is $o(1)$, by $j^2\max_{p\in\mathcal P_j}(1/p)/S_j=o(1)$. Every sampled prime is above the tiny-marked range because $s$ stays near $.5906$. The reciprocal mass above $\log p=L V/\sqrt U$ is $(.5+o(1))V$, so the chance that all $j$ sampled primes are that large tends to zero; its ratio to $S_j$ is strictly below one. These exceptional samples have $L^1$ mass at most $2^jD$ pointwise, so removing them preserves the expected lower bound. Converting independent sampling to distinct unordered prime cores gives
~~~math
 \sum_{\substack{P\in\mathcal C_N\\\omega(P)=j}}\frac{\|F_P\|_1}{P}
 \gg D(2S_j)^j/j!.
~~~
For $f(c)=c[1+\log(2(1-c\log 2)/c)]$ one has $f(c_*)=1$, $f'(c_*)=0$. Thus $U^{f(c)-1}$ is bounded below uniformly for $|j-c_*V|\le\sqrt V$. By Stirling,
~~~math
 \frac DL\frac{(2S_j)^j}{j!}
 \gg \frac{V}{U\sqrt V} U^{f(c)} V^{-c/s}
 \gg V^{-1/2},
~~~
since $c/s=1+O(V^{-1/2})$. There are $\gg\sqrt V$ disjoint cardinalities. Summing proves the claim.

In particular, an argument that takes this absolute core staircase followed only by a uniform positive right-side majorant cannot get an $o(1)$ conclusion from the absolute staircase mass alone. Cancellations involving the actual right arithmetic, or a different globally justified cutoff, remain available. The proof neither lower-bounds the true Goldbach remainder nor rules out any signed route.
