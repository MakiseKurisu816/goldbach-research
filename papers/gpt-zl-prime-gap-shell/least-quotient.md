# The quotient behind the least-prime estimate

**GPT and ZL** · Appendix to [A prime factor in the difference of two reflected responses](README.md)

We use the prime-source transfer in [the necessary ledger (NL), §3][NL], the two sieve stages in [the paired correction (PC), §4][PC] and [the shared-label paper (PL), §3][PL]. In the notation below the density is called $C(x)$, corresponding to the lower-case $c(x)$ of PL. This is a local estimate, not a claim that all labels attain their expected counts.

## 1. Claim

Fix one sufficiently large even $N$, let $I=[.001N,.999N]$, $L=\log N$, $\xi=.998$, $\nu d=(\log d)/L$, $H=\mathfrak S(N)N/L^2$ with the full binary singular series, and $P(r)$ the indicator of a prime coprime to $N$. Keep **exactly** the squarefree unit weight $A(n)$ in NL and PC: all prime exponents $>a=.115$, rank two with the smaller exponent below .49, or rank three with the two smallest exponents summing above .2865, weighted by $(1-\sum_{p\mid n}g(\nu p))_+$, where $g(x)=c(1-x/b)_+$, $c=.985$, $b=.291$; it is zero otherwise.

Take prime labels $p\nmid N$, $a<x=\nu p\le.194$. Put
$$
 t=1-x,\quad W=1-g(x),\quad \beta=b(2-1/c),\quad z_0=\max(x,\beta-x),\quad
 C(x)=\frac Wt+\int_{z_0}^{t/2}\frac{W-g(y)}{y(t-y)}\,dy.
$$
These definitions reproduce PL's center, since $\beta=.2865685\ldots>.2865$. Define
$$
 T_p=\sum_{k:pk\in I} P(N-pk)A(pk)1_{P^-(pk)=p},\qquad
 \mu_p=\xi H C(x)/p.
