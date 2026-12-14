# A cubic reflected comparison near level one

This note separates two questions. A lower bound for the number of reflected quarter-rough triples does **not** by itself give a prime pair. At a specified reflected level close enough to one, however, a *uniform* lower bound for those triples would suffice. The criterion below only asks for the lower estimate on **one signed remainder**, and displays exactly where extra distribution information enters. No such high-level estimate is asserted.

## 1. Statement

For even $`N`$, put $`\ell=\log N,\ \nu t=\log_N t,\ J=[N/\ell^8,N/2)`$, and

~~~math
 \mathfrak S(N)=
 \prod_{p\mid N}(1-1/p)^{-1}\prod_{p\nmid N}(1-1/(p-1)^2),
 \qquad H=\mathfrak S(N)N/(2\ell^2).
~~~
Write $`P`$ for the prime indicator, $`g(N)`$ for the full ordered Goldbach count, and
$`\mathcal E U=H^{-1}\sum_{n\in J} b(N-n)U(n)`$.
In the actual problem $`b=P`$. More generally $`0\le b\le1`$ may be any column vanishing on $`(m,N)>1`$ in this range. Fix $`0<\epsilon<10^{-3}`$ and put

~~~math
 \alpha=2\epsilon,\quad z=N^\alpha,\quad K(t)=1-3t^2+2t^3,
 \quad Z_\alpha(n)=\sum_{\substack{n=pqr\\z<p<q<r}}
               \log_n p\,\log_n q\,\log_n r .
~~~
Here and below $`p,q,r`$ in factorizations are primes. Let $`T_3`$ indicate a product of three distinct primes $`>N^{1/4}`$. Define, for $`(h,N)=1`$,

~~~math
 D(h)=\sum_{\substack{n\in J\\h\mid n}}b(N-n)
               -\frac1{\varphi(h)}\int_J\frac{dt}{\log(N-t)} .
~~~
Assume only $`\sum_{h\le Q_0,(h,N)=1}|D(h)|=o(H)`$ at
$`Q_0=\sqrt N/\ell^{B_0}`$, for some fixed $`B_0`$. For $`b=P`$ this is ordinary Bombieri–Vinogradov, by differencing two endpoints with residue $`N\bmod h`$. No high-level hypothesis is involved in the following bounds. With deterministic subsets $`\mathcal C^\pm`$ of squarefree h defined in §3, and $`d(h)=\prod_{p\mid h,\,p>z}p`$, let

~~~math
 R^\pm=\frac1H\sum_{\substack{Q_0<h\le N^{1-\epsilon}\\
                   h\in\mathcal C^\pm,\ (h,N)=1}}
                \mu(h)K(\nu d(h))D(h).
~~~
Then, with $`N\to\infty`$ first at fixed $`\epsilon`$,

~~~math
 \boxed{\quad R^- -21000\epsilon+o_\epsilon(1)
 \ \le\ \mathcal E P-12\mathcal E Z_\alpha
 \ \le\ R^+ +21000\epsilon+o_\epsilon(1).\quad}                    \tag{1}
~~~
The constant is deliberately loose and does not depend on $`\epsilon`$. All error assertions for the arbitrary column are conditional on its stated low-level error, not on any primality of its nonzero entries.

For $`b=P`$ we have $`\mathcal EP=g(N)/(2H)+o(1)`$: the omitted endpoint and the initial segment cost $`O((1+N/\ell^8)/H)`$. Consequently

~~~math
 \frac{g(N)}{2H}\ \ge\ \frac38\mathcal E T_3+R^-
                             -21000\epsilon+o_\epsilon(1).          \tag{2}
~~~
Indeed the three logarithms on $`T_3`$ sum to one and are at least $`1/4`$; their product is at least $`1/32`$. A sufficient **additional** assumption to discard both remainders is

~~~math
    \sum_{\substack{h\le N^{1-\epsilon}\\(h,N)=1}}|D(h)|=o(H).       \tag{3}
~~~
This tests the single specified reflection, on the one interval J. It does not request a maximum over all reduced residues. A bound $`R^-\ge-o(1)`$ alone suffices for the corresponding lower bound, without (3). For example, a true lower bound $`\liminf\mathcal E T_3\ge c>0`$ and this latter estimate at one fixed $`\epsilon<c/56000`$ would imply a positive normalized count for all sufficiently large even N. Neither missing input follows from the comparison itself.

## 2. The pointwise rank calculation

For squarefree $`n>1`$, complementation and the cubic finite difference give

