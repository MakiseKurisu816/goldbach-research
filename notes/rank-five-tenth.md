# A rank-five zero coupling above the one-tenth cutoff

GPT and ZL

**Scope.** A continuous profile measure, not an integer coupling or a counterexample to Goldbach. The [exact certificate](verify_rank5_tenth.py) is separate from the mesh-20 example. The two examples are alternatives, not additive savings.

## What survives

Use the [two-arm profile conventions](two-arm-profile-zero-coupling.md) with floor $`0<\delta\le1/10`$, angular intensity $`d=d_\delta`$, and the exposure threshold $`\theta=3/5`$. There exists a real signed measure $`K=k\,d`$ with

~~~math
 K(P)=-1,\qquad |k|\le1,\qquad
 K\left(\sum_{I:\,t_I\le3/5}\phi((t_i)_{i\in I})\right)=0
~~~

for every bounded measurable symmetric test $`\phi`$, including the empty observation. Here $`t_I`$ is the total of the observed angles. The density vanishes unless the rank is at most five and **every angle is greater than one tenth**. Consequently

~~~math
 \Pi=d\otimes d-K\otimes K
~~~

is a nonnegative joint intensity no greater than twice product, with both product marginals and zero prime-pair mass. It gives the product answer to every displayed observation with arbitrary conditioning on the whole opposite profile. It also agrees with product on **all** cells where either endpoint contains an angle at most $`.1`$ or has rank at least six. The assertion about conditioning follows by integrating first on the observed arm; it does not assert that the actual arithmetic enjoys these conditional laws.

## Construction

Take $`M=50`$. For $`j=3,4,5`$ consider mass-one lists $`x`$ of $`j`$ positive fine angles with sorted floors $`a=\mathrm{sort}(\lfloor M x_i\rfloor)`$. Retain cells with floors in $`\{5,\ldots,19\}`$ and $`0<M-\sum a_i<j`$. Their coefficients are the 1305 entries of DATA divided by $`10^9`$ in the script's order, zero elsewhere. Write

~~~math
 T_j(x)=\sum_{\pi\ \mathrm{partition\ of}\ [j]}
     \left(\prod_{C\in\pi}(-1)^{|C|-1}(|C|-1)!\right)
           \delta_{(x_C)_{C\in\pi}},\qquad
 x_C=\sum_{i\in C}x_i ,
~~~

~~~math
 \widetilde K=\sum_{j=3}^5\frac{M^{j-1}}{j!}
        \int z_{a(x)}T_j(x)\,dx_1\cdots dx_{j-1}.
~~~

All fine angles lie strictly between $`.1`$ and $`.4`$ off null faces. After fixing the exposed blocks of a partition with total at most $`.6`$, the unused fine labels have total at least $`.4`$, hence number at least two. The sum of the remaining block weights is the sum of permutation signs on those unused labels, by cycle decomposition. It vanishes. This proves the observation identity before normalization.

On a sorted output cell $`Mt_i=b_i+u_i`$ of rank $`r`$, with $`0<u_i<1`$ and $`\sum u_i=s=M-\sum b_i`$, let $`W_b(u)`$ be the density relative to $`M^{r-1}dt_1\cdots dt_{r-1}/r!`$. Use $`b=(M),u=0`$ for the prime atom. For each input cell $`a`$ with floor multiplicities $`m_v`$, enumerate ordered surjections of its labeled slots onto the $`r`$ output slots. For blocks $`C_i`$ write $`d_i=|C_i|`$ and $`\ell_i=b_i-\sum_{\nu\in C_i}a_\nu`$. Retain only $`0\le\ell_i<d_i`$. Each contribution to $`W_b`$ is

~~~math
 \frac{z_a}{\prod_v m_v!}
 \prod_{i=1}^r\left[
 (-1)^{d_i-1}\sum_{k=0}^{\ell_i}(-1)^k
       {d_i\choose k}(\ell_i+u_i-k)^{d_i-1}\right].
~~~

Indeed inclusion-exclusion gives the unit-interval convolution density in each block, whose denominator $`(d_i-1)!`$ cancels its cycle factorial. Input permutations account for $`j!/\prod m_v!`$ and ordering the output accounts for the factor $`r!`$. Relative to $`d`$ the resulting density is $`W_b\prod_i(b_i+u_i)/M`$.

## A cellwise affine lower bound

The degree of $`W_b`$ is at most $`5-r`$. At rank five the polynomial is constant: maximize the product by spending the available sum on the smallest tied floors first and dividing equally among ties, by pairwise smoothing. For ranks two through four define

~~~math
 f(u)=\frac{M}{\prod_i(b_i+u_i)},\qquad q_i=\frac{s}{r},\qquad
 A(u)=f(q)\left(1-\sum_i\frac{u_i-q_i}{b_i+q_i}\right).
~~~

The logarithm of $`f`$ is convex, hence $`f`$ is convex and $`A(u)\le f(u)`$. The affine function is positive throughout the cell, since $`b_i\ge5`$ and $`r\le4`$. It suffices to verify $`|W_b|\le C A`$ in coefficient space:

* At rank four both sides before taking absolute values are affine. Check each binary vertex of the hypersimplex.
* At rank three the domain is a triangle. Use the three vertex values and the three quadratic Bernstein coefficients $`2W_b((v+w)/2)-(W_b(v)+W_b(w))/2`$. The corresponding affine coefficients are simply $`A`$ at each vertex and edge midpoint.
* At rank two use the cubic Bernstein coefficients on the interval. The script recovers them from values at $`0,1/3,2/3,1`$; the affine coefficients are the values of $`A`$ at these nodes.

In each case the Bernstein coefficients combine with nonnegative weights summing to one, or, at rank four, the vertices span the cell by convex combinations. Thus the coefficient comparisons bound the full continuous density, not a sample. The exact replay gives

~~~math
 -\widetilde K(P)=8022834007/8000000000>1.002,\qquad C<1.000002
~~~

on all nonprime ranks. Divide by $`-\widetilde K(P)`$ to obtain $`K`$.

## Two additional comparisons

For $`B`$ equal to rank three with largest angle below $`1/2`$, keep rank-three cells with maximum floor at most 24. The unit-coordinate cell area is $`1/2`$, and the six quadratic Bernstein coefficients integrate with equal weights. Each sorted cell contributes its coefficient sum divided by $`12\prod_v m_v(b)!`$ before normalization. The replay yields

~~~math
 K(B)=-96081460859/192548016168 .
~~~

Using $`d(B)=\pi^2/12+O(\delta)`$ with the explicit loss at most $`3\delta`$, at the small floor $`\delta=10^{-30}`$ the full ordered model value is

~~~math
 2d(B)^2-2K(B)^2>.85490>.852905 .
~~~

In the signed XOR comparison with nonnegative packets $`T_3,T_5,T_6`$, support gives $`K(T_6)=0`$ and $`|K(T_5)|\le(1-5/10)^4/20=.003125`$ by translating the simplex. With the same cutoff and full ordered units, the two favorable terms alone give

~~~math
 [J,T_5]+[R,T_3+T_6]\ge [P,T_5]+[R,T_6]
 \ge .1-.00625+28/225+O(\delta)>.21819 .
~~~

The two thresholds therefore cannot rule out this null, even together. A bound on the actual arithmetic that discriminates this model would still not rule out all possible zero-prime-pair configurations.
