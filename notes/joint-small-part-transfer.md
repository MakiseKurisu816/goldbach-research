# Two simultaneous integer labels: the true complement and the entire opposite small part

Use [the small-least-prime transfer](least-slot-wide-transfer.md) (**LS**). We keep the **integer** $`h=m/P^-m`$ on one side and the **entire** small-prime part $`s`$ of $`n=N-m`$ on the other. A phase may depend on the ordered pair $`(h,s)`$, the gap bin, and even a separately selected interval of the remaining prime. In particular this is not the result of summing a uniform error separately for every value of s. We do not obtain an estimate with a phase depending arbitrarily on that prime itself.

## 1. Statement

Let $`L=\log N,\ N`$ even, $`B=\sqrt N/L^A,\ A\ge10^6`$ fixed, $`H=\mathfrak S(N)N/(2L^2)`$, $`J=[N/L^8,N-N/L^8]`$ on the integers. Work uniformly with

~~~math
 L^{-.9}\le\eta\le\eta_0,\qquad \delta=\eta^{.999},\quad
 \sigma=\eta^{.9995},\quad \xi,\xi'\in\{\eta,\sigma\},\qquad
 \theta=\eta^{.9}\ \text{or }\eta^{.99}.
~~~
Write $`\nu=\log_N`$ and put

~~~math
 \rho=\eta^{.998},\qquad \epsilon=\eta^{.995},\qquad
 32\epsilon\le\beta\le .012,\qquad
 Z=N^\rho,\qquad s(n)=\prod_{\substack{r\mid n\\r\le Z}}r ,
~~~
where r runs over primes. The constant $`\eta_0`$ is sufficiently small. In particular $`N^\xi<Z`$, $`\epsilon<.0001,\ \epsilon\ll\theta`$, and $`\epsilon/\rho\to\infty`$ as $`\eta\to0`$. No effectiveness claim for the size of $`\eta_0`$ is intended.

Use LS §§4–5 with $`M_\xi=\mu^2 1_{P^->N^\xi}\sum_{d\mid n,d\le B}\mu(d)`$, $`V_\xi=M_\xi-P-S_B`$, P the prime indicator, $`S_B`$ the indicator of two distinct primes both greater than B. Fix either strict half of J for m and the other for n. Write $`m=ph,\ p=P^-m`$, and let G be either sign magnitude of $`V_{\xi'}(m)`$, restricted to

~~~math
                    N^\beta<p\le N^{.012}.
~~~
Use the original low-gap bins $`I_i`$ meeting $`[0,.007]`$, of width at most $`\theta`$, numbering $`O(1/\theta)`$. Put $`a_i=\sup I_i+10\theta,\ b=.099`$, and retain **the same** strip as LS,

~~~math
 C_{\xi,i}(n)=\mu^2(n)1_{P^-n>N^\xi}
 \sum_{\substack{d\mid n,\ B/N^\delta<d\le B\\
        d\text{ has no divisor in }[N^{a_i},N^b]}}\mu(d).
~~~
Write $`\sum_p^*`$ for the true conditions just specified including $`n=N-ph,\ s(n)=s`$ and $`\gamma(ph)=.5-\max_{a\mid ph,\ a\le\sqrt N}\nu a\in I_i`$. For any column $`W_i(n)`$ and integer $`k\ge0`$ define

~~~math
 {\cal T}_k(W)=
 \frac1H\sum_{h,i}\sum_{s:\,\omega(s)\ge k}
      \sup_{\mathcal I}\left|\sum_{p\in\mathcal I}^* G(ph)W_i(n)\right|.
~~~
The supremum is over intervals separately for every triple $`h,i,s`$. Put $`\kappa=.04303566\ldots`$ as in LS. Then for every fixed $`j>0,\ k\ge0`$

~~~math
 \boxed{\begin{aligned}
     {\cal T}_0(M_\xi)&\ll_j \eta^j,\\
     {\cal T}_k(C_\xi)&\ll_k\delta\,\rho^k\,\beta^{-1+\kappa},\\
     {\cal T}_k(P+V_\xi-C_\xi)&\ll_{k,A}
           \big(\delta\rho^k+1_{k=0}\log L/L\big)\beta^{-1+\kappa}.
 \end{aligned}}                                                       \tag{1}
