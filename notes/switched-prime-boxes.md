# A genuine use of the collapsed switch on the single-high gate

The statement below is a deletion of **opened discrepancy boxes**, not a decomposition of the actual primes into positive subcollections. It is separate from the arithmetic reduction in [SG](single-high-signed-gate.md) and uses [CHS (4)](collapsed-hecke-switch.md).

## 1. Statement

Recall the one statistic required in SG:

~~~math
 \frac1H\sum_{q\in\mathcal Q_K}\mu(q)
   \left(\sum_{\substack{m\equiv N\bmod q}}F(m)
                -\frac{A_F}{\varphi(q)}\right),\qquad
  q=r f c_1,\quad r\text{ prime},\qquad
          B<q\le B Y^{2K+4}, \quad (q,N)=1.                        \tag{1}
~~~
All notation including the two orders of limits, true prime triple F, interval and other conditions in $`\mathcal Q_K`$ are as in SG §1. In particular $`H=\mathfrak S(N)N/(2L^2)`$, $`L=\log N`$, $`Y=N^\sigma`$, $`B=\sqrt N/L^A`$, $`a_*=\log^2(1/\eta)`$ and $`B/Y^{2a_*}<r\le B`$. Rename the sieve factor $`c_1`$ to avoid confusion with CHS. Put $`\nu=\log_N`$.

Open all four prime variables (the three forming m and the large r) as specified in §2. Suppose an elementary box has **two free smooth constituents on m** of exponents $`t_1,t_2`$ and **one free smooth constituent on r** of exponent w, with, for some fixed $`\epsilon>10(2K+4)\sigma`$ at the given $`\eta`$,

~~~math
            \min(t_1,t_2,w)>.03,\qquad
                        t_1+t_2+w>1+\epsilon .                    \tag{2}
~~~
One may test (2) on box representatives. The contribution of all such boxes to (1) is $`o_\eta(1)`$ with arbitrary log saving. The choices of the three indices may be made separately on each box. In particular no sign or cancellation within the remaining boxes is presumed.

For example if the largest full block of m has exponent $`.5-\gamma`$ and two of the three original blocks have a single free constituent each up to total residual mass $`\rho`$, their selected sum is at least $`.5+\gamma-\rho-o(1)`$. Hence (2) holds whenever $`w>.5-\gamma+\rho+2\epsilon`$ and the individual lower bounds hold. Thus one entire m block may have an arbitrary split in this case. This addresses the issue in [OSM §3](one-smooth-merged.md) for $`(.330,.332,.290,.048)`$, for instance when r has a smooth constituent of exponent $`.42`$. It does **not** say r always has such a constituent.

## 2. Opening without changing the target

In (1) first use $`1_{(m,q)=1}`$ in the principal numerator. Restoring the unrestricted true F sum in aggregate would cost at most $`N^{1-.22+o(1)}`$ before normalization by the reciprocal totient bound over multiples of each large prime of m. Write $`\mu(q)=-\mu(f)\mu(c_1)`$ and retain all cutoffs on $`f,c_1`$ (with $`(f c_1,N)=1`$). The intervals on r at fixed $`f,c_1`$ are intersections of a bounded number of actual intervals. Primality has so far made r automatically coprime to $`f c_1`$; do **not** add a new gcd restriction between them in the opening.

Use the notation and smooth logarithmic subdivisions of [HB §3.1](terminal-hb-overshoot.md). In each of the four prime variables v use
$`\Lambda(v)1_{P^-v>z_0}/\log v`$, $`z_0=N^{1/(\log\log N)^3}`$. With $`M_0=\mu 1_{[1,N^{.025}]}`$, take

~~~math
 \Lambda(v)=\sum_{j=1}^{24}(-1)^{j-1}{24\choose j}
           (M_0^{*j}*\mathbf1^{*(j-1)}*\log)(v),\qquad v<N^{.6}.
~~~
This is exact because $`(1_{\{1\}}-M_0*\mathbf1)^{*24}`$ vanishes in that range. All elementary factors are rough through $`z_0`$. A free smooth constituent means a $`\mathbf1`$ or logarithm slot with this roughness, not a truncated Möbius slot. Dyadic smooth partitions with logarithmic mesh $`1+O(L^{-P})`$ cost fixed log powers and have scaled derivatives of each fixed order bounded by fixed log powers; choose P sufficiently large after any required final log savings. Freeze all cuts on the three original m blocks, n, and the r block, and the denominators $`\log v`$ at this mesh. The dependence of r cuts on $`f,c_1`$ may be handled by keeping those indices fixed, not by demanding a new independent large-sieve estimate.

Here are the details justifying the aggregate approximations. In the true progression with n positive, all representations of m before sign and smooth weights cost fixed divisor and log powers of m; those of q, including the original $`f,c_1`$ indices, cost fixed divisor and log powers of q. Since $`q\mid n`$, summing the latter costs only fixed divisor and log powers of n. In the principal calculation, the q sum of such powers divided by $`\varphi(q)`$ costs fixed log powers. Hence sets with arbitrary log saving in the unweighted count on the respective integer, m or n, can be neglected on the true side by fixed divisor moments, with the requested loss fixed first. In the principal model a corresponding restriction on the q variables is estimated by reciprocal summation. In particular:

* Prime powers in an m block cost power savings as in HB. Powers of exponent at least two in r have total reciprocal mass $`N^{-.245+o(1)}`$ on $`r>N^{.49}`$; in the true term use that $`r\mid n`$. The extra sums cost at most fixed divisor and log powers. No prime powers are treated as primes in the conclusion.
* The m walls are handled with the other two original factors fixed as in HB, before paying any box count. Work inside the inset $`m<N`$, discarding or absorbing crossed endpoint boxes by these same bounds. For each $`f,c_1`$, a changed decision on r confines r to a bounded number of relative intervals of width $`O(L^{-P})`$ at size at least $`N^{.49}/2`$. Thus

