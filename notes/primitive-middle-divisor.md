# A single middle divisor on the true primitive band

We continue [HC](single-primitive-band.md) and [PC](primitive-split-deletion.md). This result uses the separated two-slot estimate [ADL](all-difference-lift.md) and the one-smooth estimate [OSM](one-smooth-merged.md) with the scale checks below. Unlike PC it does **not** permit arbitrary phases on the entire conductor. It does permit arbitrary phases on HC's full integer label. The conclusion is about part of the signed Goldbach comparison at each sufficiently large even target, not an estimate of the missing sign.

## 1. Statement

Use HC §§1–3: $`L=\log N,\ \nu=\log_N,\ B=\sqrt N/L^A,\ A\ge10^6`$ fixed, $`D=B/N^\delta,\ H=\mathfrak S(N)N/(2L^2)`$ with the full binary series, and

~~~math
 \sigma=\eta^{.9995},\quad\delta=\eta^{.999},\quad \rho=\eta^{.9988},
 \quad Y=N^\sigma,\quad Z=N^\rho,\quad R=\log^2(1/\eta),\quad K=2\lceil R\rceil,
 \quad \xi=(2K+4)\sigma,\quad\chi=\rho R+\xi.
~~~
First take $`N\to\infty`$ at fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$. The notation $`\ll_{\rm ls}`$ bounds the limsup in N, and "rapid" means $`\ll_{{\rm ls},j}\eta^j`$ for every fixed $`j>0`$. In particular

~~~math
  \kappa=\eta^{.9986},\qquad \chi=o(\kappa),\qquad
  \alpha=.1+20000\kappa,\qquad \beta=1/6-20000\kappa .
~~~
Take G to be either strict half of the genuine prime column on $`[N/L^8,N-N/L^8]`$, or HC's actual $`F_{\rm last}`$ on its lower half. The integer being tested is r, and $`n=N-r`$. In particular $`r<N`$ throughout. Recall the squarefree conductors $`k=ab`$ in $`\mathcal K`$, prime to N, with

~~~math
 p\mid a\ \Rightarrow\ Y<p\le Z,\quad a\le N^{\rho R},\qquad
 P^-b>Z,\ b\le D,\qquad B/N^\xi<k\le B N^{\rho R-\delta}.
~~~
For $`t_k=\log_Z(D/b)`$ and squarefree s with prime factors in $`(Y,Z]`$, $`(s,N)=1,\ 1<s\le N`$, put

~~~math
 A_s(t)=\sum_{x\mid s}\mu(x)\varrho(t-\log_Z x),\qquad
 \Theta_G(k)=\frac1H\sum_r G(r)\mu^2(n)1_{P^-n>Y}\partial_k(r),\quad
 \partial_k(r)=\prod_{p\mid k}
       \left(1_{p\mid n}-\frac{1_{p\nmid r}}{p-1}\right).
~~~
Here $`\varrho`$ is Dickman's function extended by zero on negative arguments. Let $`\mathcal M`$ consist of those k in $`\mathcal K`$ admitting **any** divisor of exponent in the closed interval $`[\alpha,\beta]`$. We prove

~~~math
 \boxed{\displaystyle
 \sum_{s>1}\left|\frac{\sigma}{\rho}\sum_{k\in\mathcal M}
    \mu(k)\frac{\mu((s,a))}{s/(s,a)}A_s(t_k)\Theta_G(k)\right|
                   \ll_{\rm ls}\eta^{.93}.}                           \tag{1}
~~~
The s sum uses the indicated labels. We also prove

~~~math
 \left|\frac{\sigma}{\rho}\sum_{k\in\mathcal M}
      \mu(k)\varrho(t_k)\Theta_G(k)\right|\ll_{\rm ls}\eta^{.93}.      \tag{2}
~~~
These permit deleting $`\mathcal M`$ in the HC formulas to the indicated accuracy; the earlier error in HC (6) is larger. By PC (2), removing or restoring $`k`$ with $`\Xi_{100\chi}(k)=1`$ costs rapid error in either assertion, even on their intersection with $`\mathcal M`$. The remaining possibilities after (1)–(2), with an additional negligible allowance, are listed in §7.

By duality use an arbitrary $`|\theta_s|\le1`$. Let $`F(k)`$ be the coefficient of $`\Theta_G(k)`$ in the resulting sum, or the coefficient from (2), including $`1_{\mathcal M}`$. In either case

~~~math
              |F(k)|\ll (\rho/\sigma)\,3^{\omega(a)}.                 \tag{3}
~~~
Indeed $`|A_s|\le\tau(s)`$; splitting $`s=s_1s_2,\ s_1=(s,a)`$ gives $`3^{\omega(a)}\prod_{Y<p\le Z}(1+2/p)`$ before the common factor $`\sigma/\rho`$. The coefficients are $`O_\eta(1)`$; we will **not** use that bound for the actual wall estimate.

## 2. Preparation of the progression estimates

### 2.1 The integer residue when a dyad lies below N

Here are the two precise applications of prior dispersion estimates. All fixed log factors, including those from the lower half of the integer line, are allowed in changing scales. Put $`\varepsilon=\kappa/10^7`$ throughout. We take $`\eta`$ sufficiently small that, in addition to all fixed decimal margins used below, $`100\chi<\varepsilon`$. The estimates concern

~~~math
     1_{r\equiv N\bmod q}-1_{(r,q)=1}/\varphi(q)
                  \qquad ((q,N)=1,\ B_*<q\le B N^\chi).
~~~

Here $`B_*=B/L^{A_*}`$, with an extra sufficiently large fixed log exponent $`A_*=A_*(\eta)`$ to be chosen after freezing the boxes. It is only a cut in the proof's progression sum, **not** a change of the band $`\mathcal K`$, B or D.

