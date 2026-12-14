# The full four-middle-prime terminal cover

This application depends on the [preserved-congruence lift](preserved-congruence-lift.md) (PC). We apply it to exactly the further retained region of [OS §6](terminal-overshoot-shapes.md), using [the HB overshoot note](terminal-hb-overshoot.md) (HB) for the prime-slot opening, [AA](adaptive-angular-cutoff.md) for the signed scalar and both true roughness cuts. The argument below is a covering proof over **all** relevant elementary boxes, not just the example of nine equal factors.

## 1. Two precise deletions

Use OS's fixed-even-target orientation $`m\in J_+,\ n=N-m\in J_-`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, $`\nu=\log_N`$, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`D=B/N^\delta`$, $`\delta=\eta^{.999}`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$. The limit is first N at fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$. Write $`G_i`$ for the same bin test with $`m=p_1p_2p_3`$ a triple of distinct primes, $`G_i=-2`$, and

~~~math
 u_j=\nu p_j,\quad u_1<u_2<u_3=.5-\gamma,\quad
     \gamma>25/224,\qquad l_1\le .5-u_1\le l_1+\theta.
~~~
Keep the original $`\mu^2(n)1_{P^-n>Y}`$ test, and each signed divisor occurrence $`D<d\le B,\ d\mid n`$ with **all** the old absences, endpoint exclusions and OS (5a). Consider either of the following families separately:

1. The full remaining $`(|M|,|L|)=(4,0)`$ branch.
2. The remaining $`(2,1)`$ branch with $`w\ge k_1`$, $`.104\le x\le .125`$, excluding any occurrences already removed by HB (1).

Here x is the smallest middle exponent. Write y for the second and t for the largest (so $`t=y`$ for the second family), $`w=x+y`$. Let $`E_i(n)`$ denote the sum of $`\mu(d)`$ on the corresponding occurrences, including the actual n test. For **each** family

~~~math
                   \sum_i\frac1H\left|\sum_{m+n=N}G_i(m)E_i(n)\right|
                           \ll_{\rm ls}\eta^{.599}.                    \tag{1}
~~~
Thus the four-middle-prime overshoot is removed in the signed sum. Combining the second assertion with HB (1) also removes the $`w\ge k_1,\ x\le .125`$ part of the two-middle-prime overshoot: when $`x<.104`$, $`8x+y<.832+1/6<1-100\theta`$ eventually. The cases with $`w<k_1`$ or $`x>.125`$ not already covered, and the regular branch, are **not** settled here.

## 2. Geometric preliminaries and thin sets

For family 1, OS §6 gives $`w\ge k_1`$ and $`x>.105`$; $`4x<.5`$ by ordering. In both cases

~~~math
 \begin{gathered}
 .104\le x\le.125,\qquad x<y\le t<\alpha<1/6-30\theta,\qquad
          t\le\gamma+11\theta,\qquad 2x+y>2l_1-10\theta,\\
 u_1>.5-x-y/2-6\theta>.2916,\qquad
                u_3\le1-2u_1<2x+y+12\theta .                        \tag{2}
 \end{gathered}
~~~
Here $`\alpha=a-\nu f`$ and f is OS's entire lower part of d, with $`a`$ the upper bin endpoint plus $`10\theta`$. The absolute constants in (2) hold for sufficiently small $`\eta`$.

In family 1 omit $`t-x\le100\theta`$. In family 2 omit only the set

~~~math
 t-x\le100\theta,\qquad
   \big(2x+y-2l_1\le1000\theta\ \text{or}\ \inf I_i-x\le1000\theta\ \text{or}\ x\ge.125-1000\theta\big),       \tag{3}
~~~
where $`I_i`$ denotes the original $`\gamma`$ coordinate of the refined bin. Each omission costs $`O_{\rm ls}(\delta\theta^2/\sigma^2)=O_{\rm ls}(\eta^{.8})`$ in normalized absolute weight. Here and below the same thin omissions can be paid again on the harmonic scalar if necessary.

For details use the true two-root bound of AA §4 with one prime $`p_j`$ of m and d fixed; the normalized cost is $`\ll 1/(p_j d\sigma)`$ up to the negligible rounding and common-prime exceptions. In family 1 use $`p_3`$ without narrowing; on fixing x the next two middle exponents are in intervals of length $`O(\theta)`$, and the largest is determined to a strip of width $`\delta`$ by the total. The lower part f may be summed over all squarefree Y-rough integers up to N, of reciprocal cost $`O(1/\sigma)`$. In family 2 restrict y to width $`100\theta`$ after x, and use $`p_1`$ for the first alternative of (3), $`p_3`$ for the second. In the first alternative $`|2x+y-2(.5-u_1)|\ll\theta`$ by (2), and in the second $`|\gamma-x|\ll\theta`$ by $`t\le\gamma+11\theta`$. Thus in the first two alternatives the indicated prime has exponent in a window of length $`O(\theta)`$ depending only on d's displayed slots. In the third alternative restrict x itself to width $`1000\theta`$ and use $`p_3`$ without narrowing. The remaining high prime of d is in the strip of width $`\delta`$. All displayed prime exponents are bounded away from zero. These majorizations count the union on true rows; they do not multiply the cost by the number of bins. In particular f need not be enumerated using its bin cut after imposing the indicated relaxed conditions.

