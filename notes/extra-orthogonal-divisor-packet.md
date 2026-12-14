# An extra orthogonal divisor packet on actual composite rows

This is an unconditional block estimate at a **fixed even target**. It uses a beyond-half distribution theorem for a product of two long factors. It yields a strict gain for a specified class of double-composite rows relative to the plain one-arm square estimate, and an order-$`H`$ discrepancy from the finite residue model in a second class. It does **not** add this gain to the whole $`8S`$ boundary of the [positive-square note](uniform-spectral-square.md). The complement may compensate.

## 1. Notation and results

Use $`N,L,l,J,A,B,D,w,W,P,\mathfrak S,S=2H`$ from that note:

~~~math
 L=\log N,\quad l=\log L,\quad J=[N/L^8,N-N/L^8]\cap\mathbb Z,\quad
 B=\sqrt N/L^A,\quad D=\sqrt B,\quad
 w(m)=\sum_{d\mid m,\ d\le D}\mu(d)\frac{\log(D/d)}{\log D},
 \qquad W=w^2 .
~~~
Here $`A`$ is fixed sufficiently large, $`P`$ denotes primes on J, and $`S=\mathfrak S(N)N/L^2`$ uses the full binary singular series. Set $`[f,h]=\sum_{n\in J} f(n)h(N-n)`$. In particular $`W-P`$ equals W on composite rows, and is zero on primes.

Two left-hand sets will be used. In both require $`(n,N)=1`$; write $`1_E`$ for the indicator of a set E.

* $`\mathcal L_2`$ consists of squarefree $`n\in J`$ that are products of two primes, each in $`[N^{.48},N^{.52}]`$.
* $`\mathcal L_6`$ consists of $`n\in[N/4,N/2]`$ that are products of six different primes, each in $`[N^{.16},N^{.20}]`$.

For either choice $`\mathcal L`$, write $`|\mathcal L|=(c_{\mathcal L}+o(1))N/L`$. We have $`c_2=\log(.52/.48)`$, $`c_6>0`$, and uniformly on both sets $`W(n)=1+o(1)`$. In the six-prime case each singleton is below D, every pair is above it, and $`w(n)=1-6+\log n/\log D=-1+o(1)`$. The constants follow from the prime number theorem. For the first, sum over the smaller prime from $`N^{.48}`$ to $`\sqrt N`$, omitting an $`o(N/L)`$ error for ordering and the ends of J; the integral is $`\int_{.48}^{.5}dt/(t(1-t))`$. For the second, in ordered slots divide by $`6!`$; with $`t_6=1-\sum_{i=1}^5t_i`$ the integral is

~~~math
 c_6=\frac{1}{4\cdot6!}\int_{\{.16\le t_i\le .20,\ 1\le i\le6\}}
                     \frac{dt_1\cdots dt_5}{t_1\cdots t_6}.
~~~
Indeed after fixing the first five primes one counts the last in the product interval of length $`N/(4p_1\cdots p_5)`$; the boundary in exponent space has measure zero. The domain contains a neighborhood of equal exponents. Repetitions or prime divisors of N remove $`O(N^{1-.16}L)`$ integers at most, by the square-divisor bound or counting multiples of the large divisors of N.

**Block estimate.** For each of these sets,

~~~math
 \boxed{\displaystyle
      [1_{\mathcal L} W,W-P]>.017\,c_{\mathcal L} S}
                   \quad(N\ \text{sufficiently large}).             \tag{1}
~~~
For $`\mathcal L_2`$ this exceeds $`.00135S`$. For $`\mathcal L_6`$ the corresponding mass in the finite model of the positive-square note is $`o(S)`$, even if one permits arbitrary flags obeying the support conditions. Section 5 specifies the exact local event being compared.

The starting point is $`[1_{\mathcal L},W]=(4c_{\mathcal L}+o(1))S`$. Using just $`P\le W`$ would give zero in (1). We improve that prime majorant on these **same** rows. No GRH, assertion about the number of prime pairs, or independence of the two actual integers is used.

## 2. The admissible extra frequencies

For each prime $`p\nmid N`$ put $`g_p=1/(p-1)`$ and

~~~math
 \psi_p(m)=\frac{g_p-1_{p\mid m}}{\sqrt{g_p(1-g_p)}},\qquad
 b_p=\sqrt{\frac{g_p}{1-g_p}}=\frac{1}{\sqrt{p-2}} .
~~~
The prime 2 is excluded as it divides N. Extend $`\psi,b`$ multiplicatively on squarefree integers coprime to N. Use the following packet:

