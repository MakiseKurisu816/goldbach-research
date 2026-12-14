# Prime supply versus all negative high-gap tests on the same moving labels

This is a local comparison on actual integers. It uses only a specified part of the true left negative column. It is **not** a restriction of an earlier signed deletion, nor a new term to be added to a ledger that already contains the same prime or composite payments.

## 1. The same rows and orientation

Use [MC](moving-parity-crossing.md) §§1–3, including $`L=\log N,\ l=\log L,\ \sigma=L^{-4/5},\ \eta=\sigma^{1/.9995},\ Y=N^\sigma,\ \zeta=(\log(1/\sigma))^{-2},\ Z=N^\zeta,\ B=\sqrt N/L^A`$. The bracket always means

~~~math
             [D,G]=\sum_{m\in J_-}D(m)G(N-m),\qquad
             J_-=[N/L^8,N/2),\quad J_+=N-J_- .
~~~
Use the same even target N, $`H=\mathfrak S(N)N/(2L^2)`$ and label mass $`\Sigma=\sum_h1/h`$ as in MC (9).

Define $`\mathcal A(m)`$ on **all** $`J_-`$ by the following conditions, with no test of the primality or triple structure of the opposite integer. We require $`m=hv`$ with h from MC (4)–(5), $`P^-v>Z,\ \mu^2(m)=1,\ (m,N)=1`$, and the good-label condition of MC §2. Use weight one if such a representation exists and zero otherwise. The same proof of (6)–(8) there works on all of $`J_-`$, because now

~~~math
        (2A-8)l/L\le\log_N(m/B^2)<2Al/L=\Delta_0,
        \qquad \log_N(m/B^2)-e>\Delta_0/4
~~~
for $`e\le2\Delta_0/3`$. The enumeration and uniqueness use only this larger bound on the displacement and $`x+\Delta<\zeta`$. Thus each chosen m has one label and

~~~math
                0\le\mathcal A(m)\le1_{T_Y(m)=1}\le T_Y(m).          \tag{1}
~~~

On the **right** let

~~~math
 \begin{split}
   V(n)&=\mu^2(n)1_{P^-n>N^\eta}\sum_{d\mid n,\ d\le B}\mu(d)
                                                    -P(n)-S_B(n),\\
   \gamma(n)&=.5-\max_{d\mid n,\ d\le\sqrt N}\log_Nd,\qquad
   G^-(n)=1_{\gamma(n)>.048}\,(-V(n))_+ .
 \end{split}
~~~
Here $`U=V-1_{J_-}\min(V,0)`$ is exactly V on $`J_+`$; using the truncated left value in the right slot would be incorrect. The terminal right column $`F_*`$ from MC is included with its full coefficient: $`2F_*\le G^-`$. Define $`\mathcal M=e^{-\gamma_E}H\Sigma/\zeta`$. We prove

~~~math
 \boxed{\begin{aligned}
  [\mathcal A,P]&=(1+o(1))\mathcal M,\\
  [\mathcal A,F_*]&=(c_3(.4)+o(1))\mathcal M,\\
  [\mathcal A,G^-]&\le(.83+o(1))\mathcal M,
 \end{aligned}}                                                     \tag{2}
~~~
where $`c_3(.4)\le5/48`$ is specified below. Thus for all sufficiently large even N,

~~~math
 \begin{split}
  [\mathcal A,P]-2[\mathcal A,F_*]&>.79\,\mathcal M,\\
  [\mathcal A,P]-[\mathcal A,G^-]&>.16\,\mathcal M .                \tag{3}
 \end{split}
~~~
These are alternatives, not two gains to be summed. The common scale satisfies $`\mathcal M/H\asymp L^{.180597\ldots}l^{-1.94}`$.

## 2. Right-column distribution at the labelled moduli

Besides P we will use bounded fixed-rank tests G on $`J_+`$, with two to ten **distinct** prime factors, each in $`(N^{.09},N^{.46}]`$. Decisions and weights consist of a bounded number of comparisons of individual exponents and subset sums to specified thresholds, and of prime ordering. Fixed finite linear combinations are allowed. We need only affine walls in log coordinates with a nonzero coefficient bounded away from zero, and harmless constant decisions. All thresholds here may be used directly or squeezed between fixed limiting thresholds. Neither the growing rank k of the **left** marker nor an expansion in its slots enters the decomposition of G.

