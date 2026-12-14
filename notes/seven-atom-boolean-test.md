# A Boolean seven-atom stress test for direct transport

The [direct-transport theorem](direct-crossing-transport.md) (DG) uses real factorizations on the left and certain distribution and upper-sieve estimates for the reflected prime on the right. Here a **different**, Boolean right column passes those estimates and the transport test, has positive quarter-rough triple mass, and still has no prime pairs. The replacement depends on N; its support need not consist of primes. This is a test of a stated set of inputs, **not** a counterexample about true primes.

## 1. Scope and statement

Keep even N, $`\ell=\log N,\ \nu=\log_N,\ J_-=[N/\ell^8,N/2),\ H=\mathfrak S(N)N/(2\ell^2)`$, and all the factorizations, cutoffs, weights and labels on actual n from DG. Write $`P(n)`$ for the genuine prime indicator. We construct one set of bits $`\Pi_N(m)\in\{0,1\}`$ on $`m=N-n,\ n\in J_-`$, and use

~~~math
       \mathcal E_*U=\frac1H\sum_{n\in J_-}\Pi_N(N-n)U(n).
~~~
This one set can be used for every sufficiently small fixed $`\eta`$, with N large after $`\eta`$ is fixed. It has the following properties.

1. $`\Pi_N(m)=0`$ if $`(m,N)>1`$, and the actual **reflected** progression discrepancy satisfies, for every fixed A,

~~~math
 \sum_{d\le N^{.51}}\max_{I\subseteq J_-}
 \left|\sum_{\substack{n\in I\\d\mid n}}\Pi_N(N-n)
     -\frac{1_{(d,N)=1}}{\varphi(d)}\int_I\frac{dt}{\log(N-t)}\right|
                                           \ll_A N/\ell^A .          \tag{1}
~~~
Here I is an interval. This includes the modulus range, arbitrary label subfamilies and absolute discrepancy budget actually used in DG. It is not a claim about every residue at this enlarged level.
2. The numerical joint upper sieve of DG §3, the two free-prime bounds of DG §4 and Appendix B, and the narrow-band upper estimate of DG §6 remain valid. For the bits we prove these **bounds** separately: their proof cannot simply treat $`\Pi_N`$ as a prime indicator.
3. In contrast,

~~~math
 \mathcal E_*P=0,\qquad
 \lim_{N\to\infty}\mathcal E_* T_3
   =c_*=\frac{9251}{7563150000}>1.22\cdot10^{-6},                    \tag{2}
~~~
where $`T_3`$ indicates a product of three distinct primes above $`N^{1/4}`$. Consequently the signed crossing imbalance and the actual leftover amounts a (debit), b (credit) of the DG direct graph satisfy

~~~math
       a-b=\mathcal E_*(G1_C)=2c_*+O(\delta)+o_\eta(1),
          \qquad \delta=\eta^{.999},\quad C=\{P^-n\le N^{1/4}\}.     \tag{3}
~~~
Every direct match spends an equal amount once on either side. The small tagged side can still be saturated up to $`o_\eta(1)`$, and the unlabelled prices are at most $`.00039\,\mathcal E_*|F|+o_\eta(1)`$ apiece. Thus the remaining sign issue persists even with nonempty triple supply, not just in a model where all odd ranks disappear.

## 2. Seven atoms, first as a finite matrix

Use block sizes $`s=1,\ldots,5`$, and types $`\pi`$ that are partitions of 7. Their nonzero signed coefficients are

~~~math
 \begin{array}{c|rrrrrrrr}
 \pi&511&43&4111&322&3211&2221&22111&1111111\\\hline
 w_\pi&312&-160&-230&220&-60&-210&125&3 .
 \end{array}
~~~
Here, for instance, 322 is a list of three blocks of sizes 3,2,2. Let $`m_s(\pi)`$ be the number of blocks of size s. For a list of b marked blocks, using $`b_s`$ to denote their multiplicities, put

~~~math
             I_b(\pi)=\prod_s\binom{m_s(\pi)}{b_s}.
~~~
For every list of total size $`\sum_s s b_s\le3`$,

~~~math
                        \sum_\pi w_\pi I_b(\pi)=0.                  \tag{4}
~~~
For verification the rows of the weighted matrix, in the column order above, are

~~~math
\begin{array}{c|rrrrrrrr}
\emptyset&312&-160&-230&220&-60&-210&125&3\\
1&624&0&-690&0&-120&-210&375&21\\
2&0&0&0&440&-60&-630&250&0\\
11&312&0&-690&0&-60&0&375&63\\
3&0&-160&0&220&-60&0&0&0\\
21&0&0&0&0&-120&-630&750&0\\
111&0&0&-230&0&0&0&125&105
\end{array}
~~~
These are all the rows; every row sums to zero. All negative coefficients occur on even numbers of blocks.