~~~math
 \begin{split}
 \mathcal D_*=\{d:\ &N^{.25}<d\le N^{.254},\quad\mu^2(d)=1,\quad(d,N)=1,\\
                  &\exists\text{ prime }r\mid d,\quad N^{.05}\le r\le N^{.07}\},\\
 V(m)&=\sum_{d\in\mathcal D_*} b_d\psi_d(m),\qquad
 M=\sum_{d\in\mathcal D_*} b_d^2 .
 \end{split}
~~~
Every prime in J has $`V(m)=M`$. For moment calculations only, use independent divisibility variables with success probabilities $`g_p`$ for $`p\nmid N`$, with hits at $`p\mid N`$ impossible. Denote this unit-class expectation by $`\mathbb E_*`$. Its squarefree divisor characters $`\psi_d`$ are orthonormal. The exact local relations are

~~~math
 \mathbb E_* V^2=M,\qquad
 \mathbb E_* wV=0,\qquad
 a:=\mathbb E_* w^2=\frac{\mathfrak S(N)}{\log D}
                      +O\left(\frac{l^{O(1)}}{L^2}\right).            \tag{2}
~~~
The middle equality uses $`d>D`$ on the packet, whereas w is in the span of $`\psi_t`$ with $`t\le D`$, after impossible hits are removed. The last equality is (6) for $`j=1`$ in the positive-square note.

We need the quantitative size

~~~math
 \left(.004\left(\log(1.4)-\tfrac12\log^2(1.4)\right)+o(1)\right)
               \frac{L}{\mathfrak S(N)}
    \le M\ll\frac{L}{\mathfrak S(N)}.                               \tag{3}
~~~
In fact

~~~math
 \sum_{\substack{e\le X\\(e,N)=1}}\mu^2(e)\prod_{p\mid e}\frac1{p-2}
             =\frac{\log X}{\mathfrak S(N)}+O(l^{O(1)})
                         \quad(1\le X\le N).
~~~
Convolve the harmonic sequence with the local factors
$`(1-p^{-1-s})(1+1_{p\nmid N}p^{-s}/(p-2))`$, taking the second factor as 1 when $`p\mid N`$, in particular at two. At $`s=0`$ their total product is $`1/\mathfrak S(N)`$; the absolute coefficient sum with one logarithmic moment is $`l^{O(1)}`$, by the same prime splitting as (7) of the positive-square note. Partial summation of the harmonic series gives the formula. The same holds with N replaced by $`Nr`$ or $`Nrr'`$ for distinct primes from the packet coprime to N, and the main constant changes by a relative $`O(N^{-.05})`$. To bound M below, use the first two terms of inclusion-exclusion for the existence of r. For each single r or pair of distinct such primes divide out the indicated primes and exclude them in the remaining sum. The logarithmic width stays $`.004L`$, and the lower limit remains a positive power of N. Finally $`\sum_r1/(r-2)=\log(1.4)+o(1)`$ by Mertens, with primes dividing N omitted. This proves (3).


## 3. Transferring the three moments to the same reflected integer

For $`Z=w^2,wV,V^2`$ we claim

~~~math
            [1_{\mathcal L},Z]=|\mathcal L|\mathbb E_*Z
                                  +O(N/L^{20}).                     \tag{4}
~~~
We give the details because the extra packet would be useless here if treated by ordinary half-level estimates alone.

On the true rows $`(m,N)=1`$, where $`m=N-n`$, discard divisors of w sharing a prime with N. In expanding V use

~~~math
             b_d\psi_d(m)=\prod_{p\mid d}\frac{1-(p-1)1_{p\mid m}}{p-2}.
~~~
The total coefficient on any divisor u is $`O(L^2)`$ in absolute value. Indeed the sum over d divisible by u is bounded by the product of $`\prod_{p\mid u}(p-1)/(p-2)\ll L`$ and the unrestricted squarefree harmonic factor sum over odd integers from Section 2, which is $`O(L)`$. Thus the three products have divisor coefficients $`O(L^4 3^{\omega(h)})`$, supported on squarefree $`h\le N^{.508}`$ coprime to N. Moreover

~~~math
              h>B\quad\Longrightarrow\quad
   \exists r\mid h\ \text{prime},\quad N^{.05}\le r\le N^{.07}.       \tag{5}
~~~
Indeed an index u from a packet divisor d which drops the designated prime factor r is at most $`N^{.204}`$; multiplying by any other index at most $`N^{.254}`$ gives at most $`N^{.458}<B`$. If no packet term occurs, the lcm is at most $`D^2=B`$. Hence whenever an overshoot occurs the lcm itself retains a prime in the designated range; it is not enough that a pre-expansion index have such a prime.

