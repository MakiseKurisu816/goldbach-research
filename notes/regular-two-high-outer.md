# The outer two-high regular branch: one more prime range and the four- or five-slot residual

Use [TRH](regular-two-high-centre.md) for the real regular occurrences, and [H4+](hecke-exceptional-interpolation.md) for the dispersion estimate. The first assertion below is about **actual reflected prime triples**. The second is a reduction of the residual **discrepancies**, not a new condition on the factorization of those primes.

## 1. A further true range

Keep TRH (1), the real tests and all its bins. Thus $`m=p_1p_2p_3\in J_+`$ with increasing exponents $`u_j=\nu p_j`$, $`\gamma=.5-u_3>25/224`$, $`G_i=-2`$ on bin i, and $`n=N-m\in J_-`$ squarefree with $`P^-n>Y`$. The modulus divisor in the strip is $`d=f r_xr_y`$ with

~~~math
  b<x=\nu r_x< y=\nu r_y,\qquad z=\nu f<.5-2b<.054,\qquad
  \nu d\in(\nu B-\delta,\nu B],\quad \mu(d)=\mu(f).
~~~
Use the bin endpoints $`l_j\le.5-u_j\le l_j+\theta`$ and $`k_j`$ the upper endpoint plus $`10\theta`$. Besides the centre $`x\ge k_1`$, take **only** the new part

~~~math
                     x<k_1,\qquad x\le2l_2-10\theta.                \tag{1}
~~~
Let $`E_i^{(1)}(n)`$ count its occurrences with the displayed sign. Then

~~~math
       \sum_i H^{-1}\left|\sum_{m+n=N}G_i(m)E_i^{(1)}(n)\right|
                           \ll_{\rm ls}\delta .                     \tag{2}
~~~

Indeed use the true-prime argument of TRH §2 with $`p_2`$ now the short variable and $`p_1p_3`$ the other coefficient. We have $`u_2\ge(1-u_3)/2-O(1/\ell)>.305`$, $`u_2+x>.528`$, and $`2u_2+x\le1-10\theta`$. Take $`S`$ the $`r_x`$ dyad, $`Q`$ the $`f r_y c`$ dyad, $`c`$ the auxiliary index through $`Y`$ with $`\nu c\le\theta/10^6`$. These meet H4+ (1) with $`\kappa=\theta`$, $`\epsilon=\theta/20000`$ eventually since $`\delta=o(\theta)`$. The prime sequence is rough and Siegel–Walfisz and the ordered masks separate as in TRH. Thus TRH (4) holds with (1) in place of its centre. Replace the inner x range in TRH §3 by

~~~math
                  b<x<\min\{k_1,2l_2-10\theta,(v-z)/2\}.
~~~
An empty range has zero mass. The integral is still uniformly Lipschitz in z with constant $`O(\delta)`$ and vanishes outside $`[0,.054]`$. This gives (2) by the same signed partial summation including the unit.

For instance $`(u_1,u_2,u_3)=(.245,.370,.385)`$, $`x=.245`$, $`z=0`$ or $`.001<z<.002`$ lie in the new range with room. On the lower interior strip of TRH §4, allowing those same small neighborhoods, both signs again have actual normalized absolute mass of order $`\delta/\sigma`$ by the same below-half argument.

## 2. What is left on actual occurrences

Below write $`\tau=\theta/10^6`$. We can further omit

~~~math
                            x\ge .25-100\theta                       \tag{3}
~~~
from this two-high branch at a total **absolute** cost $`O_{\rm ls}(\delta\theta^2/\sigma^2)=O_{\rm ls}(\eta^{.8})`$. Indeed here $`z<200\theta`$. Use the real two-root bound in [AA §4](adaptive-angular-cutoff.md) at fixed $`p_3,d`$, for which $`\nu p_3<.389`$ leaves ample room. Summing over $`p_3`$ costs $`O(1)`$ in reciprocal weight. First take $`f\le N^{200\theta}`$ with $`P^-f>Y`$, costing at most
$`\prod_{Y<p\le N^{200\theta}}(1-1/p)^{-1}\ll\theta/\sigma`$
including the unit. The $`r_x`$ range costs $`O(\theta)`$ and $`r_y`$ in the strip at most $`O(\delta)`$. The sieve costs the final $`1/\sigma`$. This is one upper bound after dropping the bin conditions, not a cost per bin.

