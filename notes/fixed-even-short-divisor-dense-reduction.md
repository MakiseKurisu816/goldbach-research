# Removing high ranks and short subset grids from the dense phase

**GPT and ZL** · 17 December 2026 · research note

Use the same fixed even target, center, short floor $\tau=.1355$, and normalization as [the dense reduction][Dense]. There is a reduced signed phase $Z_{2:4}$, on ranks 2–4 only, such that
$$
 [P,R_\tau A^D]\le 2.814227+Z_{2:4}/H+O(e^{-D_g})+o(1).
$$
The rank-two selection is unchanged; on ranks three and four the new phase also removes all literal short-subset grids specified below. With [the two marked refunds][Refunds], $Z_{2:4}\le .0963H+o(H)$ would suffice for binary Goldbach for sufficiently large even targets. **No such upper on the signed phase is proved here.**

## 1. Pay ranks five through seven in the original count

Put $a_0=\tau$, $b=.291$, $c=.985/b$. Let $M_j$ be the angular mass of $V_+$ in rank $j$, over the ordered simplex at total angle one. By [the product-source upper transfer, Appendix A.1, Remaining ranks][PL], any bounded nonnegative piecewise Lipschitz angular weight on ranks four through eight (floor at least $.115$) has actual prime-reflection price at most $\xi\cdot3.4197$ times its angular mass. In these ranks the smallest measured prime supplies the short slot, of angle at most $.25+o(1)$. Use the transfer with just the actual ranks five through seven.

**Rank five.** There are at most two angles above $b$. With none, the convex maximum on the box simplex is at a permutation of $(b,b,.147,a_0,a_0)$, and $V<0$. With one high angle $z$, write the sum of the four low angles as $4a_0+d$, so $0\le d\le .167$, $z=.458-d$. The high angle enters no pair correction. The convex maximum at fixed $d$ is obtained by filling one low coordinate to its cap before the next: $(a_0,a_0,a_0,a_0+d)$ up to $d=.1555$, and $(a_0,a_0,b,a_0+d-.1555)$ thereafter. Its slopes on the intervals cut at $.097,.1555$ are $c-6,c,c-4$. By direct rational evaluation it is positive only for $d<.02242$ or $.1546<d<.1604$, with respective maxima below $.058606,.002955$. In the first interval $z>.4355$, in the second $z\ge b$. Include the symmetry factor $5/5!$; the resulting angular upper is
$$
 \frac{.058606\, .02242^4/(24\cdot.4355)
       +.002955\, .0058\, .1604^3/(6 b)}
      {24a_0^4}<.000005182209.
$$
With two high angles there are three low angles, of total $\le.418$. Their pairs all contribute; $V=.253+(c-4)\sum_{\rm low}x_i<.002955$. The excess above the five lower endpoints is $.0115$, so this angular mass is at most $.002955\, .0115^4/(24\cdot12\,b^2 a_0^3)<.000000000852$.

**Rank six.** With all angles below $b$, write $u_i=x_i-a_0$, $\sum u_i=.187$. Then $V=-.4851202749\ldots+2\sum_{i<j}(u_i+u_j-.097)_+$. If all $u_i\le.135$, the convex maximum at a permutation of $(.135,.052,0,0,0,0)$ is negative. Thus positive mass has a unique maximum angle $>.2705$, also true if one angle is above $b$. Two above $b$ are impossible. With none above $b$, the unrestricted convex maximum at a permutation of $(b,.167,a_0,a_0,a_0,a_0)$ is below $.163$; with one above $b$ the five low-low pairs give $V=3.435+(c-8)\sum_{\rm low}x_i<.309$. The remaining five excesses total less than $.052$. The angular upper is $.309\, .052^5/(120^2\cdot.2705\, a_0^5)<.000000661$.

**Rank seven.** All deductions and pair terms are active and $V=.945879725\ldots$. The angular upper is $.946\, .0515^6/(7!6!a_0^7)<.000000006$.

Together $M_5+M_6+M_7<.00000585$. Thus the actual contribution of these ranks is below $.000020+o(1)$. For the new phase start with the ranks 2–4 source itself, and add this genuine price once. Do not add a high-rank model term or leave those ranks in the residual phase.

## 2. A smaller dense phase, without a new arithmetic charge

Fix $\epsilon>0$. On a rank-three or rank-four literal product consider each proper, nonempty subset of the actual primes whose product is $s\le N^{1/2-\epsilon}$. Remove its relative-denominator-one hard window in the original coordinate, of half-width $L^A/N$. Only primitive centers $j/s$ need be listed, since all divisors of $s$ are also eligible. Distinct primitive centers for these short products are separated by at least $N^{-1+2\epsilon}$, so the windows are disjoint for large $N$. Keep collars above the short-product cutoff in the residual. These deletions only concern ranks three and four and do not use the rank-two long-grid overlap.

