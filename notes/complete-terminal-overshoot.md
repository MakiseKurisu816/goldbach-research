# All overshooting strip divisors on the terminal triple

This is an application of [the levelwise lift](levelwise-congruence-lift.md) (LC) to [OS](terminal-overshoot-shapes.md) after §6. We use [AA](adaptive-angular-cutoff.md) for the original orientation, sieve and scalar estimate, and [HB](terminal-hb-overshoot.md) for opening and reassembling the three prime slots. This proof runs on **all of OS (5a)**, independently of smaller signed deletions subsequently obtained on some of its subregions.

## 1. Precisely which sum

Let $`N`$ tend through even integers, $`\ell=\log N`$, $`\nu=\log_N`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, $`B=\sqrt N/\ell^A`$, $`D=B/N^\delta`$, $`\delta=\eta^{.999}`$, $`\sigma=\eta^{.9995}`$, $`Y=N^\sigma`$, $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$. All limits are first in N at fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$. Write $`J_-=[N/\ell^8,N/2)`$, $`J_+=N-J_-`$, and take $`m\in J_+,n=N-m\in J_-`$. As in OS, on the original terminal triple write

~~~math
 m=p_1p_2p_3,\quad p_1<p_2<p_3,\quad u_j=\nu p_j,\quad
 \gamma=.5-u_3>\Gamma=25/224,\qquad \gamma'_j=.5-u_j.
~~~
Take $`G_i=-2`$ on the refined bin i of this test, zero otherwise. For its $`\gamma`$ interval $`I_i`$ put

~~~math
 a=\sup I_i+10\theta,\qquad b=(25/32+\inf I_i)/4-10\theta,\qquad h=b-a.
~~~
For the intervals on $`\gamma'_j`$ use $`l_j\le\gamma'_j\le l_j+\theta`$, $`k_j,c_j`$ as in OS. We have $`u_1\ge 2\gamma-O(1/\ell)`$, $`u_1\le1/3`$ and $`u_3<.389`$.

For each bin retain the exact $`Y`$-rough squarefree n test and the occurrences of $`D<d\le B,\ d\mid n`$ after AA, i.e. $`\neg\Xi(d)`$ and no divisor of d with exponent in $`[a,b]`$. Write $`d=fR`$ with f the whole part through $`N^h`$, $`z=\nu f`$, $`\alpha=a-z`$. The middle slots of R have exponents in $`(h,\alpha)`$, the high slots above b. Let $`E_i^{\rm ov}(n)`$ be the sum of $`\mu(d)`$ over these occurrences for which the middle exponents total **more than b**. In particular this includes the thin and already treated overshoots. We prove

~~~math
 \boxed{\qquad
   \sum_i H^{-1}\left|\sum_{m+n=N}G_i(m) E_i^{\rm ov}(n)\right|
                  \ll_{\rm ls}\eta^{.599}.\qquad}                    \tag{1}
~~~
The regular occurrences, for which the **entire** part through $`N^b`$ has exponent below a, are not in (1). This is a signed estimate after summing occurrences, not an absolute bound on the removed rows.

By OS §§2–4,6 it suffices to treat (5a) there, keeping all its cuts. In particular $`\alpha<1/6-30\theta`$. There are only two types:

~~~math
 \begin{array}{c|l|l}
      &\text{middle exponents}&\text{high exponents}\\\hline
 M_2L_1 & x<y=t & \zeta\\
 M_4L_0 & x<y<x_3<t & \text{none}.
 \end{array}
~~~
Put $`w=x+y`$, $`\zeta=\nu d-z-w`$ in either case. In particular $`w,\zeta>b>.223`$, $`\zeta\ge k_1`$, $`\zeta>c_1`$. All displayed slots are separate primes, written $`r_x,r_y,r_t`$ etc.; $`r_y=r_t`$ in the first line. We divide by $`w\ge k_1`$ or $`w<k_1`$. The latter is possible only in the first line. Both cases have $`t\le\gamma+11\theta`$.

## 2. Two ranges and their thin exceptions

**Range I, $`w\ge k_1`$.** In this range $`2x+y>2l_1-10\theta\ge1/3-12\theta`$, so

