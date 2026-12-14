# One restoration for the outer cofactor of the regular single-prime strip

This is a transition on actual integers. Its conclusion is a signed discrepancy, **not** an estimate of that discrepancy and not a prime-pair lower bound. We use [AA](adaptive-angular-cutoff.md), [OB](terminal-one-prime-balance.md) and [SG](single-high-signed-gate.md). We specify the shortened version separately, since its subsequent estimates need no cancellation between assignments of small factors.

## 1. Parameters and the actual domain

For even $`N`$ put $`L=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2L^2)`$ with the full binary singular series. Put

~~~math
 B=\sqrt N/L^A,\quad D=B/N^\delta,\quad A\ge 10^6,\qquad
 \delta=\eta^{.999},\quad \sigma=\eta^{.9995},\quad Y=N^\sigma,
 \quad \kappa=\eta^{.99949}.
~~~
In this note

~~~math
 a=\log^2(1/\eta),\quad K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil,
 \quad g=\eta^{.20},\quad s=\eta^{.19},\quad W=N^g,\quad \zeta=ga.
~~~
All limiting estimates take $`N\to\infty`$ first at fixed sufficiently small $`\eta`$, then $`\eta\downarrow0`$. A bound on the first absolute limsup with uniform constant is denoted by $`\ll_{\rm ls}`$. Eventually $`2K+6<a,\ a\sigma<\delta`$ and $`a\sigma=o(\kappa)`$, though **not** $`\delta=o(\kappa)`$. Also $`\zeta<s/3`$. Write $`\Xi=\mathcal P_{2s}\lor\mathcal P_s^{>g}`$: the test $`\mathcal P_h`$ requires two coprime divisors of positive exponents $`u,v`$ with

~~~math
           v-u\ge h,\qquad u+v\ge.1+h,\qquad v+.6u\le.1-h ,
~~~
and a superscript $`>g`$ requires all their prime exponents above g.

Take the actual terminal triple of OB:

~~~math
 F(m)=1_{N/2<m\le N-N/L^8}\,1_{m=p_1p_2p_3,\ p_1<p_2<p_3\ {\rm prime},
                   \ \nu p_3<.5-\Gamma},\qquad \Gamma=25/224 .
~~~
Partition $`\gamma=.5-\nu p_3`$ into the AA bins $`I_i`$ of width at most $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$, starting above $`\Gamma`$, with upper ends at most $`.168`$ and each boundary assigned once. Write $`F_i=F1_{\gamma\in I_i},\ a_i=\sup I_i+10\theta`$, and take arbitrary complex $`|\epsilon_i|\le1,\ G=\sum_i\epsilon_i F_i`$. On nonempty bins eventually $`a_i<.168`$ since $`\gamma\le1/6+O(1/L)`$. Let $`n=N-m,\ \mathcal R(n)=\mu^2(n)1_{P^-n>Y}`$.

Use one of the following two conventions for the **original** quantity:

~~~math
  Z=\frac1H\sum_i\epsilon_i\sum_{m+n=N} F_i(m)\mathcal R(n)
       \sum_{\substack{D<fr\le B,\ fr\mid n,\ r\ {\rm prime}\\
                       f\ \mathrm{in\ range},\ \neg\Xi(f)}}\mu(fr).
                                                                      \tag{1}
~~~
* Short range: $`\nu f\le C=\eta^{.10}`$ for every i. The pair test is vacuous, and the one-slot absence on the regular side is automatic.
* Full regular single-high range: $`\nu f<a_i`$. For this version use $`C=.168`$ **only in (2) below**, not in (1).

Indeed $`r>N^{.33}`$ in both descriptions at large N, whereas all prime factors of f lie below $`N^{.168}`$. Thus $`r`$ is the unique large prime **of the divisor**, $`\Xi(fr)=\Xi(f)`$, and the original AA size conditions for a regular divisor with exactly one prime above $`N^{B_i}`$ hold: $`a_i<B_i<.238`$. We neither count once per integer n nor add a term for an extra choice of r in the same divisor. The signed contribution with the additional multiplier $`-U(m)`$ in the original mixed term is twice (1) for the corresponding selection of triples.

For $`q\ge1`$ write

~~~math
 \Delta_G(q)=\sum_{m}G(m)\{1_{q\mid N-m}-1_{(m,q)=1}/\varphi(q)\}.
~~~
Use the SG sieve: c is squarefree, $`P^+c\le Y`$, and contains at most $`K_j=K+2j`$ primes in $`I'_j=(Y^{2^{-j-1}},Y^{2^{-j}}]`$ for each $`j\ge0`$. In particular $`c\le Y^{2K+4}`$. We prove the following for either convention, uniformly in the phases:

