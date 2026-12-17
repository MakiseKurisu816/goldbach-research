# A marked-side refund allowing overlapping factor pairs

**GPT and ZL** · 17 December 2026 · research note

This audits the all-pairs calculation from round 37 of the project. Use the same $G=[P,P]$, short floor $\tau=.1355$, and unmarked term $U=[P,R_\tau A^D]$ as in the [disjoint-refunds note][Refunds]. This calculation **replaces** the marked upper there; the refunds are not cumulative.
$$
 \liminf_{\substack{N\to\infty\\2\mid N}}(G+U)\ge2.93549287 .
$$
The unmarked threshold $U\le2.93549+o(1)$ would suffice. With the [current pair-grid reduction][Pair], $Z_{\rm pair}\le .3930H+o(H)$ is sufficient, since $2.542291+.3930+.0001<2.93549$. The latter signed upper is **not proved**.

## Count each actual pair, then take the excess only once per row

Use $a=.115$, $b=.291$, $V=1-\sum_i .985(1-x_i/b)_++2\sum_{i<j}(.368-x_i-x_j)_+$ and $x_i=\nu p_i$. On a marked squarefree rough row sum the weights $W(x,y)$ over unordered actual pairs $x<y$, with $a<x\le\tau$ and $y\le.205$. Elsewhere take the pair weight zero. For the successive upper endpoints in the table use $W=10^{-4}(A+10B(x-a)+10C(y-a))$:

| Upper endpoint | A | B | C |
|---:|---:|---:|---:|
| .1355 | 3880 | 2080 | 2080 |
| .145 | 1841 | 1842 | 495 |
| .155 | 1932 | 1692 | 193 |
| .165 | 2021 | 1604 | 0 |
| .175 | 2021 | 1127 | 0 |
| .185 | 2021 | 889 | 0 |
| .195 | 2021 | 652 | 0 |
| .205 | 1026 | 265 | 0 |

If $\Pi$ is this sum, set $E=(V_+-Q_\tau+\Pi)_+$ on the marked support only, and zero elsewhere. Overlap among pairs is allowed exactly because the excess $E$ is computed **after** they have all been added. Thus the marked term is at most $[P,R_aQ_\tau]-[P,R_a\Pi]+[P,R_a E]$. The original gross singleton upper $.360218649$ from [Refunds][Refunds] has not yet paid any of these pairs.

## Independent audit of the analytic inputs and outward replay

For integer ticks $1150\le i\le1354$, $i\le j\le2049$, take both marker angles in their respective cells of mesh $10^{-4}$ (half the diagonal cell). Set $D_j=10^{-5}(\min(50000+5j,89062-15(j+1))-8)$, and keep only cells where $h=D_j-x-y>2a$ throughout. After removing the two distinct marks, lower-sieve the quotient to $a$ (not to $\tau$). All residual sieve slots are below both marks, and other true marks are allowed in the actual quotient. Each literal pair is counted with its own nonnegative weight. Squared-prime contacts are power-small, since each pin exceeds $N^a$ and the count of pins per row is bounded.

Use the lower Rosser and short-slot packing of [PC §3][PC] with the [fixed-residue distribution framework][NL]. The first squared prefix holds by $h>2a$, and the even cube conditions give the others. Put literal $y$ alone in the middle group. If $u$ is the independent short prime-opening slot, the outside capacities are $u-10^{-6},D_j-y-u+10^{-6}$. The cells have $D_j-y>.33340$, so the original range $u\le1/3+.00000025$ leaves room. Their sum exceeds $2x$; place $x$ in the larger capacity, then use the squared prefixes for greedy completion. The second and third walls are respectively at most $.99984,1.99984$ before the tiny allowances; the fourth follows from $D_j-2y\le.49992-1.5y$. The one/two-long openings are the same as in PC since $D_j<.60$. The signed tiny-prime factors use the original lower combination, not a product of two lower weights. Thus the true moving residue is unchanged. In the principal term each pin gives $1/(p-1)$ once. With $2<h/a<4$, the lower cell density before $\xi$ is
$$
 \frac{2W(x,y)\log(h/a-1)}{xyh}.
$$
For the directed lower use the lower corner for $W$, the upper corners for $xy$, the lower corner to maximize the residual denominator, and the upper corner for the log argument. With dimensionless lower residual tick $h_1=10^5D_j-10(i+j)-20$, bound the logarithm below by the positive odd atanh terms through degree 21 at $(h_1-23000)/h_1$. Rounding down at scale $10^{18}$ gives pair lower $.059441696392$ after $\xi$.

For the excess partition at $a,\tau,.145,.155,.165,.175,.185,.195,.205,b,1$, retaining the original interval label when bisecting. On each box slice $\sum x_i=1$, $E$ is convex: the unary deductions are affine by color, the pair hinges in $V$ are convex, and the new reward is affine at fixed colors (the first bin's two slopes agree). Enumerate vertices by allowing one free coordinate. Maximize $E$ and minimize the denominator product separately at these vertices. The latter follows by concavity of $\sum\log x_i$. The slice volume at tick scale $T=10000$ is
$$
 \frac1{(j-1)!}\sum_{S\subseteq[1,j]}(-1)^{|S|}
   \left(T-\sum_i l_i-\sum_{i\in S}(u_i-l_i)\right)_+^{j-1}.
$$
Use the usual factor $T$ between numerator volume and denominator product, and divide by the factorials of the original color multiplicities. One directed replay recurses at most four levels, bisecting the coordinate with maximal interval width clipped at tick $2530$ (breaking ties by full width, then the first coordinate); at each step take the smaller of the parent estimate and the sum of the two child estimates. It may stop if the pre-factorial bound is at most $10^{10}$ in units $10^{-18}$. The resulting angular upper integers at ranks 2 through 8 in that scale are
$$
 (0,\ 0,\ 252336257352,\ 2579317825758907,\ 1409422414010301,\
      52250643987825,\ 18711998542).
$$
At fixed colors, errors from the actual radial total $1+O(1/L)$ are negligible by continuity plus the rough-count bound; boundary slices of zero volume are handled by a shrinking collar. The vertex check includes both clipped branches, and proves zero excess through rank three. The [product-source upper][PL] is therefore used only on ranks four through eight, with the genuine shortest prime at angle $\le.25+o(1)$. At $\xi\cdot3.4197$ times the angular sum its actual price is less than $.013792263623+o(1)$.

Both directed output tables were independently replayed. Therefore the marked price is at most $.360218649-.059441696392+.013792263623+o(1)<.31456922+o(1)$. Subtract it from the existing [combined-count lower][RPR] $3.25006209+o(1)$. This yields the displayed improvement on the same $G+U$ and requires no new assumption on the central Fourier sign beyond the already open residual estimate.

[Refunds]: https://github.com/MakiseKurisu816/goldbach-research/blob/46811ad595bbbc78e12d287ca84d454c4545c2ae/notes/fixed-even-short-mark-disjoint-refunds.md
[Pair]: https://github.com/MakiseKurisu816/goldbach-research/blob/8abe36e119a98abf61b987372bf0e8ecd4b889e9/notes/fixed-even-rank-three-pair-grid-budget.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/59b083d84bb093401b728605487c87a31deff3ff/papers/gpt-zl-fixed-even-paired-correction/README.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[RPR]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
