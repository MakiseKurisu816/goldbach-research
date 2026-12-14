# Two ends of a single-prime strip: the true unresolved edge

This note keeps the **actual ordered triple** of [CTO §1](complete-terminal-overshoot.md). It evaluates a positive bulk term and compresses its opposing term to a short band, but does not prove the sign of their difference. Neither the entire regular strip nor a Goldbach lower bound follows.

## 1. Incidences and orientation

Use even $`N`$, $`L=\log N`$, $`H=\mathfrak S(N)N/(2L^2)`$ with the full singular series, $`B=\sqrt N/L^A`$ ($`A\ge10^6`$ fixed), $`D=B/N^\delta`$, $`\sigma=\eta^{.9995}`$, $`\delta=\eta^{.999}`$, $`Y=N^\sigma`$. Limits are first $`N\to\infty`$ at fixed sufficiently small $`\eta>0`$, then $`\eta\downarrow0`$. Use

~~~math
 a=\log^2(1/\eta),\qquad T=\delta/\sigma,\qquad
  2a<T,\qquad 4a\sigma<10^{-6}.
~~~
These last two inequalities hold eventually in this order of limits. Let $`F(m)`$ indicate the original right terminal triple

~~~math
 N/2<m\le N-N/L^8,\quad m=p_1p_2p_3,\quad
 p_1<p_2<p_3\ {\rm primes},\quad \log_N p_3<.5-25/224.
~~~
In particular all slots have exponents in $`(.22,.389)`$ for large N. We may also restrict $`p_3`$ by any one terminal bin. Write $`b_F=(L/N)\sum_m F(m)\ll1`$, and $`n=N-m`$ throughout. Write $`\mathcal R(n)=\mu^2(n)1_{P^-n>Y}`$. Take exactly the following subfamily of the regular occurrences, counted **per divisor**, not per integer:

~~~math
 Z_F=\frac1H\sum_m F(m)\mathcal R(n)
     \sum_{\substack{fr\mid n,\ D<fr\le B\\ f\le Y^a,\ r\ {\rm prime}}}
                              \mu(fr).
~~~
Here $`r>N^{.49}`$, whereas every divisor of f has exponent at most $`a\sigma`$. Thus r is unique in a given divisor, the angular one-slot exclusion is automatic, and so is $`\neg\Xi(fr)`$: two small parts cannot have combined exponent $`.1`$, nor can r occur in that two-slot test. No other shape, including an unrestricted f, is included. On this subfamily the actual term $`-U(m)`$ times the signed strip has price $`2 Z_F`$ after normalization, since $`U(m)=-2F(m)`$ on the selected triples. The formula below is for $`Z_F`$ itself.

For a prime r in the band $`B/Y^{2a}<r\le B`$ let $`v_r=\log_Y(B/r)`$, $`u_r=\min(v_r,a)`$ and set

~~~math
 A_u(e)=\sum_{j\mid e,\ j\le Y^u}\mu(j).
~~~
Let $`\mathcal Z_F`$ be the following true integer sum:

~~~math
 \mathcal Z_F=\frac1H\sum_{\substack{m:\,n\text{ has exactly one}\\
                           \text{prime in }(B/Y^{2a},B]}}
       F(m)\mathcal R(n) A_{u_r}(n/r)
~~~
where r denotes that unique prime. Then

~~~math
 \boxed{\qquad Z_F=4 b_F-\mathcal Z_F+O_{\rm ls}(\eta^{.998}).\qquad}       \tag{1}
~~~
The coefficient of the negative edge on $`0\le v_r\le1`$ is exactly one. For $`v_r>1`$ it can change sign and has **not** been replaced by its independent-divisibility mean. In fact, writing $`\kappa=(1-\lambda+\lambda\log\lambda)/2=.04303566\ldots`$, $`\lambda=1/\log2`$, the absolute version of the edge, summed also over repeated band primes if present, satisfies

