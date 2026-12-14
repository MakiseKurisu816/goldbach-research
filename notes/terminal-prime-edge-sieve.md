# An upper sieve for the actual terminal triple at a prime near the wall

This is about the **regular** (not overshooting) terms in the notation of [CTO](complete-terminal-overshoot.md) §1. It does not insert a terminal mask into a signed estimate for an unrestricted Möbius polynomial.

## 1. Statement and scope

Let $`N`$ be even, $`L=\log N`$, $`\nu=\log_N`$, $`B=\sqrt N/L^A`$, $`H=\mathfrak S(N)N/(2L^2)`$, with the full binary singular series. Fix $`A\ge10^6`$, $`0<\sigma\le10^{-5}`$, $`Y=N^\sigma`$, $`0\le w\le10^{-5}`$ and $`0\le k_1<k_2\le10^{-5}`$, $`\kappa=k_2-k_1`$. Put $`m\in(N/2,N-N/L^8]`$, $`n=N-m`$. Count all incidences

~~~math
 m=p_1p_2p_3,\quad p_1<p_2<p_3\ {\rm prime},\quad .19<\nu p_i<.41,\quad
 P^-(n)>Y,\quad fr\mid n,\quad f\le N^w,\quad
 B N^{-k_2}/f< r\le B N^{-k_1}/f,\quad r\ {\rm prime}.
~~~
The case $`w=0`$ means $`f=1`$. If desired, further restrict any two of $`p_1,p_2,p_3`$ to exponent intervals of widths $`a_1,a_2`$; use $`a_j=1`$ for an unrestricted coordinate. For sufficiently large $`N`$ at the fixed parameters the count is

~~~math
 \boxed{\quad\ll H\,(a_1+L^{-1})(a_2+L^{-1})
               \frac{\kappa+L^{-1}}{\sigma}(1+w/\sigma).\quad}       \tag{1}
~~~
The constant is absolute. In particular, under CTO's $`\sigma=\eta^{.9995}`$, $`w=O(\sigma)`$, this gives $`o(H)`$ for $`\kappa=o(\sigma)`$ in the iterated limit, **including the sum over all disjoint terminal bins with their actual bounded signs**. It also bounds the absolute squarefree restriction, including occurrences satisfying the original extra divisor tests. If $`\kappa\asymp\sigma`$ and the angular test is not shrinking, (1) gives only $`O(H)`$: no lower bound or signed asymptotic is claimed. In particular this does not justify discarding the full regular arm.

## 2. A congruence in three unrestricted integer coordinates

Use dyadic boxes $`X_i\le p_i<2X_i`$, $`X_1\le X_2\le X_3`$, $`N^{.189}\le X_i\le N^{.411}`$, $`N/16\le X_1X_2X_3\le N`$. Fix an incidence's $`f,r`$ ranges. Eventually $`N^{.49997}<r\le\sqrt N`$, and $`(fr,N)=1`$: any common prime would divide $`m`$, impossible by the slot ranges. Also $`(r,f)=1`$. Fix $`1\le s\le N^{.00021}`$ and any triple of classes $`a_i\bmod s`$. Write $`\psi`$ for a fixed nonnegative smooth function supported in $`[1/2,5/2]`$, at least one on $`[1,2]`$. The weighted count with $`y_i\in\mathbb Z`$, $`y_i\equiv a_i\bmod s`$ and $`\prod y_i\equiv N\bmod r`$ is

~~~math
 \sum_{\bf y}\prod_i\psi(y_i/X_i)
  =(r-1)^2\frac{\prod X_i}{(sr)^3}\Big(\int\psi\Big)^3+O(N^{.496}).     \tag{2}
~~~
All error estimates are uniform in these classes and in $`s,r,N`$.

Indeed, by CRT and Poisson the left side equals

~~~math
 \frac{\prod X_i}{(sr)^3}
 \sum_{\mathbf h\in\mathbb Z^3}
 \prod_i\left(\widehat\psi(h_iX_i/(sr))e_s(h_i a_i\bar r)\right)
 \sum_{\substack{t_i\in\mathbb F_r^\times\\\prod t_i=N}}
 e_r\left(\bar s\sum_i h_i t_i\right).
~~~
Here $`e_j(t)=\exp(2\pi i t/j)`$, and for $`s=1`$ the first phases are identically one. The zero vector gives the main term. Restrict to $`|h_i|\le H_i=\lfloor srN^{.00001}/X_i\rfloor`$ at cost $`O(N^{-10})`$ by rapid decay (bound the finite-field sum by $`r^2`$). With room for absolute constants,

~~~math
 N^{.088}<H_i<N^{.312},\quad H_3<N^{.168},\quad
 H_1H_2<N^{.412},\quad H_1H_2H_3<N^{.5007}.
~~~
For instance $`X_3\ge(N/16)^{1/3}`$ and $`X_1X_2\ge N^{.589}/16`$. Exactly one nonzero $`h_i`$ gives a finite-field sum $`-(r-1)`$, exactly two give $`1`$; the total is $`O(N^{.314})`$ since the prefactor is at most $`N^{-.4999}`$.