~~~math
 Z=\mathcal E_C+O_{\rm ls}(\eta^{.59}),\qquad
 \mathcal E_C=-\frac1H
   \sum_{\substack{P^- f>Y,\ \nu f\le C,\ \neg\Xi(f),\ r\ {\rm prime}\\
              B/Y^a<rf\le B,\ c\ {\rm as\ above},\ (rfc,N)=1}}
         \mu(f)\mu(c)\Delta_G(rfc).                                   \tag{2}
~~~
In particular **there is no cutoff on $`rfc`$** in (2). For the short version the error is $`O_{\rm ls}(\eta^{.99})`$. The hypotheses of the next reductions apply to the whole restored expression (2); one may not restore low q again on a subsequently chosen mask.

## 2. Sieve and the scalar

We first treat both original ranges, without enlarging f. Apply SG §2 on positive parts; no change in its marked-band count is needed. To detail the bounds: removing shared factors of N on the true line costs $`N^{1-.22+o(1)}`$ before normalization since each prime factor of m exceeds $`N^{.22}`$. On the rough line, removing the condition of no square repetitions on n costs $`N^{1-\sigma+o(1)}`$. After that removal keep f squarefree. On the progression $`fr\mid n`$ with $`(fr,N)=1`$ replace roughness of $`n/(fr)`$ by the full even band product. Primes through Y dividing N are automatically absent. If at least one band is marked as an error, require $`K_j+1`$ distinct hits in each marked band, and retain no hits on unmarked bands as in SG (4). At fixed $`f,r`$ and marked product $`c'`$ the bound is

