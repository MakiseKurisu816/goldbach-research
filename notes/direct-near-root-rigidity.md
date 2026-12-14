# Near the square-root cutoff: rigidity for every bounded nonnegative column

This is a stability statement for the **actual** reflection $`m\leftrightarrow N-m`$, not an assertion that the true prime-pair count is positive. It explains why the two stress tests do not transfer wholesale to the near-root Boolean problem. The argument uses positivity, the upper cap 1, and a genuine prime progression estimate, not just the value of the Plancherel trace.

## 1. Statement

Let N be even, $`L=\log N`$, and take the real nonnegative symmetric f of [A finite conductor band for the true binary prime correlation](direct-finite-prime-band.md) (FP). Write $`P(m)=1_{m\ {\rm prime}}`$ (not the scale P of FP), $`f_m=f(m/N)`$, and $`e(x)=e^{2\pi i x}`$. For $`0\le b_m\le1`$ on the support of f put

~~~math
 A_b(\alpha)=\sum_m f_m b_m e(m\alpha),\qquad
 \mathcal D_b(Q)=\left(
   \sum_{d\le Q}\sum_{a\bmod d}^{*}|A_b(a/d)-A_P(a/d)|^2\right)^{1/2}.
~~~
Include $`0/1`$. Use $`N^{.4}\le Q\le\sqrt N,\ \mathfrak S(N)`$ as in FP. The following bound holds uniformly, with no regularity or independence assumed of b:

~~~math
 \boxed{\quad
 \sum_{m+n=N} f_m f_n |b_mb_n-P(m)P(n)|
 \ll_f L^8 \mathcal D_b(Q)
       +L^8\sqrt{N\mathcal D_b(Q)}
       +\frac{\mathfrak S(N)N}{L^2}\,
          \frac{1+\log(\sqrt N/Q)}L .\quad}                                      \tag{1}
~~~
Statement (1) is unconditional, by the classical Bombieri–Vinogradov argument in §4. The same section also records the individual GRH calculation for comparison.

Here is a concrete consequence. Let $`\sqrt N/L^K=Q`$ with $`K\ge50`$ fixed. More generally assume $`Q\le\sqrt N/L^{50}`$ and $`\log(\sqrt N/Q)=o(L)`$. Suppose b satisfies the following aggregate **linear** test, which does not require the primes as a comparison column:

~~~math
 \sum_{d\le Q}\sum_{a\bmod d}^{*}
     \left|A_b(a/d)-\frac{\mu(d)}{\varphi(d)}J_0(0)\right|^2
             \ll NQ^2 L^{10},\qquad
 J_0(0)=N\int_{\operatorname{supp}f}\frac{f(x)}{\log(Nx)}\,dx .                    \tag{2}
~~~
Under FP's hypotheses the same is true of P by FP (7); hence
$`\mathcal D_b(Q)\ll Q\sqrt N\,L^5`$. Then (1) is
$`o(\mathfrak S(N)N/L^2)`$, and for fixed K it is
$`O_{f,K}(\mathfrak S(N)N\log L/L^3)`$, up to the fixed implicit constant in (2).
This applies also to two different bounded columns in the two slots, using their individual discrepancies. In fact §6 below gives an unconditional route from (2) to the pair comparison, bypassing the need for the same all-frequency estimate for the true primes.

In particular a Boolean column with no reflection pairs and the near-root test (2) would imply that the **true** weighted prime count is $`o(\mathfrak S(N)N/L^2)`$. A bounded column with a lower bound $`c\mathfrak S(N)N/L^2`$, $`c>0`$ fixed, and the same test would give the corresponding positive lower bound for the prime count up to little-oh. Neither column is constructed by this statement.

## 2. Small factors are excluded in total mass

Let $`\mathcal D=\mathcal D_b(Q)`$, $`a_m=f_m(b_m-P(m))`$ and $`\Delta(\alpha)=\sum a_m e(m\alpha)`$.
On the positive support of f every prime exceeds Q. Thus for each prime $`p\le Q`$,

~~~math
       \sum_{p\mid m} b_m f_m
              =\frac1p\sum_{a\bmod p}\Delta(a/p)\ge0 .
~~~
By the union bound, Cauchy over all the nonzero numerators, and
$`|\Delta(0)|\le\mathcal D`$,

~~~math
       M_{\rm small}:=\sum_{P^-m\le Q}b_m f_m
           \ll (1+\log L)\mathcal D .                                            \tag{3}
~~~
The common zero frequency costs $`\sum_{p\le Q}1/p`$; the square of the other Cauchy factor is at most this same sum.

