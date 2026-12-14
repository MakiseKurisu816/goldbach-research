# A pure-composite correlation forced by a prime-pair null

GPT and ZL · Research checkpoint (not a Goldbach proof)

Use the symmetric bracket, $`P`$, $`g=[P,P]`$, and $`Y_i=S_i-P`$ of [Signed composite shells on a fixed Goldbach line](../papers/signed-shells-beyond-half/paper.pdf). There is an explicit nonnegative test supported only on composites with at least three prime factors. Every sufficiently large even target satisfies

~~~math
 [Y_i,H]\ge .9267-g-o(1),\qquad i=1,2 .
~~~

Thus a prime-pair null must produce a substantial positive correlation with this test. This lower bound is not an independent upper bound excluding a null.

## The test

For the fixed values $`\kappa=.0005`$, $`\beta=.4939`$, put
~~~math
 Z(n)=1_{P^-(n)>N^\kappa},\qquad
 J(n)=\#\{p\mid n:\kappa<\log_Np\le\beta\},\qquad
 H(n)=Z(n)(J(n)-1)_+.
~~~
Repeated polynomial-sized factors in the rough region may be discarded with power-saving total error. Define $`C_\beta`$ to be the true squarefree semiprimes with both factors exceeding $`N^\beta`$. On the remaining central rows, $`H=ZJ-Z+P+C_\beta`$: a rough row without a tagged prime is prime or such a semiprime. A central semiprime has at most one tagged factor, since $`2\beta<1`$.

## Fixed-target estimates

Write $`D(F)`$ for the ordinary single-arm angular value (the limit of the central single-arm $`\log m`$-weighted mean divided by $`NI_w`$). In particular $`D(P)=1`$. We have $`[S_i,H]=D(H)+o(1)`$. To see the separated coefficients, let $`M(v)`$ count primes in the same $`(\kappa,.33334]`$ band used to select the genuine prime slot $`p`$. On squarefree central rows
~~~math
 H(m)=\sum_{\substack{p\mid m\\ \kappa<\log_N p\le .33334}}
 1_{P^-(m/p)>N^\kappa}\,\frac{J(m/p)}{1+M(m/p)}.
~~~
Every row on the support has such a slot and the denominator cancels the number of eligible choices. The prime slot supplies the Siegel–Walfisz sequence; the complementary coefficient is bounded for fixed $`\kappa`$. For $`Q_2^-`$ use the grouped modulus rows in the proof of the paper's prime transfer, now on this genuine prime-product arm. For the shorter moduli ordinary product Bombieri–Vinogradov suffices. Shared large factors cost a power by the reciprocal-square sum; recombination gives the same local factors as in the paper, and $`\mathcal P(S_i)=1`$.

For $`Z`$ and $`ZJ`$ compare the genuine prime values with the single-arm values by upper and lower linear sieves of level $`N^{.006}`$ and cutoff $`N^\kappa`$ on the residual integer. With a prime tag the combined level is at most $`N^{.4999}`$, so ordinary Bombieri–Vinogradov applies with fixed slack, while the single-arm means only require counting divisor multiples. Mertens' factor after normalization is the same on the two sides. For the tag sum the reciprocal prime factor is $`\log(\beta/\kappa)+o(1)`$. At sieve parameter $`s=12`$ the difference of the normalized upper and lower prices is $`2\rho(11)/(12\kappa)`$, with $`\rho`$ the Dickman function. Thus
~~~math
 |[P,ZJ-Z]-D(ZJ-Z)|
 \le \frac{2\rho(11)}{12\kappa}(1+\log(\beta/\kappa))+o(1)
 <.000067+o(1).
~~~
Here $`\rho(11)\le1/11!`$ follows by iterating $`u\rho(u)\le\rho(u-1)`$.

Finally $`D(C_\beta)=\log((1-\beta)/\beta)`$ by the two-factor angular integral. For the upper bound for prime complements use product Bombieri–Vinogradov on the two true semiprime factors and the upper sieve at level just below $`N^{.5}`$, cutoff its square root; let the fixed level slack decrease after the target limit. This gives $`[P,C_\beta]\le4D(C_\beta)+o(1)`$. Hence
~~~math
 [Y_i,H]=1-g+D(C_\beta)-[P,C_\beta]+O(.000067)+o(1)
 \ge 1-g-3\log(.5061/.4939)-.000067-o(1)>.9267-g-o(1).
~~~
This uses the actual reflected line. It does not assume positive semidefiniteness of the bracket or replace its arguments by independent angular samples. The missing step is a genuinely independent upper bound incompatible with this forced correlation at $`g=0`$.