## 3. Positive profiles and the actual integer perturbation

Take $`f=1_{[9/70,11/70]}`$ and $`f_s=f^{*s}`$ by real additive convolution. The supports

~~~math
                  I_s=[9s/70,11s/70]\qquad (1\le s\le5)
~~~
are disjoint. Weight a prime p of size s, meaning $`\nu p\in I_s`$, by
$`a_s(p)=\nu p\, f_s(\nu p)`$.
These weights have bounded variation on the exponent axis. The total sizes of any selected blocks have the following sharp separation:

~~~math
 \sum s b_s\le3\ \Longrightarrow\ \sum\nu p\le33/70<.5,\qquad
 \sum s b_s\ge4\ \Longrightarrow\ \sum\nu p\ge36/70>.51.             \tag{5}
~~~
There is no hidden region of observables at the square-root boundary.

Define $`W(n)`$ to be zero unless n is squarefree and its full prime factorization has a displayed type. For that unique type set

~~~math
 W(n)=20w_\pi \prod_s m_s(\pi)!\prod_{p\mid n}a_{s(p)}(p),
 \qquad B(n)=1+\lambda(n)+W(n),\qquad
 \lambda(n)=(-1)^{\Omega(n)}.
~~~
The same formula on abstract lists of coordinates gives a nonnegative continuous-measure model (with piecewise continuous densities), before any transfer to primes. Indeed

~~~math
       0\le a_s(p)\le(11s/70)\,35^{1-s}.
~~~
For each type the corresponding upper bound on $`|W|/20`$ is respectively less than

~~~math
    .000009,\ .000001,\ .000079,\ .000014,\ .000011,\
                     .000144,\ .000470,\ .0358 .
~~~
The first six decimal places are immaterial. On even ranks the initial value is 2, all subtractions there have magnitude below .003, and on odd ranks the initial value is zero with no subtraction. In particular

~~~math
                         0\le B(n)\le2,\qquad B(p)=0
                                  \quad (p\text{ prime}).          \tag{6}
~~~
The functions and bounds on actual n are not an assumption of independent random prime factors.

The reason for the logarithmic prime weights is exact. On replacing a free prime p by its prime-integral density $`dp/\log p`$, its weighted density in $`t=\nu p`$ becomes $`N^t f_s(t)\,dt`$. Consequently, after prescribing the factors of a squarefree d of marked type b, every remaining convolution has density

~~~math
                f_{7-\sum s b_s}(\nu n-\nu d)\,\frac{dn}{\ell d}.
~~~
The passage here is from the sum of the free exponent coordinates to the variable n; the fixed prime factors still carry their own $`a_s`$. Dividing by the factorials of the remaining unordered slots leaves the multiplier

~~~math
   20w_\pi\prod_s\frac{m_s(\pi)!}{(m_s(\pi)-b_s)!}
          =20w_\pi I_b(\pi)\prod_s b_s! .                            \tag{7}
~~~
Since the other factors are common to all completions, (4) cancels this density identically at **every** value of n. No match of just finitely many integrated moments is being substituted for equality of densities. The use of actual primes and the error in this replacement are proved in §5.

## 4. The unspecialized parity part and reflected progressions

Put

~~~math
    z=\exp(\sqrt\ell),\qquad V=\prod_{p\le z}(1-1/p),\qquad
    \pi_*(m)=\frac{1_{(m,N)=1}1_{P^-m>z}}{V\log m}\ B(N-m),
                 \quad N-m\in J_- .
~~~
By (6) and Mertens, $`0\le\pi_*(m)\ll\ell^{-1/2}<1`$. We first prove (1) with these probabilities. When $`(d,N)>1`$ the left count is zero; otherwise write $`n=dk,\ X=N/d\ge N^{.49}`$. Requiring no common prime of m and N above z can initially be dropped at cost $`O(X\ell/z)`$ before normalization, since such a prime must divide k.

Take $`b_0=2\lceil(\log\ell)^2\rceil`$ and $`Z=z^{b_0+1}=N^{o(1)}`$. In sums with uniformly bounded coefficients the roughness condition on m may be replaced by

~~~math
        \sum_{\substack{c\mid m,\ P^+c\le z\\\omega(c)\le b_0}}\mu(c)
~~~
at cost $`O_A(X/\ell^A)`$ for every A. Indeed the Bonferroni error is bounded by the next elementary count, of total size at most
$`X(\sum_{p\le z}1/p)^{b_0+1}/(b_0+1)!+O(Z)`$.
Only $`(c,d)=1`$ is possible. On the constant 1 part of B, counting k produces density

