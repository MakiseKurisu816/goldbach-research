# A fixed-target distribution estimate for the full small-least-prime arm

This note uses the high-frequency energy argument of [BH, §§2–4](marked-beyond-half.md). No auxiliary prime is added to a left weight. The prime is a factor already present; nonlinear cuts on its **actual complementary integer** are allowed. We give the full distribution statement first, since it requires neither the Goldbach comparison nor a proposed sign for the remaining unmarked columns.

## 1. A transfer with the small prime as a free slot

Let N be a sufficiently large even integer, $`L=\log N`$, and

~~~math
          z_0=\exp(L^{.005}),\qquad s_0=.012,\qquad Q=N^{.50025}.
~~~
Take coefficients $`G(p,h)`$ for p prime, $`z_0<p\le N^{s_0}`$, $`h\ge1`$, $`ph<N,\ (ph,N)=1`$. Suppose $`P^-h>z_0`$, and for each h the weight as p increases on the admissible primes is the restriction of a step function with supremum plus total variation at most
$`C L^C\tau(h)^C`$ for a fixed C. One may include an arbitrary bounded coefficient of h, a different interval in p for **each h**, or further real step tests of the stated variation. We use zero extensions. Put

~~~math
                 G(m)=\sum_{ph=m}G(p,h).
~~~
For each fixed $`B_0`$ we have

~~~math
 \boxed{\quad
 \sum_{\substack{q\le Q\\(q,N)=1}}
   \left|\sum_{m\equiv N\ (q)}G(m)-\frac{\sum_m G(m)}{\varphi(q)}\right|
                   \ll_{B_0,C} NL^{-B_0} .\quad}                        \tag{1}
~~~
One may put $`(m,q)=1`$ in the second numerator. As elsewhere the residue is the **same N**; we do not maximize over shifted residues. Nor is any arbitrary weight on the prime as a function of h allowed. No uniformity in the size of C is asserted.

Work on $`U<p\le2U`$ with $`z_0/2\le U\le N^{s_0}`$, $`H_1=N/U`$. The $`O(L)`$ dyads are absorbed by initially asking for a larger logarithmic saving. Omit $`p\mid q`$ in the progression, automatic as $`(q,N)=1`$. At $`K=L^B`$, for a fixed B sufficiently large in terms of $`B_0,C`$, use the decomposition

~~~math
 1_{q\mid N-ph}=\frac1q\sum_{\substack{k\mid q\\k\le K}}c_k(N-ph)
                 +D_{p,q}(h),\quad
 c_k(a)=\sum_{b\bmod k}^{*}e(ba/k),\quad e(t)=e^{2\pi i t}.
~~~
We use it for $`(q,Np)=1`$, so the low modes are precisely those of BH (4). We first show for arbitrary $`|z_{p,q}|\le1`$, any such subsets and a nonnegative smooth compactly supported majorant $`\phi`$ of $`[0,1]`$,

~~~math
   \sum_{h\in\mathbb Z}\phi(h/H_1)
       \left|\sum_{p,q} z_{p,q}D_{p,q}(h)\right|^2
              \ll H_1 U^2(L^3/K+N^{-.0005}+L^2K^2/U).                   \tag{2}
~~~
The savings here need the dyads starting at $`z_0`$, not a fixed lower power of N.

## 2. Energy including subpower dyads

We supply the scale changes to BH. For the same p on the diagonal, use

~~~math
        \sum_q|D_{p,q}(h)|\le\tau(|N-ph|)+O(LK).
~~~
Here $`p\nmid N`$, so the right side is defined even on the enlarged interval. A uniform pointwise $`N^{o(1)}`$ divisor bound would **not** suffice at $`U=z_0`$. Instead for each p with $`p\nmid N`$,

~~~math
        \sum_{|h|\ll H_1}\tau(|N-ph|)^2\ll H_1 L^3.                     \tag{3}
