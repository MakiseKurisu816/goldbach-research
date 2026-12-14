# Joint erasure beyond the physical strip width, on both nonempty small parts

This is an estimate on the **actual** doubly rough remainder of [WP, two-sided profile erasure, (3)](two-sided-profile-erasure.md). We use [LS](least-slot-wide-transfer.md) and [JS](joint-small-part-transfer.md). The two small parts are both nonempty. We estimate three products separately and keep both integer labels simultaneously, even before any cancellation between the three products.

## 1. Which original terms are being removed?

Let $`N`$ be even, $`L=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2L^2)`$ with the full binary singular series, $`J=[N/L^8,N-N/L^8]`$ on integers, and $`m+n=N,\ m<N/2<n,\ m,n\in J`$. Use the original

~~~math
 \begin{gathered}
  B=\sqrt N/L^A,\ A\ge10^6\text{ fixed},\qquad
  \sigma=\eta^{.9995},\quad Y=N^\sigma,\quad
  \delta=\eta^{.999},\quad D=B/N^\delta,\qquad
  \theta=\eta^{.9}\text{ or }\eta^{.99}.
 \end{gathered}
~~~
For this note, in place of JS's $`(\eta^{.998},\eta^{.995})`$, use the **new** parameters

~~~math
  \rho=\eta^{.9988},\qquad \epsilon=\eta^{.9987},\qquad
  \beta=32\epsilon,\qquad \chi=\eta^{.995},\qquad Z=N^\rho .
~~~
Thus $`\sigma<\delta<\rho<\epsilon<\beta<\chi<\theta`$ for sufficiently small $`\eta`$. In particular the new small part reaches beyond $`N^\delta=B/D`$, not just beyond Y. The estimates below are uniform for $`L^{-.9}\le\eta\le\eta_0`$, with $`\eta_0`$ sufficiently small; we use them in WP's iterated order of limits.

Put

~~~math
  s(t)=\prod_{\substack{p\mid t\\p\le Z}}p,\qquad
  M(t)=\mu^2(t)1_{P^-t>Y}\sum_{d\mid t,\ d\le B}\mu(d),\qquad
  C(t)=\mu^2(t)1_{P^-t>Y}
      \sum_{\substack{d\mid t,\ D<d\le B\\
           d\text{ has no divisor in }[N^{11\theta},N^{.099}]}}\mu(d).
~~~
Throughout this proof a letter p in a prime product is prime. On WP's remaining $`P^-(mn)>Y`$ rows these are exactly its physical prefix and first-bin strip, respectively. Define

~~~math
    {\cal R}=\{(m,n)\text{ as above}: P^-(mn)>Y,\ s(m)>1,\ s(n)>1\}.
~~~
Nonsquarefree endpoints give zero in the products in question. On $`{\cal R}`$ neither endpoint can be prime or a balanced squarefree semiprime (both factors above B), since $`Z<B<N/L^8`$. In particular there is no left prime payment on this intersection. The right column $`U(n)`$ equals $`M(n)`$ and the left $`U(m)=M(m)_+`$. If either of these columns at t is nonzero, pairing divisors by its least prime p gives a divisor $`d\mid t/p`$ with $`B/p<d\le B`$. Hence the actual gap

~~~math
      \gamma(t)=.5-\max_{d\mid t,\ d\le\sqrt N}\nu d
                     \le\rho+A\log L/L<\theta .
~~~
Whenever the opposite strip is multiplied by this column the strip is therefore exactly the first-bin C, without any extra pair exclusion. If the multiplying column vanishes the choice of strip is immaterial. Consequently, **pointwise on this intersection only**, the three terms of WP are

~~~math
      {\cal J}(m,n)=
       M(m)_+ M(n)- C(m)M(n)- M(m)_+ C(n).                           \tag{1}
~~~
In particular the right column has not been replaced by its positive part.

Let $`\kappa=.0430356660\ldots`$ be as in LS, and put

~~~math
    \lambda=2(.9987)-.9995(2-\kappa)=.0414141481\ldots
                                              >\kappa-.002 .
~~~
For each of the three **unsigned choices of pair of columns**
$`(F,G)=(M_+,M),(C,M),(M_+,C)`$, keeping the signs inside the columns, we prove

~~~math
 \boxed{\quad
 \frac1H\sum_{s_1,s_2>1}
   \left|\sum_{\substack{(m,n)\in{\cal R}\\s(m)=s_1,\ s(n)=s_2}}
                          F(m)G(n)\right|\ll_A\eta^\lambda .
       \quad}                                                        \tag{2}