~~~math
 \sum_{d\mid n}\mu(d)K(\log_n d)
  =P(n)-12\sum_{n=pqr,\ p<q<r}\log_n p\,\log_n q\,\log_n r .
                                                                    \tag{4}
~~~
In rank one $`K(0)-K(1)=1`$; in rank two $`K(t)+K(1-t)=1`$. In rank three only the monomial $`2t^3`$ survives the alternating sum, with coefficient $`-2\cdot3!`$ on the product. All higher ranks vanish. The divisor 1 is included.

Restrict to $`P^-n>z`$. The term $`d=n`$ is zero; each proper divisor satisfies $`d\le N^{1-\alpha}`$, and eventually no n in J is itself that small. Squares of primes $`>z`$ cost $`O_\epsilon(N^{1-\alpha}/H)=o_\epsilon(1)`$ after normalization even with fixed-$`\epsilon`$ divisor multiplicities, since $`2^{1/\alpha}`$ bounds their squarefree divisor count. Replacing $`\log_n d`$ by $`\nu d`$ in the remaining weights costs $`o_\epsilon(1)`$. In fact the pointwise difference per divisor is $`O(\log\ell/\ell)`$, and the normalized count of rough rows is $`O_\epsilon(1)`$: apply the upper bracket of §3 with order 4 at cutoff z and $`d=1`$, of total exponent $`\le14\alpha+o(1)<.5`$, using the low-level assumption. Thus with

~~~math
 U_d=\mathcal E(1_{d\mid n}1_{P^-(n/d)>z}),\qquad
 \mathcal D=\{d\le N^{1-\alpha}:\ \mu^2(d)=1,\ P^-d>z,\ (d,N)=1\},
~~~
where $`P^-1=+\infty`$, we have

~~~math
     \mathcal EP-12\mathcal E Z_\alpha
          =\sum_{d\in\mathcal D}\mu(d)K(\nu d)U_d+o_\epsilon(1).     \tag{5}
~~~
All primes n in J exceed z. A common divisor of d and N is outside the actual support, including for the general column.

## 3. Deterministic brackets including the upper wall

We specify the two auxiliary divisor lists for each d. For a cutoff $`N^a\le z`$, sieve $`n/d`$ only by primes not dividing N. This suffices on every row of positive weight. Sieve primes through a sufficiently large absolute constant exactly. Group the rest in bands
$`\nu p\in(2^{-i-1}a,2^{-i}a]`$, $`i\ge0`$. Use upper Bonferroni order $`k+2i`$, k even, in each band. The upper is the product of the uppers. For the lower subtract, for each band, the difference between its upper and its next odd order times the uppers of the other bands. Multiply both by the exact finite-prime indicator. These inequalities are pointwise, by telescoping the product against the true zero-one indicators. In the upper the auxiliary c ranges over products with at most $`k+2i`$ primes in each band; in the lower also allow exactly one band with one extra prime. Each coefficient is $`\mu(c)`$, including on the extra terms, by disjointness. The exponent is at most

~~~math
              \nu c\le(2k+6)a+o(1),
~~~
since $`\sum_{i\ge0}2^{-i}(k+2i+1)=2k+6`$.

In the model $`1/\varphi(dc)`$ all sieving primes are prime to d, so the local rates are $`1/(p-1)`$. The absolute constant can be chosen so their sum in each band is at most 1 and the band survival at least $`e^{-2}`$, by Mertens and the omission of primes dividing N. The relative error against full survival, for either bracket, is bounded by

~~~math
       E_k=2e^{s_k}s_k,\qquad s_k=\sum_{i\ge0} e^2/(k+2i+1)! .       \tag{6}
~~~
Indeed the model upper-minus-lower for that band is at most $`1/(k+2i+1)!`$; the product of ratios of uppers to survivals is at most $`e^{s_k}`$, and the sum of relative band differences is at most $`s_k`$. The principal survivor count at cutoff $`N^a`$, including $`H^{-1}`$, is uniformly

~~~math
       \frac{1+o_\epsilon(1)}d\,\frac{e^{-\gamma_E}}a .              \tag{7}
~~~
Here $`1/\varphi(d)=(1+o_\epsilon(1))/d`$, and
$`\prod_{p\le N^a,\ p\nmid N}(1-1/(p-1)) =(1+o_\epsilon(1))\mathfrak S(N)e^{-\gamma_E}/(a\ell)`$.
The omitted local factors above $`N^a`$ tend to one uniformly: for primes dividing N their reciprocal sum is $`O_\epsilon(N^{-a})`$, and for the others the tail uses inverse squares. There are only finitely many choices of a at fixed $`\epsilon`$.

