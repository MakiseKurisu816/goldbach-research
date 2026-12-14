# The centre of the two-high regular branch on the true terminal triple

Use [CTO §1](complete-terminal-overshoot.md) throughout, **but now consider regular occurrences only**. The distribution input is [the Hecke fourth-moment lift](hecke-fourth-lift.md), abbreviated H4. This note makes no use of an overshooting middle pair or of a modulus prime at exponent $`.08`$ to $`.14`$ in the two-high case.

## 1. The precise partition and a true arithmetic deletion

Write $`u_j=\nu p_j`$, $`m=p_1p_2p_3\in J_+`$, $`u_1<u_2<u_3=.5-\gamma`$ with $`\gamma>25/224`$, $`G_i=-2`$ on each refined bin and zero otherwise. As in CTO use $`\delta=\eta^{.999},\sigma=\eta^{.9995},Y=N^\sigma,\theta=\eta^{.9}`$ or $`\eta^{.99}`$. Write $`a=\sup I_i+10\theta`$, $`b=(25/32+\inf I_i)/4-10\theta`$, and require the original $`Y`$-rough squarefree test on $`n=N-m`$ and $`D<d\le B,d\mid n`$ with $`\neg\Xi(d)`$. Use $`H=\mathfrak S(N)N/(2\ell^2)`$.

Here f denotes the whole part of d through $`N^b`$, **not** just through $`N^{b-a}`$. The regular condition is $`z=\nu f<a`$. Then $`d=fR`$ with $`P^-R>N^b`$; the angular exclusion is automatic. Since $`\nu d>.5-2\delta`$ eventually, $`a<.168`$ eventually and $`b>.223`$, R has exactly one or two prime factors. In the one-high case $`\mu(d)=-\mu(f)`$. The small part can contain an LC-sized prime only if that prime is actually present below a, not merely because its total z reaches such a size. In the two-high case write

~~~math
       d=f\,r_xr_y,\qquad b<x=\nu r_x<y=\nu r_y,\qquad
       0\le z<.5-2b<.054,\qquad x<.25.                              \tag{1}
~~~
In particular $`\mu(d)=\mu(f)`$, $`z<a`$ automatically, and $`\Xi(d)`$ is impossible: a two-slot witness would have to use only f and exceed $`.1`$ in total. The upper bound on z precludes even a single prime of exponent $`.08`$ there. Every factor of a $`Y`$-rough squarefree f with this total is automatically below the cutoff.

Use the refined bins of [OS](terminal-overshoot-shapes.md), with $`k_1`$ the **upper** endpoint of the $`\gamma'_1=.5-u_1`$ cell plus $`10\theta`$. Let $`E_i^c`$ be the signed sum with the original n test on exactly (1) with

~~~math
                                x\ge k_1.                            \tag{2}
~~~
Then

~~~math
       \boxed{\qquad
           \sum_i H^{-1}\left|\sum_{m+n=N}G_i(m) E_i^c(n)\right|
                         \ll_{\rm ls}\delta .\qquad}                 \tag{3}
~~~
This includes the entire two-high branch for $`u_1\ge .278`$ at all sufficiently small parameters. In particular it treats the actual central triple, not only a three-free-slot alternative of an opened identity. The remaining two-high part has $`u_1<.5-x+11\theta<.277+11\theta`$, $`\gamma\le .1385+6\theta`$ eventually. Both signs remain possible as a function of f. The one-high case is **not** included in (3).

## 2. Distribution on the actual pairs

Apply the positive-part roughness brackets of [AA §2](adaptive-angular-cutoff.md) with auxiliary index c on primes through Y and $`\nu c\le\tau=\theta/10^6`$. Their two orders work since $`\tau/\sigma\to\infty`$ as a power. Fix the bin and make the ordered prime partitions of AA on the actual primes, including the comparisons in (1)–(2). For these positive counts take H4 at $`X=N`$ and residue N. Its first sequence is the prime $`p_1`$, the other consists of products $`p_2p_3`$. Its prime modulus factor is $`r_x`$, and its remaining modulus factor is $`f r_y c`$. The latter splits uniquely at Y, then at $`N^b`$, including the unit cases. In particular the sign of f and the c sieve weights can be separated from the $`r_x`$ interval on the box. No arbitrary selection on $`q r_x`$ is asserted.

In H4 notation the dyad exponents have

~~~math
  u=u_1+o_\eta(1)\le1/3+o_\eta(1),\qquad
  s=x+o_\eta(1)\in[.22,.2505],\qquad
  u+s\ge .5+10\theta-o_\eta(1)
~~~
and $`|\log_N(QS)-.5|\le\delta+\tau+o_\eta(1)`$. Thus $`\kappa=\theta`$, $`\epsilon=\theta/20000`$ are available eventually. The first prime has all-orders Siegel–Walfisz with interval endpoints and auxiliary coprimality, and is far above $`N^{1/(\log\log N)^3}`$. Ordered disjoint cells give a one-bounded second coefficient; coincident cells are paid before using the estimates. These and the costs of the fixed-parameter logarithmic meshes, local rates $`1/(p-1)`$, true common-factor and square exceptions, and the recovery of the product density are precisely AA §2. This gives its formula (4) here:

~~~math
 \frac1H\sum_{m+n=N}G_i(m) E_i^c(n)
    =2b_{G_i}\ell V_0(Y)\!\sum_{d\text{ in (1)–(2)}}\frac{\mu(f)}d
             +O_J(b_{|G_i|}\eta^J)+o_\eta(1)                        \tag{4}
~~~
for every fixed J. The scalar counts squarefree $`Y`$-rough d with these comparisons, not an arbitrary signed choice after observing the row.