~~~math
 \frac1H\sum_m F(m)\mathcal R(n)
       \sum_{\substack{r\mid n,\ r\ {\rm prime}\\B/Y^{2a}<r\le B}}
          |A_{u_r}(n/r)|\ll_{\rm ls} a^{1-\kappa}.                   \tag{2}
~~~
The right side of (2) grows slowly, **not** $`o(1)`$. It does not establish a bound by $`4b_F`$, which would require genuinely sharper information.

## 2. The term away from the edge

For $`r\le B/Y^{2a}`$ all tested moduli $`d=fr`$ satisfy $`d\le B/Y^a`$. We detail the distribution input so no estimate is transferred through an unknown mask. For fixed $`\eta`$, some $`\omega>0`$ and any fixed J,

~~~math
 \sum_{\substack{q\le N^{1/2-\omega}\\(q,N)=1}}
 \left|\sum_{m\equiv N\bmod q} F(m)-
            \frac{1}{\varphi(q)}\sum_m F(m)\right|\ll_{\eta,J} N L^{-J}.  \tag{3}
~~~
One can use any fixed $`\omega>0`$. To verify it, symmetrize the three slots with factor $`1/6`$, imposing the same upper cutoff on each; a lower endpoint on the maximum uses a difference of two such tests. Repeated prime slots and multiple roots cost $`O(N^{1-.22+o(1)})`$ in the discrepancy, since their integer count is $`\ll N\sum_{p>N^{.22}}p^{-2}`$ and each actual m costs at most $`\tau(N-m)`$ across the moduli. Since all slots exceed $`N^{.22}`$, removing the unit test from the principal numerator costs $`O(N^{1-.22+o(1)})`$ in aggregate by summing reciprocal totients over multiples of each such prime.

For precision, use product boxes of multiplicative mesh $`1+L^{-C}`$ for sufficiently large fixed C. Boundary rows for the product interval are in two intervals of total length $`O(NL^{-C})`$. Their cost is negligible by Cauchy with $`\sum_{m<N}\tau(N-m)^2\ll NL^3`$ and the principal bound. Within each box use one prime slot of scale P and the other two as a single coefficient of scale $`U\asymp N/P`$, bounded by 2. The box is a product set; the pair coefficient includes its own internal cuts. Character orthogonality cancels the principal term with the unit test. For primitive conductors $`k\le L^M`$ the ordinary prime Siegel–Walfisz theorem on the single slot gives any required log saving, even omitting the $`O(L)`$ primes of q; the total inverse-totient-weighted multiplicity is $`O(L^{M+1})`$. For the larger conductors write $`q=kj`$, impose coprimality to j separately on both factors and fix j. For a conductor dyad $`k\sim K`$, Cauchy and the primitive multiplicative large sieve bound the sum by

~~~math
 \ll \frac{\sqrt{PU(P+K^2)(U+K^2)}}{K\varphi(j)}
   \ll \frac{N/K+\sqrt{NP}+\sqrt{NU}+K\sqrt N}{\varphi(j)}.
~~~
Here $`N^{.219}\le P\le N^{.39}`$ and $`K\le N^{.5-\omega}`$. Sum over j and dyads and take M sufficiently large after C. This proves (3) using only classical distribution estimates below one half.

On the far portion impose roughness of n by taking $`P^-f>Y`$ and sieving $`n/(fr)`$ through Y away from primes of N. The missing rows with $`(N,n)>1`$ have some prime factor of m dividing N, hence cost $`N^{1-.22+o(1)}`$ even with divisor multiplicities. The squarefree test on n may be restored **after** the real rough test at cost $`O(N^{1-\sigma+o(1)})`$. Split the two signs before bracketing. On the exponent intervals $`(2^{-j-1}\sigma,2^{-j}\sigma]`$ use even orders $`2\lfloor a/8\rfloor+2j`$ and the adjacent odd orders in inclusion-exclusion. Multiply upper polynomials; subtract each upper-minus-lower difference times the other uppers for a lower bound. Every auxiliary c has exponent at most $`(a/2+6)\sigma\le .75a\sigma`$, with coefficients of size $`O(1+\log L)`$; $`q=frc`$ recovers c, f and r uniquely by their prime ranges. Thus (3) applies with, for example, $`\omega=.2a\sigma`$.

