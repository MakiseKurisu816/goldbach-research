# One primitive conductor band for both prime terms and the hard triples

The estimate here is unconditional, in the iterated limits of [SP (*The singly labelled strips against an actual prime and a bounded negative part*)](single-label-prime-reduction.md). It applies to the three genuine columns at once. The size of their surviving signed discrepancy is **not** bounded by a vanishing quantity here. A feature of the reduction is that no linear sieve weights, unobserved residual cofactor test, or choice of an auxiliary prime pool appears in the final kernel. The original squarefree rough indicator is retained in the measured data.

## 1. The common measurement

Let $`N`$ be even, $`L=\log N,\ \nu d=\log_N d,\ J=[N/L^8,N-N/L^8]`$ on integers and $`J_-,J_+`$ the strict halves at $`N/2`$. Write

~~~math
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
       \prod_{p\nmid N}(1-1/(p-1)^2),\qquad H=\mathfrak S(N)N/(2L^2),
 \quad B=\sqrt N/L^A,\quad A\ge10^6\ \text{fixed}.
~~~
Use sufficiently small fixed $`\eta>0`$, then $`N\to\infty`$, then $`\eta\downarrow0`$. As in SP, "rapid" for a normalized quantity means that its limsup in N at fixed $`\eta`$ is $`O_j(\eta^j)`$ for every fixed $`j>0`$. Put

~~~math
 \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad \rho=\eta^{.9988},
 \quad Y=N^\sigma,\quad Z=N^\rho,\quad D=B/N^\delta .
~~~
For $`n=N-r`$, $`R_Y(n)=\mu^2(n)1_{P^-n>Y}`$, let

~~~math
 s(n)=\prod_{p\mid n,\ p\le Z}p,\qquad
 W_s(n)=1_{s(n)=s} R_Y(n)\sum_{d\mid n,\ d\le D}\mu(d),
 \qquad C_s(G)=H^{-1}\sum_{r\in J}G(r)W_s(N-r).
~~~
Prime indices p are prime, $`P`$ denotes primality and empty products are 1. Our three columns are $`P1_{J_-},P1_{J_+},F_{\rm last}1_{J_-}`$. Here $`F_{\rm last}`$ from [HT (*Only a three-prime sector remains in the hard negative term*)](hard-triple-sector.md) indicates $`r=p_1p_2p_3`$, $`p_1<p_2<p_3`$ primes, with

~~~math
 \nu p_1>.012,\qquad \nu p_3<.5-100\tau_*,
 \qquad .5-\nu p_3+(49/32)\nu p_1>25/64-100\tau_*,
                  \qquad \tau_*=\eta^{.9986}.
~~~
Every prime factor of these hard columns exceeds $`N^{.19}`$ for sufficiently small $`\eta`$ and large N: with $`\gamma=.5-\nu p_3`$ we have $`2\gamma\le\nu p_1+8\log L/L`$, and $`(.5+49/32)\cdot.19<25/64`$. G may be any of the three or a bounded linear combination. The two relevant combinations are

~~~math
         G_+=-P1_{J_+},\qquad
         G_-=(2F_{\rm last}-P)1_{J_-},\qquad G_\Sigma=G_++G_- .
~~~

Take $`R=\log^2(1/\eta)`$, $`K=2\lceil R\rceil`$, $`\xi=(2K+4)\sigma=o(\delta)`$, $`F_0=N^{\rho R}`$. Form the following set of squarefree k coprime to N, with its **forced** factorization:

~~~math
 \mathcal K=\left\{ k=a b>B/N^\xi:\quad
    p\mid a\ \Longrightarrow\ Y<p\le Z,\quad
    a\le F_0,\quad P^-b>Z,\quad b\le D\right\}.                      \tag{1}
~~~
Thus $`a>N^{\delta-\xi}`$, $`B/N^\xi<k\le B N^{\rho R-\delta}`$, and $`0\le t_k=\log_Z(D/b)<R`$. For squarefree k prime to N define