All other composites in the window are products $`m=pr`$, possibly a square, with $`Q<p\le\sqrt N,\ r>Q`$ prime, since $`Q^3>N`$. Their unrestricted mass can exceed the desired accuracy. We need a simultaneous bound with a reflected test.

## 3. A short reflected Selberg square

Put $`D_0=N^{.05}`$. Use squarefree d through $`D_0`$, coprime to N. The multiplicative local rates on these d are $`g(d)=1/\varphi(d)`$, all prime rates less than 1 because N is even. Put $`h(p)=1/(p-2)`$ at these primes, extend multiplicatively to squarefree d, and $`G=\sum_{d\le D_0,(d,N)=1}\mu^2(d)h(d)`$. We have

~~~math
 G\ge\sum_{\substack{d\le D_0\\(d,N)=1}}\frac{\mu^2(d)}{\varphi(d)}
        \ge\frac{\varphi(N)}N\log D_0 \gg L/\mathfrak S(N).
~~~
For the middle inequality sum $`1/n`$ through $`D_0`$, classify by the radical d of the part coprime to N and extend all allowed prime powers to infinity. The last estimate uses the absolutely bounded positive product at primes not dividing N.

Take real Selberg weights $`\lambda_1=1,\ |\lambda_d|\le1`$ on this support with
$`\sum_{d,e}\lambda_d\lambda_e g([d,e])=1/G`$. Explicitly, diagonalize by
$`y_r=\sum_{r\mid d}\lambda_d g(d)=\mu(r)h(r)/G`$; the quadratic form is
$`\sum_r y_r^2/h(r)`$. Inversion gives

~~~math
 \lambda_d=\mu(d)\frac{h(d)}{g(d)G}
             \sum_{\substack{k\le D_0/d\\(k,dN)=1}}\mu^2(k)h(k).
~~~
The bound follows by adjoining all divisors of d, since
$`h(d)/g(d)=\prod_{p\mid d}(1+h(p))`$.
Define

~~~math
 S(n)=\left(\sum_{d\mid n}\lambda_d\right)^2
            =\sum_{k\mid n,\ k\le D_0^2} c_k,\qquad |c_k|\le\tau_3(k).
~~~
There are three assignments for each prime in a squarefree least common multiple. We have $`S\ge0`$, $`S=1`$ for $`P^-n>D_0`$, and $`S(n)\le\tau(n)^2`$.

A consequence of the **linear** discrepancy is

~~~math
        \left|\sum_m a_m S(N-m)\right|\ll L^8\mathcal D.                         \tag{4}
~~~
Indeed expand the divisibility tests by additive characters. The coefficient in absolute value on any single reduced fraction with denominator d is at most

~~~math
     \sum_{\substack{k\le D_0^2\\d\mid k}}\tau_3(k)/k
                     \ll L^3\tau_3(d)/d .
~~~
All denominators are below Q. Apply Cauchy using
$`\sum_{d\le D_0^2}\tau_3(d)^2/d\ll L^9`$, for example by $`\tau_3(d)^2\le\tau_9(d)`$.

## 4. Price of the added composites under this square

First,

~~~math
 \sum_{P^-m\le Q} f_m b_m S(N-m)
 \le M_{\rm small}^{1/2}
          \left(\|f\|_\infty\sum_{n\le N}\tau(n)^4\right)^{1/2}
 \ll_f L^8\sqrt{N\mathcal D},                                                     \tag{5}
~~~
by (3), $`0\le b_m\le1`$ and $`\sum_{n\le N}\tau(n)^4\ll NL^{15}`$.

For each prime $`Q<p\le\sqrt N`$ open the square on the remaining prime r. For $`k`$ in its support, $`(p,k)=1,\ (N,k)=1`$. The resulting class $`r\equiv N\bar p\bmod k`$ is therefore reduced, whether or not p divides N. Write $`X=N/p\ge\sqrt N`$. The usual prime progression estimate under the stated zero condition gives

~~~math
 \begin{split}
 \sum_{\substack{Q<r\le X\\r\ \mathrm{prime}}} S(N-pr)
 &= \left(\int_Q^X\frac{du}{\log u}\right)\sum_{d,e}\lambda_d\lambda_e
                                      g([d,e])
       +O(D_0^2\sqrt X L^3)\\
 &\ll X\,\mathfrak S(N)/L^2 .
 \end{split}                                                                     \tag{6}
