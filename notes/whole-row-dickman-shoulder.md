# Genuine least-prime windows and a whole-row Dickman shoulder

This note uses the **left** strip of [JM](two-cap-joint-mirror-completion.md) and [FB](full-low-arm-marked-band.md), as in [the completed-prefix note](complete-marked-reversal.md). Unlike a selection on individual divisors, a thin shoulder below D will also give the signed result for **all terms on the same actual integers**. A second partition by the largest prime of the critical divisor gives a precise, different description of the residual. It is not an extra gain.

## 1. The actual columns, and statements

Take N even, $`\ell=\log N`$, $`l=\log\ell`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`J_-=\{m\in J:m<N/2\}`$. Let $`\mathfrak S(N)`$ be the full binary singular series, $`H=\mathfrak S(N)N/(2\ell^2)`$, P the prime indicator and $`g(N)`$ the full ordered prime count. Throughout abbreviate

~~~math
          \mathcal E F=H^{-1}\sum_{m\in J_-}P(N-m)F(m).
~~~
Thus $`\mathcal E`$ is an intensity on genuine reflected primes, not a mean under independent factorization.

Fix A as in JM. Use

~~~math
 \begin{gathered}
 B=\sqrt N/\ell^A,\quad \delta=\eta^{.999},\quad
 D=B/N^\delta,\quad t=1/2-\delta,\quad
 R=\delta/\eta,\quad L=R^{1/80},\quad Q_0=D/N^{\eta L},\\
 R_\alpha(m)=\mu^2(m)1_{P^-m>N^\alpha},\qquad
 M_{\eta,Y}(m)=R_\eta(m)\sum_{d\mid m,\ d\le Y}\mu(d),\qquad h=P+S_B
 \end{gathered}
~~~
where $`S_B`$ is the squarefree semiprime indicator with both primes above B. The unindexed $`R`$ is a parameter, not a column. All $`o(1)`$ statements mean absolute limsup over even $`N\to\infty`$ at fixed sufficiently small $`\eta`$, tending to zero as $`\eta\downarrow0`$; $`o_\eta(1)`$ only takes the first limit. Define the same two left nonnegative columns as JM:

~~~math
 \begin{aligned}
 U&=(M_{\eta,B}-h)_+,\qquad C=M_{\eta,B}-M_{\eta,D},\\
 A_L&=(U-C)_+,\qquad B_L=(h-M_{\eta,B})_++(C-U)_+,\\
 B_L-A_L&=h-M_{\eta,D},\qquad
 \mathcal E(B_L-A_L)=g(N)/(2H)+o(1).                         \tag{1}
 \end{aligned}
~~~
The last equality also follows by ordinary prime BV applied to $`M_{\eta,D}`$ as below, and $`\mathcal E S_B=o_\eta(1)`$ by the narrow strip estimate.

Let $`\mathcal S`$ consist of the squarefree $`N^\eta`$-rough rows $`m\in J_-`$ with at least one prime divisor $`Q_0<q\le D`$. The first conclusion is

~~~math
 \boxed{\begin{aligned}
  \mathcal E\big(1_{\mathcal S}(B_L-A_L)\big)&=2+o(1),\\
  \mathcal E\big(1_{\mathcal S}B_L\big)&\ge 2e^{-\gamma_E}\log L-o(1),\\
  \mathcal E\big(1_{\mathcal S}A_L\big)&\ge 2e^{-\gamma_E}\log L-2-o(1),\\
  \mathcal E\big(1_{J_-\setminus\mathcal S}(B_L-A_L)\big)
            &=g(N)/(2H)-2+o(1).
 \end{aligned}}                                                   \tag{2}
~~~
Here $`\gamma_E`$ is Euler's constant. Each m in (2) counts **once**. In particular both unsigned quantities can grow while the net stays bounded. Section 4 also specifies the positive and negative amounts separately for any fixed subinterval of

~~~math
                  w=\frac{\log_N(D/q)}{\eta}\in[0,L).
~~~
The second conclusion, given in §5, uses the **true least prime** $`p=P^-m`$ of the entire left row. It describes how the terms with largest divisor prime $`N^{1/4}<q\le Q_0`$ give a nonpositive net up to $`o(1)`$. Neither partition determines the remaining deficit.

## 2. A genuine upper bound on the complementary prefixes