~~~
The statement holds also with $`M_+`$ replaced by $`M_-`$ or M in the listed choices. It follows that one can delete this entire intersection, or any union of these exact label pairs, at smaller order than the error of WP (3). This does **not** delete either singly nonempty part.

## 2. The exceptional rows with no intermediate prime

Call a prime intermediate when $`N^\beta<p\le N^{.012}`$. We first pay absolutely for the part of (2) where m has no intermediate prime. In this paragraph write

~~~math
       m=fR,\qquad f=\prod_{\substack{p\mid m\\ p\le N^\beta}}p,
           \quad P^-R>N^{.012},\qquad
            p=P^-f=P^-m\le Z.
~~~
Only squarefree m are used, so this is an identity and $`f>1`$. Discard $`f>N^\chi`$ at absolute cost $`O_j(\eta^j H)`$ for every j by JS (5), now with upper prime exponent $`\beta`$, crossing at $`\chi`$, and initial roughness $`\sigma`$. Indeed an initial divisor crosses into $`(N^\chi,N^{\chi+\beta}]`$; exactly the same short-divisor upper bounds for $`\tau(m)\tau(n)`$ and the two-root sieve give $`O(\eta^{-C_1}e^{-\chi/\beta}H)`$ plus a fixed power saving. The exponent ratio $`\chi/\beta=\eta^{-.0037}/32`$ tends to infinity by a power. Common-prime exceptions with N cost a rapid error on the actual doubly rough rows, since some prime of N above Y then divides m.

For $`f\le N^\chi`$, let $`x\mid f/p`$ and $`a\mid R`$, allowing the unit in both choices. For $`E=B,D`$ write

~~~math
           I_E(p,x)=\left(\frac E{px},\,\frac E{x}\right].
~~~
Inside M the pair $`xa,pxa`$ contributes **exactly**

~~~math
                 \mu(x)\mu(a)1_{a\in I_B(p,x)} .
~~~
Inside C both choices have precisely the same no-slot test, namely $`P^-a>N^{.099}`$. Indeed all divisors of $`px`$ are $`\le N^\chi<N^{11\theta}`$; any prime of a in $`(N^{.012},N^{.099}]`$ is itself forbidden, since $`11\theta<.012`$, while in its absence any nontrivial a-factor exceeds the whole forbidden interval. This includes $`a=1`$, which cannot meet either $`I_E`$, and $`x=1`$, which is not dropped. Thus the exact pair inside C contributes

~~~math
       \mu(x)\mu(a)1_{P^-a>N^{.099}}
          \left(1_{a\in I_B(p,x)}-1_{a\in I_D(p,x)}\right).           \tag{3}
~~~
The subtraction is essential at the lower physical endpoint. In particular both $`|M(m)|`$ and $`|C(m)|`$ are bounded by the **sum** of the two unsigned occurrence counts from these intervals. We pay width $`\nu p`$, not $`\nu f`$.

For the opposite factor use the nonnegative majorant

~~~math
     K(n)=1_{Y<P^-n\le Z,\ n\in J_+}
                       \big(|M(n)|+|C(n)|\big),\qquad J_+=J\cap(N/2,N).
~~~
It satisfies the ordinary LS (1) hypotheses with its own **least** prime free, after imposing $`(n,N)=1`$. Indeed the variation of M is given by LS (8); as that prime varies, each potential strip divisor and each of its sub-divisors has at most a bounded number of endpoints, hence the step cost for C is polynomial in the divisor count of its cofactor. Its normalized mass is

~~~math
                b_K=(L/N)\sum_n K(n)\ll\sigma^{-1+\kappa}.           \tag{4}
~~~
For M this is LS (9). For C, every counted divisor has the form $`tQ_1`$, with $`t<N^{11\theta}`$ the full part through $`N^{.099}`$, by greedy crossing since $`22\theta<.099`$. Its reciprocal cost is

~~~math
       \ll (1+\theta/\sigma)(\delta+1/L).
~~~
Indeed sum t by the rough Euler product and $`Q_1`$ on the translated dyads by the upper sieve for $`N^{.099}`$-rough integers, each dyad costing $`O(1/L)`$. One may sieve to a smaller fixed exponent for this upper bound. The remaining cofactor $`n/(tQ_1)`$ is Y-rough and of scale at most $`N/(tQ_1)`$, so its count is $`O(N/(tQ_1\sigma L))`$. Thus C costs at most $`O(\delta\theta/\sigma^2)`$ in normalized mass, smaller than (4).