## 3. The elementary covering argument

Open the three prime blocks by HB §3.1; use $`\tau=\theta/10^6`$. For each elementary-slot box the exponents of the three blocks total $`u_1,u_2,u_3`$ up to arbitrarily small $`o_\eta(1)`$ mesh errors. We first record the intervals of eligible elementary **subproducts** (not necessarily individual factors):

~~~math
 \begin{split}
 &(10\tau,t/2-10\tau),\\
 &(x+10\tau,t+x/2-10\tau),\\
 &(.5-t+10\tau,\ .452).                                            \tag{4}
 \end{split}
~~~
The first two and the third up to $`.5-x/2-10\tau`$ use HB (5) and its proof, with t in place of y. Indeed $`2x-t>.04`$ makes the intervals overlap. The upper part of the third interval uses PC with the **smallest** middle prime as S. It suffices to use it from $`.5-x/2-.001`$ to $`.452`$; throughout that closed interval

~~~math
 v+x\ge .551,\qquad v+x\le .577,\qquad
 v+3.5x\le .8895<57/64=.890625,\qquad v\le .452
~~~
for the chosen subproduct exponent v. These bounds have a fixed positive slack in PC (1). The hypotheses on the coefficients and modulus are verified separately in §4.

Suppose (4) fails for every elementary subproduct. Each elementary slot is then tiny ($`\le10\tau`$), middle ($`[t/2-10\tau,x+10\tau]`$), or large ($`\ge t+x/2-10\tau`$). There are at most 96 slots, so the tiny total is $`\le960\tau`$. If $`r`$ is a middle slot in block j, pair it with the entire first block if $`j\ne1`$ and the entire second block otherwise. Write $`u'`$ for the paired block exponent. Then

~~~math
                          u'+r\ge .452 .                          \tag{5}
~~~
Indeed by (2), $`u'+r>.5-x+(t-y)/2-6\theta-10\tau`$, which exceeds $`.5-t+10\tau`$ for $`t-x>100\theta`$. In the other retained case, family 2 off (3), $`u_1>.5-x-y/2+499\theta`$, giving the same conclusion. The final interval of (4) proves (5). In particular $`u'\le u_2\le(1-u_1)/2<.3542`$, so **every middle slot exceeds $`.0977`$**. Any two have sum $`>x+10\tau`$ and hence at least $`t+x/2-10\tau`$ by (4).

We have $`2t+x-20\tau>u_3`$ since $`t-x>100\theta`$ in the first case, and in the other $`u_3<2x+y-998\theta`$. Thus no block can contain two large slots, four middle slots, or a large and two middle slots. Without a large slot a block must have exactly three middle slots since $`2x+980\tau<u_1`$. In block 1 the smallest such slot would give $`u_2+r\le (1-u_1)/2+u_1/3<.452`$. In either other block it would give $`u_1+r\le u_1+u_3/3\le(1+u_1)/3<.452`$. Both contradict (5). Consequently there is exactly one large slot per block.

If two distinct blocks j,k have middle slots $`r_j,r_k`$, the product of those **blocks with the two slots removed** has exponent

~~~math
                         v=u_j+u_k-r_j-r_k.
~~~
By (5) one has $`v\le .096+u_1`$ if the pair is $`(2,3)`$ or $`(1,3)`$, and $`v\le 2(u_1+u_2)-.904\le 4/3-.904`$ if the pair is $`(1,2)`$. Either is below $`.452`$. But

~~~math
 v\ge .5+\gamma-2x-20\tau-O(1/\ell)>.5-t+10\tau.
~~~
For the last strict inequality use $`\gamma\ge t-11\theta`$ when $`t-x>100\theta`$, and $`\gamma>x+1000\theta`$ in the other retained case. This again contradicts (4). There is at most one middle slot in total. We are left with three large free slots and residual exponent at most $`x+1000\tau`$.

In the usual case $`t-x>100\theta`$ take the modulus prime of exponent t as the second factor R in the three-smooth-slot estimate of HB §3.3. The proof there uses $`M\le N^{x+1000\tau+o_\eta(1)}`$ and the two lower thresholds $`\nu R,\ (\log_N Q)/2`$ up to losses $`O(\tau)`$ for $`Q R\asymp dc`$. Here $`t>x+100\theta`$, $`(.5-\delta-t)/2>.16`$. In the other retained case of family 2 take R to be the product of the two middle primes. We have $`x<.125-1000\theta`$ and $`y\le x+100\theta`$, so

~~~math
                 (.5-\delta-x-y)/2-x>1800\theta
~~~
eventually, and $`x+y>x+.1`$. This is the reason for the third alternative of (3). In both cases the residual coefficient has the required power margin after opening out the three smooth weights. This completes the elementary covering.

## 4. Two checks needed for an application to real rows