~~~math
       \frac1d\prod_{p\le z,\,p\nmid d}(1-1/p)
          =\frac{V}{\varphi(d)}(1+O(\ell/z)),
~~~
with the same negligible truncation and rounding. This gives precisely the main term of (1) by partial summation. Factors $`1/V`$ and losses of any fixed powers of $`\ell`$ can be absorbed by starting with a larger A.

For the term $`\lambda(n)=\lambda(d)\lambda(k)`$ we use the standard bound, for $`T\ge N^{.48}`$,

~~~math
 \sum_{r\le Z}\max_{(a,r)=1}
       \left|\sum_{\substack{j\in I\\j\equiv a\bmod r}}\lambda(j)\right|
                  \ll_A T/\ell^A,\qquad I\subseteq[1,T].             \tag{8}
~~~
The interval is common across r; uniformity suffices. For clarity, this follows from [Granville–Shao, Theorem 1.1(b)](https://doi.org/10.1017/fms.2018.14). The completely multiplicative $`\lambda`$ and its Dirichlet inverse belong to their class, $`\lambda`$ on primes is minus the prime indicator, and the Siegel–Walfisz criterion follows from the classical [Davenport bound](https://doi.org/10.1093/qmath/os-8.1.313) for Möbius exponential sums: use $`\lambda(j)=\sum_{h^2\mid j}\mu(j/h^2)`$, splitting h at a large power of $`\log T`$, and finite Fourier expansion of one residue class. For the principal restricted sums use
$`\sum_{(j,r)=1,j\le t}\lambda(j)=\sum_{h\mid r}\mu(h)\lambda(h)\sum_{k\le t/h}\lambda(k)`$.
Since $`r\le Z`$, their contribution after division by $`\varphi(r)`$ and summation over r loses only fixed log powers for $`t\ge\sqrt T`$. Smaller endpoints are trivial. This gives (8) without a zero-location assumption.

Write the squarefree c above as $`c=c_0c_1,\ c_0=(c,N)`$. Then $`k=c_0 j`$ and
$`j\equiv N\overline{dc_0}\pmod{c_1}`$, a unit class. At each $`c_0\le Z`$, apply (8) at $`T=X/c_0`$ to the signed $`c_1`$ sum, even bounding the progression errors absolutely. Summing $`1/c_0`$ costs at most $`1+\log Z`$. The Liouville term therefore contributes $`O_A(X/\ell^A)`$ uniformly for d and the interval, including the smooth denominator by partial summation.

## 5. Transfer of the seven-atom cancellation and the surviving triple

Use the same truncated sieve. For an n contributing to W all factors exceed z, so $`c\mid m`$ also requires $`(c,N)=1`$. If W can contribute at $`d\mid n,\ d\le N^{.51}`$, d is squarefree with a uniquely determined marked type b of total size at most 3 by (5). Fix d. There is at least one unmarked prime slot. For each completing type use ordered unmarked slots first. With $`(c,dN)=1`$, counting $`n\equiv N\bmod c`$ now has, up to a discrepancy of total $`O_A(X/\ell^A)`$ over all $`c\le Z`$, the product prime-integral main term divided by $`\varphi(c)`$.

Here are details justifying the last assertion.
* Repeated prime coordinates or a free prime coinciding with a prescribed prime may be dropped or restored at total cost $`O(X N^{-9/70+o(1)})`$ over the moduli. A repeated free prime forces a square in $`n/d`$, and a prescribed collision forces one specified prime of d in $`n/d`$; assignments have bounded multiplicity.
* Fix all other free slots with product s, leaving one free prime p. Their primes all exceed z, and $`(s,c)=1`$ for the actual sieve moduli. The prime p is in a single unit class modulo c and in an interval below $`X/s`$. A nonempty range has $`X/s\ge N^{9/70}`$; ordinary prime Bombieri–Vinogradov with maximum residue and endpoints, and bounded variation of $`a_j(p)`$, give total absolute error $`O_A((X/s)\ell^{-A})`$ over these c. The product of the reciprocal sums on the other intervals is bounded. The remaining prime sums in the main term can be replaced one at a time by their integrals by the ordinary prime number theorem with arbitrary log savings and the same endpoint argument. In that step the extra sum of $`1/\varphi(c)`$ costs only $`O(1+\log Z)`$. If reciprocal integrals rather than sums occur in earlier slots they are bounded by the same fixed constants. The argument is uniform in I, including either choice of endpoints.
* Division by the factorials of the remaining slots is now legitimate. The main density at fixed d,c has exactly (7) times the common factors of §3, also $`1/\varphi(c)`$. It cancels by (4) before summing c or evaluating the smooth logarithmic factor. Thus the total W perturbation is $`O_A(X/\ell^A)`$ after the two normalizations as well.

Summing in d proves (1) in expectation. This argument does not require a prime asymptotic for a quotient of length $`N^{o(1)}`$.

For $`T_3`$ the initial $`1+\lambda(n)`$ vanishes. Only the type 322 contributes in W: each size 2 or 3 factor exceeds $`N^{1/4}`$, whereas 511 has size 1 factors. Repeating the foregoing calculation at $`d=1`$ **without summing types**, the main density after summing c is

~~~math
 \frac{20\cdot220}{V\log(N-t)}
       f_7(\nu t)\frac{dt}{\ell}
       \prod_{\substack{p\le z\\p\nmid N}}\left(1-\frac1{p-1}\right).
~~~
The finite product follows by the same factorial error estimate since $`2\mid N`$; divided by V it is $`(1+o(1))\mathfrak S(N)`$, by the local factors including 2 and the negligible reciprocal tail of primes dividing N. Throughout $`J_-`$, $`\nu t=1+o(1)`$ uniformly, and $`f_7`$ is continuous. Hence division by H yields

~~~math
   4400 f_7(1)
     =\frac{4400}{720\cdot35^6}
           \sum_{j=0}^{3}(-1)^j\binom7j(7/2-j)^6
     =\frac{9251}{7563150000}.
~~~
The middle equality is the sevenfold interval convolution by inclusion-exclusion. In contrast, on prime n the probability is identically zero by (6).

## 6. Two different upper sieves in the model

Here the actual right entries are not prime indicators. In particular one cannot simply sieve them by every prime used on the right in DG. We verify the numerical bounds needed there using only the support through z, (6), and a Selberg square on actual integers. Throughout this section fix $`l`$ coprime to N and w-rough, and let $`m=N-lt`$. (The symbol l here is an integer, not the logarithm $`\ell`$.) Before sieving, the weight $`\pi_*(m)`$ is bounded above by
$`(2+o(1))/(V\ell)`$ times $`1_{P^-m>z}`$.

**Joint upper for low-label avoidance.** In DG §3 take $`l=ub`$, so $`\nu l\le .52525`$. We require $`P^-t>N^a`$, $`a\in[\delta/10^6,y]`$, and no factor of t in the specified subset $`\mathcal U\subseteq\mathcal Q`$, of harmonic mass $`\omega`$. We treat also $`a=.02,\ \mathcal U=\varnothing`$ for the narrow-band bound. Write $`h=.025`$. Always $`z<N^a`$ eventually in the first limit. Sieve the integer t on an interval up to $`N/(2l)`$:
* through z forbid the t and m roots, a single root if the prime divides N;
* above z through $`N^a`$, and at the indicated extra primes in $`\mathcal U`$, forbid just the t root.

There is no losing factor from l below z, as $`P^-l>w>z`$. The unrestricted reciprocal Selberg denominator product is

~~~math
      (1+o_\eta(1))\,\frac{\ell\,e^\omega}
                             {\mathfrak S(N)VY_a},\qquad
                  Y_a=e^{-\gamma_E}/a .                              \tag{9}
~~~
Indeed until z the two-root survival is $`(1+o(1))\mathfrak S(N)V^2`$, then the single-root survival contributes $`(1+o_\eta(1))Y_a/(V\ell)`$ and $`e^{-\omega}(1+o(1))`$. There is no overlap in these last two ranges. The mean log divisor of the unrestricted product is at most $`(h+o(1))\ell`$ since $`\log z=o(\ell)`$. Cutting at $`N^{.232}`$ keeps at least $`1-h/.232-o(1)>.89`$; CRT rounding is $`N^{.464+o(1)}`$ as in DG Appendix B. After using the probability bound and dividing by H this gives

~~~math
                       \le 2.3\,Y_a e^{-\omega}/l.                    \tag{10}
~~~
This is strictly smaller than the required factor $`1/(.232-.025)>4.8`$ in DG §3. The same estimate with $`a=.02`$ gives the needed $`O(1/l)`$ in DG §6.

**Extraction of a free prime.** Suppose now $`t>N^{R/2}`$ is an actual prime, $`R\ge\eta`$, $`R\le1`$. Use the same two-root sieve through z and single t-root sieve above it up to $`N^{R/24}`$; cut the denominator at $`N^{R/6}`$. In (9) use $`a=R/24,\ \omega=0`$. The mean log divisor is $`\le(R/24+o_\eta(1))\ell`$, so at least $`.75-o_\eta(1)`$ remains. With nonempty range $`N/(2l)\ge N^{R/2}`$, the rounding $`N^{R/3+o(1)}`$ is negligible. Thus the normalized upper bound is

~~~math
            \frac{(2+o_\eta(1))\,24 e^{-\gamma_E}}
                          {.75 Rl}<\frac{40}{Rl}.
~~~
This implies both the $`1000/(R^2l)`$ in DG Appendix B and, using $`R=.5`$, the $`1000/l`$ for $`t>N^{1/4}`$ in DG (7).

## 7. One Boolean realization and its ledger

Independently at each m choose a bit of mean $`\pi_*(m)`$. A single choice satisfies all the following conditions simultaneously.

* For every positive integer $`l\le N`$, all intervals I and the tests $`l\mid n`$ or $`n=lt`$ with t prime above any cutoff, the deviation of the count from its expectation is at most $`O(\ell\sqrt{N/l})`$. The same estimate at $`l=1`$ holds for $`T_3`$. Indeed these are polynomially many tests of at most $`N/l`$ independent entries: endpoints may be restricted to integer choices. Hoeffding and the union bound suffice. Summing the first errors through $`N^{.51}`$ costs $`O(\ell N^{.755})`$, negligible in (1). For the free prime estimates, $`N/l\ge N^{\eta/2}`$ in any nonempty case, so the error is negligible compared with $`N/(l\ell^2)`$.
* For the joint sieve (10), at every $`l\le N^{.52525}`$, all thresholds and all subsets of primes up to $`N^{.025}`$ simultaneously, allow deviation $`(N/l)^{3/4}`$ in the unnormalized count. There are at most $`N^{O(1)}2^{N^{.025}}`$ possible tests, even allowing extra integer endpoints. The failure probability per test is $`\le2\exp(-c(N/l)^{1/2})`$, and $`(N/l)^{1/2}\ge N^{.237375}`$. Again the union bound works. This deviation is $`o(N/(l\ell^2))`$, so all the fixed margins for (10) survive.
* Entries with prescribed zero probability remain zero exactly.

These requirements on the bits can be made independent of $`\eta`$; for example include every threshold among the first N integers and every possible l in the two ranges. The asymptotic estimates then apply at each fixed $`\eta`$ eventually. This proves (1)–(2) for one Boolean column at each N, not separate columns for different label choices. The selection is an existence argument; one may choose the first feasible finite string in lexicographic order.

Here is the entire interface with DG. The signed model and the small-b absolute models in DG use only (1) on moduli below $`N^{.5}`$, with arbitrary marked restrictions and common-prime omissions. The condition $`(m,N)=1`$ is exact, and square exceptions are bounded by the original integer counts since the new weights are at most 1. The Fourier and multiplicity bounds use the actual factorizations without any change. The overlarge small part and the perturbations from another large prime use the free prime estimate of §6. Arbitrary label avoidance and the near-axis exceptions use the joint estimate there. Thus all estimates in DG (2)–(12) apply with $`\mathcal E_*`$, including the worst-cut bounds and both signs of the lower supplies. In particular this is not a graph devoid of vertices: for a low subset of harmonic mass $`  .08+o(1) `$, DG (11) supplies $`>.0017\,\mathcal E_*|F|`$ of **each** sign, from actual n with no large eligible prime.

Finally put $`j(n)=\#\{N^{1/4}<p\le D:p\mid n\}`$ counting primes, $`L_2=T_2 1_{j=0},\ L_3=T_3 1_{j=2}`$ on the actual n. No triple or prime was used in the crossing flow. Its terminal difference is exactly

~~~math
 a-b=\mathcal E_*(G1_C)
      =\mathcal E_*G-\mathcal E_*P
          -\mathcal E_*(L_2+L_3)+2\mathcal E_*T_3 .
~~~
The signed term $`\mathcal E_*G`$ is superpower-small in $`\eta`$ in the iterated limits by DG Appendix A with (1). The narrow nonnegative $`L_2`$ costs $`O(\delta)+o_\eta(1)`$ by (10); $`L_3`$ is identically absent on the supported triples since they have type 322 and all factors through D eventually. This proves (3). In particular

~~~math
        2\mathcal E_*T_3-a\ \le\
           2\mathcal E_*T_3-(a-b)=O(\delta)+o_\eta(1).
~~~
No strictly positive uniform margin of the indicated kind follows from these inputs. Any improvement relying on a new arithmetic property of the **right** primes, rather than just these progression estimates, upper bounds and the real left incidence graph, is outside this test.

## Appendix. A maximal ordinary progression test as well

The same construction can in fact pass the following ordinary test at every fixed subcritical exponent. Simultaneously with (1)–(3), for every $`0<\epsilon<.5`$ and A,

~~~math
 \sum_{d\le N^{.5-\epsilon}}\max_{(a,d)=1}\max_{I\subseteq J_-}
  \left|\sum_{\substack{n\in I\\N-n\equiv a\bmod d}}\Pi_N(N-n)
          -\frac1{\varphi(d)}\int_I\frac{dt}{\log(N-t)}\right|
                        \ll_{\epsilon,A}N/\ell^A.                    \tag{11}
~~~
This is stronger than needed on this range but does not assert a maximum-residue theorem at $`N^{.51}`$, or at the endpoint $`\sqrt N/\ell^{B(A)}`$.

First consider the bounded probability model. The large common primes of N above z cost $`O((N/d)\ell/z+\ell)`$ at any reduced residue by CRT. The expansion of §4 is unchanged except that the constant term now uses an arbitrary reduced residue modulo d. The progression for a sieve factor c is impossible if $`(c,d)>1`$; otherwise the constant part and the elementary truncation error are identical.

For the Liouville term put $`g=(N-a,d)`$, $`d'=d/g`$, so $`(g,N)=1`$. Write $`c=c_0 c_1`$ as in §4. The variable $`n=g c_0 u`$ is now restricted by

~~~math
     u\equiv ((N-a)/g)\,\overline{c_0}\pmod{d'},\qquad
     u\equiv N\overline{g c_0}\pmod{c_1}.
~~~
Both residues are units, and the coefficient $`\lambda(n)`$ separates exactly. Set $`X=N/(g c_0)`$; the product modulus

~~~math
      r=d'c_1\le N^{.5-\epsilon} Z/g
                            \le\sqrt X\,N^{-\epsilon/2}
~~~
eventually. Overcount the maximum by summing over all g, then $`c_0\mid N,\ c_0\le Z`$. At fixed $`g,c_0`$ each r arises at most $`\tau(r)`$ times. The estimate (8) extends to this enlarged modulus range with both maxima inside the sum: apply the same Granville–Shao theorem at every endpoint above $`X/\ell^{A'}`$ with sufficiently large log saving, allowing the factor $`N^{-\epsilon/2}`$ for the level. Use a grid of $`\ell^{A'}`$ points and the trivial interpolation error $`O(X/(r\ell^{A'})+1)`$ on a grid cell. For the principal sums at these endpoints the inclusion-exclusion h argument still works, since $`h\le r\le\sqrt X`$. To allow the multiplicities $`\tau(r)`$, use Cauchy with the trivial progression bound $`O(X/r)`$ and $`\sum_{r\le X}\tau(r)^2/r\ll\ell^4`$. The loss is only in log savings, which are arbitrary. Summation of $`X=N/(gc_0)`$ loses at most two further log powers.

For W restrict first to $`g`$ supported on admissible slots of total size at most three. The small sieve divisor c is coprime to N as before, or the contribution vanishes. Here $`X=N/g`$, the remaining class on $`n/g`$ is a unit modulo $`r=d'c\le\sqrt X N^{-\epsilon/2}`$. There are at most seven remaining prime slots. We record the product-distribution argument, since every variable is an actual prime.

* For a single free slot use ordinary prime Bombieri–Vinogradov and partial summation with its bounded-variation weight. For two or more, split the free slots into two nonempty groups. Place them in relative mesh intervals of width $`\ell^{-B_1}`$, where $`B_1`$ is fixed large in terms of the desired log saving. For any product interval within $`[1,X]`$, the boxes crossing either endpoint can be ignored at total cost $`O(X\ell^{-B_1}\log^2 N+\sqrt X\log^2 N)`$ in the progression sum and its principal model: all such products belong to intervals of total length $`O(X\ell^{-B_1})`$ and have bounded multiplicity. This estimate is independent of which endpoints are chosen. The main model here uses the sum of actual products coprime to r divided by $`\varphi(r)`$.
* On each whole box the group coefficients are bounded (bounded factor multiplicity), at scales (only in this bullet V denotes a length) $`U,V\ge N^{9/70}/2,\ UV\ll X`$. In the character expansion of its discrepancy group the characters by primitive conductor t, writing $`r=ht`$. For $`1<t\le\ell^{B_2}`$ one free prime sum saves any log power by Siegel–Walfisz and partial summation. Every slot bears the same nonprincipal character, and the extra exclusions of primes of h cost $`O(\ell)`$ per prime sum. The total low-conductor weight $`\sum_{t\le\ell^{B_2}}\varphi(t)\sum_{h\le X}1/\varphi(ht)`$ loses only fixed log powers. For $`t\asymp T>\ell^{B_2}`$ at fixed h, Cauchy and the multiplicative large sieve give, including the character denominator, at most

~~~math
   \ll\frac{\sqrt{UV}}{T\varphi(h)}
                  \sqrt{(U+T^2)(V+T^2)}
   \ll\frac1{\varphi(h)}
            \left(\frac XT+\frac X{\sqrt{\min(U,V)}}+\sqrt X T\right).
~~~
  The restriction to units at h is placed in both group coefficients. Summing h reciprocally in $`\varphi(h)`$, and summing dyads and the fixed log-power number of boxes, gives every desired log saving by choosing $`B_2`$ after $`B_1`$.
* Repeated free prime factors can be removed at a cost $`O(X\ell/N^{9/70}+R\sqrt X)`$ up to log factors, where $`R=\sqrt X N^{-\epsilon/2}`$. Indeed, for $`p^2`$ dividing a product in a reduced class the number per modulus is at most $`X/(rp^2)+1`$, and $`N^{9/70}\le p\le\sqrt X`$. Coincidences with the at most three fixed factors of g are easier, using $`X/(rp)+1`$ for each. In the principal numerator restoring the missing primes of r costs $`O(X\ell N^{-9/70})`$ per r **before** division by $`\varphi(r)`$, since every such prime is at least $`N^{9/70}`$. The principal counts now reduce to the integral calculation of §5 with the common multiplier $`1/\varphi(r)`$ in place of $`1/\varphi(c)`$. Thus (4) cancels them. The remaining $`d',c`$ multiplicity is allowed by the same Cauchy argument as for the Liouville term (using the bounded multiplicity of the integer product coefficients).

Finally absorb $`1/(V\log m)`$ by partial summation as in §4. Add to the Boolean choice in §7 the deviations $`O(\ell\sqrt{N/d})`$ for every interval and residue at every $`d\le\sqrt N`$. There are still only polynomially many such tests, and the total error for (11) is $`O(\ell N^{3/4})`$. This proves the additional statement with the same bits.

## Addendum. Every fixed subunit exponent at the reflected class

This is an extension of the preceding seven-atom test (SA), not a claim about actual primes. The right Boolean column may depend on the even target N and on the prescribed level exponent, **not** on a subsequently chosen subset of labels or on the transport cutoff $`\eta`$.

### A1. Quantifier and conclusion

For each fixed $`0<\vartheta<1`$ there is a fixed $`c_\vartheta>0`$ and a family of right columns for which SA (1) holds up to every $`d\le N^\vartheta`$, with the same sum of absolute discrepancies and maximum over intervals at the reflected class. They satisfy the same upper sieve inequalities and direct transport estimates, with

~~~math
       \mathcal E_*P=0,\qquad
       \mathcal E_*T_3\longrightarrow c_\vartheta,\qquad
       a-b=2c_\vartheta+O(\delta)+o_\eta(1).
~~~
In particular, **any one fixed subunit exponent**, however close to 1, with just these other inputs, cannot certify a strictly positive uniform margin. This is not a single simultaneous construction through all exponents with a common triple-mass lower bound. The numerical bound $`c_\vartheta`$ need not stay bounded away from zero. As before, the maximum over arbitrary reduced classes is only asserted at levels $`N^{.5-\epsilon}`$ if using the appendix of SA.

### A2. A polynomial cancelling all but the last two layers

Let $`k=3h\ge9`$ be an odd multiple of 3, chosen so large that
$`1-2.1/k>\max(\vartheta,.51)`$. Define the polynomials

~~~math
   E_j(X)=[z^j]\exp\left(\sum_{s\ge1}
                     (-1)^{s-1}X_s z^s/s\right),\qquad
   R(X)=(-1)^{k-1}E_h(X) E_{2h}(X).
~~~
Index monomials by partitions $`\pi`$ of k, and write $`w_\pi`$ for the coefficient of $`\prod_s X_s^{m_s(\pi)}`$ in R. The following simple facts replace SA's seven rows.

* In a monomial of r blocks all nonzero contributions have sign $`(-1)^{r-1}`$, by the exponential formula. Each factor has positive degree, so there is no one-block term. The type $`(h,h,h)`$ has coefficient $`1/(2h^3)>0`$.
* On substituting $`X_s\mapsto X_s+t^s`$, the generating function is multiplied by $`1+tz`$, since its logarithm changes by $`\log(1+tz)`$. Hence $`E_j`$ becomes $`E_j+t E_{j-1}`$ for $`j\ge1`$, and **R becomes a polynomial of degree at most two in t**. For a marked subprofile $`b=(b_s)`$ of total size $`j=\sum_s s b_s`$, the coefficient of $`\prod_s X_s^{b_s}t^{k-j}`$ is

~~~math
                   \sum_\pi w_\pi\prod_s\binom{m_s(\pi)}{b_s}.
~~~
Thus this expression vanishes whenever $`j\le k-3`$, including the empty test.

### A3. Positive radial profiles and the physical wall

Use $`f=1_{[1/k-\lambda,1/k+\lambda]}`$, $`\lambda=1/(10k^2)`$,
$`f_s=f^{*s}`$, $`I_s=[s/k-s\lambda,s/k+s\lambda]`$ and $`a_s(p)=\nu p\,f_s(\nu p)`$ as in SA. Relevant block sizes satisfy $`1\le s\le2h`$. These intervals are mutually disjoint, since their radii sum to at most $`2k\lambda<1/k`$. A selected list of total size at least $`k-2`$ now has exponent at least

~~~math
                (k-2)(1/k-\lambda)>1-2.1/k>\max(\vartheta,.51).
~~~
Thus each actual marked divisor at the required level sees only rows annihilated by §A2. No restriction to a typical set is used.

In the definition of W in SA §3 replace 20 by 1 and use the present $`w_\pi,a_s`$. Positivity needs no unknown constant. From the product of the two exponential expansions,

~~~math
  |w_\pi|\prod_s m_s!
        \le\sum_{0\le b_s\le m_s}
                        \prod_s\binom{m_s}{b_s}s^{-m_s}
        =\prod_s(2/s)^{m_s}.
~~~
Since $`f_s\le(2\lambda)^{s-1}`$, the absolute perturbation of a list of r blocks is at most

~~~math
           \{2(1/k+\lambda)\}^{r}(2\lambda)^{k-r}<1.
~~~
Its sign is positive on odd ranks and negative on even ranks. The candidate $`1+(-1)^{\Omega(n)}+W(n)`$ lies in $`[0,2]`$ and vanishes at primes.

For the quarter-rough triple, $`s/k`$ has distance at least $`1/(4k)`$ from $`1/4`$ since k is odd, more than the radii. The type $`(h,h,h)`$ is admissible. Any type contributing to this triple has all exponents above $`1/4`$ by a fixed k-dependent gap, so each factor is below D for sufficiently small $`\eta`$ and N large. Hence $`L_3`$ is absent on its support, and

~~~math
       c_\vartheta=f_k(1)
                  \sum_{\substack{\pi:\,\#\pi=3\\s>k/4\ (s\in\pi)}} w_\pi
                    \ge \frac{f_k(1)}{2h^3}>0.                        \tag{A1}
~~~
Positivity of $`f_k(1)`$ follows since the interval is centered at $`1/k`$ with positive length and the convolution slice contains a relatively open neighborhood of the central tuple.

### A4. Uniform transfer at the new fixed exponent

In this addendum equation (A1) refers to the triple formula immediately above, and SA (1) to the main progression statement of this note. For clarity the following are the changes required in the proof on integers; a formal moment identity is not by itself a distribution assertion.

1. In SA §4 let $`d\le N^{\max(\vartheta,.51)}`$ and $`\epsilon_0=1-\max(\vartheta,.51)>0`$. The free length $`X=N/d\ge N^{\epsilon_0}`$ still dominates every power of $`Z=\exp(O(\sqrt\ell(\log\ell)^2))`$. In SA (8) replace $`N^{.48}`$ by $`N^{\epsilon_0/2}`$, which is valid by the identical argument. The principal density, the exact $`(d,N)>1`$ exclusion, and the split at $`c_0=(c,N)`$ are unchanged.
2. Set $`a_0=1/k-\lambda>0`$. Any free prime slot has length parameter at least $`N^{a_0}`$, irrespective of the actual marked d. All prime factors of the perturbation exceed z. The repeated-factor and prescribed-collision bound in SA §5 is $`O_k(X N^{-a_0+o(1)})`$ before division by the logarithmic normalization. The modulus range $`c\le Z`$ is inside ordinary Bombieri–Vinogradov on every free slot. After integral replacement, the number of ordered assignments still gives the factor $`\prod_s m_s!/(m_s-b_s)!`$, and the remaining integral is $`f_{k-j}(\nu n-\nu d)\,dn/(\ell d)`$. Its coefficient vanishes by §A2 for each fixed d. At $`d=1`$ without summing types, the same calculation yields (A1). If using the arbitrary-reduced-class appendix of SA, replace $`9/70`$ by $`a_0`$ and 7 by k in its slot and collision bounds; each of the two nonempty large-sieve groups remains of fixed positive exponent.
3. The support and weight bound used in SA §6 have not changed, so the numerical upper bounds are the same. For rounding, the interval deviations $`O(\ell\sqrt{N/d})`$ through $`N^{1-\epsilon_0}`$ now sum to $`O(\ell N^{1-\epsilon_0/2})`$, a fixed power saving. The family of free-prime and arbitrary avoided-subset tests is identical to SA §7. One Boolean choice suffices.
4. Passing to the graph is exactly SA §7: on the left all prime factors, signs and direct incidences are genuine, but the right entries are not assumed prime. Each actual match removes equal capacity; the difference does not change. The cost of $`L_2`$ is still $`O(\delta)+o_\eta(1)`$. The physical orientation and omitted endpoints are unchanged.

