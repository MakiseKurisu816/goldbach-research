# Past the square-root witness cutoff: actual short gain versus a full-level model ceiling

Use the notation, real Selberg weights and elementary product spaces of [A nonnegative, bounded-rank composite test and its square-root witness obstruction](composite-square-witness.md) (SC). The arithmetic input for §2 is [Bettin–Chandee, Theorem 1 (1.2)](https://arxiv.org/pdf/1502.00769#page=2). No hypothesis on zeros is used.

## 1. Scope

Let $`D=N^{1/4}\exp(-L/\sqrt l)`$, $`L=\log N,\ l=\log L`$, $`m+n=N`$, $`dm_*=w(m/N)1_{(m,N)=1}`$ and $`B=\mathfrak S NI/L^2`$ as in SC. Write $`U=A_D(m)A_D(n)`$, where $`A_x`$ is the signed linear form, not its square. For a witness T use

~~~math
   \mathcal L(T)=\sum dm_*\,U\overline T,\quad
   \mathcal V(T)=\sum dm_*\,|T|^2,\qquad
   \mathcal R(T)=|\mathcal L(T)|^2/\mathcal V(T).
~~~
Omit zero denominators. Restricting T to the two small-divisor composite supports gives $`\mathcal R(T)\le[J,J]`$ by Cauchy. This does **not** automatically apply to the narrower support of $`J_\eta`$. The actual target in this method is a lower bound $`>8B`$ with fixed relative slack on $`[J,J]`$, not just a positive lower bound.

We give two distinct conclusions.

* There is a true integer witness with joint product of divisor indices through $`N^{.515}`$, beyond the $`D^2`$ barrier in SC, with

~~~math
       \mathcal R(T)=\big((4-1/.2575)^2+o(1)\big)B
                      >.0135 B.                                    \tag{1}
~~~
This is a gain in the witness projection only. SC already gives larger elementary lower bounds on $`[J,J]`$ by a different argument.
* For arbitrary witnesses of the form

~~~math
   T=\sum_{\substack{d,e>1,\ de\le N^\kappa\\
                \mu^2(de)=1,\ (de,N)=1}} b_{d,e}1_{d\mid m}1_{e\mid n},
                                                                  \tag{2}
~~~
there is a ceiling on what can be proved by **retaining the CRT main terms for the numerator and denominator**. For fixed $`1/2\le\kappa\le5/4`$, that model quotient is at most

~~~math
       \big(\mathcal I(\kappa)+o(1)\big)B,\quad
       \mathcal I(\kappa)=16-\frac8\kappa-\frac{2}{\kappa^2}
                                             \log(4\kappa-1).
                                                                  \tag{3}
~~~
At $`\kappa=1`$ this is $`8-2\log3<5.803`$; even at $`5/4`$ it is less than $`7.826`$. For $`1<d,e\le N^a`$, $`1/4<a\le1`$, another ceiling is $`(4-1/a)^2+o(1)`$ in units of B. Without further restrictions that rectangular model value is attained. In particular for $`a=.5`$ the ceiling is $`4+o(1)`$. The ceilings do not assert that the corresponding **actual** quotients have these upper bounds. If (2) allows indices above Q, proving a lower bound on $`[J,J]`$ still requires verifying the actual support of the witness. Neither arbitrary coefficients nor dependence on N changes the model ceiling.

## 2. An actual calculation through joint level $`N^{.515}`$

Set $`D_*=N^{.2575}`$ and take

~~~math
       T=(A_D(m)-A_{D_*}(m))(A_D(n)-A_{D_*}(n)).
~~~
Each unit coefficient cancels. Divisors at either endpoint are at most $`D_*<Q`$, so the stated support condition for J is fulfilled. Incompatible terms with $`(d,e)>1`$ vanish identically on $`(m,N)=1`$.

We first prove the following actual two-leg estimate. Let $`u_d,v_e`$ be supported on squarefree integers prime to N, bounded by a fixed power of the divisor function, both through $`N^{.515}`$. Then

~~~math
 \sum dm_*\sum_{d\mid m}u_d\sum_{e\mid n}v_e
       =NI\frac{\varphi(N)}N
         \sum_{(d,e)=1}\frac{u_d v_e}{de}
                 +O_w(N^{.9999}).                                  \tag{4}
~~~
This uses separated coefficients, not an arbitrary matrix of row weights. Open coprimality by $`r\mid N`$ with weight $`\mu(r)`$, scale $`m,n,N`$ down by r and put $`M=N/r`$. The divisor conditions are unchanged on the new variables. For $`(d,e)=1`$, Poisson on the new first variable divided by d gives exactly

~~~math
      \frac{M}{de}\sum_{h\in\mathbb Z}
         \widehat w\!\left(\frac{hM}{de}\right)
                        e\!\left(\frac{hM\bar d}{e}\right),
~~~
where $`e(t)=\exp(2\pi i t)`$, with the unit modulus interpreted trivially. The zero mode gives (4); $`(d,e)>1`$ cannot divide the scaled sum M.

On dyads $`d\asymp D_1,\ e\asymp D_2,\ |h|\asymp H\ge1`$, put $`Z=D_1D_2,\ V=\max(D_1,D_2)`$, and use $`H\le N^\varepsilon Z/M`$ by rapid decay. Here $`\varepsilon>0`$ is arbitrarily small and fixed when applying the estimate. The scaled smooth weight, after extracting $`M/Z`$, has summable separated Fourier norms in the three logarithmic variables uniformly, since all scaled derivatives of $`\widehat w`$ are bounded. One may insert fixed smooth cutoffs equal to one on each dyad. Theorem 1 cited above, with multiplier $`\pm M`$ after splitting the signs of h, gives the bound

~~~math
  \ll N^{O(\varepsilon)+o(1)}
     \frac MZ \sqrt{HZ}
       \left((HZ)^{7/20} V^{1/4}
                +(HZ)^{3/8}(HV)^{1/8}\right).
~~~
The square-root loss from $`1+MH/Z`$ has been retained in the exponent. Substituting $`H\le N^\varepsilon Z/M`$ leaves

~~~math
  N^{O(\varepsilon)+o(1)}
       \big(M^{.15} Z^{.70} V^{.25}
                         + Z^{.875} V^{.125}\big).
~~~
As $`Z\le N^{1.03},\ V\le N^{.515}`$, the exponents before slack are at most $`.99975`$ and $`.965625`$. The case of a unit index may alternatively be included by the support convention or estimated by the trivial Poisson sum $`O(N^\varepsilon Z)`$ when one of $`D_1,D_2`$ stays bounded. The dyads and divisors of N are absorbed by the margin. This proves (4).

In $`\mathcal L(T),\mathcal V(T)`$ each leg is a square or a product of two linear forms through $`D_*`$, with least common multiples through $`D_*^2`$ and coefficients bounded by a fixed multiple of $`\tau_3`$. Hence (4) applies. On each leg take the independent Bernoulli model of SC §2, including all primes through the largest index involved. As in SC, the model value in (4) is $`(NI/\mathfrak S)(1+o(1))`$ times the independent expectation restricted to the event $`\mathcal A`$ of no simultaneous hits. For each product of one of the finitely many $`A_x^2`$ and another $`A_y^2`$, with $`x,y\in\{D,D_*\}`$, the omitted relative mass is bounded by $`\sum_p\pi_p(x)\pi_p(y)=o(1)`$ by SC (5)–(6). Mixed powers obey the same absolute scale of error by Cauchy. Therefore both $`\mathcal L(T)`$ and $`\mathcal V(T)`$ equal

~~~math
       \frac{NI}{\mathfrak S}\big(1/G(D)-1/G(D_*)\big)^2+o(B)
         =\big((4-1/.2575)^2+o(1)\big)B .
~~~
We used SC (4), in particular $`\mathbb E A_D A_{D_*}=1/G(D_*)`$. This proves (1). The same reasoning works with any fixed exponent strictly between $`1/4`$ and $`17/66`$ in place of .2575, adjusting the error exponent in (4).

## 3. The full-level ceiling is a statement about model transfer

Keep all p not dividing N through $`N^2`$ in the finite probability spaces; extending SC (4)–(6) to $`1\le x\le N^2`$ uses the identical convolution estimate. Let $`\nu`$ be the two-arm law conditioned on $`\mathcal A`$, and put $`C_N=NI\varphi(N)/N`$. The CRT main values are defined by

~~~math
   \mathcal L_0(T)=C_N \mathbb E_\nu[U\overline T],\qquad
   \mathcal V_0(T)=C_N \mathbb E_\nu|T|^2,\qquad
   \mathcal R_0(T)=|\mathcal L_0(T)|^2/\mathcal V_0(T).
~~~
These definitions make sense even when ordinary CRT rounding is unjustifiable. The extension argument of SC §5 implies, for $`x,y\in[D,N^2]`$,

~~~math
 \left|\mathbb E_i[1_{\mathcal A^c} A_x(X)A_y(Y)\overline T]\right|
          \ll \frac{l^C}{L}\frac{\mathfrak S}{L}\|T\|_\nu .          \tag{5}
~~~
Here $`\mathbb E_i`$ denotes the independent law and $`\|T\|_\nu^2=\mathbb E_\nu|T|^2`$. To recall why, on fixing all variables except one prime, the absence of $`X_pY_p`$ in (2) gives $`T_{11}=T_{10}+T_{01}-T_{00}`$. Undoing the conditioning at p costs a factor $`1+O(1/p)`$ in squared norm. On the dyad $`[V,2V)`$ of the largest common hit we need undo it only through $`2V`$, at norm cost $`(\log(3V))^{O(1)}`$. The tilted mass of this dyad under $`A_x^2 A_y^2`$, divided by its independent mass, is at most $`\sum_{V\le p<2V}\pi_p(x)\pi_p(y)\ll(\log(3V)+l^C)^2/(L^2 V)`$. Cauchy on each dyad and summation prove (5). This proof does not use $`\mathbb E_i[U\overline T]=0`$.

For a fixed finite grid of real exponents $`1/4=t_0<t_1<\cdots<t_s\le 2`$, put $`x_0=D,\ x_j=N^{t_j}`$ for $`j\ge1`$, and

~~~math
          \Delta_j=A_{x_{j-1}}-A_{x_j}.
~~~
These are mutually orthogonal in the independent one-arm space, with

~~~math
       \|\Delta_j\|_i^2=1/G(x_{j-1})-1/G(x_j)
                =\frac{\mathfrak S}{L}
                     \left(\int_{t_{j-1}}^{t_j}\frac{dt}{t^2}
                                                               +o(1)\right).
~~~
Moreover $`\mathbb E_i[\Delta_j 1_{d\mid m}]=0`$ if $`1<d\le x_{j-1}`$. These statements follow by SC (4) and the orthogonality following it.

Take $`t_s=5/4`$, enough for both indices of (2), and define

~~~math
   U_*=\sum_{\substack{1\le j,k\le s\\t_{j-1}+t_{k-1}\le\kappa}}
                      \Delta_j(X)\Delta_k(Y).
~~~
In the independent law,

~~~math
                   \mathbb E_i[(U-U_*)\overline T]=0.              \tag{6}
~~~
In detail, write $`A_D=A_{x_s}+\sum_j\Delta_j`$. A term involving $`A_{x_s}`$ has zero inner product with every monomial on that arm. For a missing index pair, a nonzero inner product would require $`d>x_{j-1}`$ and $`e>x_{k-1}`$. When both $`j,k>1`$ this contradicts $`de\le N^\kappa`$. If one index equals 1, $`D=N^{1/4-o(1)}`$ still gives the contradiction eventually, since the grid and $`\kappa`$ are fixed and the omitted inequalities are strict. This proves (6).

Apply (5) to the expansion of $`U-U_*`$. For this fixed grid the right side of (6) in the conditioned law becomes $`o(\mathfrak S/L)\|T\|_\nu`$, uniformly in all coefficients. The remaining term is bounded by $`\|U_*\|_\nu\|T\|_\nu`$, with

~~~math
       \|U_*\|_\nu^2\le \|\mathord{U_*}\|_i^2/\Pr(\mathcal A).
~~~
The independent norm is the sum of the products of the two squared difference norms over the displayed grid pairs. Using $`C_N/\Pr(\mathcal A)\sim NI/\mathfrak S`$, taking the upper limit in N and only then refining the mesh yields

~~~math
  \limsup_{N\to\infty}\sup_{T}
       \frac{\mathcal R_0(T)}B\le
       \int_{\substack{t,u\ge1/4\\ t+u\le\kappa}}
                                \frac{dt\,du}{t^2 u^2}.
~~~
Direct integration gives (3). The rectangular version uses the single difference $`A_D-A_{N^a}`$ on each arm in the same argument. Equality in the rectangular limit is obtained by taking their product as T, dropping the incompatible monomials without changing it on $`\mathcal A`$. The finitely many mixed expectations are evaluated as at the end of §2, now **only in the model**. For the triangle one can likewise use products of differences with *upper* grid endpoints satisfying $`t_j+t_k\le\kappa`$, then pass to finer inner grids. In ordinary projection language, as a subspace of the independent law, the triangular product space is here being bounded by outer grid rectangles, not identified with the conditioned projection.

## 4. A quantified departure that would be needed

Suppose $`\kappa=1`$ and a sequence of witnesses T supported on the two genuine J columns is proposed to prove $`\mathcal R(T)>(8+c)B`$ with some fixed $`c>0`$. If

~~~math
 \mathcal V_0(T)\le(1+\omega+o(1))\mathcal V(T),\qquad
 |\mathcal L(T)-\mathcal L_0(T)|
             \le (K_0+o(1))\sqrt{B\mathcal V(T)}
~~~
for fixed $`\omega,K_0\ge0`$, then necessarily

~~~math
       \sqrt{(1+\omega)(8-2\log3)}+K_0\ge\sqrt{8+c}.
~~~
This is just (3) and the triangle inequality. With accurate norm transfer the numerator must depart by more than $`.4195\sqrt{B\mathcal V(T)}`$; with accurate numerator transfer the norm comparison would have to allow more than $`37.86\%`$ upward model/exact discrepancy. These are necessary conditions for **this** single-witness certificate. There is no claim that such a departure has the required sign, or that every approach to a lower bound on g must proceed by this certificate.
