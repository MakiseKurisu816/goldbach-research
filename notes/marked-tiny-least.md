# A genuine least-prime deletion for the even-composite fold

Keep the original notation and assumptions of the [square-root fold](marked-square-root-fold.md), denoted below by **Fold**. In particular $`N\to\infty`$ is even, $`L=\log N,\ \ell=\log L,\ D=N^{1/4}L^{-A/2}`$ with fixed $`A\ge10^6`$, $`W=w_D^2\ge0,\ \mathcal J=\{n\in J:(n,N)=1,\ \mu^2(n)=1\}`$ and $`F=\lambda W X,\ 0\le X\le377`$. All estimates are unconditional. We prove

~~~math
  \boxed{\displaystyle
    \sum_{\substack{n\in\mathcal J\\P^-(n)\le z_0}}
          W(N-n)|w_{\sqrt n}(n)|
                   \ll N L^{-2.009},\qquad z_0=\exp(L^{.005}).}      \tag{1}
~~~
This includes $`P^-(n)\le L^B`$ for any fixed B, and costs the same order with $`|F|`$ in place of W. It permits deleting those n from the **even-composite** residual in Fold (3). It does not discard the same range of the y variable in an unpaired long-column sum.

## 1. Pair at the unique least prime

For each n in (1) choose its **least prime** p, and write $`n=pt`$. Since n is squarefree, $`(p,t)=1`$. Also $`t>1`$ for large N. Put

~~~math
       A_Z(t)=\sum_{\substack{d\mid t\\d\le Z}}\mu(d),\qquad
       Z_\sigma=p^{\sigma-1/2}\sqrt t .
~~~
Pairing d and $`pd`$ in $`w_{\sqrt n}`$ gives

~~~math
   w_{\sqrt n}(n)=\frac{2\log p}{\log n}
                            \int_0^1 A_{Z_\sigma}(t)\,d\sigma .
~~~
Indeed each paired weight before the factor $`2/\log n`$ is $`\mu(d)\min(\log p,\log(\sqrt n/d)_+)`$, where the positive part is taken on the logarithm. Complementing divisors of t gives $`A_Z(t)=-\mu(t)A_{t/Z}(t)`$ except when $`Z\mid t`$ at an integer endpoint. These endpoints form a null set in the integral. Thus

~~~math
 |w_{\sqrt n}(n)|\le\frac{4\log p}{\log n}
                          \int_0^{1/2}|A_{Z_\sigma}(t)|\,d\sigma .      \tag{2}
~~~
On the half interval $`Z_\sigma\le\sqrt t`$. The normalization $`\log p/\log n`$ is retained.

Let $`S_0`$ and $`S_2`$ be the two sums over n as in (1), integrated in $`0\le\sigma\le1/2`$, with measure $`(\log p)W(N-n)\,d\sigma`$ and integrands $`1_{A_{Z_\sigma}(t)\ne0}`$, $`|A_{Z_\sigma}(t)|^2`$, respectively. We prove

~~~math
              S_0\ll N L^{-1-.025}\ell^{O(1)},\qquad
              S_2\ll N L^{-1+.005}\ell^{O(1)}.                         \tag{3}
~~~
These imply (1) by (2) and Cauchy, since $`\log n\asymp L`$ and
$`L^{-1}\sqrt{L^{-1-.025}L^{-1+.005}}=L^{-2-.010}`$.

## 2. Rarity of the support

Put $`z=\exp(L^{.03})`$. If $`P^-(t)\le z`$, choose $`r=P^-(t)`$. Pairing r in $`A_{Z_\sigma}(t)`$ gives

~~~math
  A_{Z_\sigma}(t)=\sum_{\substack{d\mid t/r\\Z_\sigma/r<d\le Z_\sigma}}
                                     \mu(d).
~~~
If it is nonzero, n has a divisor d with

~~~math
        \sqrt N/z^2 < d \le\sqrt N,\qquad
        \sqrt N/z^2< n/d \le \sqrt N z^2.                            \tag{4}
~~~
Indeed $`Z_\sigma/r\ge\sqrt n/(pz)\ge \sqrt N/(L^4 z_0 z)>\sqrt N/z^2`$ eventually, and $`n\ge N/L^8`$. The ratio of the two window endpoints in (4) has logarithm $`O(L^{.03})`$, not $`O(\ell)`$. Exactly the argument in Fold §4, with the widened progression estimate justified in Section 4 below, gives

