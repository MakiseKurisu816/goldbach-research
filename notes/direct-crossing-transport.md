# Direct transport on the signed crossing rows

This note gives a common-prime matching directly on the nonlinear signed rows of the quarter-rough crossing. It uses no intermediate terminals. It bounds both unlabelled sides by $`0.00039M`$, but **does not prove a net positive lower bound**. The analytic inputs used below are the ordinary prime number theorem with Mertens' formulas, the Selberg upper sieve and the ordinary Bombieri–Vinogradov theorem.

## 1. A different graph

Keep $`J_-=[N/\ell^8,N/2)`$, $`\ell=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2\ell^2)`$ and $`\mathcal E U=H^{-1}\sum_{n\in J_-}P(N-n)U(n)`$. Here P is the prime indicator and $`\mathfrak S(N)=\prod_{r\mid N}(1-1/r)^{-1}\prod_{r\nmid N}(1-1/(r-1)^2)`$ over primes. Take large even N first, for every fixed sufficiently small $`\eta`$, then let $`\eta\downarrow0`$. The symbols $`o_\eta(1)`$ denote the first limit only, uniformly over choices of subsets below. Put

~~~math
 \begin{gathered}
  w=N^\eta,\quad \rho=\mu^2 1_{P^->w},\quad B=\sqrt N/\ell^A,\quad
  \delta=\eta^{.999},\quad D=B/N^\delta,\quad c=10^6,\\
  \mathcal D=\{1\}\cup\{p\text{ prime}:N^{1/4}<p\le D\},\qquad
  x_d=\min(.25,.5-\nu d),\quad y_d=x_d/c,\quad y=y_1,\quad Y=e^{-\gamma_E}/y,\\
  \Lambda_a(n)=\sum_{e\mid n,\,P^-e>w}\mu(e)\phi(\nu e/a),\quad
  F_d=\rho 1_{d\mid n}\Lambda_{y_d}(n),\quad F=F_1,\quad
  G=F-\sum_{p\in\mathcal D,\ p>1}F_p,\quad M=\mathcal E|F|.
 \end{gathered}
~~~
Here A is a fixed positive constant, and $`\phi`$ is the convolution of $`1_{[-.985,.985]}`$ with four uniform probability densities on $`[-.001,.001]`$ and a smooth probability density on $`[-.0005,.0005]`$. Use the crossing $`C=\{P^-n\le N^{1/4}\}`$, in particular **not** the quarter-rough rows. Choose constants

~~~math
          h=.025,\qquad v=10^{-13},
 \qquad \mathcal Q=\{q\text{ prime}:y<\nu q\le h\},\quad
        \mathcal P=\{p\in\mathcal D:p>1,\ x_p\le v\}.
~~~
The label set $`S(n)`$ consists of **all** primes in $`\mathcal Q\cup\mathcal P`$ dividing n. On actual crossing rows with $`P(N-n)=1`$, give vertices of sign $`+`$ capacity $`G_+(n)`$, and vertices of sign $`-`$ capacity $`G_-(n)=(-G(n))_+`$. Join opposite signs exactly when their label sets intersect.

Let $`A_*,B_*`$ be the total capacities on nonempty label sets, divided by H. Write $`\Psi`$ for the maximum direct fractional matching divided by H, and $`A_\varnothing,B_\varnothing`$ for the two normalized capacities on empty sets. Then

~~~math
      \boxed{\quad \min(A_*,B_*)-\Psi=o_\eta(1),\qquad
           \max(A_\varnothing,B_\varnothing)
                      \le .00039M+o_\eta(1).\quad}                    \tag{1}
~~~
In particular the small-side loss is bounded independently of $`\eta`$. The terminal identity and the outstanding one-sided estimate are in §6.

## 2. Uniform comparison of small-part masses

For $`x\in[\delta,1/4]`$ write $`a=x/c,\ Y_a=e^{-\gamma_E}/a,\ M_x=.25M/x`$.
For either choice of sign, with $`\Lambda^-_a=(-\Lambda_a)_+`$, put

~~~math
  C_x^\pm=Y_a\sum_{\substack{b\le N^{.001x},\ \mu^2(b)=1\\
                              w<r\le N^a\ (r\mid b,\ r\text{ prime})}}
                             \Lambda_a^\pm(b)/b .
~~~
We will use $`M>.99Y`$, $`M\ll_\phi Y`$, and the uniform estimates

~~~math
               .4995 M_x<C_x^\pm<.5005 M_x.                           \tag{2}
