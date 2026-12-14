# Two-arm profile coupling with exactly zero prime pairs

**Model scope.** This is an exact result in the continuous prime-simplex model, not a coupling of actual integers and **not a Goldbach counterexample**. It strengthens the prime-simplex marginal obstruction in a different direction: full opposite-end conditioning and entire high-rank cells. It uses only ranks one through four to change the product measure. All bounds are certified by a finite rational calculation; the accompanying [verifier and data](verify-odd-tail-zero-coupling.py) use no solver or numerical library.

## 1. Statement

Fix $`0<\beta\le1/40`$ and set $`\theta=11/20=.55`$. Let $`\mu=\mu_\beta`$ on unordered profiles $`\mathbf t=(t_1,\ldots,t_k)`$, $`t_i>\beta,\ \sum_i t_i=1`$, be

~~~math
       \int F\,d\mu=\sum_{k\ge1}\frac1{k!}
           \int_{t_i>\beta,\,\sum t_i=1}
                        F(\mathbf t)\frac{dt_1\cdots dt_{k-1}}{\prod_i t_i}.
~~~
As usual $`t_k=1-\sum_{i<k}t_i`$, so the prime atom $`P=\{k=1\}`$ has mass one. This is a finite intensity measure, not normalized to probability. For every bounded measurable symmetric F of an observed list write

~~~math
  D_F(\mathbf t)=\sum_{\substack{I\subseteq[k]\\\sum_{i\in I}t_i\le\theta}}
                                      F((t_i)_{i\in I}).           \tag{1}
~~~
The empty term is allowed. The complete observed divisor profile is available to F, including internal marks and multiplicities; a tuple of observations with union of exponent at most $`\theta`$ is covered by grouping according to that union.

There is a symmetric measure $`\Pi`$ with all the following properties:

~~~math
 \begin{gathered}
       0\le\Pi\le2\mu\otimes\mu,\qquad \Pi(P\times P)=0,\\
       \int D_F(\mathbf t) G(\mathbf u)\,d\Pi
                      =\int D_F\,d\mu\int G\,d\mu                  \tag{2}
 \end{gathered}
~~~
for **every** (1) and every bounded measurable test G of the entire opposite profile, and conversely with the arms exchanged. This includes the two correct total marginals by taking $`D_F=1`$. In fact equality in (2) remains true for F depending measurably on the entire opposite profile, with the right side interpreted as integration against $`\mu\otimes\mu`$. Moreover,

~~~math
    d\Pi=d(\mu\otimes\mu)\quad
    \text{wherever either endpoint has rank }\ge5\
             \text{or contains some exponent }\le1/40 .            \tag{3}
~~~
Thus even knowing the complete joint profile measure on those cells in addition to the conditional lower-divisor data does not by itself force a positive prime pair. The same construction also works for $`1/40=\beta`$ exactly.

This is not the assertion that the actual reflected profiles have these conditional means. The result tests only the sufficiency of the specified model information. It leaves open information using residues, the exact equality of two integers summing to N, or the remaining joint tests of low-rank profiles.

## 2. Reduction to one signed kernel

We construct a signed measure K with

~~~math
        K(P)=-1,\quad |K|\le\mu,\quad
        \int D_F\,dK=0\ \text{for every (1)},                      \tag{4}
~~~
supported on ranks $`\le4`$ with all exponents $`>1/40`$. Then simply take

~~~math
                         \Pi=\mu\otimes\mu-K\otimes K.
~~~
Indeed if $`k=dK/d\mu`$, the joint density is $`1-k(\mathbf t)k(\mathbf u)\in[0,2]`$. The prime density is exactly zero and (2) follows by integrating in the observed variable first. There is no unspecified limiting error. In fact $`\mu\otimes\mu+K\otimes K`$ has the same data and prime-pair mass 2, so every intermediate mass between 0 and 2 can be realized by mixing the two.

Use the following partition identity, also described in [the one-arm marginal note](odd-tail-marginal-obstruction.md) §3. For $`j=3`$ or $`4`$ labeled fine atoms $`\mathbf x`$ of sum 1, all strictly below $`.45`$, form