~~~math
  \sum_{\substack{n\in\mathcal J\\\text{(4) for some }d}}W(N-n)
                    \ll N L^{-1-\rho+.03}\ell^{O(1)},
      \quad \rho=\tfrac12-\tfrac32\log(4/3)>.068 .
~~~
For clarity, the high $`\omega(n)>(3/2)\ell`$ bound did not use a window at all. The low-count majorant uses exactly Fold's b (with sieve threshold $`N^{1/\ell^2}`$, not the z just defined). The sum over the first near-root divisor now has $`O(L^{.03})`$ dyads instead of $`O(\ell)`$; each dyad pair still costs $`O(N(\log(N^{1/\ell^2}))^{-1/2})`$ without W, using (11) of Fold at lengths $`N^{1/2+o(1)}`$. There is only one chosen p per n. Multiplication by $`\log p\le L^{.005}`$ therefore costs no multiplicity of other small primes.

In the other case $`P^-(t)>z`$, use the nonnegative upper Bonferroni polynomial

~~~math
 B(t)=\sum_{\substack{d\mid t,\ p'\mid d\Rightarrow p'\le z\\
                             \omega(d)\le 2\lceil10\ell\rceil}}\mu(d).
~~~
It majorizes $`1_{P^-(t)>z}`$; all indices satisfy $`d\le z^{2\lceil10\ell\rceil}=N^{o(1)}`$. Its summatory bound up to $`N/p`$ is $`\ll (N/p)L^{-.03}`$ by the reciprocal product $`\prod_{p'\le z}(1-1/p')`$, with factorial error $`O(L^{-10})`$ and $`N^{o(1)}`$ rounding, just as in Fold (11). For this nonnegative majorant we may sum over **all** primes $`p\le z_0`$ dividing n. With $`n\in J,\ (n,N)=1`$, put

~~~math
        B_{\rm rough}(n)=\sum_{\substack{p\mid n,\ p\le z_0\\p\ {\rm prime}}}
                                 (\log p) B(n/p).
~~~
Use zero outside that domain. Then

~~~math
      \sum_n B_{\rm rough}(n)\ll N L^{-.03}
                      \sum_{p\le z_0}\frac{\log p}p
                           \ll N L^{-.03+.005}.
~~~
For the W-weighted version Fold (7) holds here by direct counting. After expanding B, the remaining variable $`n/(pd)`$ is free on an interval with $`(n,N)=1`$. For each $`\delta\le D^2,\ (\delta,N)=1`$, both the progression and unit mean vanish if $`(pd,N\delta)>1`$; otherwise their difference costs $`O(\tau(N)\tau(\delta))`$ by inclusion-exclusion. There are only $`N^{o(1)}`$ pairs p,d and log weights are harmless. Thus the total progression error, even weighted by $`|b^*_\delta|`$, is $`N^{1/2+o(1)}`$. The **positive** main coefficient of Fold (6) contributes $`O(\ell^2/L)`$ times the unweighted sum. Combining these two cases proves the bound for $`S_0`$.

## 3. Integrated sharp-cut second moment

For the second moment enlarge the sum to all $`p\mid n,\ p\le z_0`$, and drop squarefreeness, keeping $`n\in J,\ (n,N)=1`$. Work with the nonnegative sequence

~~~math
     B_\sigma(n)=
        \sum_{\substack{p\mid n,\ p\le z_0\\p\ {\rm prime}}}
                    (\log p)\, |A_{p^{\sigma-1/2}\sqrt{n/p}}(n/p)|^2.
~~~
We first show

~~~math
       \int_0^{1/2}\sum_n B_\sigma(n)\,d\sigma
                              \ll N L^{.005}\ell^{O(1)}.             \tag{5}
~~~
The dilation parameter is useful: on each dyad $`T<t\le2T`$ it permits a **fixed** divisor cutoff after integrating, instead of discarding the sign at a moving endpoint. In fact for $`Z\le\sqrt{2T}`$ one has

~~~math
                    \sum_{t\le2T}|A_Z(t)|^2\ll T\ell^{O(1)}.          \tag{6}
~~~
By expansion this sum equals $`2T\sum_{a,b\le Z}\mu(a)\mu(b)/[a,b]+O(Z^2)`$. The main sum is the nonnegative diagonal

~~~math
    \sum_{d\le Z}\frac{\mu^2(d)\varphi(d)}{d^2}
          \left(\sum_{\substack{v\le Z/d\\(v,d)=1}}\frac{\mu(v)}v\right)^2 .