Write $`m=qv`$ with $`Q_0<q\le D`$, q prime. In all sums in §§2–4 require $`m\in J_-`$, $`R_\eta(m)=1`$, and $`N-m`$ prime. Here $`q\nmid N`$ since otherwise $`N-m>N/2`$ would be a multiple of q. Let $`X=N/(2q)`$, so $`v\le X`$. For $`Y>0`$ put

~~~math
               Z(v,Y)=\sum_{d\mid v,\ d\le Y}\mu(d).
~~~
The left limit $`Z(v,Y-)`$ uses $`d<Y`$. Our key estimate, uniform in q, is

~~~math
  \sum_{v\ {\rm as\ above}} |Z(v,N^c)|
  \ \le\ \frac{\mathfrak S(N) X}{\eta\ell^2}
                    \big(O(R^{-1/40})+o_\eta(1)\big),
             \qquad \delta/2\le c\le 3\delta .                    \tag{3}
~~~
Either endpoint convention is allowed. The exponent c may depend on q. This estimate is for actual prime reflections; the auxiliary Poisson calculation below only bounds a sum of nonnegative majorants.

### 2.1 Two-root upper estimate

Whenever $`s`$ is squarefree with primes $`>N^\eta`$, $`s\le N^{.02}`$ and $`(qs,N)=1`$, and $`\eta\le b\le 4\delta`$, we have

~~~math
 \#\{j\le X/s:P^-j>N^b,\ N-qsj>N/2\ {\rm prime}\}
                  \ll \frac{\mathfrak S(N) X}{s b\ell^2}.         \tag{4}
~~~
The constant is absolute for all sufficiently small fixed $`\eta`$ and then large N. To verify it take Selberg level $`Z=N^{.05}`$ on j, sifting the root of $`N-qsj`$ through $`Z^{1/5}`$ and additionally the root of j through $`N^b<Z^{1/5}`$. Thus the number $`\nu(p)`$ of forbidden residues is two at $`p\le N^b`$ off $`qsN`$, one there on $`qsN`$; above $`N^b`$ it is one off $`qs`$ and zero otherwise. Omit primes with zero forbidden residues. Since $`2\mid N`$, no prime is saturated. The square in §4 of the completed-prefix note gives

~~~math
 (X/s)/G(Z)+O(Z^2\log^6(2Z)),\quad
 G(Z)=\sum_{d\le Z}\mu^2(d)\prod_{p\mid d}\frac{\nu(p)}{p-\nu(p)} .
~~~
Here set $`\nu=0`$ outside the sifted ranges. The full Euler sum has mean $`\log d`$ at most $`2\sum_{p\le Z^{1/5}}(\log p)/p=(.4+o(1))\log Z`$. Hence at least half of that sum occurs below Z. By Mertens and the binary Euler factors the full sum is $`\gg b\ell^2/\mathfrak S(N)`$; primes on $`qs`$ introduce a factor $`1+o_\eta(1)`$ since all exceed $`N^\eta`$. The rounding error is negligible as $`X/s\ge N^{.48}/2`$. If $`(qs,N)>1`$ the prime count is zero here. This proves (4).

### 2.2 Upper comparison for the complete small profile

Take $`U_0=4\delta`$, $`T=U_0/\eta=4R`$, and list all prime factors of v in $`(N^\eta,N^{U_0}]`$ by the coordinates $`x_i=(\log_N r_i)/\eta\in(1,T]`$. Let k be their number. When $`k\le20\log T`$, their product s is $`\le N^{20U_0\log T}< N^{.02}`$ for sufficiently small $`\eta`$. In (4) choose $`b=U_0`$ and take this s. Dividing by $`\mathfrak S(N)X/(\eta\ell^2)`$ leaves an upper bound $`O(1/(Ts))`$. Thus for any nonnegative, bounded at fixed $`\eta`$, piecewise continuous symmetric function of these profiles supported at $`k\le20\log T`$, the normalized upper estimate is

~~~math
                  O(\mathbb E_{\mathcal P_T} F)+o_\eta(1).
~~~
Here $`\mathcal P_T`$ is a Poisson process of intensity $`dx/x`$ on $`(1,T]`$; its rank-k density is $`\prod_i(dx_i/x_i)/(Tk!)`$. This follows from reciprocal PNT after ordering the primes, since repetitions have negligible reciprocal weight. The estimate is uniform for tests depending on a cut $`s_0=c/\eta\in[T/8,3T/4]`$ through finitely many comparisons of nonempty subset sums to $`s_0`$. Indeed such sums have continuous distributions at fixed rank; alternatively a finite mesh bounds all boundaries uniformly, with the mesh then refined at fixed $`\eta`$.