**Short coefficient in PC.** Use the original triple intervals, retaining the HB rough factor on **every elementary slot**, with $`z_0=N^{1/(\log\log N)^3}`$. This is an exact restriction on each original prime, and it is inserted before convolution since the no-small-prime indicator is completely multiplicative. The Heath–Brown expansion is the one in HB §3.1, with cutoff $`N^{.025}`$ and order 16. Its original slot powers, true interval walls, and product, ordering and gap cuts have a negligible summed error there, using $`\tau_0(N-m)`$ before multiplying by the number of boxes. The slots selected for the subproduct may come from different original primes; once a box is fixed all these decisions are frozen. For a PC application their total exponent exceeds $`.43`$ for large N. A constituent therefore has exponent $`>.004`$. For this constituent the restricted Möbius or free weight on a dyad satisfies the Siegel–Walfisz condition even with auxiliary coprimality, by convolution with a $`z_0`$-smooth factor as used in [HB §3.2](terminal-hb-overshoot.md): the reciprocal tail above the square-root cutoff of its scale is $`\ll\ell e^{-c(\log\log N)^3}`$, and ordinary Siegel–Walfisz up to that cutoff tolerates the original interval and any grouped dyad restriction. Partial summation costs a fixed log power for the smooth partitions and log weights. Sum the other constituents by reciprocal sums. This verifies the grouped condition without pretending the product is prime.

As in HB §3.2 delete from each group the integers with $`\Omega>\log\log N`$ only **while still rough**. For any fixed $`D_*>1`$ the weighted rough first moment up to X is $`\ll_{D_*} X(\log\log N)^{3D_*}`$ with weight $`D_*^\Omega`$, by the reciprocal Euler product. Hence even with fixed divisor powers the cutoff error is smaller than every inverse log power by allowing $`D_*`$ arbitrarily large and fixed. This preserves the all-orders Siegel–Walfisz condition; the retained coefficients become one-bounded after a fixed log normalization. The same absolute tail on m, with Cauchy and the divisor moment for $`N-m`$, pays its true summed discrepancy cost. Take the base of PC to be N itself. Thus PC uses the genuine large residue N and no variation of the spectral parameters is needed as $`\eta`$ moves. The separate three-smooth-slot case uses the de-roughening step of HB §3.3 instead, **not** a grouped coefficient from which roughness has been dropped in a PC application.

**The two modulus weights.** At fixed $`\eta`$ the actual d is ordered in its individual prime slots and is squarefree and Y-rough. Freeze comparisons in disjoint prime intervals before multiplication, using the boundary cost of AA §2. This includes $`\neg\Xi(d)`$, all of OS (5a), the exclusions and new faces, and the original strip cut. Choose one assignment per box, with a fixed ordering of the elementary subproducts in (4), and use PC only in its stated upper part. Its prime of scale S is precisely the smallest middle prime $`r_x`$; the other factor is $`q=(d/r_x)c`$, with c the auxiliary small-sieve divisor in AA (4), of exponent at most $`\tau`$ on primes through Y. The q variable recovers c exactly at the cutoff Y, then all its own d slots by the disjoint cells. The single-prime variable recovers its own interval. The sign of d is constant on the box; signs are separated before the small-sieve brackets and coprimality to N is enforced on each group. Thus the coefficient has the required form $`\gamma_q\lambda_{r_x}`$, not an arbitrary mask on the product. The number of potential subproducts causes **no multiplicity**: the selected box is assigned once and the original d itself has one ordered list. All decompositions into dyads and meshes are bounded by fixed powers of $`\ell`$ at fixed $`\eta`$. Since $`\nu(dc)=.5+O(\delta+\tau)+o_\eta(1)`$, for example PC (1) may use fixed $`\kappa=10^{-5}`$ and $`\epsilon=10^{-11}`$ for all sufficiently small fixed $`\eta`$ and large N. The arbitrary log saving is taken after the mesh costs.

## 5. The signed conclusion

With these checks the positive and negative brackets on actual d go through HB (6) on each of the precise sets **off** the thin omissions. For the resulting scalar use OS §4: discard OS (1) and the thin-edge restrictions in the model only at the earlier absolute prices, or keep the new restrictions. The only additional scalar faces in family 2 beyond OS and HB involve x and y alone or their comparisons with fixed bin endpoints. All are independent of the exponent of the lower part through $`N^g`$, $`g=\eta^{.20}`$, when solving for the last, high prime at fixed total strip exponent. In family 1 use the original OS scalar with the largest slot solved, paying the near-equality exclusion as in §2. Thus the same $`O(\delta/g)`$ bound and Lipschitz constant apply before removing the upper cutoff on the lower part, and $`O(\delta/g^2)`$ afterwards. The signed cumulative of the Y-rough Möbius weights is Dickman's function at scale $`\sigma`$ in the fixed-parameter limit, paying the outside $`\ell V_0(Y)\ll1/\sigma`$. Summing with the actual bin masses proves (1). This proof did not separately sign the elementary boxes, whose principal terms must be recombined before the scalar estimate.