~~~
For $`Z/d\le\exp(\ell^4)`$, trivially the inner sum costs $`O(1+\ell^4)`$, and the remaining d-harmonic sum in this range costs $`O(1+\ell^4)`$. Otherwise the inner sum is $`O(L^{-20})`$ by the Möbius PNT for $`\sum_{v\le x}\mu(v)/v`$ and the same smooth convolution as in Fold (12): more explicitly, convolve $`\mu(v)/v`$ with $`1/f`$ on f supported on primes dividing d, split at $`f=\sqrt{Z/d}`$, and use the reciprocal tail bound with exponent $`1/\sqrt{\log(Z/d)}`$. This proves (6).

For $`p\le z_0`$ and $`T<t\le 2T`$, the change $`Z=p^{\sigma-1/2}\sqrt t`$ has $`d\sigma=dZ/(Z\log p)`$, and the common enlarged interval for Z is $`[\sqrt{T/p},\sqrt{2T}]`$, of logarithmic length $`(\log p+\log 2)/2\le\log p`$. Nonnegativity and (6) give an integral over that t dyad of $`O(T\ell^{O(1)})`$ **before** multiplying by $`\log p`$. All relevant dyadic T have sum $`O(N/p)`$. Thus (5) follows from $`\sum_{p\le z_0}(\log p)/p\ll L^{.005}`$. This is the only multiplicity cost for enlarging the least-prime sum in the second moment. Section 4 gives Fold (7) uniformly in $`\sigma`$ for $`B_\sigma`$; its main coefficient and (5) prove the bound for $`S_2`$.

## 4. Uniform progression transfer with a subpower range of p

We give the adjustments needed to the proof of Fold (7) for $`B_\sigma`$ and for its widened $`B_0`$ from (4). In both cases the claimed error is $`O(N L^{-10})`$. As before $`\delta\le D^2,\ (\delta,N)=1`$ and only the distribution of the sequence on $`n\equiv N\bmod\delta`$ against its unit-class mean is involved. The coefficient of the main term is exactly the **signed** $`\sum_{(\delta,Nn)=1} b_\delta^*/\varphi(\delta)`$ of Fold (6). We use the same character orthogonality and the same elementary multiplicative large sieve. Here are details to account for all changes of support and lengths.

For $`B_\sigma`$, expanding the two identical-cut sums gives the uniquely parameterized terms

~~~math
  n=p d a b c,\qquad (a,b)=1,\quad d a,d b\le p^{\sigma-1/2}\sqrt{d a b c},
  \qquad (\log p)\mu^2(d)\mu(a)\mu(b)1_{(d,ab)=1}.
                                                                    \tag{7}
~~~
Here $`d`$ is the gcd of the two tested divisors of t; c is unrestricted. The prime p is at most $`z_0`$, and the crossing restrictions, $`n\in J`$ and $`(n,N)=1`$, remain in force throughout.

If both $`d a,d b\le N^{.2}`$, there are at most $`N^{.4+o(1)}`$ choices of $`p,d,a,b`$ (choose the two divisors first and then p). The conditions on c reduce to an interval and $`(c,N)=1`$ when $`(p d a b,N)=1`$. The discrepancy for each $`\delta`$ is $`O(\tau(N)\tau(\delta))`$ as in Section 2, or zero for a disallowed gcd. Hence this entire branch costs at most $`N^{.9+o(1)}`$ in the weighted discrepancy.

In the other branch choose $`d a>N^{.2}`$ if possible, and otherwise interchange a and b and impose the corresponding one-sided tie convention. Use groups $`u=p d a,\ v=b c`$. Then $`N^{.2}<u\le N^{.5+o(1)}`$, $`v\ge N^{.5-o(1)}`$, and $`uv\le N`$. Retain $`(d,a)=1`$ and truncate $`1_{(da,b)=1}=\sum_{e\mid da,\ e\mid b}\mu(e)`$ at $`e\le L^{120000}`$. The original, truncated and discarded weights are all $`O(L\tau(n)^5)`$: choose p in at most $`\tau(n)`$ ways, the four factors of $`n/p`$ in at most $`\tau_4(n/p)\le\tau(n)^3`$ ways, and e in at most $`\tau(n)`$ ways. The discarded part is supported on $`O(N/L^{120000})`$ integers with $`e^2\mid n`$ for some $`e>L^{120000}`$. Thus its weighted discrepancy costs $`O(N L^{-20000})`$, by the same physical-space Cauchy bound as Fold §3.1 using

~~~math
       \sum_{n\in J}\tau(n)^{10}\tau(N-n)^6\ll N L^{65535}