~~~
At $`pr=N`$ read S from the finite divisor expansion; this enlarged upper count is harmless. The error is absorbed since $`D_0^2\le X^{.2}`$.
Alternatively the usual maximal-endpoint Bombieri–Vinogradov theorem applies through $`X^{.2}`$, with the weights $`\tau_3(k)`$ handled by Cauchy between its arbitrarily strong log saving and the trivial individual error $`O(XL/k)`$ times $`\sum\tau_3(k)^2/k\ll L^9`$ in the second factor. This proves the same (6) without the zero condition.

Summing (6), and using Mertens or a dyadic prime upper bound, gives

~~~math
 \sum_{\substack{m\ {\rm composite}\\P^-m>Q}} f_m b_m S(N-m)
   \ll_f \frac{N\mathfrak S(N)}{L^2}
                   \sum_{Q<p\le\sqrt N}\frac1p
   \ll_f \frac{N\mathfrak S(N)}{L^2}
                 \frac{1+\log(\sqrt N/Q)}{L}.                                   \tag{7}
~~~
This uses an actual prime factor r of the composite, not a prime assumption on the new column.

## 5. Recovering the reflection comparison

Because $`b_m\le1`$, on primes the sign of $`a_m`$ is nonpositive. On composites it is nonnegative. Thus (4)–(7) bound

~~~math
  \sum_{m\ {\rm prime}} f_m(1-b_m) S(N-m)
  \le \sum_{m\ {\rm composite}} f_m b_m S(N-m)+O(L^8\mathcal D)
~~~
by the three terms on the right of (1). On a genuine prime pair $`S`$ at either endpoint is 1, and $`1-b_m b_n\le(1-b_m)+(1-b_n)`$. All losses from true pairs are bounded, using the supremum of f on the remaining endpoint. For a new pair involving a factor through Q, charge (3) to that endpoint. In every remaining new pair both endpoints have least prime $`>Q`$; choose a composite endpoint m. Then $`S(N-m)=1`$, so (7) covers its contribution (allow either order). This proves (1) and gives the two-column version by adding the respective charges separately.

The use of a cap of 1 in the signed comparison is indispensable to this argument. The common-prime-support model allowing 2 violates it, and the enlarged Boolean carrier at $`P\ge N^{.80}`$ only has the matching linear estimates below the near-root cutoff. The result here bounds what a new model would have to accomplish; it does not rule out a small true reflection count.

## 6. A smaller sufficient list of observations

In fact (1) follows from only two charges. Put

~~~math
 \mathcal U_b=\sum_{P^-m\le Q} f_m b_m(1+S(N-m)),\quad
 \mathcal V_b=\left(\frac{J_0(0)}G-\sum_m f_m b_m S(N-m)\right)_+ .
~~~
For each fixed $`A>0`$, the same absolute pair difference is at most

~~~math
 \ll_{f,A}\mathcal U_b+\mathcal V_b+
       \frac{N\mathfrak S(N)}{L^2}\frac{1+\log(\sqrt N/Q)}L+N L^{-A}.               \tag{8}
~~~
Indeed the true prime test of S is exactly $`J_0(0)/G+O_{f,A}(NL^{-A})`$ by the same weighted Bombieri–Vinogradov calculation as in (6), now for $`m\equiv N\bmod k`$, with smooth f by partial summation. This identifies the only signed cost required for the losses of genuine pairs. In particular it is a *lower* test of the Selberg square, not an assumed upper bound on its value on composite replacements. The rest is §5.

For a direct deduction from (2) write $`\mathcal D_0`$ for the square root of its left side. For each prime $`p\le Q`$, averaging the proposed poles over all $`a\bmod p`$ gives zero, since the numerator at zero is $`J_0(0)`$ and the other $`p-1`$ numerators are $`-J_0(0)/(p-1)`$. Thus (3) and (5) hold with $`\mathcal D_0`$ in place of $`\mathcal D`$. For each k in the Selberg expansion the corresponding model in the class $`m\equiv N\bmod k`$ is

~~~math
 \frac{J_0(0)}k\sum_{d\mid k}\frac{\mu(d)c_d(N)}{\varphi(d)}
       =\frac{J_0(0)}{\varphi(k)}
~~~
since $`k`$ is squarefree and coprime to N. The coefficient argument of (4) therefore bounds $`\mathcal V_b\ll L^8\mathcal D_0`$. This proves the comparison from (2) unconditionally, **if** the specified column b is known to pass (2). FP's analytic hypotheses give one route to proving (2) for P itself, a distinct assertion.

Neither (8) nor a small $`\mathcal U_b+\mathcal V_b`$ alone forces a positive reflection count: one still needs a positive lower bound for a suitable column, or independent evidence that all columns with a small count miss these charges. The two charges are linear tests of b before the one-sided truncation; they are not two independent sources of a lower bound.