~~~math
 2x-y>48\theta,\quad x>.0833,\quad
         u_1>.5-x-y/2-6\theta,\quad u_3<2x+y+12\theta.               \tag{2}
~~~
Also $`w<.5-c_1`$, with $`c_1\ge25/128+\gamma'_1/4-10.25\theta`$ and $`\gamma'_1\ge1/6`$, so $`x<.1316`$ and $`u_1>.285`$ eventually. For the four-middle type $`x>.105`$ by OS §6, in particular $`2x-t>.04`$ there. For the two-middle type $`t=y`$ in (2).

Omit in the four-middle type $`t-x\le100\theta`$; in the two-middle type omit only

~~~math
            y-x\le100\theta,\qquad 2x+y-2l_1\le1000\theta.          \tag{3}
~~~
Thus either $`t-x>100\theta`$, or $`t=y`$ and $`u_1>.5-x-y/2+499\theta`$.

**Range II, $`w<k_1`$.** Here $`t=y`$. By OS §6,
$`\gamma'_1>.223-11\theta,\ u_1<.277+11\theta,\ \gamma<.1385+6\theta`$. Thus

~~~math
 \begin{split}
  & x>h>.091,\qquad
    2\gamma-O(1/\ell)\le u_1<.5-w+11\theta,\qquad
    y\le\gamma+11\theta,\\
  & w<.25+17\theta,\qquad x<.126,\qquad 2x-y>.04.                  \tag{4}
 \end{split}
~~~
Indeed $`w+2y<.5+33\theta+O(1/\ell)`$ and $`2y>w`$. Omit the part

~~~math
                           \inf I_i-x\le100\theta.                   \tag{5}
~~~
There $`\gamma-x\in[-11\theta,101\theta]`$ and $`y-x\le112\theta`$.

**Payment for all three omissions.** They have total normalized absolute weight $`\ll_{\rm ls}\delta\theta^2/\sigma^2\ll_{\rm ls}\eta^{.8}`$. Apply the true two-root bound of AA §4 at fixed $`p_j,d`$, of cost $`\ll1/(p_j d\sigma)`$ apart from negligible common-factor and rounding errors. In the four-middle omission fix $`p_3`$ without narrowing, then after x put $`y,x_3`$ in intervals of width $`100\theta`$ and t in the strip of length $`\delta`$ given by the total. In (3), after x constrain y to width $`100\theta`$ and take $`p_1`$ with $`|2x+y-2(.5-u_1)|\ll\theta`$ by (2)–(3). In (5) constrain y as just noted and take $`p_3`$ with $`|\gamma-x|\ll\theta`$. In these last two cases the high prime lies in the strip of length $`\delta`$ given by the total. Every displayed prime exponent is bounded away from zero and the reciprocal cost of f, even unrestricted except for $`P^-f>Y,\ f\le N`$, is $`O(1/\sigma)`$. These are bounds on all the indicated tuples without multiplying by the bin count: drop the bin constraints after using them to force the narrow widths. The same absolute prices apply to the harmonic scalar if needed.

## 3. Every elementary box is covered

Use $`\tau=\theta/10^6`$ and auxiliary sieve index c of exponent $`\le\tau`$ supported through Y, as in HB. Open the three prime slots into at most 96 elementary factors, retaining the three blocks and the roughness on every elementary slot. The exponent sums per block are $`u_1,u_2,u_3`$ up to arbitrarily small mesh errors $`o_\eta(1)`$. The following intervals are available for the exponent v of **any elementary subproduct**:

~~~math
 \begin{array}{ll}
 (10\tau,t/2-10\tau),\\
 (x+10\tau,t+x/2-10\tau),\\
 (.5-t+10\tau,V_*),\qquad
       V_*= .49\ \text{in I},\qquad V_*=.5-90\theta\ \text{in II}.
 \end{array}                                                       \tag{6}
~~~
To see this, use [L, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) as in HB (5) with t instead of y. The dyadic exponent allocations of $`q_1,q_2,q_3`$ on $`dc`$ have upper bounds $`(A,C,.5-A-C+\tau)+o_\eta(1)`$, and the available intervals are