~~~math
 \begin{split}
 \partial_k(r)&=\prod_{p\mid k}\left(1_{p\mid N-r}
                                     -\frac{1_{p\nmid r}}{p-1}\right)
   =\frac1{\varphi(k)}\sum_{\chi\bmod k}^{*}\overline{\chi(N)}\chi(r),\\
 \Theta_G(k)&=H^{-1}\sum_{r\in J}G(r)R_Y(N-r)\,\partial_k(r).
 \end{split}                                                         \tag{2}
~~~
The star means primitive characters: at each prime of k we have removed precisely the principal character, without presuming r to be a unit. Use $`\partial_1=1`$. In particular this is a statistic of the same integer line, not a mean over choices of N.

Let $`\varrho`$ be Dickman's function including value 1 on $`[0,1]`$, extended by 0 on negative arguments. For squarefree $`s\le N`$ coprime to N with prime factors in $`(Y,Z]`$ put

~~~math
       A_s(t)=\sum_{x\mid s}\mu(x)\varrho(t-\log_Z x),\qquad
       \mathcal T_s(G)=\frac{\sigma}{\rho}
           \sum_{k\in\mathcal K}\mu(k)
            \frac{\mu((s,a))}{s/(s,a)} A_s(t_k)\Theta_G(k).           \tag{3}
~~~
Use zero on the other labels. We prove

~~~math
 \boxed{\displaystyle
       \sum_{s>1}|C_s(G)-\mathcal T_s(G)|\quad\text{is rapid}.}      \tag{4}
~~~
No phase restricted to a product over primes is required. A second, simpler formula is

~~~math
 \boxed{\displaystyle
        \sum_{s>1} C_s(G)
          =-\frac{\sigma}{\rho}\sum_{k\in\mathcal K}
                 \mu(k)\varrho(t_k)\Theta_G(k)
                              +\text{rapid error}.}                 \tag{5}
~~~
In contrast, for each $`1<w\le N^{\delta-\xi}`$, the sum over $`s>1,\ w\mid s`$ is rapid, uniformly in w. In this last statement w is an integer divisor, not an interval cutoff. No bound for the sum over *all* w of these errors is intended.

To see the link to the original unsimplified terms, SP and HT imply

~~~math
 H^{-1}\sum_{s>1}\left(\left|L_s-H\mathcal T_s(G_+)\right|
           +\left|R_s-H\mathcal T_s(G_-)\right|\right)
                \ll_{\rm ls}\eta^{.0414141481\ldots}.                \tag{6}
~~~
Here the exponent is the original SB exponent as in SP, not its stronger intermediate .199. Thus (5) applied **once** to $`G_\Sigma`$ gives the full signed sum of these singly nonempty terms to that accuracy. It does not add a gain from the same prime terms a second time; in particular the triple weight has sign $`+2`$ before the common minus sign of (5). Other pieces of the Goldbach comparison are not evaluated by this calculation.

## 2. Two uniform bounds for the exact measurements

We record two estimates. All k in them are squarefree, $`(k,N)=1,\ P^-k>Y`$. They are

~~~math
 \begin{split}
    |\Theta_G(k)|&\ll \frac{\tau(k)}{\sigma k}
                  &&(k\le N^{.51}),                                  \tag{7}\\
    \sum_{1<k\le B/N^\xi}|\Theta_G(k)|&\ \text{is rapid}.              \tag{8}
 \end{split}
~~~
Here and below $`\tau(k)`$ is the divisor count. Primes of N common to the actual endpoints cost only $`O(N^{.81}L)`$ integers on the hard supports. On either endpoint square repetitions above Y cost $`O(N/Y)`$ integers. These exceptions may be discarded or restored against any fixed divisor powers since the limits are iterated.

For (7), expand

~~~math
        |\partial_k(r)|\le\sum_{v\mid k,\ v\mid N-r}\frac1{\varphi(k/v)} .