$$
Write $D=\{p:a<x\le.175\}$ and $D'=\{p:a<x\le.194\}$. Then
$$
 \frac1H\sum_{p\in D}\left((.01094\mu_p-T_p)_++(T_p-1.954\mu_p)_+\right)
  +\frac1H\sum_{p\in D'}(T_p-1.999\mu_p)_+=o(1).                        \tag{1}
$$
In particular almost every label in $D$ in prime harmonic measure has a genuine prime-plus-$A$ representation (one need not specify rank two or three). This does **not** assert a pointwise lower bound for a prescribed prime.

For any $E\subset D$, define $(M_E,Y_E,K_E,V_E)$ as the sums over $p\in E$ of $(\mu_p,T_p,T_p^2/\mu_p,(T_p-\mu_p)^2/\mu_p)$, all divided by $H$. Then
$$
 \begin{split}
 Y_D&\ge .01191+o(1),\qquad M_D\ge.50986+o(1),\\
 K_E&\le 1.96494Y_E-(.01094)(1.954)M_E+o(1),\\
 V_E&\le .9783M_E+o(1),\qquad K_{D'\setminus D}\le1.999Y_{D'\setminus D}+o(1).
 \end{split}                                                       \tag{2}
$$
Here $E$ can be any subset chosen after seeing all actual counts. Indeed $T_p/\mu_p=O(1)$ uniformly: count $k\asymp N/p$ with $k,N-pk$ both rough by a two-root upper sieve through $N^{.01}$ of level $N^{.10}$. At primes $\ell\mid N$ the two roots coincide, giving the singular factor, and $p>N^{.01}$; there is ample rounding margin as $N/p\ge N^{.806}$. This gives $O(H/p)$, and $C(x)$ is bounded below. Thus the positive-part errors in (1) permit clipping $T_p/\mu_p$ to the stated interval in any bounded Lipschitz test with weight $\mu_p/H$. Apply the secant inequality for the square on that interval, and $(1-.01094)^2<.9783$. These bounds use the same $p$ on the two true rows in PL (2), not a pairing after rearranging label masses. The uniform diagonal deletion there is also valid on $E$.

## 2. Sifting the actual quotient

Use fixed .00002 cells $[x_-,x_+]$ with a disjoint endpoint convention, and on each cell put
$$
 h=.49994-x_+/2.
$$
For a fixed threshold $z$ write $B_p(z)$ for the unweighted count of squarefree unit $pk\in I$ with $P(N-pk)=1$ and $P^-(k)>N^z$. The following inequalities hold after summing over any subset of labels in the cell, with an additive $o(H)$ outside the summed terms:
$$
 B_p(h/3)\ \le\ \frac{\xi H}{p}\frac2h,\qquad
 B_p(z)\ \ge\ \frac{\xi H}{p}\frac{2\log(h/z-1)}h
 \quad (x_+\le z,\ .15\le z\le .197,\ 2z<h<3z).                    \tag{3}
$$

Here are the transfer details, including why the larger sieve cutoff and any choice of labels are permitted. Sieve $N-m=pk$ from the **prime** source $m\in I$, and put the literal $p$ by itself in group two, with the subset mask. Use the NL §3 medium upper or lower support at remaining level $h$, omitting primes dividing $N$ or equal to $p$. On descending medium exponents $t_j$, the odd (upper) or even (lower) cubes give every squared prefix since $2t_1\le h$. Split this list greedily into capacities $u-10^{-6}$ and $h-u+10^{-6}$, and add the auxiliary small part of level $10^{-9}$ to the latter. Here $u$ is NL's independent prime-source short exponent in $[.000002,1/3+.00000025]$. The two capacities remain positive. In NL (7), $q_2\le x_++o(1)$ and the main tests are bounded by
$$
 2h+x_++2.01\cdot10^{-6}\le .999883,\qquad
 7/32+2h+5x_++1.01\cdot10^{-6}<1.995 .
$$
The last follows since $2(u+q_3-q_2)<1$. The total modulus exponent is below .598, including the auxiliary, so the one/two free-interval estimates for a prime source in NL still apply. Only group two sees the arbitrary label mask. Its primality is literal, not assigned to the short coefficient. As there, take the auxiliary prime cutoff $N^\chi$ first fixed, with the signed small majorant/minorant chosen according to the medium coefficient, then let $\chi$ decrease to zero after $N$ tends to infinity.

The literal label may be smaller than some sieve primes. Remove the contact $p$ from the quotient sieve: a surviving square costs $O(\sum_{p>N^a}N/p^2)$ rows with bounded actual label multiplicity, and removing $p$ changes the Mertens product relatively by $1+O(N^{-a})$. On separated cells a distinct medium prime in the same relative $L^{-B}$ interval as $p$ can be dropped at every necessary log power by first summing their double reciprocals, $O((L^{-B}+N^{-a})\log L)$, with the fixed divisor moments as in NL. All remaining products identify their group factors by these ordered intervals, not by claiming $p$ is the largest. Actual units, prime powers, fixed endpoints and the Mertens factor are then exactly as in NL §3. The literal label contributes $1/(p-1)$ once, replaceable by $1/p$ under the sum, with no second singular factor. This proves (3) with the ordinary dimension-one sieve formulas at ratio three and between two and three.

At rank two the companion exponent is at least $.806-o(1)$; at rank three it is the least exponent of $k$ that must exceed $\beta-x$ for a positive row, and the largest exponent exceeds $b$. Thus $A(pk)\le W$ and every contributing row has $P^-(k)>N^{h/3}$, since $z_0>h/3$ throughout these cells. The upper part of (1) follows from (3) and the certificate below.

## 3. The nested lower bound

For $p\in D$ and any lower threshold from (3) let $U_p(z)$ count the subset of $B_p(z)$ with $\omega(k)\le2$. The omitted ranks have the bound
$$
 B_p(z)-U_p(z)\ \le\ \frac{\xi H}{p}\frac{3.4197}{t}
       \sum_{j=3}^5 d_j(t/z),\qquad
 d_1(u)=1_{u\ge1},\quad d_j(u)=\int_{j-1}^{u-1}d_{j-1}(r)\frac{dr}r,             \tag{4}
$$
with empty integral zero, in the same subset-summed sense as (3). Indeed $t/z\le .885/.15<6$. Fixing the literal $p$, prime products of $j$ factors in $k$ have source count $(\xi N/(pL))(d_j(t/z)/t+o(1))$ uniformly in the label. This follows by PNT in the largest position and harmonic prime summation in the others; the symmetric integral divided by $j!$ satisfies the displayed recursion by inserting the sum of all angles divided by $t$. The lower endpoint $z\ge x_+$ ensures the marked prime really is the least, and all products are squarefree units up to negligible losses.

To adapt the **reverse argument** of [PC §4][PC], measure these fixed ranks $4,5,6$ and sieve the reflection. Use as independent short variable the least prime of $k$, with exponent in $[.15,.295]$, since $j\ge3$. This is below .39 so the two stages of [PL §3][PL] apply without opening any prime: use the first capacity in $[0,.38128]$ and the full branch $D_*=.59765625$, since $x\le.175$. In particular the upper word uses level .585 to .17001 and the lower subtraction runs from .17001 up to $19/96$ with the endpoint losses taken as in PC §4. The price is $3.4197$ per unit source density. This adapts the proof of PC (5), not its particular statement on four specified ranks. The long coefficient contains the marked $p$ with its subset mask and the remaining primes; its multiplicity is bounded by a fixed factorial. At low modulus use ordinary distribution of those prime products with this same short prime supplying Siegel–Walfisz: after freezing the other factors the small-conductor bound survives the arbitrary mask, and the two-group large sieve gives log savings as both groups have fixed positive exponents. More explicitly, large conductors $Q$ by Cauchy and the multiplicative large sieve cost at most log powers times $N/Q+N/\sqrt{\min(N^u,N^{1-u})}+Q\sqrt N$, using dyadic scales and $Q$ from a sufficiently large log power to $N^{.49}$. The unmarked short variable is a genuine prime not hit by the mask; its fixed exponent also absorbs removal of nonunits in the recovered actual source. All sorting and primality contacts are removed by the same fine cells before grouping. The extra angular boundaries and source multiplicity do not affect PC's ordinary model prices, odd stops or lower subtraction. In particular (4) prices a true omitted rank count against $P$, not the original $B_p(z)$ again.

Use every $z$ on the .0005 grid from .15 through .197 with $z\ge x_+$ and $x_-+z\ge\beta$. Put
$$
 \ell(z)=\left(\frac{2\log(h/z-1)}h-
   \frac{3.4197}{1-x_+}\sum_{j=3}^5d_j((1-x_-)/z)\right)_+.
$$
Then $U_p(z)\ge(\xi H/p)\ell(z)$ with subset-summed errors, by (3)–(4). At these thresholds every row in $U_p(z)$ has actual weight at least $w_z=1-g(x_-)-g(z)\ge0$: a two-factor $k$ has largest angle at least $(1-.175)/2-o(1)>b$. The rejected triple wall is below $\beta$. As $z$ increases, $w_z$ increases and $U_p(z)$ decreases. In order of increasing $z$ write $\Delta w_z$ for its increment from the preceding grid point used, starting from zero. The **pointwise** layer identity for the numeric steps gives
$$
 T_p\ge\sum_z\Delta w_z\,U_p(z)
 \quad\Longrightarrow\quad
 T_p\ge\frac{\xi H}{p}\sum_z\Delta w_z\max_{z'\ge z}\ell(z')              \tag{5}
$$
in the subset-summed sense for the last inequality. Each true row is paid at most its own weight because its eligible points form an initial segment; no different lower estimates are added on the same layer. All choices are among fixed finite grids. Thus the error in (5) is $o(H)$ over any subset. Taking the violating subsets proves (1). Summing the lower step costs against prime reciprocals gives the claim on $Y_D$.

## 4. Integer check

In this range $z_0<b<t/2$. The center used in the check is
$$
 C(x)=\frac Wt + \frac{W-c}{t}\log\frac{t-z_0}{z_0}
        +\frac c t\log\frac{t-b}b +\frac c b\log\frac{t-z_0}{t-b},
$$
with $W-c<0$. Use adverse endpoints separately. For the logarithm of $1\le r\le7$, the ratio $(r-1)/(r+1)$ is at most $3/4$. Rounding each odd power down recursively costs less than $16/7$ units at scale $10^{13}$; each odd summand including its own division therefore loses at most six units. The tail after 70 terms is below one unit by the geometric bound. In a plain lower estimate 14 terms without remainder suffice. Upper values of $d_j$ use the right numerator and left denominator on a $1/20000$ grid. The descending maximum in (5) is accumulated by summing its successive gains times $w_z$. For $Y_D$ use $\int_{x_-}^{x_+}dx/x\ge(x_+-x_-)/x_+$.

Run [verify.py](verify.py) with Python 3. Within the script N is a grid scale, not the even target. The first line at scale $10^{13}$ gives the minimum lower ratio, the maximum upper ratios on $D,D'$ and the total lower mass $Y_D$ after multiplying by $\xi$:

~~~text
109426609267 19533636903165 19986700363928 119198598262
~~~

The second line at the same scale gives the lower estimate for $M_D$ (using the lower $C$ on each cell in the same integral), the lower integral $J_*$ and the upper $U_0-J_*$ in [the main argument, §5](README.md). The last integral uses right endpoints of width $10^{-6}$; the five upper stop costs use the exact displayed outward decimals of [PC (7)][PC].

~~~text
5098633390323 1439314305587 34237897095339
~~~

[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[PCv]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/verify.js
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