~~~
To check them, first remove the upper size restriction on b. The reciprocal measure after scaling $`\nu r/a`$ tends at fixed $`\eta`$, uniformly in a, to

~~~math
       \sum_{j\ge0}\frac1{j!}
          \int_{[\eta/a,1]^j}
       \left(\pm\sum_{I\subseteq\{1,\ldots,j\}}(-1)^{|I|}
                    \phi\Big(\sum_{i\in I}t_i\Big)\right)_+
                                      \prod_{i=1}^j\frac{dt_i}{t_i} . \tag{3}
~~~
This includes the empty tuple. Indeed, apply prime reciprocals for each fixed j (the diagonal costs $`o_\eta(1)`$); uniformity follows by interval step approximation on the compact set with $`a\ge\delta/c`$. The fixed-$`\eta`$ series tail is bounded by the exponential series at $`2\log(y/\eta)+O(1)`$. The terms in (3) increase as the lower limit decreases to zero. Their sum is bounded absolutely by Fourier inversion, since

~~~math
    |\Lambda_a(b)|\le\frac1{2\pi}\int|\widehat\phi(t)|
                       \prod_{r\mid b}\min(2,|t|\nu r/a)\,dt
~~~
and the corresponding Euler product is $`\le e^2(1+|t|)^2`$ eventually. Thus the limits in (3) agree across x up to a quantity tending uniformly to zero as $`\eta\downarrow0`$, since $`c\eta/\delta\to0`$. Putting the size cutoff back loses $`<10^{-200}`$ before the factor $`Y_a`$: tilt the integrand by $`\exp(\nu b/a-1000)`$, using $`e^t-1\le2t`$ for $`0\le t\le1`$, and the Fourier bound in §4. To normalize, use Appendix A and B on the unmarked unit $`d=u=1`$. First just $`b=1`$ gives $`M>.99Y`$; inclusion of all b gives $`M/Y`$ within $`10^{-80}+o_\eta(1)`$ of the sum of the two models in (3). Their difference tends to zero in the two limits up to the same fixed error, since $`\mathcal E F`$ tends to zero by Appendix A. This proves (2), including its uniformity for all x.

Here are three uniform rules that will be used. They are stated with room in the constants. Mark u as a squarefree product containing d and any additional indicated primes above $`N^y`$; every prime of u exceeds $`N^a`$ and $`a=y_d`$. Use $`x=x_d`$, and sum over any family of such u (possibly ordered, with bounded multiplicities at fixed $`\eta`$). Interpret the individual price as $`\mathcal E(F_d^\pm 1_{u\mid n})`$. A bound followed by $`o_\eta(1)`$ below is on the **summed** price, with the displayed main bounds summed over u.
   
* For $`\nu u\le .525`$, the portion in which the full small part $`b=\prod_{w<r\le N^a,r\mid n}r`$ exceeds $`N^{.001x}`$ costs $`\le10^{-100} M_x/u`$, plus $`o_\eta(1)`$. Indeed use Appendix B with the largest prime of $`n/u`$ in exponent $`(R/2,R]`$. Its remaining cofactor has exponent $`\ge.45-R`$ and its product through $`N^a`$ has exponent $`\ge999a`$. The tilted sum there is bounded by $`e^{22}(1+|t|)^2 a^{-1}\exp(-.45/R-999)`$; the $`1000/R^2`$ upper sieve and the sum $`\sum_{j\ge0}4^j e^{-.45\cdot2^j}<10`$ leave the stated error after inversion. Uniformity here uses $`Y_a\ll M_x`$.
* Whenever

~~~math
                    \nu u+.001x+4006a\le .5-c_\eta
                                                                        \tag{4}
~~~
  with some positive fixed $`c_\eta`$, the price is between $`.499 M_x/u`$ and $`.501M_x/u`$, plus $`o_\eta(1)`$. More precisely it differs from $`C_x^\pm/u`$ by at most $`10^{-80}M_x/u`$ plus the summed error. Write $`n=ubz`$, sieve z through $`N^a`$ in reflected prime progressions with the order $`2000+2i`$ brackets of Appendix A, and apply ordinary Bombieri–Vinogradov. The model is $`Y_a\mathfrak S(N)/\ell`$, with local rate $`1/r`$ at $`r\mid ub`$ and no loss for restoring large excluded primes of N. Even with variable a and arbitrary mark restrictions the discrepancy is uniform: each modulus has $`O_\eta(1)`$ assignments of the marked factors and b, since all exceed w, and the remaining sieve divisor is determined. The logarithmic band cost is harmless. Squares cost $`o_\eta(1)`$ after roughness. This proves the assertion using the preceding tail; for u=d the gap in (4) holds also at the moving endpoint $`x_d\ge\delta`$.