~~~math
 (A+10\tau,A+C/2-10\tau),\quad
 \begin{array}{c|c}
 (A,C)&(q_1,q_2)\\\hline
 (0,t)&(1,r_t)\\
 (x,t)&(r_x,r_t)\\
 (t,x)&(r_t,r_x)\\
 (.5-t,t)&(d/r_t,r_t)\\
 (.5-x,x)&(d/r_x,r_x).
 \end{array}
~~~
The leftover factor is $`q_3`$, including c. The middle two intervals overlap, and the final two overlap, since $`2x-t>48\theta`$ for all sufficiently small parameters. The second and third numerical hypotheses in L have respective upper exponents $`<1-18\tau+o_\eta(1)`$ and $`\le1+7/32+3.5C+2\tau+o_\eta(1)<1.81`$; the last spectral exponent is bounded in the same way as in HB §3.2. This gives all of (6) through $`.5-x/2-10\tau`$.

For the rest, apply LC on the overlapping interval

~~~math
                        .5-x/2-.001\le v\le V_* .
~~~
Precisely, its base X is N, residue is N, short dyad U is the chosen subproduct, long dyad V is the rest, with $`UV\asymp N`$. Its prime dyad S is $`r_x`$, its other dyad Q is $`(d/r_x)c`$. Thus in **LC notation**

~~~math
 u=v+o_\eta(1),\quad s=x+o_\eta(1),\quad
  .5-\delta-o_\eta(1)\le\log_N(QS)\le .5+\tau+o_\eta(1).
~~~
Here $`v+x-.5>.040`$ and $`.08<x<.14`$ with fixed margin. In I,
$`v/2+3x<.245+3(.1316)=.6398`$; in II it is $`<.25+3(.126)=.628`$. In both cases $`v\le.5-90\theta`$ eventually. LC (1) is valid with $`\kappa=\theta,\ \epsilon=\theta/20000`$, since $`\delta/\theta\to0`$. The parameters are fixed when taking N large. This proves the numerical windows (6).

Suppose no such subproduct exists. Every elementary factor has exponent tiny ($`\le10\tau`$), intermediate ($`[t/2-10\tau,x+10\tau]`$), or large ($`\ge t+x/2-10\tau`$). All tiny factors together have exponent at most $`960\tau`$. We now show there are **no intermediate factors** and only one large factor per block.

* In I let r be an intermediate exponent. Pair it with all of block 1 if outside that block and all of block 2 if inside block 1. Write $`u'`$ for the paired block exponent. By (2),

~~~math
       u'+r>.5-x+(t-y)/2-6\theta-10\tau>.5-t+10\tau
~~~
when $`t-x>100\theta`$. In the other retained case use the improved bound with $`+499\theta`$ instead of $`-6\theta`$. In either case

~~~math
        u'+r\le(1-u_1)/2+x+10\tau<.3575+.1316+10\tau<.49.
~~~
This hits (6), impossible. Two large factors in any block are impossible as $`2t+x-20\tau>u_3`$ by (2) for $`t-x>100\theta`$, and otherwise $`u_3\le1-2u_1<2x+y-998\theta`$.

* In II an intermediate exponent r can be paired with a **different** block among 2 and 3. The paired exponent satisfies $`u'\ge u_2\ge w+\gamma-11\theta-O(1/\ell)`$ by (4). Hence

~~~math
   u'+r+y\ge w+\gamma+1.5y-11\theta-10\tau-O(1/\ell)
            \ge 2.25w-23\theta>.5+10\tau,
~~~
since $`w>.223`$. Also $`u'+r\le.5-\gamma+x+10\tau<.5-90\theta`$ off (5). This again contradicts (6). Two large factors do not fit in the first block since $`2y+x-20\tau>1.5w-20\tau>.334`$. If they occur in block 2 or 3 choose the smaller exponent r of these two and pair it with block 1. Then $`r\le u_3/2`$ and $`u_1+r<.277+11\theta+.195<.49`$ for small parameters. But

~~~math
   u_1+r+y\ge 2\gamma+2y+x/2-10\tau-O(1/\ell)
        \ge 4y+x/2-23\theta\ge 2.25w-23\theta>.5+10\tau ,
~~~
another contradiction.