The ranks $`k>20\log T`$ also admit an estimate for the **absolute** short-divisor sum

~~~math
              \sum_{\substack{d\mid v\\ d\le N^{U_0}}}1 .
~~~
Put $`j_0=\lfloor3\log T\rfloor,\ K=\lfloor20\log T\rfloor`$. Multiply the sum by $`\binom{k}{j_0}/\binom K{j_0}`$ to majorize this tail. If f is the product of the $`j_0`$ chosen primes, apply (4) to $`s=[d,f]`$, $`b=\eta`$. We have $`s\le N^{U_0(1+j_0)}<N^{.02}`$. Dropping d's size constraint **only in the reciprocal sum**, the sum of $`1/[d,f]`$ over squarefree d with primes in the small profile range is at most

~~~math
                  \frac{2^{j_0}}{f}\prod_{N^\eta<p\le N^{U_0}}(1+1/p).
~~~
Consequently the normalized tail is

~~~math
       \ll T \frac{(2\log T)^{j_0}}{j_0!\binom K{j_0}}+o_\eta(1)
                 \ll T^{-5}+o_\eta(1),                             \tag{5}
~~~
using $`1+3\log(2/17)<-5`$. The same upper bound works for a subprofile on $`(1,L]`$ with its own count larger than K, since that event forces $`k>K`$.

### 2.3 Why the absolute first moment tends to zero

For $`\mathcal P_T`$ define

~~~math
          Z_s=\sum_{I:\sum_{i\in I}x_i\le s}(-1)^{|I|}
                \quad (s\ge0).
~~~
The empty sum is included. For $`s\le T`$ the factorial-moment expansion gives

~~~math
 \mathbb E Z_s=\varrho(s),\qquad
 \mathbb E Z_s^2=\varrho(s)^2+
     \int_1^s \omega(u)\varrho(s-u)^2\,du\le1+e^{\gamma_E},          \tag{6}
~~~
with zero integral if $`s<1`$. For clarity, let $`\nu=1_{x>1}\,dx/x`$ and $`\exp_*(\pm\nu)=\sum_{h\ge0}(\pm1)^h\nu^{*h}/h!`$ with a unit atom. Only finitely many terms occur on any bounded interval. The cumulative of $`\exp_*(-\nu)`$ is the Dickman function $`\varrho`$: multiplying the density by s gives $`-\varrho(s-1)`$, with initial value 1 on $`[0,1]`$. The non-atomic density of $`\exp_*(\nu)`$ is Buchstab's $`\omega`$, with $`u\omega(u)=1+\int_1^{u-1}\omega(y)\,dy`$ for $`u>1`$, the integral zero below 2. Thus $`0\le\omega\le1`$. In the square, split a pair of subsets into the common atoms (positive sign) and the two exclusive parts (the two signed exponentials). This gives (6) using $`0\le\varrho\le1`$ and $`\int_0^\infty\varrho=e^{\gamma_E}`$.

For $`T/8\le s\le3T/4`$ we claim $`\Pr(Z_s\ne0)\ll T^{-1/20}`$. The probability of no atom up to $`T^{1/20}`$ is $`T^{-1/20}`$. Otherwise pair subsets with and without the first atom: a nonzero sum needs a subset with total in $`(s-T^{1/20},s]`$. By a Poisson exponential moment the probability of $`k>(4/3)\log T`$ is

~~~math
                 \le T^{1/3-(4/3)\log(4/3)}<T^{-.05}.
~~~
On smaller k use $`1\le z^k T^{-(4/3)\log z}`$ with $`z=2/3`$. The expected number of subsets in the required interval, weighted by $`z^k`$, is $`T^{z-1}`$ times the mass of $`\exp_*(z\nu)`$ there. Its density $`f`$ at u satisfies

~~~math
       uf(u)=z\exp_*(z\nu)([0,u-1])\le zT^z\quad(1<u\le T),
~~~
by bounding the mass of all subsets with individual atoms at most T. The remaining probability is therefore

~~~math
          \ll T^{2z-2+1/20-(4/3)\log z}\ll T^{-1/20}.
