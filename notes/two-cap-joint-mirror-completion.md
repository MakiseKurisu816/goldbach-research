# A real two-cap calibration and simultaneous completion of two parity-sensitive slots

This uses TC = [the asymmetric two-cap comparison](asymmetric-two-cap.md), PL = [A fixed positive lower bound for the actual left correction against reflected primes](prime-left-correction-template.md), PS = [Two sign reversals when one large prime slot is completed](large-slot-parity-completion.md) and MT = [the mirrored negative template](mirrored-negative-template.md). We work in the **asymmetric TC comparison**, not the angular comparison of PS or MT. The same good left labels can be used, but their assigned net values have to be recomputed. The second result below completes the two distinct proposed slots **together**, allowing all the feasible numbers of small extra primes. We do not infer a sign on the rest of the comparison.

## 1. Matched strip and full assigned amounts

Use the definitions of TC §1, with even $`N`$, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$, $`J=[N/\ell^8,N-N/\ell^8]`$, $`J_-=\{m\in J:m<N/2\}`$, $`n=N-m`$, $`P`$ the prime indicator, $`S_B`$ the balanced squarefree semiprime indicator, and $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full singular series. Choose

~~~math
 \delta=\eta^{.999},\quad D_L=B/N^\delta,\quad
 L=\log(1/\eta),\quad a=1/L,\quad \alpha=\eta,\quad
 \beta=\eta\ \text{or}\ a^2.
~~~
As throughout TC, take $`\eta>0`$ sufficiently small and fixed before even $`N\to\infty`$. Use $`D_L`$ **only on the left**, in the full strip $`C_\eta=M_{\eta,B}-M_{\eta,D_L}`$ and its associated $`A^L_\eta,B^L_\eta`$. This keeps $`|T_\eta^-|`$ but uses the matched strip for the additional correction. On the right keep the original TC rule:

~~~math
 A_\beta^R(n;m)=
 \begin{cases}
 W_\beta(n)-P(n)-S_B(n),&\gamma(m)\le a/2,\\
 M_{\beta,B/N^{a/4}}(n)-P(n)-S_B(n),&\gamma(m)>a/2 .
 \end{cases}
~~~
Here $`W_\beta`$ uses Möbius signs over the **distinct** divisors having a legal split $`ij`$ with $`i\le N^a,\ j\le B/N^a`$ on the squarefree $`N^\beta`$-rough support, and $`\gamma`$ is the gap from the last divisor at or below $`\sqrt N`$ in base-$`N`$ exponent.

For a left subset $`G`$ define its entire one-orientation assigned amount

~~~math
 \mathcal B(G)=\sum_{m\in G}
       \big(B_\eta^L(m)P(N-m)+A_\eta^L(m)A_\beta^R(N-m;m)\big).
~~~
Then $`g(N)/(2H)\simeq\mathcal B(J_-)/H`$, where $`\simeq`$ denotes an error $`O_j(\eta^j)`$ in absolute limsup for every fixed $`j`$. Indeed the left prefix test against primes in TC (6) now has exponent margin $`\delta`$ and roughness exponent $`\eta`$, with grouped sieve orders $`\gg\delta/\eta=\eta^{-.001}`$; hence its errors are still superpower-small. The signed reciprocal sum is covered by TC (5) at $`\eta`$. The composite test has largest prime $`\le N/D_L`$ on nonzero rows, as in TC §3, and the added comparisons use only the left prime slots. Its ordinary distribution and its upper extension on the actual gap $`\le a/2`$ are unchanged. The latter still uses the legal slot in $`[N^{.75a},N^a]`$ for the right modulus above $`B/N^{a/4}`$. The signed mass bound, square and common-prime costs and $`S_B`$ estimate are those of TC. Thus its three tests and the exact identity $`A_\eta^L-B_\eta^L=1_{J_-}(M_{\eta,D_L}-P-S_B)`$ prove the assertion. This change of left strip is important: no pointwise assertion below is made with the wider TC left strip $`B/N^{a/4}<d\le B`$.

## 2. Disjoint labels and exact parity

Set

~~~math
 T_0=10^{20},\quad \sigma_0=T_0\delta<\zeta_0=10^{-9},\quad
 Z=N^{\sigma_0},\qquad \xi=10^{-5},\qquad b=.100,\quad
 c=.00006,\quad d=.00095 .