* Let $`\mathcal U\subseteq\mathcal Q`$ be disjoint from the prime factors of u, $`\omega=\sum_{q\in\mathcal U}1/q`$. For $`\nu u\le.525`$, whether or not (4) holds, the price with **no** factor in $`\mathcal U`$ is at most

~~~math
                      2.47\,M_x e^{-\omega}/u                        \tag{5}
~~~
  plus $`o_\eta(1)`$. This includes $`\mathcal U=\varnothing`$. We prove it next.

## 3. A two-condition Selberg upper bound

Fix u,b in the small range. Count $`n=ub z`$ with $`z\le N/(2ub)`$, $`m=N-ubz`$ prime. We assume $`(ub,N)=1`$ as forced by a hit. Use the Selberg upper square on this integer interval with divisor cutoff $`D_0=N^{.232}`$. For $`r\le D_0,\ r\nmid ub`$ always forbid the m root, and also the zero root for $`r\le N^a`$ or $`r\in\mathcal U`$. Omit all primes of ub in this upper bound. Thus one root is forbidden except on the set

~~~math
          \mathcal A=\{r\nmid Nub: r\le N^a\text{ or }r\in\mathcal U\}
~~~
of primes where two roots are forbidden. In particular $`2\notin\mathcal A`$. Write $`G_0`$ for the Selberg denominator. Its local weight is $`1/(r-1)`$ on single roots and

~~~math
             2/(r-2)=1/(r-1)+r/((r-1)(r-2))
~~~
on double roots. Expanding the latter extra part on d and using

~~~math
       \sum_{\substack{j\le t\\(j,l)=1}}\frac{\mu^2(j)}{\varphi(j)}
                          \ge \frac{\varphi(l)}l \log t
~~~
gives

~~~math
   G_0\ge\frac{\varphi(ub)}{ub}
      \prod_{r\in\mathcal A}\left(1+\frac1{r-2}\right)
          \left(\log D_0-\sum_{r\in\mathcal A}\frac{\log r}{r-1}\right).
~~~
The elementary inequality follows by summing $`1/k`$ for $`k\le t`$ classified by the radical of its part coprime to l; the inner variable j has $`l=ubd`$. Extending the outer d sum past $`D_0`$ only inserts nonpositive terms $`\log(D_0/d)`$. The product above is $`(1+o_\eta(1))\ell e^\omega/(\mathfrak S(N)Y_a)`$. This follows by Mertens including all small primes of N in the singular series, and the extra omissions from primes above w cost $`o_\eta(1)`$; on the disjoint $`\mathcal U`$ the logarithm of the product contribution is $`\omega+o_\eta(1)`$. The subtracted sum is at most $`(h+o_\eta(1))\ell`$.

The rounding error $`N^{.464+o(1)}`$ from the Selberg square is negligible compared with $`N/(ub\ell^2)`$, since $`\nu(ub)\le.52525`$. In normalized units this gives at most

~~~math
              \frac{(1+o_\eta(1))Y_a}{(.232-.025)ub}e^{-\omega}
~~~
before the sign weight of b. Using (2) and the tail in §2 proves (5), since $`.5005/.207<2.47`$, and $`\omega\le\log(10^5)+o(1)`$. No reflected prime theorem above the square root is required.

## 4. Isolating a real dominant label

For each $`p\in\mathcal P`$ write $`x=x_p,\ W_p=M_x/p`$. Let $`E_p`$ be the set of crossing rows on which p is the **largest** member of $`\mathcal P`$ dividing n. For every subset $`\mathcal V\subseteq\mathcal P`$, put $`W=\sum_{p\in\mathcal V}W_p`$. On either sign one has

~~~math
 \begin{split}
       \sum_{p\in\mathcal V}\mathcal E(G_\pm1_{E_p})
                                   &\ge .45 W-o_\eta(1),\\
       \sum_{p\in\mathcal V}\mathcal E(G_\pm1_{E_p}1_{s=0})
                                   &\le .05 W+o_\eta(1)
           \qquad(\omega\ge\tfrac12\log(10^5)+o(1)),                 \tag{6}
 \end{split}
~~~
where $`s=\#\{q\in\mathcal U:q\mid n\}`$ for the subset of §3. These are statements about genuine G, not $`F_p`$.