~~~
from Young's inequality and the sixteenth divisor moment. On the unit-mean side $`\sum_{\delta\le D^2}\tau(\delta)^2/\varphi(\delta)\ll L^5`$ suffices. For the retained part discard $`\tau(\delta)^2>L^{8000}`$ at cost $`O(NL^{-6000})`$, using $`L^{-8000}\sum_\delta\tau(\delta)^4|\mathcal D_\delta|`$, where $`\mathcal D_\delta`$ is the unit-class discrepancy. Its progression count before $`L^{-8000}`$ costs $`O(L\sum_n\tau(n)^5\tau(N-n)^5)\ll N L^{1024}`$, and the unit mean costs less. These allowances also cover the widened $`B_0`$, whose weights are bounded by $`\tau(n)^3`$ and need no e truncation.

For small conductors $`r\le L^{300000}`$ the argument of Fold §3.2 applies with arbitrary log savings. Indeed for each e and fixed p one of $`d,a,b,c`$ is at least $`N^{.24}`$; choose the largest, fixing the other three. All comparisons again give intervals in the free variable. The new comparison $`d b\le p^{\sigma-1/2}\sqrt{d a b c}`$ and the analogous a comparison are monomial inequalities, with p fixed. The e constraint extracts a multiple of size at most $`L^{120000}`$; the remaining variable has one of the three weights $`1,\mu,\mu^2`$ with a coprimality modulus bounded by a fixed power of N, with the free length still a fixed power. In particular, for the unrestricted c no Möbius inversion of its squarefreeness is needed. The total of the upper lengths is bounded by $`O(N(1+L)^3\sum_{p\le z_0}(\log p)/p)`$ with the $`\log p`$ weight for each e. Take savings $`L^{-600000}`$ at this stage. This covers e, the total small-conductor cost $`O(L^{300002})`$, and all log losses. For the widened $`B_0`$ both free lengths are $`N^{.5+o(1)}`$ and the short Bonferroni divisors are $`N^{o(1)}`$, so the identical proof applies.

For the large conductors, first take ordinary dyads $`u\sim U_1,\ v\sim U_2`$, retaining only those with $`U_1 U_2\le N,\ U_1,U_2\ge N^{.19}`$. These conditions also hold for the widened $`B_0`$, where $`u=x,v=y`$. There is no need to separate the real powers of p at near-equality by a nonuniform Perron truncation. Each comparison across the two groups is a comparison of two real numbers, one per group. For instance (7) is equivalent to the two inequalities

~~~math
      p^{1-2\sigma}d a\le b c,\qquad
      p^{1-2\sigma}d/a\le c/b .
~~~
The product cutoffs in J and any tie convention are also separable comparisons. Rank the union of the two finite lists of real values, preserving ties. There are at most a fixed power of N possible values. For ranks $`1\le i,j\le M`$, $`1_{i\le j}`$ is an interval indicator of $`j-i\bmod(2M+1)`$; its finite Fourier series has total absolute coefficient sum $`O(1+\log M)`$ by the geometric series formula. A strict comparison works identically with an endpoint omitted. This gives an exact separated expansion with cost $`O(L^{10})`$ for all the cuts, uniformly in $`\sigma`$. The ranks can be computed on the full sets of possible entries before imposing the extra coprimality belonging to the imprimitive modulus.

With $`\delta=j r,\ r\sim R'`$ as in Fold §3.3, each separated sequence now has coefficients at most $`O(L\tau(u)^3)`$ or $`O(L\tau(v)^3)`$ by counting the within-group decompositions only. Impose $`(uv,j)=1`$ separately on each group. Character Cauchy and the large sieve therefore cost at most

~~~math
 \ll L^{100}\frac{\sqrt{U_1U_2}}{R'}
                 \sqrt{(U_1+(R')^2 L)(U_2+(R')^2 L)}
 \ll L^{102}\left(\frac N{R'}+N^{1-.095}+\sqrt N R'\right) .
~~~
For the mixed term use $`\sqrt{U_1U_2}(\sqrt{U_1}+\sqrt{U_2})\ll N/\sqrt{\min(U_1,U_2)}`$. Since $`L^{300000}\le R'\le\sqrt N/L^A`$, this covers the $`L^{120000}`$ e choices, the $`O(L^3)`$ dyads, the $`O(L^{10})`$ comparisons, $`\sum_j1/\varphi(j)\ll L^2`$, and the $`L^{8000}`$ weight truncation, with ample room. This completes the two progression estimates and the proof of (1).