After TRH (2), (1) and (3), every remaining occurrence satisfies

~~~math
 \begin{split}
  &2l_2-10\theta<x<\min(k_1,.25-100\theta),\qquad
                       u_3\ge u_2>.5-x/2-6\theta,\\
  & 2\gamma-O(1/\ell)\le u_1<x+12\theta,\quad
       \gamma<x/2+6\theta,\qquad z<.5-4\gamma+24\theta.              \tag{4}
 \end{split}
~~~
Here $`\sum u_j=\nu m\le1`$. We retain the sign $`\mu(f)`$ in this final range. In particular the earlier $`.235,.380,.385`$ test with $`x=.248`$ is still present.

## 3. Sufficient distribution conditions on (4)

Use [HB §3](terminal-hb-overshoot.md) with its three original blocks for the $`p_j`$. As there, one applies upper and lower brackets to positive counts on each sign of $`\mu(f)`$ separately. For the auxiliary c through Y now use

~~~math
                  \nu c\le \tau/10^6,\quad
                \kappa=\tau,\qquad \epsilon=\tau/20000.
~~~
These still have $`\tau/(10^6\sigma)\to\infty`$ as a fixed power. In particular $`\delta=o(\tau)`$ and all the moduli $`dc`$ are within the window $`\epsilon`$ of exponent $`1/2`$ eventually. For each bracket and bin it suffices to estimate the corresponding signed sum of

~~~math
       1_{m\equiv N\bmod dc}
                -1_{(m,dc)=1}/\varphi(dc),\qquad (dc,N)=1,           \tag{5}
~~~
with those actual coefficients. The principal terms on the entire bin (4) are $`O_{\rm ls}(\delta)`$ after signed reassembly and summation as in §1: the x interval is again bounded by fixed bin endpoints and $`(v-z)/2`$. No claim about a principal term restricted to some of the elementary boxes is needed.

Open HB with the common cutoff $`z_0=N^{1/(\log\log N)^3}`$, elementary Möbius truncation $`N^{.025}`$, and at most 96 elementary slots in all. Use the logarithmic meshes and smooth free weights of HB. On a retained box all the original prime comparisons are frozen on the three entire blocks, and one may decide the following alternatives on a representative point, allowing $`o_\eta(1)`$ in the dyadic exponents. All prime-order, endpoint, power, mesh and smoothness costs are as in HB §§3.1–3.3. Write u for the exponent of any elementary subproduct of m. An available subproduct with

~~~math
          10\tau<u<x/2-10\tau
       \quad\hbox{or}\quad
         .5-x+10\tau<u<.5-x/2-10\tau                                \tag{6}
~~~
eliminates that box of (5) with every logarithmic saving.

Indeed, in the first interval take the H4+ modulus groups $`(Q,R,S)`$ from

~~~math
                       (c,\ f r_y,\ r_x).
~~~
The R group is entirely $`Y`$-rough, hence rough through $`z_0`$, and the product with the S prime is uniquely recovered by the ordered disjoint intervals and the small part cutoff. Choose containing dyads for the groups and the RS product (the latter intervals have ratio $`1+O_\eta(\ell^{-T})`$). With $`v=u+\nu d-x`$ and $`s=x`$ up to dyadic errors we have $`v+s>.5+9\tau`$ and $`2v+s<1-19\tau`$ eventually. In the second interval take $`(Q,R,S)`$ from $`(cf r_y,1,r_x)`$, so $`v=u`$ to the same accuracy and both inequalities hold again. The coefficients really separate, including the individual bracket coefficient on c, and the representation in Q in the second interval is unique by the split at Y. On m the clipping, log normalization and all-orders Siegel–Walfisz verification of HB §3.2 apply with a constituent of exponent $`\ge9\tau/96`$ on the short side. This proves the assertion by H4+. In particular (6) is not being used on a short unrestricted sequence without the required roughness or with an arbitrary joint choice on the product modulus.

We also eliminate a box when three non-tiny free slots can be chosen leaving the total exponent of all others at most

~~~math
                               x/2+8\theta.                          \tag{7}