First compare against $`(-F_p)_\pm`$. With no gate its price lies between $`.499W_p`$ and $`.501W_p`$ after summation by (4); the cost with $`s=0`$ is at most $`2.47 e^{-\omega}W_p`$ by (5). The possible loss from quarter-rough rows is at most $`\mathcal E(|F|1_{p\mid n})`$, since all the small factors there equal 1. This is also an upper bound for the unit-component perturbation on $`E_p`$. Twice this cost is at most $`9.88 M/p`$ plus summed errors by (5) with d=1, negligible relative to $`W_p`$ with ratio at most $`39.52v`$.

For precision the two perturbations involving another large prime q have the following estimates. We use repeatedly the two-root count for fixed w-rough l, $`(l,N)=1`$,

~~~math
   \frac1H\#\{q>N^{1/4}: q\text{ prime},\
                      lq\in J_-,\ N-lq\text{ prime}\}\le 1000/l.      \tag{7}
~~~
Indeed use Appendix B with primes through $`N^{.0375}`$ and divisor length $`N^{.12}`$. The mean log divisor argument still gives survival of $`.375-o_\eta(1)`$ in the denominator, and the rounding $`N^{.24+o(1)}`$ is negligible against $`N/(l\ell^2)`$ when the count is nonempty. The resulting constant is less than 640. If $`(l,N)>1`$ there is no hit.

**Loss in $`F_p`$ from a larger $`q\in\mathcal P`$.** Write $`n=pqbt`$ with b the full small part through $`N^{y_p}`$. Thus $`P^-t>N^{y_p}`$. On fixing p,b, the possible values of $`\nu t`$ are in an interval of length at most $`x+8\log\ell/\ell`$, since $`0<x_q<x`$. Its squarefree rough harmonic sum is at most $`1+c+o_\eta(1)`$, including the unit, by the rough reciprocal bound in Appendix A (density at most $`1/y_p`$). This bound is uniform over the possible intervals and over $`y_p\ge\delta/c`$ at each fixed $`\eta`$, by the same finite convolution argument as (3). Free q using (7) with $`l=pbt`$, and sum b with $`|\Lambda_{y_p}(b)|`$, with **no** size restriction. By (3) this harmonic sum is at most $`2M/Y`$. The resulting upper bound $`2000(1+c)M/(pY)`$ is less than $`10^{-8}W_p`$.

**Other labels $`q<p,\ q\in\mathcal D,\ q>1`$.** Here the quantity to bound is $`\sum_{q<p}\mathcal E(|F_q|1_{p\mid n})`$, not a sum with the $`F_p`$ weight. Use dyads $`R\le x_q<2R,\ R=2^j x`$, up to $`x_q\le.25`$. Take $`a'=2R/c`$, and for each dyad now let b be the full small part through $`N^{a'}`$, so $`n=pqbt,\ P^-t>N^{a'}`$. All q in the dyad are majorized by