~~~
For each v count $`N-r=v u`$ with $`r`$ rough through $`N^{.001}`$ and $`N-r`$ rough through Y. As $`v\le N^{.51}`$, the ordinary upper sieve gives $`\ll H/(\sigma v)`$, including $`v=1`$. In detail there are two forbidden roots at $`p\le Y,\ p\nmid N`$, one at $`p\le Y,\ p\mid N`$ and one thereafter through $`N^{.001}`$ except possibly at primes of v. These omitted primes above Y cost $`1+o_\eta(1)`$ when necessary; an impossible congruence only helps. The product of survival rates is $`\ll\mathfrak S(N)/(\sigma L^2)`$. One may use even Bonferroni orders $`8+2j`$ on successive log-halved bands through $`N^{.001}`$: full band rates have bounded sums and survival bounded below, since $`2\mid N`$; the relative errors have summable factorial upper bounds. The sieve products have exponent at most .022 and the number of residues per product is $`N^{o(1)}`$, so rounding is harmless. Since $`k/\varphi(k)=1+o_\eta(1)`$, this proves (7).

For (8), temporarily replace $`R_Y(N-r)`$ by

~~~math
                 \sum_{e\mid N-r,\ e\in\mathcal B}\mu(e),           \tag{9}
~~~
where e is squarefree, prime to N, supported through Y and uses at most $`K+2j`$ primes in $`(Y^{2^{-j-1}},Y^{2^{-j}}]`$ for each $`j\ge0`$. Then $`e\le N^\xi`$. At primes through Y dividing N, $`p\nmid r`$ holds on the hard support; no extra root is missing. For square repetitions the summed absolute price is negligible, since

~~~math
       \sum_{k\le N^{.51}}|\partial_k(r)|
                \ll L\,\tau(N-r)                                    \tag{10}
~~~
over the indicated k, by the divisor bound just used and $`\sum_{u\le N}1/\varphi(u)\ll L`$. Here r is in J so $`N-r\ne0`$.

For clarity about the absolute truncation error in (9), in band j with $`t_j`$ prime hits its even upper differs from the true zero-hit indicator by at most $`\binom{t_j}{K+2j+1}`$, and is nonnegative. Expand the difference of the products using nonempty subsets $`\mathcal J`$ of marked bands. For each marked band take this binomial, retaining the **true zero-hit condition** at every other band. In the count for (7) at fixed v this imposes a divisor $`c\mid N-r`$ with exactly $`K+2j+1`$ primes in each marked band, $`\nu c\le(2K+6)\sigma`$, in addition to $`v\mid N-r`$. Work on $`N-r=vc u`$, with $`c`$ prime to vN. The same two-root upper sieve now costs

~~~math
                      \ll \frac{H C^{|\mathcal J|}}{\sigma v c}.
~~~
Omitting the small roots on marked bands, including roots lost at primes of c, changes the full survival by at most an absolute factor per marked band; the other bands have their true roughness condition. Total exponents still leave ample rounding room. The reciprocal c-sum on each marked band is at most $`C_0^{K+2j+1}/(K+2j+1)!`$. Summing over nonempty subsets therefore gives $`O(\exp(-K\log K/2))`$ relatively. Summing the bound (7) costs at most $`O(\sigma^{-3})`$, by the Euler product over $`Y<p\le N`$. This proves a rapid total error for this substitution, not just a separate estimate per conductor.

On (9), at $`k>1`$ use the identity

~~~math
      \partial_k(r)\,1_{e\mid N-r}
        =\frac1{\varphi(ke)}
           \sum_{\substack{\chi\bmod ke\\\operatorname{cond}(\chi)
                                  \text{ has part above Y equal to }k}}
                           \overline{\chi(N)}\chi(r).
~~~
Each $`q=ke\le B`$ has a unique split, and the characters are nonprincipal. Section 3 proves that the entire contribution here, even with the absolute value for each k, is $`o_\eta(1)`$ after normalization. This gives (8).

## 3. Below the cutoff: actual prime and actual restricted triples

Here are details with explicit logarithmic room for the fixed exponent A in B. For primes the sum

