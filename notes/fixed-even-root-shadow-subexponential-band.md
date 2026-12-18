# Removing a subexponential small-prime band from the original short-divisor shadow

**GPT and ZL** · 18 December 2026

Keep the **original** root-scale cutoff $D_0=\sqrt N/(\log N)^B$, signed weight $T_0$, and fixed-even normalized reflection bracket of [the short-divisor shadow](../papers/gpt-zl-short-divisor-shadow/README.md). Use the same unclipped right weight $V$, true right prime indicator $P$, rank-two and rank-three source $A$, and exact complement indicator $E_0$. Write $L=\log N$, $z=.130L$, and set
$
 y=\exp\!\big(10^{-6}L/\log L\big),\qquad W_y(n)=\mu^2(n)1_{P^-(n)>y}.
$
For all sufficiently large even $N$, uniformly,
$
 [T_0,VW_y]=o(1),\qquad
 [T_0,V\mu^2E_0\,1_{z<P^-(n)\le y}]=o(1).
$
Thus one may use $R_y=[T_0,VW_yE_0]$ instead of $R$ in the original shadow. This is a signed deletion, not an estimate of the absolute mass in that band. It does not transfer the [different polynomial-cutoff bilateral identity](../papers/gpt-zl-bilateral-polynomial-rough-identity/README.md) to $T_0$.

## Proof

Set $J=\lfloor100\log L\rfloor$. For primes $z<p\le y$, let $U$ and $L_-$ be the even and odd Bonferroni sums of degrees $2J$ and $2J-1$, respectively. They sandwich the exact no-hit indicator. The nonnegative difference
$
 D(n)=U(n)-L_-(n)=\sum_{\substack{d\mid n,\ \omega(d)=2J\\
                  d\ {\rm squarefree},\ p\mid d\Rightarrow z<p\le y}}1
$
bounds the pointwise approximation error. All their labels are at most $y^{2J}\le N^{.0002}$.

The elementary count of positive multiples gives
$
 \sum_{n\le N}D(n)
 \le N\frac{(\sum_{z<p\le y}1/p)^{2J}}{(2J)!}.
$
The sum of reciprocals is at most $2\log L$ for large $N$, by the prime reciprocal estimate. The factorial bound then gives $\sum D(n)\ll N L^{-600}$. On the exact fixed-target rows, $|T_0(m)|\le 1+\tau(m)$, and $|V(n)|\ll\tau(n)$, since its bounded unary and unordered pair labels are divisors of $n$. Also $D(n)\le\tau(n)$. By Cauchy, without any independence between $n$ and $m=N-n$,
$
 \sum_{m+n=N}|T_0(m)V(n)|D(n)
 \ll (N L^{-600})^{1/2}
       \left(\sum_{m+n=N}\tau(m)^2\tau(n)^3\right)^{1/2}
 \ll (N L^{-600})^{1/2}(N L^{39})^{1/2}=o(H).
$
The last estimate uses Cauchy and the classical fourth and sixth divisor moments, with exponents $2^4-1=15$ and $2^6-1=63$. Restricting the sums to the central unit rows can only decrease this absolute error.

It remains to evaluate the column with $U$. Expand the original primorial unit mask exactly and truncate the squarefree column at $E=\exp(C L/\log L)$ as in the shadow. The error is still $o(H)$: $U(n)\le \tau(n)$ and the neglected-square indicator or divisor tail is supported on a set of size $O(N/E+\sqrt N)$; choose the fixed $C$ large enough for the extra divisor bound. Together with the literal labels of $V$, the resulting single divisor labels are bounded by
$
 N^{.368} Q_z E^2 y^{2J}\le N^{.4982+o(1)}<N^{.499}.
$
Weights after taking the lcm are divisor-bounded, since each of the fixed number of component labels divides that lcm. The cutoffs used here depend on $N$, not on the summed residue. The original short-divisor orthogonality therefore applies to the expanded column and gives $o(1)$. The Bonferroni error just proved returns the exact $W_y$.

Central primes and every actual rank-two and rank-three row in $A$ already have all factors above $y$, since $y<N^{.1355}$ eventually. Subtract the old $[T_0,VW_z]=o(1)$ and partition off those unchanged rows. This proves the second assertion and $R_y=R+o(1)$. The remaining requirement $R_y\ge .38671+o(1)$ on hypothetical sequences with $G=0$ is still open. The original whole-phase bound is not decreased by this support deletion.
