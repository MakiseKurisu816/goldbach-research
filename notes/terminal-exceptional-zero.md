# A real-zero obstruction on the fixed terminal rows and the same cofactor

This is an implication for **specified positive lower bounds**, not a claim that exceptional zeros exist or that binary Goldbach is false. It does not use a surrogate integer measure. We use the actual physical cutoff $`B`$ and fixed roughness exponent in the terminal comparison. Neither cutoff exponent is made to drift with N.

## 1. Exact statement

Fix a sufficiently small $`\eta>0`$ first. Write

~~~math
 \sigma=\eta^{.9995},\quad Y=N^\sigma,\quad \ell=\log N,\quad
 B=\sqrt N/\ell^A\quad(A\ge10^6\ \text{fixed}),
~~~
and $`N`$ even, $`m\in[N/\ell^8,N/2),\ n=N-m`$. Write

~~~math
 [D,F]=\sum_m D(m)F(N-m),\qquad
 H=\mathfrak S(N)N/(2\ell^2),\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
     \prod_{p\nmid N}(1-1/(p-1)^2).
~~~
Here $`P`$ indicates primes, $`S_B`$ products of two distinct primes both larger than B,

~~~math
 M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\qquad
 T_Y=1_{P^->Y}(P+S_B-M_B)_+,
~~~
and $`F_*(n)`$ products of three distinct primes all $`<N^{.4+\eta^{.6}}`$. In particular every right prime lies in $`(N^{.19},N^{.41})`$ for sufficiently small $`\eta`$ and large N, since $`n>N/2`$.

Use any nonprincipal primitive real character $`\chi`$ of conductor $`r\mid N`$, and any real zero $`\beta\in(1/2,1)`$ of $`L(s,\chi)`$. Define

~~~math
 e_\chi=\chi(-1),\qquad
 \mathcal D=(1-\beta)\ell+\frac{\log(2r)}{\ell}.
~~~
Then uniformly, with constants allowed to depend on the fixed $`\eta,A`$,

~~~math
 \boxed{\quad e_\chi=-1\quad\Longrightarrow\quad
       [T_Y,F_*]/H \ll_{\eta,A} \mathcal D+\frac{1+\log\ell}{\ell} .\quad}       \tag{1}
~~~
For either parity, consider two disjoint collections of actual left-divisor labels h of types i=0,1, with h>B, all prime factors of h in (Y, N^.4], and Möbius sign (-1)^i. Each h determines its type and associated core label C; each occurrence m=hv is counted with a weight in [0,1], and requires squarefree m, (m,N)=1, P^-(v)>Y, and a genuine right hit at F_*. Define Z_i(C,v) as their total weight, Z_i(v) as its sum over C, and allow arbitrary restrictions of either true collection. Then

~~~math
 \boxed{\quad
 \frac1H\sum_{C,v}\min(Z_0(C,v),Z_1(C,v))
 \ \le\ \frac1H\sum_v\min(Z_0(v),Z_1(v))
 \ \le\ \frac1H\sum_{i=0,1}\ \sum_{\mu(v)\ne-(-1)^i e_\chi} Z_i(v)
 \ \ll_{\eta} \mathcal D . \quad}                                               \tag{2}
~~~
In the last sum constants can also depend on the previously fixed wall parameter A. In particular the prime-v total $`\mathcal C_i=\sum_{v\ {\rm prime}}Z_i(v)`$ of each type satisfies

~~~math
 \boxed{\quad (-1)^i\ne e_\chi
       \quad\Longrightarrow\quad \mathcal C_i/H\ll_{\eta} \mathcal D .\quad}     \tag{3}
~~~
These are true, fixed-target upper bounds when r divides N. They are significant when $`\mathcal D`$ is small. Neither (2) nor (3) uses the MF bad-window subtraction.

## 2. A one-zero estimate, with no zero-density input

At $`s=1+1/\ell`$ the elementary log-derivative identity gives

~~~math
 \begin{aligned}
 2\sum_{\substack{Y<p\le N^{.51}\\\chi(p)=1}}\frac{\log p}{p^s}
 &\le \sum_{k\ge1}\frac{\Lambda(k)(1+\chi(k))}{k^s}\\
 &=-\frac{\zeta'}{\zeta}(s)-\frac{L'}{L}(s,\chi)
 \le \ell-\frac1{s-\beta}+\tfrac12\log r+O(1).
 \end{aligned}
