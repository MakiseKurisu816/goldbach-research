# Removing the common square-root strip on the original marked weight

This note concerns the **same** $`D,W,\mathcal R,X`$ and the fixed even target in the [marked divisor estimate](marked-liouville-divisors.md). No reduced square or altered parity mask is used. The result is an unconditional removal of a strip in the two global expansions, together with a prime-free residual on one endpoint. The sign and size of that residual remain unproved.

## 1. Statement

Write $`L=\log N,\ \ell=\log L,\ J=[N/L^8,N-N/L^8]\cap\mathbb Z`$,
$`D=N^{1/4}L^{-A/2}`$ with fixed $`A\ge10^6`$, and

~~~math
 w_U(v)=\sum_{d\mid v}\mu(d)(1-\log d/\log U)_+,\quad
 W=w_D^2,\qquad F(m)=\lambda(m)W(m)X(m),
~~~
where $`\lambda=(-1)^\Omega`$ and $`X(m)=\sum_{r\in\mathcal R}1_{r\mid m}`$ for the two-prime markers $`N^{.034}<a\le N^{.035},\ N^{.074}<b\le N^{.075},\ r=ab,\ (r,N)=1`$. In particular $`0\le X\le377`$. Use

~~~math
     Q=\sqrt N/L^{3000},\qquad U=\sqrt N L^{3000},\qquad
     \mathcal J=\{n\in J:(n,N)=1,\ \mu^2(n)=1\}.
~~~
Let $`\mathcal B(n)`$ be either **all** ordered $`xy=n`$ with $`x,y>Q`$, or just the part $`Q<x<y`$. For either choice set

~~~math
     T(n)=\sum_{(x,y)\in\mathcal B(n)}\mu(x)\log(y/x).
~~~
We prove the following absolute, weighted estimate:

~~~math
 \boxed{\displaystyle
   \sum_{n\in\mathcal J} W(N-n)\frac{|T(n)|}{\log n}
                             \ll_A N L^{-2.03}.}                    \tag{1}
~~~
In particular it remains valid with W replaced outside T by $`|F|`$. The absolute value is **after** summing the Möbius signs in T; this does not give the same estimate on the sum of the individual absolute weights.

Write $`[P,F]=\sum_{p\in J,\ p\ {\rm prime}}F(N-p)`$. The two consequences proved in Section 6 are

~~~math
 \begin{aligned}
 [P,F]&=\frac12\sum_{n\in\mathcal J}F(N-n)
      \sum_{\substack{xy=n\\ x>Q,\ y\le Q}}
                  \mu(x)\frac{\log(y/x)}{\log n}+O_A(N L^{-2.03}),  \tag{2}\\
 [P,F]&=-\sum_{\substack{n\in\mathcal J\\\Omega(n)\ {\rm even}}}
                              w_{\sqrt n}(n)F(N-n)
                                     +O_A(N L^{-2.03}).             \tag{3}
 \end{aligned}
~~~
The $`y=1`$ term in (2) must be retained. Formula (3) uses only composites on both sides. In the even-rank arm, all ranks at least four with largest prime above $`\sqrt n`$ vanish identically; the balanced higher even ranks are not removed. The error in (1)–(3) is $`o(N/L^2)`$, but neither remaining expression is estimated at that scale here.

The proof of (1) uses two facts in the **same positive measure** $`W(N-n)`$:

~~~math
 \begin{aligned}
   \sum_{n\in\mathcal J:\,\exists xy=n,\ x,y>Q} W(N-n)
      &\ll N L^{-1-\rho}\ell^{O(1)},\qquad
              \rho=\tfrac12-\tfrac32\log(4/3)>.068,                 \tag{4}\\
   \sum_{n\in\mathcal J} W(N-n)|T(n)|^2
      &\ll N L^{-1}\ell^{O(1)}.                                     \tag{5}
 \end{aligned}
~~~
Cauchy on the support in (4) and $`\log n\asymp L`$ give (1), since $`\rho/2>.034`$. We supply the needed uniformity argument rather than assuming independence of the strip and the reflected square.

## 2. The positive main coefficient and two sequences

Set $`b_d=\mu(d)(1-\log d/\log D)_+`$ and $`b^*_\delta=\sum_{[d,e]=\delta} b_d b_e`$, with $`[d,e]`$ the least common multiple. Thus $`W(m)=\sum_{\delta\mid m} b^*_\delta`$, where $`\delta\le D^2=\sqrt N/L^A`$ is squarefree and $`|b^*_\delta|\le\tau(\delta)^2`$. Uniformly for $`1\le K\le N^2`$,