~~~
Indeed $`\tau^2\le\tau_4`$. In an ordered factorization into four integers choose the largest, paying at most four choices. The product d of the others is $`O(N^{3/4})`$ since $`|N-ph|\ll N`$; all four are units modulo p. For the remaining integer in the prescribed residue $`\pm N\bar d\bmod p`$ the count is $`O(N/(pd)+1)`$. Sum $`\tau_3(d)`$ with this bound. This proves (3) since $`N^{3/4}L^2\ll H_1`$. Thus the diagonal costs $`O(H_1 U (L^3+L^2K^2))`$, allowed in (2).

Fix distinct primes p, v on the same dyad and set $`g=(q,q'), q=ga,\ q'=gb`$. In the product of high parts the constant term after summing h is

~~~math
       \frac{H_1\widehat\phi(0)}{qq'}
            \sum_{\substack{k\mid g\\k>K}}c_k(v-p),
~~~
as in BH (8)–(9): matched additive frequencies have common reduced denominator k, phase $`N(\bar v-\bar p)`$ up to sign, and multiplication by a unit preserves the Ramanujan sum. All other products with at least one low mode have distance from an integer at least $`1/(KQ)`$; Poisson summation makes them negligible as $`H_1/(KQ)>N^{.48}`$. The constant term summed absolutely costs $`O(H_1 U^2 L^3/K)`$ by summing $`1/q`$ on multiples of k and $`\sum_{p\ne v}(k,v-p)\ll U^2\tau(k)`$; the latter follows by expanding the gcd and counting pairs with nonzero difference.

For the nonconstant part of the full indicators, compatibility is $`g\mid v-p`$. For each such g the solutions have one class modulo $`gab`$, given by

~~~math
       ph=N-ga j,\qquad
       j\equiv N\frac{v-p}{g}\overline{va}\pmod{pb}.
~~~
Here $`(va,pb)=1`$ consists of $`(a,b)=1`$ and the separate unit restrictions. The congruence already ensures $`p\mid N-ga j`$. Thus the Poisson terms for nonzero f are

~~~math
   \frac{H_1}{gab}\widehat\phi(fH_1/(gab))
       e\left(\frac{fN}{gpab}
          -\frac{fN(v-p)}{g}\frac{\overline{va}}{pb}\right).
~~~
For dyadic upper lengths $`A_1,A_2\le2Q/g`$ of a,b, keep $`|f|\le N^{.0001}g A_1 A_2/H_1`$, with rapidly small tail. Use [Bettin–Chandee Theorem 1 (1.2)](https://arxiv.org/pdf/1502.00769#page=2) on $`va,pb`$, third length 1, parameter $`-fN(v-p)/g`$, and two-dimensional partial summation as in BH §4. The two sequence norms cost $`O(\sqrt{A_1A_2})`$. The parameter divided by $`pvA_1A_2`$ is $`O(N^{.0001})`$ in absolute value. The derivative costs on the other phase are $`O(N^{.0002})`$, the sum of Fourier prefactors costs $`O(N^{.0001})`$, and the square root in the source theorem costs $`O(N^{.00005})`$. Consequently the estimate per p,v,g and box is, for any small $`\epsilon>0`$,

~~~math
 \ll_\epsilon N^{.00035+\epsilon}\sqrt{A_1A_2}
           \big((UQ)^{.95}+(UQ)^{.875}\big)
       \ll_\epsilon N^{.9872375+\epsilon} .                          \tag{4}
~~~
Indeed $`.00035+.50025+.95(.50025+.012)=.9872375`$.
Since $`H_1\ge N^{.988}`$, this provides a fixed power saving after $`O(L^2)`$ boxes and $`\tau(|v-p|)`$ choices of g. In (2) the off-diagonal power may therefore be taken as $`N^{-.0005}`$. This proves the energy estimate with that exponent.

## 3. From the energy to the full principal term

For a fixed h on this prime dyad extend its step values to the integers between consecutive admissible primes, with zero extension outside the dyad. In the Fourier series on the cyclic group of size $`T=4\lceil U\rceil+1`$ in the p variable the coefficients are

~~~math
       O_C\!\left(\frac{L^C\tau(h)^C}{1+|j|}\right),
                \qquad |j|\le(T-1)/2 ,
~~~
by summation by parts. Thus the total contribution of the D terms to (1), after choosing a phase per q, is bounded by

~~~math
    \ll_C L^{O_C(1)}\sqrt{H_1}
          \left(H_1 U^2 (L^3/K+N^{-.0005}+L^2K^2/U)\right)^{1/2}.
~~~
Indeed the prime phase $`e(jp/T)`$ enters $`z_{p,q}`$ in (2) together with the dual phase and the restrictions on p,q. Cauchy in h uses a fixed divisor moment and the common harmonic sum of Fourier bounds costs $`O(L)`$. The cutoff $`z_0`$ dominates every fixed power of L, so this is sufficient on choosing B large enough. This is the reason arbitrary h-dependent endpoints are possible.

In the low part one may restore primes $`p\mid q`$ at rapidly small total cost. Each q loses at most $`O(L)`$ such primes, each inner sum over k is $`O(K^2/q)`$, and $`\sum_{h\le H_1}L^C\tau(h)^C\ll H_1 L^{O_C(1)}`$. For $`k\mid q,\ k\le K`$ both h and N are units at k on our support. The average of $`c_k(N-ph)`$ over unit p is

~~~math
                 \frac{c_k(N)c_k(h)}{\varphi(k)}
                    =\frac{\mu^2(k)}{\varphi(k)} .
~~~
For each h, Siegel–Walfisz in the p variable supplies this replacement in the weighted sum with error $`O_{J,B,C}(U L^{-J}\tau(h)^C)`$ for any fixed J, including restriction to $`p\nmid N`$. In detail, $`\log U\gg L^{.005}`$, so $`K\le(\log U)^{201B}`$ eventually; use the prime theorem in progressions with arbitrary fixed log saving, on whole initial segments and hence all subintervals, and sum by parts against the h-dependent step values. The omitted prime divisors of N cost at most $`O(L)`$ per such interval. This is the only ineffective estimate in this proof. Summation over h,k and q with weight $`1/q`$ is harmless.

The resulting multiplier is $`q^{-1}\sum_{k\mid q,\ k\le K}\mu^2(k)/\varphi(k)`$. Its full version is $`1/\varphi(q)`$; the omitted tail summed over q is

~~~math
        \ll L\sum_{k>K}\frac{1}{k\varphi(k)}\ll L K^{-1/2}.
~~~
Multiplying by the absolute count $`O_C(NL^{O_C(1)})`$ still gives (1). Finally every prime of m exceeds $`z_0`$, so imposing an extra unit condition in the main term costs at most $`O(L^2/z_0)`$ in reciprocal weight per m, by summing $`1/\varphi(q)`$ on multiples of each such prime. This proves both versions.

A marker of *fixed* lower exponent is enough below. The subpower endpoint and (3) are included to ensure that the result does not rely on treating a generic divisor bound $`N^{o(1)}`$ as smaller than a subpower prime.

## 4. Signed rough prefix and physical no-slot strips

The following application allows either the old fixed-parameter order of limits or the moving parameters of [MC](moving-parity-crossing.md). For clarity, work uniformly with

~~~math
  L^{-.9}\le\eta\le\eta_0,\quad
  \sigma=\eta^{.9995},\quad \xi,\xi'\in\{\eta,\sigma\},\quad
  \delta=\eta^{.999},\quad\theta=\eta^{.9}\ \text{or }\eta^{.99},
~~~
where $`\eta_0>0`$ is sufficiently small. As usual $`B=\sqrt N/L^A,\ A\ge10^6`$ fixed, $`D=B/N^\delta`$, $`J=[N/L^8,N-N/L^8]\cap\mathbb Z`$,
$`H=\mathfrak S(N)N/(2L^2)`$, with the full singular series. On J define

~~~math
 \begin{split}
 M_\xi(n)&=\mu^2(n)1_{P^-n>N^\xi}
                         \sum_{\substack{d\mid n\\d\le B}}\mu(d),
 \qquad V_\xi=M_\xi-P-S_B,\\
 \gamma(m)&=.5-\max_{d\mid m,\ d\le\sqrt N}\log_N d.
 \end{split}
~~~
Here P is the prime indicator, and $`S_B`$ denotes two distinct primes both greater than B. Retain the original bins $`I_i`$ on $`[0,.048]`$ of length at most $`\theta`$, numbering $`O(1/\theta)`$, and write

~~~math
 a_i=\sup I_i+10\theta,\qquad b=.099,\qquad
 C_{\xi,i}(n)=\mu^2(n)1_{P^-n>N^\xi}
     \sum_{\substack{D<d\le B,\ d\mid n\\
          \text{no divisor of }d\text{ in }[N^{a_i},N^b]}}\mu(d).
~~~
Only bins meeting $`[0,.007]`$ are needed. This is the original low-gap strip on the indicated roughness support, **including** the empty-small-part cases. We require $`\max a_i<b/2`$ only on these bins.

For any nonnegative column $`G_i(m)`$ from §1 supported on J, with $`\|G_i\|_{\mathrm{av}}=(L/N)\sum_m G_i(m)`$, we have for every fixed j and K

~~~math
 \begin{split}
  H^{-1}\left|\sum_{m+n=N}G_i(m)M_\xi(n)\right|
     &\ll_j \eta^j \|G_i\|_{\mathrm{av}}+O_{K,C}(L^{-K}),\\
  H^{-1}\left|\sum_{m+n=N}G_i(m)C_{\xi,i}(n)\right|
     &\ll \delta\|G_i\|_{\mathrm{av}}+O_{K,C}(L^{-K}),\\
  H^{-1}\sum_{m+n=N}G_i(m)S_B(n)
     &\ll_A (\log L/L)\|G_i\|_{\mathrm{av}}+O_{K,C}(L^{-K}).          \tag{5}
 \end{split}
~~~
In these formulas the step variation hypotheses are imposed on nonnegative individual weights $`G_i(p,h)`$. The cofactor may be restricted to any subset of integers, so absolute values may later be taken on the **outside of the sum over p for each h**. This does not cost the number of h.

For the first two estimates we may drop nonsquarefree exceptions after the actual rough test: $`O(N/N^\xi)`$ integers have a repeated prime above $`N^\xi`$; fixed divisor moments and Cauchy pay any log saving. In the divisor expansions retain $`P^-d>N^\xi,\ (d,N)=1`$, the latter automatic since $`(m,N)=1`$. Split the two signs of d. Sieve $`n/d`$ through $`N^\xi`$ away from primes of N, using auxiliary divisors $`c\le N^{.0001}`$. The tested modulus is $`dc`$ with $`(d,c)=1`$; its parts are uniquely recoverable by the prime cutoff. Thus (1) applies to all progressions together with any prescribed log saving. The principal density contributes $`1/\varphi(d)`$ and has local sieve rates $`1/(p-1)`$ for $`p\le N^\xi,\ p\nmid N`$.

Here are details ensuring uniformity. In exponent bands $`(2^{-j'-1}\xi,2^{-j'}\xi]`$, take even orders $`2\lfloor10^{-6}/\xi\rfloor+2j'`$ and the next odd orders in inclusion-exclusion. Within each band the sum of rates is bounded absolutely, and survival is bounded below by a positive absolute constant, using that $`2\mid N`$. The product of all upper bounds and the product minus the sum of the upper-minus-lower differences times the other upper bounds give two brackets by telescoping. Their model relative errors are $`O(\exp(-c_1/\xi))`$ for an absolute $`c_1>0`$ by summing $`O(C_1^{k+1}/(k+1)!)`$ at the displayed even orders k. The total auxiliary exponent is at most $`4\cdot10^{-6}+6\xi<.0001`$. The coefficients in these brackets are at most $`O(1+\log L)`$, the number of nonempty bands. This is a cost only in the log-saving step. The survival is

~~~math
     \mathfrak S(N)V_0(N^\xi)(1+O(L/N^\xi)),
          \qquad V_0(z)=\prod_{p\le z}(1-1/p).
~~~
Restoring the d sharing primes with N in the principal term and replacing $`1/\varphi(d)`$ by $`1/d`$ cost rapidly small errors since the prime factors of d exceed $`N^\xi`$. The total absolute harmonic d cost is $`O(1/\xi)`$ by Mertens. It remains, with outside multiplier $`2L V_0(N^\xi)\|G_i\|_{\mathrm{av}}\ll \|G_i\|_{\mathrm{av}}/\xi`$, to bound the **signed** reciprocal d sums. The bracket errors after this multiplier are smaller than $`O_j(\eta^j\|G_i\|_{\mathrm{av}})`$ for every j.

The following elementary reciprocal replacement works uniformly here. On scale $`v=\log_{N^\xi}t`$, the reciprocal measures of squarefree $`N^\xi`$-rough t with weights $`z^{\omega(t)}`$, $`|z|\le1.5`$, equal on interval tests

~~~math
       \mathcal B_z=\delta_0+\sum_{r\ge1}\frac{z^r}{r!}
                         (1_{v\ge1}\,dv/v)^{*r}
~~~
up to $`O_K(L^{-K})`$ for every K on $`0\le v\le1/\xi`$. This also holds on a bounded number of joint affine comparisons for up to four pairwise coprime slots. Indeed [Rough §2](marked-rough-least.md) applies with lower prime cutoff $`N^\xi`$, whether or not it is itself prime: the ordered prime measures may be replaced one coordinate at a time by PNT at cost $`O(\xi^{-6}e^{-c\sqrt{\xi L}})`$, and repeated primes at $`O(\xi^{-6}/N^\xi)`$ by the exponential series. Both are rapid. The cumulative of $`\mathcal B_{-1}`$ is the Dickman function $`\rho`$, with $`0\le\rho(v)\le1/\lfloor v\rfloor!`$ and $`\rho=1`$ through 1. In particular the entire signed reciprocal prefix for $`M_\xi`$ is $`O_j(\eta^j)+O_K(L^{-K})`$ for every j,K.

For the strip write $`d=tR`$ with t the full part through $`N^b`$. No divisor in the specified interval is equivalent to $`t<N^{a_i}`$, by greedy crossing since $`2a_i<b`$; any accepted t automatically has no larger prime. Let $`D_b(y)`$ be the signed cumulative $`\mathcal B_{-1}([0,y/b])=\rho(y/b)`$ at cutoff b. Put $`s=\log_N B`$ and $`f(v)=D_b(s-v)-D_b(s-\delta-v)`$. For $`0\le v\le a_i`$ all arguments lie in $`[.47,.51]`$, so $`\|f\|_\infty+\|f'\|_\infty\ll\delta`$ by the Dickman differential equation, also across the fifth-prime threshold. The signed strip sum is consequently

~~~math
      \int_{[0,a_i)} f(v)\,d\rho(v/\xi)+O_K(L^{-K})
        \ll \delta\big(\rho(a_i/\xi)+\xi\big)+O_K(L^{-K})
        \ll \delta\,\xi+O_K(L^{-K}) .
~~~
The measure includes the unit atom at zero. Here $`\int_0^\infty\rho(v)\,dv<\infty`$, and $`a_i\ge10\theta`$ gives $`\rho(a_i/\xi)\ll (\xi/\theta)^{200}\ll\xi`$, even for $`\theta=\eta^{.99}`$. These estimates prove the first two lines of (5), without assuming the divisors all have one sign.

Finally upper-bound $`S_B`$ by selecting its smaller prime in $`(B,\sqrt N]`$, sieving the other factor only to $`N^{10^{-8}}`$. For the first sieve the same grouped upper brackets with that fixed exponent give bounded relative cost. This smaller prime and each auxiliary divisor are recovered uniquely, and (1) again gives the full principal term with arbitrary log saving. The harmonic cost of the prime is $`O_A(\log L/L)`$ by a dyadic prime upper bound, yielding the last estimate in (5).

## 5. The genuine nonlinear arm with no extra marker

Put

~~~math
 \beta_0=1/\log 2,\qquad
 \kappa=(1-\beta_0+\beta_0\log\beta_0)/2=.04303566\ldots.
~~~
We use m on either fixed strict half of J and n on the other. Let $`G(m)`$ be either sign magnitude of $`V_{\xi'}(m)`$ restricted to

~~~math
                 N^{\xi'}<p=P^-m\le N^{s_0},\qquad h=m/p .             \tag{6}
~~~
In particular this includes the entire corresponding part of the actual left negative column $`T_Y=(-V_\sigma)_+`$ on the left, the positive left column, and both signs on the right. We may additionally restrict p to a different interval for each h, or take an arbitrary subset of the complementary integers h. No new marker is inserted. The following statements, with the same $`\eta`$ in all parameters of §4, hold **simultaneously in the sense of a common upper bound for the indicated choices**.

For each h and bin i let $`\sum_p^*`$ mean exactly the primes in (6) with $`m=ph`$ in the chosen half, $`n=N-ph`$, and $`\gamma(ph)\in I_i`$. Then

~~~math
 \boxed{\begin{aligned}
 H^{-1}\sum_{h,i}\sup_{\mathcal I}
       \left|\sum_{p\in\mathcal I}^* G(ph)M_\xi(n)\right|
      &\ll_j \eta^j &&(\text{every fixed }j>0),\\
 H^{-1}\sum_{h,i}\sup_{\mathcal I}
       \left|\sum_{p\in\mathcal I}^* G(ph)
                    \big(P(n)+V_\xi(n)-C_{\xi,i}(n)\big)\right|
      &\ll_A \eta^{\kappa-.001}.
 \end{aligned}}                                                        \tag{7}
~~~
The supremum is over prime intervals, separately for each h,i. The second bound also holds for $`C_{\xi,i}`$ alone or with this term omitted. This is an estimate for the **directed** term: the strip is evaluated at n using the true gap of m, not the reverse. In particular one does not delete the transpose $`C(m;n)`$ on the strength of (7) when its other arm has no such prime.

Here is the verification. On (6) the row is neither prime nor balanced semiprime. For squarefree m, the exact expression is

~~~math
   M_{\xi'}(ph)=\sum_{a\mid h,\ a\le B}\mu(a)
                         -\sum_{a\mid h,\ ap\le B}\mu(a).             \tag{8}
~~~
A nonzero row requires $`a\mid h,\ B/p<a\le B`$. If $`ap\le\sqrt N`$, its gap is at most $`A\log L/L`$. Otherwise a and $`m/(ap)`$ are both at most $`\sqrt N`$, and their product is $`m/p`$; hence $`2\gamma(m)\le\log_Np+8\log L/L`$. Thus all nonzero rows fit the bins meeting $`[0,.007]`$. For fixed h require $`\mu^2(h)=1`$ and $`p<P^-h`$. Formula (8) changes only at $`\tau(h)`$ possible walls, and either magnitude has supremum $`\le2\tau(h)`$. The gap test can be made by asking whether a divisor of h or p times a divisor of h lies in either of two intervals next to $`\sqrt N`$; membership in a fixed bin therefore adds $`O(\tau(h))`$ walls. Every test in (7), including the separate interval choice, has polynomial divisor variation as required in §1. A failure of $`(m,N)=1`$ on these rough rows costs $`O(NL/N^{\xi'})`$ integers before divisor moments, hence a rapid error for (7). There is exactly one least prime.

We record the uniform mass bound used to sum (5):

~~~math
                   \frac LN\sum_m G(m)\ll (\xi')^{-1+\kappa}.          \tag{9}
~~~
To justify this uniformly, set $`R=1/\xi'`$. For squarefree integers up to $`X\ge N^{.25}`$ rough through $`N^v`$, the weighted count with $`w^{\omega(t)}`$ is $`\ll_w Xv^{-w}/L`$ for fixed $`w>0`$ and $`\xi'\le v\le1`$. Weight by $`\log t`$ on $`t>\sqrt X`$, extract a prime and use Chebyshev with the reciprocal Euler product on the remaining part; the smaller t are absorbed by the ordinary divisor bound. For rank $`>\beta_0\log R`$ take $`w=\beta_0`$ to bound the support by $`O((N/L)R^{1-2\kappa})`$. Otherwise split the least prime exponent into dyads $`(v,2v]`$ starting at $`\xi'`$ up to $`s_0`$. The witness a in (8) lies in $`(B/N^{2v},B]`$. Write $`m=a b'`$ and use $`w=\beta_0/2<1`$. The indicator of low rank is at most $`R^{-\beta_0\log w} w^{\omega(a)}w^{\omega(b')}`$; both factors are $`N^v`$-rough. The reciprocal sum on a is $`O(v^{1-w})`$ by the count just proved on $`O(1+vL)`$ dyads, since $`vL\ge L^{.1}`$. The count of $`b'`$ is $`\ll N v^{-w}/(a L)`$. Summation over v therefore costs $`\ll (N/L)R^{2w-1-\beta_0\log w}=(N/L)R^{1-2\kappa}`$.

For the second moment use the **original** cutoff B. On an m dyad intersected with J, expand the two divisors as $`d a,d b'`$, with gcd d, writing $`m=dab'c`$. All four factors are pairwise coprime squarefree and $`N^{\xi'}`$-rough, with sign $`\mu(a)\mu(b')`$. Necessarily $`c>1`$ because $`m>B^2`$. Use (as in Rough §3) log coordinates to base $`N^{\xi'}`$, $`t=\log_{N^{\xi'}}m`$, $`s=\log_{N^{\xi'}} B`$, and $`x,y,z`$ for the exponents of $`d,a,b'`$. In the reciprocal second moment the replacement from §4 gives

~~~math
 \int_{t\in I}\int_{[0,s]} d\mathcal B_1(x)
       \int_{[0,s-x]^2}\omega(t-x-y-z)\,d\mathcal B_{-1}(y)d\mathcal B_{-1}(z)\,dt
                 +O_K(L^{-K}),
~~~
where $`I`$ is the log interval of the dyad, $`\omega`$ is the density of $`\mathcal B_1`$ off the atom, and the omitted atom of c is impossible. Now $`t-x-y-z\ge x+t-2s>x`$. By Rough (5), the density differs from its limiting constant by $`O(1/\lfloor x\rfloor!)`$ on this range, taking the trivial bound at $`x<1`$. This error integrates to $`O(1)`$ over x since $`\|\mathcal B_{-1}\|_{\rm TV}\le2`$. The constant term contributes a multiple of $`\rho(s-x)^2`$, likewise of bounded integral against $`\mathcal B_1`$. Therefore the dyadic reciprocal second moment is $`O(1/(\xi' L))`$ uniformly. Undoing the reciprocal weight and summing dyads bounds the full second moment by $`O(NR/L)`$. Cauchy with the preceding support estimate proves (9).

Finally choose the optimizing intervals and the signs of their inner sums separately for each h,i. Split the signs by restricting h for each bin. Apply (5) to the resulting nonnegative weights. Their **total** mass, not their per-bin bound, is bounded by (9); the number of bins only multiplies errors with arbitrary log saving. This gives the first line of (7) by taking sufficiently many powers in (5). For the strip and balanced semiprime the total cost is

~~~math
          \ll_A(\delta+\log L/L)(\xi')^{-1+\kappa}
                \ll_A\eta^{\kappa-.001},
~~~
as $`\xi'\ge\eta`$ and $`\eta\ge L^{-.9}`$. Since $`P+V_\xi=M_\xi-S_B`$, this proves the second line.

For the same orientation, choosing $`\xi=\xi'=\sigma`$ gives the original doubly rough product on its small-least-prime testing side. If that side is the left positive part, the sum of $`U(m)(U(n)-C(n;m))`$ on these rows equals **minus** its own prime payment up to the error in (7), since the right U is V. The other term $`-C(m;n)U(n)`$ remains separate. Reversing orientation does **not** make a left positive part equal to V; the missing negative part must be accounted for in that direction. Neither (7) nor its corollary gives a sign for the full product.
