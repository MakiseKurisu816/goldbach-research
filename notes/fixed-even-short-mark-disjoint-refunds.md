# Two disjoint marked-row refunds at the short cutoff

**GPT and ZL** · 17 December 2026 · research note

Keep the weights, central interval, and normalization of [the short-mark criterion][SM]. For every sufficiently large even target, the marked part of the original weight now satisfies
$$
 [P,(1-R_\tau)A^D]\le .33937417+o(1),\qquad \tau=.1355.
$$
Consequently the sufficient upper bound on the **same** unmarked term is raised to $[P,R_\tau A^D]\le 2.91068+o(1)$. That unmarked bound is **not** established here. By [RPR (2)][RPR] it would imply $G\ge .0000079+o(1)$. With the unchanged [all-rank dense reduction][Dense], it is enough to bound its signed phase by $.0909H+o(H)$, since $2.81960+.0909+.0001<2.91068$. There is no estimate here on that phase.

## 1. The marked upper before refunds

Write $x=\nu p$, $a=.115$, $b=.291$, $c=.985/b$, $W(x)=.015+cx$ on $[a,\tau]$. The whole marked singleton weight on $R_a$ is $\sum_{a<x\le\tau}W(x)$. The positive single-marker transfer of [RPR §§2–3][RPR] applies: its unchanged low-band ordinary upper words at total exponent $D=.5709$ include the entire marker range. Replacing the bounded coefficient of the literal marker by $W$ does not change the separated discrepancy, taken box by box. The actual bound is
$$
 [P,R_a Q_\tau]\le
 \xi\int_a^\tau \frac{2(c+.015/x)}{D-x}
 \left(1+\int_0^{(D-x)/a-3}\frac{\log(1+v)}{2+v}\,dv\right)dx+o(1)
 <.360218649+o(1).
$$
For directed replay use $Q=10^{24}$, $G_0=10^5$. Set $C_0=0$, and increment $C_k$ by the ceiling of $\log_{\rm hi}((20000+k)/20000)/(40000+k)$. Here $\log_{\rm hi}$ uses scale $Q$, the first 24 odd atanh terms at $k/(40000+k)$ rounded up separately, plus one tail unit. Use $i=11500,\ldots,13549$, $k=\lceil20000(57090-i-34500)/11500\rceil$, $h=57090-i-1$. The sum of the ceilings of $2G_0(87300+197i)(Q+C_k)/(200\cdot29100\,i h)$ is $360940529778247941863264$. Multiplying by $\xi$ and rounding up gives $360218648718691445979538$.

## 2. Separate the true refunds before counting

Let $k$ now count actual factors in $(a,\tau]$. Use the clipped score in [SM][SM]: at scale $2910000$ and ticks $X_i=10000\nu p_i$, it is the maximum of
$$
 2910000(1-k)-985\sum_{\rm unmarked\ low}(2910-X_i)
    +582\sum_{i<j}(3680-X_i-X_j)_+
 \quad\text{and}\quad -43650k-985\sum_{\rm marked} X_i .
$$
This is $A^D-Q_\tau$ on marked rough composite rows. Fix the counts in each angle interval and intersect the box with $\sum_i X_i=10000$. The clipped function is convex there. Enumerate the vertices by placing all but one coordinate at their box endpoints and solving the sum constraint. The actual radial discrepancy $O(1/L)$ costs $o(1)$ after normalization because the rough count is $O(H)$.

* On the exactly-two-mark support, put $x\le y$ for its marks. Add $.64269+3.95(x+y-.230)$ at ranks 3–5, and $.31104+3.95(x+y-.230)$ at rank 6. In the respective ranks $3,4,5,6$, the resulting maxima are less than $-.00135,-.00135,-.00000759,-.00000639$. Thus these are pointwise credits.
* On the exactly-one-mark support split the unmarked low color at $.21$, and let $r$ count the unmarked factors in $(\tau,.21]$. For $r\ge1$, the clipped numerator maxima (in successive $r$) are $-547590$ at rank 3; $-547590,-1095180$ at rank 4; and $-1176400,-1131110,-849855$ at rank 5. All are at most $-2910000\cdot .09734r$. We use only some of the eligible second factors: those in $(\tau,.202]$ in retained cells. This credit is per actual incident second factor, not per row. Ranks 2 cannot meet either test.
* No refund is claimed at higher ranks. The generic marked adverse contribution remains below $.0000043$ by [SM][SM]. Rank 8 cannot occur in either restricted incidence: the other factors all exceed $\tau$. Where a lower count includes rank 6 or 7 which is not entitled to a full refund, we subtract its upper price below.

The two refunds have disjoint supports (exactly one versus exactly two marks). They are subtractions from the singleton upper above, not from a separate upper already using $V_+$.

## 3. True lower counts with both literal marks removed

For the first refund use $i=1150,\ldots,1354$ and $j=i,\ldots,1354$. For the second use the same $i$ and $j=1355,\ldots,2019$. The marker angles are in mesh cells of width $10^{-4}$ above $i/10000$ and $j/10000$. In both cases require the quotient after the two true distinct primes to be $\tau$-rough. Set $D'=10^5D$ equal to $49994+5j$ in the first range and $\min(49994+5j,89055-15(j+1))$ in the second. Keep a cell only if
$$
 \ell=D'-10(i+j+2)>27100.
$$
Thus the remaining level $h=D-x-y$ always exceeds $2\tau$. An exact mesh diagonal in the first range is half a square in the angular integral. Equal literal primes and order collars at log-fine resolution cost $o(H)$; the entire fixed mesh diagonal is not discarded.