~~~
Here and below a slot is tiny if its exponent is at most $`10\tau`$. For this claim all three chosen free slots in the application have exponent at least $`.11`$. Apply HB §3.3, opening the roughness on those three slots through individual smooth divisors $`e_j\le N^\tau`$ and paying the same Rankin tails. Use [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) with $`X=N/(e_1e_2e_3)`$, $`R'\asymp r_x`$, $`Q'\asymp dc/r_x`$, residue $`N\overline{e_1e_2e_3}`$ and $`Q'R'=X^{1/2+\Delta}`$, $`\Delta\le3\tau`$ eventually. Condition (7) is below both $`x-12\tau`$ and $`(.5-\delta-x)/2-6\tau`$ by fixed power margins since $`x>.223`$ and $`.25-x>100\theta`$. Thus the two M conditions hold, with units handled as in HB. The three logarithmic reciprocal costs of the $`e_j`$ are harmless. The unspecified slots, including any $`z_0`$-roughness on them, go into M.

## 4. Exact shape of the unestimated boxes

Assume (4), no subproduct (6), and ignore the already estimated alternative (7). A non-tiny slot has exponent at least $`x/2-10\tau>.11`$, hence is a free slot, not an elementary Möbius slot. The total tiny exponent is at most $`960\tau<.001\theta`$. We allow a further $`\tau`$ in the original block endpoint inequalities to account for choices of representative.

Each block contains at least one non-tiny slot. The first block has at most two, by $`u_1<x+12.1\theta`$. Suppose one of blocks $`j=2,3`$ has at least three. Its smallest non-tiny exponent r is at most $`u_j/3`$. Then $`u_1+r>.334>.5-x+10\tau`$. But, writing k for the other of 2 and 3,

~~~math
  u_1+r\le1-u_k-2u_j/3+\tau
               \le1/6+5x/6+11\theta<.5-x/2-10\tau.
~~~
The last inequality follows from $`(1-4x)/3> 400\theta/3`$. This contradicts (6), which permits the entire first block in the chosen product.

Now assume the first block has two non-tiny slots. Its smaller exponent satisfies $`x/2-10\tau\le r\le x/2+6.1\theta`$. Also $`u_1\ge x-20\tau`$, so both other blocks have exponents within $`6.2\theta`$ of $`.5-x/2`$. If one of them has two non-tiny slots $`r'\le r''`$, then

~~~math
 r+r''\ge .25+x/4-3.2\theta>.5-x+10\tau .
~~~
The absence of (6) gives $`r+r''\ge .5-x/2-10\tau`$, implying $`r''\ge .5-x-6.2\theta`$ and $`r'\le x/2+12.5\theta`$. But then

~~~math
   .5-x+10\tau<1.5x-30\tau\le u_1+r'
                \le1.5x+25\theta<.5-x/2-10\tau ,
~~~
again impossible. If both other blocks are single, the smaller first slot and the tiny slots together obey (7). This disposes of the two-slot first block.

Thus the first block is single. If both other blocks are single, (7) applies immediately. The only unresolved shapes, in order of the **original** blocks, are

~~~math
                            (1,2,1),\qquad(1,1,2),\qquad(1,2,2).   \tag{8}
~~~
All pairs of distinct non-tiny slots in these shapes have sum at least $`.5-x/2-10\tau`$. Indeed, for any non-tiny slot r in either of the last two blocks, pairing it with the non-tiny first slot $`r_1`$ gives $`r_1+r>.334>.5-x+10\tau`$. Hence $`r\ge .5-x/2-r_1-10\tau\ge .5-1.5x-12.2\theta`$. Pairs not using $`r_1`$ therefore have sum at least $`1-3x-24.4\theta>.5-x+10\tau`$ since $`.25-x>100\theta`$. Apply the absence of (6) once more. In particular if both later blocks split and $`r_j\le r'_j`$ denote the non-tiny slots within each, then

~~~math
               (r'_2-r_2)+(r'_3-r_3)\le x-u_1+21\tau .
~~~

This is a conditional reduction in the following precise sense. To obtain the analogue of (2) on the remaining actual range (4), it suffices to have every log-power saving for (5) on the retained HB boxes (8) with the stated coefficients, before reassembling the positive brackets. The known savings on all other boxes and the full-bin principal term do not provide such a bound. The example $`(.235),(.190,.190),(.192,.193)`$ at $`x=.248`$ passes these residual tests. Neither these elementary sizes nor the signs of individual terms in their expansion give a sign for the true reflected count.

