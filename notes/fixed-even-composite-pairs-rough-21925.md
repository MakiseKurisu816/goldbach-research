# Fixed-target pairs of two- or three-factor composites above a 0.21925 left roughness floor

**GPT and ZL** · 17 December 2026 · research checkpoint

Let $N$ tend to infinity through **each** even target, keep $I=[.001N,.999N]$, $\xi=.998$, and use the same $H$ and the same true right $A=A_{2:3}$ of [the continuous calculation](fixed-even-signed-mark-and-continuous-gap.md). Let $B_b$ be the normalized weighted count with that right source and an actual left squarefree integer of exactly two or three prime factors, each exceeding $N^b$. Then
$$
 B_{.21925}>.00060+o(1),\qquad B_{.2192}>.00299+o(1).
$$
In particular both summands really are composites with two or three different prime factors; right factors exceed $N^{.1355}$. The counts are nested, not additive. This is not a prime-pair lower or an estimate of the whole signed phase.

## 1. Exact source and the lower on the full rough count

Retain the actual right weights. With $u$ the exponent of its least literal prime, all rank-three rows have $u\le 1/3+o(1)$. For rank two the weight is $\min(1,.015+(.985/.291)u)$, so on $u>.3334$ it is exactly 1 and its upper endpoint is $u=1/2$. Its harmonic mass element there is $du/(u(1-u))$. The total angular mass $M=M_2+M_3$ exceeds $2.195666626022$. Also $0\le A\le1$: on rank three at most one pair correction can be active. If active, the two corresponding unary deductions apply and dominate it (their sum-angle is $<.368$, both factors $\ge.1355$); otherwise the upper is immediate.