~~~
Use seven distinct prime slots $`\lambda=(p,s_1,s_2,t,q_2,q_3,q_4)`$ as in PL:

~~~math
 \begin{aligned}
 \log_N(p,s_1,s_2,t)/\delta&\in(4,5,6,9)+(-.01,.01]^4,\\
 \log_N q_2&\in(.029,.031],\quad \log_Nq_3\in(.074,.076],
                      \quad\log_Nq_4\in(.001,.002].
 \end{aligned}
~~~
Let $`Q`$ be a product of $`r`$ distinct primes of exponent $`>b`$, and $`E`$ a product of $`k`$ distinct primes of exponents in $`(c,d]`$. Require $`r\ge1,\ k\ge0`$, with each set of primes taken in increasing order. Define

~~~math
 R=Q E q_2q_3q_4,\qquad h=Rps_1s_2t,\qquad
               11.49<\log_N(B/R)/\delta\le11.51.
~~~
Thus $`x=\log_N(Q E)`$ lies in an interval $`I_\lambda\subset(.390,.396)`$ of width $`.02\delta`$ eventually. Necessarily $`1\le r\le3`$ and $`k\le4933`$. The word completion below means **all** such $`Q,E`$ with $`Q>1`$, not the separate case $`Q=1`$.

Write $`G_{r,k}`$ for the left integers

~~~math
 N/4\le m=hf<N/2,\quad \mu^2(m)=1,\quad P^-f>Z
~~~
with no extra crossing, namely no

~~~math
        B/p<x'yu\le B,\qquad
  1<x'<R,\quad x'\mid R,\quad y\mid ps_1s_2t,\quad u\mid f.
~~~
This includes proper divisors splitting either prime product. There is **no condition** on the reflected integer. Let $`\Sigma_{r,k}`$ denote the reciprocal $`h`$ sum before testing $`f`$, and $`\Sigma=\Sigma_{1,0}`$.

The enumeration of PL §2 and MT §2 still holds. In the full critical interval $`(B/p,B]`$ only the cases $`x'=R,u=1`$ or $`x'=1,u=f`$ are possible: use $`RZ>B`$ and $`m/(RZ)<B/p`$. Among divisors not containing $`p`$, the four contributions are $`Rt,Rs_1s_2,fs_1s_2,ft`$, with signs $`-\mu(R),\mu(R),\mu(f),-\mu(f)`$. Among **all** divisors the only one in $`(D_L,B]`$ is $`d_*=Rs_1s_2`$: the deficits in units $`\delta`$ for $`RY`$, $`Y\mid s_1s_2t`$, are up to $`.04`$ the values $`11.5,6.5,5.5,2.5,.5,-2.5,-3.5,-8.5`$; one also tests these values minus $`4`$, their negatives, and $`4`$ minus these values, all within $`.06`$ eventually. Thus $`V_\eta=0`$ and $`C_\eta=\epsilon_{r,k}:=(-1)^{r+k+1}`$. The four primes below $`Z`$ and the unique $`d_*`$ recover $`R`$; the disjoint prime ranges recover every remaining slot. Good labels are unique and the sets are disjoint, even when $`f`$ has further primes in the same allowed ranges.

As $`\gamma(m)\le\delta+A\log\ell/\ell<a/2`$, the true near rule holds. On the two signs the **actual** pair of left values $`(A^L_\eta,B^L_\eta)`$ is respectively $`(0,1)`$ and $`(1,0)`$. It follows that

~~~math
 \frac{\mathcal B(G_{r,k})}{H}\simeq
             \epsilon_{r,k}\,\frac{[1_{G_{r,k}},P]}{H}.            \tag{1}
~~~
For the positive sign this is exact. For the negative sign the actual amount is $`[1_G,W_\beta-P-S_B]`$, not a pointwise negative prime indicator. Apply TC §3 to $`1_G`$ itself: its mass is bounded by the rough count, its largest prime is $`\le N/D_L`$ thanks to $`d_*`$, and $`d_*`$ supplies the near subset in the balanced convolution. At fixed $`\eta`$ the tests of assignments and extra crossings are finite Boolean combinations of single-integer product comparisons. A repeated $`p`$ in $`px'yu`$ creates a power two, still monotone in that coordinate with the same mesh error. No comparison uses the opposite integer. The hypotheses of the TC composite test thus hold, giving $`[1_G,W_\beta]/H\simeq0`$ and $`[1_G,S_B]/H=o_\eta(1)`$. This is an aggregate cancellation over the entire indicated set of **left** integers; it cannot be restricted to selected right witnesses. The number of index pairs is bounded absolutely. Also $`\liminf_N\Sigma/\sigma_0>10^{-35}`$ by PL (4); hence the errors in (1) remain superpower-small after normalization by $`\sigma_0/\Sigma`$.