~~~math
   T_j(\mathbf x)=\sum_{\pi}
        \left(\prod_{C\in\pi}(-1)^{|C|-1}(|C|-1)!\right)
                    \delta_{(\sum_{i\in C}x_i)_{C\in\pi}} ,          \tag{5}
~~~
over set partitions. Each atom in (5) is an unordered output profile. On fixing the observed blocks in (1), their complement has mass at least $`.45`$ and so contains at least two fine atoms. The complementary partition weights sum to zero because they are the signs of permutations grouped according to cycles. Therefore every (5) is exactly invisible to (1), before averaging.

## 3. Complete rational certificate

Put $`M=40,\ A=18`$. For dimension $`j=3,4`$ take the sorted integer cells

~~~math
 \mathcal C_j=\{1\le a_1\le\cdots\le a_j<A:\ 
                                  1\le M-\sum_i a_i<j\}.
~~~
With $`a(\mathbf x)`$ the sorted list of floors $`\lfloor M x_i\rfloor`$, set $`z_a`$ equal to the integers in the verifier's DATA array divided by $`10^8`$, in ordinary lexicographic order on $`\mathcal C_3`$ followed by $`\mathcal C_4`$. Set it to zero off these cells. Define

~~~math
 \widetilde K=\sum_{j=3,4}\frac{M^{j-1}}{j!}
       \int_{\sum x_i=1,\ x_i>0} z_{a(\mathbf x)}
                     T_j(\mathbf x)\,dx_1\cdots dx_{j-1}.          \tag{6}
~~~
Cell faces are null sets. Every input lies in $`(1/40,18/40)`$ almost everywhere. All output exponents exceed $`1/40`$ and the identity (5) applies. The arrays were found by a finite optimization, but neither its objective nor its accuracy is used as evidence. What matters is an explicit signed function (6) and the following independent bounds:

~~~math
 \begin{array}{c|c}
  \text{rank}&\text{certified mass or bound on }|d\widetilde K/d\mu|\\\hline
  1&\widetilde K(P)=-150737111/150000000\\
  2&\le4800002411/4800000000\\
  3&\le31250043/31250000\\
  4&\le50000049/50000000\\
  \ge5&0 .
 \end{array}                                                       \tag{7}
~~~
Thus $`K=\widetilde K/(150737111/150000000)`$ has prime value exactly $`-1`$, and the nonprime bound is strictly less than $`1.001/1.004<1`$. This proves (4).

### Why the rational verification proves (7) between grid points

Scale the output coordinates by $`M`$, writing $`M t_i=b_i+u_i`$ with $`0<u_i<1`$ on the cells. In rank r use the symmetric density of $`\widetilde K`$ relative to $`dt_1\cdots dt_{r-1}/r!`$, divided by $`M^{r-1}`$; call it $`W_r(\mathbf b,\mathbf u)`$. In rank one it is just the mass at P. Here is a direct formula for that scaled density.

For each sorted input a the number of permutations divided by $`j!`$ is $`1/\prod_h m_h!`$, with $`m_h`$ the multiplicities of the distinct entries. For each partition $`\pi`$ and each order $`(C_1,\ldots,C_r)`$ of its blocks, add

~~~math
  \frac{z_a}{\prod_h m_h!}
   \prod_{i=1}^r\left((-1)^{d_i-1}(d_i-1)!\,
      B_{d_i}\left(b_i+u_i-\sum_{\nu\in C_i}a_\nu\right)\right),
       \qquad d_i=|C_i|,                                          \tag{8}
~~~
to $`W_r`$. For rank one evaluate the sole argument at $`M-\sum a_i`$. The $`B_d`$ are ordinary unit-interval convolution densities: $`B_1=1`$ inside $`(0,1)`$, zero outside, and for $`d\ge2`$,

~~~math
           B_d(s)=\frac1{(d-1)!}
                     \sum_{i=0}^d(-1)^i{d\choose i}(s-i)_+^{d-1}.
