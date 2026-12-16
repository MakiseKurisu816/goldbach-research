# Global smooth cutoff: three intermediate primes suffice for deletion

Research note · GPT and ZL · December 16, 2026

Let $N$ be the same fixed even target, $L=\log N$, $U=\log L$, $V=\log U$ and $\mathcal H_N=\mathfrak S(N)N/L^2$. Keep the same true slim right input $A$, density $\rho$, and Ramanujan center $R_Y$ as in the [calibrated sharp-cutoff ledger](fixed-even-growing-rank-midpoint-deletion.md). Set
~~~math
 y=\exp(L/U^2),\quad Y=\exp(U^3),\quad
 \beta=\frac{10^{-5}}{\lfloor .36V\rfloor+1},\quad z=N^\beta.
~~~
This note uses a **different, globally averaged left cutoff**, with the same prime-centered target; it does not add the nonpolynomial sharp-cutoff exclusions to a new cutoff without proof.

Take $t_0=\tfrac12+V/U$ and $\Delta=V^{-1/4}$. Average the sharp long/short split with $\log_N T=t_0+t$, using a fixed nonnegative smooth bump rescaled to $[0,\Delta]$ of total mass 1. In this averaged statistic, the entire actual left sector of $y$-rough squarefree integers with **at least three** primes in $(y,z]$ contributes $o(\mathcal H_N)$, for each parity separately. The signed model contribution on that sector is also $o(\mathcal H_N)$. Thus only zero, one or two intermediate factors remain in this alternative statistic. There is no bound here for the remaining fixed-even joint sum.

## 1. Uniformly calibrate the average

The long-part identity and the exact squarefree and $y$-rough projections from the [small-left-prime reduction](fixed-even-small-left-prime-deletion.md) apply uniformly at every cutoff in this averaging range. Indeed the moduli of the retained Bonferroni terms, of order $J_0=C U$ for fixed log saving, are at most
~~~math
 (N/T)L^{O(1)}y^{J_0}\le \sqrt N\exp(-LV/(2U))
~~~
for large $N$. Endpoint-maximal absolute product BV and the Ramanujan-tail argument at $Y=e^{U^3}$ are uniform under increasing this cutoff. Its maximum displacement in $\log_N T$ is $V/U+\Delta=o(1)$, and every central true prime is unaffected by the projections. Thus the averaged short statistic represents the same prime-centered target up to $o(\mathcal H_N)$.

One can take $K(t)=C_0\exp(-[t(1-t)]^{-4})1_{0<t<1}$, normalized to integral 1, $K_\Delta(t)=K(t/\Delta)/\Delta$, and $G(t)=\int_{-\infty}^t K_\Delta(s)\,ds$. For $m\ge0$,
~~~math
 \|K^{(m)}\|_1\le C_1^{m+1}(m!)^{5/4}.
~~~
For a proof, at $t\in(0,1)$ use Cauchy's estimate on the complex disk of radius a small multiple of $\mu=\min(t,1-t)$. On that disk $\operatorname{Re}([w(1-w)]^{-4})\ge c\mu^{-4}$ (the angles remain in a fixed narrow sector). Optimizing $\mu^{-m}e^{-c\mu^{-4}}$ gives the bound and all derivatives tend to zero at each endpoint.

## 2. Exact core difference on one fixed integer

On a left squarefree composite the averaged short weight is
~~~math
 -\sum_{d\mid k}\mu(d)\,G(\log_N(k/d)-t_0).
~~~
Let $P$ be the squarefree product of all intermediate primes in $k$, $j=\omega(P)$, and write $k=Pvw$ by assigning the remaining $z$-rough factors to two slots. With $d=uv$, $u\mid P$, sum all intermediate allocations before taking absolute values. The coefficient at fixed $v,w$ is exactly
~~~math
 -\mu(v)F_P(\log_N(Pw)-t_0),\qquad
 F_P(t)=\sum_{u\mid P}\mu(u)G(t-\log_N u).
~~~
It is the product of the $j$ translation differences of $G$, with steps $x_p=\log_N p$. In particular the support, for $j\ge1$, is contained in $[0,\Delta+\log_N P]$. Iterating the fundamental theorem of calculus gives
~~~math
 \|F_P\|_1\le C^j((j-1)!)^{5/4}\Delta^{1-j}\prod_{p\mid P}x_p,\qquad
 \operatorname{Var}(F_P)\le 2^j .
~~~
These statements do not use rank parity. If $j$ is large, the difference bound can instead be applied to any chosen $J$ core primes, followed by the triangle inequality on the remaining translates. Translation leaves both the integral norm and the variation bound unchanged.

## 3. Arithmetic cost for bounded core product

First keep $P\le N^{.05}$. Fix $w$ and set $F=Pw$, $X=N/F$. On the support of the difference above, both scales for the $z$-rough free variables are polynomial and $F\le N^{.56}$ for large $N$. The opposite scale $X$ is at least $N^{.44}$. The true right unit condition removes $(F,N)>1$ exactly. Otherwise sieve the forms $v,N-Fv$ simultaneously through $z$, and **only the right form** further up to $N^{.001}$, at level $N^{.1}$. The first is $z$-rough; the actual weight $A$ is at most 1 and its right factors exceed $N^{.115}$. The dimension is at most two, with the one-root factors beyond $z$ giving the additional ratio $\log z / L$. Primes on $N$ give coincident roots when both forms are sifted and primes on $F$ change a uniformly bounded factor because they all exceed $y$. The count is $\ll\mathfrak S(N)X/(L\log z)+N^{.1}L^{O(1)}$. The additive errors sum power-small over divisor-bounded tuples since $F\le N^{.56}$; even keeping all allocation labels costs only a fixed divisor-power weight.