* **ADL.** Let $`r=ij,\ i\sim U,\ j\sim V`$, where $`X=UV`$ lies between $`N/L^{10}`$ and $`O(N)`$, with harmless constant changes of the endpoints. If $`X>N`$ we may still use the same residue. In addition split the modulus as $`q=q_0 t,\ q_0\sim Q,\ t\sim S`$, with separated one-bounded coefficients on the two factors. We use $`P^-t>Z`$, $`P^-i>Y`$, and the short i-sequence satisfies the Siegel–Walfisz condition with auxiliary coprimality of [Lichtman, (2.2)](https://arxiv.org/pdf/2309.08522). We use only

~~~math
 \begin{split}
  .4-11000\kappa&\le \nu U\le .5-8\kappa,\\
  .1+18000\kappa&\le \nu S\le 1/6-18000\kappa .
 \end{split}                                                         \tag{4}
~~~
Thus $`u=\log_X U,\ s_*=\log_X S`$ obey $`u+s_*\ge .5+\kappa,\ u\le .5-\kappa`$, and $`E(u,s_*)\le1.5s_*-.25<-\kappa`$ in ADL (1). Also $`|\log_X(QS)-.5|\le\varepsilon`$ and the two required rough slots exceed the threshold $`X^{1/(\log\log X)^3}`$ in least prime factor. ADL gives arbitrary log savings here.

For clarity this uses its **proof**, rather than changing the literal outer supremum in the statement of [CS](composite-short-slots.md) (1). The first reduction there and in the [preserved congruence estimate](preserved-congruence-lift.md) is [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11), with $`d=1`$, main modulus $`q_0`$ and rough modulus t. Its supremum already permits $`0<|a|<X^{1+\varepsilon}`$, including $`a=N`$ even at $`X\asymp N/L^8`$. The expanded errors there are uniform in that entire internal range: the first frequency cutoff $`QS(\log X)^5/V`$ is below one; the second has $`F,H_2\ll X^{u+s_*-1/2+2\varepsilon}<S/2`$. The retained slow phase's argument is $`O(X^\varepsilon(\log X)^5)`$, since $`H_2\ll QS^2(\log X)^5/V`$ and the denominator of the slow phase has size $`QS^2 U`$. In the ADL trace, writing $`A'=|a|`$, the bound for the height variable uses $`Z_{\rm tr}^2\ll X^{o(1)}X/(A'\rho_M\rho_{D'})`$, together with $`Z_{\rm tr}^{-1}\ll X^{2\varepsilon}`$ on the truncated scales. Its numerator powers and divisor counts already allow $`A'\le X^{1+\varepsilon}`$. The initial discard of nonsquarefree rough slots, if needed, uses $`\tau(|r-a|)`$ away from $`r=a`$; all differences are still polynomially bounded, and the exceptional equality is counted separately in CS. In the present application all chosen t are squarefree to start with. Thus no extra gcd hypothesis or larger multiplier is inserted after dispersion.

* **OSM.** We also use a factorization $`r=d m v`$ with scales $`K_1,M,T`$, product $`\mathcal X=K_1 M T\in[N/L^{10},O(N)]`$. The first two coefficients are divisor bounded, d odd and coprime to N, and the v weight smooth on a fixed compact positive dyad with scaled derivatives bounded by log powers. Here the modulus is unsplit, $`q\sim Q`$, with arbitrary outer phase. We use $`t=\nu T,\ b_*=\nu K_1`$ satisfying

~~~math
 .25+100\kappa<t<.4,\qquad .10<b_*<.31,\qquad
       .5-t+100\kappa<b_*<(.5+t)/3-100\kappa .                        \tag{5}
~~~
These imply OSM (1) with strict room. In this application keep the multiplier of [OST](one-smooth-trilinear.md) and OSM **equal to N**, not $`\mathcal X`$. To check the scale change in their proofs take $`H_1=N^\varepsilon Q/T,\ B_1=Q/M,\ z\asymp K_1^2`$ in OST §§2,4, OSM §§1,3. The zero-mode error $`K_1M N^{o(1)}`$, square's diagonal $`N^{o(1)}H_1/K_1`$ relative to the target $`QM K_1^2`$, and relative Ramanujan bound $`N^{o(1)} H_1^2/Q`$ still save a power. The square-root target times its prefactor is exactly $`\mathcal X`$. The two affected ratios are