~~~math
    |\Lambda_{y_q}(b)|\le L_{a'}(b):=
        \frac1{2\pi}\int |\widehat\phi(\xi)|
                      \prod_{r\mid b}\min(2,2|\xi|\nu r/a')\,d\xi .
~~~
This uses $`y_q\ge a'/2`$, including the case where b has additional primes between $`N^{y_q}`$ and $`N^{a'}`$; Fourier inversion of the full divisor sum still gives the original weight. Uniformly over the indicated scales,

~~~math
          \sum_b L_{a'}(b)/b\le 5\cdot10^6.                          \tag{8}
~~~
Here b ranges over all squarefree products of the small primes above w. Indeed the integrand's reciprocal Euler product is at most $`(1+o_\eta(1)) e^2\max(1,|\xi|)^2`$: integrate $`\min(2,2|\xi|t)\,dt/t`$ on $`[0,1]`$, with the prime sum starting at $`\eta/a'`$. The bound is uniform also for $`|\xi|>a'/\eta`$, when every prime in range has weight 2. The explicit convolution gives

~~~math
        |\widehat\phi(\xi)|\le
          2\min(1,1/|\xi|)\min(1,(1000/|\xi|)^4).
~~~
The resulting integral divided by $`2\pi`$, including the factor $`e^2`$, is at most
$`2e^2(1+500000+500000)/\pi<4.71\cdot10^6`$, proving (8).

At fixed p,b the possible $`\nu t`$ now lie in an interval of length at most $`R+8\log\ell/\ell`$ since $`\nu q=.5-x_q`$. The harmonic price is at most $`1+c/2+o_\eta(1)`$ including the unit. With (7) and (8) the total on this dyad is at most $`2.51\cdot10^{15}/p`$. The ratio over **all** dyads to $`W_p`$ is bounded by

~~~math
    \frac{2.51\cdot10^{15}}{.25\cdot.99Y}\,
                  x(1+\log_2(.25/x))<.020 ,
~~~
using $`0<x\le10^{-13}`$. These errors are uniform for each fixed $`\eta`$; there are only finitely many dyads at that stage. Since positive and negative parts are 1-Lipschitz, the two estimates together with the unit perturbation and the preceding loss give (6). In particular no uniform prime lower count on a single p was invoked.

## 5. The direct Hall cuts

Consider an arbitrary subset of the entire label set, given by $`\mathcal T\subseteq\mathcal Q`$ and $`\mathcal V\subseteq\mathcal P`$. In this section $`\mathcal U=\mathcal Q\setminus\mathcal T,\ \lambda=\sum_{q\in\mathcal T}1/q,\ \omega=\sum_{q\in\mathcal U}1/q`$. Write $`r=|S(n)\cap\mathcal T|`$, $`s=|S(n)\cap\mathcal U|`$. First suppose $`\lambda\le(\lambda+\omega)/2`$, so

~~~math
                 \omega+\lambda=\log(10^5)+o(1),\qquad
                 \lambda\le5.757,\qquad
                 \omega\ge\tfrac12\log(10^5)+o(1).
~~~
There is no hypothesis on $`\mathcal V`$. Use the same W as in (6).

Let $`I_\pm`$ be the capacity of the indicated sign on vertices with nonempty labels **all** in $`\mathcal T\cup\mathcal V`$; let $`J_\pm`$ be that on vertices with **any** label in the set. All capacities are divided by H. Then

~~~math
                I_\pm\le .05 W+.00039 e^\lambda \min(\lambda,1) M
                                                                  +o_\eta(1). \tag{9}
~~~
In fact if the vertex has a near label, its largest such p must be in $`\mathcal V`$ and $`s=0`$, so (6) applies. If there is no near label, then $`r\ge1,\ s=0`$, and we use only

~~~math
          G_\pm\le F^\pm+\sum_{p\in\mathcal D,\ x_p>v,\ p>1} F_p^\mp
~~~
on these rows. In each term apply (5) with $`u=d`$ and also with $`u=dq,\ q\in\mathcal T`$ summed to include the multiplier r. Then use the smaller bound; both apply with $`\nu u\le.525`$. The total scale factor relative to M is at most

~~~math
     1+\sum_{p>1,\ p\in\mathcal D,\ x_p>v}\frac{.25}{p x_p}
             =1+\tfrac12\log((.5-v)/v)+o(1)<15.63 .
~~~
Since $`2.47\cdot15.63<39`$, this proves (9). The empty-label capacities satisfy the second bound in (1) by the same estimate without the mark r, with $`\omega=\log(10^5)+o(1)`$ and no near label.

For the opposite cut capacity count two **disjoint** contributions: all rows with largest near label in $`\mathcal V`$, and those with $`r>0`$ but **no** prime from $`\mathcal D\setminus\{1\}`$. The former have capacity at least $`.45W-o_\eta(1)`$ for either sign by (6). The latter all lie in C and have $`G=F`$. We show that each sign of the latter contribution is at least

~~~math
                        .00039 e^\lambda \min(\lambda,1) M-o_\eta(1). \tag{10}
~~~
Use $`E`$ for the event that some $`p>1`$ in $`\mathcal D`$ divides n. From (4) up to $`\nu p=.498`$, and (5) with no exclusions beyond,

~~~math
   \mathcal E(F^\pm 1_E)
       \le M\big(.501\log(.498/.25)+2.47\log(.5/.498)\big)+o_\eta(1)
       <.357 M+o_\eta(1).
~~~
Similarly with one mark $`q\in\mathcal T`$, ending the ordinary range at $`.473`$ to allow $`\nu q\le.025`$,

~~~math
 \mathcal E(F^\pm r 1_E)
       \le M\lambda\big(.501\log(.473/.25)+2.47\log(.5/.473)\big)
                               +o_\eta(1)
       \le .457 M\lambda+o_\eta(1). 
~~~
In both applications $`d=1,\ u=p`$ or $`pq`$; the common exponent in (4) is at most $`.498+.00025+4006y<.5`$. Using $`1_{r>0}\ge r-\binom r2`$, (4) for one or two low marks alone yields

~~~math
           \mathcal E(F^\pm 1_{r>0}1_{E^c})
                \ge (.042\lambda-.251\lambda^2)M-o_\eta(1).          \tag{11}
~~~
This gives (10) for $`0\le\lambda\le .08`$. For $`.08\le\lambda\le1.35`$, take a subset of harmonic mass $`.08+o(1)`$ (each inverse prime is $`o(1)`$); its capacity is at least $`.0017536M-o_\eta(1)`$, more than $`.00039e^{1.35}M-o_\eta(1)`$.

For $`1.35\le\lambda\le5.757`$, use (4) for marked products up to order 18 ($`18h=.45`$) in the lower Bonferroni estimate for $`1_{r>0}`$. Use the **same** $`C_{.25}^\pm`$ in every moment before estimating it by (2); their absolute errors sum to at most $`10^{-70}M+o_\eta(1)`$. By Taylor's remainder the resulting lower bound after removing E is

~~~math
     M\left[.499\left(1-e^{-\lambda}
                              -\frac{\lambda^{19}}{19!}\right)-.357\right]
                                      -o_\eta(1).                  \tag{12}
~~~
For a numerical check use the consecutive intervals $`[1.35,3.25],[3.25,4.5],[4.5,5.757]`$. Using the lower endpoint for $`1-e^{-\lambda}`$ and the upper endpoint for the remainder, the bracket is respectively greater than $`.012,.122,.135`$, whereas $`.00039e^\lambda`$ is less than $`.011,.036,.124`$. This proves (10).

It follows that $`I_+-J_-\le o_\eta(1)`$ and $`I_--J_+\le o_\eta(1)`$ for all such low-harmonic subsets (here subscripts on I and J denote signs). If $`\lambda>(\lambda+\omega)/2`$, apply these estimates on the complementary label set:

~~~math
               I_+-J_-=A_*-B_*+I_-^{\,c}-J_+^{\,c}.
~~~
For any family of positive vertices take the union of their labels. Its capacity is bounded by $`I_+`$ for this union, and its neighborhood has exactly capacity $`J_-`$ there. Thus the largest deficit is at most $`(A_*-B_*)_++o_\eta(1)`$. The finite capacitated bipartite cut theorem proves (1). In particular a vertex with several labels never receives several budgets. Every pair of actual matched reflected primes lies in the same class N modulo an actual common prime of its two crossing arguments.

## 6. Sign ledger: a distinction from net positivity

Let $`a,b`$ be the normalized residual debit and credit after this direct flow. If $`\Delta=\mathcal E(G1_C)`$, then

~~~math
 \begin{split}
     a&=\max(A_\varnothing,\Delta+B_\varnothing)+o_\eta(1),\\
     b&=\max(B_\varnothing,-\Delta+A_\varnothing)+o_\eta(1),\\
     a-b&=\Delta .
 \end{split}
~~~
Indeed subtract $`\Psi`$ exactly once on each side. Let $`T_i`$ for $`i=2,3`$ indicate products of i distinct primes above $`N^{1/4}`$, $`j(n)=\#\{p>1:p\in\mathcal D,\ p\mid n\}`$, $`L_2=T_2 1_{j=0}`$, $`L_3=T_3 1_{j=2}`$. On $`C^c`$ every smooth factor is 1, a semiprime has at most one eligible p and a triple at least two. Hence $`G1_{C^c}=P+L_2+L_3-2T_3`$. With $`g(N)`$ the full ordered prime count, omitting only the tiny endpoints and the midpoint gives

~~~math
       \frac{g(N)}{2H}
            =2\mathcal E T_3-\mathcal E(L_2+L_3)+b-a
                           +\mathcal E G+O(\ell^{-6}+1/H).
~~~
Here $`\mathcal E G`$ is bounded analytically by Appendix A, not used as measured data. In either $`L_2`$ or $`L_3`$ there is a prime factor r with $`D<r\le\sqrt N`$. With r fixed, apply the joint upper bound of §3 to $`n=rz`$, using $`a=.02`$ there and $`\mathcal U=\varnothing`$, since $`P^-z>N^{1/4}`$. Before the sign weight that argument gives $`O(1/r)`$, as $`\nu r\le.5`$. Summing gives $`\mathcal E(L_2+L_3)\ll\delta+o_\eta(1)`$. The quarter-rough terms $`T_3,L_2,L_3`$ are not used in this graph. The pair of statements $`\Delta+B_\varnothing\le A_\varnothing`$ and $`A_\varnothing<2\mathcal E T_3-c_0`$ for some fixed $`c_0>0`$ would suffice in the indicated two limits, but neither is a consequence of (1). In particular one cannot use (1) to assert $`a<2\mathcal E T_3`$ by silently assuming that the debit side is the smaller side. No previously routed amount is added; no additional distribution claim is made on a selected set of flow endpoints.

## Appendix A. Reflected prime counting and reciprocal measures

For squarefree w-rough $`l`$ with $`(l,N)=1`$, write $`n=l z`$ and sieve z to $`N^a`$ with $`a\ge\eta`$ at fixed $`\eta`$. On the model for the reflected prime $`N-lz`$, divisibility of z by r has rate $`1/r`$ at $`r\mid l`$, zero at $`r\mid N`$, and $`1/(r-1)`$ otherwise: the new modulus is **multiplied** by r. The survival product is $`(1+o_\eta(1))\mathfrak S(N)Y_a/\ell`$, uniformly by Mertens since the sum of reciprocals of the omitted large factors of N or l is $`o_\eta(1)`$. Before sieving the model prime count is $`(1+o(1))N/(2\ell\varphi(l))`$; thus the normalized survivor count is modeled by $`Y_a/l`$. Multipliers l not coprime to N give no physical hits; restoring their large factors in the reciprocal sums costs $`o_\eta(1)`$, by the same reciprocal estimate with the other rough factors summed by Euler products.

For explicit error control sieve the primes below a sufficiently large constant exactly. Above it split the exponents into $`(2^{-i-1}a,2^{-i}a]`$. The sum of the rates is $`\le1`$ in each band, and the model survival is $`\ge e^{-2}`$. Use even Bonferroni orders $`k+2i`$ and the next odd orders. Multiply the nonnegative uppers; for a lower bound subtract one upper-minus-lower difference at a time multiplied by the other uppers, a telescoping inequality valid rowwise. The total relative model error is at most

~~~math
       2e^{s_k}s_k,\qquad s_k=\sum_{i\ge0} e^2/(k+2i+1)!,
~~~
and the auxiliary divisor has exponent at most $`(2k+6)a+o(1)`$. For $`k=2000`$ the relative error is below $`10^{-1000}`$. Under (4) with $`l=ub`$, at both reflected endpoints ordinary Bombieri–Vinogradov bounds the summed absolute progression errors by $`O_{\eta,J}(N/\ell^J)`$ for every fixed J: all marked primes and b primes exceed w, so the possible assignments at a modulus are bounded at fixed $`\eta`$, the remaining auxiliary divisor is forced, and at most $`O(1+\log\ell)`$ band choices are charged. All weights are bounded at fixed $`\eta`$. After this sieve squares cost $`o_\eta(H)`$ even with all marked multiplicities, by summing $`N/r^2`$ for primes $`r>w`$. This proves the small-b estimates invoked in §2 without using (2) as an input.

For the signed normalization, expand the divisor e in $`F_d`$ first. Sieve to w with $`l=de`$ and $`k=2\lfloor\delta/(100\eta)\rfloor`$, separating positive and negative coefficients. The modulus exponent is at most

~~~math
       \nu d+y_d+.04\delta+6\eta+o(1)\le .5-\delta/2
~~~
for sufficiently small fixed $`\eta`$ and N large. If desired the e sum may first be restricted to squarefree e, since its weight is $`\mu(e)`$; $`(d,e)=1`$ automatically. The harmonic cost over d is bounded and over e is $`O(1/\eta)`$. The previous calculation therefore identifies the signed model for each d as

~~~math
      \frac{e^{-\gamma_E}}{d\eta}
                  \sum_{P^-e>w}\frac{\mu(e)}e\,\phi(\nu e/y_d)
~~~
with **summed absolute** errors $`O_\phi(\eta^{-2}s_k)+o_\eta(1)`$.

For completeness, the squarefree rough reciprocal measure on $`\nu e`$ above a cutoff exponent a has on compact intervals the limit

~~~math
        \sum_{j\ge0}\frac{(\pm1)^j}{j!}
                    (1_{t>a}\,dt/t)^{*j}.
~~~
This follows by prime reciprocals as for (3), with sign minus for Möbius and plus for positive squarefree weights; the zeroth term is a unit atom. Multiplication by t in the j-fold convolution singles out one prime coordinate. Thus if $`D_\pm(t)`$ denotes the density for $`t>a`$, then
$`tD_\pm(t)=\pm(1+\int_a^{t-a}D_\pm(s)\,ds)`$, with an empty integral taken as zero. Induction yields $`D_+(t)\le1/a`$; the negative-sign cumulative function is Dickman's $`\varrho(t/a)`$, equal to 1 through argument 1, then satisfying $`z\varrho'(z)=-\varrho(z-1)`$. Its average identity $`z\varrho(z)=\int_{z-1}^{z}\varrho(u)\,du`$ gives $`0\le\varrho(z)\le1/\lfloor z\rfloor!`$. By Stieltjes integration the signed inner sum above tends uniformly to
$`-\int_0^\infty\varrho(y_d t/\eta)\phi'(t)\,dt`$, including the atom. Since $`\phi'`$ on the positive axis is supported above .98, this gives

~~~math
  |\mathcal E F|+\sum_{p>1,\ p\in\mathcal D}|\mathcal E F_p|
         \ll_\phi \eta^{-2}s_k+
              \frac{\eta^{-1}}{\lfloor .98\delta/(c\eta)\rfloor!}
               +o_\eta(1).
~~~
This tends to zero faster than every fixed power of $`\eta`$ in the iterated limit. No zero error for fixed $`\eta`$ is required.

## Appendix B. Positive sieves and the overlarge small part

We use the usual Selberg upper square: for $`j_r<r`$ forbidden classes modulo each sieve prime, the upper main term is interval length divided by
$`\sum_{d\le D_0}\mu^2(d)\prod_{r\mid d}j_r/(r-j_r)`$ on supported divisors. For $`j_r\le2`$ the optimal unsquared coefficients are bounded by $`\prod_{r\le D_0}(1-j_r/r)^{-1}\ll\ell^{O(1)}`$ by inversion of the quadratic form. Hence CRT rounding, with $`2^{\omega([d,e])}`$ choices of roots at most, costs $`D_0^2N^{o(1)}`$.

To count simultaneous primes r and $`N-lr`$ with $`n=lr\in J_-`$, $`r>N^{R/2}`$, fix w-rough l coprime to N and use sieve primes through $`N^{R/24}`$ with divisor cutoff $`N^{R/6}`$. There is one forbidden root at primes dividing lN, two elsewhere. The unrestricted denominator product is
$`(1+o_\eta(1))(e^{\gamma_E} R\ell/24)^2/\mathfrak S(N)`$ by Mertens. Its mean log divisor after normalization is at most $`(2R/24+o_\eta(1))\ell`$; by Markov at least half the product, up to $`o_\eta(1)`$, remains. The rounding $`N^{R/3+o(1)}`$ is negligible against $`N/(l\ell^2)`$ for a nonempty range. This gives the upper bound $`1000/(R^2l)`$ normalized by H. In (7) the cutoff pair .0375 and .12 gives instead $`.375-o_\eta(1)`$ of its product and a reciprocal constant $`1/(.375(e^{\gamma_E}.0375)^2)<640`$.

To verify the tail in §2, put $`n=u d' r`$, r the largest prime of $`n/u`$, and $`R=2^{-j}`$ with $`R/2<\nu r\le R`$. Then $`R\ge\eta`$, $`\nu d'\ge.45-R`$, and if the full part through $`N^a`$ exceeds $`N^{1000a}`$, the corresponding part of $`d'`$ exceeds $`N^{999a}`$. Set $`g_t(p)=\min(2,|t|\nu p/a)`$ for $`p\le N^a`$, and 1 above. Removing r in the Fourier upper bound costs a factor at most 2. By the two constraints the reciprocal sum on the remaining $`d'`$ is bounded above by

~~~math
 e^{1-.45/R-999}\prod_{w<p\le N^R}
      \left(1+\frac{g_t(p)}p
               \exp\{\nu p/R+1_{p\le N^a}\nu p/a\}\right)
    \le \frac{e^{22}}a(1+|t|)^2\exp(-.45/R-999).
~~~
Indeed the untilted small-prime product is at most $`e^2(1+|t|)^2`$ eventually, by splitting at exponent $`a/(1+|t|)`$ and using log-weighted prime reciprocals below and ordinary prime reciprocals above. The remaining primes cost at most $`(1+o_\eta(1))/a`$. The exponential tilt increases the logarithm by at most $`16+o_\eta(1)`$, using $`e^s-1\le4s`$ for $`0\le s\le2`$. The displayed bound, the prime count for $`l=ud'`$, the convergence of $`\sum_R R^{-2}e^{-.45/R}<10`$ and $`\int|\widehat\phi(t)|(1+|t|)^2dt<10^{10}`$ by §4 give the error claimed in §2, using just $`M>.99Y`$ from the unit small-b estimate.

