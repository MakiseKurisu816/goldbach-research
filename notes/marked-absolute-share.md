# Absolute marker mass retained at the simultaneous gates

Use [BH](marked-beyond-half.md) and [SG](marked-simultaneous-rough.md). This is an explicit **unsigned** estimate for the real marked family; no saving on the signed prime sum is asserted. With $`c_2=\log(35/34)\log(75/74),\ c=c_2\log(3/2),\ \kappa=.0003`$, put

~~~math
 M=[P,WXX_0],\qquad
 M_\eta=\sum_{\substack{n\in\mathcal C\\n\ {\rm prime}}} W(m)X(m)X_0(m).
~~~
The sets, including $`\mathcal C`$, are those of SG §1, $`n+m=N`$, and the normalization is $`S=\mathfrak S(N)N/L^2`$. For each fixed $`0<\eta\le10^{-5}`$ we have

~~~math
 \boxed{\quad
 (16\kappa c+o(1))S\le M\le
       \left(\frac{64}{.18}\cdot .002 c_2+o(1)\right)S,\qquad
 0\le M-M_\eta\le
       \left(\frac{128}{.18}\,c\eta+o(1)\right)S .\quad}              \tag{1}
~~~
In particular

~~~math
 \liminf_{2\mid N,\ N\to\infty}M_{10^{-6}}/S
              \ge 16\kappa c-\frac{128}{.18}c\cdot10^{-6}
              >6.45\cdot10^{-7}.
~~~
The upper coefficient for M is less than .000277; that for the loss is less than $`.11220\eta`$. All these bounds count rows with their actual marker multiplicities. They sharpen the prime-side absolute loss in SG, but do not make the constants in the exponentially small sieve error of SG effective at a specific $`\eta`$.

## Proof

The lower bound is BH (3). In both upper bounds majorize primality of n on J by $`w_{N^{.18}}(n)^2`$, which equals one on primes. Each marker tuple is the product $`t=abu`$ with a,b,u in the three windows of BH; this product is squarefree, coprime to N, and recovers the ordered markers. The total $`M`$ uses the positive bound for $`t\mid m`$. For the loss, primes n dividing N cost $`N^{o(1)}`$ in total. For the other primes $`n\in J`$, $`P^-(n)>N^\eta`$ and $`(m,N)=1`$. On $`P^-(m)>N^\eta`$ the remaining nonsquarefree m cost $`O(N^{1-\eta+o(1)})`$ by summing the counts of multiples of squares. Thus it suffices to sum the positive bound for $`tp\mid m`$ over **primes** $`p\le N^\eta,\ p\nmid N`$; all of them are different from the three marker primes. Multiplicity in p only increases this bound.

For either $`s=t`$ or $`s=tp`$, put $`Y=\log D,\ Z=.18L`$. We use the following positive CRT estimate:

~~~math
 \begin{split}
   \sum_{\substack{n+m=N,\ n\in J\\s\mid m}}
               w_{N^{.18}}(n)^2 W(m)
     &=\frac{N(1-2 L^{-8})}{sY^2 Z}
             \mathfrak S(N)\prod_{q\mid s}\frac q{q-2}\ \mathcal I(s)\\
     &\quad+O_A\!\left(\frac{N(\log L)^{O(1)}}{s L^3}
                            +D^2 N^{.36}\right),\\
 \mathcal I(s)
     &=\int_0^\infty\left(\sum_{v\mid s}\mu(v)
                       1_{x\le\log(D/v)}\right)^2dx ,               \tag{2}
 \end{split}
~~~
where the product over q is over primes. This is [TG, §3](marked-two-rough-gates.md) with at most four omitted primes. To check it, write $`m=sh`$, and for each divisor $`v\mid s`$ split off from a W slot precisely the primes dividing s. The remaining divisors of h are coprime to s, even if h is a multiple of one of its primes. The n slots also omit these primes since $`(n,s)=1`$. On expanding, two lcms $`d,e`$ on h and n give the density $`1_{(d,e)\mid N}/[d,e]`$ in h. There are at most $`2^8`$ pairs $`v,v'`$, and $`s\le N^{.116+\eta}<D`$ eventually. At a prime $`q\mid s`$ the Euler factor at the all-ones point changes from $`1-2/q`$ to 1. The two logarithmic moments in the harmonic calculation of TG remain uniform, since only four odd primes are omitted and the additional costs $`O((1+\log^2 q)/q)`$ are bounded. For each $`v,v'`$, the unequal-cutoff minimum is $`\min(\log(D/v),\log(D/v'))`$, which gives the integral in (2) after signs. The rounding errors total $`O(D^2 N^{.36})`$ for each s. Summing these over all tuples costs

~~~math
          O(N^{.5+.36+.116+\eta})=o(S).
~~~
The first error in (2) also sums to $`o(S)`$ since $`\sum_t1/t\ll1,\ \sum_{p\le N^\eta}1/p\ll\log L`$.

For $`s=t`$, group the divisors by $`v\mid ab`$ and $`vu`$. Each such difference of two indicators is supported on an interval of length $`\log u`$; the four intervals are disjoint up to endpoints. Indeed distinct subset sums of the exponents of a,b are separated by at least .034 and $`u\le N^{.006}`$. Consequently $`\mathcal I(t)=4\log u`$. For $`s=tp`$, instead group the divisors by $`v\mid t`$ and $`vp`$. Distinct sorted subset sums for t are at distance at least .004, since $`\log_N b-\log_N a-\log_N u>.033,\ \log_N a-\log_N u>.028,\ \log_N u>.004`$. Thus $`\mathcal I(tp)=8\log p`$.

Finally $`\prod_{q\mid t}q/(q-2)=1+O(N^{-.004})`$ and Mertens' estimates give

~~~math
 \sum_t\frac1t=c+o(1),\qquad
 \sum_t\frac{\log u}t=(.002 c_2+o(1))L,\qquad
 \sum_{p\le N^\eta,\ p\nmid N}\frac{\log p}{p-2}
                         =\eta L+O(1+\log L).
~~~
For the last estimate use that N is even and $`\sum_{p\mid N}(\log p)/p\ll1+\log L`$; in the first two, excluding prime divisors of N in the fixed power windows is negligible. Inserting these identities into (2), with $`Y/L\to1/4`$, proves (1).