~~~math
                      \ll H\,C_1^{\#\text{marks}}/(\sigma fr c').
~~~
In SG (5) the length $`N/(fr c' p_3)>N^{.10}`$ still follows from $`fr\le B`$, $`c'\le Y^{2K+6}`$ and $`\nu p_3<.389`$; the lost roots from rf cost $`1+o_\eta(1)`$ by roughness. The harmonic costs are $`\ll 1/\sigma`$ on f by the Euler product and $`\ll_{\rm ls}\delta`$ on primes r at fixed f by Mertens, since $`\nu r>.33`$. Thus the total normalized error is

~~~math
       \ll_{\rm ls}\frac{\delta}{\sigma^2}\exp(-K\log K/2)
                  \ll\eta^2 .
~~~
All these absolute estimates use $`|G|\le F`$ with disjoint bins, not a growing factor for the number of bins.

Insert the true discrepancy and the coprime principal term. The latter may be evaluated with numerator $`\sum_m F_i(m)`$ at negligible cost: the error for each q before its reciprocal totient is $`O(N^{1-.22} L)`$; the split of q is unique and the totient sum costs a log power. The model over c is SG §3 with rates $`1/(p-1)`$ for $`p\le Y,\ p\nmid N`$, so its relative error $`O(\exp(-K\log K/2))`$ is acceptable by the same absolute bounds. As there we may restore nonunits in this reciprocal model and replace $`1/\varphi(fr)`$ by $`1/(fr)`$, at $`o_\eta(1)`$ total cost. The model to be estimated in each bin is therefore

~~~math
 -\frac{2 e^{-\gamma_E} b_i}{\sigma}
   \sum_{\substack{P^-f>Y,\ \nu f<C_i\\\neg\Xi(f)}}\frac{\mu(f)}{f}
                w(\nu f),\quad b_i=\frac L N\sum_m F_i(m),\quad
 w(x)=\int_{.5-x-\delta}^{.5-x}\frac{dt}{t},                         \tag{3}
~~~
where $`\gamma_E`$ is Euler's constant, $`C_i=a_i`$ or the short C (with its original endpoint included). This uses the uniform reciprocal prime theorem on r in the original $`D<fr\le B`$, and the $`L^{-A}`$ shifts vanish in the first limit. Both $`w`$ and its derivative are $`O(\delta)`$, and $`\sum_i b_i\ll1`$.

Here is a direct scalar estimate that does not posit any cancellation on the true reflected rows. The limiting signed reciprocal measure of Y-rough squarefree integers with Möbius weight, in the coordinate $`\nu`$, has cumulative $`\varrho(t/\sigma)`$, t nonnegative, by OB §2, including the atom at 0. In the short version partial summation bounds the sum in (3) by

~~~math
 O_{\rm ls}\!\left(\delta\{\varrho(C/\sigma)+\sigma\}\right)
             =O_{\rm ls}(\delta\sigma)
~~~
since the Dickman function $`\varrho`$ is integrable and decays at least factorially.

For the full range split $`f=j b`$, with b the entire part through W. Terms with $`\nu b>\zeta`$ are rapid even in the absolute reciprocal sum: insert $`e^{-a} b^{1/(gL)}`$ and use the Euler product over $`Y<p\le W`$, whose tilted local numerators are at most e. The other factors cost only a polynomial in $`1/\sigma`$. For $`\nu b\le\zeta`$ one has exactly

~~~math
                 \Xi(f)=\mathcal P_s^{>g}(j).                       \tag{4}
~~~
Indeed the second test ignores b, and in the first test removing all its factors shifts the two exponents down by a total $`\le\zeta<s/3`$. Both remain positive since the inequalities at $`2s`$ force $`u\ge10s,\ v\ge u+2s`$. The three inequalities now hold at s; this pays the **entire** perturbation including equality cases.

For clarity, let $`\mathcal B_h^+`$ be the limiting **unsigned** reciprocal measure on squarefree integers with all primes above $`N^h`$. On bounded exponent intervals it is

~~~math
    \delta_0+\sum_{k\ge1}\frac1{k!}(1_{x>h}\,dx/x)^{*k}.
~~~
Its density off 0 is at most $`1/h`$: multiply by x and use symmetry to get the cumulative up to $`x-h`$, bounded by $`\exp\int_h^xdu/u=x/h`$. The signed measure on b, with primes in $`(Y,W]`$, is the convolution of the signed Y-rough measure with $`\mathcal B_g^+`$; the logarithmic prime measures on $`(g,\infty)`$ cancel in their convolution exponentials. These limits follow from the reciprocal prime theorem at fixed parameters, since finitely many slots suffice on each compact range and repeated primes have negligible reciprocal square sum. Thus the limiting cumulative on b at $`t\ge0`$ is between 0 and

~~~math
           \varrho(t/\sigma)+g^{-1}\int_0^t \varrho(y/\sigma)dy
        \le \varrho(t/\sigma)+O(\sigma/g).
~~~
At fixed j with $`x=\nu j<C_i`$ integrate the b weight by parts to $`t=\min(\zeta,C_i-x)`$. Its size is $`\ll\delta(\varrho(t/\sigma)+\sigma/g)`$ using $`\int_0^\infty\varrho<\infty`$ and $`\zeta<1`$. The remaining j weight can be bounded by $`\mathcal B_g^+`$, since (4) is fixed on j. The constant $`\sigma/g`$ integrates to $`O(\sigma/g^2)`$; the translated Dickman term integrates to $`O(\sigma/g)`$ plus a rapid error, by the density bound, $`\zeta/\sigma\to\infty`$ by a positive power and $`C_i>.11`$ for the unit atom. Endpoint coincidences at positive exponents have limiting measure zero, and j-tests are finite linear cuts on prime coordinates at fixed parameters. Thus (3), summed over all i, costs

~~~math
                         \ll_{\rm ls}\delta/g^2=\eta^{.599}.
~~~

## 3. Discrepancy and one outer gate

On the full range only, enlarge f up to $`\nu f\le.168`$ **in the discrepancy**, retaining $`\neg\Xi(f)`$. The extra piece $`a_i\le\nu f\le.168`$ is negligible by [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) exactly as in AA §2. Namely the short column is the actual prime $`p_3`$ of exponent $`u=.5-\gamma`$, with residue N at parameter N, and the modulus slots are $`(r,f,c)`$. Write $`x=\nu f,\ y=\nu c`$. Then

~~~math
 \nu r\le .5-x\le u-10\theta,\quad
 2u+x+2y \le 1-2\Gamma+.168+o(1)<.946,\quad
 \tfrac7{32}+u+\nu r+5x+2y\le\tfrac7{32}+1-\Gamma+4(.168)+o(1)<1.78.
~~~
Here $`y\le(2K+4)\sigma=o(\theta)`$, and the spectral alternative is smaller. The dyadic changes are harmless. The $`\Xi`$ cut and all f-dependent weights stay on that one factor; $`D<rf\le B`$ is a product comparison between modulus variables only. The fixed-bin order and the short prime Siegel–Walfisz check, mesh errors and log losses are as in AA §2: with the other variable fixed the product walls cost $`O_\eta(L^{-P}+Y^{-1})`$ reciprocally for a mesh of relative width $`L^{-P}`$, before counting boxes. All weights are separated, and $`N\asymp m`$ allows the stated residue. A fixed number of bins at fixed $`\eta`$ is used only against arbitrary log savings.

In either version we now have the discrepancy on the common $`D<rf\le B`$. Remove $`rf\le B/Y^a`$ **once on the original G**. Every corresponding $`q=rfc`$ is at most B because $`2K+4<a`$. Each q determines c as its entire part through Y, r as its largest prime, and f as the remaining part. Hence SG (6) pays the removed range, even after summing the finitely many original bin discrepancies at fixed $`\eta`$. This proves (2), without making any removal of small q on an individual box or an artificial replacement of the true prime column. The same rule can alternatively be described as retaining $`q>B`$ first and restoring $`q\le B`$ only on $`B/Y^a<rf\le B`$.