For fixed f,x and a from either interval in (3), keep $`P^-a>N^{.012}`$ and impose $`fa\mid m=N-n`$. Sieve $`m/(fa)`$ only to $`N^{10^{-8}}`$, which is legitimate for a positive upper bound since $`P^-(R/a)>N^{.012}`$. The upper grouped bracket of LS §4 has auxiliary $`c\le N^{.0001}`$ and model survival $`O(\mathfrak S(N)/L)`$. We omit primes of N. A prime of $`fa`$ in the sieve has rate $`1/p`$ instead of $`1/(p-1)`$, changing the product by $`1+o(1)`$ since $`P^-(fa)>Y`$; the modulus is $`fac`$ also in case of overlap. Its size is at most $`BN^{\chi+.0001}<N^{.50025}`$, and each modulus has at most a fixed divisor-power number of representations by $`f,a,c,x`$. Here and below all displayed constants may depend on the fixed numerical sieve exponents. Applying LS (1) with K as the column, these multiplicities are admissible: truncate $`\tau(q)>L^T`$ first as in JS §2, using $`\sum_n\tau(n)^C\tau(N-n)^C\ll_C NL^{O_C(1)}`$ on the true side and the reciprocal totient sum on the model side. Thus, up to any log saving, the normalized cost is

~~~math
 \ll b_K
    \sum_{\substack{f\ {\rm squarefree},\ P^+f\le N^\beta\\
                   Y<p=P^-f\le Z,\ f\le N^\chi}}
        \frac1f\sum_{x\mid f/p}
          \sum_{E=B,D}\ \sum_{\substack{a\in I_E(p,x)\\P^-a>N^{.012}}}
                    \frac1a .                                       \tag{5}
~~~
All these intervals are at scale $`>N^{.48}`$; splitting into $`O(1+(\nu p)L)`$ dyads with reciprocal cost $`O(1/L)`$ bounds the inner sum by $`O(\nu p)`$. Finally

~~~math
 \begin{split}
    \sum_f\frac{\tau(f/p)\nu p}{f}
     &\le \sum_{Y<p\le Z}\frac{\nu p}{p}
                    \prod_{p<r\le N^\beta}(1+2/r)\\
     &\ll\beta^2\sum_{Y<p\le Z}\frac1{p\nu p}
       \ll \beta^2/\sigma .
 \end{split}                                                        \tag{6}
~~~
Use Mertens, then dyadic intervals for $`\nu p`$. Combining (4)–(6) gives $`O(\beta^2\sigma^{-2+\kappa})=O(\eta^\lambda)`$. As this estimate is absolute it already applies on every pair of labels in aggregate.

## 3. A prime slot that need not be the smallest

We require JS (2) with its independent test for each $`s\le N^\epsilon`$, but with $`P^-h>Y`$ in place of $`P^-h>N^\beta`$ for the coefficient $`G_s(p,h)`$. The free prime here still has $`N^\beta<p\le N^{.012}`$. We justify this change and the new exponents.

In JS §2 the high-mode step does not use a unit test on h at the small denominators. With $`K_0=N^{\beta/4}`$, the lower endpoint still has $`\beta L\ge32L^{.10117}`$; the count $`N^\epsilon=N^{\beta/32}`$ is absorbed as there. The low-mode argument uses ordinary prime Bombieri–Vinogradov at dyad length $`U\ge N^\beta/2`$ and $`K_0\le U^{.3}`$, hence the same arbitrary log savings apply. In its Ramanujan expansion, if $`d\mid k\mid q,\ (q,N)=1`$ but $`(h,d)>1`$, the actual indicator $`d\mid N-ph`$ is zero. One must pay for its **unrestricted** model $`1/\varphi(d)`$. By the divisor summations of JS §2, for a given h the extra cost is at most

~~~math
    U L^{O(1)}\tau(h)^{O(1)}
       \sum_{\substack{d\le K_0\\(h,d)>1}}
                         \frac{\tau(d)^{O(1)}}{\varphi(d)}
             \ll \frac{U L^{O(1)}\tau(h)^{O(1)}}{Y}.
~~~
Indeed every such d is a multiple of a prime of h above Y and each harmonic totient sum on these multiples saves its reciprocal up to log powers. Even after summing h this is rapid. No unit restriction on h at q remains in the model. This proves JS (2) with the weaker roughness just stated.

We record the exact consequence needed here. With $`F_i(p,h)`$ any of the nonnegative test weights of polynomial divisor variation allowed in that argument, normalized total mass $`b=(L/N)\sum_{i,p,h}F_i(p,h)`$, and $`p,h`$ as above, the conclusion of JS §§3–4 on **nonempty** opposite profiles is