For the proof, the primitive grid of $s$ is the signed sum over $d\mid s$ of the full grids of $d$ with coefficient $\mu(s/d)$, at the **same** width in the original coordinate. Keep the original mask selecting $s$ in each summand. For fixed rank use finitely many subset patterns in the ordered literal slots, also for the sub-subset $d$. Open the product $d$ into its actual slots (there are boundedly many reconstructions), then keep all cofactor slots discrete except for one actual prime. If the product of the additional frozen cofactor slots is $B$, the smooth prime density is
$$
 b_d(x)=\sum_B\frac{w_{d,B}(x/B)}{B\log(x/B)}
$$
on the resulting cofactor intervals. The weights have bounded variation in the last prime: angular order and subset-size cuts are interval cuts, the original physical cut is an interval, and $V_+$ is Lipschitz on each bounded angular cell. Uniformly $\sum_B 1/B=O_{\tau}(1)$, so $\|b_d\|_\infty+\mathrm{TV}(b_d)=O(1/L)$. The true last prime is polynomially large. Prime PNT and summation by parts give prefix discrepancy $O_M((N/d)L^{-M})$ from the integer samples of this density, for any fixed $M$. The original condition on $s$ stays in the interval or coefficient of the last slot; no extra divisor is presumed independent.

The cyclic projection argument of [Hard][Hard] at relative zero applies to the unit $d\bmod q$ exactly as for a single literal factor, with relative width $dL^A/N$ and scale $V_d=N/d$. For $d>1$, its prime factors are at least $N^\tau$, so $V_d/q$ is power-small. Sum the prefix and complementary-kernel errors using $\sum_d V_d=O_\tau(N)$ for each fixed pattern and at most $O(L^C)$ actual left positions per cyclic residue. The replacement probe is $U(n)=\sum_{d\mid n} b_d(n/d)$ with the stated pattern coefficients. It is $O(1/L)$ pointwise, since only bounded subsets of polynomially large primes can divide any $n$ in the interval. Its ordinary continuum is $f_U(x)=\sum_d b_d(x/d)/d$, of supremum and variation $O(1/L)$. At a nonzero reduced ordinary log rational the cofactor's integer residue mean vanishes, since each $d$ is a unit at its denominator; completing periods and applying summation by parts costs at most a log power per $d$. The number of $d$ is below $N^{1/2}$, negligible for the required log savings. The ordinary minor-arc log saving for the left prime transform, Plancherel, and this continuum give the same offzero $\ell^1$ calibration as in [Dense][Dense]. The calibrated raw phase is the genuine $C(P,U)(N)$ minus its continuum $\Gamma(N)$, up to $o(H)$. Using full-grid $q$ sampling here does not replace the fixed center by an average.

On the actual center apply ordinary prime Bombieri–Vinogradov to $m\equiv N\bmod d$ with maximal endpoints, then partial summation by $b_d$. The continuum density has $1/d$ in place of $1/\varphi(d)$; their ratio is $1+O_\tau(N^{-\tau})$ here. The signed center is therefore $o(H)$. Since $d$ is rough, nonzero ordinary log centers and its nonzero grid centers are disjoint by spacing. The common ordinary zero window contributes $o(H)$: for the $d=1$ true product source the same reserved-prime PNT gives ordinary Fourier decay $O((N/L)/(1+N|\alpha|))$ plus arbitrarily log-small errors there, as it does for the left prime source. At sampled $a\ne0$, summing the product of these two bounds gives $O(q^2/L^2)$ per $q$ for the zero window, hence $O(Q/L^2)=o(H)$ after normalization; log errors are negligible since the window has only polylogarithmically many sampled points per modulus. This handles both the inherited intersection and the empty sub-subset $d=1$. The exact finite inclusion–exclusion now deletes the primitive subset windows without a charge or a double subtraction.

## 3. Outward constant and conditional target

In the rank-two giant budget of [Dense][Dense] take $t=4.53$ instead of $4.525$. Use the same directed mesh $10^{-5}$ with split $.709$: for cell $i$ use $j=i+1$ when $i<70900$ and $j=i$ otherwise, and the cap $\min(2/(100000-i-1),4/i)$ including cell width. The half-budget term plus upper rectangles, rounded upward termwise at $10^{-18}$, gives $2341881381227276083$ at that scale, below $2.341881383$. With the log formula in [Dense][Dense], $1.5761793309<M_2<1.5761793310$ (atanh through degree 65, tail bounded by $2|z|^{67}/[67(1-z^2)]$ for each log with $z=(r-1)/(r+1)$). Retain its directed $M_3<.622715965959408$, $M_4<.040873595473512$.

The known terms are bounded above by
$$
 .998\left(1.5761793310+.622715965959408+.040873595473512
       +\frac{2.341881383-1.5761793309}{1.32}\right)+.000020
 <2.814227 .
$$
The singular-series lower $1.32$ is from [Dense][Dense], and the numerator of the upper correction is positive. With inherited allowance $.0001$, $2.814227+.0963+.0001<2.91068$. The criterion is a relaxation of the required bound and a reduction of its scope; it is not an achieved signed upper, or a prime-pair lower bound.

## 4. Use unused giant-factor capacity for a rank-three window