~~~math
  0\le\sum_{(\delta,K)=1}\frac{b^*_\delta}{\varphi(\delta)}
                     \ll \frac{\ell^2}{L},
 \qquad
  0\le\sum_{(\delta,K)=1}\frac{b^*_\delta}{\delta}
                     \ll \frac{\ell^2}{L}.                          \tag{6}
~~~
Here $`\tau`$ is the divisor function. To see the first assertion, use squarefree d,e and

~~~math
 \frac1{\varphi([d,e])}=\frac{\varphi((d,e))}{\varphi(d)\varphi(e)},
 \qquad
 \varphi((d,e))=\sum_{t\mid(d,e)}\prod_{p\mid t}(p-2).
~~~
The result is the sum, over squarefree $`t\le D,\ (t,K)=1`$, of

~~~math
 \frac{\prod_{p\mid t}(p-2)}{(\log D)^2\varphi(t)^2}
 \left(\sum_{\substack{v\le D/t\\(v,Kt)=1}}
            \frac{\mu(v)}{\varphi(v)}\log(D/(tv))\right)^2 .
~~~
The numerator product over $`\varphi(t)^2`$ is at most $`1/t`$. The inner sum is $`O(\ell)`$: convolve $`\mu(v)/v`$ with the correction having local coefficients $`p^{-j}`$ at $`p^j`$ for $`p\mid Kt`$ and $`-p^{-j}/(p-1)`$ otherwise, $`j\ge1`$. The absolute coefficient sum is $`O(\ell)`$ by $`\prod_{p\mid Kt}(1-1/p)^{-1}\ll\ell`$, since $`Kt\le N^3`$; and $`\sum_{v\le x}\mu(v)\log(x/v)/v\ll1`$ uniformly for $`x\ge1`$ by the classical Möbius prime number theorem and partial summation. For the second assertion replace $`\varphi((d,e))`$ by $`(d,e)=\sum_{t\mid(d,e)}\varphi(t)`$, the denominators by d and e, and the correction away from primes dividing $`Kt`$ by zero. This proves (6).

Two nonnegative sequences $`B(n)`$, supported on $`n\in J,\ (n,N)=1`$, are used below:
* $`B_2(n)=\mu^2(n)|T(n)|^2`$.
* For $`z=N^{1/\ell^2}`$, $`j_0=\lceil10\ell\rceil`$, set

~~~math
     b(v)=\sum_{\substack{d\mid v,\ d\ {\rm squarefree}\\
                   p\mid d\Rightarrow p\le z,\ \omega(d)\le2j_0}}
                        (-1/4)^{\omega(d)},\qquad
     B_0(n)=\sum_{\substack{xy=n\\x,y>Q}} b(x)b(y).
~~~
Here $`\omega`$ counts distinct primes. Bonferroni for the independent selection of each prime of v up to z with probability $`1/4`$ gives $`b(v)\ge(3/4)^{\omega(v)}\ge0`$. Each d in b is at most $`z^{2j_0}=N^{o(1)}`$.

For either sequence we will use

~~~math
 \sum_n B(n) W(N-n)
   =\sum_n B(n)\sum_{(\delta,Nn)=1}\frac{b^*_\delta}{\varphi(\delta)}
                                      +O(N L^{-10}).
                                                                         \tag{7}
~~~
Indeed $`(n,N)=1`$ forces $`(\delta,N)=1`$ on $`n\equiv N\bmod\delta`$, so (7) is the result of replacing those progressions by the unit-class average and then interchanging finite sums. The justification for this replacement, including the sharp cross cuts in $`T^2`$, occupies the next section. By (6) and positivity, it gives an upper bound $`O(\ell^2/L)\sum B(n)+O(NL^{-10})`$.

## 3. A progression estimate for these two exact products

For a sequence B let

~~~math
   \mathcal D_\delta(B)=
        \sum_{n\equiv N\bmod\delta}B(n)
                     -\frac1{\varphi(\delta)}\sum_{(n,\delta)=1} B(n).
~~~
In this section $`(\delta,N)=1,\ \delta\le\sqrt N/L^A`$. We prove $`\sum_\delta |b^*_\delta|\,|\mathcal D_\delta(B)|\ll N L^{-10}`$. The large fixed numerical log exponents are only for book-keeping.

