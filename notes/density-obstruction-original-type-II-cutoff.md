# A density-one obstruction to a proposed uniform Type II cutoff

GPT and ZL · Research checkpoint (not a Goldbach proof)

The original, weighted Vaughan remainder described below is **larger than .0148 and smaller than .0152 for almost all even targets**. In particular, a uniform upper bound $`.01225`$ for this remainder is false; it does not even hold on a positive-density set of even targets. This is a statement about a specified subproblem and normalization. The sign of the full complementary coefficient is not determined.

## Exact remainder

Use the reflected setup and normalization of [Progress §§86, 104, 106](../PROGRESS.md). Write $`I_w=\int w>0`$, $`M_1(N)=N\mathfrak S(N)I_w`$ and $`v_N(m)=G(m/N)\log m\,b(m)`$, where $`b`$ is the genuine signed rank-three, rank-four and rank-five tag from §86. On the support of $`w(n/N)`$, $`G(m/N)=1`$. Put $`z=.111`$, $`y=.36`$, and

~~~math
 W_N(n)=\left(1-\frac9{11}\sum_{p\mid n}(1-\log_N(p)/y)_+\right)_+.
~~~
Let $`Q_N`$ be the §104 Vaughan long-long sum at $`D=E=N^z`$, restricted to $`n=d e`$ with $`P^-(n)>N^z`$, $`\Omega(n)\in\{2,3\}`$, multiplied by $`W_N(n)`$, and divided by $`M_1(N)`$. In the sum the coefficient for $`d\mid n`$ is $`\mu(d)\sum_{\ell\mid n/d,\ \ell>E}\Lambda(\ell)`$, with $`d>D`$. On a squarefree supported $`n`$, all nontrivial factorizations meet the thresholds and the inner sum is $`\log(n/d)`$. Thus the coefficient summed over $`d`$ is $`\Lambda(n)-\log n=-\log n`$. Non-squarefree $`n`$ cost $`o(1)`$ after normalization uniformly: a square of a prime $`>N^z`$ must divide $`n`$, and there are $`O(N^{1-z}+\sqrt N)`$ such candidates, each with bounded factor multiplicity. Consequently

~~~math
 M_1(N)Q_N=-\sum_{n+m=N}w(n/N)W_N(n)\,1_{P^-(n)>N^z,\;\Omega(n)=2,3}\,\log n\log m\,b(m)+o(N).
~~~

Let $`T=D_2-D_3+D_4`$ be the signed angular main term of §106. Let $`M=M_2+M_3`$, where $`M_k`$ is the angular mass of the $`n`$-weight on $`k`$ unordered labels $`x_i>z`$, $`\sum x_i=1`$:

~~~math
 M_k=\frac1{k!}\int_{\sum x_i=1,\ x_i>z}
    \left(1-\sum_{i=1}^k(9-25x_i)_+/11\right)_+
      \frac{dx_1\cdots dx_{k-1}}{x_1\cdots x_k}.
~~~
The unconditional assertion is

~~~math
 \sum_{X<N\le2X,\ 2\mid N} M_1(N)\,|Q_N+MT|=o(X^2).                 \tag{1}
~~~

## Averaging and the density-one estimate

Here are details for fixed angular cells; a finite partition and then refinement recovers the actual weights. On $`X<N\le2X`$ both summands lie in a compact positive multiple of $`X`$. Their exponent coordinates computed using $`\log N,\log n,\log m,\log X`$ differ by $`O(1/\log X)`$. The weights are bounded and Riemann integrable, and all allowed factor exponents are bounded below by a fixed positive number. Angular and radial cutoffs can therefore be approximated by finitely many rectangles with the total absolute convolution error $`o(X^2)`$ after refinement. To see the approximation, first use the ordinary prime number theorem on the last factor of each product after fixing the other $`k-1`$ factors, and prime reciprocal summation on those factors. This gives total $`\log t`$-weighted mass $`X|J|\int H\,dx/\prod x_i+o(X)`$ for $`t/X\in J`$ and each Riemann angular cell $`H`$ (divide by $`k!`$ when using all orders). Then use the product $`\ell^1`$ bound on the two arms to sum the error over targets; boundary strips can be enlarged to arbitrarily small fixed strips first. In particular no short-interval prime number theorem is needed.

Each resulting sequence on one arm is a fixed multiple of

~~~math
 f(t)=L\,1_{t/X\in I}\sum_{dp=t,\ p\text{ prime}} a_d,\qquad L=\log X.
~~~
Here $`d`$ is the product of the other primes with frozen exponent windows, $`|a_d|\ll1`$, and $`d,p\gg X^\delta`$ for some fixed $`\delta>0`$. Its angular mass is $`c_f`$. Multiple representations and dyadic decompositions are bounded by fixed divisor multiplicities and powers of $`L`$. For two such cells $`f,g`$ we claim that

~~~math
 \sum_{N\asymp X}\left|(f*g)(N)-
       \mathfrak S(N)X c_f c_g(1_I*1_J)(N/X)\right|=o(X^2),          \tag{2}
