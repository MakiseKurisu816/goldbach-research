# The quarter-rough residual: a positive mass of primes or genuinely large semiprimes

This note is about the **true unweighted line** $`m+n=N`$, in the same orientation as [DS](whole-row-dickman-shoulder.md), specifically its formula (16). It is an application of the multilinear estimates in J. D. Lichtman's [arXiv:2309.08522](https://arxiv.org/pdf/2309.08522), denoted by L. It neither establishes Goldbach nor assumes that a theorem for a fixed small residue applies uniformly to the target N. Section 3 uses **L, Propositions 5.2 and 3.2**, which state the supremum over the residue; it does **not** cite L (6.12) with its printed residue-dependent implied constant. We give the factorization and lower/upper sieve steps explicitly.

## 1. Result

For even N tending to infinity let

~~~math
 \ell=\log N,\qquad J_-=[N/\ell^8,N/2)\cap\mathbb Z,\qquad
 \mathcal E F=\frac1H\sum_{m\in J_-}P(N-m)F(m),
 \qquad H=\mathfrak S(N)N/(2\ell^2)
~~~
where P is the prime indicator and $`\mathfrak S`$ the full binary singular series. Write

~~~math
 R_{1/4}=\mu^2 1_{P^->N^{1/4}},\qquad
 T_j=R_{1/4}\,1_{\{\Omega=j\}}\qquad (j=2,3).
~~~
Here $`\Omega`$ counts prime factors with multiplicity. In particular $`R_{1/4}=P+T_2+T_3`$ throughout $`J_-`$. We prove

~~~math
 \boxed{\qquad
 \liminf_N\mathcal E R_{1/4}>.703,\qquad
 \limsup_N\mathcal E T_3<.531,\qquad
 \liminf_N\mathcal E(P+T_2)>.172 .\qquad}                           \tag{1}
~~~
Every semiprime in this result has two distinct prime factors both above $`N^{1/4}`$. If $`g(N)/(2H)=o(1)`$ along a sequence, then $`\liminf\mathcal E T_2>.172`$ along that sequence. Also DS's interior largest-prime window $`(N^{1/4},Q_0]`$ has upper net $`<-.703`$ in the iterated limit along it, since its signed net is $`-\mathcal E(R_{1/4}-h)+o(1)`$, $`h=P+S_B`$ with $`\mathcal E S_B=o(1)`$. The subtraction of $`\mathcal E T_2`$ in converting to a prime-only statement remains open.

The proof uses three sieve bounds. The first two concern $`\mathcal A=\{m\in J_-:N-m\text{ prime}\}`$. Write $`S(\mathcal A,z)`$ for its count after removing factors $`\le z`$. We also write $`S(\mathcal A_p,z)`$ for the count with $`p\mid m`$ and with $`m/p`$ free of factors $`\le z`$; p is a prime $`>z`$ in the upper estimates. The third sieve applies to $`N-m`$ with m counted by $`T_3`$. Our prime progression intervals for $`N-m`$ are contained in $`(N/2,N-N/\ell^8]`$. They have no contribution from the diagonal $`N-m=N`$.

## 2. The supports of the three sieves

