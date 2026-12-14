# A composite-pair test of total rank at most six

For each even $`N`$ use a fixed smooth, nonnegative, symmetric weight $`w`$ compactly supported in $`(0,1)`$, with $`I=\int w>0`$. Define

$$
 [U,V]=\frac{\sum_{m+n=N,\ (m,N)=1}w(m/N)\log m\log n\,U(m)V(n)}
 {\mathfrak S(N)NI},\qquad
 \mathfrak S(N)=2\prod_{p>2}(1-(p-1)^{-2})
 \prod_{p\mid N,\ p>2}\frac{p-1}{p-2}.
$$

Write $`P=1_{\rm prime}`$, $`g=[P,P]`$, $`Z_y=1_{P^->N^{1/y}}`$, $`A_j=Z_6 1_{\Omega=j}`$, $`B_j=Z_7 1_{\Omega=j}`$, with multiplicity in $`\Omega`$. Put $`A=A_2+A_3`$. The test is the following **oriented** count:

$$
 K=[A,B_2+B_3]+[A_2,B_4].
$$

Thus $`m`$ has all prime factors above $`N^{1/6}`$, and $`n`$ above $`N^{1/7}`$. Both are composite, and the permitted rank pairs are $`(2,2),(2,3),(3,2),(3,3),(2,4)`$. There is no second copy of the last term or additional $`(4,2)`$ term.

Let $`D(U)=\lim_{N\to\infty}(NI)^{-1}\sum_m w(m/N)\log m\,U(m)`$ and $`a_j=D(A_j)`$, $`b_j=D(B_j)`$. Define the angular comparison

$$
 d=(a_2+a_3)(b_2+b_3)+a_2 b_4 .
$$

**Fixed-target bound.** Uniformly as even $`N`$ tends to infinity,

$$
 K-g\le H+o(1),\qquad H<6.49016702,\qquad H/d<.986063.
$$

Consequently an **independent** lower bound $`K\ge .98607\,d-o(1)`$ would imply $`g>.000051-o(1)`$ and hence a Goldbach representation for all sufficiently large even targets. This lower bound is open. The test reduces the maximum total rank, not the required percentage of the angular comparison.

## Proof

Take $`q=.555`$, $`c=2/q`$, $`\ell=c f_*(6q)`$ and $`u=cF_*(7q)`$, with $`f_*(s)=s f_{\rm lin}(s)/(2e^\gamma)`$ and similarly for $`F_*`$. The three distribution inputs are

$$
 [P,Z_6]\ge\ell-o(1),\quad
 [A,Z_7]\le u(a_2+a_3)+o(1),\quad
 [A_4+A_5,P]\le c(a_4+a_5)+o(1).
$$

These use [the separated-modulus sieve transfer, §1](coupled-rough-covariance.md), based on [Iwaniec, Theorem 4 and Lemma 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=5) and [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), not unrestricted distribution to level $`.555`$. The reflected sieve cutoffs are respectively $`1/6,1/7,.185`$, all at most $`.185`$, so the same descending-slot packing works. In the last application only the reflected prime is enlarged to $`Z_{1/.185}`$; $`q/.185=3`$ and $`F_*(3)=1`$. The source cutoffs are unchanged. For $`A_3,A_4,A_5`$ one prime is at most $`N^{1/3}`$, and for $`A_2`$ the same short-prime argument applies if one factor is at most $`N^{.44}`$. The two remaining source cases are precisely the single prime and the two primes above $`N^{.44}`$ treated by the Heath–Brown decomposition there. No tagged or joint-tail estimates are needed.

On the support $`Z_6=P+A+A_4+A_5`$ and $`Z_7=P+\sum_{j=2}^6 B_j`$ exactly. Symmetry gives

$$
 g+[A,P]=[P,Z_6]-[A_4+A_5,P]\ge r-o(1),\qquad
 r=\ell-c(a_4+a_5).
$$

The discarded part $`[A,Z_7]-[A,P]-K=[A_3,B_4]+[A,B_5+B_6]`$ is nonnegative. Thus

$$
 K-g\le [A,Z_7]-(g+[A,P])\le u(a_2+a_3)-r+o(1)=H+o(1).
$$

## Normalization and directed replay

At cutoff $`N^{1/y}`$ the one-arm fixed-rank masses $`D_j(y)`$ satisfy $`D_1=h=1_{[1,\infty)}`$ away from the endpoint and $`D_j=J D_{j-1}`$, where $`Jv(s)=\int_1^{s-1}v(t)\,dt/t`$ for $`s>2`$ and is zero otherwise. Indeed the prime number theorem and partial summation give for $`j\ge2`$

$$
 D_j(y)=\frac1{j!}\int_{\substack{x_i>1/y,\ \sum x_i=1}}
          \frac{dx_1\cdots dx_{j-1}}{x_1\cdots x_j}.
$$

Repeated rough factors have negligible mass by the reciprocal-square bound. Insert $`\sum x_i=1`$, use symmetry to cancel the last denominator, and set $`t=y\sum_{i<j}x_i`$ to obtain the recurrence. The same constants hold on every fixed central subinterval: replacing the product size $`N`$ by $`vN`$ changes its logarithmic exponent by $`O(1/\log N)`$ uniformly there. Thus there is **one** common radial integral $`I`$, not $`I^2`$. The double-unit local factor relative to two independent units is $`(1-2/p)/(1-1/p)^2`$ for $`p\nmid N`$ and $`(1-1/p)^{-1}`$ for $`p\mid N`$, whose product is precisely $`\mathfrak S(N)`$. With that factor already divided out, the independent angular reference is the stated sum of products $`d`$, not a proven asymptotic for $`K`$.

For $`6q=3.33`$ and $`7q=3.885`$, the linear sieve recurrences reduce to $`f_*(6q)=Jh(6q)`$ and $`F_*(7q)=1+J^2h(7q)`$. The [integer replay](verify_total_rank_six.py) bounds all these integrals and the masses $`a_j=D_j(6),b_j=D_j(7)`$ on mesh $`10^{-5}`$ at scale $`10^{15}`$. On each cell take the lower numerator and upper denominator for a lower bound, reversing them for an upper bound, with directed integer division. Rational comparisons give

$$
 d>6.58190447,\qquad r>2.77558728,\qquad
 H<6.49016702,\qquad .98607d-H>.000051.
$$