### 3.1. Four factors and cross coprimality

When expanding $`B_2`$, write

~~~math
        x=d a,\qquad x'=d b',\qquad y=b' c,\qquad y'=a c,\qquad
                             n=d a b' c .
~~~
Here $`d=(x,x')`$ and the four factors are squarefree and pairwise coprime on the true support. Conversely these conditions give exactly the ordered divisor pairs in the expansion, with coefficient

~~~math
 \mu^2(d)\mu(a)\mu(b')\mu^2(c)\,
             \log(b' c/(d a))\,\log(a c/(d b')) .                     \tag{8}
~~~
The restrictions are $`d a,b' c,d b',a c>Q,\ d a b' c\in J`$, and for the half-strip case also $`d a<b' c,\ d b'<a c`$. We use $`b'`$ for an integer variable unrelated to the function b. The two groups $`d a`$ and $`b' c`$ both lie in $`(Q,U]`$. Keep squarefreeness and coprimality within each group, and write the between-group coprimality as
$`\sum_{e\mid d a,\ e\mid b' c}\mu(e)`$. For now truncate this sum to $`e\le L^{30000}`$, giving $`B_2^\sharp`$; keep $`(n,N)=1`$ and all displayed cuts.

Both $`B_2^\sharp`$ and its difference from $`B_2`$ are bounded in modulus by $`O(L^2\tau(n)^3)`$: choose the two groups, split each, and choose e. More explicitly the two ordered divisors $`x,x'`$ and n need not determine d after dropping cross coprimality, so we simply count all factorizations for an upper bound. There are at most four placements for each prime of n in a factorization into the two squarefree groups: a single occurrence chooses any slot, and a double occurrence chooses one slot in each group. Higher exponents do not occur. Hence there are at most $`4^{\omega(n)}\le\tau(n)^2`$ factorizations, and at most $`\tau(n)`$ choices of e. This gives the stated bound. The difference is supported on at most $`O(N/L^{30000})`$ integers, each divisible by some $`e^2,\ e>L^{30000}`$. Also $`|B_0(n)|\le\tau(n)^3`$.

Discarding this difference costs $`O(N L^{-10000})`$ in the weighted discrepancy sum. On the progression side use
$`\sum_{\delta\mid N-n}\tau(\delta)^2\le\tau(N-n)^3`$
and Cauchy over the exceptional integers. The sum of $`\tau(n)^6\tau(N-n)^6`$ is $`O(NL^{4095})`$ by $`\sum_{n\le N}\tau(n)^{12}\ll NL^{4095}`$. For the unit-average side use $`\sum_\delta \tau(\delta)^2/\varphi(\delta)\ll L^5`$ and the same argument. Thus it suffices to handle $`B^\sharp=B_2^\sharp`$ or $`B^\sharp=B_0`$.

We may also discard $`\tau(\delta)^2>L^{5000}`$. Their total weighted discrepancy is at most $`L^{-5000}\sum_\delta \tau(\delta)^4|\mathcal D_\delta(B^\sharp)|`$. On the progression side this latter sum before $`L^{-5000}`$ costs $`O(L^2\sum_n\tau(n)^3\tau(N-n)^5)\ll N L^{257}`$ by Young's inequality and the eighth divisor moment. On the unit-average side use $`\sum_\delta\tau(\delta)^4/\varphi(\delta)\ll L^{17}`$. These harmonic bounds follow from $`\tau^j\le\tau_{2^j}`$ and $`n/\varphi(n)\ll L`$. It now suffices to bound the **unweighted** sum of discrepancies by $`O(NL^{-6000})`$.

### 3.2. Small conductors

Use character orthogonality for $`\mathcal D_\delta`$; the principal character has cancelled. Put $`R_*=L^{100000}`$. For a nonprincipal $`\chi\bmod\delta`$ of conductor $`r\le R_*`$, we have uniformly

~~~math
                       \sum_n B^\sharp(n)\chi(n)\ll N L^{-200000}.
                                                                         \tag{9}