~~~
To see (8), scale each input coordinate as $`M x_\nu=a_\nu+y_\nu`$ with $`0<y_\nu<1`$. The prefactor $`M^{j-1}`$ in (6) cancels the simplex scaling. The block sums of the $`y_\nu`$ have the displayed convolution densities, restricted to fixed total using $`r-1`$ free output coordinates. This follows directly by eliminating one coordinate in each block with unit Jacobian and imposing the last block total. Summing, not averaging, the block orders is necessary since the output density is relative to $`dt_1\cdots dt_{r-1}/r!`$. Converting back from scaled output variables contributes precisely the removed factor $`M^{r-1}`$. Hence

~~~math
             \left|\frac{d\widetilde K}{d\mu}\right|
                   =|W_r(\mathbf b,\mathbf u)|
                              \frac{\prod_i(b_i+u_i)}M .           \tag{9}
~~~

The verifier enumerates only output floors $`b_i=\sum_{\nu\in C_i}a_\nu+j_i`$ with $`0\le j_i<d_i`$, the possible support of (8). By symmetry one sorted output bin list suffices, keeping every permutation of blocks including in tied bins. For $`r\ge2`$ it suffices to check $`1\le M-\sum b_i<r`$; the other intersections have zero simplex measure. Within a cell (8) has degree at most $`\sum_i(d_i-1)=j-r`$. Each polynomial is extended to its **own** cell faces, so $`B_1`$ is taken to be 1 there for that cell. It follows that:

* Rank four is constant. In rank three the function is affine on $`0\le u_i\le1,\ \sum u_i=M-\sum b_i`$. Every vertex is binary: two nonintegral coordinates would allow a two-sided perturbation, and a single nonintegral coordinate cannot have integer total. Evaluating all binary vertices bounds the absolute value throughout.
* Rank two has $`u_1=t,\ u_2=1-t`$. For a quadratic with values $`a,b,c`$ at $`0,1/2,1`$ its Bernstein coefficients are $`a,2b-(a+c)/2,c`$. The quadratic is a convex combination of those three coefficients throughout $`[0,1]`$.
* The remaining product in (9) is bounded by allocating $`M-\sum b_i`$ units to the smallest coordinates first, dividing equally among tied coordinates and respecting $`0\le u_i\le1`$. Indeed transferring a small amount from a larger to a smaller unequal coordinate increases the product whenever both can move. Successive integer bins overlap only at endpoints. This is exactly the rational **maxprod** calculation in the verifier.

The product bound is applied to the whole cell, independently of the density bound. No assertion that a product of those functions is maximized at a vertex is needed. Running the provided Python verifier using standard-library rational arithmetic gives 40 input cells of rank three and 516 of rank four, and the values (7). This proves a continuum statement, not merely a fit at sampled exponents.

## 4. What the alteration changes

For the half-cutoff $`M_*(\mathbf t)=\sum_{I:s_I\le1/2}(-1)^{|I|}`$, $`s_I=\sum_{i\in I}t_i`$, the rank decomposition in the one-arm note gives

~~~math
                M_* = 1_P-2R_3+Z_5\quad\text{a.e.},
~~~
where $`R_3`$ is the indicator of three prime slots all below $`1/2`$, and $`Z_5`$ is the odd-rank $`\ge5`$ part. Therefore $`\int Z_5\,dK=0`$ by support, $`\int M_*\,dK=0`$ by (4), and $`\int R_3\,dK=-1/2`$. Against the independent reference, the change under $`\Pi`$ is $`-1`$ on the prime pair, $`-1/2`$ on a fixed orientation of prime against $`R_3`$, and $`-1/4`$ on the $`R_3`$ pair. All higher-rank joint observations remain unchanged by (3). This illustrates exactly how a positive or even perfectly measured higher-odd contribution may fail to determine the remaining low-rank payment.

In particular the obstruction concerns the **information listed** in (1)–(3), not the actual truth of an arithmetic asymptotic with additional tests. Arbitrary joint conditioning on two low-rank cells is not among the preserved data.