~~~
Cauchy and (6) imply $`\mathbb E|Z_s|\ll T^{-1/40}`$. Applying §2.2 to this **absolute** value, and (5) to the discarded ranks, proves (3). In particular we did not transfer a signed mean-square estimate by a termwise upper sieve.

## 3. The entire left row on the shoulder

For a distinguished q in the shoulder set $`w=\log_N(D/q)/\eta`$ as above. Since m is squarefree, splitting its divisors by q and complementing those not divisible by q gives

~~~math
 \begin{aligned}
 -M_{\eta,D}(qv)&=Z(v,D/q)+\mu(v) Z(v,v/D-),\\
 -M_{\eta,B}(qv)&=Z(v,B/q)+\mu(v) Z(v,v/B-).                   \tag{7}
 \end{aligned}
~~~
Indeed $`v>1`$, and the omitted divisors $`d\mid v,\ d>D`$ correspond to $`e=v/d<v/D`$. The strict endpoint is essential. In (7) the first term $`Z(v,D/q)`$ is exactly $`Z_w`$ on the small-prime coordinates in $`(1,L]`$.

The other three terms are controlled by (3). The exponent for $`B/q`$ is $`\delta+\eta w`$; those of $`v/D`$ and $`v/B`$ are, respectively,

~~~math
                  2\delta+\eta w+O_A(l/\ell),
           \qquad \delta+\eta w+O_A(l/\ell).
~~~
These are in the range of (3). For the last two **moving** endpoints first replace each by the displayed central power. The absolute difference is bounded by the count of divisors in an exponent interval of width $`O_A(l/\ell)`$, including the endpoints. On $`k\le20\log T`$ this has normalized sum $`o_\eta(1)`$ uniformly in q by §2.2, as all nonempty subset sums are atomless in the limit; on larger k use (5). Thus the movement costs at most the claimed order in (3).

Here $`h(m)=0`$ since $`q\le D<B`$ is a proper divisor. The maps of the two Möbius prefixes defining $`A_L,B_L`$ are Lipschitz with absolute constants, and at $`(M_{\eta,D},M_{\eta,B})=(-Z_w,0)`$ their values are $`(-Z_w)_+,(Z_w)_+`$, respectively. By reciprocal PNT $`\sum_{Q_0<q\le D}1/q\ll\eta L+o_\eta(1)`$. Hence, summing (3),

~~~math
 \frac1H\sum_{q,v} \left(\big|A_L(qv)-(-Z_w)_+\big|
                       +\big|B_L(qv)-(Z_w)_+\big|\right)
                     \ll L R^{-1/40}+o_\eta(1)=o(1).              \tag{8}
~~~
All sums over $`q,v`$ keep the actual reflected prime.

To remove multiplicities, at most two such primes divide m. On $`m=qq's`$ with both in the shoulder, $`s\le N^{3\delta}`$ for large N, and all relevant absolute weights are $`O(2^{\omega_0(s)})`$, with $`\omega_0`$ the number of distinct prime factors. For fixed $`q',s`$, sieve q and $`N-q'sq`$ at $`q\le X'=N/(2q's)`$; if nonempty, $`X'>Q_0>N^{.45}`$. The Selberg bound of the completed-prefix note (10) gives $`\ll\mathfrak S(N)X'/\ell^2`$ since $`q's`$ is $`N^\eta`$-rough and coprime to N (or no pair exists). Thus the total normalized multiplicity error is

~~~math
      \ll (\eta L)\prod_{N^\eta<r\le N^{3\delta}}(1+2/r)+o_\eta(1)
      \ll \eta L R^2+o_\eta(1)=o(1),                              \tag{9}
~~~
where the product is over primes. This justifies (8) for whole rows counted once, for example with the smaller shoulder q selected on a double row.

## 4. Profile law and signed size on the actual prime gate

Let F be a symmetric test fixed after choosing $`\eta`$ (independent of N in the scaled coordinates), of $`w\in[0,L]`$ and the profile of v in $`(1,L]`$, Riemann integrable at each fixed rank for fixed $`\eta`$, with

~~~math
                    |F|\le 1+|Z_w|.
~~~
This includes all bounded-by-one profile tests and the positive and negative parts separately. Then

~~~math
             \frac1H\sum_{q,v} F
          = e^{-\gamma_E}\int_0^L
             \frac{\mathbb E_{\mathcal P_L} F(w,\cdot)}
                        {t-\eta w}\,dw+o(1).                      \tag{10}