## 3. No cap on f is needed in the scalar

For the limiting signed harmonic measure of f at fixed parameters use the cumulative $`\varrho(z/\sigma)`$ on $`z\ge0`$, with its unit atom at zero, as in AA §3. There is **no upper-prime correction convolution** here: the upper support $`z<.054`$ forced by (1) already puts every factor of f below $`N^b`$. Specifically, writing $`K=\max(b,k_1)`$, the limiting integral for the two prime slots at fixed z is

~~~math
       F_i(z)=\int_{.5-\delta}^{.5}
           \int_{K}^{(v-z)/2}
                         \frac{dx\,dv}{x(v-z-x)},
~~~
where the inner integral is zero when its upper endpoint is at most K. This follows by reciprocal PNT on the ordered pair; equal and previously fixed boundaries have zero measure in these two coordinates. Here $`F_i`$ vanishes for $`z\ge .5-2K`$ and has $`\|F_i\|_\infty+\operatorname{Lip}F_i\ll\delta`$ uniformly in i since both prime exponents are above $`.223`$. Integration by parts against the signed cumulative, **including the unit**, therefore yields

~~~math
       \left|\int_{[0,\infty)}F_i(z)\,d\varrho(z/\sigma)\right|
        \le \operatorname{Lip}(F_i)\int_0^\infty\varrho(z/\sigma)\,dz
        \ll \delta\sigma.
~~~
Since $`\ell V_0(Y)\ll1/\sigma`$ and $`\sum_i b_{|G_i|}\ll1`$, (4) proves (3). In particular an individual positive or negative f subfamily should not be booked separately in the proof of (3).

## 4. Genuine rows of both signs outside (2), and a distribution test

Consider centres

~~~math
 (u_1,u_2,u_3)=(.235,.380,.385),\qquad
    x=.248,\qquad
 \begin{cases}
 f=1,\\
 f\text{ a prime with } .001<\nu f<.002.
 \end{cases}
~~~
Choose $`N/2<m<3N/4`$, allow each displayed m coordinate and x a neighborhood of radius $`10^{-5}`$, and impose the lower interior part of the original strip

~~~math
               B N^{-.8\delta}<f r_x r_y\le B N^{-.7\delta}.
~~~
Then $`y`$ is near $`.252-\nu f`$, above x. All slots satisfy the regular tests with room: $`\gamma`$ is near $`.115`$, $`b`$ near $`.2241`$, and $`k_1`$ near $`.265`$. This is outside (2). The two signs give respectively $`\mu(d)=+1,-1`$ and hence $`-U(m)\mu(d)=+2,-2`$ in the negative mixed term, **per occurrence**.

Both examples really occur on every sufficiently large even target. In this interior part alone one can take the auxiliary sieve exponent $`.1\delta`$ rather than $`\tau`$. Its ratio to $`\sigma`$ tends to infinity, and the entire modulus $`dc\le N^{.5-.6\delta}`$ is below half by a fixed power in the first limit. Ordinary Bombieri–Vinogradov for the triple convolution suffices. Explicitly, on fixed ordered prime intervals the coefficients on $`p_1`$ and $`p_2p_3`$ are bounded and each is Siegel–Walfisz with auxiliary coprimality by the prime theorem in progressions. In the multiplicative character proof group primitive conductor $`s`$ and write $`q=ds`$ (here d is the remaining modulus index only). The contributions of $`s\le\ell^{J_0}`$ use Siegel–Walfisz; on each larger conductor dyad $`s\asymp S'`$ Cauchy and the multiplicative large sieve give, up to fixed log powers, at most

~~~math
       \frac1{\varphi(d)}
       \left(\frac{N}{S'}+\frac{N}{\sqrt{\min(U,V)}}+\sqrt N\, S'\right)
~~~
for lengths $`U,V`$ of $`p_1,p_2p_3`$, $`UV\asymp N`$, using the two coefficients with units at d. Sum d by its reciprocal totient. The two latter terms have a power saving since $`\min(U,V)>N^{.22}`$ and $`S'\ll N^{.5-.6\delta}`$, and $`J_0`$ can absorb all mesh costs. Thus the true positive brackets of AA §2 work separately on these fixed-sign subsets, with the square and common-prime corrections unchanged. The harmonic mass of d in each case is $`\asymp\delta`$ by reciprocal PNT, including the prime f window in the second case. The actual triple has $`b_{|G|}\asymp1`$ by first shrinking the $`p_1,p_2`$ windows and then counting $`p_3`$ by PNT. Each example therefore has normalized absolute mass $`\asymp_{\rm ls}\delta/\sigma`$. This interior argument **does not** settle the full-strip signed sum.

For a concrete diagnostic at the same slot positions the H4 short prime $`p_1`$ is too small, and $`2u_j+x>1`$ for both $`j=2,3`$. The three original primes are not smooth sequences for [Maynard III Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10). In an HB expansion the special boxes with just three free large slots and tiny residual do meet the Type III conditions at $`R'\asymp r_x,\ Q'\asymp dc/r_x`$. But there are also admissible **elementary** boxes of the form

~~~math
              (.235),\qquad (.190,.190),\qquad (.192,.193)
~~~
with all truncated Möbius slots equal to 1. These are boxes of the expanded identity, not a claim that an actual prime splits as two nonunits. Even after selecting the three largest free variables the remaining exponent is $`.380`$, whereas $`\min(\nu R',\nu Q'/2)\le1/6+o_\eta(1)`$ for any near-half split. Any nonempty elementary subproduct of exponent below $`.34`$ is too small to pair with either quarter-sized prime in H4. This identifies a specific obstruction to that combination of sufficient criteria; it is not an impossibility theorem for other methods.