We use the ordinary Rosser supports with signs as in [L, §6.1](https://arxiv.org/pdf/2309.08522#page=28), but only on primes in a finite exponent range. Take a small constant $`\chi>0`$, later tending to zero **after** N. Put $`y=N^\chi`$ and $`z=N^u`$, where u is a positive constant. Primes dividing N are omitted in all the sieves. Write each squarefree medium product as $`d=p_1\cdots p_r`$, $`z\ge p_1>\cdots>p_r>y`$. Include the unit. For level $`N^\lambda`$, take

~~~math
 \lambda^\pm(d)=\mu(d)\quad\text{if}\quad
       p_1\cdots p_{j-1}p_j^3\le N^\lambda
       \quad\text{for each odd }j\text{ for }+,\ 
                       \text{each even }j\text{ for }- ,
~~~
and zero otherwise. For the lower sieve take $`2u<\lambda`$, so $`p_1^2\le N^\lambda`$ automatically. Either nonzero support then satisfies

~~~math
              p_1\cdots p_{j-1}p_j^2\le N^\lambda
                       \qquad(1\le j\le r).                       \tag{2}
~~~
For the indices not directly tested use the preceding cube and $`p_j\le p_{j-1}`$. Pointwise the plus and minus sums over divisors majorize and minorize the no-medium-prime indicator: group the omitted subsets by the first failing index. Each such prefix of length j contributes sign $`(-1)^j`$ times the indicator that there is no remaining smaller medium prime. Sift the small primes $`\le y`$ separately as in §4.

The specific choices are as follows, in base-N exponents.

* **Lower prime test:** $`z=N^{.15}`$, $`\lambda=.555`$, lower support.
* **Upper prime test with a prescribed factor p:** partition $`.15\le\log_N p\le .222`$ into fixed bins $`[v_0,v_1]`$ of arbitrarily small width (disjoint by endpoint conventions). Write

~~~math
 \Theta(v)=\min(.499+.5v,\ .889-1.5v),\qquad
 W=\min_{v\in[v_0,v_1]}\Theta(v),\qquad
 \lambda=W-v_1,\quad u=\lambda/2.9 .
~~~
Use the upper sieve on $`m/p`$. We have $`u<.15\le v_0`$. The medium progression product here is $`p d`$. In particular p is its unique largest prime. At $`.222<v=\log_N p\le.25`$ use ordinary prime BV with $`W=.5-\xi`$ for fixed $`\xi>0`$ tending to zero after the sieve. Use the same $`\lambda,u`$, now with the appropriate $`v_1`$. We take $`\xi`$ small and the bins sufficiently fine.
* **Upper triple test:** $`m`$ is a product of three primes $`>N^{1/4}`$, $`N-m`$ is sifted to $`z=N^{.555/2.9}`$, and the upper support has $`\lambda=.555`$. Here $`u<.20`$. All three prime factors of m are units modulo every modulus generated in this test. In all tests the lower cutoff y is eventually below all the stated sifting endpoints. Also the omitted primes dividing N cannot affect the sieve: on the actual prime side $`N-m>N/2`$ is coprime to N, and on the triple side a prime $`\le N^{.20}`$ cannot divide m.

## 3. Uniform distribution at the fixed target

Here is the needed distribution statement. In each of the three tests take the indicated medium weights, and optionally multiply the progression modulus by a small part c, all of whose primes are $`\le y`$, with $`c\le N^\kappa`$, where $`\kappa=10^{-9}`$ (reduce it below $`\xi/4`$ in the ordinary BV tests). Allow arbitrary coefficients of absolute value at most one on the small part, independently of the medium primes, and any fixed choice of sign of the medium weights. We only need squarefree c. Work throughout with moduli coprime to N.

In each test the signed sum of discrepancies over these moduli is $`O_{M,\chi,\xi}(N/\ell^M)`$ for every M. In a prime test the discrepancy is the count of primes $`N-m`$ in our interval congruent to N modulo the product, minus the full prime count divided by the totient of the product. In the triple test use the count of m indicated in that test in the residue N, minus the full triple count divided by the same totient. Choosing the interval before a partial summation does not change the estimate. In the ordinary BV tests the modulus is $`pdc\le N^{.5-\xi+\kappa}`$, each part recovered by the cutoffs. Thus the statement there follows from [ordinary prime BV, e.g. Maynard III (1.1)](https://arxiv.org/pdf/2006.08250#page=1). The rest of this section proves it for the three beyond-half cases.

### 3.1 The uniform Type II input and the three factors

Write $`x=N/2`$ and use $`\vartheta=7/32`$ (the eigenvalue exponent, in L's convention), $`\varepsilon=10^{-9}`$. For a short variable $`n\asymp U`$ in a product of scale x we use [L, Proposition 5.2, p. 20](https://arxiv.org/pdf/2309.08522#page=20). Its modulus is $`q_1q_2q_3`$, each factor in a dyadic range of size $`Q_i`$ and with a separate 1-bounded coefficient supported on $`(q_i,N)=1`$. For arbitrary 1-bounded coefficients on the long variable and 1-bounded Siegel–Walfisz coefficients on n, supported at least-prime factor above
$`z_0=x^{1/(\log\log x)^3}`$, it gives arbitrary logarithmic saving in the convolution discrepancy under

~~~math
 \begin{gathered}
 Q_1<U/x^\varepsilon,\qquad
 U^2Q_2Q_3^2<x^{1-8\varepsilon},\\
 N^\vartheta UQ_1Q_2^5Q_3^2<x^{2-15\varepsilon},\qquad
 (UQ_3/Q_2)^{2\vartheta}UQ_1Q_2^5Q_3^2<x^{2-15\varepsilon}.
                                                                    \tag{3}
 \end{gathered}
~~~
The residue N lies below $`x^{1+\varepsilon}`$ eventually. We only apply this theorem to **separated, dyadic** variables, including subdivisions within dyads. The scale for the triple test is comparable to x on each fixed-ratio subinterval of $`J_-`$. Alternatively the same argument applies dyadically down to $`N/\ell^8`$ using the local x there, since the change of every displayed exponent is $`o(1)`$ and $`N<x^{1+\varepsilon}`$. In the latter convention the product variable in (3) is always of scale x. We use strict margins, absorbing all such changes.

We show directly how to meet (3) for

~~~math
                  x^{.000002}\le U\le x^{1/3+.00000025}.
~~~
Retain the medium products of size above $`N^{.12}`$; smaller ones are treated in §3.2. If $`\lambda=.555`$ in the lower or triple test, take the descending prime prefix whose exponent first reaches $`.1105`$ and let it be $`q_2`$. Its exponent $`v`$ is in $`[.1105,.221]`$: the first prime is below $`.20`$, and if the prefix length exceeds one, the last summand is at most $`.1105`$. Set $`W=.555`$. In the prescribed-p test use $`q_2=p`$ and W as defined in §2. In either case the **remaining** primes of the medium product satisfy (2) on the suffix with level at most $`N^{W-v}`$; for the prescribed-p test this follows from $`\lambda=W-v_1`$. Also $`W-v\ge.334`$ in both cases.

Use the two capacities

~~~math
               H_1=U x^{-.000001},\qquad H_3=N^{W-v}/H_1 .
~~~
They exceed one. Greedily split the suffix into $`q_1\le H_1`$ and $`q_3'\le H_3`$: before each descending prime the product of the two remaining capacities is at least that prime squared by (2), so one of them accommodates it. Put all of c into $`q_3=q_3' c`$. The assignment is made once per sufficiently fine box of the prime variables, **not** as a variable-dependent restriction between different modulus factors, as explained below.

To check (3) put $`n_0=\log_x U`$. Up to $`o(1)`$ the factor exponents are bounded by $`n_0-10^{-6},v,W-v-n_0+10^{-6}+\kappa`$. Dropping the slack in the first exponent, the three product exponents in (3) are at most

~~~math
 2W-v,\qquad \vartheta+2W+3v,\qquad
             (2+2\vartheta)W+(3-4\vartheta)v
~~~
plus less than $`.00001`$ for slack, c and scale changes. All are increasing in the individual actual $`Q_i`$ in (3), since $`5-2\vartheta>0`$. For $`W=.555`$ these three bounds before slack are $`\le .9995,1.99175,1.823`$ respectively. For the p test, $`2W-v\le.998`$, $`\vartheta+2W+3v\le1.99675`$ and the third is below $`1.88`$ by the two linear pieces of $`\Theta`$. Hence (3) follows throughout. This is a direct support argument; no triply well-factorable assertion about the original Rosser weights is required.

### 3.2 Separated weights, short moduli and the triple sequence

Use the following separation details; arbitrary logarithmic saving compensates fixed powers of the logarithm throughout.

* The number of medium prime slots is bounded in terms of $`\chi`$. Mesh them (and any distinguished p) by relative width at most $`\ell^{-C}`$ with $`O(\ell^{C+1})`$ cells per slot. Impose the cutoff, support, ordering and product inequalities on whole cells, omitting cells crossing one of their walls. The reciprocal cost of the omitted tuples is $`O_\chi(\ell^{-C}+N^{-\chi})`$: for each wall fix the other variables and vary one whose log coefficient is nonzero, using the harmonic sum of **all integers** in that very short multiplicative interval; the other slots have bounded prime reciprocal sums for fixed $`\chi`$. In particular keep prime slots in strictly ordered disjoint cells. All moduli $`q`$ are below $`N^{.61}`$ even including c. The discrepancy before decomposing the original prime or triple sequence is trivially $`O(N/q+1+N/\varphi(q))`$ because both sequences have multiplicity one. The extra factor from c in reciprocal sums is $`O(\ell)`$, and $`q/\varphi(q)\ll\ell`$. Thus the omitted terms cost $`O_M(N\ell^{-M})`$ on choosing C large enough. No factor equal to the number of mesh cells multiplies this boundary estimate.
* In each retained box make the assignments of §3.1 at one representative. They are now fixed groups of indices. All actual sizes differ by factors $`1+O_\chi(\ell^{-C})`$, harmless in (3). Each $`q_i`$ uniquely encodes its assigned slots by their disjoint prime ranges and, for $`q_3`$, encodes c by the cutoff y. Hence the weight separates exactly into three 1-bounded weights; the constant sign of each box can go into any one. Coprimality to N is imposed separately. Split the three products dyadically, allowing the unit ($`Q_i=1/2`$ in the convention $`Q_i<q_i\le2Q_i`$). All resulting box counts are powers of $`\ell`$ with fixed exponents. This does not apply an estimate with independently varying coefficients on the three factors jointly.
* The small-medium-product exception in the lower and triple tests is $`d\le N^{.12}`$, so $`q=dc\le N^{.121}`$. Ordinary prime BV suffices on the prime side. On the triple side order the three primes, fix the first two with product w and sum over the remaining prime in its allowed interval by prime BV up to $`N/w\ge N^{.25}`$. Its residue is $`N\bar w\bmod q`$. The maximum over intervals and residues in prime BV applies since $`.121<.25/2`$; all primes being counted exceed $`N^{.25}`$, so the full interval count may be used in the principal term. Summing over w costs only the bounded reciprocal sum over the two large primes. Strict inequalities for the third prime may be retained in the interval, so no tie correction is needed.

For the remaining triple test write the three prime factors in strictly increasing order. The first one lies between $`N^{1/4}`$ and $`N^{1/3}`$ and serves as the short variable; its coefficient is a prime indicator on a subinterval and is Siegel–Walfisz. The other two have a 1-bounded product coefficient when ordered. Use a relative mesh as above also on the three prime slots, imposing ordering and the interval for their product, subdivided dyadically to fix x as necessary. Boundary tuples inside the original interval have count $`O(N\ell^{-C+O(1)}+N^{.75}\ell^{O(1)})`$: fix the other two factors w, vary the last prime in length $`O(N\ell^{-C}/w+1)`$, and use $`w\ll N^{.75}`$ and the divisor bound on counting its factorizations. The same proof works for the ordering walls by varying one of the two entries in the comparison. On this boundary the total absolute discrepancy, summed over all original moduli, is bounded using

~~~math
                  \tau(N-m)+\sum_{q\le N^{.61}}1/\varphi(q)
                   \ll \tau(N-m)+\ell^2 .
~~~
Here each modulus occurs at most once and $`m<N/2`$. Cauchy and the fixed divisor moments give the required savings with C sufficiently large. On each retained box §3.1 applies after splitting the long product into dyads. This proves the triple assertion.

### 3.3 Prime decomposition and fixed residue

We spell out the use of [L, §§2–3, pp. 9–10](https://arxiv.org/pdf/2309.08522#page=9) because a theorem with a fixed-residue implied constant would not suffice. Use the symbol t for the integer being tested for primality, $`t=N-m`$. By partial summation it suffices to treat $`\Lambda(t)1_{P^-(t)>z_0}`$ over each required subinterval of $`(N/2,N-N/\ell^8]`$. Higher prime powers cost $`N^{1/2+o(1)}`$ even after summing discrepancies, by the same divisor bound with $`\tau(N-t)`$, since $`t<N`$. Use the Heath–Brown identity of order 3: for $`t\le N`$, if $`M_0=\mu 1_{[1,N^{1/3}]}`$ and $`\mathbf1`$ is the constant-one function, then

~~~math
 \Lambda(t)=\sum_{j=1}^3(-1)^{j-1}\binom3j
           ( M_0^{*j}*\mathbf1^{*(j-1)}*\log )(t).
~~~
Indeed $`\log=\mathbf1*\Lambda`$ and $`(\mathbf1_{t=1}-M_0*\mathbf1)^{*3}`$ vanishes through N. Impose roughness on every slot. Split all slots into dyads (with the unit allowed); the only individual upper cutoff needed is on the Möbius slots. The unrestricted slots may be kept in whole dyads because the product is cut to the original interval.

If a dyadic slot is in the range of U in §3.1, take it as the short variable. Its normalized coefficient is one of the rough versions of $`1,\mu,\log/\ell`$. They satisfy L's (2.2), even restricted to subintervals. To see this for the first two, convolve $`1`$ with $`\mu 1_{P^+\le z_0}`$ or convolve $`\mu`$ with $`1_{P^+\le z_0}`$ respectively. For the smooth convolution index $`b\le \sqrt U`$ apply the ordinary Siegel–Walfisz condition (with auxiliary coprimality, as in L, Definition 2.1) at scale $`U/b`$, noting that only b coprime to both the progression modulus and the auxiliary integer contribute. Sum by $`1/b`$. For larger b the trivial count $`O(U/b)`$ in each term and Rankin's estimate give the factor

~~~math
   \sum_{\substack{b>\sqrt U\\P^+(b)\le z_0}}\frac1b
     \ll (\log z_0)\exp(-\log U/(2\log z_0))\ll_A\ell^{-A}
~~~
for every A, by the Euler product with exponent $`1-1/\log z_0`$. The logarithm follows by partial summation. A factor 2 in a normalization, if needed, is harmless.

The other slots grouped together as the long variable have coefficient $`O(\ell\tau(\cdot)^6)`$. One may discard coefficients above $`\ell^D`$ in absolute value, with arbitrarily small logarithmic cost, because this forces $`\tau(t)\gg\ell^{(D-1)/6}`$, and the original absolute contribution at t is bounded by a constant times

~~~math
                  \ell\tau(t)^6(\tau(N-t)+\ell^2).
~~~
Apply Markov and Cauchy with fixed divisor moments and take D sufficiently large. Normalize the retained long coefficient by $`\ell^D`$. The product-interval cutoff is removed by a relative mesh on the short and long variables as above: the product must be within $`O(N\ell^{-C})`$ of an endpoint on a discarded box. Use the same displayed divisor estimate on the actual boundary terms, never including $`t=N`$. Choose D and C before choosing the log saving in (3). One may equivalently discard large long coefficients before meshing the product. Now (3) applies with precisely the separated coefficients it requires.

If there is no such slot, every Möbius slot is small and at most two unrestricted slots can be large, i.e. above $`x^{1/3+.00000025}`$. At least one is large since the product has size x. For a single large slot its length scale exceeds $`x^{.99}`$; fix all other factors, whose product must be coprime to the modulus or both terms vanish, and apply L, Lemma 3.4 (partial summation for the log) with $`q\le N^{.61}`$. The principal term there can be restricted to integers coprime to q with negligible error, since a rough integer sharing a prime with q must share one above $`z_0`$, costing $`O(\ell/z_0)`$ in relative scale. Summing reciprocals of q and of the fixed factors costs only powers of the logarithm.

For two large slots, the other at most four slots give a divisor-bounded coefficient at product scale $`M'\ll x^{.000009}`$, with an optional logarithm normalized beforehand. L, Proposition 3.2 applies on dyadic modulus ranges since $`Q\le N^{.61}<(x/M')^{2/3-3\varepsilon}`$. Both large slots are full rough dyads; this proposition permits the product interval, the optional log on one of the two large slots and the supremum over the residue, with absolute values **inside** the modulus sum. This completes the required distribution proof.

## 4. Evaluation of the sieve bounds

Here are details so that the use of a medium-prime support, rather than a full Rosser support in §3, does not assume an independence assertion about actual primes. Write $`g(p)=1/(p-1)`$ for $`p\nmid N`$, $`g(p)=0`$ otherwise, extended multiplicatively to squarefree products, and $`V(z)=\prod_{p\le z}(1-g(p))`$. For each fixed exponent u used here

~~~math
              V(N^u)\sim e^{-\gamma}\mathfrak S(N)/(u\ell).
                                                                  \tag{4}
~~~
This is Mertens' product formula: after division by $`\prod_{p\le z}(1-1/p)`$ the local factors are those of the full singular series. Prime divisors of N above z contribute $`1+o(1)`$ to the omitted ratio since there are at most $`1/u`$ of them. In the prescribed-p test there is a further factor $`g(p)`$.

**The small part.** Group the eligible primes $`\le y`$ by $`N^{\chi 2^{-i-1}}<p\le N^{\chi 2^{-i}}`$, $`i\ge0`$. Each group's sum of $`g(p)`$ is bounded absolutely and its survival product is bounded away from zero (2 divides N). Use inclusion–exclusion through the even order $`k_i=2\lfloor\kappa/(100\chi)\rfloor+2i`$ for an upper bound $`U_i`$ and the next odd order for a lower bound $`L_i`$. A pointwise upper bound for the full small-prime indicator is $`\prod_i U_i`$, and a lower bound is

~~~math
             \prod_i U_i-\sum_i(U_i-L_i)\prod_{j\ne i}U_j .
~~~
This follows by telescoping with the true nonnegative indicators. The two expressions have coefficients of absolute value at most one: a correction product has exactly one group at the extra order and hence has disjoint support from every other correction and the original product. Their small part has exponent at most $`\sum_i(k_i+1)\chi 2^{-i}\le .04\kappa+6\chi<\kappa`$ for sufficiently small $`\chi`$. On replacing divisibility by g both expressions equal $`V(y)(1+O_A((\chi/\kappa)^A))`$ for every A by the factorial tails in the groups and the uniform lower group-survival bound.

Multiply the pointwise medium bounds by the true small indicator. For an upper bound apply the above upper small expression on positive medium coefficients and the lower one on negative coefficients; reverse the choices for a lower bound. In particular there is no product of two possibly negative lower bounds. Section 3 applies separately to each sign (constant within each retained medium box). The small-prime approximation error relative to $`V(z)`$ costs at most

~~~math
 O_A((\chi/\kappa)^A)\prod_{y<p\le z}\frac{1+g(p)}{1-g(p)}
        \ll_A (\chi/\kappa)^A\chi^{-2}
~~~
in the limit with $`\chi,\kappa`$ fixed. This tends to zero as $`\chi\downarrow0`$ at fixed $`\kappa`$. The prescribed-p reciprocal sum stays bounded.

**The medium part.** We give the needed one-dimensional calculation. For $`s=\lambda/u`$ the upper principal sum divided by $`V(z)/V(y)`$ is bounded above in the limit by $`F(s)`$; for the lower it is bounded below by $`f(s)`$, with

~~~math
       F(s)=\frac{2e^\gamma}{s}\quad(1\le s\le3),\qquad
       f(s)=\frac{2e^\gamma\log(s-1)}s\quad(2\le s\le4).
                                                                  \tag{5}
~~~
For clarity, define the auxiliary Dickman and Buchstab functions by

~~~math
 \rho(t)=1\ (0\le t\le1),\quad t\rho'(t)=-\rho(t-1)\ (t>1);
 \quad
 \omega(s)=1/s\ (1\le s\le2),\quad (s\omega(s))'=\omega(s-1)\ (s>2).
~~~
They are extended by zero below their initial domains. Set $`D(s)=\rho(s-1)/s`$ for $`s\ge1`$, and globally $`F=e^\gamma(\omega+D)`$, $`f=e^\gamma(\omega-D)`$. Thus $`(sF)'=f(s-1)`$, $`(sf)'=F(s-1)`$ for $`s>2`$, giving (5).

We record the tail normalization used below. The identity $`t\rho(t)=\int_{t-1}^t\rho(v)\,dv`$ implies positivity and factorial decay. One has $`|\omega'|\le-D'`$ on the smooth intervals: equality on $`(1,2)`$, and thereafter use $`s|\omega'|\le\int_{s-1}^s|\omega'|`$, $`-sD'=D(s-1)+D(s)`$. The bound follows by continuation since $`D(s-1)-D(s)<D(s-1)+D(s)`$ at each finite s. Thus $`\omega`$ has a limit and differs from it by at most D. For the value of the limit, the measure $`\delta_0+\omega(t)\,dt`$ has Laplace transform
$`\exp(\int_1^\infty e^{-vt}\,dt/t)`$ at $`v>0`$: differentiate the transform using the defining delay equation, or use $`s\omega(s)=1+\int_1^{s-1}\omega`$ for $`s\ge2`$ and the initial values. Its product with v tends to $`e^{-\gamma}`$ as $`v\downarrow0`$ by the exponential-integral constant. This proves $`\omega(\infty)=e^{-\gamma}`$. Consequently
$`E^+=F-1,\ E^-=1-f`$ are nonnegative and decay at least as fast as $`2e^\gamma D`$. Integrating the delay equations from infinity gives

~~~math
 \begin{split}
 sE^-(s)&=\int_s^\infty E^+(t-1)\,dt &&(s\ge2),\\
 sE^+(s)&=(3-s)_++\int_{\max(s,3)}^\infty E^-(t-1)\,dt &&(s\ge1).
 \end{split}                                                       \tag{6}
~~~

Indeed these are majorants for the actual errors. For the principal medium sums the first forbidden prefixes of §2 give the absolute difference from the true product, divided by that product, exactly as the sum over those prefixes of

~~~math
                 \prod_{i=1}^r g(p_i)\cdot
                         \prod_{p_r\le p\le z}(1-g(p))^{-1}.
~~~
At fixed $`\chi`$ prefix lengths are bounded (the previous tested cubes bound the sum before failure, with at most two additional slots). In the limit their integrals have ordered $`u\ge t_1>\cdots>t_r>\chi`$, $`t_i=\log_N p_i`$, with measure $`(u/t_r)\prod_i dt_i/t_i`$. This follows by prime reciprocal sums and (4), uniformly for $`t_r\ge\chi`$; omitted primes dividing N have negligible reciprocal sum there. The boundaries of the prefix inequalities have zero volume. For a first-slot upper failure $`3t_1>\lambda`$, the integral is at most $`(3-s)_+/s`$. Otherwise peel the largest slot and exchange upper and lower, replacing the level exponent by $`\lambda-t_1`$ and the new top by $`t_1`$. The exterior factor is $`(u/t_1)dt_1/t_1`$, or $`|dt|/s`$ with $`t=\lambda/t_1`$; the new ratio is $`t-1`$. On a successful upper first step $`t\ge\max(s,3)`$; on a lower first step $`t\ge s\ge2`$. Hence (6) bounds the integrals by induction on the permitted number of slots, extending nonnegative integrals on the right as far as infinity. This proves (5) as bounds, without requiring any uniformity as the finite mesh dimension tends to infinity.

## 5. Numerical payment and its limits

By (4)–(5) and the prime number theorem the normalized lower bound at $`.15`$ is

~~~math
 \liminf \frac{S(\mathcal A,N^{.15})}{H}
 \ge \frac{2}{.555}\log\!\left(\frac{.555}{.15}-1\right)
 =3.5792856685\ldots .
~~~
Every removed row in going to $`.25`$ has a least prime $`p`$ in the indicated intervening range and $`m/p`$ is free of primes $`\le N^u`$ in its bin, because $`u<.15`$. For the p test (5) uses $`s=2.9`$, yielding at most $`2/\lambda`$ times the reciprocal mass of the prescribed primes. Pass first to the large-N limit for fixed parameters and then let $`\chi\downarrow0`$, shrink the bins, and finally let $`\xi\downarrow0`$ (with $`\kappa`$ fixed relative to $`\xi`$ while taking the first two limits). Prime reciprocal sums, unchanged to $`o(1)`$ on omitting factors of N, yield the following upper subtraction:

~~~math
 \begin{aligned}
 I_1 &=2\int_{.15}^{.195}\frac{dv}{v(.499-.5v)}
     =\frac{2}{.499}\log\frac{.195(.499-.075)}{.15(.499-.0975)}
     =1.2701009471\ldots,\\
 I_2 &=2\int_{.195}^{.222}\frac{dv}{v(.889-2.5v)}
     =\frac{2}{.889}\log\frac{.222(.889-.4875)}{.195(.889-.555)}
     =.7058365887\ldots,\\
 I_3 &=2\int_{.222}^{.25}\frac{dv}{v(.5-v)}
     =4\log\frac{.278}{.222}=.8997749272\ldots .
 \end{aligned}
~~~
The difference is $`>.70357`$. Repeated prime factors above $`N^{1/4}`$ cost $`O(N^{3/4})`$ rows by summing $`N/p^2`$. Thus this is a lower bound for the liminf of $`\mathcal E R_{1/4}`$.

For the upper triple test the number of eligible m before sifting is

~~~math
  (B_3+o(1))\,N/(2\ell),\qquad
  B_3=\frac16\int_{\substack{t,r\ge1/4\\t+r\le3/4}}
             \frac{dt\,dr}{tr(1-t-r)}
      =\frac13\int_{1/4}^{1/2}
             \frac{\log((.75-t)/.25)}{t(1-t)}\,dt.
~~~
Indeed sum first over the last prime below $`N/(2p_1p_2)`$ by the prime number theorem and over the first two by reciprocal prime sums. Outside a vanishing strip at $`t+r=.75`$ the lower cutoff on that last prime is negligible, and on that strip the same upper prime count gives an arbitrarily small normalized contribution. The lower endpoint $`N/\ell^8`$ and ties cost $`o(N/\ell)`$ even by counting integers. Divide by six for ordering. Applying the same upper formula at $`s=2.9`$ now gives

~~~math
            \limsup\mathcal E T_3\le 2 B_3/.555<.53080.
~~~
For a rational check the integrand including $`1/3`$ decreases, so its left sum on 2048 equal cells bounds $`B_3`$ by $`<.147296`$. All the logarithms in this section can, for $`r\ge1`$, be bounded by $`2\sum_{j=0}^{12} z^{2j+1}/(2j+1)`$ and that sum plus $`2z^{27}/(27(1-z^2))`$, $`z=(r-1)/(r+1)`$. The lower and upper bounds together give (1). The proof never distinguishes prime rows from the surviving genuine semiprime rows in the final lower bound.