For each such G, $`b_G=(L/N)\sum_{n\in J_+}G(n)`$, we have

~~~math
                [\mathcal A,G]=(2b_G+o(1))\mathcal M.               \tag{4}
~~~
The same holds for P. Here are details verifying that the necessary estimates are uniform on this moving sequence.

Use MC §4's moduli $`q=hc,\ (c,h)=1,\ (q,N)=1`$, where $`P^+c\le Z,\ \omega(c)\le\lfloor l^{5/4}\rfloor`$, c squarefree. Put

~~~math
                  d_1=b q_1 q_4 c,\qquad d_2=q_2,\qquad d_3=q_3 .
~~~
In particular $`q=N^{.5+o(1)}`$, $`u_2=\log_Nd_2\in(.029,.031]`$, $`u_3=\log_Nd_3\in(.074,.076]`$. For every fixed J we require

~~~math
       \sum_{h,c}\left|\sum_{n\equiv N\bmod q}G(n)
                         -\frac{\sum_nG(n)}{\varphi(q)}\right|
                               \ll_J N L^{-J} .                     \tag{5}
~~~

**Primes.** Use [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) at the two physical endpoints $`x\asymp N`$ of $`J_+`$, adjusted to count the integer interval precisely. Choose one representation per distinct q and dyadically locate $`d_2,d_3`$, using their upper endpoints $`Q_2,Q_3`$. In base x write $`w_j=\log_x Q_j=u_j+o(1)`$. Set the theorem parameter $`\delta'=10^{-4}`$ **fixed**, and $`Q_1=x^{.5+\delta'}/(Q_2 Q_3)`$. This covers all $`d_1`$ eventually since $`q=N^{.5+o(1)}`$ and the doubling costs are bounded. The inequalities are strict:

~~~math
  .004<w_2<.0493,\qquad
  w_2+w_3\ge.103-o(1)>.1012,\qquad w_3+.6w_2\le.0946+o(1)<.0996 .
~~~
Use residue N at both levels, a compatible pair since the first residue does not depend on $`d_3`$. This gives any prescribed log saving for the absolute discrepancy on distinct q.