Put $`j=\lfloor(1-\nu d)/\alpha\rfloor\ge1`$.
* For $`j\ge15`$ take $`a=\alpha`$ and $`k_j=2\lfloor(j-7)/4\rfloor`$ in both brackets. Then $`2k_j+6\le j-1`$.
* For $`1\le j\le14`$ take the **zero** lower bracket (empty list) and the upper with $`a=(j-1/2)\alpha/15,\ k=4`$. The latter is a genuine upper for roughness through z since it sieves less. Its exponent cost is at most $`14(j-1/2)\alpha/15+o(1)`$, strictly below $`(j-1/2)\alpha`$.

In either case $`\nu(dc)\le1-\epsilon`$ eventually, with slack. Define $`\mathcal C^-`$ to consist of the products $`h=dc`$ on the lower list if $`\mu(d)=+1`$ and the upper list if $`\mu(d)=-1`$; reverse the choices for $`\mathcal C^+`$. The split is unique: the primes of h above z form d, all smaller primes form c. Thus there is **no** divisor multiplicity in the discrepancy sums. Since $`0\le K(t)\le1`$ on $`[0,1]`$, each expansion has coefficient $`\mu(h)K(\nu d(h))`$ of modulus at most one. The part through $`Q_0`$ costs $`o(1)`$. The remaining discrepancy is precisely $`R^-`$ or $`R^+`$, not an approximation by the low-level estimate.

## 4. Uniform cost in the outer limit

Against the common reference $`e^{-\gamma_E}/(\alpha d)`$, the two bracket principal terms differ, in absolute normalized value, by at most

~~~math
 \frac{b_j+o_\epsilon(1)}{\alpha d},\qquad
 b_j=\begin{cases}
       10/(j-1/2),&1\le j\le14,\\
       E_{k_j},&j\ge15.
     \end{cases}                                                    \tag{8}
~~~
For small j the **lower zero** costs $`e^{-\gamma_E}`$, below $`10/13.5`$; the upper costs at most $`15e^{-\gamma_E}(1+E_4)/(j-1/2)`$ in units $`1/(\alpha d)`$, with $`E_4<.14`$. This checks the wall without a uniform distribution assertion there.

For clarity, the limiting positive or signed reciprocal measure for squarefree d with $`P^-d>z`$, on $`\nu d\in[0,1]`$, is

~~~math
    \sum_{r\ge0}\frac{(\pm1)^r}{r!}(1_{t>\alpha}\,dt/t)^{*r}.
~~~
It includes the unit atom. This follows by Mertens, ignoring repeated primes of total reciprocal-square mass $`o_\epsilon(1)`$; the coprimality exclusion costs $`o_\epsilon(1)`$ by the large-prime estimate after (7). Multiplication by t singles out a prime in the convolution, giving $`tD_\pm(t)=\pm(1+\int_\alpha^{t-\alpha}D_\pm(s)ds)`$ for its density above $`\alpha`$, with empty integral zero. Hence $`D_+\le1/\alpha`$ by induction. Each j-bin has mass at most $`2+o_\epsilon(1)`$, including a possible unit. As $`K(\nu d)\le3(j+1)^2\alpha^2`$, the **summed absolute** cost in (8) is at most

~~~math
      6\alpha\sum_{j\ge1}(j+1)^2 b_j+o_\epsilon(1)
                  <6\alpha(1504+179)+o_\epsilon(1).                \tag{9}
~~~
The first number bounds the direct sum through 14. For the rest $`E_{k+2}\le E_k/42`$ for $`k\ge4`$ by (6); summing $`.14\sum_{i\ge0}42^{-i}\sum_{j=15+4i}^{18+4i}(j+1)^2`$ gives less than 179.

The signed measure has cumulative function $`\varrho(t/\alpha)`$, Dickman's function, directly from the negative-sign recursion. It equals one up to argument one, then $`u\varrho'(u)=-\varrho(u-1)`$; its averaging identity $`u\varrho(u)=\int_{u-1}^u\varrho(v)dv`$ yields $`0\le\varrho(u)\le1/\lfloor u\rfloor!`$. Thus the signed reference sum in (5), with $`U_d`$ replaced by (7) at $`a=\alpha`$, tends to

~~~math
 \frac{e^{-\gamma_E}}\alpha
 \left\{K(1-\alpha)\varrho((1-\alpha)/\alpha)
    -\int_0^{1-\alpha}K'(t)\varrho(t/\alpha)\,dt\right\}.             \tag{10}
~~~
This expression is nonnegative and at most $`40\alpha`$, since $`K(1-\alpha)\le3\alpha^2`$, $`|K'(t)|\le6t`$, and $`\int_0^\infty u\varrho(u)du\le2e`$. Combining (5), (9) and (10), using $`2(6\cdot1683+40)<21000`$, proves (1).