## 3. Actual prime counts, including the crossing budget

Put $`C_0=e^{-\gamma_E}/2`$ and $`\varepsilon_0=10^{-8}`$. We use

~~~math
 \left|
   \frac{\sigma_0}{H}[1_{G_{r,k}},P]-C_0\Sigma_{r,k}
 \right|
 \le \left(\varepsilon_0 C_0+
   \frac{2\cdot16\cdot300\cdot .1}{\zeta_0 T_0}\,
                       2^{3+r+k}\right)\Sigma_{r,k}
                       +o_\eta(\Sigma).                            \tag{2}
~~~
Here and below $`o_\eta`$ tends to zero first at fixed $`\eta`$.

Before excluding extra crossings, apply the **two** brackets of PL §§3–4 on the prime interval $`(N/2,3N/4]`$. The modulus is $`h c'`$ with auxiliary factor $`c'\le N^\xi`$ composed of primes up to $`Z`$, coprime to $`Nh`$. Its two selected slots are precisely $`q_2,q_3`$ as there; $`h`$ has the same bounds $`BN^{12.45\delta}\le h\le BN^{12.55\delta}`$, so every size condition of [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) is unchanged. The first combined residue is $`N`$ independently of the last slot. In the remaining factor the primes above $`Z`$ are exactly $`Q,E,q_4`$ in their disjoint ranges, and choosing the four small tags costs $`O(\ell^4)`$ choices and determines $`c'`$. The multiplicities thus obey PL's logarithmic budget. The square and nonunit exclusions and their principal restorations are unchanged since all primes in $`h`$ exceed $`N^{3.99\delta}`$; any true common factor with $`N`$ is impossible. The grouped errors relative to the model are below $`\varepsilon_0`$, since $`e^{60}\sum_{i\ge0}20^{201+2i}/(201+2i)!<10^{-80}`$ and the product and lower subtraction preserve this slack. The prime interval mass $`N/(4\ell)`$ and the survival $`\mathfrak S(N)e^{-\gamma_E}/(\sigma_0\ell)`$ give exactly $`C_0`$ in (2).

For the excluded labels there are fewer than $`16\cdot2^{3+r+k}`$ choices of $`x',y`$. Both $`x'`$ and $`R/x'`$ exceed $`N^c`$, so the same estimates as MT (8) give $`u>N^{.00005}`$ and $`N/(4hu)>N^{.00005}`$. The reciprocal mass for squarefree $`Z`$-rough $`u`$ in $`(B/(px'y),B/(x'y)]`$ is at most $`300/T_0`$: PL §5 gives $`32/\log Z`$ per dyad, valid here since the dyads start above $`N^{.00005}/2`$, with at most $`7\delta\ell`$ dyads. If $`(hu,N)>1`$ there is no true reflected prime. Otherwise on $`v=f/u`$ the PL two-root upper sieve requires $`P^-v>Z`$ and $`P^-(N-huv)>N^{\zeta_0}`$. Its survival is $`(1+o_\eta(1))\mathfrak S(N)V_0(Z)V_0(N^{\zeta_0})`$ with the standard prime product $`V_0`$; omitted primes of $`hu`$ and the singular tail have relative error $`o_\eta(1)`$. Since the interval for $`v`$ has length $`N/(4hu)`$, the count is at most

~~~math
 \left(\frac{(1+\varepsilon_0)e^{-2\gamma_E}}{4}+o_\eta(1)\right)
                 \frac{\mathfrak S(N)N}{hu\sigma_0\zeta_0\ell^2}
        \le .1\,\frac{\mathfrak S(N)N}{hu\sigma_0\zeta_0\ell^2}.
