# A short-modulus projection barrier for the weighted balanced-triple test

This extends the [single-vector obstruction](balanced-triple-single-selberg-projection-obstruction.md) to an entire short-modulus linear space, including tests for the inverse-sieve weighting. It uses the same **Dirichlet GRH prime input** as the [pointwise dispersion notes](balanced-triple-pointwise-character-dispersion.md) for the two-prime twisted sums. The conclusion is about a projection method, **not** an upper bound for true balanced triple pairs or for prime pairs.

Let $`b(m)=\rho(m/N)1_A(m)1_{(m,N)=1}`$, where $`A`$ is a finite union of separated prime-angle boxes strictly inside the balanced simplex and $`\rho`$ is fixed, real, symmetric and compactly supported in $`(0,1)`$. Angles are in base $`N`$. Let $`s`$ be a divisor-bounded Selberg root supported on squarefree unit divisors at most $`N^a`$, for fixed $`0<a<1/4`$. Use the roots for which $`s(m)`$ is uniformly bounded away from zero on the fixed boxes, as in the [inverse-weighted norm construction](balanced-triple-residue-variance-main-term.md#an-angle-floor-independent-numerical-norm-bound), and set $`c(m)=b(m)s(N-m)/s(m)`$ on their support and zero elsewhere. Assume $`\|c\|_2^2\asymp_A H`$ as given by that construction. The version without inverse weights follows by setting the inverse factor to one.

Let $`\mathcal L_\sigma`$ be the linear space of all $`r(m)=\rho(m/N)G(m)`$ with
$$
 G(m)=\sum_{q\le N^\sigma} g_q(m\bmod q),\qquad
 q\ {\rm squarefree},\quad P^+(q)\le N^{1/4},\qquad a+\sigma<1/2 .
$$
There is **no coefficient bound** on the periodic functions $`g_q`$. For the nonradial roots from the cited construction, uniformly over nonzero $`r\in\mathcal L_\sigma`$,
$$
 \frac{|\langle c,r\rangle|^2}{\|c\|_2^2\|r\|_2^2}
     \le .412+o(1). \tag{1}
$$
Thus the squared norm of the orthogonal projection of $`c`$ onto the entire space, divided by $`\|c\|^2`$, is at most $`.412+o(1)`$. This remains below the $`1/2`$ needed for a positive lower bound from the reflection-symmetric part of that space. It is not a claim about longer moduli or nonlocal tests.

## A local density bounded below one half

Take independent uniform residue coordinates at every prime $`p\le T=N^{1/4}`$ (a finite CRT product probability space), and set $`V_T=\prod_{p\le T}(1-1/p)`$ and $`I=\int\rho^2`$. A number on the boxes has **at most one** prime divisor $`p\le T`$, since the largest angle is bounded strictly below $`1/2`$. Let $`M_0`$ and $`M_p`$ denote the *actual* sums of $`\rho(m/N)^2 1_A(m)1_{(m,N)=1}`$ in the no-small-prime and unique-small-prime-$`p`$ cases. Define a nonnegative density $`\mathcal D`$ on the CRT product by
$$
 \mathcal D=\frac{M_0}{NI V_T}\quad\text{if no coordinate is zero},\qquad
 \mathcal D=\frac{(p-1)M_p}{NI V_T}
    \quad\text{if only the coordinate at }p\text{ is zero},
$$
and zero on all other patterns. This definition uses actual single-prime masses; no pointwise relative approximations for them will be summed in the progression comparison. By the compact prime-product PNT and the single marked-prime PNT for the two other slots,
$$
 M_0\le (NI/L)(d+o(1)),\qquad
 M_p\le \frac{NI}{pL}\left(h(\log_N p)+o(1)\right),\qquad
 h(x)=\frac{-\log(1-2x)}{1-x}.
$$
The error is uniform for fixed boxes with angle margins, and $`M_p=0`$ if $`p\mid N`$. The function $`h`$ increases on $`(0,1/4]`$, with $`h(1/4)=4\log 2/3`$. We have $`d\le\pi^2/12`$ and Mertens gives $`V_T\sim4e^{-\gamma}/L`$. Thus
$$
        \mathcal D\le \frac{e^\gamma}{4}
                 \max\{\pi^2/12,\,4\log2/3\}+o(1)<.412 .
 \tag{D}
$

On these patterns we need a fixed smooth or piecewise bounded-variation inverse factor. For the nonradial root take $`\widetilde\alpha=1`$ if there is no prime at most $`N^a`$, and otherwise use $`1/U_w(\log_N p/a)`$ with the response of the [short-square construction](nonradial-short-selberg-square.md#uniform-asymptotics-of-the-coefficients). This is bounded on the fixed angular boxes, and is a piecewise bounded-variation function of the smallest prime angle. The actual factor $`1/s(m)`$ differs uniformly by $`o(1)`$ there. With $`S=s(N-m)`$ and $`\widetilde c=b\widetilde\alpha S`$, one has $`\|c-\widetilde c\|_2=o(\sqrt H)`$ by the compact-source bound $`\sum b^2 S^2=O(H)`$. Thus it is enough to prove (1) for $`\widetilde c`$.

## Uniform transfer on the full linear space

For a squarefree $`l`$ supported on primes up to $`T`$, and a residue $`v\bmod l`$, the main term $`NI\,\mathbb E[\mathcal D\widetilde\alpha^j1_{m\equiv v(l)}]`$ for $`j=1,2`$ is exactly the actual weighted **total** in the matching common-divisor stratum, divided uniformly over its classes. More explicitly, write $`W_0=M_0\widetilde\alpha_0^j,\ W_p=M_p\widetilde\alpha_p^j`$. Then the main mass is
$$
 \begin{cases}
 (W_0+\sum_{p\le T,\ p\nmid l}W_p)/\varphi(l),&(v,l)=1,\\
 W_p/\varphi(l/p),&(v,l)=p\text{ prime},\\
 0,&(v,l)\text{ has two or more primes}.
 \end{cases} \tag{3}
$$
In particular none of the $`p\not\mid l`$ masses have been replaced by separate approximations.

Let $`\Delta_l^{(j)}(v)`$ be the error in (3). For the present fixed box weights and all relevant moduli one has
$$
          \sum_{v\bmod l}|\Delta_l^{(j)}(v)|^2
                      \ll_A N(\log N)^{C_1}. \tag{4}
$$
In unit classes, use multiplicative Parseval after subtracting the principal character. The twist is over the product of three separated primes and each nonprincipal character contributes at most $`\sqrt N L^{O(1)}`$ under Dirichlet GRH. Indeed the inverse factor is a fixed piecewise bounded-variation function on the smallest prime slot, so partial summation and Mellin separation of $`\rho^2`$ give this bound by taking a square root on each prime slot. Removing primes dividing $`N`$ or the modulus affects at most logarithmically many primes. In the stratum $`(v,l)=p`$, the marked prime is fixed and the analogous sum over the remaining two separated slots costs at most $`\sqrt{N/p}L^{O(1)}`$. The contribution of this stratum to (4) is at most $`N L^{O(1)}/p`$, and their sum obeys (4). The remaining strata are identically absent. The same argument bounds each individual error by $`\sqrt N L^{O(1)}`$. These bounds include moduli occurring after adding the root's divisor conditions.

For the norm of $`\widetilde c`$, expand $`S^2`$. Its tests have moduli at most $`N^{2a}`$; using the individual error estimate and the divisor bound on the root coefficients gives total error $`O(N^{1/2+2a}L^{O(1)})=o(H)`$. Thus
$$
        \|\widetilde c\|^2=NI\mathbb E[\mathcal D\widetilde\alpha^2 S^2]+o(H).
 \tag{5}
$$

For the mixed term, expand $`G`$ in distinct reduced additive frequencies of denominators at most $`Q=N^\sigma`$; write their coefficients as $`\widehat G(\nu)`$. They are orthogonal on the CRT product, so $`\sum_\nu|\widehat G(\nu)|^2=\mathbb E|G|^2`$. They are also separated by at least $`Q^{-2}`$ on the circle. Poisson summation and rapid Fourier decay of the fixed $`\rho^2`$ bound the operator norm of the off-diagonal entries of the integer Gram matrix by $`o(N)`$ (sum the decreasing separation bound on each row). Hence uniformly in the coefficients
$$
                 \|\rho G\|^2=(NI+o(N))\mathbb E|G|^2 . \tag{6}
$$
For a fixed divisor $`k\le N^a`$ in $`S`$, at frequency denominator $`q`$ use $`l=[k,q]`$ in (4), with the restriction $`m\equiv N\pmod k`$. Each class modulo $`q`$ has at most one compatible class modulo $`l`$. Additive Parseval over the numerator gives squared frequency error at this $`k,q`$ at most $`q N L^{C_1}`$. Summing over $`q\le Q`$ and taking the square root gives $`O(\sqrt N Q L^{O(1)})`$; restriction to reduced numerators only decreases it. Sum over $`k`$ with the root's divisor-bounded coefficients. The resulting error vector has # A short-modulus projection barrier for the weighted balanced-triple test

This extends the [single-vector obstruction](balanced-triple-single-selberg-projection-obstruction.md) to an entire short-modulus linear space, including tests for the inverse-sieve weighting. It uses the same **Dirichlet GRH prime input** as the [pointwise dispersion notes](balanced-triple-pointwise-character-dispersion.md) for the two-prime twisted sums. The conclusion is about a projection method, **not** an upper bound for true balanced triple pairs or for prime pairs.

Let $`b(m)=\rho(m/N)1_A(m)1_{(m,N)=1}`$, where $`A`$ is a finite union of separated prime-angle boxes strictly inside the balanced simplex and $`\rho`$ is fixed, real, symmetric and compactly supported in $`(0,1)`$. Angles are in base $`N`$. Let $`s`$ be a divisor-bounded Selberg root supported on squarefree unit divisors at most $`N^a`$, for fixed $`0<a<1/4`$. Use the roots for which $`s(m)`$ is uniformly bounded away from zero on the fixed boxes, as in the [inverse-weighted norm construction](balanced-triple-residue-variance-main-term.md#an-angle-floor-independent-numerical-norm-bound), and set $`c(m)=b(m)s(N-m)/s(m)`$ on their support and zero elsewhere. Assume $`\|c\|_2^2\asymp_A H`$ as given by that construction. The version without inverse weights follows by setting the inverse factor to one.

Let $`\mathcal L_\sigma`$ be the linear space of all $`r(m)=\rho(m/N)G(m)`$ with
$$
 G(m)=\sum_{q\le N^\sigma} g_q(m\bmod q),\qquad
 q\ {\rm squarefree},\quad P^+(q)\le N^{1/4},\qquad a+\sigma<1/2 .
$$
There is **no coefficient bound** on the periodic functions $`g_q`$. For the nonradial roots from the cited construction, uniformly over nonzero $`r\in\mathcal L_\sigma`$,
$$
 \frac{|\langle c,r\rangle|^2}{\|c\|_2^2\|r\|_2^2}
     \le .412+o(1). \tag{1}
$$
Thus the squared norm of the orthogonal projection of $`c`$ onto the entire space, divided by $`\|c\|^2`$, is at most $`.412+o(1)`$. This remains below the $`1/2`$ needed for a positive lower bound from the reflection-symmetric part of that space. It is not a claim about longer moduli or nonlocal tests.

## A local density bounded below one half

Take independent uniform residue coordinates at every prime $`p\le T=N^{1/4}`$ (a finite CRT product probability space), and set $`V_T=\prod_{p\le T}(1-1/p)`$ and $`I=\int\rho^2`$. A number on the boxes has **at most one** prime divisor $`p\le T`$, since the largest angle is bounded strictly below $`1/2`$. Let $`M_0`$ and $`M_p`$ denote the *actual* sums of $`\rho(m/N)^2 1_A(m)1_{(m,N)=1}`$ in the no-small-prime and unique-small-prime-$`p`$ cases. Define a nonnegative density $`\mathcal D`$ on the CRT product by
$$
 \mathcal D=\frac{M_0}{NI V_T}\quad\text{if no coordinate is zero},\qquad
 \mathcal D=\frac{(p-1)M_p}{NI V_T}
    \quad\text{if only the coordinate at }p\text{ is zero},
$$
and zero on all other patterns. This definition uses actual single-prime masses; no pointwise relative approximations for them will be summed in the progression comparison. By the compact prime-product PNT and the single marked-prime PNT for the two other slots,
$$
 M_0\le (NI/L)(d+o(1)),\qquad
 M_p\le \frac{NI}{pL}\left(h(\log_N p)+o(1)\right),\qquad
 h(x)=\frac{-\log(1-2x)}{1-x}.
$$
The error is uniform for fixed boxes with angle margins, and $`M_p=0`$ if $`p\mid N`$. The function $`h`$ increases on $`(0,1/4]`$, with $`h(1/4)=4\log 2/3`$. We have $`d\le\pi^2/12`$ and Mertens gives $`V_T\sim4e^{-\gamma}/L`$. Thus
$$
        \mathcal D\le \frac{e^\gamma}{4}
                 \max\{\pi^2/12,\,4\log2/3\}+o(1)<.412 .
 \tag{D}
$

On these patterns we need a fixed smooth or piecewise bounded-variation inverse factor. For the nonradial root take $`\widetilde\alpha=1`$ if there is no prime at most $`N^a`$, and otherwise use $`1/U_w(\log_N p/a)`$ with the response of the [short-square construction](nonradial-short-selberg-square.md#uniform-asymptotics-of-the-coefficients). This is bounded on the fixed angular boxes, and is a piecewise bounded-variation function of the smallest prime angle. The actual factor $`1/s(m)`$ differs uniformly by $`o(1)`$ there. With $`S=s(N-m)`$ and $`\widetilde c=b\widetilde\alpha S`$, one has $`\|c-\widetilde c\|_2=o(\sqrt H)`$ by the compact-source bound $`\sum b^2 S^2=O(H)`$. Thus it is enough to prove (1) for $`\widetilde c`$.

## Uniform transfer on the full linear space

For a squarefree $`l`$ supported on primes up to $`T`$, and a residue $`v\bmod l`$, the main term $`NI\,\mathbb E[\mathcal D\widetilde\alpha^j1_{m\equiv v(l)}]`$ for $`j=1,2`$ is exactly the actual weighted **total** in the matching common-divisor stratum, divided uniformly over its classes. More explicitly, write $`W_0=M_0\widetilde\alpha_0^j,\ W_p=M_p\widetilde\alpha_p^j`$. Then the main mass is
$$
 \begin{cases}
 (W_0+\sum_{p\le T,\ p\nmid l}W_p)/\varphi(l),&(v,l)=1,\\
 W_p/\varphi(l/p),&(v,l)=p\text{ prime},\\
 0,&(v,l)\text{ has two or more primes}.
 \end{cases} \tag{3}
$$
In particular none of the $`p\not\mid l`$ masses have been replaced by separate approximations.

Let $`\Delta_l^{(j)}(v)`$ be the error in (3). For the present fixed box weights and all relevant moduli one has
$$
          \sum_{v\bmod l}|\Delta_l^{(j)}(v)|^2
                      \ll_A N(\log N)^{C_1}. \tag{4}
$$
In unit classes, use multiplicative Parseval after subtracting the principal character. The twist is over the product of three separated primes and each nonprincipal character contributes at most $`\sqrt N L^{O(1)}`$ under Dirichlet GRH. Indeed the inverse factor is a fixed piecewise bounded-variation function on the smallest prime slot, so partial summation and Mellin separation of $`\rho^2`$ give this bound by taking a square root on each prime slot. Removing primes dividing $`N`$ or the modulus affects at most logarithmically many primes. In the stratum $`(v,l)=p`$, the marked prime is fixed and the analogous sum over the remaining two separated slots costs at most $`\sqrt{N/p}L^{O(1)}`$. The contribution of this stratum to (4) is at most $`N L^{O(1)}/p`$, and their sum obeys (4). The remaining strata are identically absent. The same argument bounds each individual error by $`\sqrt N L^{O(1)}`$. These bounds include moduli occurring after adding the root's divisor conditions.

For the norm of $`\widetilde c`$, expand $`S^2`$. Its tests have moduli at most $`N^{2a}`$; using the individual error estimate and the divisor bound on the root coefficients gives total error $`O(N^{1/2+2a}L^{O(1)})=o(H)`$. Thus
$$
        \|\widetilde c\|^2=NI\mathbb E[\mathcal D\widetilde\alpha^2 S^2]+o(H).
 \tag{5}
$$

For the mixed term, expand $`G`$ in distinct reduced additive frequencies of denominators at most $`Q=N^\sigma`$; write their coefficients as $`\widehat G(\nu)`$. They are orthogonal on the CRT product, so $`\sum_\nu|\widehat G(\nu)|^2=\mathbb E|G|^2`$. They are also separated by at least $`Q^{-2}`$ on the circle. Poisson summation and rapid Fourier decay of the fixed $`\rho^2`$ bound the operator norm of the off-diagonal entries of the integer Gram matrix by $`o(N)`$ (sum the decreasing separation bound on each row). Hence uniformly in the coefficients
$$
                 \|\rho G\|^2=(NI+o(N))\mathbb E|G|^2 . \tag{6}
$$
For a fixed divisor $`k\le N^a`$ in $`S`$, at frequency denominator $`q`$ use $`l=[k,q]`$ in (4), with the restriction $`m\equiv N\pmod k`$. Each class modulo $`q`$ has at most one compatible class modulo $`l`$. Additive Parseval over the numerator gives squared frequency error at this $`k,q`$ at most $`q N L^{C_1}`$. Summing over $`q\le Q`$ and taking the square root gives $`O(\sqrt N Q L^{O(1)})`$; restriction to reduced numerators only decreases it. Sum over $`k`$ with the root's divisor-bounded coefficients. The resulting $`\ell^2`$ norm
$$
 O(N^{1/2+a+\sigma}L^{O(1)})=o(N/L).
$$
Taking the inner product with the additive coefficients of $`G`$ and using (6) proves
$$
 \langle\widetilde c,\rho G\rangle
     =NI\mathbb E[\mathcal D\widetilde\alpha S G]
                    +o\big(\sqrt H\,\|\rho G\|\big),
 \tag{7}
$$
without restrictions on individual coefficients or the norm of $`\rho G`$. Finally Cauchy with density $`\mathcal D`$ and the bound on the density itself above bounds the squared main term in (7) by $`.412`$ times the two main norms (5) and (6). Since $`\|\widetilde c\|^2\asymp H`$, this proves (1).

There is a corresponding limitation in the local comparison: the density values at a residue pattern and its reflection have sum at most $`.824<1`$. In the CRT probability space one can give two indicator variables these respective conditional marginals and make their joint-hit probability zero, by assigning the leftover probability to neither event. That construction concerns a model, not actual equal-weight integer rows. The arithmetic statement above is only the uniform projection bound. It indicates why new information across longer moduli or beyond single-arm local tests is required.