~~~math
 B_1H_1K_1=N^\varepsilon (Q^2/N)(N/\mathcal X)K_1^2,
 \quad
 Z_{\rm tr}^2\asymp \frac{Q^2z}{N J D'}
   \asymp\frac{\mathcal X}{N}\,
            \frac{N^{-\varepsilon}}{\rho_J\rho_{D'}},
 \qquad
 \rho_J=J/B_1,\ \rho_{D'}=D'/(H_1 K_1).
~~~
In particular the bound for $`JD'`$ in OSM (4) loses at most a log factor, $`1/Z_{\rm tr}\ll N^{2\varepsilon}`$ on its truncated dyads, and the short-dyad absorption using $`\rho_J,\rho_{D'}`$ is unchanged up to log factors. The individual dyad bounds $`J,D'\ll z`$ retain power margins. The nonunit pre-trace input and Hecke identities involve divisors of N as before. Dividing the last bound in OSM by $`Q M K_1^2`$ uses
$`K_1 H_1\sqrt{B_1}/Q=N^{1.5b_*-.5t-.25+O(\varepsilon)}(N/\mathcal X)^{1/2}`$.
Hence the fixed power saving remains. No uniformity in a general shift different from N is claimed.

### 2.2 Opening the actual G

As in PC §3 replace the primality tests on the original one or three slots by $`1_{P^->Y}\Lambda/\log`$, then use the order-ten Heath–Brown identity with truncated Möbius cutoff $`N^{.101}`$ on each original slot. The inserted test is identically one on the original primes. It makes **every elementary slot Y-rough**. There are at most 60 indexed slots including units. We retain the exact original comparisons before freezing. The absolute product of log ratios is at most 1, since each original denominator dominates the logarithm of its designated elementary slot, and combinatorial constants are absolute. Every elementary slot of exponent $`>.101`$ is free apart from its possible log and the Y-rough test.

Use PC §3.1's mesh $`1+O(L^{-T_0})`$, smooth log-axis partitions on free variables, with $`T_0`$ sufficiently large and fixed. Handle the value 1 by continuing the log mesh to the left of zero. Each monomial in the opening has nonnegative partition functions of bounded overlap, summing to one before selection. Sorting, the original angular comparisons, the product endpoints and denominator weights are frozen as there, with the new cuts at Y kept exact. The resulting power and mesh errors are $`o_\eta(H)`$ before normalization: at fixed $`\eta`$, (3) is bounded, $`\sum_k|\partial_k(r)|\ll L\tau(N-r)`$ by HC (10), and fixed divisor moments apply before summing the boxes. We use supports strictly inside $`0<r<N`$, discarding endpoint walls as in PC. When speaking of exponents of a box use a representative of each variable and normalize by the logarithm of the product of the representatives, so they sum to 1. The change from actual base-N exponents, including dyadic rounding, is $`O(\log L/L)=o_\eta(\kappa)`$.

One further operation used only **before ADL or a Type II estimate** is allowed. A Y-rough elementary factor may be separated into its ordered prime list. Its number of factors is bounded at fixed $`\eta`$. Repetitions inside r cost $`o_\eta(H)`$ on the original measured side since repeated primes exceed Y, with the preceding divisor bounds. Order and subset comparisons can be made on refined prime meshes with the same treatment of crossing walls: fixing all but one participating prime gives a relative width $`O_\eta(L^{-T_0})`$ interval, and that prime exceeds Y. Unit factors are decided exactly. Nontrivial powers of the box count are fixed powers of L, charged only against arbitrary-log-saving estimates. The grouping operation after cutting a given product into i and j has separated coefficients, bounded at fixed $`\eta`$, since the number of divisor assignments on a Y-rough product is bounded at fixed $`\eta`$. A short group of positive fixed exponent contains a genuine prime constituent of scale at least $`Y/2`$. Fix the other prime factors and use ordinary prime Siegel–Walfisz on any remaining interval, losing at most $`\omega(d_0)`$ primes to auxiliary coprimality with $`d_0`$; reciprocal summation and partial summation for the mesh weights cost fixed log powers. For large progression moduli the direct count using the grouped bound suffices. This proves the short-side hypothesis, also with the dyadic group cutoff. No such refinement into primes is used on a slot when it is required to be smooth. In particular a restriction on the divisor structure of a free slot is never left on a smooth test.

## 3. Two precautions on the progression side

### 3.1 Freeing the smooth slots without a logarithmic loss

For any of the progression tests below first replace the Y-rough test on n by HC (9), omitting $`p\mid N`$ there, and remove the squarefree test on n. In a smooth test replace also the Y-rough tests on the indicated one or three free slots of r by the same even Bonferroni products **using all primes**. No such replacement is made inside the absolute wall estimate of §6. More precisely a band

~~~math
 I_j=(Y^{2^{-j-1}},Y^{2^{-j}}],\qquad j\ge0
~~~
uses order $`K+2j`$ on each indicated variable. Thus each resulting sieve divisor has exponent at most $`\xi`$. Before these replacements $`P^-r>Y`$, so no prime through Y dividing N could divide n. All unexpanded elementary slots are still Y-rough. Repetitions above Y on n cost $`o_\eta(H)`$ by the divisor bound as above.

We give the uniform absolute price of these replacements **on the measured line**, not after separating the true and principal terms. One has

~~~math
 \sum_{k\in\mathcal K}|F(k)\partial_k(r)|
       \ll (\rho/\sigma)\,\sigma^{-O(1)}\,4^{\omega(n)}.             \tag{6}
~~~
Indeed at $`p\mid n`$ use $`|\partial_p|\le1`$, and at the other primes the product of $`1+3/(p-1)`$ for $`Y<p\le N`$ is polynomial in $`1/\sigma`$. At a prime in an omitted band the Bonferroni bound can be very large; we use the following full error calculation. For each expanded variable and each band, the upper polynomial is the true no-hit indicator plus a nonnegative error at most the binomial count of subsets of $`K+2j+1`$ distinct hits. Expand the difference of the products. For a nonempty set $`\mathcal J`$ of band indices with at least one error, at a cost at most a fixed factor per such band:
* retain the true no-hit tests elsewhere, so **both** $`r,n`$ avoid all unmarked primes through Y (at $`p\mid N`$ this follows on n from r);
* on each marked band require $`K+2j+1`$ distinct prime factors on at least one designated arm, allowing either arm. Bound all other multiplicities, including the binomials themselves, by fixed powers of $`\tau(r)\tau(n)`$.

Indeed the product of all hit-subset counts on any one variable is bounded by $`2^{\omega(\text{variable})}`$; the number of variables is at most 61, and the number of elementary factorizations contributes another fixed divisor power. We have summed over the nonnegative partitions before making this estimate. The combined product of designated primes has exponent at most $`(2K+6)\sigma`$.

Here is a divisor-moment justification with constants uniform in $`\eta`$. For any fixed $`C_0`$ one has

~~~math
        \tau(h)^{C_0}\ll_{C_0}
               \sum_{u\mid h,\ u\le N^{.1}}\tau(u)^{21C_0},
                     \qquad 1\le h\le N .
~~~
Separate the at most ten prime factors above $`N^{.1}`$ with multiplicity. Greedily pack the rest into products $`\le N^{.1}`$ until the next factor would exceed this bound; the combined size of every two consecutive packets exceeds $`N^{.1}`$, so there are at most 21. Use submultiplicativity and the largest divisor count among these packets, including the unit if necessary.

Apply this bound on both arms, fixing the two divisors $`u,v`$ and the designated products $`c_r,c_n`$. The congruences on r are either incompatible or a single class modulo $`[u,v,c_r,c_n]`$. No unmarked prime through Y divides that modulus; its exponent is at most $`.2+(2K+6)\sigma`$. On the remaining progression the ordinary two-root upper sieve through Y away from the marked bands costs at most

~~~math
       \frac{C_1^{1+|\mathcal J|}H}
                             {\sigma^2[u,v,c_r,c_n]} .
~~~
Use the even upper bands of orders $`8+2j`$ as in HC §2. They have total exponent at most $`20\sigma`$; losses from omitting whole marked bands cost at most an absolute factor each, since $`2\mid N`$. The integer rounding error is absorbed uniformly for each fixed modulus. In summing reciprocals, a prime occurring in either of $`u,v`$ has weight $`p^{-\max(i,j)}`$ at valuations i and j, times a fixed polynomial in $`1+i,1+j`$. Thus free primes cost $`1+O(1/p)`$, and a designated prime, even when shared, costs $`O(1/p)`$ by the same geometric series with exponent $`\max(i,j,1)`$. The free product above Y is polynomial in $`1/\sigma`$; in each marked band it is bounded by an absolute constant. The distinct designated primes there cost at most $`C_2^{K+2j+1}/(K+2j+1)!`$. Summing over all nonempty sets of marked bands gives a total normalized price

~~~math
             \ll\sigma^{-O(1)}\exp(-K\log K/2),
~~~
which is rapid. This argument applies to any subcollection of boxes in each use, including a k-dependent choice between two fixed tests. It does not put a factor depending on the number of boxes into the rapid error.

### 3.2 Principal cancellation and the unsplit coefficients

Use (4) of PC with the sieve divisor e on n, $`d\mid k,\ w=k/d,\ q=de`$:

~~~math
 \partial_k(r)1_{e\mid n}
  =\sum_{d\mid k}\frac{\mu(w)}{\varphi(w)}1_{(r,w)=1}
      \left(1_{q\mid n}-\frac{1_{(r,q)=1}}{\varphi(q)}\right).       \tag{7}
~~~
The zero principal contribution on the right is exact at each $`k,e,r`$. Only now drop the **outer** unit test. Even after freeing smooth slots a common prime of $`r,w`$ must exceed Y; the reciprocal w-sum on this exception is $`\ll L^2/Y`$. At fixed r the sum of absolute congruence and principal tests over $`d,e`$ is $`O(\tau(n)+L)`$ since q determines d and e uniquely by the cut at Y. The remaining weights are fixed divisor powers or bounded at fixed $`\eta`$. Thus this omission is $`o_\eta(H)`$ in total without normalization. In particular the projection $`1_{(r,q)=1}`$ in (7) is retained. We do not apply (7) only to a choice of large d.

The coefficient of each q, summed over w, is $`O_\eta(L)`$ by $`\sum_{w\le N}1/\varphi(w)\ll L`$. We need an extra separation only for ADL. When $`q>B_*`$, $`w=ke/q<N^\chi L^{A_*}<N^{2\chi}`$ eventually; we have $`q\le BN^\chi`$. Choose the first eligible divisor $`T_0'`$ of k in $`[\alpha,\beta]`$ in a fixed order of subsets of its increasing prime list. Keep as t in ADL the part of $`T_0'`$ dividing d and composed of primes **above Z**. Losing w and all of a costs at most $`2\chi+\rho R`$, so the exponent of t satisfies the second strict range in (4), also after rebinning. Crucially a is now determined by $`q_0=q/t`$ and w alone.

For completeness we show the precise separated cost at fixed w. Determine e as the part of $`q_0`$ through Y. The k-primes occur in three lists from $`w,q_0/e,t`$, all above Y, with total length bounded at fixed $`\eta`$. Split by the three lengths, their merged increasing order and the winning subset. Require strict inequalities when merging, so shared primes cannot slip into the separate coefficients; use the separate squarefree and unit tests as well. Require that the chosen t list is precisely the part prescribed above, subdividing by each position relative to Z. Test the winner and failure of every earlier subset by products of the indicated positions, using disjoint choices below and above the closed interval. This recovers each original term once. The other comparisons are $`k>B/N^\xi,\ b\le D,\ q>B_*`$, the a cutoff and the single-list tests on e. The Möbius factors separate by the fixed lists; the phase $`\theta_s`$, $`\mu((s,a))`$, $`s/(s,a)`$ and $`x\mid s`$ may all be assigned to the $`q_0`$ side. To handle $`\varrho(t_k-\log_Z x)`$ use the probability measure $`-d\varrho(v)`$ on $`[0,\infty)`$:

~~~math
     \varrho(t_k-\log_Z x)=
                \int 1_{D/Z^v< bx\le D}\,(-d\varrho(v)).
~~~
This is valid at $`bx=D`$ and at $`t_k=0`$; for (2) use $`x=1`$.

Every joint threshold just described is a product comparison or an ordering comparison of integers of size $`N^{O(1)}`$ from the two lists, with w held fixed. Each indicator admits a separated expansion of total sup-norm cost $`O(L)`$ up to $`O(N^{-20})`$ pointwise. For a product compared with a real threshold first round the threshold to the appropriate half-integer; vacuous bounds can be taken exactly. Work in the logarithm of the product on a period of length $`O(L)`$ containing all arguments strictly inside, with the cut in the larger unused portion. Use the Fourier expansion of the resulting interval, truncated at $`N^{C_3}`$ for a sufficiently large fixed $`C_3`$: coefficients have bound $`O(1/(1+|j|))`$ and the distance of the sampled points from either jump is at least $`N^{-O(1)}`$ in units of the period. Summation by parts in the Fourier tail gives the asserted approximation. An ordering comparison uses the difference of the logs of the two integer entries, with a shift of size $`N^{-C_4}`$ to decide ties exactly, smaller than any nonzero gap. Products of the boundedly many expansions at fixed $`\eta`$ cost $`L^{O_\eta(1)}`$; the per-comparison sup bounds on the **truncated functions** are $`1+O(N^{-20})`$, so the total approximation error remains negligible. In the Dickman comparison the frequency set and the t factors do not depend on the summation over $`s,x`$; the threshold $`D/Z^v`$ is rounded before splitting off the integer x. The absolute sum of the remaining weights at fixed a is bounded by (3). Thus no factor equal to the number of labels is incurred. Summing over w finally costs $`O(L)`$. This verifies separated coefficients for ADL, not an arbitrary phase on $`k`$.

### 3.3 Free-slot dyads and the low q range

Upon replacing roughness on a designated smooth variable $`v_i`$, a divisor $`e_i\le N^\xi`$ is taken out of it. Group the product of all these $`e_i`$'s into the remaining, nonsmooth coefficient. In particular do **not** pay a logarithmic saving separately for every $`e_i`$. On dyads of $`e_i`$ of scale $`E_i`$ and $`v_i/e_i`$ of scale $`V_i`$, smooth weights are functions of $`e_i/E_i,\ (v_i/e_i)/V_i`$. Take a smooth partition on the latter dyad with support inside $`[1,2]`$ in scaled coordinates, using overlapping dyads if needed. With a smooth compact extension in the former coordinate, Fourier expansion in that coordinate gives coefficients, as functions of the latter, with derivatives of order j bounded by

~~~math
       (1+|h|)^{-2} L^{O_{T_0}(1)}
                          ((j+1)L)^{O_{T_0}(j)}
~~~
at frequency h. This follows by integrating twice by parts and using the Gevrey-2 partitions of PC. The frequency costs are summable. The remaining grouped sequence has divisor-power bounds from the fixed number of factors. Use smooth cutoffs or a separate dyadic split on its product length. None of these scale changes costs more than $`O(\xi)+o_\eta(1)=o(\kappa)`$ in exponents.

Except for the direct large-slot estimate below, every application has a split of r into two factors of fixed positive exponents with at least one side Siegel–Walfisz, uniform with auxiliary coprimality. For a smooth variable this follows by elementary counting and partial summation. For the rough Type II groups use §2.2. The range $`q\le B_*`$ in (7) is then negligible by HC §3's two-factor large sieve. More explicitly for scales $`U,V`$ write $`q=dj`$ with d the primitive conductor. Small nonprincipal conductors $`d\le L^{C_5}`$ use Siegel–Walfisz on one side with auxiliary unit test at j. For $`d\asymp D_0>L^{C_5}/2`$, Cauchy and the multiplicative large sieve for the two sequences restricted to units modulo j give, up to fixed log powers, the bound

~~~math
   (N/D_0+\sqrt{NU}+\sqrt{NV}+D_0\sqrt N)/\varphi(j)
~~~
for the reciprocal-totient weighted sum over these characters at each j. The principal character is absent. Choose $`C_5,A_*`$ sufficiently large after all meshes at fixed $`\eta`$. This pays every log power required here, including for the additional prime-list refinement. The separated expansion on the modulus in §3.2 is not needed for this lower range.

## 4. A giant smooth variable

We detail a simple input at the balanced endpoint. Suppose an elementary slot has exponent at least .48 on the mesh. It is free. After §3.1–§3.3 its remaining length is $`T=N^t,\ t\ge .48-o(\kappa)`$; write the other product as $`m\sim M,\ MT\asymp X`$ with $`X`$ equal to N up to log factors, and let $`q\sim Q`$. If $`t>.51`$, direct counting of the smooth variable in one progression and of units by inclusion-exclusion costs $`O(N^{o(1)}MQ)`$ over the dyad, a power saving even for the low range. For $`t\le .51`$ the low range has two factors as in §3.3. For $`q>B_*`$ put arbitrary coefficients of size at most one on q. We show a power saving on

~~~math
 \sum_{m,q}\gamma_q\beta_m
  \sum_v W(v/T)\left(1_{mv\equiv N\bmod q}
                            -\frac{1_{(mv,q)=1}}{\varphi(q)}\right),
             \qquad(q,N)=1
~~~
for divisor-bounded $`\beta_m`$. We may impose $`(m,q)=1`$. The zero frequency after Poisson cancels the principal term up to $`O(N^{o(1)}M)`$ by inclusion-exclusion in the smooth variable. Truncate at $`0<|h|\le N^{10^{-5}} Q/T`$, with negligible error by smoothness. On each sign and dyad of $`|h|\sim H'`$, the weight $`\widehat W(hT/q)`$ can be separated by partial summation in h with fixed log costs (uniformly bound the derivative by rapid transform decay and integrate its supremum over $`Q<q\le2Q`$). This leaves trilinear sums with phase $`e(hN\bar m/q)`$ and outside factor $`T/Q`$.

Use [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) at scales $`H',M,Q`$ with multiplier $`N`$ or $`-N`$. Its bound after the outside factor is

~~~math
 \ll N^{o(1)}\frac TQ\sqrt{H'MQ}
      \left(1+\frac{N H'}{MQ}\right)^{1/2}
 \big\{(H'MQ)^{7/20}(M+Q)^{1/4}
         +(H'MQ)^{3/8}(H'(M+Q))^{1/8}\big\}.
~~~
Here $`N^{o(1)}`$ allows arbitrarily small fixed powers. If the truncated range is nonempty, $`t\le .5+10^{-5}+O(\chi)+o_\eta(1)`$. Put $`b_0=(.5-t)_+\le .0201`$. The first two factors apart from $`N^{o(1)}`$ have combined exponent at most $`.5+.0001`$, since $`H'\ll N^{10^{-5}}Q/T`$ and $`MT`$ differs from N only by log factors. Also $`H'MQ\le N^{1+2b_0+.0001}`$, $`M+Q\le N^{.5+b_0+.0001}`$, $`H'\le N^{b_0+.0001}`$. The resulting exponents are bounded by $`.976+.95b_0`$ and $`.939+b_0`$, both below .996. This proves the required assertion including the true multiplier; no statement about a shift of size 1 was substituted.

## 5. Which estimate is used on which piece

The following decisions concern only the elementary boxes for r, until we explicitly test a second condition on k. Whenever there is a choice, take the first possibility in a fixed order. No distinction of arithmetic signs of individual opened boxes is implied. For all the progression estimates use §§2–3 and take their desired log saving after the finite log losses at fixed $`\eta`$. The last remaining region is handled **without** either Bonferroni substitution of §3.1 or expansion (7).

1. If a slot has exponent at least .48, use §4.

2. If some subproduct has exponent in

~~~math
                          [.4-10000\kappa,\ .5-10\kappa],            \tag{8}
~~~
use that subproduct as the short side i of ADL. This includes a subproduct that is not a complete original prime block. Refine as in §2.2. The congruence split of §3.2 on the high range has precisely the margins (4), independently of how the m-side of the dispersion estimate was grouped.

3. If there is no subproduct of exponent in $`[.4,.5]`$, there is none in $`[.4,.6]`$ by taking complements. As in PC §3.2 all slots are below .4 and exactly three exceed .2: with at most two, keep one if present and greedily add smaller slots until reaching .4, and four large slots would yield two disjoint pairs each exceeding .6. For the three large slots every pair exceeds .6, so their total exceeds .9. Use these three smooth slots in [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) after §3.1. The remaining coefficient, including the three sieve divisors, has exponent below $`.1+3\xi+o_\eta(1)`$. The R group of the proposition is the retained part t of the middle divisor in §3.2 and Q is the complementary modulus group. With $`s_*=\log_X S`$ at the grouped scale and $`|\Delta|=|\log_X(QS)-.5|\le\varepsilon`$, the remainder exponent is below both $`s_*-4\Delta`$ and $`(.5+\Delta-s_*)/2-2\Delta`$, with fixed positive slack. Only one representation per eligible q is needed for the absolute modulus estimate. The derivative and grouping details are in §3.3.

4. There remains a splitting into sets of slots $`A_1,A_2`$ of total exponents each within $`10\kappa`$ of .5. Use the representatives of §2.2, and take the first such splitting. A subproduct within either half cannot have exponent in $`[25\kappa,.1+9000\kappa]`$, since removing it from its half gives (8). Consequently every slot has exponent less than $`25\kappa`$ or greater than $`.1+9000\kappa`$. Moreover the total of the small slots in each half is $`<25\kappa`$, by a first crossing. Call the other slots large. Each half has at least two large slots (otherwise §4 applies), and at most four (five would exceed the half). The large slots in each half have total in $`[.5-35\kappa,.5+10\kappa]`$.

If there are just two large slots on each side, let $`a_1\le a_2`$ be the two smaller exponents, one from each half. When $`a_2-a_1\ge1000\kappa`$, take the slot paired with $`a_1`$ as the smooth variable of OSM and the $`a_2`$ slot as d. At the box representatives the former exponent t satisfies

~~~math
        .5-a_1-35\kappa\le t\le .5-a_1+10\kappa,
           \qquad a_2\le .25+5\kappa .
~~~
It is free, since $`t\ge .25+960\kappa`$, and $`t<.4-8900\kappa`$. We have $`a_2+t\ge .5+965\kappa`$ and $`(.5+t)/3-a_2>300\kappa`$. Removing the roughness of the smooth slot as in §3.1 and merging its small divisor into the remaining coefficient preserves (5). The d slot is still Y-rough and odd. Discard $`(d,N)>1`$ on the original measured line, before freeing the smooth slot; this affects at most $`O(NL/Y)`$ r's with fixed divisor-power weights by HC (10), hence costs $`o_\eta(H)`$. It is a restriction on d alone. This verifies the unit hypothesis in OSM.

5. On every remaining box there exist **nonempty proper parts of the large slots** on the two sides, of exponents $`x_1,x_2`$, with

~~~math
        |x_1-x_2|\le1000\kappa .                                   \tag{9}
~~~
The two-and-two case follows from step 4. If both halves have at least three large slots, take the smallest large slot in each: both exponents are in $`(.1,.167)`$. If one half has two, let its smaller exponent be a. When $`a\le .2`$, compare it with the smallest large slot of the other half, whose size is in $`(.1,.167)`$. When $`a>.2`$ and the other half has three, use its largest slot: this has size at least $`(.5-35\kappa)/3`$ and less than $`.3`$, since the two others exceed $`.1+9000\kappa`$. When $`a>.2`$ and the other half has four, take its two smallest together, of total in $`(.2,.25+5\kappa]`$. In each comparison the difference is at most .1. Exchanging the two selected parts between the halves gives a new splitting with a smaller side of size between $`.4-10\kappa`$ and $`.5-|x_1-x_2|+10\kappa`$. Thus if (9) failed, (8) would apply. This proves (9) with a complementary large slot not selected in each half.

Take the **whole** part $`b_i`$ of every elementary slot through $`N^{.001}`$, including multiplicities. If some $`b_i>N^{60\kappa}`$, use the first such slot and take its product of small primes in increasing order through the first crossing of $`N^{60\kappa}`$. Removing this product from the half containing it gives a group with exponent between $`.5-10\kappa-.001-60\kappa-o_\eta(1)`$ and $`.5-50\kappa+o_\eta(1)`$, hence in (4). Apply ADL by §2.2 including this prime-list refinement. This is a selection by actual factors within the slot; it is not a replacement by counting multiples of an arbitrary small divisor. The successive partial products and orders in the refined meshes involve only elementary prime factors of r. The cut at $`N^{.001}`$ may be applied separately to each prime and the first-crossing walls are paid as in §2.2.

6. Now all $`b_i\le N^{60\kappa}`$. If k admits **any** divisor of exponent in

~~~math
                         [1000\kappa,\ .1-1000\kappa],              \tag{10}
~~~
use the chosen near-half splitting in [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9). This use does not require separated modulus coefficients. For $`q>B_*`$ a divisor from (10) intersected with d in (7) loses at most $`2\chi`$ in exponent; take it as the second modulus group. Choose one such representation of q. If its exponent is v after rebinning, then $`900\kappa\le v\le .1-900\kappa`$. The chosen convolution exponent $`u`$ is within $`11\kappa`$ of .5, and the requirements

~~~math
  .5+3\Delta-v+\varepsilon<u<.5+v-\Delta-\varepsilon,\qquad
                  3.5+7\Delta+5v<4-10\varepsilon
~~~
hold. In the nested supremum use N at both levels. The true $`b_i`$ restrictions stay on r and permit the same prime-list grouping and Siegel–Walfisz check as in §2.2. All choices in this step are on one side or the other: the chosen r splitting is independent of k and the condition (10) is independent of r.

## 6. The actual price of the two walls

We are left with a proper split of the large slots in each half as in (9), the near-half equality, $`b_i\le N^{60\kappa}`$ for every elementary factor, and **no** divisor of k in (10). All estimates here are on the actual integer line, before (7). They hold if one enlarges the decision walls by $`o_\eta(1)`$ in exponent from the meshes. For k put

~~~math
          k_0=\prod_{\substack{p\mid k\\ \nu p\le .1-2000\kappa}}p .
~~~
Then $`k_0<N^{1000\kappa}`$, since a first crossing by its prime factors would lie in (10). This includes a in its entirety. For fixed r, $`n=N-r>0`$, the sum of the absolute kernels for the complementary part $`k/k_0`$ costs $`O(1)`$:

~~~math
      \prod_{N^{.09}<p\le N}(1+|\partial_p(r)|)
      \le 2^{\#\{p>N^{.09}:p\mid n\}}
                 \prod_{N^{.09}<p\le N}(1+1/(p-1))\ll1 .
~~~
Thus (3) reduces the conductor cost to $`\rho/\sigma`$ times the sum over eligible $`k_0`$ of

~~~math
        3^{\omega(k_0)}
                \sum_{\substack{v\mid k_0\\v\mid n}}\frac1{\varphi(k_0/v)}.
                                                                    \tag{11}
~~~

Write each elementary factor as $`b_i w_i`$, so $`P^-w_i>N^{.001}`$. An originally small slot has $`w_i=1`$ for sufficiently small $`\eta`$; each originally large slot has $`\nu w_i>.09`$. Count by actual integer factors, retaining their indices. In this upper bound it is permissible to pay the bounded HB combinatorial weights and to discard the signs, since the original product of the three or fewer log ratios has absolute value at most one. The nonnegative partitions sum to at most one for each factorization. The choice of the two halves and of parts witnessing (9) costs at most an absolute constant because there are at most 60 slots. In particular no count of refined meshes or prime rank depending on $`\eta`$ is used.

Fix a large slot of the second half **outside** the selected part of (9) and let w be its $`w_i`$, with $`r=g w`$. Hold all other factors fixed. The condition $`v\mid N-gw`$ in (11) requires $`(g,v)=1`$, since $`(v,N)=1`$, and determines w modulo v. We have $`P^-g>Y`$, $`v`$ Y-rough and $`v\le N^{1000\kappa}`$. In $`1\le w\le N/g`$ the progression length is at least $`N^{.08}`$ whenever this slot is possible. Impose $`P^-w>N^{.001}`$ and $`P^-(N-gw)>Y`$. Through Y there are two forbidden roots except at $`p\mid N`$ where there is one. From Y through $`N^{.001}`$ there is one except possibly at primes of v, where the progression is a unit already; these omissions cost $`1+o_\eta(1)`$. The same upper sieve as HC (7), with auxiliary exponent at most .022, gives

~~~math
              \#w\ll \frac{H}{\sigma g v}.                           \tag{12}
~~~
If $`gw=N`$ the row is not used; sieving the zero complement cannot weaken the upper bound. In particular (12) pays for the **actual** n roughness. The dyadic placement of w is not charged a second time.

The conductor reciprocal cost is

~~~math
 \sum_{k_0}3^{\omega(k_0)}\sum_{v\mid k_0}\frac1{v\varphi(k_0/v)}
     \le\prod_{Y<p\le N^{1000\kappa}}
                 (1+3/p+3/(p-1))\ll_{\rm ls} (\kappa/\sigma)^6.
~~~
At each elementary slot the whole $`b_i`$ costs $`O_{\rm ls}(\kappa/\sigma)`$ in reciprocal sum, by the product over $`Y<p\le N^{60\kappa}`$ with all powers. The remaining $`w_i`$'s each cost $`O(1)`$ harmonically by the prime product above $`N^{.001}`$. Two of these costs are $`O_{\rm ls}(\kappa)`$ **each**: take a large slot in the first half outside its selected part, and one in the second half inside its selected part. The first is confined at fixed others by the exponent of the first half, which lies in $`.5\pm 11\kappa`$; the second is confined by (9), enlarged to $`1001\kappa`$. Neither restriction involves the variable w already counted in (12), and the two restrictions do not involve each other's remaining variable. On an exponent interval of width $`O(\kappa)`$ above .09, dyadic summation of the one-root upper bound for $`N^{.001}`$-rough integers gives the claimed reciprocal price $`O(\kappa+1/L)`$. The $`b_i`$ values are already fixed when these intervals are used.

Combining the preceding estimates gives the normalized upper bound

~~~math
       \ll_{\rm ls}
        \frac{\rho}{\sigma}\frac{\kappa^2}{\sigma}
                        (\kappa/\sigma)^{66}
          \le \frac{\kappa^2}{\sigma}(\kappa/\sigma)^{67}
          =\eta^{.9374}.                                             \tag{13}
~~~
The identity uses $`2(.9986)-.9995-67(.0009)=.9374`$. This proves (1)–(2), including the cutoffs' equality cases. The conclusion for the other estimates in §5 was obtained **before** absolute values on whole conductors; (13) itself did not need any such cancellation.

## 7. Explicit shapes of the remaining conductors

Here we refer to the actual squarefree $`k\in\mathcal K\setminus\mathcal M`$, not to q in (7). Write $`\tau=\nu k`$. Uniformly at fixed $`\eta`$ for all sufficiently large N, $`|\tau-.5|<2\chi<\kappa`$, including the $`L^{-A}`$ in B. Put

~~~math
       z=\nu\!\!\prod_{\substack{p\mid k\\\nu p\le .066}}p,\qquad
       .066<t_1\le\cdots\le t_m<\alpha,\qquad
       \beta<h_1\le\cdots\le h_j ,
~~~
where the two lists are all exponents of the indicated intermediate and large prime factors of k. They are counted by prime, not by possible subset labels; squarefreeness is part of HC. Take $`40000\kappa<1/6-.1-.066`$, so that $`.066<\beta-\alpha`$ strictly. Then

~~~math
 z<\alpha,\qquad t_i+z<\alpha,\qquad
             t_i+t_{i'}>\beta\quad (i\ne i').                      \tag{14}
~~~
Indeed, starting at exponent zero, or at one $`t_i`$, multiply successively by the individual primes contributing to z. The first crossing of $`\alpha`$, including equality, would land below $`\alpha+.066<\beta`$, contradicting the missing closed interval. A pair of intermediate primes has sum $`>.132>\alpha`$ and so must exceed $`\beta`$. Conversely these tests, with the listed size ranges, suffice for no divisor in the interval: a divisor using any large prime, or any two intermediate ones, is too large; every other divisor is too small.

If $`m\ge2`$, the summed pair tests give $`\sum_i t_i>m\beta/2`$, so

~~~math
                   \tau> z+(j+m/2)\beta .
~~~
Thus $`2j+m\le6`$; if $`m=1`$, $`j\le2`$ by the .066 lower bound, and if $`m=0`$, $`1\le j\le3`$. When $`j=0`$ the cases $`m\le4`$ are impossible by (14), since $`z+\sum t_i\le m\alpha`$ for $`m\ge1`$. We bound the following thin cases directly, **not** by declaring all boundary cells null.

* If $`2j+m=6`$ then $`m=0,2,4,6`$. For any matching of the m intermediate primes into pairs, the pair sums and the j large primes form exactly three groups of exponent $`>\beta`$. Hence $`z<\tau-3\beta\le60001\kappa`$, and every group has exponent between $`\beta`$ and $`\tau-2\beta\le1/6+40001\kappa`$. For a large prime this costs $`O_{\rm ls}(\kappa)`$ in prime reciprocal mass. For a pair, fix one in $`(.066,\alpha)`$ at bounded reciprocal cost and constrain the other by the group interval, again paying $`O_{\rm ls}(\kappa)`$ by Mertens at a fixed positive exponent. The three groups together therefore cost $`O_{\rm ls}(\kappa^3)`$, even when the total-exponent constraint and the order between groups are dropped.
* If $`j=0,m=5`$ then $`\tau<5\alpha-4z`$ gives $`z\le25001\kappa`$; also $`t_i>\tau-z-4\alpha\ge .1-105002\kappa`$. Thus the five-prime reciprocal mass is $`O_{\rm ls}(\kappa^5)`$.

In both bounds sum the actual absolute coefficients with HC (7) and (3). All primes of a lie in the z part. The reciprocal product on it, including $`\tau_0(k)3^{\omega(a)}`$ with $`\tau_0`$ the divisor function, costs at most $`\prod_{Y<p\le N^{60001\kappa}}(1+6/p)\ll_{\rm ls}(\kappa/\sigma)^6`$; the other factors have bounded multiplicity. The two resulting normalized bounds are respectively

~~~math
    \ll_{\rm ls}\frac{\rho}{\sigma^2}(\kappa/\sigma)^6
                        \{\kappa^3,\ \kappa^5\},
~~~
both smaller than the cost in (13).

Thus, to the accuracy in (1)–(2), the remaining k obey (14) with

~~~math
                   (j,m)\in\{(1,0),(1,1),(1,2),(1,3),
                                       (2,0),(2,1)\}.               \tag{15}
~~~
In particular no more than four of their prime factors exceed $`N^{.066}`$. In the four-prime shape $`z<\alpha-\beta/2`$ follows by (14) and $`h_1=\tau-z-\sum_i t_i`$ lies strictly between $`\tau-3\alpha+2z`$ and $`\tau-z-3\beta/2`$. The small part z can still have many prime factors, subject also to the original a,b conditions. Neither the sign nor a vanishing estimate for the sum on (15) follows from the shape constraints.
