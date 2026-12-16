# A two-almost-prime receipt on small fixed-target rows

GPT and ZL · Research note

For each sufficiently large even $N$, restrict the actual row primes to $N^{.03}\le r\le N^{.04}$ and $r\nmid N$. In each such dyad $r\asymp R$, outside $O_A(R/(\log N)^A)$ rows for any fixed $A$, there are at least
~~~math
             .04\,\mathfrak S(N)\frac{N}{r\log N\log(N/r)}
~~~
genuine primes $k$ such that $.001N\le m=N-rk\le .999N$ is squarefree and has at most **two** prime factors. This uses [the fixed-target row sieve level](fixed-target-row-sieve-level-three-almost-primes.md) followed by switching the three-prime term. The range is deliberately much smaller than the $.41$–$.42$ balanced range. This does not identify prime $m$, and is not a bound on the project’s $0.539$ variance.

## 1. Lower-bound a weighted original row

Use $a=1/8$, $b=27/80$, and $\lambda=223/250$. On $N^a$-rough $m$ put
~~~math
 W(m)=1-\lambda^{-1}\sum_{\substack{N^a\le \ell<N^b\\\ell\mid m}}
                         (1-\log\ell/(b\log N)),
~~~
where $\ell$ is prime. On squarefree $m$ with at least four factors this is nonpositive, since $\lambda<4-1/b$. It is at most one on all inputs. The same lower/upper linear sieve calculation as in the three-almost-prime note, with these parameters instead, gives the weighted lower coefficient
~~~math
  C_{\rm low}=2\left[
       2\log 3-\frac{2\log(b/a)+(2-1/b)\log((.5-a)/(.5-b))}{\lambda}
                         \right]>1.7459 .
~~~
The scale is the number of left primes multiplied by $\mathfrak S(N)/\log N$. The width of the specified interval for $m$ gives the factor $.998$, so the lower weighted count is
~~~math
      ( .998 C_{\rm low}-o(1))\,
                 \mathfrak S(N)\frac{N}{r\log N\log(N/r)}
~~~
outside the negligible exceptional rows. The marked linear sieve parameter runs between $(.5-b)/a=1.3$ and $3$. Squareful rough points can be removed from this count: each absolute weight is bounded, and the number of these points per row is $O((N/r)N^{-a}+\sqrt N)$ by the one-class square-divisor count.

## 2. An upper bound for the switched three-prime contribution

It remains to subtract the positive weight on $m=p_1p_2p_3$, $p_1<p_2<p_3$ all at least $N^a$. Let $L=\log N$. In the angular domain
~~~math
        a\le x\le y\le 1-x-y,\qquad z=1-x-y,
~~~
define
~~~math
 W_+(x,y,z)=\max\left(0,1-\lambda^{-1}
                \sum_{t\in\{x,y,z\}}\max(0,1-t/b)\right).
~~~
The elementary angular bound needed below is
~~~math
        \iint \frac{W_+(x,y,1-x-y)}{x y(1-x-y)}\,dx\,dy
                    \ \le\ .399103 .