For three nonzero frequencies the sum is $`r\,\mathrm{Kl}_3(N\bar s^3 h_1h_2h_3;r)`$ with normalized hyper-Kloosterman sums. Split by signs and positive dyadic absolute values, writing $`A_i\le H_i`$ for the integer upper endpoints of the possibly clipped intervals. If $`A_1A_2A_3\le N^{.49}`$ use just $`|\mathrm{Kl}_3|\le3`$; this covers in particular the whole short range $`\ll r^{11/12}`$. Otherwise set $`M=A_3`$ and $`N_d=A_1A_2`$. Then

~~~math
 N^{.078}<M\le N^{.168},\quad N^{.322}<N_d\le N^{.412}<r,\quad
 M\le N_d r^{1/4},\qquad r^{1/4}<MN_d<r^{5/4}.
~~~
The two coefficient arrays on $`[1,M]`$ and $`[1,N_d]`$ are the weighted third coordinate and the multiplicative convolution of the weighted first two (extend by zero). Their $`\ell^2`$ norms are $`O(\sqrt M)`$ and $`O(\sqrt{N_d}L^{3/2})`$ by the divisor second moment; all phases factor.

By [Kowalski–Michel–Sawin, Theorem 1.1, (1.2)](https://arxiv.org/pdf/1511.01636#page=2) the sum of normalized Kloosterman terms per such box is

~~~math
 \ll r^{.0002}L^{3/2} MN_d
       \left(M^{-1/2}+(MN_d)^{-3/16}r^{11/64}\right).
~~~
The second saving exponent is at most $`-.49(3/16)+.5(11/64)=-.0059375`$, the first at most $`-.039`$. Equivalently one could use their (1.3), since here $`N_d`$ already exceeds $`\sqrt r`$ by a power. Multiplying by $`r\prod X_i/(sr)^3\le N^{.00006}`$, summing the $`O(L^3)`$ dyads and including the short ranges proves (2).

## 3. Positive sieve, including the full price of fixing classes

Use the base congruence $`\prod y_i\equiv N\bmod f`$, giving $`\varphi(f)^2`$ triples modulo $`f`$. For $`z=N^{.00001}`$ sieve out, at primes $`p\le z`$ with $`p\nmid f`$, all triples having $`p\mid\prod y_i`$; also sieve out $`p\mid N-\prod y_i`$ if $`p\le Y`$. Each desired triple survives (prime slots exceed $`z`$). The local deleted fraction $`g(p)`$ for the uniform triples modulo $`p`$ satisfies

~~~math
 1-g(p)=(1-1/p)^3
 \begin{cases}
  1-1/(p-1)&p\le Y,\quad p\nmid N,\\
  1&\text{otherwise}.
 \end{cases}
~~~
In particular $`g(p)<1`$ since $`2\mid N`$, and $`g(p)\le4/p`$.

For clarity take Selberg's square $`\left(\sum_{d\mid P({\bf y})}\lambda_d\right)^2`$ with $`P({\bf y})`$ the product of primes for which the triple is deleted, $`\lambda_1=1`$ and $`d\le D_s=N^{.0001}`$ supported on squarefree products of these sieving primes. Put $`h(d)=\prod_{p\mid d}g(p)/(1-g(p))`$, $`G=\sum_{d\le D_s}h(d)`$ on this support. The minimizing coefficients satisfy

~~~math
 \sum_{d:\,a\mid d}g(d)\lambda_d=\mu(a)h(a)/G.
~~~
Indeed the main quadratic form with entries $`g([d,d'])`$ becomes the sum of squares of the left sides divided by $`h(a)`$, and Möbius inversion gives $`\lambda_1=1`$, $`|\lambda_d|\le\prod_{p\mid d}(1-g(p))^{-1}\ll L^{O(1)}`$. Thus its value is $`1/G`$. For the full product with weights $`h`$ the mean log of a random divisor is $`\sum g(p)\log p\le(.00004+o(1))L<\frac12\log D_s`$, so $`1/G\le2\prod(1-g(p))`$. This is

~~~math
 \ll \frac{\mathfrak S(N)}{\sigma L^4}
~~~
by Mertens and the binary local factors. Here omitting primes of $`f`$ costs $`1+o(1)`$ since $`P^-(f)>Y`$ and $`\sigma`$ is fixed; the ratio of the second local factor above to $`1-1/p`$ is precisely the binary local factor for $`p\le Y`$, and the tail beyond $`Y`$ is bounded below by an absolute constant.

For each $`d,d'`$ use (2) with $`s=f[d,d']\le N^{.00021}`$. Even enumerating every allowed triple individually costs at most $`s^3\le N^{.00063}`$ applications. Thus the total remainder across **all** boxes, $`f,r,d,d'`$ is

~~~math
 \ll N^{.496+.00063+.0002+.00001+.5+o(1)}\ll N^{.9975}.
~~~
The main part per box and $`f,r`$ is at most

~~~math
 \ll\frac{N}{r}\frac{\varphi(f)^2}{f^3}\,
            \frac{\mathfrak S(N)}{\sigma L^4}.
~~~
There are $`O((1+a_1L)(1+a_2 L))`$ boxes, as the product fixes the remaining scale to a bounded number of choices. The prime reciprocal sum over $`r`$ is $`O(\kappa+L^{-1})`$ uniformly in $`f`$ by the prime number theorem or a dyadic Chebyshev upper bound. Finally $`\sum_{f\le N^w,P^-(f)>Y}1/f\ll 1+w/\sigma`$ by Euler products and Mertens. This proves (1), with no unproved distribution of a cofactor and no control of the sign of an omitted larger region.