Thus every block has exactly one large factor because $`u_1>.22`$. Each is free, not a truncated Möbius variable, since its exponent is at least $`t+x/2-10\tau>.12`$ and the Möbius cutoff is $`.025`$. This is the three-smooth-factor alternative with remaining exponent at most $`960\tau`$. All decisions in the proof are made at representatives of the boxes, with the stated power margins preserved under the logarithmic meshes.

## 4. Actual weights and the final scalar

Use HB §§3.1–3.2 and [the four-middle note §4](terminal-four-cover.md) on the true prime intervals. The Heath–Brown expansion with cutoff $`N^{.025}`$ and order 16 inserts the roughness through $`N^{1/(\log\log N)^3}`$ on all elementary factors before grouping. Every short subproduct in (6) contains an elementary slot of exponent at least $`9\tau/96`$ eventually, so after fixing the others the rough free or rough Möbius convolution there gives the needed all-orders Siegel–Walfisz estimate, including the actual interval and auxiliary coprimality. The cutoff $`\Omega\le\log\log N`$ at the grouping step has every-log-power accuracy on this rough support. The accompanying fixed logarithmic normalizations, cells, dyads including the unit if needed, and the original boundary costs are exactly those of HB. For LC the coefficients on $`r_x`$ and $`(d/r_x)c`$ separate, with all slot comparisons frozen on disjoint ordered intervals and the latter factor uniquely split at Y. The signs of d are separated before the positive brackets, and one assignment is made per box in a fixed priority order, never one count for every possible witness.

In the three-large-factor case use HB §3.3. Remove the roughness of those free factors by the three small-prime inclusion-exclusions truncated at $`e_j\le N^\tau`$, paying their smooth reciprocal tails as there. Use [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) at scale $`X'=N/e`$, $`e=e_1e_2e_3`$, residue $`N\bar e\bmod dc`$ when $`(e,dc)=1`$; otherwise the discrepancy vanishes. The modulus dyads are $`R'\asymp r_t`$ and $`Q'\asymp dc/r_t`$. The residual exponent is $`\le960\tau+o_\eta(1)`$, whereas $`\log_N R'=t+o_\eta(1)>.11`$ (since $`2t\ge w>.223`$) and $`\tfrac12\log_N Q'\ge(.5-\delta-t)/2-o_\eta(1)>.16`$. Thus for $`Q'R'=(X')^{.5+\Delta}`$ with $`\Delta\le3\tau+o_\eta(1)`$ both inequalities with losses $`4\Delta`$ and $`2\Delta`$ have power slack. As in HB the sum of $`1/e`$ costs only three log powers.

These estimates prove HB (6) on the two exact retained ranges off the omissions: writing $`\mathcal D_i`$ for the d set in question, $`E_i`$ for the corresponding true n test and $`b_G=(\ell/N)\sum G`$,

~~~math
 H^{-1}\sum_{m+n=N}G_i(m)E_i(n)
 =2b_{G_i}\ell V_0(Y)\sum_{d\in\mathcal D_i}\frac{\mu(d)}d
       + O_J(b_{|G_i|}\eta^J)+o_\eta(1)
~~~
for every fixed positive J, with $`V_0(Y)=\prod_{p\le Y}(1-1/p)`$. In particular this uses true reflection, the same sign orientation, and a principal term **reassembled** from all the elementary cases.

For the scalar one may restore the three thin omissions at the absolute prices in §2, returning to all of OS (5a). Use OS §4 with $`g=\eta^{.20}`$. In $`M_2L_1`$ solve for $`\zeta`$ at fixed strip total and in $`M_4L_0`$ for t. The additional faces in (5a) involving $`\zeta`$ or $`\zeta+x_3`$ have nonzero x coefficient after substitution; the $`w,x`$ comparisons have no dependence on the small part exponent. These give the same $`O(\delta/g)`$ sup and Lipschitz bounds before removing the cap and $`O(\delta/g^2)`$ afterwards. The signed rough cumulative of scale $`\sigma`$ cancels the external $`\ell V_0(Y)\ll1/\sigma`$ as in AA §3. Sum with the actual bin masses $`b_{|G_i|}`$, of bounded total. Combining the earlier OS deletions and the absolute omissions proves (1). No separate signed conclusion on a subset of the regular part follows from this calculation.