~~~
Here $`\omega`$ counts distinct prime factors. In particular on a nonempty opposite small part the signed price in the last line gains an additional factor $`\rho`$ relative to the strip scale. The empty small part includes the prime axis; the prime and its compensating column are **not** separated by (1).

## 2. Distribution allowing a phase on both labels

We first record a useful absolute discrepancy estimate. For $`s\le N^\epsilon`$ take independent tests $`G_s(p,h)`$ as in LS §1 with the present lower endpoint $`N^\beta`$, and with $`P^-h>N^\beta`$. Their variation and size bounds $`CL^C\tau(h)^C`$ are uniform in s. Include $`ph<N,\ (ph,N)=1`$. For $`Q=N^{.50025}`$ we claim

~~~math
 \sum_{s\le N^\epsilon}
 \sum_{\substack{q\le Q,\ (q,N)=1\\s\mid q}}
 \left|\sum_{p,h}G_s(p,h)
       \left(1_{q\mid N-ph}-\frac1{\varphi(q)}\right)\right|
       \ll_{C,J} NL^{-J}                                             \tag{2}
~~~
for each fixed J. The same estimate holds with an extra fixed power of $`\tau(q)`$ as a weight. Indeed one may first remove $`\tau(q)> L^T`$ with T sufficiently large. Their total contribution on the true side is small by

~~~math
 L^{-T+O_C(1)}\sum_{m<N}\tau(m)^{O_C(1)}
                         \tau(N-m)^{O_C(1)}
~~~
and Cauchy with fixed divisor moments, since $`s\mid q\mid N-m`$. The principal version follows from $`\sum_{q\le Q}\tau(q)^D/\varphi(q)\ll_D L^{O_D(1)}`$ for each fixed D, by the same moments and partial summation. The remaining factor costs a fixed log power.

Use the dyad $`U<p\le2U,\ U\ge N^\beta/2,\ H_1=N/U`$ and set $`K=N^{\beta/4}`$. In the decomposition of LS §1 take this K rather than a logarithmic cutoff. Estimate (2) of LS still holds: in its proof the only lower bound on $`H_1/(KQ)`$ was $`N^{.48}`$, met since $`.988-.003-.50025>.48`$; its large-frequency estimate (4) has no K loss. For each s separately use Fourier summation in p and Cauchy in h with the phases chosen for its q, exactly as in LS §3. The high terms, **even with the full count of s**, cost

~~~math
 \ll N L^{O_C(1)} N^\epsilon
           \big(K^{-1/2}+N^{-.00025}+K/\sqrt U\big)
          \ll_J NL^{-J}.
~~~
Indeed $`\epsilon\le\beta/32`$, $`\epsilon<.0001`$, and $`\beta L\ge32L^{.1045}`$. Restoring $`p\mid q`$ to the low sums costs at most $`H_1 K^2 L^{O_C(1)}`$, by summing $`1/q`$ with the divisor multiplicity of s. This is negligible as well.

For the remaining low frequencies **do not** sum an error over all s trivially. With $`d\le K`$ let