~~~
Here are details to avoid assuming a distribution property of the cut sequence. For $`B_2^\sharp`$ fix e and three variables, letting a largest of the four vary (break ties in a fixed order). That largest variable is at least $`(N/L^8)^{1/4}>N^{.24}`$. Its range is an interval, since every retained product or ratio cutoff and the largest-variable comparisons become interval conditions after the other factors are fixed. Each weight in (8) has size and variation $`O(L^2)`$ in this variable. The relevant e-divisibility on its group imposes one multiple $`e/(e,w)`$ where w is the other member of its group; this divisor is at most $`L^{30000}`$. After factoring it out, a nonzero term has a remaining one-variable weight of type $`\mu(v)`$ or $`\mu^2(v)`$, twisted by a nonprincipal primitive $`\chi^*\bmod r`$ and by $`1_{(v,K)=1}`$ with $`K\le N^6`$. Here K may include the extracted multiple, the within-group companion, N, and $`\delta`$; if the extracted multiple violates squarefreeness or a required coprimality the term is zero. The remaining variable is still on a scale at least $`N^{.2}`$.

For clarity, primitive nonprincipal character sums with any of the three weights $`1,\mu,\mu^2`$, restricted to $`(v,K)=1`$, have arbitrary log savings at full length $`Z\ge N^{.2}`$, uniformly in upper endpoints up to Z. Without the coprimality, use the trivial complete-period estimate $`O(r)`$ for 1 and expand $`\mu^2`$ by square divisors, obtaining $`O(r\sqrt Z)`$. For $`\mu`$, Fourier-expand the character modulo r with total absolute coefficient mass at most r and use [Davenport's estimate](https://archive.numdam.org/item/10.5802/aif.2401.pdf#page=4) with a sufficiently large fixed log exponent. For any of these three multiplicative weights, removing the Euler factors at $`p\mid K`$ convolves with a function supported on numbers f entirely composed of primes dividing K, of absolute local coefficients at most one at each $`p^j`$. This follows from the local inverses of $`1/(1-\chi^*(p)z),\,1-\chi^*(p)z,\,1+\chi^*(p)z`$, respectively. The reciprocal sum of this correction is $`O(\ell)`$; the tail $`f>\sqrt Z`$ is $`O(e^{-c\sqrt L})`$ by

~~~math
   Z^{-1/(2\sqrt L)}\prod_{p\mid K}(1-p^{-1+1/\sqrt L})^{-1}
                                      \ll e^{-c\sqrt L}.
~~~
For the product split primes at $`L^2`$. The other f leave length at least $`\sqrt Z`$, still a fixed power of N. This establishes the claimed uniform savings. Summing the resulting one-variable lengths over the three fixed variables costs at most $`N(1+L)^3`$ by the harmonic bound, for each e. The factor $`L^{30000}`$ and the variations can be paid from arbitrary log savings.

For $`B_0`$, fix y and expand $`b(x)`$ in divisors $`d\le N^{o(1)}`$. The remaining free variable $`x/d`$ is on a scale at least $`N^{.4}`$, with weight 1 and the same type of character and coprimality restriction. The sum of the lengths costs $`\ll N\sum_{y\le U}\tau(y)/y\sum_{d\le N}1/d\ll NL^3`$, so (9) again follows.

For each $`\delta`$, summing over the small conductors costs at most $`\sum_{r\mid\delta,\ r\le R_*}\varphi(r)`$ characters. Thus

~~~math
 \sum_{\delta\le D^2}\frac1{\varphi(\delta)}
       \sum_{r\mid\delta,\ r\le R_*}\varphi(r)
 \le \sum_{r\le R_*}\sum_{j\le D^2/r}\frac1{\varphi(j)}
 \ll R_* L^2,
~~~
where $`\varphi(jr)\ge\varphi(j)\varphi(r)`$. Together with (9) this disposes of the small conductors.

### 3.3. Large conductors

Write $`\delta=j r`$, with inducing primitive character modulo r and $`r>R_*`$. The extra coprimality $`(n,j)=1`$ is imposed on the two groups separately. For each e in $`B_2^\sharp`$, the two groups are $`u=d a,\ v=b'c`$, both at most U; retain the restrictions $`u,v>Q`$ and all within-group conditions. The other cuts are $`d b'>Q,\ a c>Q,\ u v\in J`$, and in the half-strip case $`u<v,\ d b'<a c`$. They can all be separated by Perron integrals, one per threshold, each costing $`O(L)`$ in absolute mass. To spell this out, use line $`1/L`$ and height $`N^{10}`$; for product inequalities use the appropriate half-integer endpoint. For strict comparisons of integer products up to $`N^2`$, test the ratio against $`1-1/(2N^2)`$ instead of 1. The ratio is separated from the threshold in logarithmic distance by $`\gg N^{-2}`$, including equality of the original products. Truncated Perron errors are $`O(N^{-8})`$ per threshold, the real powers are bounded, and the logarithms in (8) expand into a bounded number of separated factors of total size $`O(L^2)`$. Thus the aggregate truncation error is negligible even on summing over $`\delta`$, e and the at most $`U^2 N^{o(1)}`$ choices of split factors. For $`B_0`$ the groups are just u=x and v=y and only the J cut requires this device. We may allow $`O(L^{10})`$ for the total integral cost.

At every choice of the integral parameters we have a product of two character sums with coefficients $`\alpha_u,\beta_v`$ depending on j but not r or the primitive character. Their norms satisfy

~~~math
                 \|\alpha\|_2\|\beta\|_2\ll U L^{10}.
~~~
For instance each coefficient is bounded by a constant times $`L^2\tau(u)`$ or $`L^2\tau(v)`$, since only the splitting of its own group is still summed. For a dyad $`R'<r\le2R'`$, character Cauchy and the multiplicative large sieve give

~~~math
 \sum_{r\sim R'}\frac1{\varphi(r)}
      \sum_{\chi^*\bmod r}^{*}
          \left|\sum_u\alpha_u\chi^*(u)\right|
          \left|\sum_v\beta_v\chi^*(v)\right|
             \ll \frac{U+(R')^2 L}{R'}\, U L^{10}.                  \tag{10}
~~~
The star denotes primitive characters. For a direct verification of the bound used here, the primitive Gauss sum identity and Bessel's inequality over all characters at modulus r majorize the sum of the squared first factors with weight $`r/\varphi(r)`$ by $`\sum_{r\sim R'}\sum_{a\bmod r}^*|\sum_u\alpha_u e(au/r)|^2`$. Reduced frequencies have spacing $`1/(4(R')^2)`$; geometric progression bounds and duality give $`\ll (U+(R')^2L)\|\alpha\|_2^2`$, as in Section 4 of the marked divisor proof. The same holds for the second factor. Restricting to fewer moduli for fixed j can only decrease this upper bound.

Here $`R'\ge R_*`$ and $`R'\le\sqrt N/L^A`$, on taking dyads starting at $`R_*`$. The right side in (10) is at most

~~~math
                 O\!\left(N L^{6010-100000}
                             +N L^{3011-A}\right).
~~~
The $`O(L)`$ dyads, $`\sum_j1/\varphi(j)\ll L^2`$, the at most $`L^{30000}`$ choices of e, and the $`O(L^{10})`$ integral factors are all affordable. This proves the required unweighted $`O(N L^{-6000})`$ bound, and Section 3.1 now gives (7) for the original nonnegative sequences.

## 4. Weighted rarity of the strip

For the part with $`\omega(n)>(3/2)\ell`$, use the following pointwise bound for $`n\le N`$:

~~~math
      (3/2)^{\omega(n)}
         \le 6\sum_{\substack{d\mid n\\d\le N^{.4}}}
                              \mu^2(d)\,2^{-\omega(d)} .
~~~
Indeed on the normalized divisor weights each distinct prime is selected independently with probability $`1/3`$; the expected log of d is at most $`L/3`$. At least $`1/6`$ of the mass remains below $`N^{.4}`$ by Markov. Here $`n\in\mathcal J`$ implies $`(d,N)=1`$. Dropping the other restrictions and using $`W\ge0`$, bound the reflected sum for each d by summing $`W(m)`$ throughout $`1\le m\le N,\ m\equiv N\bmod d`$. Expanding the square and using CRT gives, by (6),

~~~math
              \ll \frac{N\ell^2}{dL}+\sum_\delta|b^*_\delta|
                        \ll \frac{N\ell^2}{dL}+D^2.
~~~
The main term here uses $`1/\delta`$ with $`(d,\delta)=1`$, not the absolute values of the square coefficients. Since $`\sum_{d\le N}\mu^2(d)2^{-\omega(d)}/d\ll L^{1/2}`$ by the Euler product, the high-count contribution to (4) is

~~~math
           \ll (N\ell^2/L)\, L^{\,1/2-(3/2)\log(3/2)}
                                      + O(N^{.9}).
~~~
The exponent after the baseline is less than $`-.108`$.

For the other part, on the support of (4) choose any $`xy=n`$, $`x,y>Q`$. Because n is squarefree,

~~~math
          1\le (4/3)^{(3/2)\ell}(3/4)^{\omega(x)+\omega(y)}
                          \le (4/3)^{(3/2)\ell} B_0(n).
~~~
No lower estimate for the number of choices is needed. For $`Q/2\le Z\le 2U`$,

~~~math
                         \sum_{v\le Z}b(v)\ll Z(\log z)^{-1/4}.       \tag{11}
~~~
In fact the rounding error in the divisor expansion is at most $`z^{2j_0}=N^{o(1)}`$. The reciprocal main sum is $`\prod_{p\le z}(1-1/(4p))`$ up to an error at most
$`\sum_{i>2j_0}((1/4)\sum_{p\le z}1/p)^i/i!`$. Since $`\sum_{p\le z}1/p\le\ell+O(1)`$, this tail is $`O(L^{-10})`$, and the product is $`O((\log z)^{-1/4})`$. This proves (11). Sum over dyadic x between Q and U, bounding y by $`N`$ divided by the lower endpoint for x. There are $`O(\ell)`$ intervals and the two uses of (11) give

~~~math
                    \sum_n B_0(n)\ll N\ell(\log z)^{-1/2}.
~~~
Use (7) and (6), with $`\log z=L/\ell^2`$. The resulting low-count bound is $`N L^{-1-\rho}\ell^{O(1)}`$ with $`\rho=1/2-(3/2)\log(4/3)`$. This proves (4).

## 5. The unweighted Möbius second moment, then (5)

It remains by (6)–(7) to prove $`\sum_n B_2(n)\ll N\ell^{O(1)}`$. Work with the exact four-factor expansion (8), before dropping any coprimalities. Each split factor $`d a,d b',a c,b' c`$ is in $`(Q,U]`$; in particular $`b'/a\le U/Q=L^{6000}`$. Each logarithm in (8) has size $`O(\ell)`$.

First take $`a\le V_*=\exp(\ell^4)`$. Then $`b'\le V_* L^{6000}`$ and $`Q/a<d\le U/a`$. Sum c trivially at cost at most $`N/(d a b')`$. The reciprocal sums of a and $`b'`$ cost $`O(\ell^4)`$ each, and that of d for each a is $`O(1+\log(U/Q))=O(\ell)`$. This part is $`\ll N\ell^{O(1)}`$ even without the signs.

For $`a>V_*`$, split a dyadically and fix $`d,b',c`$. The variable a has the Möbius weight and is restricted to be coprime to $`K=N d b' c\le N^2`$. The allowed part of its dyad is a single interval, also in the half-strip case. Multiplication by the two logs in (8) costs $`O(\ell^2)`$ in variation and supremum there. For $`Z\ge V_*/2`$, uniformly for all subintervals of $`(Z,2Z]`$,

~~~math
               \sum_{a\ {\rm in\ interval},\ (a,K)=1}\mu(a)
                                     \ll Z L^{-20}.                  \tag{12}
~~~
Indeed convolve the Möbius function with the indicator of integers composed entirely of primes dividing K. For those integers $`f\le\sqrt Z`$, the classical Möbius PNT on the remaining variable gives $`O(Z e^{-c\sqrt{\log Z}})`$ times the smooth reciprocal sum. For the larger f the cost is at most

~~~math
              O\left(Z e^{-\sqrt{\log Z}/2}
                    \prod_{p\mid K}(1-p^{-1+1/\sqrt{\log Z}})^{-1}\right).
~~~
The product is $`\ell^{O(1)}`$: split at $`L^2`$, noting $`p^{1/\sqrt{\log Z}}\le e^{O(1/\ell)}`$ below that point and that K has $`O(L)`$ larger prime factors. Since $`\sqrt{\log Z}\gg\ell^2`$, (12) follows. Summing the costs $`O(\ell^2 Z L^{-20})`$ over all nonempty dyads for fixed $`d,b',c`$ uses $`\sum Z\ll N/(d b' c)`$; the remaining harmonic sums cost $`O(L^3)`$. This proves the unweighted second moment and hence (5). This use of the Möbius signs is necessary: bounding the four-factor expansion everywhere by its absolute terms need not give the claimed saving.

## 6. Pointwise identities and the two distinct strip removals

We first record the short-column consequence of the marked divisor theorem. For interval weights $`a_d(n)`$ of uniformly bounded supremum plus total variation on J,

~~~math
   \sum_{n\in\mathcal J} F(N-n)\sum_{d\mid n,\ d\le Q} a_d(n)
                                      \ll N L^{-10}.                 \tag{13}
~~~
To see this, expand $`\mu^2(n)=\sum_{e^2\mid n}\mu(e)`$. For $`e\le L^{400}`$ the modulus $`[d,e^2]`$ is at most $`Q L^{800}\le\sqrt N/L^{1040}`$. For each fixed e and resulting modulus there are at most $`\tau(e^2)\ll e^{.1}`$ choices of d (with an absolute implied constant for this fixed exponent). Thus the total multiplicity is $`O(L^{440})`$. Use (2) of the marked divisor theorem with $`B=500`$ and partial summation. The tail costs $`O(N L^{255/2-200})`$ by Cauchy: it is supported on $`O(N/L^{400})`$ integers and its absolute row is $`O(\tau(n)^2\tau(N-n)^2)`$, whose squared sum is $`O(NL^{255})`$. This proves (13), with all squarefree restrictions included.

Here is the underlying exact algebra on each $`n\in\mathcal J`$, writing
$`f_n(d)=1-2\log d/\log n`$. Since $`n>1`$, is squarefree, and cannot be a square, no central divisor is unpaired. One has

~~~math
  \mu(n/d)=\lambda(n)\mu(d),\qquad f_n(n/d)=-f_n(d),\qquad
  \sum_{d\mid n}\mu(d) f_n(d)=2\Lambda(n)/\log n=2P(n).
~~~
Consequently

~~~math
             (1-\lambda(n))w_{\sqrt n}(n)=2P(n).                     \tag{14}
~~~
For odd $`\Omega(n)`$ each pair contributes twice its lower-divisor term and $`w_{\sqrt n}(n)=P(n)`$. On a prime row the lower divisor is 1 with value one; on odd-rank composites the lower sum is zero. For even $`\Omega(n)`$ the two terms in each pair cancel, and (14) gives no vanishing of the lower half alone. Thus

~~~math
 w_{\sqrt n}(n)=P(n)+1_{\Omega(n)\ {\rm even}}w_{\sqrt n}(n).
~~~
If $`n=p t`$ and $`p>\sqrt n`$ is prime, the lower divisors are precisely those of t. For $`t>1`$ their sum is $`2\Lambda(t)/\log n`$; hence in the even-rank part only the semiprimes survive in this large-prime region.

To obtain (3), compare the lower half with its cutoff at Q, which is below $`\sqrt n`$ throughout J. The omitted amount is **the half-strip** $`T(n)/\log n`$ with $`Q<x<y`$: the complementary factor automatically exceeds Q. This costs $`O(NL^{-2.03})`$ against F by (1), while (13) removes the lower sum through Q. Now use (14). All primes in J not coprime to N cost $`O(N^{o(1)})`$ in total, since only prime divisors of N can occur. This proves (3) including the sign.

For (2), use the different pair of global identities on each squarefree row,

~~~math
  P(n)=\sum_{xy=n}\mu(x)\frac{\log y}{\log n}
      =-\sum_{xy=n}\mu(y)\frac{\log y}{\log n}.
~~~
The second follows from $`\sum_{d\mid n}\mu(d)\log d=-\Lambda(n)`$, or on squarefree n from multiplying the first convolution by $`-\lambda(n)`$. Apply (13) to the first sum with $`x\le Q`$ and to the second with $`y\le Q`$, then average the remaining two sums. On $`x,y>Q`$, interchanging x and y in the second gives **the full ordered strip** $`T(n)/(2\log n)`$, removed by (1). The two outer pieces map to the same range $`x>Q,\ y\le Q`$, giving exactly (2), without a spurious factor of two. A prime row has zero $`\log y`$ in the first long-x contribution and one from $`-\mu(n)\log n/\log n`$ in the second long-y contribution. It therefore still contributes $`1/2`$ to the averaged outer expression before summing over n. The deletion of the short columns was an averaged estimate (13), not a pointwise identity.

Equivalently the outer sum is

~~~math
   -\frac12\sum_{n\in\mathcal J}
       \lambda(n)F(N-n)\sum_{y\mid n,\ y\le Q}\mu(y) f_n(y).
~~~
This records precisely the surviving interaction of the two parities. The $`\lambda(n)`$ here cannot be discarded by another application of (13).