~~~
Here $`\mathcal P_L`$ has intensity $`dx/x`$ on $`(1,L]`$. The statement is for the displayed moving L; for fixed $`L\ge 1`$ the same proof applies. In particular, on a fixed interval the unweighted q-block intensity tends to $`2e^{-\gamma_E}\,dw`$, without a divisor multiplicity. One may choose indicator tests of any fixed finite collection of profile counts, or their factorial moments after a fixed polynomial enlargement of the estimates below. No uniform assertion for arbitrary tests of the full reflected integer is intended.

To prove (10), keep $`k'\le K=\lfloor20\log T\rfloor`$ small primes in $`(N^\eta,N^{\eta L}]`$ with product s. Larger $`k'`$ is covered by (5) since $`|Z_w|`$ is at most the short-divisor count. On the Poisson side the expectation of $`(1+2^{k'})1_{k'>K}`$ is at most $`2^{1-K}L^3`$ by $`\mathbb E4^{k'}=L^3`$. Both errors are $`o(1)`$ even after multiplication by L. If using any fixed polynomial in the counts instead, on the arithmetic side use $`(k')^j\ll_j\binom{k'}j`$ for $`k'\ge j`$ and multiply the same tail majorant by this binomial. The extra j chosen slots have reciprocal cost $`O_j((1+j_0+\log T)^j)`$ by splitting the primes according as they are inside the first $`j_0`$ choices or outside; the allowed size for (4) still holds. The Poisson tail is as small by exponential moments.

For each remaining s require

~~~math
      qs\mid m,\qquad P^-(m/(qs))>N^{\eta L}.
~~~
With the squarefree projection this specifies exactly the observed profile. Dropping that projection costs $`o_\eta(1)`$ after normalization: a repeated prime above $`N^\eta`$ occurs on $`O(N^{1-\eta})`$ rows in total up to a constant, and the numbers of q, s of the stated kind on a row are bounded at fixed $`\eta`$. For sieve expansions even a divisor-bound factor $`N^{o(1)}`$ is harmless. Omit primes of N altogether from the progression and sieve variables, since $`N-m>N/2`$ prime on these rows is coprime to N. The squarefree s consists of primes smaller than q.

Use ordinary prime Bombieri–Vinogradov at the two endpoints of the reflected interval, with the grouped roughness sieve of FB §2 on $`m/(qs)`$. We spell out the margins. Let $`y=N^{\eta L}`$, and in each band $`y^{2^{-i-1}}<r\le y^{2^{-i}}`$ use even upper truncation $`k_i=2\lfloor\delta/(100\eta L)\rfloor+2i`$ and the next odd truncation for the lower correction. The product of upper polynomials majorizes the total roughness test; the sum over i of upper-minus-lower in that band times the other uppers bounds its excess by telescoping. The progression variable $`qs c`$ has

~~~math
   \log_N s\le \eta LK=o(\delta),\qquad
   \log_N c\le\sum_{i\ge0}2^{-i}\eta L(k_i+1)<\delta/4 .
~~~
Thus $`qsc\le N^{1/2-\delta/2}`$ eventually. For fixed $`\eta`$, q is the unique large factor of the modulus and the choices of s are bounded by a constant depending on $`\eta`$, since its primes exceed $`N^\eta`$; c may share primes with s, but is then determined. The number of error bands is $`O(l+1)`$. BV absorbs all these losses with arbitrary log savings, uniformly in the residue N. Conditional on $`qs\mid m`$ the principal density of a further prime $`r\mid c`$ is $`1/r`$ if $`r\mid s`$, $`1/(r-1)`$ otherwise. The sums of these rates per band are bounded and the individual survival factors have a uniformly positive product in each band since N is even. Thus the relative sieve error is

~~~math
          \ll\sum_{i\ge0} C^{k_i+1}/(k_i+1)! = O_M(R^{-M})
~~~
for each M, since $`k_0\gg R^{79/80}`$. Apply upper and lower estimates to the two signs separately.

The variable s in the **quotient** sieve appears only in the conditional rates at $`r\mid s`$; these change the product by $`1+o_\eta(1)`$. The model count divided by H per $`q,s`$ is therefore

~~~math
         (1+o_\eta(1))\,\frac{e^{-\gamma_E}}{\eta L\,qs}
~~~
before the relative sieve error. Here we used the interval length $`N/2+o(N)`$, $`qs/\varphi(qs)=1+o_\eta(1)`$ and

