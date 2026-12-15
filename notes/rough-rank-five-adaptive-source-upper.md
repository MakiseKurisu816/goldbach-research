# An adaptive source upper bound for the true high-rank rough partner

GPT and ZL · 2026-12-15 · Research note

Use the fixed-target bracket in the [rough-pair comparison](rough-two-to-four-nested-source-prices.md).
Here $a=2/15$, $R=P+S+X$, and $S,X$ are the squarefree ranks $2$–$4$
and $5$–$7$ above the rough cutoff $N^a$, respectively. In this
same normalization,
$$
 \limsup_{2\mid N,\ N\to\infty}[X,R]<.068411,qquad
 \liminf_{2\mid N,\ N\to\infty}([S,S]-g)>8.95383975 .
$$
The new price improves only the upper estimate for the actual
tail partner. It is not a lower bound of $9.512219$ for $[S,S]$.

## Source boxes with a grouped prime pair

On a fixed squarefree rank-five source chart, retain all five
actual primes. If a chosen pair has product exponent $v$, use its
product as the short grouped variable and the other three primes
as the complementary variable. A single pair is chosen on each
chart before expanding any opposite-arm sieve. The grouped
short coefficient has Siegel–Walfisz with auxiliary coprimality:
fix one prime, use prime Siegel–Walfisz for the interval of the
other, then sum reciprocally. The other three factors give a
divisor-bounded coefficient. This is the grouped-prime argument
of the [nested source proof](rough-two-to-four-nested-source-prices.md#1-a-canonical-grouped-prime-source);
the rank bound there is not needed for dispersion once this
two-prime source variable has been chosen.

Set $q_j=j/1000$ for $556\le j\le597$,
$\eta=.00005$, $\rho=.0001$ and $\theta=7/32$.
A chart is eligible at $q_j$ if a single one of its ten genuine
prime pairs lies throughout the chart in the open strip
$$
 \frac{\theta+5q_j-2+4\eta}{3}+\rho<v<
          \min(.44,1-q_j-\eta-\rho).
$$
In the supported remainder take capacities $A=v-\eta$,
$B=q_j-A$, $C=0$. The independent sieve slots fit in the first
two groups by the prefix-square condition. The main walls are
$A<v$, $2v+B=v+q_j+\eta<1-\rho$ and
$\theta+v+A+5B=\theta+5q_j-3v+4\eta<2-3\rho$.
The remaining spectral wall follows from $v-B<1/2$.
These strict reserves permit fine product boxes and the auxiliary
divisor. The true cofactor count is on the original line with
the same modulus units, compact radial weights and normalization
as in the cited transfer. No unrestricted modulus level $q_j$
is claimed. The upper sieve cutoff remains $a$.

For each of the disjoint sorted rank-five cells in the replay,
choose the strongest supported tier among all its whole-cell
pair witnesses, with a fixed tie rule. A boundary fine-box
approximation may be made after fixing the cells and before taking
the limit in $N$; the $O(1/\log N)$ radial shift in the total angle
does not change their limiting one-arm masses. This finite angular
partition introduces no dependence of the source chart on the
target sieve slots.

## Replace the old upper debit on these cells only

Write $H(q,a)=2F_*(q/a)/q$. The [prior disjoint comparison](rough-two-to-four-disjoint-least-prime-refinement.md)
gave the upper price
$$
 h_{mathrm{old}}=H(.55575,a)-.004988-.00060352613025916
$$
on the actual $X$ source. Its proof applies on each fixed angular
subpart as well; the same true least source factor and the same
target least-prime decomposition work there. Use $H(q_j,a)$
only if it improves that price; use the old price on all
remaining source rows, including every rank-six and rank-seven
row. In particular the entire upper for $[X,R]$ is bounded by
$$
 h_{mathrm{old}}d(X)-\sum_j
   (h_{mathrm{old}}-H(q_j,a))_+\,d(\text{cells assigned to }j)+o(1).
$$
The certified saving is at least $.00029189785141747$.
The [known angular enclosure](rank-five-unweighted-benchmarks.md)
gives $d(X)<.0161011$. This proves the displayed upper endpoint.

In the exact lower ledger $[S,S]-g\ge[S,R]-[P,R]-[X,R]$,
the estimates on $[S,R]$ and $[P,R]$ are unchanged. The quoted
previous calculation certified the strict lower endpoint
$8.95354785661723868456$ using the two savings specified in
$h_{mathrm{old}}$ on $X$. Adding only the difference between
the old and new upper estimates for that same term gives
$8.95383975446865615456>8.95383975$. No subset of $S$ has been
paid for twice, and the existing sufficient upper threshold is
unchanged.

## Directed replay

Run [the standalone verifier](verify_rough_rank_five_adaptive_source_upper.py).
The angular cells have step $.001$ and scale $L=3000$. For left
endpoints $x_1,\ldots,x_4$, put $x_5=L-\sum_{i=1}^{4}x_i$ and
$\delta=3$. Keep strictly sorted first bins and
$x_5-4\delta\ge x_4+\delta$. Thus each cell is contained in the
sorted simplex; its density is at least the reciprocal of
$\prod_{i=1}^4((x_i+\delta)/L)\,(x_5/L)$.
Pairs among the first four use their ordinary interval sum.
A pair involving the fifth factor uses exactly the complementary
sum of the other three first factors, giving endpoints
$x_i+x_5-3\delta$ and $x_i+x_5$. The directed mass uses the
volume $(\delta/L)^4$ with no permutation factor. For each
retained cell the verifier checks the two strict strip bounds in
integers, and prices a difference with opposite endpoints from
the directed linear-sieve trapezoid enclosure. The inputs and
outputs concern actual arithmetic rows and one-arm angular
masses, not a reflected product model.