~~~
Indeed for $`a_\chi=(1-e_\chi)/2`$, complete the L-function as
$`\Xi_\chi(s)=(r/\pi)^{(s+a_\chi)/2}\Gamma((s+a_\chi)/2)L(s,\chi)`$.
It is entire of order one, its zeros are in $`0\le\Re\rho\le1`$, and $`\Xi_\chi(s)=\epsilon_\chi\Xi_\chi(1-s)`$; see the [primitive functional equation](https://dlmf.nist.gov/25.15.E5). In the order-one Hadamard product take the **difference** of the logarithmic derivatives at s and $`1-s`$. The functional equation gives

~~~math
  2\frac{\Xi_\chi'}{\Xi_\chi}(s)
   =\sum_\rho\left(\frac1{s-\rho}-\frac1{1-s-\rho}\right)
   =2\sum_\rho \Re\frac1{s-\rho}.
~~~
The difference converges absolutely; the second equality after real parts uses the symmetry $`\rho\mapsto1-\rho`$. The real-part terms are nonnegative, including the specified $`1/(s-\beta)`$. The logarithmic gamma derivative here is bounded for either parity. This proves the estimate without choosing a branch or assuming anything about the remaining zeros. As $`p^{-1/\ell}\ge e^{-.51}`$, $`\log p\ge\sigma\ell`$, and $`\ell-1/(s-\beta)\le(1-\beta)\ell^2`$, it implies

~~~math
      \sum_{\substack{Y<p\le N^{.51}\\\chi(p)=1}}\frac1p
                      \ll \sigma^{-1}\mathcal D .                    \tag{4}
~~~
For primes where $`\chi(p)=0`$ the reciprocal sum above Y is at most $`\log r/(Y\log Y)`$, which also fits (4) with its right side unchanged.

## 3. A real two-root count and a thin band

We record the upper sieve in the precise form needed. For every $`d\le N^{.51}`$ free of primes through Y, the number of pairs $`m+n=N`$ with $`P^-(mn)>Y`$ and d dividing the specified one of m or n is

~~~math
                    \ll \frac{H}{d\sigma^2}.                         \tag{5}
~~~
The constant is absolute for sufficiently small $`\sigma`$ and sufficiently large N depending on it. Write that side as $`dj`$, $`1\le j\le N/d`$. For each prime $`p\le Y`$ the two forbidden residues $`0,N/d\bmod p`$ coincide precisely for $`p\mid N`$. Thus $`\nu(p)=1`$ there, 2 otherwise; in particular $`\nu(2)=1`$. There is no condition $`(d,N)=1`$.

For completeness, on squarefree products of these sieve primes set $`g(p)=\nu(p)/p,\ b(p)=g(p)/(1-g(p))`$, multiplicatively extended. Put $`D=N^{.02}`$, $`G=\sum_{s\le D}b(s)`$ on this support. Use the Selberg square $`(\sum_{s\mid j(N-dj),\ s\le D}\lambda_s)^2`$ with

~~~math
        \sum_{\substack{s\le D\\u\mid s}}g(s)\lambda_s
                                =\mu(u)b(u)/G\qquad (u\le D).
~~~
Inversion gives $`\lambda_1=1,\ |\lambda_s|\le b(s)/g(s)\le s`$. The main quadratic form with entries $`g([s,t])`$ equals $`1/G`$ by the gcd expansion $`1/g((s,t))=\sum_{u\mid(s,t)}1/b(u)`$. The CRT rounding cost is $`O(D^6)`$ since $`\nu([s,t])\le st`$. In the full b-product distribution, the expectation of $`\log s`$ is $`\sum_{p\le Y}g(p)\log p\le2\log Y+O(1)`$, so more than half its mass is retained for small fixed $`\sigma`$. Therefore

~~~math
 \frac1G\le 2\prod_{p\le Y}(1-\nu(p)/p)
       \ll \mathfrak S(N)(\log Y)^{-2}.
~~~
For the last bound extract $`\prod_{p\le Y}(1-1/p)^2`$; missing prime factors of N only increase the full singular series and the omitted negative Euler tail is absolutely bounded. Since $`N/d\ge N^{.49}`$, rounding is absorbed, proving (5).

Call a pair on the two-sided rough support defective if some $`Y<p\le N^{.51}`$ dividing mn has $`\chi(p)\ne-1`$. Applying (5) to p on either arm, then (4) including the zero values, gives

~~~math
                         \#\{\text{defective pairs}\}
                                    \ll \sigma^{-3}\mathcal D H .      \tag{6}
~~~
This is a count of actual pairs, before any weights.

The number of such rough pairs, defective or not, with even squarefree rank on m and $`T_Y(m)>0`$, is

~~~math
                          \ll_{\sigma,A} H \frac{1+\log\ell}{\ell}.   \tag{7}
~~~
To see this, prime and semiprime rows give $`T_Y=0`$ by the definition and $`m>B^2`$. On a squarefree m of even rank, $`\mu(m)=1`$; the two complementary closed faces $`d\le B,\ d\ge m/B`$ are disjoint and have equal signed sums, so

~~~math
                         2M_B(m)=-\sum_{\substack{d\mid m\\B<d<m/B}}\mu(d).
~~~
Any row paying here therefore has a rough witness $`B<d<N/B<N^{.51}`$. Its cost follows from (5) and

~~~math
              \sum_{\substack{B<d<N/B\\ P^-(d)>Y}}\frac1d
                             \ll_{\sigma,A}(1+\log\ell)/\ell .
~~~
Indeed this range is covered by $`O_A(1+\log\ell)`$ dyadic intervals, each containing $`O(D'/\log Y)`$ rough integers at scale $`D'\ge B`$, by the same one-root Selberg square (use only the zero residue at each prime). No signed cancellation is used in this thin-band estimate.

## 4. True rows, true labels and the direction of the obstruction

For $`T_Y(m)F_*(n)>0`$, every prime factor on **both** sides lies in $`(Y,N^{.51}]`$. The right slots were checked in §1. The left side must be squarefree, because a nonsquarefree m has $`P=S_B=M_B=0`$; it has at least three factors, as above. If a left prime p exceeded $`N/B`$, its cofactor $`1<m/p<B`$ would have every divisor below B, while no divisor containing p could be below B. Thus $`M_B(m)=0`$, impossible. Eventually $`N/B<N^{.51}`$.

On a nondefective such pair,

~~~math
 \mu(m)\mu(n)=\chi(m)\chi(n)=\chi(-1)=e_\chi ,                         \tag{8}
~~~
since $`r\mid N`$, $`n\equiv-m\bmod r`$, and both are units. Also $`\mu(n)=-1`$. For an odd character this forces $`\mu(m)=1`$, exactly the even-rank thin-band case of (7). Every remaining pair is covered by (6). The true weight is bounded by $`2^{1/\sigma}+2`$ because $`P^-(m)>Y`$. This proves (1), with a cost depending on the fixed $`\eta`$ but not on the exceptional conductor. In particular, using nonnegativity of P, it gives only

~~~math
               [P-T_Y,F_*]\ge
              -O_{\eta,A}\big((\mathcal D+(1+\log\ell)/\ell)H\big)
~~~
for odd $`\chi`$; it does not upper-bound $`[P,F_*]`$ by the same small error. In that separate term m could itself be a prime above $`N^{.51}`$.

For (2), the label conditions in Section 1 imply $`v<N/B`$, so the same factor upper bound applies. In particular the contribution of defective pairs to the sum of all label weights is at most $`2^{1/\sigma}`$ times (6): there are at most $`\tau(m)\le2^{1/\sigma}`$ choices of the divisor h and v is then fixed. There is no gain here from a fictitious independence of witnesses.

For every nondefective hit, use (8) and the exact $`\mu(m)=(-1)^i\mu(v)`$ to get

~~~math
                           \mu(v)=-(-1)^i e_\chi.                    \tag{9}
~~~
For a single v at most one type can meet (9), even when its cores are chosen independently. Thus the smaller of the two pooled totals at v cannot exceed the mass failing (9). Summation proves (2). For $`v=p`$ prime we have $`\mu(v)=-1`$, so (9) requires $`(-1)^i=e_\chi`$, proving (3). This argument controls the whole population of actual hits, whether or not additional bad-window exclusions are imposed; it is not an approximation to $`T_Y`$ using their signs.

## 5. Quantifiers and zero-free consequences

Suppose there is a sequence of nonprincipal primitive real characters with conductors $`r_j\to\infty`$ and real zeros $`1/2<\beta_j<1`$ such that $`\varepsilon_j=(1-\beta_j)\log(2r_j)\to0`$. Take

~~~math
 W_j=\sqrt{\frac{\log(2r_j)}{1-\beta_j}},\qquad
 N_j=2r_j\left\lfloor\frac{\exp(W_j)}{2r_j}\right\rfloor .
~~~
Then $`W_j/\log(2r_j)=\varepsilon_j^{-1/2}\to\infty`$, so these are positive even multiples of $`r_j`$ with $`\log N_j=W_j+o(1)`$. In particular $`\mathcal D=(2+o(1))\sqrt{\varepsilon_j}\to0`$. The estimates apply to these actual targets for **each fixed** sufficiently small $`\eta`$, without having to let the parameters drift as j varies. In fact any even multiples in $`[\exp(W_j),2\exp(W_j)]`$ work as well.

Consequently each of the following is an implication, with no hypothesis on the parity not listed:

* A lower bound $`[T_Y,F_*]\ge c_\eta H`$ with $`c_\eta>0`$ for **all** sufficiently large even N at one such fixed $`\eta`$ implies that for all nonprincipal primitive **odd real** characters, every real zero satisfies

~~~math
                    \beta\le1-\frac{c}{\log(2r)}
~~~
for some $`c>0`$. The same follows from a uniform negative upper bound $`[P-T_Y,F_*]\le-c_\eta H`$.
* Either a pooled or an unpooled true same-v overlap in (2) uniformly at least $`c_\eta H`$ implies the displayed zero-free bound for **both parities** of primitive real characters.
* A uniform $`\mathcal C_i\ge c_\eta H`$ for one such type implies the bound for $`e_\chi=-(-1)^i`$. Uniform lower bounds for both types imply it for both parities.

Indeed, negating the corresponding zero-free bound supplies the sequence just used, since each of the finitely many bounded conductors has $`L(1,\chi)\ne0`$ and isolated zeros. No effectiveness for an unspecified asymptotic lower-bound threshold is asserted. The implication concerns real zeros on the real axis, not a new large-height zero-free theorem. None of the implications is a converse.

This identifies a global arithmetic obstruction to those **particular fixed-target lower bounds**. It neither proves nor assumes the existence of the sequence, says nothing against a proof of Goldbach by another route, and cannot turn an almost-all-target estimate into a pointwise one.