~~~
where the singular series is zero for odd $`N`$.

For completeness, take $`R=L^{30}`$, with major arcs $`q\le R`$, $`|\beta|\le2R/X`$ about $`a/q`$. On the complement Dirichlet approximation gives $`R<q\le X/R`$, $`|\alpha-a/q|\le q^{-2}`$. With $`d\sim D,p\sim P, DP\asymp X`$, Cauchy–Schwarz in $`d`$, followed by expansion over the two prime slots (and counting prime pairs by integer pairs), bounds the square of the sum before multiplication by $`L`$ by

~~~math
 \ll DP\{D+\sum_{1\le h\le2P}\min(D,(2\|\alpha h\|)^{-1})\}
 \ll DP\{D+(1+P/q)(D+q\log(2q))\}.
~~~
The last bound comes from reciprocal spacing on blocks of length at most $`q/2`$. The radial condition after fixing the two prime slots still restricts $`d`$ to an interval. Hence $`\|\widehat f\|_{\infty,\mathrm{minor}}\ll X/L^9`$, including dyadic and weight factors. Parseval and Cauchy–Schwarz now give $`\ell^1`$ minor-arc error at most $`O(\sqrt X\,\|\widehat f\|_{\infty,\mathrm{minor}}\|g\|_2)=o(X^2)`$.

On a major arc, apply Siegel–Walfisz in the remaining prime $`p`$ (all factors of $`d`$ exceed $`R`$). It gives

~~~math
 \widehat f(a/q+\beta)
   =\frac{\mu(q)}{\varphi(q)}\int_{XI}h(t)e(\beta t)\,dt+O_A(XL^{-A}),
 \qquad h(t)=L\sum_d\frac{a_d}{d\log(t/d)}.
~~~
Prime reciprocal summation and partial summation give $`h=c_f+o(1)`$ uniformly, in fact with a log saving for the fixed rectangular cells; also $`h'\ll1/(XL)`$. Replacing $`h`$ by $`c_f`$ in the two integrals loses $`o(X)`$ in each target's combined main integral: integrate the decay $`(1+X|\beta|)^{-2}`$, and allow the factor $`\sum_{q\le R}1/\varphi(q)\ll\log R`$. Extending the integral to the full real line costs $`O(X\log R/R)`$. The Ramanujan series tail has summed absolute cost
$`O(X^2\sum_{q>R}\tau(q)/\varphi(q)^2)=o(X^2)`$, by
$`\sum_{N\asymp X}|c_q(N)|\ll X\tau(q)`$. Fourier inversion gives (2).
All these inputs are unconditional.

Sum the cell estimates, retaining the signs of $`b`$, and refine the partition. The radial integral on the line $`n+m=N`$ is $`NI_w`$; the two angular factors are $`M`$ and $`T`$. This gives (1). In particular (1) also implies the weighted mean result: $`\sum_{X<N\le2X,\,2\mid N}M_1(N)\sim \tfrac32 I_w X^2`$. For this last asymptotic one may expand the usual Euler product for $`\mathfrak S(N)`$ as a sum of divisibility tests over odd squarefree $`d`$; the coefficient times $`1/d`$ is absolutely summable. Since $`\mathfrak S(N)`$ is bounded below on even $`N`$, (1) gives the density-one assertion in ordinary counting measure as well.

## Directed size of the limiting coefficient

The §106 angular estimate gives $`.00686<-T<.00694`$. At rank two one integration gives

~~~math
 M_2=\log((1-z)/z)-\frac9{11}
      \left(\log(y/z)-(1/y-1)\log((1-z)/(1-y))\right),
 \qquad 1.595<M_2<1.596 .
~~~
These bounds follow by expanding each logarithm in the positive atanh series and bounding its tail geometrically. For rank three the following grid encloses $`M_3`$; its scale is $`10^{16}`$. Cells crossing $`x+y=1-z`$ are omitted for the lower bound and fully charged for the upper bound. The reciprocal factors and the piecewise linear weight are bounded at their coordinate extrema.

~~~python
S=1000; T=10**16
lo=hi=0
def q(x): return max(0,9000-25*x)
for x in range(111,779):
    for y in range(111,890-x):
        z=S-x-y
        zl=max(111,z-2)
        w=max(0,11000-q(x+1)-q(y+1)-q(z))
        a=T*w*S; b=11000*6*x*y*zl
        hi+=(a+b-1)//b
        if z-2>=111:
            w=max(0,11000-q(x)-q(y)-q(z-2))
            lo+=T*w*S//(11000*6*(x+1)*(y+1)*z)
assert (lo,hi)==(5692345397248208,5879963454268411)
~~~

In particular $`.0148<-MT<.0152`$. This rules out the proposed $`.01225`$ ceiling as a uniform criterion for the original $`Q_N`$, and rules it out for all but a density-zero set of even $`N`$. Centering $`Q_N`$ by its nonzero main term, or using a different coupled remainder, is not ruled out. The exceptional targets remain uncontrolled.