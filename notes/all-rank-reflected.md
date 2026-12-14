# Fixed-rank moments at a specified reflected level: the missing scalar

This is an application of the parity mechanism of the asymptotic sieve, not a claim of novelty for that mechanism. For background see [Friedlander–Iwaniec, On Bombieri's asymptotic sieve](https://www.numdam.org/item/ASNSP_1978_4_5_4_719_0/) and [Ford, On Bombieri's asymptotic sieve](https://ford126.web.illinois.edu/wwwpapers/asymsieve.pdf). We give the argument for the varying even target, the singular series with primes dividing the target, and a finite-level error. The extra distribution hypothesis below is **not proved**.

## 1. Setup and statement

Use the notation of the [cubic comparison](cubic-prime-triple.md) (CP). Thus $`N`$ is even, $`\ell=\log N,\ \nu t=\log_N t,\ J=[N/\ell^8,N/2)`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, and

~~~math
 \mathcal E U=H^{-1}\sum_{n\in J} b(N-n)U(n),\qquad G=\mathcal E P
~~~
for the genuine prime indicator P on the left and a column $`0\le b\le1`$ on the right, vanishing when its argument shares a prime with N. For true $`b=P`$, $`G=g(N)/(2H)+o(1)`$, with g the ordered Goldbach count. Fix $`0<\epsilon<10^{-3}`$, $`\alpha=2\epsilon,\ z=N^\alpha`$. The hypothesis here is CP (3), explicitly

~~~math
 \sum_{\substack{h\le N^{1-\epsilon}\\(h,N)=1}}
 \left|\sum_{\substack{n\in J\\h\mid n}} b(N-n)
              -\frac1{\varphi(h)}\int_J\frac{dt}{\log(N-t)}\right|=o(H).
                                                                    \tag{1}
~~~
Only the specified reflection on J is tested. A statement as $`\epsilon\downarrow0`$ assumes (1) at every sufficiently small **fixed** $`\epsilon`$, taking N to infinity first.

For a vector of positive integers $`\mathbf a=(a_1,\ldots,a_r)`$, $`r\ge1,\ D=\sum a_i`$, let

~~~math
 W_{\mathbf a}(n)=
   \sum_{\substack{n=p_1\cdots p_r\\p_i\ {\rm distinct\ primes}}}
                     \prod_{i=1}^r(\log_n p_i)^{a_i},
 \qquad W_{\mathbf a}^{z}(n)=1_{P^-n>z}W_{\mathbf a}(n).
~~~
Factorizations here are **ordered**. Set $`\sigma_r=1+(-1)^{r-1}(G-1)`$. Then

~~~math
 \boxed{\displaystyle
 \mathcal E W_{\mathbf a}^{z}
  =\sigma_r\frac{\prod_i(a_i-1)!}{(D-1)!}
       +O\!\left(20000 D^3 4^D D!\,\epsilon\right)+o_{\epsilon,D}(1).
       }                                                            \tag{2}
~~~
The outer coefficient 20000 may be used as written (absolute error at most the displayed cost before the little-oh). In the genuine prime case one may also use $`W_{\mathbf a}`$, with an additional $`O_r(\epsilon)+o_{\epsilon,r}(1)`$, by §4. For $`r=1`$ both sides are just G, without any error. In rank two,

~~~math
 G+\mathcal E W_{1,1}^z=2+O(\epsilon)+o_\epsilon(1);
~~~
the weight on one squarefree semiprime is twice the product of its logarithms. In rank three, $`W_{1,1,1}^z=6Z_\alpha`$, and (2) gives $`G/2`$ as its main term, consistent with the more efficient constant in CP. In particular $`0\le G\le 2+O(\epsilon)+o_\epsilon(1)`$.

## 2. What the tested divisors evaluate

Introduce independent formal symbols $`X_j`$ of degree j, and $`Y_j=X_j/j!`$. Set

~~~math
 \sum_{v\ge0} B_v u^v=\exp\left(\sum_{j\ge1}Y_j u^j\right).
~~~
On nonconstant monomials extend two rules linearly:

~~~math
  \mathcal L(X_{a_1}\cdots X_{a_r})=\mathcal E W_{\mathbf a}^z,
 \qquad \mathcal M(X_{a_1}\cdots X_{a_r})=
                          \frac{\prod_i(a_i-1)!}{(D-1)!}.
~~~
These are linear functionals, **not** homomorphisms: distinct ordered slots are always required.

Let $`\mathbf c=(c_1,\ldots,c_k)`$ be another positive vector, possibly empty, $`v\ge2,\ D=v+\sum c_i`$. We claim

~~~math
 \left|(\mathcal L-\mathcal M)(X_{c_1}\cdots X_{c_k}\,v!B_v)\right|
                 \le10000 D^2\epsilon+o_{\epsilon,D}(1).              \tag{3}
~~~
For squarefree rough n, first select distinct ordered marked primes $`p_i\mid n`$ with product l, weight $`\prod(\log_n p_i)^{c_i}`$, then form

~~~math
                \sum_{d\mid n/l}\mu(d)\,(\log_n(n/(ld)))^v .
~~~
Expanding the power and summing over d retains precisely the allocations of v labelled places using **every** unmarked prime at least once. For j unmarked primes of multiplicities $`e_1,\ldots,e_j`$, the factor $`v!/(j!\prod e_i!)`$ accounts for the allocations and the ordered prime convention. With no unmarked prime the expression is zero. This is exactly the polynomial in (3). Its $`\mathcal M`$-value is

~~~math
   \frac{v!\prod_i(c_i-1)!}{(D-1)!},
~~~
since the remaining combinatorial factor is the coefficient of $`u^v`$ in
$`\exp(\sum_{j\ge1}u^j/j)=(1-u)^{-1}`$.

Write $`h=ld`$ and

~~~math
 M_{\mathbf c}(h)=\sum_{\substack{p_i\mid h\\p_i\ {\rm distinct}}}
                          \prod_i(\nu p_i)^{c_i},
~~~
with empty value 1 when $`k=0`$. On squarefree $`h\le N`$, $`0\le M_{\mathbf c}(h)\le1`$ by comparison with $`(\sum_{p\mid h}\nu p)^k`$. The sign of the remaining d is $`(-1)^k\mu(h)`$. Replacing the logarithms to base n by $`\nu`$, and $`\log_n(n/h)`$ by $`1-\nu h`$, costs $`o_{\epsilon,D}(1)`$ since $`|1-\nu n|\ll\log\ell/\ell`$, the rough mass is $`O_\epsilon(1)`$ by CP §2, and both the slot and divisor counts are bounded at fixed $`\epsilon,D`$. Drop $`h=n`$ before that replacement; it was zero. Every proper h is at most $`N^{1-\alpha}`$. Upon lifting the squarefree restriction on n, square factors cost $`O_{\epsilon,D}(N^{1-\alpha}/H)`$: each extra row is still rough with bounded marked multiplicity and has a square prime factor $`>z`$.

It follows that the $`\mathcal L`$-value in (3) is

~~~math
 \sum_{h\in\mathcal D}(-1)^k\mu(h)M_{\mathbf c}(h)(1-\nu h)^v U_h
                                   +o_{\epsilon,D}(1),
~~~
where $`\mathcal D,U_h`$ are exactly CP (5). The bracket construction of CP §§3–4 now applies, with the upper and lower assignments interchanged when k is odd. The new absolute weight is bounded by $`(1-\nu h)^2`$. Each full modulus still recovers h by its part supported above z, so (1) suffices with no extra multiplicity. By CP (8)–(9), replacing $`U_h`$ by $`e^{-\gamma_E}/(\alpha h)`$ has total error at most

~~~math
                    3366\alpha+o_{\epsilon,D}(1),                  \tag{4}
~~~
using $`2(1504+179)=3366`$, without the cubic's factor 3.

In the reciprocal measure the marked primes contribute positive densities $`t_i^{c_i-1}dt_i`$. Their signs cancel the prefactor $`(-1)^k`$. The remaining unmarked divisors have signed cumulative function $`\varrho(u/\alpha)`$ including the unit atom, by CP §4. The mutual coincidences, repeated marked primes and factors dividing N cost $`o_{\epsilon,D}(1)`$ by the same reciprocal-square and large-prime bounds. The limiting reference expression at fixed $`\epsilon,D`$ is

~~~math
 \frac{e^{-\gamma_E}}\alpha
 \int_{\substack{t_i>\alpha\\s=1-\sum t_i\ge\alpha}}
   \left(\prod_i t_i^{c_i-1}\right)
           \int_{[0,s-\alpha]}(s-u)^v\,d\varrho(u/\alpha)\ d\mathbf t.
                                                                    \tag{5}
~~~
For no marks the outer integral means evaluation at $`s=1`$. The positive-dimensional boundaries have zero limiting measure, with the unit kept separately.

Extending the inner integral to s costs at most $`\alpha^v`$ before the outer scale, since the Dickman cumulative decreases from 1. Integration by parts on the full interval gives $`v\int_0^s (s-u)^{v-1}\varrho(u/\alpha)\,du`$. Using

~~~math
       \int_0^\infty\varrho(x)dx=e^{\gamma_E},\qquad
       \int_0^\infty x\varrho(x)dx\le2e,
~~~
this differs after scaling from $`v s^{v-1}`$ by at most $`2e v(v-1)\alpha`$, by Lipschitz continuity of $`(s-u)_+^{v-1}`$. The second integral bound follows from CP §4. For the first, the signed convolution series of CP §4 at cutoff 1 gives

~~~math
 t\int_0^\infty e^{-tx}\varrho(x)dx
       =\exp\left(-\int_1^\infty e^{-tx}\frac{dx}{x}\right)
       \sim e^{\gamma_E}t\quad(t\downarrow0).
~~~
Here the elementary expansion of the last integral is $`-\log t-\gamma_E+o(1)`$, also obtained by integration by parts from $`\Gamma'(1)=-\gamma_E`$.

The remaining integrand weights do not exceed 1 on the simplex. Restoring the deleted $`t_i\le\alpha`$ and $`s<\alpha`$ in the main expression costs at most $`v(k+1)\alpha`$, using the factor $`s^{v-1}`$ at the latter wall. The full Dirichlet integral is $`v!\prod(c_i-1)!/(D-1)!`$. Together with (4), the error is at most $`(3366+1+2ev(v-1)+v(k+1))\alpha+o_{\epsilon,D}(1)`$, proving (3).

## 3. Only a single scalar survives the finite polynomial tests

Modulo the ideal generated by $`B_2,B_3,\ldots`$, taking a formal logarithm gives

~~~math
        Y_j\equiv P_j:=(-1)^{j-1}Y_1^j/j .
~~~
In particular

~~~math
  X_{a_1}\cdots X_{a_r}
   \equiv (-1)^{r-1}\frac{\prod(a_i-1)!}{(D-1)!}X_D.                \tag{6}
~~~
The following bound makes the operation legitimate for approximate evaluations. In the Y variables use the sum of absolute polynomial coefficients as norm. One has

~~~math
              Y_j-P_j=\sum_{b=2}^j C_{j,b}(Y) B_b,\qquad
                       \sum_b\|C_{j,b}\|\le4^j .
~~~
Indeed subtract $`\log(1+Y_1u)`$ from the logarithm and use

~~~math
     \sum_{m\ge1}\frac{(-1)^{m-1}}m
        \left(\frac{\sum_{b\ge2}B_b u^b}{1+Y_1u}\right)^m ,
~~~
factoring out one $`B_b u^b`$ from the numerator. At radius $`x=1/4`$ the majorant $`A=\sum_{b\ge2}\|B_b\|x^b=e^{x/(1-x)}-1-x`$ is below .146. The total norm series after removing that one $`B_b`$, keeping its $`u^b`$, is bounded by
$`x^2/(1-x)^2\cdot(1-A/(1-x))^{-1}<1`$.
All terms are homogeneous in weighted degree.

Telescoping the product of the $`Y_{a_i}`$ against the $`P_{a_i}`$, and then subtracting the multiple $`(-1)^{r-1}D Y_D/\prod a_i`$, costs at most $`2D4^D`$ in the coefficients of the $`B_b`$'s. Returning to the X product on the left of (6) costs at most $`D!`$, and each monomial times $`B_b`$ in Y variables satisfies (3) with **no increase** by its factorial normalization. Hence evaluating the difference in (6) under $`\mathcal L-\mathcal M`$ costs at most $`20000D^3 4^D D!\epsilon+o_{\epsilon,D}(1)`$. Since $`\mathcal L(X_D)=G`$ and $`\mathcal M(X_D)=1`$, this proves (2).

## 4. Removing the small factors for a true right prime

This paragraph uses actual primality on the right. For $`r\ge2`$, order the r factors by magnitude, write their largest as q, put $`l=n/q`$, and pay at most $`r!`$ permutations. We have $`q>N^{1/(2r)}`$ eventually and $`l\le N^{1-1/(2r)}`$. To remove the roughness condition it is enough to treat a prime factor of l at most z. A nonzero true row has $`(l,N)=1`$. For fixed l the count of q with q and $`N-lq`$ prime in the stated ranges is

~~~math
          \ll_r \frac{\mathfrak S(N)N}{l\ell^2}
                               +O_r(N^{1/(4r)}).                   \tag{7}
~~~
For example sieve q and $`N-lq`$ simultaneously through $`N^{1/(100r)}`$ by even order 6 and the log-halved bands from CP §3, now for at most two forbidden roots at a prime. There are two except at primes dividing $`Nl`$, where there is one. The total rate per band is bounded by an absolute constant and survival bounded away from zero after a fixed initial segment is sieved exactly, so the upper bracket costs a bounded factor (use $`C^{7+2i}/(7+2i)!`$ instead of the numerator in CP (6)). The auxiliary exponent is at most $`18/(100r)+o(1)`$; at each auxiliary divisor c the rounding error is at most $`2^{\omega(c)}`$. The local product is $`\ll_r\mathfrak S(N)/\ell^2`$, since the primes of l not dividing N are odd and number at most $`r-1`$. This proves (7).

Summing the rounding cost over l is $`o_r(H)`$. Every factor of l contributes at least its first logarithmic power in the original weight, bounded above by $`2\nu p`$ on J, the q weight being at most one. After division by H the other cost is

~~~math
 \ll_r\left(\sum_{p\le z}\frac{\nu p}p\right)
          \left(\sum_{p\le N}\frac{\nu p}p\right)^{r-2}
            \ll_r\alpha+o_r(1).
~~~
The case $`r=1`$ has no small factor. This proves the claimed extension for all fixed ranks, without interpreting any composite values of a general b as primes.

## 5. Actual factor windows and the order of limits

Fix r and a symmetric window $`\Omega`$ in the open simplex
$`\Delta=\{t_i>0,\ \sum t_i=1\}`$, whose closure is away from any zero coordinate and whose relative boundary has measure zero. Let $`T_\Omega`$ indicate the product of r distinct primes with $`(\log_n p_i)\in\Omega`$, without counting order. At fixed $`\Omega`$ all these factors are automatically above z when $`\epsilon`$ is sufficiently small and N is large after it. For every column satisfying (1) at all sufficiently small fixed $`\epsilon`$,

~~~math
             \mathcal E T_\Omega
               =\frac{\sigma_r}{r!}
                   \int_\Omega \frac{dt_1\cdots dt_{r-1}}{\prod_i t_i}
                   +o(1).                                         \tag{8}
~~~
Indeed take the positive measure on the ordered simplex obtained by weighting each rough tuple with $`\prod_i t_i`$ under $`\mathcal E`$. Its monomial moments are exactly (2) with powers each increased by one. Their main terms are the moments of $`\sigma_r\,dt_1\cdots dt_{r-1}`$. The total masses stay bounded for small enough $`\epsilon`$ at fixed r. If $`\sigma_r`$ is negative, its negative part is $`O_r(\epsilon)+o_{\epsilon,r}(1)`$ by the constant moment; it causes no difficulty in sandwiching. Approximate $`1_\Omega/(r!\prod t_i)`$ from below and above by continuous functions with arbitrarily small integral gap, then by polynomials with a uniform tolerance. Choose their degrees **first**, then $`\epsilon`$, then N. This gives (8). For a family of columns depending on $`\epsilon`$ it is the iterated difference in (8) which tends to zero. Restricting the exponents by $`\nu p_i`$ instead gives the same result: the uniform shift $`O(\log\ell/\ell)`$ is absorbed in the two envelopes.

For clarity, when the boundary consists of finitely many affine walls, a rate at a single small fixed $`\epsilon`$ follows. On the cube use a bounded Lipschitz extension of $`1/(r!\prod t_i)`$ away from the axes (clip the denominators below a fixed positive threshold). Take linear transition ramps of width $`m^{-1/4}`$ about the walls for upper and lower envelopes. Their integral gap on the simplex and the uniform approximation error by tensor Bernstein polynomials of degree m in each variable are both $`O_\Omega(m^{-1/4})`$: the latter follows from the $`O_r(m^{-1/2})`$ mean displacement of the independent binomials and the $`O_\Omega(m^{1/4})`$ Lipschitz constant. Affine walls here do not contain the whole simplex. The sum of absolute coefficients is $`O_\Omega(3^{rm})`$ by expanding the Bernstein basis. For $`D_*=r(m+1)`$, the total cost in (8) is therefore

~~~math
 O_\Omega\big(m^{-1/4}+3^{rm}D_*^3 4^{D_*} D_*!\epsilon\big)
                                       +o_{\epsilon,m,\Omega}(1).
~~~
For instance $`m=\lfloor \log(1/\epsilon)/(3r\log\log(1/\epsilon))\rfloor`$ makes both terms small as $`\epsilon\downarrow0`$, with no degree depending on N.

In particular, the semiprime window $`u<\log_n p_{\rm small}<v`$, $`0<u<v<1/2`$, has normalized count

~~~math
         (2-G)\log\frac{v(1-u)}{u(1-v)}+o(1),
~~~
whereas for the actual quarter-rough triple,

~~~math
 \mathcal E T_3
       =G\,\frac16\int_{x,y,1-x-y>1/4}
                         \frac{dx\,dy}{xy(1-x-y)}+o(1)
       =G\,\frac12\int_{1/4}^{1/2}
                \frac{\log((3/4-x)/(1/4))}{x}\,dx+o(1).            \tag{9}
~~~
The second integral uses symmetry and $`1/(xyz)=1/(xy)+1/(yz)+1/(zx)`$ on $`x+y+z=1`$. Its value is approximately $`0.14722067696`$. This is a difference formula, **not** a relative error estimate when G is small.

Thus under the indicated all-fixed-level assumption an **upper** bound strictly below twice the displayed semiprime integral on just one such sector, by a fixed amount in the normalization, would force a uniform positive G and hence positive quarter-rough triple mass. A lower bound for a prime-or-semiprime candidate count does not supply that upper bound. Neither the distribution condition nor this strict saving on a sector has been established here.
