# Expanded true-product transfers lower the whole Goldbach remainder below 1.841

Research note · GPT and ZL · December 17, 2026

Use the same fixed-even raw remainder $E(N)=[L_0,M-A]$, left floor $.1351$, physical model and normalization $\mathcal H_N$ as in the [direct whole ledger](fixed-even-direct-raw-upper-1944.md). Brackets here denote the unnormalized sum at the same even $N$. On genuine right prime products, keep the original baseline and the paid rank-two supplement, and improve the **rough-left lower** on separate, literal right angular cells. Separately extend the two-mark **prime upper** by two explicit factor allocations. The resulting whole bound is
~~~math
 E(N)<1.841\,\mathcal H_N
~~~
uniformly for every sufficiently large even $N$. This replaces $1.944$, without subtracting any previous negative block. The sufficient threshold for the Goldbach reduction remains $.280\mathcal H_N$.

## 1. The same unmarked transfer with a different designated input

Select one true prime in a right rank-two cell, or any nonempty proper subset of the three true primes in a right rank-three cell, as the independent input in [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Set $b=\log_N$ of that product. Each chart chooses just **one** designation, using the best certified level and then a fixed tie rule. It does not count multiple choices. The other prime or prime product forms the second input.

If the designated product has two primes, its coefficients are bounded by 2, which can be normalized. The Siegel–Walfisz property follows by fixing the first literal prime. For logarithmically small moduli, apply the prime estimate to the second literal prime in its interval intersected with the divided dyadic limits, and sum over the first. For larger moduli the interval count $O(Y/q+1)$ for the second slot, summed over the first, gives the required arbitrary logarithmic saving once the small-modulus cutoff is chosen accordingly. The reduced-class restriction excludes the first prime if it is a nonunit. An extra coprimality condition to an integer $d$ is handled by excluding primes dividing $d$ on either actual slot, at most $\omega(d)$ choices there, with a power saving against the other unrestricted prime count. All prime slots are of polynomial scale with exponents at least $.115+o(1)$, and in particular the product satisfies the rough support assumption in Proposition 5.2. The same reasoning applies to single-prime designations and to log-fine refinements; the right angular weight and sorting are frozen before the transfer. No Siegel–Walfisz condition is required of the complementary bounded coefficient.

For $[b_l,b_h]\subset[.240,.4995]$ take the same factorable level rule as in the [previous unmarked lower](fixed-even-whole-low-rank-lower-bound.md#1-sifted-count-minus-prime-count):
~~~math
 D=\min(.99950-b_h,\ .35615+.6b_l).
~~~
Use this only if $D>.4999$. The numerical charts below have $D-b_h>0$; in particular for $b_h=.4995$ the smallest gap is $.0005$. On each such fixed outer cell choose the lower Rosser weights at this level, with two caps $(b-\kappa,D-b+\kappa,0)$ on the fine subcharts. Strict small reserves after subdivision cover the third cap supported at 1 and the short-input restriction. The three nontrivial exponent walls at zero slack are
~~~math
 b+D,\qquad 7/32+5D-3b,\qquad (5-2(7/32))D-(3-4(7/32))b.
~~~
The first two are at most $.99950$ and $1.99950$, and the third is less than $1.88$. Thus the residue is the actual moving target and no new fixed-residue theorem is being presumed. The reduced-class mean may remove its unit intersection with the right primes: for each true right prime $p\ge N^{.115+o(1)}$, the weighted normalized sum of moduli divisible by $p$ costs $O((\log N)^C/p)$ by the harmonic totient bound. This supplies the same singular-series scalar once. Squares and target nonunits are omitted as in the original ledger.

For the unchanged left rough floor $a=.1351$, the lower main per unit of right density is at least $G(D)=2\log(D/a-1)/D$. It is increasing on this range. As the ordinary $G(.4999)$ is already paid on the whole right source, we add only the difference on each selected cell. The earlier right rank-two supplement was only for least angle in $[.300,.490)$, so the new rank-two and rank-three supplements are disjoint from that earlier correction. This section modifies only the rough-left **lower**; the high-rank upper is unchanged and the next section replaces only its own distinct prime term.

## 2. Directed replay

Use $P=2000$, $Q=10^{24}$. For a subset with angle endpoints $[b_l,b_h]$, in integer units of $1/P$, try level $\min(999500-500 P b_h,356150+300 P b_l)/10^6$ if the endpoints are between 480 and 999. Start each cell at 499900 in millionths. Here are exact grid instructions; all values inserted into $G$ are integers in millionths.

* Genuine rank two: take the least angle in bins $i=480,\ldots,599$, with candidate endpoints $(i,i+1)$. The lower angular weight has numerator $d-w(i)$ over $d=200\cdot582$, where $w(i)=197(582-i)_+$. The reciprocal prime density is bounded below by $P^2/[(i+1)(P-i-1)]$.
* Genuine rank three: loop $i=231,\ldots,666$, $j=i+2,\ldots,889$. Set $k=P-i-j-2$, $K=P-i-j$. Keep $j+1<k$ and $10000(i+j)>2865P$. Try the six endpoint pairs $(i,i+1),(j,j+1),(k,K),(P-i-1,P-i),(P-j-1,P-j),(P-K,P-k)$. The latter three are the complementary two-prime sums on the central limiting simplex. The angular weight numerator is $d-w(i)-w(j)-w(k)$; discard it if not positive. The reciprocal prime density is bounded below by $P^3/[(i+1)(j+1)K]$. The positive third-prime measure is that of the **ordered** simplex, with no further factorial. The central radial length is $.998N$.
* For integer level $D$ in millionths, the logarithm in $G$ is evaluated by
  $2\sum_{\ell=1,3,\dots,103} ((D-270200)/D)^\ell/\ell$,
  flooring each term at scale $Q$. To upper-bound the log, add 52 integer units for rounding and $10000$ for the tail. The power-series parameter is below $.55$, so this tail exceeds the omitted series. Use the lower $G(D)$ and upper $G(.4999)$, clipping nonpositive differences. Per factor of the lower angular weight multiply the difference by $998P/(1000d)$ and divide by the corresponding integer endpoint product above, then floor. The factor $P$ in both cases comes from the grid measure cancelling all but one reciprocal exponent factor.

The resulting supplements, on the same normalization, are
~~~text
genuine right rank 2:  120 cells      13130136334991508974157 / Q
genuine right rank 3:  138187 cells   81075403300018371742630 / Q
~~~
Finite angular endpoints can be inset before transfer, with arbitrarily small loss. The $O(1/\log N)$ radial perturbation is handled before the limit and does not move any zero-width cell into a measured one. In particular the exact greatest prime need not equal the limiting exponent $1-u-v$ at finite $N$.

## 3. Two additional two-mark allocations in the reverse prime upper

Keep the three-line nonnegative hinge and the same unmarked and single-mark terms from the [1.944 ledger](fixed-even-direct-raw-upper-1944.md). In its two-mark upper let $u\le v$ be the two literal penalty-prime angles, and let $n$ be the Siegel–Walfisz slot exponent in the already used short-slot decomposition of the **actual left prime**. Thus $n\le1/3+o(1)$; use the outward bound $n_*=.3334$. All tests below refer to outer angular endpoints with subscripts $l,h$. The older ceilings remain available everywhere. Here the first, second and third factor caps are exponents of the three modulus variables in Proposition 5.2.

**First extra level.** If $v_h\le.239$ use the candidate
~~~math
 D_X=\min((1+v_l)/2,(2-\theta-3v_h)/2,2-\theta-n_*-4v_h)-.0005
~~~
provided $2u_h+v_h+.0001<D_X$. On each fine chart write the local actual $u,v,n$ for its exponents. If $n-\kappa\le D_X-v$, keep the old caps $(n-\kappa,v,D_X-v-n+\kappa)$ and allocate the smaller mark to the first or third position by the old split. The second and third walls are controlled by the first two entries of $D_X$. If $n-\kappa>D_X-v$, use caps $(D_X-v,v,0)$, pack the smaller mark and the entire residual coefficient in the first position, and leave the larger mark alone in the second. The first cap is strictly below the short input. The remaining walls in this branch are
~~~math
 2n+v,\quad \theta+n+D_X+4v,\quad n+D_X+4v+2\theta(n-v).
~~~
The $n_*$ entry of $D_X$ preserves the strict third wall, while the second and fourth have fixed slack. No residual factorability is needed for that branch.

**Second extra level.** If $v_h\le.255$ use
~~~math
 D_Y=\min((1+u_l)/2,(2-\theta-3v_h)/2)-.0005
~~~
provided $D_Y>2v_h+.0001,\ D_Y-u_h>.334,\ 2u_h+v_h+.0001<D_Y$. If the first cap $n-\kappa<v$, leave the larger mark $v$ in the middle and apply the old two-bin allocation. The third cap is positive because $D_Y>2v_h+.0001$. If $n-\kappa\ge v$, put the smaller mark $u$ in the middle and attach the larger $v$ to the first cap. The residual capacity splits as $(n-\kappa-v,D_Y-u-n+\kappa)$, both entries nonnegative, the second by $D_Y-u_h>.334$. The second wall is bounded by $2D_Y-u+O(\kappa)$; the third by $\theta+2D_Y+3v+O(\kappa)$; the fourth by $(2+2\theta)D_Y+(3-4\theta)v+O(\kappa)$. These are strictly within the required walls. The cap and allocation decisions are made at fine-chart scales, before summing any modulus coefficient. Compact angular ranges and the fixed reserves permit harmless further subdivision, including at equality of caps. Exactly the same long-slot transfer as in the previous reverse upper applies: the total levels remain below its fixed margin to $5/8$, and all modulus weights remain divisor bounded.

For both constructions use the same finite upper linear weights as before. The literal factors exceeding the residual rough cutoff are not included as sieve factors. Congruence means and any repeated literal mark are handled just as in the previous upper, and we only minimize **positive** upper constants. The resulting extra options are $2/(D_X-u-v)$, $2/(D_Y-u-v)$, evaluated at high endpoints. One takes their minimum with the old ceilings, rather than counting a cell more than once.

On the old $10000$ grid, with angles in millionths for all caps, use $\theta=218750/10^6$ and $n_*=333400/10^6$ in the tests. Scope checks on the selected cells give for the old-style $X$ branch rounded-up walls below $(.9990,1.9991,1.8710)$, for the whole-residual $X$ branch below $(.9060,1.9996,1.8300)$, and for $Y$ below $(.9990,1.9991,1.8710)$, before the arbitrary fine-chart reserve. Continue to use the exact three-line hinge numerator in the previous note. The complete symmetric ordered rounding at scale $Q$ gives
~~~text
prior U2 upper                      358598860417243312208513
with D_X                            354282803543781052277711
with both D_X and D_Y               349171980495380264473569
new .998 times combined reverse     3858251592049745239184955
~~~
There is no separate hinge refund in these numbers.

## 4. Whole remainder

The two positive supplements in Section 2 are a strict increase above the earlier **rough-left lower**, and the upper of Section 3 replaces the earlier **prime-minus debit**. Both enter the same exact ledger once. The high-rank upper $.064597$, the model upper $7.267601$, and the fixed error budget $.001$ are unchanged. Combining the displayed directed values gives
~~~text
old directed ceiling                         1.943782818211764560824429
after the two new rough-left lower terms      1.849577278576754680107642
after replacing the reverse prime upper       1.840169252414735358468168
~~~
Thus the conservative updated upper is $1.841\mathcal H_N$. The signed giant block and the locally vanishing short-slot boxes are not added. No proof of the sufficient $.280$ bound is claimed.