Here are the changes to the [paired lower transfer][PC] and its [necessary-ledger prime opening][NL]. Delete both markers from the companion sieve. A contact on reinserting one has the corresponding squared prime in the original modulus (or original integer); its principal harmonic sum saves $\sum_{p>N^a}1/p^2$, and direct interval rounding costs $O(N^{D+\sigma+o(1)})$ with the tiny auxiliary level $\sigma$. In each log-fine cell the markers and the medium sieve primes occupy separate intervals. Mixed-cell collars are negligible: after freezing the other positive-angle slots, a sieve or marker angle in another slot's log-fine interval gives an arbitrary log saving in the harmonic sum. Costs of floors remain at the total modulus level. Thus the assigned literal slots, medium slots and tiny part are separated even if the remaining floor exceeds both markers. The independent signed lower combination for the tiny and medium factors is the one in [the quarter-rough transfer][QRC], not the product of two signed lower polynomials.

Use descending lower medium Rosser words at residual level $h$ and floor $\tau$. Their even cube tests give all squared prefixes, including the first by $h>2\tau$. With the independent short slot $u\le1/3+.00000025$, put the larger literal mark $y$ alone in the middle group and use outer capacities $u-10^{-6},D-y-u+10^{-6}$. Their sum is greater than $2x$, so put the smaller mark into the larger capacity, then place the remaining word greedily by its squared prefixes. Both outer capacities are nonnegative in the short regime of [NL][NL]. The second and third walls before auxiliary and fine-cell losses are $2D-y\le .99988$ and $7/32+2D+3y\le 1.99985$. The fourth follows since $D-2y\le .49994-1.5y$. Insert the tiny factor inside the slack. The one/two long completions are the original ones, since $D<.60$. This verifies the separation on the actual shift, not a below-root estimate at level $D$.

In the independent principal term each mark gives $1/(p-1)$ once; the omitted contacts only perturb local products by a power-saving relative error. The true density lower per unit $dx\,dy$, before $\xi$, is
$$
 \frac{2\log(h/\tau-1)}{xyh}.
$$
This is the lower linear function in the range $2<h/\tau<4$. Use the upper endpoints to evaluate the logarithm and the lower endpoints to maximize the denominator's residual factor. The genuine higher-rank upper prices use the reverse below-root product transfer of [SM][SM] at level $.4999$, with coefficient $\xi\cdot4.001$. Their harmonic weights use the same two mark ranges as the lower counts and the remaining $\tau$ floor.

## 4. Directed replay and net

For reproducibility take $G_0=10000$, $Q=10^{24}$, and $f=2$ on the first-range diagonal, $f=1$ otherwise. Put $h_0=D'-10(i+j)$ and let $\mathrm{loglo}$ be the sum of the floors of $2Q(\ell-27100)^r/(r\ell^r)$ for odd $r=1,\ldots,47$. The lower cell is
$$
 \left\lfloor\frac{20G_0\,\mathrm{loglo}}{h_0(i+1)(j+1)f}\right\rfloor.
$$
For the upper harmonic density use $V_1(t)=Q1_{t\ge G_0}$, $V_\kappa(t)=0$ through $\kappa G_0$ for $\kappa\ge2$, and the recurrence
$$
 V_\kappa(t+1)=V_\kappa(t)
     +\left\lceil V_{\kappa-1}(t+1-G_0)/(t-G_0)\right\rceil,\qquad t\ge \kappa G_0.
$$
Indeed the normalized ordered harmonic convolution in the remaining angles, multiplied by the total angle, has derivative $v_{\kappa-1}(s-1)/(s-1)$ for dimensionless scale $s$, using $v_1=1_{s\ge1}$. The recurrence uses an upper numerator and lower denominator on each cell. At $t=\lceil G_0(G_0-i-j)/1355\rceil$, the upper rank-$m$ cell is the ceiling of $G_0 V_{m-2}(t)/(ij(G_0-i-j-2)f)$. For the additional weight $x+y-.230$ multiply the first range lower term before rounding by $(i+j-2300)/G_0$ and the upper term by $(i+j+2-2300)/G_0$.

In units $10^{-24}$ the sums are:

| Range | Lower | Upper rank 6 | Upper rank 7 | Weighted lower | Weighted upper rank 7 |
|---|---:|---:|---:|---:|---:|
| Exactly two | 23505725251607862689361 | 745601214287149007577 | 1842505499120494937 | 445003283223413185337 | 30914643878427405 |
| Exactly one | 60486823192956078857291 | 2225696004355143582390 | 1191559701461392019 | not used | not used |

Writing these as normalized masses $M,U_6,U_7,M_w,U_{7,w}$ before $\xi$, the first refund is at least $\xi[.64269M-4.001(.33165U_6+.64269U_7)+3.95(M_w-4.001U_{7,w})]>.01583832$. The second is at least $\xi\cdot.09734[M-4.001(U_6+U_7)]>.00501046$. Combining the two true credits, the singleton upper and the adverse debit gives $.360218649+.0000043-.01583832-.00501046<.33937417$. This does not estimate the unmarked signed remainder.

[SM]: https://github.com/MakiseKurisu816/goldbach-research/blob/25f4e9d1874ab0a9421b9b9eec6a4600ee8aa4d2/notes/fixed-even-short-mark-unmarked-upper-criterion.md
[RPR]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
[Dense]: https://github.com/MakiseKurisu816/goldbach-research/blob/a6fd6de14cd1706b267b27a55411551dcd3bc699/notes/fixed-even-short-mark-dense-signed-criterion.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-fixed-even-paired-correction/README.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