~~~
The rounding $`N^{\xi+o(1)}`$ is uniformly absorbed by the lower length above. For the numerical inequality $`e^{-\gamma_E}<.6`$ follows already from $`\gamma_E\ge\sum_{j=1}^8 1/j-\log9`$. This tightens PL's deliberately loose coefficient $`100`$, which would not suffice here. The union upper bound and division by $`H`$ prove (2); no equality of witness counts is needed.

## 4. Check on the smaller nested or disjoint families

Normalize any collection by

~~~math
       \mathcal L(\mathcal I)=
          \frac{\sigma_0}{H\Sigma}\sum_{(r,k)\in\mathcal I}
                                      \mathcal B(G_{r,k}).
~~~
For sufficiently small fixed $`\eta`$ one has

~~~math
 \begin{array}{ll}
 \liminf_N\mathcal L(\{(1,0)\})>.24,&
 \limsup_N\mathcal L(\{(1,0),(2,0)\})<-.014,\\
 \liminf_N\mathcal L(\{(1,0),(2,0),(3,0)\})>.010,&
 \limsup_N\mathcal L(\{(1,0),(1,1)\})<-.42 .
 \end{array}                                                       \tag{3}
~~~
Indeed, at each fixed $`\lambda`$, relative to $`dx/x`$ for the unsplit $`Q`$, the reciprocal densities for the next two ranks on the $`k=0`$ branch are

~~~math
 R_2(x)=\log(x/b-1),\quad
 R_3(x)=\frac12\int_{s,t>b,\ s+t<x-b}\frac{ds\,dt}{st}
                  =\int_2^{x/b-1}\frac{\log(v-1)}v\,dv .
~~~
Use reciprocal PNT as in PS §§2,5. Thus $`1.06<R_2<1.09`$, $`R_3<.231`$, and $`1-R_2+R_3=\varrho(x/b-1)>.045`$ with the Dickman function $`\varrho`$. For the last inequality, $`\varrho(3)\ge1/3+\log(3/4)>.045`$ by $`\log(v-1)\ge 2(v-2)/v`$ on $`[2,3]`$. On $`(1,1)`$ the density is at least $`\int_c^d du/u=\log(d/c)>2.7`$ as in MT §4. Uniform PNT errors vanish at fixed $`\eta`$. Apply (1)–(2), using $`C_0>1/4`$. For example the upper bound on the two-rank comparison is at most $`(-.06+(1+1.09)\varepsilon_0)/4+1.09\cdot .0000003072`$ before the superpower error, and the lower bound on the first three ranks exceeds $`.045/4-.000002`$ before that error. For the last pair in (3), the coefficient multiplying the negative branch mass remains negative after both error allowances. In all instances (1) is used **only** on the full indicated families. These are separate tests; the repeated $`(1,0)`$ gain must not be added multiple times.

## 5. Completing both slots at once

Let $`\mathcal I_*`$ be the entire feasible collection $`(r,k)`$ of §2. Then for every sufficiently small fixed $`\eta`$,

~~~math
                  \boxed{\displaystyle
           \liminf_{2\mid N\to\infty}\mathcal L(\mathcal I_*)>.0001 .}
                                                                    \tag{4}
~~~
In particular the full ordered contribution with both orientations, divided by $`H`$, has liminf $`>10^{-39}`$. It includes the negative tests in (3), not a different right mask.

Here are the signed and absolute budgets. Put $`\Lambda=\log(d/c)`$, $`m_1=d-c=.00089`$, $`m_2=(d^2-c^2)/2`$. At fixed seven-tuple $`\lambda`$ and total exponent $`x\in I_\lambda`$, the signed harmonic density relative to $`dx/x`$ is

~~~math
 \mathcal D(x)=\sum_{k\ge0}\frac{(-1)^k}{k!}
    \int_{(c,d]^k} F_x(U)\prod_{i=1}^k\frac{du_i}{u_i},
 \qquad
 U=\sum_i u_i,\qquad
 F_x(U)=
 \begin{cases}
 \dfrac{x}{x-U}\,\varrho((x-U)/b-1),&U<x-b,\\[2pt]
 0,&U\ge x-b .
 \end{cases}                                                       \tag{5}