~~~math
 \prod_{\substack{r\le y\\r\nmid N}}\left(1-\frac1{r-1}\right)
        =(1+o_\eta(1))\,\frac{e^{-\gamma_E}\mathfrak S(N)}{\log y}
~~~
by Mertens and the Euler factors (products over primes). Restoring $`r\mid N`$ in the reciprocal q and s sums costs $`o_\eta(1)`$ since their individual primes exceed $`N^\eta`$. Reciprocal PNT gives $`dq/(q\log q)`$ in the q sum, i.e. $`\eta\,dw/(t-\eta w)`$ with reversed orientation in the limit. The unordered s sum gives $`\prod_{i\le k'} dx_i/x_i`$ divided by $`k'!`$. Its factor $`1/L`$ is precisely the Poisson normalization. The total absolute condition number is at most $`O(L(1+L))`$ for our tests by $`\mathbb E 2^{k'}=L`$, hence the relative sieve errors can be summed. This proves (10), including the moving cutoff. Fixing any finite number of observed slots in the same proof gives the corresponding limiting factorial moments.

For the displayed family of tests one may replace $`1/(t-\eta w)`$ by 2: the additional error is $`O((\delta+\eta L)L(1+L))=o(1)`$. Combining (6), (8), (9), and (10) now gives

~~~math
 \begin{aligned}
 \mathcal E(1_{\mathcal S} B_L)
       &=2e^{-\gamma_E}\int_0^L\mathbb E (Z_w)_+\,dw+o(1),\\
 \mathcal E(1_{\mathcal S} A_L)
       &=2e^{-\gamma_E}\int_0^L\mathbb E (-Z_w)_+\,dw+o(1),\\
 \mathcal E(1_{\mathcal S}(B_L-A_L))
       &=2e^{-\gamma_E}\int_0^L\varrho(w)\,dw+o(1)=2+o(1).        \tag{11}
 \end{aligned}
~~~
Here and below the test may be further restricted to a fixed subinterval in w before taking the limit. The upper endpoint L has not been replaced by infinity in either **unsigned** expression. Indeed for $`w>1`$ the event of no point in $`(1,w]`$ has probability $`1/w`$ and yields $`Z_w=1`$, proving both lower bounds in (2). For $`0<w<1`$ the value is identically 1, and for $`1<w<2`$ it is one minus a Poisson variable of mean $`\log w`$. Hence on $`(1,2)`$ alone the B and A limits, respectively, are

~~~math
                2e^{-\gamma_E}\log2,\qquad
                2e^{-\gamma_E}(3\log2-2).
~~~
Both are positive. These are results on actual whole left rows against the prime gate, not multiplicities of critical divisors. Nothing here restricts a signed two-arm deletion to this new class.

## 5. A second exact partition, by largest prime of the least-prime window

On a squarefree $`N^\eta`$-rough m write $`p=P^-m`$ and define

~~~math
 K_{\mathcal Q}(m)=
   -\sum_{\substack{d\mid m/p,\ D/p<d\le D\\P^+d\in\mathcal Q}}\mu(d),
   \qquad P^+1=1 .
~~~
Set it to zero off these rows. A set $`\mathcal Q`$ here consists of primes. On every m pairing each prefix divisor with its p-multiple gives

~~~math
 h-M_{\eta,D}=h-R_{[D]}+\sum_{q\le D,\ q\ {\rm prime}}K_{\{q\}},\qquad
 R_{[D]}=R_\eta 1_{\{P^-m>D\}} .                                     \tag{12}
~~~
Thus $`R_{[D]}`$ in (12) denotes a cutoff **at the number D**, not at exponent D. The $`d=1`$ contribution is exactly $`-R_{[D]}`$. If $`J_{\mathcal Q}(d)=1_{P^+d\in\mathcal Q}`$ with $`J_{\mathcal Q}(1)=0`$, then

~~~math
 K_{\mathcal Q}
   =-R_\eta\sum_{\substack{d\mid m\\d\le D}}\mu(d)J_{\mathcal Q}(d)
           -R_\eta\,1_{\{p\in\mathcal Q,\ p\le D\}} .               \tag{13}
~~~
Indeed $`J_{\mathcal Q}(pd)=J_{\mathcal Q}(d)`$ for every $`1<d\mid m/p`$; the unit gives the second term. In particular for $`\mathcal Q=(N^b,D]`$ the correction is exactly $`-R_b+R_{[D]}`$ if $`\eta<b<\log_N D`$. It must not be dropped.