There is a further reduced phase $\widetilde Z_{2:4}$, for which
$$
 [P,R_\tau A^D]\le 2.767416+\widetilde Z_{2:4}/H+O(e^{-D_g})+o(1).
$$
This uses the **same** log-budget measure $\mu_N$ as [Dense][Dense], not a second copy of its mass. Consequently the sufficient upper on this further reduced phase is $.1431H+o(H)$. It is still unproved.

For a literal rank-three giant $r>\sqrt N$ set $s=1-\nu r$. Use its hard relative-zero grid with a multiplier $\lambda(s)\in[0,1]$ specified below. The other two true factors give the angular cofactor density $J(s)/L$ to leading order, with
$$
 J(s)=\int_\tau^{s/2}\frac{V_3(x,s-x,1-s)_+}{x(s-x)}\,dx .
$$
This follows by reserving a true prime in the cofactor as in §2, then integrating the other true prime by PNT in the density. In the hard projection first use the discrete frozen-slot density, with the same prefix and variation bounds; the leading continuum is used only for the final angular price. On the central radial range the replacement changes the leading density by $o(1/L)$ uniformly in fixed inset cells. Endpoint collars at $r=\sqrt N$ and the selected angle boundary cost vanishing angular measure and are controlled by the same physical caps. After calibration the signed grid is the actual selected probe $U_{3,\lambda}$ minus its continuum $\xi H_0\int\lambda(s)J(s)/(1-s)\,ds$, plus $o(H)$. Here the switched cofactor is again an **integer**, not a product being counted as true primes.

On rank three, the chosen giant primitive grid has negligible overlap with any singleton short grid by spacing: the least common denominator is at most $N^{1-\tau}$. The short pair-subset grid overlapping the giant can only be the product of the other two literal primes. Its cost is $o(H)$ by the [hard overlap count][Hard]: for $d$ this pair product in a dyadic interval at scale $D$, and a primitive center $j/d$, the determinant $jr-kd$ is log-sized. Fixing $d,j$ and the determinant puts $r$ in one residue class modulo $d$, with $O(N/D^2)$ candidates since $D\ll N^{1/2-\epsilon}$. The factorization of $d$ has bounded multiplicity. The additive-large-sieve sum of left maxima in absolute value is $O(ND L^{O(1)})$, with the same $O(Q L^{A-C})$ possible samples for each center. After division by $\sum_q q$ this overlap costs $O((N/D)L^{O(1)})=o(H)$. The inherited nonzero log centers are also separated, and the shared zero window has the negligible estimate of §2. Rank-two and rank-four contributions are separate actual summands. Thus the giant windows can all be deleted exactly once.

On $.33\le s\le.5$ let $t=4.53$ and
$$
 \lambda(s)=\frac{(1-s)(t-1/[s(1-s)])}{J(s)};
$$
take it zero elsewhere. The numerator is nonnegative. To check $\lambda\le1$, on this range $V_3$ is independent of $x$ while $s\le .4265$. Its value is $-.234+(403/291)s$ up to $.368$, then $-.970+(985/291)s$. For larger $s$, it is at least $.015+(985/291)\tau$. Thus on $[.33,.35],[.35,.4],[.4,.5]$, respective lower bounds for $V_3$ are $.22,.25,.38$. The integral gives $J(s)/(1-s)\ge 4v\log((s-\tau)/\tau)$ with $v$ the corresponding lower bound. The logarithms exceed $.35,.45,.66$ respectively, whereas the maxima of $t-1/[s(1-s)]$ are less than $.135,.364,.531$. These inequalities give the claim throughout.

On the selected band the rank-two score of [Dense][Dense] is exactly $g(1-s)=1/[s(1-s)]$; the two scores $g+\lambda J/(1-s)$ sum to $t$. Off the band the score is unchanged. Hence its positive-part excess above $t$ is unchanged everywhere. The same directed upper $2.341881383\,\xi H_0$ applies to $U_2+U_{3,\lambda}$, because both are bounded using the same measure on the very same literal giants. But the additional continuum subtracted in this calibration, before $\xi H_0$, is
$$
 \int_{.33}^{.5}\left(t-\frac{1}{s(1-s)}\right)\,ds
     =.17t+\log(33/67)>.0619149420 .
$$
This is a reduction of the known positive constant, not an upper on the remaining Fourier sum. Inserting the subtraction **inside** the numerator divided by $\mathfrak S(N)$ in §3 (the resulting upper numerator is still positive), gives the asserted $2.767416$. Finally $2.767416+.1431+.0001<2.91068$.

[Dense]: https://github.com/MakiseKurisu816/goldbach-research/blob/a6fd6de14cd1706b267b27a55411551dcd3bc699/notes/fixed-even-short-mark-dense-signed-criterion.md
[Refunds]: https://github.com/MakiseKurisu816/goldbach-research/blob/46811ad595bbbc78e12d287ca84d454c4545c2ae/notes/fixed-even-short-mark-disjoint-refunds.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[Hard]: https://github.com/MakiseKurisu816/goldbach-research/blob/d465261ebe9500e4c359327ab0abcf4a99dec548/notes/fixed-even-hard-giant-factor-moving-grid.md