In the model each eligible small prime has rate $`1/(p-1)`$. The band sums of rates are bounded and their survival products bounded below uniformly, since $`2\mid N`$; the sum of relative bracket errors is $`\ll\exp(-c_0a\log a)`$ by the elementary symmetric bound and Stirling for an absolute $`c_0>0`$. The full survival is $`\mathfrak S(N)(e^{-\gamma_E}+o_\eta(1))/(\sigma L)`$ by Mertens. Replacing $`1/\varphi(fr)`$ by $`1/(fr)`$ and restoring terms sharing primes of N gives $`o_\eta(1)`$ after normalization since all f and r primes exceed Y. The absolute reciprocal cost before the exterior $`1/\sigma`$ is $`O(a\delta)`$ by Mertens for f and the prime reciprocal bound in the translated r intervals. Consequently the normalized far portion is

~~~math
 -\frac{2 e^{-\gamma_E} b_F}{\sigma}
    \sum_{\substack{f\le Y^a\\P^-f>Y}}\frac{\mu(f)}f
                 \sum_{D/f<r\le B/Y^{2a}}\frac1r
       +O_j(\eta^j)+o_\eta(1)                                       \tag{4}
~~~
for every fixed j, with r prime. This is a signed evaluation, not the absolute estimate on the original divisor coefficients.

At fixed parameters the inner reciprocal sum tends uniformly to

~~~math
 \log\frac{1/2-2a\sigma}{1/2-\delta-\nu f}
       =2(\delta+\nu f-2a\sigma)+O(\delta^2),\qquad \nu=\log_N .
~~~
The accumulated Taylor error in (4) is $`O(a\delta^2/\sigma)=O(\eta^{.998})`$. In the coordinate $`x=\log_Y f`$ the signed reciprocal cumulative tends to Dickman's $`\varrho(x)`$, including a unit atom at zero. Indeed expand over the bounded number of prime coordinates at fixed $`\eta`$, divide by factorials, use the prime reciprocal measure $`dt/t`$ above exponent 1, and discard repeated primes. The cumulative of the convolution exponential with measure $`-1_{t\ge1}dt/t`$ is 1 on $`[0,1]`$, with derivative $`-\varrho(x-1)/x`$ thereafter. It obeys $`\varrho(x)\le1/\lfloor x\rfloor!`$ and $`\int_0^\infty\varrho=e^{\gamma_E}`$ (or take the zero limit in $`s^{-1}\exp(-\int_s^\infty e^{-t}dt/t)`$). Thus the main term of (4) is

~~~math
 -4e^{-\gamma_E} b_F\int_{[0,a]}(T+x-2a)d\varrho(x)
   =4e^{-\gamma_E} b_F
        \left(\int_0^a\varrho(x)\,dx-(T-a)\varrho(a)\right)
   =4 b_F+O_j(\eta^j).
~~~
This proves the positive term. For $`v_r<2a`$ the lower wall D is inactive, and summing all the admissible small f on the actual row gives exactly $`-A_{u_r}(n/r)`$ by $`\mu(fr)=-\mu(f)`$. The upper endpoint $`v_r=0`$ and lower strict endpoint for r are as stated.

## 3. Uniqueness on the true rows

If two distinct edge primes $`r,r'`$ divide n, write $`n=rr't`$. We have $`t\le L^{2A}Y^{4a}\le Y^{5a}`$ eventually. For each ordered choice the tested edge coefficient has magnitude at most $`\tau(t)`$ since $`r'>Y^a`$. There cannot be three such edge primes. Omit $`(m,N)>1`$ as in §2. Fix t, r and one prime $`p_3`$ of m. The prime $`r'`$ must lie in the single class $`N\overline{rt}\bmod p_3`$. For $`r'\le N/(2rt)`$ the progression parameter has length at most $`N/(2rtp_3)+1`$, with $`N/(2rtp_3)>N^{.10}`$ for nonempty choices. Both $`r'`$ and $`(N-rr't)/p_3`$ are rough through $`N^{.001}`$. On this progression sieve the two linear forms with the usual upper square of divisor length $`N^{.04}`$; the cost is

