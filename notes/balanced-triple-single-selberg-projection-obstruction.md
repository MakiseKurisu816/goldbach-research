# The single Selberg projection cannot give a positive lower bound

This checks the one-vector certificate proposed in the [target-weighted residue note](balanced-triple-residue-variance-main-term.md#a-target-dependent-weighting-removes-the-logarithmic-loss-in-the-norm). The result is a **method obstruction**, not an upper bound on the number of reflected pairs. It concerns the simple unnormalized weighting with the one-dimensional optimized Selberg coefficients ($`w=0`$), not all possible reflection-symmetric test functions or the later inverse weighting.

Use a compact balanced triple weight $`b(m)=\rho(m/N)1_A(m)1_{(m,N)=1}`$, with $`\rho(v)=\rho(1-v)`$, angular mass $`d`$, and a fixed least-angle bound $`\delta_0>0`$. Fix $`0<a<\min(\delta_0,1/4)`$ and $`D=N^a`$. Let $`s(n)=\sum_{k\mid n}\lambda_k`$ be the Selberg root used there, with $`\lambda_1=1`$, squarefree $`(k,N)=1`$ support $`k\le D`$ and divisor-bounded coefficients. Put $`c(m)=b(m)s(N-m)`$. In the same normalization,
$$
 M:=\|c\|_2^2=
         \left(\frac{2d}{a}\int\rho^2+o(1)\right)H.
$$
The natural symmetric test is $`r(m)=\rho(m/N)s(m)s(N-m)`$. Its improvement over the trivial reflection inequality is precisely $`2M^2/\|r\|^2`$, since $`\langle c,r\rangle=M`$. The same identity holds for $`r_{\rm unit}=1_{(m,N)=1}r`$. We show that **even the smaller unit-restricted denominator** is too large: for fixed nonzero $`\rho`$,
$$
 \frac{M}{\|r_{\rm unit}\|^2}\le 2ad+o(1)
     \le \frac{\pi^2}{24}+o(1)<\frac12 .
$$
Consequently $`2M^2/\|r_{\rm unit}\|^2-M`$ stays strictly negative, as does the unrestricted single-vector certificate.

## The norm of the symmetric vector

Work first in the independent local-residue model for the primes $`p\le D`$ with $`p\nmid N`$. At each such prime the left and right roots each occur with probability $`1/p`$ and are disjoint. The remaining state, denoted $`*`$, has probability $`1-2/p`$. Expand the product $`R=s(m)s(N-m)`$ as a polynomial in these two-root indicators. Each term depends only on the primes dividing a squarefree modulus at most $`D^2`$. The value of $`R`$ at the point with every coordinate equal to $`*`$ is one.

Consider the orthogonal decomposition of the product probability space into tensor components, each component indexed by the subset of coordinates on which it is centered. In one coordinate the linear functional of evaluating a centered function at $`*`$ has squared norm
$$
       (1-2/p)^{-1}-1=\frac{2}{p-2}.
$$
Its representing vector is $`1_{\{*\}}/(1-2/p)-1`$. Tensor multiplication gives the product of these squared norms on each component, and the components are orthogonal. In $`R`$ only components supported on divisors of moduli at most $`D^2`$ occur. Cauchy applied to evaluation at the all-$`*`$ point therefore gives
$$
 1\le \mathbf E(R^2)\,G,\qquad
 G=\sum_{\substack{k\le D^2\\(k,N)=1}}
            \mu^2(k)\prod_{p\mid k}\frac{2}{p-2}. \tag{1}
$$
Including all primes in the enlarged modulus sum instead of only those at most $`D`$ weakens the bound and is legitimate.

To pass to the actual integer norm, expand $`r^2`$ in the four divisor variables. Each compatible residue condition has the same density as in the local model by CRT. Summing a fixed smooth radial weight in a residue class gives the integral times the density plus $`O(1)`$. With the optional unit mask, inclusion-exclusion over divisors of $`N`$ multiplies the main term by $`\phi(N)/N`$ (the moduli from the coefficients are coprime to $`N`$) and costs at most $`\tau(N)`$ in the error. In either case the total rounding error is $`O(D^4N^{o(1)})=o(H)`$ because $`a<1/4`$.

The harmonic sum in (1) has the uniform asymptotic
$$
 G=(1+o(1))\frac{a^2L^2}{C_N}\frac{\phi(N)}{N}.
$$
To verify it, extract $`\zeta(1+z)^2`$ from its Dirichlet series. The constant of the residual Euler product at zero is $`\phi(N)/(2C_NN)`$. For $`p\nmid N`$ the local factor is $`(1+2p^{-z}/(p-2))(1-p^{-1-z})^2`$, which has absolutely summable nonconstant terms at zero. For $`p\mid N`$ it is $`(1-p^{-1-z})^2`$. The absolute first two log moments of the residual coefficients are $`(\log L)^{O(1)}`$ uniformly, by splitting primes dividing $`N`$ at $`L=\log N`$ and using $`\sum_{p\mid N}\log p\le L`$. Convolving with $`\sum_{j\le Z}\tau(j)/j=\tfrac12\log^2Z+O(1+\log Z)`$ proves the claimed limit; the residual constant is bounded below by a negative power of $`\log L`$, so the log-moment error is relatively negligible.

With the unit restriction the resulting norm is at least $`(1+o(1))H\int\rho^2/a^2`$; without it the lower bound is larger by $`N/\phi(N)`$. The stated ratio follows, since $`d\le\pi^2/12`$ and $`a<1/4`$. The only conclusion is that this particular projection cannot eliminate the remaining sign gap: an arithmetic test of a richer symmetric subspace or a different sign argument is needed.