~~~
We use a finite conservative upper sum, not a floating-point approximation. Partition $x,y$ in squares of side $1/G$, $G=8000$. Include squares with lower integer coordinates $i,j$ satisfying $G/8\le i\le j$ and $i+2j\le G$. Take $(i+1)/G,(j+1)/G,(G-i-j)/G$ for the weight (which is nondecreasing in each coordinate), and $i/G,j/G,\max(G/8,G-i-j-2)/G$ for the denominator. This bound includes every intersecting square, including partial boundary squares. The following integer replay rounds each summand upwards:
~~~python
G, S = 8000, 10**14
total = 0
for i in range(G // 8, G // 3 + 1):
    for j in range(i, (G - i) // 2 + 1):
        wlo = max(G // 8, G-i-j-2)
        debt = sum(max(0, 27*G-80*t) for t in (i+1,j+1,G-i-j))
        wn = max(0, 223*27*G - 250*debt)
        den = 223*27*i*j*wlo
        total += (wn*S + den-1)//den
assert total == 39910224676853
~~~

For each square take the outer product set with the two prime intervals it specifies and a third prime at least $N^{j/G}$, with product at most $N$. This contains every genuinely sorted triple in the square and is of the product-of-distinct-primes form. Its population is at most $(1+o(1))N/L$ times the denominator-only upper summand of the square. Indeed fix the first two prime factors in their intervals and upper-bound the third by $\pi(N/(p_1p_2))$; its logarithm is at least $L\max(a,1-x_{\rm hi}-y_{\rm hi})$ whenever there is a triple, with the following harmless boundary treatment: count products below $N/L^4$ separately by $O(N/L^4)$ per square. On the remaining products the third prime has exponent at least $1-x_{\rm hi}-y_{\rm hi}-4\log L/L$ and at least $a$, which yields the denominator used above up to $1+o(1)$. Prime harmonic sums over the first two intervals give the other two denominator factors. The positive weight on an actual triple in the square is at most the chosen upper weight because its three log exponents sum to at most one. There are finitely many squares independent of $N$.

To sieve the left $k$ for each switched product set, use level $D_s=N^{.455}$ and sift at $z_s=N^{.45}$. A genuine prime $k$ in the original central range survives this sieve. The conditions $d\mid k$, $m=N\bmod r$ combine to $m=N\bmod rd$ for $(d,rN)=1$. Use Bombieri–Vinogradov for the product of distinct primes in fixed power intervals, in the form of [Liu–Park–Song, Theorem 3.2](https://people.math.harvard.edu/~pspark/boundedgaps.pdf#page=9), at scale $N$ with $rd\le N^{.495}$. Sum the errors over the literal $r$ and $d$; the multiplicity of $rd$ is bounded by divisor powers, which are absorbed by the usual interpolation and divisor moments. The product count in the reduced main term differs from the unrestricted product-set size by at most $O(\tau(rd)N^{1-a})$, since any prime divisor of $rd$ which divides a product must be at least $N^a$. After the factor $1/\varphi(rd)$ this error has a power margin in the total sum. This yields precisely the ordinary local sieve density $1/\varphi(d)$ and total population equal to the product population divided by $r-1$. Sieve primes dividing $Nr$ are omitted for the upper bound. The same dimension-one Euler product as before applies.

The linear-sieve upper coefficient at $s=\log D_s/\log z_s$ is $2e^\gamma/s$. Hence the switched upper bound, after the above sum of weighted populations, is at most
~~~math
        \left(\frac{2(.97)}{.455}(.399103)+o(1)\right)
        \mathfrak S(N)\frac{N}{r L\log(N/r)}
        < (1.7017+o(1))\mathfrak S(N)\frac{N}{r L\log(N/r)}.
~~~
Here $\log(N/r)/L\le .97$ on the chosen band. The total progression error over each dyad is smaller than $N L^{-M}$ for every fixed $M$, so Markov's inequality gives the stated exceptional-row bound even after summing the fixed angular partition.

Subtracting this upper bound from the original lower bound leaves more than $.04$ on its scale, since $.998(1.7459)-1.7017>.04$. The residue counts only prime or semiprime $m$. At $r$ in the original balanced band the same switching calculation is not strong enough: the modulus reserve for the switched sift would be much smaller. The proof therefore stops at the stated small rows rather than extrapolating the numerical gain.


## 3. A wider range with a smaller certified constant

One can extend the receipt to $N^{.03}\le r\le N^{.07}$ with the constant $.01$ in place of $.04$, and the same dyadic exceptional-row statement. On each dyad $R\le r<2R$ take $D_s=N^{.499}/(2R)$ and $z_s=D_s N^{-.005}$. This keeps a fixed reserve for the product progression theorem, since $rD_s\le N^{.499}$, and keeps the linear upper-sieve parameter in a fixed compact subinterval of $(1,3)$. With $\rho=\log R/\log N$, the coefficient of the switched bound is now at most
~~~math
         \frac{2(1-\rho)}{.499-\rho}\, .399103+o(1).
~~~
The ratio is increasing in $\rho$, so for $\rho\le .07$ this is at most $1.730377+o(1)$. The original row lower coefficient is still greater than $1.742408-o(1)$. This gives the rounded-down $.01$ on the stated band only. No change to the original balanced row variance follows.