~~~math
 E_d=\max_{\mathcal I,\,(a,d)=1}
 \left|\#\{p\in\mathcal I:p\equiv a\ (d)\}
                 -\frac{\#\{p\in\mathcal I\}}{\varphi(d)}\right|
~~~
on this prime dyad, with no restriction $`p\nmid N`$ in these counts. We have

~~~math
             \sum_{d\le K}\tau(d)^D(E_d+L)\ll_{D,J} U L^{-J}           \tag{3}
~~~
for every fixed D,J. This is the [classical Bombieri–Vinogradov theorem](https://doi.org/10.1112/S0025579300005313) with maximal endpoints, since $`K\le U^{.3}`$ and $`\log U\gg L^{.1045}`$; partial summation and the ordinary prime number theorem permit unweighted prime counts and the displayed centering. For the divisor weight use Cauchy with the unweighted estimate and the elementary bound $`E_d\ll UL/d`$, summing the resulting harmonic divisor moment. The extra L suffices to omit primes dividing N.

For $`k\mid q,\ k\le K`$ expand

~~~math
            c_k(N-ph)=\sum_{d\mid k,\,d\mid N-ph}d\mu(k/d).
~~~
Both h and N are units modulo k. The replacement in the sum over p is $`\sum_{d\mid k} d\mu(k/d)/\varphi(d)=\mu^2(k)/\varphi(k)`$; the error for fixed h,s is at most $`O_C(L^C\tau(h)^C\sum_{d\mid k}d(E_d+L))`$ by summation by parts. Summing over h, and then over $`s\mid q`$ and $`q`$ multiples of k with the factor $`1/q`$, gives a bound

~~~math
  \ll H_1 L^{O_C(1)}
       \sum_{k\le K}\frac{\tau(k)}k\sum_{d\mid k}d(E_d+L)
  \ll H_1 L^{O_C(1)}\sum_{d\le K}\tau(d)(E_d+L),
~~~
which suffices by (3). The missing principal tail for $`k>K`$, summed with the s multiplicities, costs

~~~math
                \ll NL^{O_C(1)}
                   \sum_{k>K}\frac{\tau(k)}{k\varphi(k)}
                     \ll NL^{O_C(1)}K^{-1/2}.
~~~
The completed multiplier is $`1/\varphi(q)`$, proving (2). Notice the essential use of $`s\mid q`$ at low frequencies; at high frequencies the power saving, not that divisor count, paid for the separate tests.

## 3. The actual tail and the exact complementary sieve

The sign magnitudes and bin tests on m satisfy the variation hypotheses by LS (8), including one arbitrary interval per $`h,i,s`$. The total normalized mass satisfies the stronger version of LS (9)

~~~math
           b_G=(L/N)\sum_mG(m)\ll\beta^{-1+\kappa},                   \tag{4}
~~~
since on this restriction $`V_{\xi'}=V_\beta`$ and its proof applies with roughness exponent $`\beta`$. In particular $`\beta L\gg L^{.1}`$. The bound (4) counts each m only once, **not** once per s. Common prime factors of m and N cost an arbitrary log saving by $`P^-m>N^\beta`$, as in LS.

We first discard the true rows with $`s(n)>N^\epsilon`$. On the squarefree supports the absolute weights are $`O(\tau(m)\tau(n))`$. The initial crossing of $`N^\epsilon`$ in the product of the primes of n at most Z supplies a divisor r of n with

~~~math
           N^\epsilon<r\le N^{\epsilon+\rho},\qquad
              N^\xi<P^-r\le P^+r\le Z.
~~~
Here $`P^+`$ denotes the greatest prime factor. For any squarefree integer $`t\le N`$,

~~~math
        \tau(t)\le 2^{10}\sum_{\substack{a\mid t\\a\le N^{.1}}}
                               2^{10\omega(a)} .
~~~
Take the product of the smallest $`\lfloor\omega(t)/10\rfloor`$ primes to see this. Use the two bounds with $`a\mid m,\ b'\mid n`$ respectively. The fixed modulus $`a[b',r]`$ is at most $`N^{.2+\epsilon+\rho}`$; the two parts are coprime to each other and to N and all their primes exceed $`N^\eta`$. Sieve both m and n through $`N^\eta`$, retaining one root instead of two at primes of N. For example use the upper brackets of LS §4 with rates $`(2-1_{p\mid N})/p`$; their band reciprocal sums stay bounded and the exact survival is $`O(\mathfrak S(N)/(\eta L)^2)`$. The auxiliary product is at most $`N^{.0001}`$, with at most $`2^{\omega(c)}`$ root choices at c. All floor errors combined are $`O(N^{.2+\epsilon+\rho+.0001+o(1)})`$ by counting the three indices and the auxiliary products. Therefore the normalized tail is bounded, apart from a power saving, by

~~~math
 \ll \eta^{-2} e^{-\epsilon/\rho}
    \sum_{a,b',r}
       \frac{2^{10\omega(a)+10\omega(b')} r^{1/(\rho L)}}{a[b',r]}
       \ll \eta^{-C_1}e^{-\epsilon/\rho}                              \tag{5}
~~~
for an absolute constant $`C_1`$. For the last inequality retain squarefreeness separately in each index, all its primes in $`(N^\eta,N]`$, and $`P^+r\le Z`$ when $`r>1`$. Each local weight from r is multiplied by at most e and a joint prime of $`b',r`$ costs only $`1/p`$ in the denominator. Thus an Euler product with local factor $`1+O(1/p)`$ suffices. This is smaller than every power of $`\eta`$. We have dropped the bin constraints only after using uniqueness of the bin and of p on each actual row.

Consider now $`s\le N^\epsilon`$, squarefree with all primes in $`(N^\xi,Z]`$ and $`(s,N)=1`$. On an actual squarefree n contributing to $`M_\xi`$ or $`C_{\xi,i}`$, write the tested divisor as $`x d`$, where $`x\mid s,\ P^-d>Z`$. **To have exactly this s**, impose

~~~math
            n=s d v,\qquad P^-v>Z,\qquad (d,N)=1.                    \tag{6}
~~~
The conditions on the tested divisor $`xd`$ (including its upper and lower endpoints and all subproducts) are unchanged. The convention at 1 is $`P^-1=\infty`$. For squarefree n this recovers every tested divisor exactly once. If we omit the squarefree test on n, any extra occurrence on (6) has a repeated prime above Z. Their number before divisor weights is $`O(N/Z)`$, and any resulting bounded number of divisor sums and the weights on m cost at most fixed divisor powers of m and n, so this is a rapid error. This argument is applied **after** the actual test $`P^-v>Z`$, not to a formal sieve polynomial. In (6) the cofactor v may not contain another prime of the small window, including one already in s.

Split signs of $`\mu(x)\mu(d)`$, and use the upper and lower brackets of LS §4 on v, omitting primes of N. Each auxiliary c is squarefree with $`P^+c\le Z,\ c\le N^{.0001}`$. The modulus is exactly

~~~math
        q=s d c\le N^{.5+\epsilon+.0001}\le Q,
~~~
**not** $`[s,c]d`$; it may have a square of a prime of s. For fixed s and q the primes above Z recover d, and c is then determined. The number of possible x is at most $`\tau(q)`$, and the bracket coefficients cost at most a fixed log power. Consequently (2) pays all errors with arbitrary log saving, even after the polynomially many bins. To select the supremum and outer signs in (1), choose their optimizing intervals and signs and split the sign into two nonnegative tests on m, separately for each $`h,i,s`$. No individual q is required to furnish the principal approximation by itself.

The principal factor outside the x,d sums is

~~~math
    \frac1{\varphi(s)}
       \prod_{\substack{p\le Z,\ p\nmid N\\p\nmid s}}
                     (1-1/(p-1))
       \prod_{p\mid s}(1-1/p)
     =\frac{\mathfrak S(N)V_0(Z)}{s}
                  (1+O(L^2/N^\xi)),                                \tag{7}
~~~
up to relative bracket errors $`O_j(\eta^j)`$ for every j. Here $`V_0(z)=\prod_{p\le z}(1-1/p)`$. Indeed the rate when $`p\mid s`$ is $`\varphi(s)/\varphi(ps)=1/p`$, while otherwise it is $`1/(p-1)`$ for $`p\nmid N`$. The d factor is $`1/\varphi(d)`$; we may replace it by $`1/d`$ and restore d sharing primes with N at rapid cost. The upper reciprocal weights needed for these errors are

~~~math
   \sum_s\frac{\tau(s)}s\ll(\rho/\xi)^2,\qquad
   \sum_{d\le B,\,P^-d>Z}\frac1d\ll1/\rho.
~~~
For each fixed s the total mass over the bins and chosen tests is at most $`b_G`$; the bracket errors, after multiplication by $`O(b_G/\rho)`$ and these reciprocal bounds, remain smaller than every power of $`\eta`$. The same holds for any rapid logarithmic error by choosing its saving sufficiently large. In particular the large number of s is not applied to the principal estimate.

## 4. Signed reciprocal sums, with the integer s retained

For $`M_\xi`$ at fixed s, x, the signed d sum is

~~~math
          \sum_{d\le B/x,\ P^-d>Z}\frac{\mu(d)}d
            =\varrho((\nu B-\nu x)/\rho)+O_J(L^{-J})
~~~
for every J, by LS §4. Here $`\varrho`$ is the Dickman function, with $`\varrho=1`$ on $`[0,1]`$, zero on the negative half-line, and $`0\le\varrho(v)\le1/\lfloor v\rfloor!`$ for $`v\ge0`$. Since $`\nu x\le\epsilon`$, this proves the first bound of (1), using (7).

For the strip, write $`d=tR`$ with t the entire part through $`N^b`$. The true no-slot condition is $`xt<N^{a_i}`$, since $`2a_i<b`$, by greedily crossing $`N^{a_i}`$. Conversely once this inequality holds t has no prime above $`N^b`$. Put

~~~math
   f(u)=\varrho((\nu B-u)/b)-\varrho((\nu B-\delta-u)/b).
~~~
At a given s the signed scalar, up to an error $`O_J(\tau(s)L^{-J})`$, is

~~~math
   T_i(s)=\sum_{x\mid s}\mu(x)
       \int_{[0,a_i-\nu x)} f(v+\nu x)\,d\varrho(v/\rho).             \tag{8}
~~~
The measure includes the unit atom. This follows by the reciprocal interval replacement in LS §4, first for R and then for t by bounded variation. In particular $`a_i-\nu x\ge9\theta`$ eventually. The function f and its first derivative are $`O(\delta)`$ throughout the indicated integration range, including the possible point with Dickman argument 5.

There is a uniform gain for each of any fixed number of prime factors of s. To see this, integrate each term in (8) by parts. The upper endpoint costs $`O(\delta\varrho(9\theta/\rho))`$ per x, smaller than every power of $`\eta`$. Retain only $`0\le v\le\theta`$ in the integral of $`f'(v+\nu x)\varrho(v/\rho)`$, whose remaining tail costs $`O(\delta\rho\int_{\theta/\rho}^{\infty}\varrho(u)\,du)`$, also smaller than every power. In this short range **all** arguments $`(\nu B-v-\nu x)/b`$ and $`(\nu B-\delta-v-\nu x)/b`$ stay in a fixed compact subinterval of $`(5,6)`$ for $`\eta_0`$ small and N large, since $`.5/.099>5`$. On this interval the Dickman equation gives bounded derivatives of every fixed order. Thus $`f^{(j)}(v+\nu x)\ll_j\delta`$ for every fixed j here, without differentiating across a knot.

If $`p_1,\ldots,p_r`$ are any r distinct primes of s, summing over their inclusion in x first is an r-fold finite difference with increments $`\nu p_j`$. Applying the fundamental theorem of calculus successively, then $`\int_0^\infty\varrho(v/\rho)\,dv\ll\rho`$, yields

~~~math
 |T_i(s)|\ll_r \delta\rho\,\tau(s)\prod_{j=1}^r\nu p_j
                      +O_J(\tau(s)\eta^J) .                          \tag{9}
~~~
This includes $`r=0`$. For $`\omega(s)=k`$ use all k factors; the sum of the leading bounds with weight $`1/s`$ is $`O_k(\delta\rho^{k+1})`$ because $`\sum_{p\le Z}(\nu p)/p\ll\rho`$. For $`\omega(s)\ge k+1`$ use any $`k+1`$ factors, giving

~~~math
          O_k\big(\delta\rho^{k+2}(\rho/\xi)^2\big)
                                \ll_k\delta\rho^{k+1}.
~~~
Since (9) is uniform in i we can take the supremum in i before this s summation. The exterior multiplier in (7) after normalizing is $`O(b_G/\rho)`$; (4) gives the strip claim. Finally $`S_B`$ has $`s=1`$, and its price is at most $`O_A((\log L/L)b_G)`$ plus rapid error by LS (5). This proves (1).

Only one side carries a freely summed least prime in this argument. The estimate gives no bound on an arbitrary mask depending also on the remaining large factors of n, and does not transfer a left positive part to its transpose.