~~~
For the empty tuple use $`U=0`$. At $`y=x-U>b`$ the unordered $`Q`$ ranks have relative densities $`R_1(y)=1`$, $`R_2(y)=0`$ if $`y\le2b`$ and $`\log(y/b-1)`$ otherwise, and $`R_3(y)=0`$ if $`y\le3b`$ and the formula of §4 otherwise. This follows by unordered reciprocal prime integration: for rank three, multiply by $`y`$ and split it as the sum of the three coordinates, giving three equal terms out of the $`3!`$ orderings. The alternating sum is $`\varrho(y/b-1)`$ throughout this interval. The factor $`x/(x-U)`$ converts $`dy/y`$ to $`dx/x`$ at fixed $`U`$, while $`k!`$ removes the ordering of the extra primes. PNT convergence for these integrals is uniform in the moving endpoints at fixed $`\eta`$: ranks are bounded, every interval is away from zero, equal primes give vanishing mass, and a fixed mesh traps the hyperplane boundaries with uniformly vanishing volume as it is refined. Thus a uniform lower bound for (5) also lower bounds $`\liminf_N\sum\epsilon_{r,k}\Sigma_{r,k}/\Sigma`$. The same conversion works for the nonnegative majorants below.

For $`0\le U\le.05`$, the argument of $`\varrho`$ is in $`[2.4,2.96]`$. There $`|\varrho'|\le1/2.4`$ and $`|\varrho''|\le 1/2.4^2+1/(2.4\cdot1.4)`$ from the delay equation $`s\varrho'(s)=-\varrho(s-1)`$. Since $`x-U\ge.34`$ and at $`U=0`$ the argument exceeds $`2.9`$,

~~~math
 F_x(0)>.045,\quad |F_x'(0)|<6.1,\qquad
        |F_x(U)-F_x(0)-F_x'(0)U|\le54 U^2 .
~~~
For example half the second derivative bound is at most

~~~math
 \frac{.396}{.34^3}+
 \frac{.396}{.34^2}\frac{10}{2.4}
 +\frac{.396}{2\cdot.34}\,100
      \left(\frac1{2.4^2}+\frac1{2.4\cdot1.4}\right)<54.
~~~
If $`U>.05`$ then $`k\ge53`$; $`0\le F_x(U)\le3.96`$ always, $`U\le kd`$, and $`\sum_{k\ge53}(1+k)(2\Lambda)^k/k!<10^{-27}`$ by the first term and a geometric bound. Thus even after including the affine approximation on this tail the error costs less than $`10^{-24}`$.

The signed integrals of $`1`$ and $`U`$ are $`e^{-\Lambda}`$ and $`-m_1 e^{-\Lambda}`$ respectively. The **absolute** integral of $`U^2`$ is $`e^\Lambda(m_1^2+m_2)`$, by separating equal and distinct indices. Consequently

~~~math
 \inf_x\mathcal D(x)
 \ \ge\ e^{-\Lambda}(.045-6.1m_1)
           -54 e^\Lambda(m_1^2+m_2)-10^{-24}>.00143 .             \tag{6}
~~~

For the errors of (2) the ordinary unsigned density summed over the first three ranks at each $`y>b`$ is at most $`1+1.09+.231`$. The density weighted by $`2^{r-1}`$ is at most $`1+2\cdot1.09+4\cdot.231=4.104`$. On $`U\le.05`$, $`x/(x-U)<1.17`$, and on the rest use $`3.96`$ and the tail just bounded. Thus

~~~math
 \limsup_N\frac{\sum\Sigma_{r,k}}{\Sigma}<44,\qquad
 \limsup_N\frac{\sum 2^{r-1+k}\Sigma_{r,k}}{\Sigma}
                  <1.17\cdot4.104\cdot251,
~~~
because $`e^\Lambda<15.84`$ and $`e^{2\Lambda}<251`$. In particular all the extra-crossing costs in (2), even without saving any sign, total at most

~~~math
          \frac{2\cdot16\cdot16\cdot300\cdot .1}{\zeta_0T_0}
                         \,1.17\cdot4.104\cdot251 <.000186 .
~~~
The bracket errors are below $`44\varepsilon_0`$. Using (1) and (6), the lower bound before the superpower error is at least $`.00143/4-.000186-44\varepsilon_0>.00017`$. This proves (4).

The proof estimates the assigned **signed** amount, not the absolute negative part. It distinguishes two opposite parities through a true Möbius strip and a reflected prime distribution theorem. It gives no sign on general left labels, no pointwise sign on the two-window right row, and no control of the remaining left complement.

