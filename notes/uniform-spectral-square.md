# A positive test at the scale of the main term, and the exact local obstruction

This note gives a stable one-sided equivalent of the required signed spectral inequality. The equivalent has no subtraction of two quantities of size $`N/\log N`$. It uses a true prime carrier in its spectral form, or just the positive mass of actual composite-composite rows in its arithmetic form. **The strict inequality is not proved.** In fact a finite CRT probability model attains the boundary while matching all local moments used in the calculation.

## 1. The two forms of the test

Let $`N`$ tend to infinity through even integers. Put $`L=\log N,\ l=\log L`$,
$`J=[N/L^8,N-N/L^8]\cap\mathbb Z,\ B=\sqrt N/L^A,\ D=\sqrt B`$, with sufficiently large fixed $`A\ge10^6`$. Define

~~~math
 \mathfrak S(N)=\prod_{p\mid N}\frac p{p-1}
          \prod_{p\nmid N}\left(1-\frac1{(p-1)^2}\right),\qquad
 S=\mathfrak S(N)N/L^2=2H.
~~~
The product is over primes. Here S is a normalization, **not** a semiprime column. Write $`J_N f(n)=f(N-n)`$, $`f_+=(f+J_N f)/2`$, use ordinary counting-measure inner products, and extend all arithmetic columns by zero off J. Let P be the prime indicator on J and $`g_J=(P,J_NP)`$. Set

~~~math
 w(n)=\sum_{\substack{d\mid n\\d\le D}}\mu(d)
                     \frac{\log(D/d)}{\log D},\qquad
 W=w^2,\quad G=w\cdot J_Nw,\quad F=P\cdot J_N w,\quad Z=F_+-G/4.
~~~
All primes on J exceed D. Since $`w=1`$ there, $`F=P\cdot G`$ exactly.

**Unconditional identities and asymptotics.**

~~~math
 \begin{aligned}
 \|F\|_2^2&=(4+o(1))S,\qquad \|G\|_2^2=(16+o(1))S,\\
 g_J&=2\|Z\|_2^2-2S+o(H),\\
 g_J&=\sum_{\substack{n\in J\\ n,\ N-n\ {\rm both\ composite}}}
                  W(n)W(N-n)-8S+o(H).                               \tag{1}
 \end{aligned}
~~~
In particular $`\|Z\|_2^2=O(S)`$ since $`g_J\le\|F\|_2^2`$. Thus a lower bound $`g_J\gg H`$ is equivalent to either of

~~~math
 \liminf_{2\mid N\to\infty}\frac{\|Z\|_2^2}{S}>1,\qquad
 \liminf_{2\mid N\to\infty}\frac1S
    \sum_{\substack{n\in J\\ n,\ N-n\ {\rm both\ composite}}}
                  W(n)W(N-n)>8 .                                   \tag{2}
~~~
This is an equivalence at the positive-proportion scale, not with existence of just one representation. The square norm is also the integral of $`|\widehat Z|^2`$ over the full Fourier circle by Parseval.