**Fixed-rank products.** We detail the fixed-margin variant of [JR §3.2](../PROGRESS.md#a-genuine-mixed-comparison-with-a-bounded-rank-rough-column) and [HG §2](../PROGRESS.md#a-two-divisor-deletion-on-the-original-high-gap-strip). Their argument is used on the fixed prime support above $`N^{.09}`$, **not** with a rank bound depending on the moving $`\eta`$. For each distinct q select one admissible factorization. Replace prime indicators by $`\Lambda(t)/\log t`$, omitting proper-power exceptions at a cost $`O(N^{1-.09/2}L^{O(1)})`$ in the number of tuples. Use the five-step Heath-Brown identity with cut $`\lceil N^{.101}\rceil`$ on each prime-sized variable; its fifth power exceeds $`N^{.46}`$. For instance the identity on each slot below that fifth power follows by convolving $`\Lambda`$ with $`1_{\{1\}}-(1_{\{1\}}-\mu_{\le Y_0}*1)^{*5}`$, $`Y_0=\lceil N^{.101}\rceil`$, and using $`1*\Lambda=\log`$.

Subdivide the resulting at most 100 elementary variables with smooth multiplicative partitions of mesh $`1+L^{-T}`$, T sufficiently large for the desired saving. Freeze product and ordering decisions, including right endpoints and gap conditions, and the denominators of the log weights. As in JR, the boundary and power errors are summed **before** counting the boxes: for a changing comparison one original prime-sized variable of size $`\ge N^{.09}/2`$ lies in a relative $`O(L^{-T})`$ strip once the others are fixed. The total number of boundary tuples is $`O((L^{-T}+N^{-.09})NL^{O(1)})`$. All slot multiplicities are bounded by a fixed power of the divisor count and L. The absolute sum of progression and principal multiplicities over distinct q for an error at n is $`\le\tau(N-n)+L^{O(1)}`$, since even the enlarged support is below N for $`T>10`$. Thus fixed divisor moments and Cauchy suffice. Any varying weight on a retained box costs the same arbitrary saving via its relative log mesh. The elemental free weights can be taken smooth with derivative bounds $`((j+1)L)^{O_T(j+1)}`$, by the usual smooth partition from JR; bounded log weights can be normalized by a fixed log power.

Use [Maynard III, Propositions 5.2–5.4](https://arxiv.org/pdf/2006.08250#page=9) on each remaining box, with base the product of its scales $`x\asymp N`$. Write $`.5+\delta''`$ for the modulus exponent in base x after dyadic subdivision, so $`|\delta''|<.00003`$ eventually. Reuse $`u_2,u_3`$ for these dyadic exponents up to $`o(1)`$. If a subproduct of the elementary slots has exponent in $`[.4,.6]`$, group it against the rest with smaller exponent $`v\in[.4,.5]`$. The resulting sequences are divisor-bounded and either group satisfies the source's Siegel–Walfisz condition. Indeed a slot of exponent $`\ge .4/100`$ is present; for small moduli use the elementary smooth sum or ordinary Möbius Siegel–Walfisz there with all other slots fixed. Extra coprimality to w for a Möbius variable uses
$`\mu(t)1_{(t,w)=1}=\sum_{d\mid t,\ d\mid w^\infty}\mu(t/d)`$, with reciprocal tail at $`d>\sqrt X`$ bounded by $`O(X^{-1/4}\tau(w))`$ at slot scale X. For smooth slots use ordinary coprimality inclusion-exclusion. For larger moduli the progression bound with Cauchy and a fixed divisor moment suffices. These verifications tolerate the fixed smooth derivatives and intervals. Use a sufficiently small fixed theorem parameter $`\varepsilon\le10^{-5}`$.

* For $`v\le .5-(u_2+u_3)/2`$, apply Proposition 5.2. The two lower bounds are below .3972 and .358, as in MC §4. The upper bound $`.5-u_2-3\delta''-5\varepsilon`$ exceeds the switch by a fixed margin since $`u_3-u_2>.042`$. The modulus slot conditions also hold as checked there.
* Above the switch merge $`d_1d_2`$, using Proposition 5.3 with second slot $`d_3`$. Here $`3.5+7\delta''+5u_3<3.881`$; the lower bound $`.5-u_3+3\delta''+\varepsilon`$ lies strictly below the switch and $`.5+u_3-\delta''-\varepsilon>.5`$. Again N is a compatible first and final residue.
* With no such subproduct, all slots have exponent below .4 since none exceeds .6. There must be precisely three above .2: with at most two, start at one such slot or zero and accumulate slots of size at most .2 until reaching .4; four large slots would give two disjoint pairs each exceeding .6. With three, every pair exceeds .6 and the remaining exponent is $`<.1`$. All three large slots are smooth, not truncated Möbius. Apply Proposition 5.4 with $`Q=d_1,\ R=d_2d_3`$ at their dyadic scales. The remaining exponent is below both $`u_2+u_3-4\delta''`$ and $`(.5+\delta''-u_2-u_3)/2-2\delta''`$, with power slack. The source saving parameter is chosen after the mesh, so the smooth derivative costs and the total fixed log power of box counts are covered.

Splitting grouped products into boundedly many dyads changes exponents by $`o(1)`$ only. In the last case the three smooth variables themselves are retained on their smooth boxes supported in a dyad; no hard subdivision of those functions is needed. Distinct q remain distinct tuples in every grouping because the tuple determines its product. The fixed-rank unit restriction on the principal numerator can be removed as in MC §4 since all original factors exceed $`N^{.09}`$. Finally for both prime and fixed-rank tests restore h multiplicities by MC's Cauchy bound with $`\tau(q)`$. This proves (5).

**Sifting and bad windows.** Apply the adjacent-order brackets of MC §5 to (5); signed tests can be split into their two nonnegative parts. The primes of N through Z never divide v on these right columns. All square or common-prime exceptions still have rapid cost by the fixed divisor moment. Hence the leading factor before bad-window deletion is

~~~math
       \frac{\mathfrak S(N)e^{-\gamma_E}}{\zeta L}\,
                     \Sigma\sum_{n\in J_+}G(n).
~~~
Each of these right columns is bounded and $`N^{10^{-9}}`$-rough, and MC (13) for the improper crossing variables uses only the label, $`j\le B/q`$ there and $`h<BN^a`$, not the old lower cut $`m\ge N/4`$. The same upper sieve gives bad cost $`O(\mathcal M 2^k\sigma/\zeta)=o(\mathcal M)`$. Thus the displayed factor and (4) apply to the **same** $`\mathcal A`$ on the full half, with no additional selection of n.

## 3. Actual right rank possibilities at the strict gap

At $`\gamma(n)>.048`$ every divisor on the small side has exponent **strictly less** than .452 and hence is below B, while every divisor on the large side has exponent $`>.548-O(1/L)`$ by complementation. In particular there is no middle collar $`B<d<n/B`$. The two-prime correction $`S_B`$ is impossible: two primes above B would include one below $`\sqrt N`$ and above B. On primes V is zero. On nonsquarefree or nonrough composite rows V is also zero here.

On every remaining nonzero composite row, no prime can exceed $`\sqrt N`$. Otherwise all divisors of its nontrivial complementary factor would be below B, and the full sum on them would vanish. Also the least prime p satisfies

~~~math
                       u_p>.096-O(1/L).
~~~
Indeed on squarefree rows pairing terms with p in $`M_B`$ forces some $`d\mid n/p`$ with $`B/p<d\le B`$. Then $`u_d<.452`$ and $`u_{dp}>.548-O(1/L)`$. In particular the rank is at most ten eventually. At even rank the complementary divisor signs are equal and the exact complete divisor sum is twice the prefix, so the prefix is zero. No parity assumption on a missing half-strip has entered this assertion.

Call a subset of the prime factors high if its product exceeds $`\sqrt N`$; write $`H_j`$ for the number of high subsets of size j on this row. The prefix counts exactly the complementary low subsets. At ranks $`3,5,7,9`$ the following conclusions hold.

* Rank 3: all pairs are high, giving $`V=-2`$.
* Rank 5: $`V=1-5+(10-H_2)-H_2=6-2H_2`$. The high pairs intersect since two disjoint ones would have product greater than N. An intersecting family of pairs is a star or a subfamily of a triangle: given two intersecting pairs, any edge avoiding the common vertex must join their two remaining vertices and precludes every fourth edge. Thus a negative value requires four edges forming the full star, giving $`V=-2`$. With x the central exponent, the other four exponents satisfy $`t_i>.548-x-O(1/L)`$.
* Rank 7: every pair is low since the complementary five weigh at least $`.48-O(1/L)`$, so the pair cannot be high. We obtain $`V=1-7+21-(35-H_3)+H_3=-20+2H_3`$, in particular $`(-V)_+\le20`$.
* Rank 9: all subsets of size at most four are low by the same five-factor complement argument. Thus $`V=1-9+36-84+126=70>0`$.

All these nonzero tests are therefore covered by (4), without using a varying rank bound anywhere on the right.

## 4. Reproducible upper constants

For a fixed rank r of distinct primes bounded below by $`N^{.09}`$, the limiting $`2b_G`$ for an indicator of a prime-log region is its unordered mass

~~~math
     \frac1{r!}\int_{\substack{\sum t_i=1\\\text{specified region}}}
           \frac{dt_1\cdots dt_{r-1}}{\prod_{i=1}^r t_i} .            \tag{6}
~~~
Use the symmetric region, without an extra ordering restriction. Indeed PNT on a last prime and reciprocal PNT on the others give (6), with the factor $`1/2`$ in $`b_G`$ from the physical interval $`J_+`$. The normalized $`t_i=\log p_i/\log n`$ differ from the $`u_{p_i}`$ by $`O(1/L)`$; all boundary planes below are null for the simplex measure, so moving by $`o(1)`$ or taking strict ends makes no change to the limit. Equivalently one may apply (4) first to enclosing fixed thresholds and then let the enlargement decrease to zero. For P, $`2b_P=1+o(1)`$.

Let $`c_3(c)`$ be (6) for $`r=3,\ \max_i t_i\le c`$, $`1/3<c<1/2`$. The terminal threshold tends to .4, and the triple and gap conditions there coincide with this cutoff in the limit. At $`c=.4`$ the area is $`.2^2/2`$ by the deficit coordinates $`.4-t_i`$. The product is at least $`.2\cdot.4^2`$, e.g. by concavity of its logarithm at the three vertices. Thus

~~~math
                         c_3(.4)\le5/48 .
~~~

For all negative high-gap rows use the following table. Each entry **includes** its maximum negative coefficient. The constants bound the limiting mass divided by $`\mathcal M`$.

| Rank | Quantity bounded | Upper bound |
| --- | --- | ---: |
| 3 | $`2c_3(.452)`$ | .713 |
| 5 | $`2(.164)^4/(12\cdot144\cdot.397\cdot.096^4)`$ | .02484 |
| 7 | $`20(.328)^6/(6!\,7!\,.096^7)`$ | .09134 |
| 9 and all even ranks | no negative rows | 0 |
| **Total** | | **.82918** |

For the first entry put $`c=.452,\ b=1-2c=.096,\ D=3c-1=.356,\ k_0=b/D=24/89`$. In (6) use $`1=t_1+t_2+t_3`$ to cancel one denominator and symmetry to obtain

~~~math
    2c_3(c)=\int_b^c \log\!\left(\frac{c}{1-t-c}\right)\frac{dt}{t}
           =\int_0^1\frac{-\log(1-Dx/c)}{x+k_0}\,dx .
~~~
The numerator is convex. On $`[0,1/2]`$ it is bounded above by $`1.01x`$, and on $`[1/2,1]`$ by $`2.09x-.54`$, by checking the endpoints. The needed logs are

~~~math
 \begin{split}
    1.048&<\log((1/2+k_0)/k_0)<1.049,\\
    .500&<\log((1+k_0)/(1/2+k_0))<.501,\qquad
            \log((1+k_0)/k_0)<1.55 .
 \end{split}
~~~
These bounds follow for example from the first 24 terms of
$`2\sum_{j\ge0}z^{2j+1}/(2j+1)`$, $`z=(x-1)/(x+1)`$ for $`\log x`$, with remainder at most $`2z^{49}/(49(1-z^2))`$ at the positive arguments in question. Integrating the two lines gives an upper bound
$`1.55-1.01k_0(1.048)-(2.09k_0+.54)(.500)<.713`$.

For rank 5 choose the center in five ways, leaving $`1/24`$ from the ordering factor. In the limit $`x\le .452`$, $`t_i\ge .548-x`$ on the four remaining entries. Thus $`3x-1.192\ge0,\ x>.397`$. At fixed x the remaining simplex has volume $`(3x-1.192)^3/6`$, and the product in (6) is at least $`.397\cdot.096^4`$. Integrating to .452 gives the claimed bound. For rank 7 it suffices to take the entire simplex with $`t_i\ge.096`$, of volume $`(1-7\cdot.096)^6/6!`$, and bound the product from below by $`.096^7`$. This proves (2), then (3).

## 5. Separation from the full comparison

Here $`\mathcal A`$ is part of a single left column $`T_Y`$; cutting it out from a bracket must **subtract** that exact part from the original bracket. For example a ledger containing $`[T_Y,P]-2[T_Y,F_*]`$ can be partitioned linearly into the first difference of (3) and the complementary difference on $`T_Y-\mathcal A`$. It cannot retain the original prime payment as well. The second difference of (3) already pays for the first one's entire triple cost and for other negative high-gap ranks; they cannot be charged twice either.

No identity about the original mixed strip on these selected rows follows by restricting an old signed deletion. The result gives no sign for $`T_Y-\mathcal A`$, for the smaller gaps, or for the total. In particular it does not extend the errors of any fixed-parameter Goldbach comparison to the moving cutoff.