For $`N^{1/4}<q\le D`$ only one prime this large can occur in any $`d\le D`$. The q part of the first term on the right of (13) is

~~~math
        F_q(m)=R_\eta(m)1_{q\mid m}
                     \sum_{\substack{e\mid m/q\\e\le D/q}}\mu(e).
~~~
We have a uniform signed comparison, with the absolute value **outside** the true prime average:

~~~math
 \sum_{\substack{N^{1/4}<q\le D\\ q\ {\rm prime}}}
 \left|\mathcal E F_q-
       \frac{e^{-\gamma_E}}{\eta q}
             \varrho\left(\frac{\log_N(D/q)}{\eta}\right)\right|
                                      =o(1).                        \tag{14}
~~~
To see this, split the two signs on e and apply the same grouped sieve as in §4, now at $`y=N^\eta`$ to $`m/(qe)`$ with $`qe\le D`$. Here $`P^-e>N^\eta`$ and $`\log_N e<1/4`$, so the unique factor q and the rough e are recovered from the modulus $`qe c`$ by the prime cutoffs. No truncation on the number of prime factors of e is needed. All BV errors are summed absolutely, and all relative sieve errors are smaller than any power of R. The absolute normalization costs at most $`O(\eta^{-2})`$, by the product bound on the harmonic sum of rough e and bounded reciprocal q mass. The same proof applies to $`M_{\eta,D}`$ alone. Uniformly in $`1\le x\le D`$ one has

~~~math
 \sum_{\substack{e\le x\\P^-e>N^\eta}}\frac{\mu(e)}e
             =\varrho((\log_N x)/\eta)+o_\eta(1),
~~~
by reciprocal PNT in the finitely many ranks at fixed $`\eta`$, with the uniform partial-sum limit from the continuity in the exponent, as in (6). This proves (14), as well as $`\mathcal E M_{\eta,D}=o(1)`$ since $`\varrho(t/\eta)/\eta\to0`$.

The marked **complete-prefix** part outside the shoulder in this range has vanishing summed absolute prime averages:

~~~math
       \sum_{N^{1/4}<q\le Q_0}|\mathcal E F_q|
         \le 4 e^{-\gamma_E}\int_L^\infty\varrho(u)\,du+o(1)=o(1). \tag{15}
~~~
Here all q sums are over primes. This follows by the substitution $`u=\log_N(D/q)/\eta`$ and $`1/(\log_N q)\le4`$ after taking the N limit in the reciprocal model. It is not a claim on the sum of $`\mathcal E|F_q|`$. In particular for **any** subset of these interior q the total $`\mathcal E K_{\mathcal Q}`$ is the negative of its actual least-prime mass by (13), up to a uniform $`o(1)`$.

The remaining endpoint corrections are small: 
$`\mathcal E|R_{[D]}-h|+\mathcal E(R_\eta 1_{\{Q_0<p\le D\}})=o(1)`$.
All relevant composite rows are semiprimes with least prime in $`(Q_0,\sqrt N]`$; primes cancel in $`R_{[D]}-h`$. Fixing this least prime and using the two-root upper bound as in (9) for the other prime costs $`O(\delta+\eta L)+o_\eta(1)`$ by reciprocal PNT. Consequently the following list accounts for the **entire** signed partition (12):

~~~math
 \begin{aligned}
  \mathcal E K_{(Q_0,D]}&=2+o(1),\\
  \mathcal E K_{(N^{1/4},Q_0]}&=-\mathcal E(R_{1/4}-h)+o(1),\\
  \mathcal E K_{(1,N^{1/4}]}&=\mathcal E R_{1/4}-2+o(1).
 \end{aligned}                                                      \tag{16}
~~~
The intervals in subscripts mean the primes they contain. For the first line use (14) and (11), or directly the Z term of (7) with (13). The last line follows by subtraction since $`\mathcal E h=g(N)/(2H)+o(1)`$. The middle line is nonpositive up to error: the actual remaining rough composite payment consists of semiprimes and triples, with balanced semiprimes removed. In fact the same uniform statement applies to every subcollection of those least primes by (15).

The last two lines **cannot** be added as further payments to the complement in (2). They split by divisor, not by row. Their sum is the same signed residual $`g(N)/(2H)-2+o(1)`$. A strict improvement on that residual is not proved.

