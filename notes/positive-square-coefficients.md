# Positive-square coefficients used in the marked estimates

The following Euler-product evaluation is extracted from a square calculation. In this note $`N`$ is even, $`L=\log N,\ l=\log L,\ D=N^{1/4}L^{-A/2}`$ with fixed $`A\ge10^6`$. Put $`b_d=\mu(d)(\log(D/d))_+/\log D`$ and $`\lambda(h)=\sum_{[d,e]=h}b_d b_e`$; brackets denote the least common multiple. The two sums used below are

~~~math
 \mathcal M_1=\sum_{(h,N)=1}\frac{\lambda(h)}{\varphi(h)},\qquad
 \mathcal M_2=\sum_{h,k}\frac{\lambda(h)\lambda(k)}{[h,k]}1_{(h,k)\mid N}.
~~~
Here $`\mathfrak S(N)`$ is the full binary singular series and $`H=\mathfrak S(N)N/(2L^2)`$. For use with the reflected square $`W=w_D^2`$, the argument also applies after excluding additional divisor primes or putting different logarithmic cutoffs in the two factors, with the corresponding local Euler factor and the smaller logarithmic endpoint.

## 4. Evaluation with uniform dependence on N


Put $`Y=\log D`$. We prove

~~~math
      \mathcal M_j=\frac{\mathfrak S(N)}{Y^j}
                    +O\left(\frac{l^{O(1)}}{Y^{j+1}}\right),
                      \qquad j=1,2 .                               \tag{6}
~~~
The scale is $`Y=(1/4+o(1))L`$ and $`\mathfrak S(N)\gg1`$.

For one pair of divisor variables use the formal local expression $`U=u+v-uv`$, with $`u=p^{-s},v=p^{-t}`$ standing for powers of the two indices. For the second pair use $`V=x+y-xy`$ with independent variables. Before the logarithmic cutoffs, the local series of these two sums, including the Möbius signs, are respectively

~~~math
  1-\frac{1_{p\nmid N}U}{p-1},\qquad
  1-\frac{U+V}{p}+\frac{1_{p\mid N} UV}{p}.
~~~
Divide each local series by one copy per pair of

~~~math
    Z_p(u,v)=\frac{(1-u/p)(1-v/p)}{1-uv/p},
~~~
the factor of $`\zeta(1+s+t)/(\zeta(1+s)\zeta(1+t))`$. The remaining series has coefficients $`h_j(\mathbf a)`$ in $`2j`$ indices. They obey

~~~math
 \sum_{\mathbf a}|h_j(\mathbf a)|
       \left(1+\log\prod_i a_i\right)^2\ll l^{O(1)},\qquad
 \sum_{\mathbf a}h_j(\mathbf a)=\mathfrak S(N).                      \tag{7}
~~~
Indeed, expanding the geometric denominators, the absolute sum of nonconstant local coefficients, also with the square of their total degree inserted, is $`O(1/p^2)`$ for $`p\nmid N`$ by cancellation to first order, and $`O(1/p)`$ otherwise. For the two logarithmic moments insert $`\log p`$ per degree and expand the square. Splitting primes dividing N at $`L^2`$ gives $`\sum_{p\mid N}1/p\le\log l+O(1)`$ and $`\sum_{p\mid N}(\log p)^j/p\ll l^j`$ for $`j=1,2`$. This proves the absolute estimate. Evaluation at all variables equal to one gives the displayed singular series, including the factor at two.

For the remaining zeta quotient put

~~~math
 \Psi(X)=\sum_{m\le X}\frac{\mu(m)}m\log(X/m)
            =1+O((1+\log X)^{-2})\quad(X\ge1).
~~~
This standard consequence of the classical prime number theorem follows by partial summation from the Möbius PNT with an arbitrary fixed logarithmic saving and the two sums $`\sum\mu(m)/m=0,\ \sum\mu(m)\log m/m=-1`$ from $`1/\zeta`$ at 1. Take $`\Psi(X)=0`$ for $`X<1`$. After convolution with one fixed pair of indices $`a,b`$ from (7), the two unnormalized log cutoffs on the zeta quotient give exactly

~~~math
      \sum_{r\le D/\max(a,b)}\frac1r
           \Psi(D/(ar))\Psi(D/(br))
        =Y+O(1+\log(ab)).                                          \tag{8}
~~~
For nonempty ranges, each error against 1 is summable with the harmonic weight by grouping r into blocks according to the integer part of $`\log(D/(r\max(a,b)))`$. The empty range also satisfies (8). Use (8) for each pair, multiply, apply (7) to the error terms and finally divide by $`Y^{2j}`$. This proves (6).