Let $`\mathcal H`$ consist of coprime-to-N moduli up to B and moduli between B and $`N^{.508}`$ satisfying (5) and coprime to N. We use

~~~math
 \sum_{h\in\mathcal H}
  \left|\sum_{\substack{n\in\mathcal L\\n\equiv N\bmod h}}1
           -\frac1{\varphi(h)}\sum_{\substack{n\in\mathcal L\\(n,h)=1}}1
  \right|\ll N/L^{100}.                                             \tag{6}
~~~
To verify this, sum in ordered prime slots and divide by $`2!`$ or $`6!`$. Each product is a convolution of two prime blocks of sizes $`N^{u+o(1)}, N^{v+o(1)}`$, with $`u,v\in[.48,.52]`$, using three slots per block in the second case. In that case each triple is at least $`N^{.48}`$, and the full product condition bounds each by $`N^{.52}`$. To separate the product endpoints use boxes of ratio $`1+L^{-1000}`$ inside the prime intervals, retaining boxes wholly in the product range. The discarded boundary products number $`O(N L^{-1000}+1)`$ by counting integers in the short boundary intervals; all tuple multiplicities are bounded. Repetitions and common factors with N can be dropped or reinstated at cost $`O(N^{.84}L)`$ in raw count. In (6) each changed product costs at most $`\tau(N-n)+O(L^2)`$, and $`n<N`$ throughout. Cauchy and the second divisor moment therefore make these changes negligible. There are $`O(L^{6012})`$ boxes; subdividing the convolution factors into ordinary dyads costs at most two further logarithms.