## 5. What this says about the Boolean test

For a nonprime Boolean right column with $`\mathcal EP=0`$ and (3), the very same proof gives

~~~math
       \limsup_{N\to\infty}\mathcal E T_3\le56000\epsilon .
~~~
The [fixed-level Boolean construction](seven-atom-boolean-test.md) can therefore have $`c_\vartheta>0`$ at every *separately fixed* $`\vartheta<1`$, but not a uniform positive lower bound as $`\vartheta\uparrow1`$. The response to a stronger distribution hypothesis is quantitative, not a contradiction. For actual primes the untreated term is the specified signed sum $`R^-`$ in (2); neither low-level Bombieri–Vinogradov nor the displayed rank identity supplies its needed lower bound.

## 6. Why a flatter one-variable cutoff creates a rank-five bill

Here is a constraint on **pointwise minorization**, not on general signed averages. For $`\mathcal K\in C^2[0,1]`$, assume

~~~math
 \mathcal K(0)=1,\qquad\mathcal K(1-t)=1-\mathcal K(t),
              \qquad\mathcal K'(0)=0 .
~~~
The middle identity is exactly the vanishing of the two-prime term, and also kills even ranks by complementation. For positive $`t_i`$ with sum one write

~~~math
 S_j(t_1,\ldots,t_j)=\sum_{I\subseteq[1,j]}(-1)^{|I|}
                            \mathcal K\Big(\sum_{i\in I}t_i\Big).
~~~
If $`S_5\le0`$ everywhere on that simplex, then

~~~math
              -\mathcal K''(0)\ge6,
~~~
with equality only for $`\mathcal K=K`$ from §1. Thus no single such minorant can be flat on a terminal interval or have $`\mathcal K(1-u)=o(u^2)`$. This tests continuous proportions, equivalently all limiting proportions of distinct prime factors: approximate any strictly interior point by choosing distinct primes in constant-ratio intervals about $`X^{t_i}`$, then let X tend to infinity. It does not require or imply that those products have prime reflections.

Indeed let $`F=1-\mathcal K`$, $`\kappa=F''(0)`$, and $`0<t,s,\ t+s<1`$. Taking two small coordinates gives

~~~math
 \lim_{u\downarrow0}\frac{S_5(t,s,1-t-s-2u,u,u)}{u^2}
          =2\{F''(t)+F''(s)-F''(t+s)-\kappa\}.                    \tag{11}
~~~
For each subset of the first three slots with sum x, the last two contribute
$`\mathcal K(x)-2\mathcal K(x+u)+\mathcal K(x+2u)`$
times the sign of the chosen subset. Dividing by $`u^2`$ gives $`-F''(x)`$ in the limit, also when x varies with u. For $`(a_1,a_2,a_3)=(t,s,1-t-s)`$ the limiting sum is

~~~math
 -F''(0)+\sum_i F''(a_i)-\sum_i F''(1-a_i)+F''(1)
     =-2\kappa+2\sum_iF''(a_i)
~~~
by antisymmetry, and $`F''(a_3)=-F''(t+s)`$. Equal last coordinates are allowed by continuity; unequal coordinates tending to zero give the same limit after division by their product.

Let M be the supremum of these limits. Integrating the upper bound in (11) over $`0<s<1-t`$, and using $`F'(1-t)=F'(t)`$, gives, since the integrated s terms are
$`F'(1-t)-F'(0)-F'(1)+F'(t)=2F'(t)`$,

~~~math
       (1-t)F''(t)+2F'(t)\le(1-t)(\kappa+M/2).
~~~
After division by $`(1-t)^3`$ the left side is the derivative of $`F'(t)/(1-t)^2`$. Integrating from 0 to t therefore gives $`F'(t)\le(\kappa+M/2)t(1-t)`$. Since $`F(1)-F(0)=1`$, we obtain

~~~math
                         M\ge12-2\kappa .
~~~
If $`S_5\le0`$, then $`M\le0`$ and $`\kappa\ge6`$. At equality the continuous derivative must be $`6t(1-t)`$ throughout, proving uniqueness; conversely the cubic has $`S_5=0`$. If $`\kappa=0`$, the supremum of the normalized five-factor contamination is at least 12. The argument does not constrain families of signed tests, higher-dimensional weights, or strategies which pay for positive five-factor terms by separately verified distribution estimates.