~~~math
     \sum_{q\le B}\frac1{\varphi(q)}
        \sum_{\chi\bmod q,\ \chi\ne\chi_0}
           \left|\sum_{r} P(r)1_{J_\pm}(r)\chi(r)\right|            \tag{11}
~~~
is $`\ll N L^{-10}`$. Write $`q=d j`$ with d the primitive conductor. On a prime slot any extra exclusions at j lose $`O(\omega(j))`$ terms per character, harmless even after summing q. Conductors $`d\le L^{1000}`$ use prime Siegel–Walfisz with saving $`L^{-3000}`$. On $`d\asymp T>L^{1000}/2`$ use the classical Vaughan inequality, for example [Sedunova, Proposition 1](https://arxiv.org/pdf/1610.05344#page=3), followed by partial summation and removal of higher powers. For the von Mangoldt sum the cost for fixed j,T is

~~~math
 \ll \frac{ L^5}{\varphi(j)}
        (N/T+T\sqrt N+\sqrt T\,N^{2/3}+N^{5/6}).
~~~
Here $`1/\varphi(d)\ll(d/\varphi(d))/T`$. Higher powers cost at most $`O(B\sqrt N L^2)`$ in all. Summing dyads and $`\sum_j1/\varphi(j)\ll L`$ suffices. This is an ordinary low-conductor estimate; no progression bound above B for primes is invoked.

For the triple column first freeze the prime intervals, sorting, product bounds and both comparisons defining $`F_{\rm last}`$ on multiplicative prime boxes of mesh $`1+L^{-100}`$. There are $`O(L^{303})`$ boxes. Omit boundary tuples **before** the character estimate. A changing comparison confines one prime to a relative band $`O(L^{-100})`$ at fixed others, so the total number is $`O(N L^{-98})`$ even by the integer harmonic estimate, all involved primes being above $`N^{.19}`$. The rows in (9) on this boundary cost $`o(H)`$ by (10), $`\sum_{e\mid N-r}1\le\tau(N-r)`$, Cauchy and the fourth divisor moment $`O(N L^{15})`$. Thus a bound by individual absolute character sums is not required for an arbitrary chopped boundary.

For each other box, split off one prime of scale U and take the other two together at scale V, with $`UV\ll N,\ U,V\ll N^{.82}`$. The coefficients are bounded by 2. For small conductors as above, prime Siegel–Walfisz on the first variable applies after deleting at most $`\omega(j)`$ primes; the unit test at j is retained on both variables. For $`d\asymp T>L^{1000}/2`$, Cauchy and the multiplicative large sieve give a bound per j,T for (11) with this box substituted of

~~~math
 \ll \frac{\sqrt{UV(U+T^2)(V+T^2)}}{T\varphi(j)}
       \ll \frac{N/T+\sqrt{NU}+\sqrt{NV}+T\sqrt N}{\varphi(j)} .
~~~
The range $`T\le B`$ leaves ample room for the box count and all the preceding logarithmic costs. This proves the assertion at the end of §2 for both orientations, including independent outer phases on k.

## 4. Exact subset inversion before taking the primitive part

Discard common prime exceptions as in §2. All labels may now be taken coprime to N. For each retained s and each squarefree Y-rough n, inclusion-exclusion on the **whole** part of n through Z gives

~~~math
 W_s(n)=R_Y(n)\!
     \sum_{\substack{fd\mid n,\ s\mid f\\p\mid f\Rightarrow Y<p\le Z\\
                              P^-d>Z,\ d\le D}}
        \mu(fd)\mu(s)
                   \sum_{\substack{x\mid s\\ dx\le D}}\mu(x).        \tag{12}
~~~
Indeed the sum over $`s\mid f\mid s(n)`$ of $`\mu(f)\mu(s)`$ is exactly $`1_{s=s(n)}`$; the true prefix then tests the selected divisor $`xd`$. Require fd squarefree and coprime to N throughout. Unlike a one-sided marker test this is still exact when many additional primes of n lie between Y and Z.

Restrict $`f\le F_0`$ at rapid summed cost. A true affected n has a first-crossing divisor $`f_0`$ with primes in $`(Y,Z]`$ and $`\rho R<\nu f_0\le\rho(R+1)`$. The absolute multiplicity over $`f,d,s,x`$ is at most $`\tau(n)^4`$. For squarefree n use

~~~math
 \tau(n)^4\le 2^{40}\sum_{u\mid n,\ u\le N^{.1}}2^{40\omega(u)}
~~~
by taking the least $`\lfloor\omega(n)/10\rfloor`$ primes. The true count at $`[u,f_0]`$ is bounded as in (7) by $`\ll H/(\sigma[u,f_0])`$, since this modulus is Y-rough and below $`N^{.11}`$. Use
$`1\le e^{-R}\exp(\nu f_0/\rho)`$, costing at most a factor e per prime of $`f_0`$. The resulting reciprocal product has factors $`1+O(1/p)`$ at $`Y<p\le N`$, including shared primes of $`u,f_0`$; hence the tail is $`e^{-R}\sigma^{-O(1)}`$.

For each $`fd`$ we now use the exact identity

~~~math
          1_{fd\mid N-r}
          =\sum_{k\mid fd}
              \partial_k(r)\frac{1_{(r,fd/k)=1}}{\varphi(fd/k)}.     \tag{13}
~~~
In its contribution we may remove **only** the last unit test at negligible total cost. To check this, at fixed r a lost unit requires some $`p\mid r,\ p\mid fd/k,\ p>N^{.19}`$. Summing the reciprocal totients of the possible $`fd/k`$ costs $`O(L\sum_{p\mid r}1/(p-1))=O(N^{-.19}L^2)`$. The split at Z is unique, and all label multiplicities at fixed fd cost $`N^{o(1)}`$. Equation (10) pays the sum over k. This proves the assertion after summing r. The factor $`1_{p\nmid r}`$ **within** $`\partial_k`$ has not been removed.

Write $`k=ab`$ split at Z, $`f=au,\ d=bv`$. Thus $`p\mid a u\Rightarrow Y<p\le Z,\ P^-(bv)>Z`$. Up to rapid errors, $`C_s(G)`$ is a sum of $`\Theta_G(k)`$ times

~~~math
 \mu(k)\mu(s)
 \sum_{\substack{u\le F_0/a\\s\mid au\\(u,aN)=1\\p\mid u\Rightarrow Y<p\le Z}}
       \frac{\mu(u)}{\varphi(u)}
 \sum_{x\mid s}\mu(x)
 \sum_{\substack{v\le D/(bx),\ P^-v>Z\\(v,bN)=1}}
       \frac{\mu(v)}{\varphi(v)} .                                  \tag{14}
~~~
Initially $`a\le F_0,\ b\le D`$ without the lower cutoff on k. Every such k is at most $`N^{.51}`$. At $`k=1`$ the inner sum tends to $`\varrho(\log_Z(D/x))`$ up to $`o_\eta(1)`$, uniformly for $`x\le F_0`$; see §5. This is rapid since $`\nu(D/x)>.48`$. The total absolute u and label weights are bounded by $`\prod_{Y<p\le Z}(1+3/(p-1))\ll(\rho/\sigma)^3`$, and (7) pays $`\Theta_G(1)`$.

In applying (8) to (14), the crude label sum may contain the factor $`3^{\omega(a)}`$. It is not legitimate to bound this pointwise by a fixed power of $`1/\eta`$. Instead (7) gives, for every fixed $`C\ge1`$,

~~~math
       \sum_{k\le N^{.51}} C^{\omega(k)}
                    |\Theta_G(k)|\ll_C \sigma^{-1-2C}               \tag{15}
~~~
on the same squarefree Y-rough k, by the Euler product. Cauchy with (8) and (15) therefore gives a rapid bound for the sum in (8) also with $`3^{\omega(a)}`$ inserted. The remaining absolute sums on u and v are only polynomial in $`1/\sigma`$ by the same Euler products. This leaves exactly (1).

## 5. Removing the auxiliary variables and the two exact cancellations

For $`P^-v>Z`$ in (14), replacing $`1/\varphi(v)`$ by $`1/v`$ and dropping the coprimality with bN costs $`o_\eta(1)`$ uniformly: all primes are above Z, the excluded reciprocals sum to $`O(L/Z)`$, and the total reciprocal product through N is $`O(1/\rho)`$. By the prime reciprocal theorem the resulting signed sum through $`N^t`$, $`0\le t\le1`$, is

~~~math
            \varrho(t/\rho)+o_\eta(1).
~~~
Indeed in log coordinates to base Z it converges to the cumulative of
$`\exp_*(-1_{y\ge1}dy/y)`$ with convolution exponential including the unit atom. The finite-interval expansion has bounded rank at fixed $`\eta`$, repeated primes cost $`o_\eta(1)`$, and the nonempty terms have continuous cumulative limits, giving uniformity. Marking one coordinate gives the recursion $`y\varrho'(y)=-\varrho(y-1)`$, with value 1 through 1. The averaging identity gives $`\varrho(y)\le1/\lfloor y\rfloor!`$. For $`t<0`$ the sum and the extended function are both zero. This proves the claimed v evaluation also at a moving ceiling equal to 1. The $`o_\eta(1)`$ terms are harmless by (15) and the absolute Euler products.

In (14) extend u to all admissible squarefree products without the bound $`au\le F_0`$. This step has rapid total cost in the **measured** sum by (7): on $`au>F_0`$ take $`e^{-R}\exp(\nu(au)/\rho)`$, costing at most e per prime of a or u. The label multiplicity is at most $`3^{\omega(au)}`$ after summing x; (15) and the u,v products with these fixed exponential weights still cost only a fixed power of $`1/\sigma`$. Now put $`s_1=(s,a),\ s_2=s/s_1`$. Since $`s\mid au`$ means $`s_2\mid u`$, the u sum is exactly

~~~math
      \frac{\mu(s_2)}{\varphi(s_2)}
           \prod_{\substack{Y<p\le Z\\p\nmid aNs_2}}
                              \left(1-\frac1{p-1}\right)
       =(1+o_\eta(1))\frac{\mu(s_2)}{s_2}\frac{\sigma}{\rho}.
~~~
Uniformity uses $`s\le N,\ a\le F_0`$, Mertens and the lower bound Y on omitted primes. The sum of $`\tau(s)/s_2`$ over the admissible s is at most
$`3^{\omega(a)}\prod_{Y<p\le Z}(1+2/p)`$, so this replacement is valid in the full label norm. Since $`\mu(s)\mu(s_2)=\mu(s_1)`$, we obtain (3)–(4).

The cancellations follow most directly **before** the extension, in (14). At a fixed k of (1) and fixed $`u,v`$ with $`au\le F_0,\ bv\le D`$, set $`f=au,\ T=D/(bv)`$. Then

~~~math
       T\ge1,\qquad f/T=k u v/D>N^{\delta-\xi}.
~~~
Consequently

~~~math
 \sum_{\substack{s\mid f\\s>1}}\mu(s)
                     \sum_{\substack{x\mid s\\x\le T}}\mu(x)
             =1_{f\le T}-1=-1.                                      \tag{16}
~~~
The u product with no s constraint is $`\sigma/\rho+o_\eta(1)`$ after the same tail removal, and the v sum gives $`\varrho(t_k)+o_\eta(1)`$. This is (5). For $`w>1,\ w\mid f`$, the version of the left side restricted by $`w\mid s`$ is

~~~math
                \mu(w)\sum_{x\mid w}\mu(x)1_{x f/w\le T}.          \tag{17}
~~~
To verify it write $`s=w y`$ and split the tested divisor into its w-part and y-part; summing y forces that latter part to equal $`f/w`$. If $`w\nmid f`$ the restricted sum is empty. Hence every $`1<w\le N^{\delta-\xi}`$ gives zero on the entire high band before any estimates, proving the stated rapid bound. This is a limitation on small-divisor probes, not a sign estimate for (5) or a vanishing result for the $`\ell^1`$ norm in (4).