Each first factor satisfies the Siegel–Walfisz condition (4.1) in [Maynard, *Primes in arithmetic progressions to large moduli III*](https://arxiv.org/pdf/2006.08250#page=8). For a logarithmically bounded progression modulus and an auxiliary excluded integer b, fix all prime slots but one. Restrictions on the free prime are interval conditions, and exclusion of divisors of b costs at most $`\omega(b)`$ points in that slot. Apply Siegel–Walfisz at the endpoints of size at least $`N^{.16}`$ and sum the fixed reciprocal variables. The number of fixed tuples without reciprocal weights is at most the first block length times $`O(N^{-.16})`$, using bounded multiplicity. For larger progression moduli the trivial progression estimate and bounded multiplicity suffice, choosing the logarithmic threshold for the requested saving. Both block coefficients are bounded by constants.

For $`h\le B`$, ordinary convolution Bombieri–Vinogradov suffices. Explicitly, resolve characters into primitive conductors k and the remaining factors of h. The latter impose extra coprimality conditions separately on both blocks and cost $`O(L^2)`$ in the sum of reciprocal totients. For $`k\le L^{10000}`$ use Siegel–Walfisz with arbitrary saving. For primitive $`k\asymp K>L^{10000}/2`$, Cauchy and the multiplicative large sieve on both blocks of respective lengths U and V give, per dyadic conductor range and fixed extra coprimality,

~~~math
       \ll \frac{\sqrt{UV(U+K^2)(V+K^2)}}K
         \ll N/K+N^{.76+o(1)}+K\sqrt N .
~~~
The factor $`1/K`$ comes from the reciprocal totient weight against $`k/\varphi(k)`$. Since $`K\le B`$, the stated A absorbs the logarithmic costs and all boxes.

For $`h>B`$ use [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9). Choose one prime r as in (5) and write $`h=q_1q_2`$, $`q_1=h/r,\ q_2=r`$, in dyads $`Q_1,Q_2`$. Write $`x=UV=N^{1+o(1)}`$, $`Q_1Q_2=x^{1/2+\delta}`$. We have $`\delta\le.008+o(1)`$, $`\log_x Q_1\le.458+o(1)`$, $`\log_x Q_2\le.07+o(1)`$. For a sufficiently small fixed $`0<\epsilon\le.001`$ the three hypotheses have strict slack:

~~~math
 \begin{split}
 \log_x(Q_1^7 Q_2^{12})&\le 7(.508)+5(.07)+o(1)=3.906+o(1)<4-10\epsilon,\\
 \log_x(x^{2\delta+\epsilon}Q_1)&\le.475+o(1)<.48,\\
 \log_x(x^{1-\epsilon}/Q_1)&\ge.541+o(1)>.52.
 \end{split}
~~~
Here U is the proposition's first convolution length, not the target N. As noted preceding those propositions, $`\delta`$ need not be positive. For each fixed $`q_1`$ choose **the same** outer residue $`N\bmod q_1`$ before summing over $`q_2`$; then choose $`N\bmod q_1q_2`$ in the inner supremum. These are compatible and reduced because $`(h,N)=1`$. Keeping one factorization per h only decreases the sum of absolute errors. Choose the logarithmic saving after charging the boxes and dyads. This proves (6).

For each individual modulus the discrepancy in (6) is $`O(NL/h)`$ trivially. Cauchy with $`\sum_{h\le N^{.508}}\mu^2(h)9^{\omega(h)}/h\ll L^9`$ permits the coefficient loss $`L^43^{\omega(h)}`$ on squarefree h. Finally the restricted total count in the main term differs from $`|\mathcal L|`$ by $`O(N^{.84}L)`$ per h, since a removed prime divisor is at least $`N^{.16}`$. With the reciprocal totient and divisor weights this error is negligible. The resulting local functional on each $`1_{h\mid m}`$ is exactly $`1/\varphi(h)`$, proving (4).


## 4. One-sided gain on the original block

Take the modified amplitude

~~~math
                   w_*(m)=\frac{w(m)+aV(m)}{1+aM}.
~~~
This is 1 on every prime in J, so $`w_*^2\ge P`$ pointwise. By (2) and (4),

~~~math
 [1_{\mathcal L},P]\le[1_{\mathcal L},w_*^2]
              =|\mathcal L|\frac{a}{1+aM}+o(S),\qquad
 [1_{\mathcal L},W]=|\mathcal L|a+o(S).
~~~
Consequently

~~~math
 [1_{\mathcal L},W-P]\ge |\mathcal L| a\frac{aM}{1+aM}+o(S).
~~~
The sign here is important: the new square is an upper bound for the primes, **not** a pointwise lower bound for the old square. The improvement is obtained only after summing over the true left set. Put

~~~math
 b=.004\big(\log(1.4)-\tfrac12\log^2(1.4)\big)=.00111946\ldots .
~~~
We have $`aM\ge4b+o(1)`$, so after normalizing by $`c_{\mathcal L}S`$ the liminf is at least $`16b/(1+4b)=.0178315\ldots`$. Since $`W(n)=1+o(1)`$ uniformly on the left and $`W-P`$ is nonnegative, this proves (1). In particular the result measures the unmodified square W on **both** arms of the double-composite block.

## 5. A local event whose mass is genuinely different

In the finite CRT model of Section 5 of the positive-square note let

~~~math
            d(x)=\prod_{\substack{p\le D\\x_p=0}}p,\qquad
            \mathcal E=\{d(x)\in\mathcal L_6\}.
~~~
On real $`n\in J`$, the condition $`d(n)\in\mathcal L_6`$ is **exactly** $`n\in\mathcal L_6`$: the quotient $`n/d(n)`$ is less than four, and either 2 or 3 as an extra factor would be recorded, whereas the six recorded primes are all large. Thus this event is read from the same small-prime alphabet, but its divisibility product is far beyond the moduli in the old square calculation.

In contrast, in the independent residue model,

~~~math
 \Pr(\mathcal E)=\prod_{p\le D}(1-1/p)
                  \sum_{d\in\mathcal L_6}\frac1{\varphi(d)}
               \ll L^{-2},
~~~
since $`d\asymp N`$ and $`d/\varphi(d)=1+o(1)`$ on that set. Given $`d(x)=d`$ here, the second endpoint has no hits at primes dividing Nd; at every other prime up to D its divisibility probability is $`1/(p-1)`$, independently. Indeed $`d`$ is coprime to N, the six recorded coordinates are zero, and the other first coordinates are uniform on the nonzero residues. Hence

~~~math
       \mathbb E[W(N-x)\mid d(x)=d]
           \ll \mathfrak S(N)/L
~~~
by the calculation of $`a`$ with Nd in place of N, since $`\mathfrak S(Nd)/\mathfrak S(N)=1+o(1)`$ and $`Nd\le N^2`$. Also $`W(x)=1+o(1)`$ on the event. Multiplying by $`|J|`$ shows that the entire model mass of $`W(x)W(N-x)`$ on this event is $`O(S/L)=o(S)`$, even before excluding flagged endpoints. The actual double-composite mass there is bounded **below** by (1).

This separation is local to the specified block. The unrestricted double-composite lower bound from the positive-square note is already $`8S+o(H)`$, and its proof does not omit this block. A further argument would have to control the compensation from the remaining rows before asserting any strict global improvement.