~~~math
                  \ll \mathfrak S(N)\,\frac{N}{rtp_3 L^2}.
~~~
Indeed for primes not dividing $`Nrt`$ there are two forbidden roots, one for primes of N, and the possible change at primes of rt costs $`1+o_\eta(1)`$ since they exceed Y. The local corrections are uniform; the mean log of a sieve divisor under the full product is at most $`(.002+o(1))L`$, so over half the reciprocal Selberg denominator is retained. The rounding $`N^{.08+o(1)}`$ is negligible even for each fixed triple $`r,t,p_3`$. Summation gives normalized cost

~~~math
   \ll \left(\sum_{r\ {\rm edge}}\frac1r\right)
         \left(\sum_{t\le Y^{5a},\,P^-t>Y}\frac{\tau(t)}t\right)
         \left(\sum_{N^{.22}<p_3<N^{.389}}\frac1{p_3}\right)
           \ll_{\rm ls} a^3\sigma \ll\eta^{.998}.
~~~
Thus counting only rows with a unique r in $`\mathcal Z_F`$ is justified **with the actual weights**, proving (1).

## 4. Support and absolute cost of the remaining signed variable

We give the details of (2) to distinguish a true absolute bound from an independence assumption. Work at fixed edge r, set $`u=\max(1,u_r)`$ and $`e=n/r`$. We can replace $`A_{u_r}`$ by $`A_u`$ as $`P^-(e)>Y`$. Let $`t`$ be the product of all primes of e in $`(Y,Y^u]`$. On these squarefree rows the coefficient is exactly

~~~math
                    A(t)=\sum_{j\mid t,\ j\le Y^u}\mu(j).
~~~
Put $`c=.000005`$. For $`t\le N^c`$ the number of actual reflected triples with this t is

~~~math
 \ll \frac{H}{rt\,\sigma u} \ +\ O(N^{.497}) .                         \tag{5}
~~~
In fact [the prime-edge sieve](terminal-prime-edge-sieve.md) §§2–3 applies with t as the base modulus and small-prime cutoff $`N^{\sigma u}`$ on the n side. Its proof needs only $`N^{.49997}<r\le\sqrt N`$, $`t\le N^{.00001}`$ and $`(rt,N)=1`$, not a relation between r and t. For primes of t the dual root is omitted; these primes now can lie **below** the cutoff, but the omitted local factors still cost $`1+o_\eta(1)`$ since they all exceed Y. For the other primes through $`Y^u`$, the root $`n\equiv0`$ is indeed forbidden. The per-r,t error is bounded by $`N^{.496+.00063+.0002+o(1)}`$. Even after the t weights, all (5) errors below are negligible: group the base modulus first and use at most $`N^{o(1)}`$ divisor multiplicity.

If $`t>N^c`$, a first product of its primes gives $`b\mid t`$ in $`(N^c,N^c Y^u]`$. Bound $`|A(t)|`$ by summing over its possible tested divisors $`j\le Y^u`$. Impose $`[b,j]\mid e`$ and use the same positive sieve with this base modulus $`\le N^cY^{2u}\le N^{.00001}`$ and cutoff Y (now only the original roughness is used). The reciprocal cost of these moduli with multiplicities is bounded by

~~~math
 \sum_{b,j}\frac{1}{[b,j]}
        \ll \exp\left(-\frac c{\sigma u}\right)
                        \prod_{Y<p\le Y^u}\left(1+\frac{1+2\exp(1)}p\right)
        \ll \exp\left(-\frac c{\sigma u}\right)u^{1+2\exp(1)} .
~~~
Here the b weight in Rankin's bound is $`b^{1/\log(Y^u)}`$. Thus even after multiplying by $`1/\sigma`$ and summing $`1/r`$ the omitted contribution is smaller than every fixed power of $`\eta`$ in normalized limsup.