**Conditional link to the remaining true spectrum.** Use the separate centered-residual results and primitive Dirichlet GRH assumptions of the [true-residual shell note](../PROGRESS.md#a-cancelling-shell-of-main-order-energy-for-the-original-residual). There $`R=V_B-C_2(a_*)`$ is the original signed composite residual and $`T=U_{\mathcal U\setminus\mathcal B}`$ projects onto the remaining frequencies after both deletions. The link, with exactly that T and R, is

~~~math
          \|TR_+\|_2^2-\|TR_-\|_2^2
              =2\|Z\|_2^2-3S+o(H).                                 \tag{3}
~~~
It is **not** asserted that Z itself lies in that Fourier range. This is the sole use of those earlier assumptions. In particular (3) does not estimate either of the two original norms separately.

## 2. Exact algebra

With $`A_P=P+J_NP`$, one has $`Z=(2A_P-1)G/4`$. The factor $`(2A_P-1)^2`$ equals 1 except on the prime-pair rows, where it equals 9 and $`G=1`$. Hence

~~~math
 16\|Z\|_2^2=\|G\|_2^2+8g_J,\qquad
 \sum_{\substack{n\in J\\n,\ N-n\ {\rm both\ composite}}} W(n)W(N-n)
       =\|G\|_2^2-2\|F\|_2^2+g_J .                                  \tag{4}
~~~
The first equality makes explicit why an estimate $`\|Z\|^2\ge(1-o(1))S`$ is automatic and why the **strict** margin is essential. The second is inclusion-exclusion on actual rows, counting ordered representations and including the possible central row. The two estimates for the norms in (1) are proved next.

## 3. Reduction to two finite main terms

Write $`b_d=\mu(d)(\log(D/d))_+/\log D`$, and

~~~math
       \lambda(h)=\sum_{[d,e]=h} b_d b_e ,
~~~
where brackets mean least common multiple. These coefficients are supported on squarefree $`h\le D^2=B`$, with all prime factors at most D; $`|\lambda(h)|\le 3^{\omega(h)}`$. We have $`W(n)=\sum_{h\mid n}\lambda(h)`$ on J. Write $`\operatorname{Li}(J)=\int_{\min J-1/2}^{\max J+1/2}dt/\log t`$. The two reductions are

~~~math
 \begin{split}
 \|F\|^2&=\operatorname{Li}(J)\,\mathcal M_1+o(H),\qquad
 \mathcal M_1=\sum_{(h,N)=1}\frac{\lambda(h)}{\varphi(h)},\\
 \|G\|^2&=|J|\mathcal M_2+o(H),\qquad
 \mathcal M_2=\sum_{h,k}\frac{\lambda(h)\lambda(k)}{[h,k]}
                                1_{(h,k)\mid N}.                    \tag{5}
 \end{split}
~~~
For the first, a prime $`n\in J`$ in the class $`N\bmod h`$ forces $`(N,h)=1`$, since $`n>h`$. The ordinary Bombieri–Vinogradov theorem for primes, with maximum over upper endpoints and reduced classes, bounds the sum over $`h\le B`$ of the absolute unweighted errors by $`O(N/L^{100})`$ for A fixed sufficiently large. Writing $`e_h`$ for each such error, we also have $`|e_h|\ll NL/h`$ trivially. By Cauchy and $`\sum_{h\le B}\mu^2(h)9^{\omega(h)}/h\ll L^9`$, the weighted error is $`O(N/L^{45})`$. For the second formula the integer CRT gives the indicated density **including** common factors dividing N, with error at most one per pair of moduli, costing $`\ll(\sum_{d\le D}|b_d|)^4\ll D^4=N/L^{2A}`$. Neither step uses GRH.

## 4. Evaluation with uniform dependence on N

Put $`Y=\log D`$. We prove

~~~math
      \mathcal M_j=\frac{\mathfrak S(N)}{Y^j}
                    +O\left(\frac{l^{O(1)}}{Y^{j+1}}\right),
                      \qquad j=1,2 .                               \tag{6}
~~~
This gives (1) since $`Y=(1/4+o(1))L`$, $`\operatorname{Li}(J)\sim N/L`$ and $`\mathfrak S(N)\gg1`$.

For one pair of divisor variables use the formal local expression $`U=u+v-uv`$, with $`u=p^{-s},v=p^{-t}`$ standing for powers of the two indices. For the second pair use $`V=x+y-xy`$ with independent variables. Before the logarithmic cutoffs, the local series in (5), including the Möbius signs, are respectively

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


## 5. A finite local model which attains the boundary

This is an obstruction to deductions **from the indicated main terms alone**, not a set of actual integers or a substitute for the genuine pairing in (1).

Take a uniformly random $`x=(x_p)_{p\le D}`$ on the finite product of the residue fields, independently in each prime. The two ends are $`x`$ and $`N-x`$ coordinatewise. For a root $`a=0,N`$ let $`U_a`$ be the condition $`x_p\ne a\bmod p`$ at every $`p\le D`$. Put

~~~math
 v=\prod_{p\le D}(1-1/p),\qquad c=\frac{\operatorname{Li}(J)}{|J|\,v}
                     =e^\gamma/4+o(1)<1/2.
~~~
The equality follows from the Mertens product theorem since $`\log D\sim L/4`$. Conditionally on x, assign flags $`X_0,X_N\in\{0,1\}`$ with

~~~math
 \Pr((X_0,X_N)=(1,0)\mid x)=c1_{U_0},\qquad
 \Pr((X_0,X_N)=(0,1)\mid x)=c1_{U_N},
~~~
and assign all remaining probability to $`(0,0)`$. This is possible even on $`U_0\cap U_N`$ because $`2c<1`$. In particular $`X_0X_N=0`$ always.

For any squarefree $`h,k`$ composed of primes at most D the exact CRT probabilities are

~~~math
 \Pr(h\mid x,\ k\mid N-x)=\frac{1_{(h,k)\mid N}}{[h,k]},\qquad
 \mathbb E[X_0\,1_{k\mid N-x}]
     =\frac{\operatorname{Li}(J)}{|J|}
        \frac{1_{(k,N)=1}}{\varphi(k)}.                            \tag{9}
~~~
The second equality follows by conditioning on $`U_0`$, under which all $`x_p`$ are uniform on the nonzero residues; the other end is symmetric. More generally every single-flag moment with a function of the residue vector is its unit-class mean multiplied by the flag density. This includes **all the moduli occurring in (5)**, even when a least common multiple exceeds D. It does not reproduce the actual Bombieri–Vinogradov errors, nor is it claimed to match the main terms on moduli containing extra primes beyond D.

Evaluate w and W on x and $`N-x`$ by the same divisibility sums. They are 1 on the corresponding flag support. From (9), absence of a double flag, and (5)–(6),

~~~math
 \begin{split}
 |J|\,\mathbb E[(1-X_0)(1-X_N)W(x)W(N-x)]
       &=|J|\mathcal M_2-2\operatorname{Li}(J)\mathcal M_1\\
       &=8S+o(H).
 \end{split}
~~~
The norm test likewise has model value $`S+o(H)`$. Consequently any argument valid for arbitrary probability spaces satisfying just these CRT and one-flag data, including all their positive-semidefinite Gram inequalities, cannot force the strict margin in (2). The model only records local residues: it does not require that x and $`N-x`$ arise from positive integers of size at most N with their genuine factorizations.

More generally the same construction works for an alphabet of all primes through $`N^\alpha`$ at any fixed $`\alpha<e^{-\gamma}/2`$: the conditional constant becomes $`\alpha e^\gamma+o(1)`$. For this particular independent-residue, constant-on-units prescription the condition $`2c\le1`$ is also necessary, since the joint admissible cell is nonempty for every even N. Exceeding this cutoff only rules out this prescription; it does not by itself give a theorem on true prime pairs.