~~~math
 \begin{split}
 \frac1H\sum_{h,i,s>1}^{\dagger}
       \sup_{\mathcal I}
        \left|\sum_{\substack{p\in\mathcal I\\s(N-ph)=s}}
                     F_i(p,h)M(N-ph)\right|
        &\ll_j \eta^j ,\\
 \frac1H\sum_{h,i,s>1}^{\dagger}
       \sup_{\mathcal I}
        \left|\sum_{\substack{p\in\mathcal I\\s(N-ph)=s}}
                     F_i(p,h)C(N-ph)\right|
        &\ll \delta\rho\, b+O_j(\eta^j).                            \tag{7}
 \end{split}
~~~
Here $`\dagger`$ means sum over all h and tests i, with **only s** restricted to $`s>1`$. We use only a fixed finite number of i, each occupying squarefree true rows with at most one representation per m, values bounded by $`O(\tau(m))`$, supported in the original halves and with $`b\ll\sigma^{-2}`$. In (7) the first-bin threshold $`11\theta`$ is used irrespective of i.

To verify the extension, the tail in JS (5) uses only the just stated absolute bounds on actual rows, and $`\epsilon/\rho=\eta^{-.0001}`$ is a power. For the truncated profiles use exactly JS (6): $`n=s d v,\ P^-(dv)>Z,\ x\mid s,\ xd`$ the physical tested divisor. Thus **all** primes in the small window outside s are forbidden, and the sieve modulus is $`sdc`$ even if $`c,s`$ overlap. The modified JS (2) just proved gives the same rapid discrepancy errors. JS (7) and its signed scalar proof apply since $`\epsilon=o(\theta)`$ and $`11\theta-\nu x\ge10\theta`$. In particular the full prefix is superpower-small, and in JS (9) the one-prime first difference suffices for rank one, two differences for ranks at least two: $`\rho(\rho/\sigma)^2\ll1`$. The leading strip cost is therefore $`\ll\delta\rho\, b`$. As in JS it is b, not a sum of this mass repeated for all opposite s. These arguments prove (7) with the new parameters.

## 4. Actual joint labels on the remaining rows

If m has intermediate primes, select as p its **largest** intermediate prime, writing $`m=ph`$. On squarefree rows the conditions for fixed h are $`p\nmid h`$ and p larger than each intermediate prime of h. These are an interval restriction and at most $`\omega(h)`$ isolated exceptions, even if h has much larger primes or smaller primes. There is exactly one selection. Crucially

~~~math
                           s(m)=s(h),
~~~
since $`\beta>\rho`$. The test $`s(m)>1`$ and the first phase label are consequently functions of h alone.

For the first and third products of (2) use $`F_i(p,h)=M(ph)_+`$ on these exact rows; the negative-part version is identical. The two divisor lists of LS (8) still apply since they require only $`p\nmid h`$, not that p be the smallest. For the second product use the two sign magnitudes of $`C(ph)`$ as separate tests. For each divisor $`d\mid h`$ there are two candidate strip divisors $`d,pd`$; an endpoint for a divisor or a sub-divisor involving p is a threshold on p at fixed h. Hence the full step variation is $`O(\tau(h)^{O(1)})`$, also after all selection, half-interval, squarefree and sign conditions. For $`(ph,N)>1`$ the already noted rapid absolute exceptional estimate applies. All tests have $`b\ll\sigma^{-1+\kappa}`$ by LS (9) and the strip mass argument in (4), which did not require a specific upper bound on the least prime for C. For M one may use LS (9) directly as $`P^-m\le Z<N^{.012}`$.

Apply the first line of (7) to the first and second products, and the second line to the third. Summing the h bins with $`s(h)=s_1`$ by the triangle inequality costs no multiplicity. The bounds are superpower for the first two products on these rows and $`O(\delta\rho\sigma^{-1+\kappa})`$ for the third, smaller than $`O(\eta^\lambda)`$. This also shows that on the intermediate-prime portion the outside absolute values can retain **h itself**, with a separate interval in its selected p for every pair $`h,s(n)`$. No such restriction was needed on the exceptional portion, which was paid in absolute value row by row.

Together with §2 this proves (2). To state its precise use in WP, if $`{\cal D}`$ is the original set of strict-half pairs with $`P^-(mn)>Y`$, its (3) becomes

~~~math
        g(N)/2=[T_Y,P]+\sum_{(m,n)\in{\cal D}\setminus{\cal R}}
                    {\cal J}(m,n)
                +O_{\rm ls}(\eta^{\kappa-.002}H),
~~~
where $`T_Y`$ is the **magnitude** of the original Y-rough negative left part. The displayed error is WP's; the smaller new error has been absorbed. On the complement the original gap-dependent strips, not automatically C, must still be used. This estimate leaves the prime payment and every singly nonempty profile for a separate argument.