It remains to bound the **upper model** from (5), not to assert that actual reflected rows are distributed as that model. Expand the positive harmonic sum over all squarefree t on $`(Y,Y^u]`$, without its size cutoff. Normalize the weights $`1/t`$ by $`\prod_{Y<p\le Y^u}(1+1/p)\asymp u`$. In this finite product model a prime is selected independently with probability $`1/(p+1)`$. Uniformly for $`1\le u\le a`$ at fixed $`\eta`$,

~~~math
 \Pr(A(t)\ne0)\ll u^{-2\kappa}+o_\eta(1),\qquad
 \mathbb E|A(t)|^2\ll 1+o_\eta(1).                                  \tag{6}
~~~
For the second moment, expand two divisors into their common part and the two coprime remainders. Each prime in their union costs $`1/(p+1)`$. In log coordinates to base Y the limiting expression is

~~~math
 \int_{[0,u]} \varrho(u-x)^2\,d\mathcal B_1(x),\qquad
 \mathcal B_w=\delta_0+\sum_{j\ge1}\frac{w^j}{j!}
                       (1_{x\ge1}dx/x)^{*j}.
~~~
Here the common part has positive weight, and each remainder the signed measure $`\mathcal B_{-1}`$ from §2. The replacement is uniform by the prime reciprocal theorem and bounded numbers of constrained slots (each divisor has at most $`a`$ slots); coincidences cost $`o_\eta(1)`$. For $`0<w\le1`$, the density $`D_w(x)`$ of $`\mathcal B_w`$ off its atom satisfies $`xD_w(x)=w\mathcal B_w([0,x-1])`$ for $`x>1`$, and therefore $`D_w(x)\le w x^{w-1}`$ by the unrestricted exponential series on $`[1,x]`$. This proves the second bound of (6).

For the support estimate, the empty t has probability $`O(1/u)`$. The probability that its number of prime factors exceeds $`\lambda\log u`$ is
$`\ll u^{\lambda-1-\lambda\log\lambda}=u^{-2\kappa}`$ by the $`\lambda^{\omega(t)}`$ moment. Otherwise put $`w=\lambda/2<1`$; we can majorize the rank condition by $`u^{-\lambda\log w}w^{\omega(t)}`$. Partition the least prime exponent into intervals $`[V,2V)`$ with $`V=1,2,4,\ldots\le u`$. Pair divisors by that prime. If $`A(t)\ne0`$, some divisor of t has exponent in $`(u-2V,u]`$. Count all such divisors, allowing all prime exponents on both factors in $`[V,u]`$. The divisor reciprocal sum with weight $`w^{\omega}`$ costs $`\ll (u/V)^{w-1}+o_\eta(1)`$, by the preceding density bound on the terminal interval of length 2 in base $`Y^V`$ (for $`u/V\le4`$ include the unit atom). The complementary factor costs $`\ll(u/V)^w`$ by the Euler product. After normalization the summed bound is

~~~math
 \ll u^{-1-\lambda\log w}\sum_{V\le u}(u/V)^{2w-1}+o_\eta(1)
      \ll u^{2w-2-\lambda\log w}+o_\eta(1)
      =u^{-2\kappa}+o_\eta(1)
~~~
since the V sum is dyadic and $`2w>1`$. This proves (6). It uses only bounded intervals of prime reciprocals for the distinguished divisor, not an a priori bound on the rank of an unrestricted t in the product model.

Cauchy in (6), (5), and the harmonic normalization give normalized cost $`\ll u^{-\kappa}/(\sigma r)`$ per r, up to the negligible terms already described. Summing over $`0\le v_r<2a`$ by the prime reciprocal theorem proves (2) because
$`\int_0^{2a}\max(1,\min(v,a))^{-\kappa}\,dv\ll a^{1-\kappa}`$.

Even in the model the signed mean in (6) is not identically zero: it tends to $`\varrho(u)`$. That model enters only as a positive majorant here. Establishing the required **signed** comparison on the actual unique-prime band, and treating the rest of the regular family with $`f>Y^a`$, remain separate issues.