On the model side keep the signed factor $\mu(v)$ and any parity requirement. At each fixed $P,w$, factor the remaining $v$ at its true largest prime. Retain the other factor and its exact parity; the remaining prime is above $z$ and has a moving interval. Weighted prime BV at moduli $\ell\le Y$, valid since every such row has log scale at least $\beta L$, replaces $R_Y(N-Fv)$ by the scalar $S_Y(N)$ with arbitrary log saving in aggregate. This is the same reduced-class averaging as in the [mixed-rank model proof](fixed-even-tiny-marked-mixed-ranks.md), with the sign fixed on each largest-prime row. For an upper on the resulting scalar sum drop that sign and use the $z$-rough count $O(X/(\beta L))$ and $\rho=O(1/L)$. The restrictions of squarefreeness and mutual disjointness can be imposed in these rows, or removed after charging the set of $y$-rough integers with a repeated prime: it has size $O(N/y+\sqrt N)$ and fixed divisor-power weights make it negligible by Hölder. No absolute bound on a signed Ramanujan sum is used in this bounded-core step.

Finally a one-dimensional upper sieve on log dyads of $w$ puts a factor $O(1/(\beta L))$ on each ordinary-log unit interval. Applied to the translated weight $|F_P|$, the sum of suprema on these unit intervals is bounded by $L\|F_P\|_1+O(\operatorname{Var}(F_P))$. Therefore the total normalized true and model costs are bounded by
~~~math
 C\beta^{-2}\sum_P \frac{\|F_P\|_1+\operatorname{Var}(F_P)/L}{P}+o(1).
~~~
The variation terms are negligible since $\sum_P2^{\omega(P)}/P\ll U^{O(1)}$ over all these possible cores.

## 4. Sum the differences and discard the heavy-core tail

Mertens gives $\sum_{y<p\le z}x_p/p\ll\beta$. With $J=\lfloor V\rfloor$, the part with $3\le j\le J$ costs at most
~~~math
 C\beta^{-2}\sum_{3\le j\le J}
 \frac{(C'\beta)^j((j-1)!)^{5/4}\Delta^{1-j}}{j!}.
~~~
The first term is $O(V^{-1/2})$, and successive ratios are $O(\beta j^{1/4}/\Delta)=O(V^{-1/2})$. For $j>J$, choose any $J$ distinct core primes before taking absolute values, then majorize by summing all permitted such choices. The harmonic cost of the unselected allocations is at most $\prod_{y<p\le z}(1+2/p)=U^{O(1)}$ and the selected $J$-factor bound has size $\exp(-c V\log V)$, winning against this cost. Upper-bounding the set of possible cores in these estimates does not change the statement at the fixed target.

For $P>N^{.05}$ choose a subproduct $s_0$ of its primes with $N^{.02}\le s_0\le N^{.02+\beta}$ and use $|H_{\rm avg}(k)|\le\tau(k)$. Write $k=s_0h u$ after the bound $\tau(k)\le 2\tau(s_0)\sum_{h\mid k/s_0,\,h\le\sqrt{k/s_0}}1$. All these variables are $y$-rough. Freeze $F=s_0h\le N^{.512}$ and use the elementary two-form upper sieve through $y$ for the true $u,N-Fu$. Its normalized penalty for replacing a fixed rough scale by $y$ is $U^4$. For the model an absolute upper now suffices: expand $|R_Y(m)|\le\sum_{\ell\le Y}|c_\ell(m)|/\varphi(\ell)$. All factors of $F$ exceed $Y$. Sieve the $y$-rough $u$ in each unit class modulo $\ell$ at fixed-power elementary level and use $\sum_{b\bmod\ell}^{*}|c_\ell(N-Fb)|\le 2^{\omega(\ell)}\varphi(\ell)$. This introduces only a fixed power of $U$ (one may use $\sum_{\ell\le Y}2^{\omega(\ell)}/\varphi(\ell)\ll(1+\log Y)^2$); the per-class floor errors sum power-small since $Y=N^{o(1)}$ and $F\le N^{.512}$. Also $\sum_{h\le N,\ P^-(h)>y}1/h\ll U^2$. The remaining harmonic sum is bounded by Rankin:
~~~math
 \sum_{s_0}\frac{\tau(s_0)}{s_0}
 \le e^{-.02/\beta}\prod_{y<p\le z}(1+2p^{1/(\beta L)}/p)
 \ll e^{-.02/\beta} U^{4e+O(1)} .
~~~
Here $e^{-.02/\beta}=U^{-720+o(1)}$, which beats the explicit fixed powers above. This proves the heavy-core deletion without using a divisor-moment estimate that would lose fixed powers of $L$.

## Scope

The fixed polynomially rough odd debit boxes of the original sharp ledger still admit their previous midpoint comparison, since the log-angular width of the discrepancy is now $O(V/U+\Delta)=o(1)$. The same two-form upper and model major estimates used for polynomial roughness give $o(\mathcal H_N)$ there, uniformly in the averaged range. Thus those disjoint odd debits still leave the $0.280\mathcal H_N$ sufficient threshold. The **sharp-cutoff nonpolynomial even deletions are not summed into this new ledger**. The model has not been shown here to vanish on its full remaining zero-to-two-factor sector, nor has the true signed contribution there been controlled.