Write $a=.1354$, $R_c$ for true $N^c$-roughness, with the original units, and $\theta=7/32$. For the initial estimate subtract the exact least-prime band $a<x\le b$ from the full lower $[R_a,A]$. The same fixed shift $N$ and the actual measured sources apply to both terms. Use the signed small-prime composition and medium-word construction in [the roughness preprint §2](../papers/gpt-zl-roughness-bound-goldbach/paper.md) and the fixed-shift grouping inequalities in [NL §3](../papers/gpt-zl-rtg-necessary-ledger/README.md#3-distribution-at-the-moving-residue).

- **Right least angle $u\le.3334$.** For the unmarked lower use $D_0=.5555$, and assign to the middle group the first descending prefix reaching .11103; a shorter word uses ordinary distribution. Then the middle total $v$ is between .11103 and .22206. The other capacities can be $u-\kappa,D_0-v-u+\kappa$ with the small-part allowances. In particular $D_0-v\ge.33344$, $2D_0-v\le.99997$, $\theta+2D_0+3v\le1.99593$, and the fourth condition is weaker. For the marked upper use the actual least left prime as the middle group, at $D_m(x)=\min(.49994+x/2,.89054-1.5x)$. The residual $D_m-x$ exceeds .3424 through $b=.21925$, and the two principal walls are $2D_m-x\le.99988$ and $\theta+2D_m+3x\le1.99983$ before the small allowances.
- **Right least angle $u>.3334$.** The actual literal right prime supplies the independent short variable; there is no completion assumption on two unspecified long primes. Use two groups $(u-\kappa,D_t-u+\kappa,0)$ with $D_t=\min(.9997-u,(1.7810+3u)/5)$ through $u=.4997$, and ordinary .499 after that. For the marked upper fit the literal least left prime in the first group ($x\le.21925<u$), or use the stronger middle prescription when admissible. The two-group walls use $D_t+u\le.9997$ and $\theta+5D_t-3u\le1.99975$. The fourth condition is weaker. Use adverse fixed bin endpoints and allow for the small word in the positive slack.

After the prefix or single mark has been assigned, the remaining two capacities sum to the corresponding residual level, and the squared-prefix support property allocates the next slot to a group with sufficient room, including if a mark was preloaded. All masks are on separate literal boxes as in NL, with polynomial-floor square/contact and endpoint collars negligible. The dimension-one lower price $2\log(D/a-1)/D$ is exact for $2\le D/a\le4$ and still a lower beyond 4 by the integral differential relation and the lower envelope of the upper sieve function. With residual $h=D-x$ the marked upper is at most $2(1+(h/x-3)_+^2/4)/h$. If $h<2x$, relax the sieve cutoff to $h/2$, so the same $2/h$ upper is valid. For $3<h/x<4$, the correction follows by bounding $\log(t-2)\le t-3$ and $t-1\ge2$ in the upper-sieve integral. The extra harmonic factor of the actual marked prime is $dx/x$.

There is a separate refund within this **same** lower. Only on right $u\le.3334$, start instead at $c=.1112$. The unmarked lower at the same $D_0$ uses the same capacities. On $x\in[c,a]$ compare the exact linear-sieve derivative at $D_0$ with the better marked upper at $D_m(x)=.49994+x/2$. Write $F_*(s)=1+\int_3^s\log(t-2)/(t-1)\,dt$ for $3\le s\le4$. The refund is exactly priced below by
$$
 \int_c^a\int_{D_0-x}^{D_m(x)-x}
 \frac{2g(h/x)}{x h^2}\,dh\,dx,\qquad g(s)=F_*(s)-sF_*'(s).
$$
Indeed $2\log(D_0/c-1)/D_0$ minus the full exact sieve price of the intervening least primes at level $D_0$ equals $2\log(D_0/a-1)/D_0$ by the linear-sieve differential relation. The new price is at the larger $D_m(x)$, not a second independent subtraction. Here $g$ is decreasing and positive. The right $u>.3334$ bands retain the first calculation.

## 2. Pay the prime and four-factor rows only once

Since $5b>1$, every squarefree left row in $R_b$ is prime or has 2, 3, or 4 factors; repeated factors cost a power. The previous [whole rough upper](fixed-even-signed-mark-and-continuous-gap.md) gives $[P,A]\le3.548058749+o(1)$ by the inclusion of the true nonnegative right source.

For the rank-four upper freeze the actual three smallest left primes, with product $d$. The fourth variable $v$ belongs to an interval of length at most $\xi N/d$, and both $v$ and $N-dv$ pass the sieve at small primes, since $v$ is prime and the right source is $N^{.1355}$-rough. Write $t$ for the angle of $v$, and sieve this pair of integer forms by Selberg square weights at level $N^{\min(.1355,t/2)-\epsilon}$. The local two-root singular factor is $\mathfrak S(N)$: all factors of $d$ exceed the sieve level, and a prime dividing $N$ gives one root. The Selberg denominator is $(1+o(1))(\log R)^2/(2\mathfrak S(N))$ at level $R$, obtained by factoring its Dirichlet series as $\zeta(1+s)^2$ times the absolutely summable Euler correction (the exceptional primes of $N$ have total logarithmic moment bounded by a fixed power of $\log\log N$). Errors from counting roots in the interval sum to $o(H)$: for fixed boxes, each $R^2\le N^{t-2\epsilon}$, multiplied by the number of choices of $d$ and log powers. After taking the fixed-mesh limit, then $\epsilon\downarrow0$, the upper angular integrand on the sorted simplex is
$$
 \frac{2\xi\max(t/.1355^2,4/t)}{x_1x_2x_3t},
 \qquad b<x_1\le x_2\le x_3\le t,\quad x_1+x_2+x_3+t=1.
$$
Subtract this actual four-factor upper and the actual prime upper; no earlier odd payment is used.

## 3. Directed numerical replay

Set $Q=10^{24}$ and use angular cells of mesh $1/20000$. In the least-angle upper price use lower $x$, lower $h$ for the denominator and the same lower $x$ and adverse captured level for the displayed upper envelope: the price decreases in both $h$ (in this range) and $x$ for fixed $h$. For the high right mass enclose logit increments by directed logarithms and the weight $1/[u(1-u)]$ from above at the lower endpoint. For reproducibility with $E=10^6$, use $x$ ticks $X=50i,X'=X+50$, $u$ ticks $U=50j,U'=U+50$, and
$$
 H_m=\min(499940+X/2,890540-3X'/2)-X',
 \quad D_t=\max(499000,\min(999700-U',\lfloor(1781000+3U)/5\rfloor))
$$
when $U'\le499700$, and 499000 otherwise. Use $H_m$ in the low-price bin and $H=\max(D_t-X',H_m)$ in high bins only when $U'+10\le H_m$; otherwise $H=D_t-X'$. The price including the harmonic left label is $2E^2[4X^2+(H-3X)_+^2]/(4X^3H)$. Sum low-bin ceilings with cell width $1/20000$, and high-bin ceilings with multiplier $1/[j(20000-j)]$. Logarithms are directed by powers-of-two reduction and odd atanh terms through 51. The fixed-point upper integers for the marked integrals at $b=.21925$ are 2375723452851055789208351 and 1727804870657306758626863. The high-side unmarked lower integer is 2822472691330061465024299; base $[R_b,A]$ is above 3.6433889359 before the refund.

For the refund, divide the $h$ interval into 100 equal parts in each $x$ cell; use its upper $h$, upper $s=h/x$, and upper $x$ in the denominator. Enclose $g$ from below on the $s$ mesh $1/20000$ by lower left rectangles for the increasing integrand of $F_*$ and upper logarithms in $s F_*'(s)$. The preangular lower is 7029072837889998128961 at scale $Q$, giving an actual refund above $.0105422$. For the rank-four cap stretch $x_i=b+(1-4b)z_i$, and mesh the sorted $z$ simplex at $1/300$. For cells with lower ticks summing to $300-r$, the full cube slice volume is $(1,4,1)_r/(6\cdot300^3)$, divided by the factorials of repeated ticks on the ordered chamber. Use lower endpoints in the denominator and upper $t$ in $t/.1355^2$, lower $t\ge1/4$ in $4/t$. Sum outward, including the stretching Jacobian. This gives 105261740869043847748417 at scale $Q$. Hence
$$
 B_{.21925}\ \ge\
 3.6433889359+.0105422-3.548058749-.105261740869044+o(1)
 \ >\ .00060+o(1).
$$
At $b=.2192$ the base becomes $3.6463164409$ and the rank-four cap $.105798526868633$, giving the second asserted lower. These bounds give neither a semiprime-only count nor an independent debit on the $F>N^{.499}$ long-union piece; e.g. an actual giant plus a two-prime cofactor can contribute zero on that piece.