~~~math
    \sum_{f,c_1}\frac1{fc_1}
           \sum_{r\ \mathrm{in\ those\ intervals}}\frac1r
             \ll L^{O(1)}(L^{-P}+N^{-.49}).
~~~
Here r may range over all integers. This controls the unweighted count of n divisible by such a q; fixed divisor moments pay the weights, also by harmonic Cauchy in the principal sum. Smooth overlaps have bounded total weight with the usual nonnegative partition. The same global counts absorb the $`O(L^{-P})`$ relative denominator errors.
* After the opening a coefficient on m or on r has least prime above $`z_0`$. An m sharing a prime with N therefore occurs on $`O(NL/z_0)`$ integers, negligible even with the divisor weights. At the stage where all factors are still rough, insert $`(s_0,N)=1`$ for the unselected m product $`s_0`$. Write $`r=r_0v_0`$ with selected smooth variable $`v_0`$. Keep the **entire** condition $`(q,N)=1`$ until after the three rough-divisor expansions. This order matters.

## 3. Removal of the three rough tests and use of CHS

On each selected variable $`v_0`$ remove the roughness by exact inclusion–exclusion on divisors $`e\mid v_0,\ P^+e\le z_0`$. Use only $`e\le N^\tau`$ for some $`0<\tau<\min(\epsilon/100,.0001)`$. The cost of all missing terms has arbitrary log saving: an affected m or n has a smooth divisor above that cutoff and

~~~math
      \sum_{\substack{e>N^\tau\\P^+e\le z_0}}\frac1e
          \ll (\log z_0)^{O(1)}\exp(-\tau\log N/\log z_0).
~~~
For the principal sum with an affected q variable, sum $`q`$ with $`e\mid q`$ by reciprocal weights; apply harmonic Cauchy for the divisor costs. This is also valid when a divisor of r shares factors with $`f c_1`$. Keep each smooth divisor fixed, and divide it out of the variable in question; its rescaled smooth weight has the same derivative bounds. Denote the smooth divisors by $`e_1,e_2,e_3`$ with the last one on r.

After this operation the true m and q have the form

~~~math
      m=c x t,\qquad q=a v,\qquad
           c=s_0e_1e_2,\qquad a=f c_1 r_0 e_3.
~~~
The remaining three variables have independent smooth weights. Choose x to have the shorter remaining scale X of the two m variables, and T for the other; let R be the scale of v. Keep $`(m,q)=1`$, so if $`(a,c)>1`$ both terms vanish. On this term with $`(q,N)=1`$, the original true congruence already implies $`(m,q)=1`$. Thus impose $`(cx,q)=1`$ on **both** terms and keep the extra $`(t,q)=1`$ on the principal term only. This choice is made **after** fixing all three e's, while $`(q,N)=1`$ is still present.

Finally $`(q,N)=1`$ says $`(a,N)=1`$ and $`(v,N)=1`$. Retain the former and expand the latter as $`\sum_{b\mid(v,N)}\mu(b)`$. Use only $`b\le N^\tau`$. The true omitted terms have $`b\mid n`$; for the principal model use $`b\mid q`$. Since $`b\mid N`$, the sum of reciprocals over omitted b is $`\le \tau(N)N^{-\tau}`$; fixed divisor moments or the divisor bound absorb the truncation cost. Set $`v=b v'`$ on each remaining term and $`a'=a b`$. The indicator $`(cx,a'v')=1`$ is unchanged, and this is **exactly** the CHS difference. In particular we do not impose an extra $`(t,a'v')=1`$ in its true congruence after the Möbius expansion, even though individual terms may now have $`(a'v',N)>1`$.

We have

~~~math
        (a'c,N)\le b e_1e_2\le N^{3\tau},\qquad
    \nu(a'c)\le 1.5-(t_1+t_2+w)+(2K+4)\sigma+4\tau+o(1).
~~~
For a margin measured directly on the box one can instead replace $`1+\epsilon`$ in (2) by $`.5+\nu q+\epsilon`$. Thus $`a'c\le N^{.5-\epsilon/2}`$, and the lower bounds on individual scales in CHS hold with $`\xi=.02`$ (also $`N/(a'R')\ge N^{.49}`$ at the rescaled v length $`R'`$). Its error saves a fixed power of N relative to $`N/(a'c)`$.

There is no count of all tiny-divisor choices to multiply against that power saving. At fixed $`(a',c)`$ the assignments to their fixed number of factors including $`b,e_1,e_2,e_3`$ have at most fixed divisor multiplicity, with fixed log costs for the coverings of the elementary boxes. Moreover
$`\sum_{a',c\le N}1/(a'c)\ll L^2`$. Consequently the power saving survives the entire summation at the fixed parameters. All other errors above can be made smaller than $`N/L^J`$ for any prescribed J. This proves the asserted discrepancy deletion.

For clarity the argument does not use that $`f\le Y^{a_*}`$ except in obtaining the scale and cutoffs in §1. The identical box argument works when $`f`$ is permitted to be larger, provided r remains at a fixed positive power, the total modulus lies within a sufficiently small fixed exponent margin of $`1/2`$, the weights and boxes have the indicated divisor bounds, and the restrictions on the **true** prime blocks are combinations of a fixed number of interval/product comparisons with log-thin walls of the same cost. It does not assert that the signed reference or sieve error for such a larger arithmetic family has been computed.
