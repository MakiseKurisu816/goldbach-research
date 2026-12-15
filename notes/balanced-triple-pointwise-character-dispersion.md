# Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

There is a stronger deletion which avoids bounding the quadratic terms one by one. Put # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

Y_q(a,t)=\sum_\chi Z_\chi(t)\chi(a)`$ and let # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

l\mid q`$. The condition # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\operatorname{cond}(\chi\psi)\mid l`$ is exactly Fourier projection onto characters of the units modulo # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

l`$. By moving this projection onto the additive phase, the sum of those terms equals
$
 \sum_{a\bmod q}^{*}Y_q(a,t)^2
       \operatorname*{Avg}_{\substack{b\bmod q\ {\rm unit}\\ b\equiv a\bmod l}}
                                  e(-Nb/q).
$
The conditional average has absolute value at most
$
 \frac{\varphi(l)}{\varphi(q)}
      \sum_{\substack{d\mid q/l\\d\mid N}}d
 \ \ll\ L\frac lq\,\tau(q)(q,N).
$
Indeed expand the unit condition by Möbius inversion. A divisor # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

k`$ in that expansion must be coprime to # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

l`$; after writing # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

b=k u`$, the remaining geometric sum has length # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

q/(kl)`$ and vanishes unless that length divides # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

N`$. Now recover the projection onto exact conductor # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\ell`$ by Möbius inversion over # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

l\mid\ell`$. Summing it over # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\ell\le q/(L^{K''}(q,N))`$ loses at most # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\tau(q)^2`$, so the total multiplier is # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

O(L^{1-K''}\tau(q)^3)`$ times # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\sum_a^*|Y_q(a,t)|^2`$. From the weighted estimate following (4) that last sum costs # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

O_\delta(q(1+X/q)L^{C_3})`$ per # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

q`$ after integration and multiplication by # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

N^{-1}`$. The standard divisor moment # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\sum_{q\le2X}\tau(q)^3\ll XL^7`$ gives # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

o(H)`$ on choosing # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

K''`$ large enough.

Finally # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

G_q(\xi)=0`$ unless the conductor of # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

\xi`$ divides # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

Q'=q/(q,N)`$: the additive phase already factors modulo # Pointwise dispersion reduction for the balanced triple pair

Let $`B`$ be the [balanced rank-three indicator](xor-target-low-rank-null-and-balanced-triples.md), with the same fixed least-prime floor $`N^\delta`$, central range and unit condition. Use the **full ordered** bracket and write $`H=C_NN/(\log N)^2`$. This note removes the genuine character diagonal and the small-product-conductor part of the fixed-target error, **using Dirichlet GRH**. The analytic input is the nonvanishing statement for Dirichlet $`L`$-functions in $`\Re s>1/2`$ (see the [Sutherland verification record](https://math.mit.edu/~drew/grh/#what-was-verified)). The exact Fourier identity below needs no zero hypothesis.

Put $`X=\sqrt N,\ L=\log N`$, $`b(m)=B(m)1_{(m,N)=1,\ N/L^4<m<N-N/L^4}`$, and $`F(\alpha)=\sum_m b(m)e(\alpha m)`$ with $`e(u)=e^{2\pi iu}`$. One obtains
$$
 [B,B]=2d_\delta(B)^2+\frac{\mathcal R(N)}H+o_\delta(1).
$$
The remainder is explicitly described below. A sufficient missing inequality to pass the *balanced-triple model discriminator* is $`\liminf\mathcal R(N)/H>-.499998`$. The reduction does not establish this inequality and does not itself imply the strong Goldbach conjecture.

## An exact kernel with no Farey endpoints

Choose nonnegative $`\omega\in C^\infty_c(1,2)`$ of integral one, and even real $`w\in C^\infty_c(-2,2)`$ equal to one on $`[-1,1]`$. Put $`C=\sum_{j\ge1}\omega(j/X)`$. For every integer $`h`$,
$$
 1_{h=0}= C^{-1}\sum_{d\mid h,\ d\ge1}
           \{\omega(d/X)-\omega(|h|/(dX))\}.
$$
For $`h\ne0`$ the terms cancel by the map $`d\mapsto |h|/d`$; at zero every positive integer is a divisor and the second summand vanishes. Insert $`1_{d\mid h}=d^{-1}\sum_{q\mid d}c_q(h)`$, where $`c_q`$ is the Ramanujan sum, and use Fourier inversion after multiplying by $`w(h/N)`$. With $`s=X/q`$, let
$$
 K_q(v)=\frac{sX}{C}w(v)\sum_{j\ge1}
                 \frac{\omega(j/s)-\omega(|v|s/j)}j,\qquad
 W_q(t)=\int_{\mathbb R}K_q(v)e(-tv)\,dv .
$$
On the support of $`w`$, any contributing $`d`$ is at most $`2X`$. Taking $`h=m+n-N`$ gives the exact identity
$$
 H[B,B]=\frac1N\sum_{q\le2X}\int_{\mathbb R}W_q(t)e(-t)
             \sum_{a\bmod q}^{*}e(-Na/q) F(a/q+t/N)^2\,dt. \tag{1}
$$
Poisson summation gives $`C=X+O_A(X^{-A})`$ for every fixed $`A`$. For $`s\ge1/2`$ the kernels satisfy
$$
 |W_q(t)|\ll_J(1+|t|/s)^{-J},\qquad
 W_q(t)=1+O((1+|t|)/s+X^{-2})\quad(s\longrightarrow\infty). \tag{2}
$$
Here is one way to see the normalization. Set $`G(z)=\int\omega(u)\,du/u-\sum_{j\ge1}\omega(|z|/j)/j`$. This is smooth and rapidly decreasing with its derivatives by Poisson summation of the second grid (and is constant near zero). Its integral is one: the integral over $`[-Z,Z]`$ equals $`2\int\omega(u)\{Z/u\}\,du\to1`$, by changing variables to $`1/u`$ and averaging the bounded periodic fractional part. Meanwhile $`\sum_j\omega(j/s)/j-\int\omega(u)\,du/u`$ is $`O_A(s^{-A})`$. Thus $`K_q`$ consists of $`(X/C)s w(v)G(sv)`$ and a smooth negligible constant-grid error times $`w`$. Scaling and integrations by parts give (2).

## Character expansion and weighted deletions

Write $`\Pi_q(t)=\varphi(q)^{-1}\sum_m b(m)c_q(m)e(tm/N)`$. This includes the principal terms from all common-divisor strata. If $`h=(m,q)`$, put $`k=q/h`$ and $`A_{h,\chi}(t)=\sum_{h\mid m} b(m)\chi(m/h)e(tm/N)`$, where $`\chi`$ is modulo $`k`$ (so the character also imposes the required unit mask). Grouping by $`h`$ and Fourier-expanding on the units gives exactly
$$
 F(a/q+t/N)=\Pi_q(t)+
    \sum_{h\mid q}\frac1{\varphi(q/h)}
      \sum_{\chi\bmod q/h,\ \chi\ne1}\tau_{q/h}(\bar\chi)\chi(a)A_{h,\chi}(t). \tag{3}
$$
For nonprincipal characters, Dirichlet GRH and the explicit formula for a prime sum with a multiplicative twist give a bound $`\sqrt Y\,L^{O(1)}`$ on prime intervals at size $`Y`$, uniformly for moduli at most $`2X`$ and imaginary twists of polynomial size in $`N`$. The imprimitive-character difference removes only primes dividing the modulus. Apply this on the remaining at most three prime slots after fixing $`h`$. Dyadic decomposition and truncated Perron separate the product interval and the three inequalities $`p_i^2<m`$, at fixed logarithmic cost. The cutoffs can be moved by $`N^{-4}`$ in the product ratios before truncating at $`N^{30}`$: the arguments compare integers of polynomial size, so the moved gates agree on the required strict comparisons. Removing repeated slots by inclusion-exclusion does not spoil the square-root bound: a merged set of at least two slots at size $`Y`$ can be charged trivially by $`O(Y)`$. This proves
$$
 \sum_{h\mid m}b(m)\chi(m/h)(m/N)^{iu}\ll_\delta\sqrt{N/h}\,L^{C_1}\quad(|u|\le N^{10})
$$
for a fixed exponent $`C_1`$. It implies the additive bound
$$
 \int_{-T}^T|A_{h,\chi}(t)|^2\,dt
       \ll_\delta (N/h)(1+T)L^{C_2}. \tag{4}
$$
For $`1\le T\le N`$, test the additive sum against a unit $`L^2[-T,T]`$ function. Its inverse Fourier transform evaluated at $`e^y`$, multiplied by a smooth cutoff covering $`[-4\log L,0]`$, has $`L^2`$ norm $`O(L^2)`$ and derivative norm $`O(TL^2)`$ by Plancherel and change of variables. Its Fourier $`L^1`$ norm in $`y`$ is $`O(\sqrt T L^2)`$. The frequency tail above $`N^{10}`$ is negligible by the second derivative bound $`O(T^2L^2)`$. This proves (4) by duality; for larger $`T`$ use periodic orthogonality. Fixed exponents below may be increased to absorb all such log costs.

For an array $`U_{q,a}(t)`$ use the squared norm $`N^{-1}\sum_q\int|W_q|\sum_a^*|U_{q,a}|^2`$. Orthogonality in (3), $`\sum_\chi|\tau_k(\chi)|^2=\varphi(k)^2`$, and (2)–(4) give a contribution at $`q,h`$ bounded by $`O_\delta(\varphi(q)(1+X/q)L^{C_3}/h)`$. The number of possible $`h`$ with nonzero $`A`$ is bounded in terms of $`\delta`$, since $`q\le 2X`$ and any prime of $`h`$ exceeds $`N^\delta`$. Thus the whole nonprincipal norm squared is $`O_\delta(NL^{C_4})`$. The strata $`h>1`$ save $`N^{-\delta}`$. The portion $`q<X/L^{K}`$ saves $`L^{-K}`$, and can be dropped, together with its cross terms, on choosing $`K`$ large enough. The principal norm squared is $`O(NL^{C_4})`$ also: expand $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$ and use periodic orthogonality and $`s\le N/d`$ to bound the integrated square by $`O(N^2\tau(q)^2/\varphi(q)^2)`$ before summing over reduced numerators.

On the remaining range use (2) to restrict to $`|t|\le L^{K+2}`$. For the surviving $`h=1`$ terms, orthogonality, $`|\tau_q|^2\le q`$, and (4) show that all individual nonprincipal conductors $`\ell\le q/L^{K'}`$ have squared norm at most
$$
 O_\delta(L^{O_K(1)})\sum_{j\ge L^{K'}}\sum_{\ell\le2X/j}\ell
 \ll_\delta NL^{O_K(1)-K'}.
$$
Choose $`K'`$ after $`K`$. In (1), all the norm deletions cost $`o(H)`$ by Cauchy, including cross terms. For the window truncation the decay order in (2) can be taken after all fixed log exponents.

## Remove the genuine diagonal and its low-conductor neighbors

Set $`Z_\chi(t)=\tau_q(\bar\chi)A_{1,\chi}(t)/\varphi(q)`$ for the remaining characters and $`G_q(\xi)=\sum_a^*\xi(a)e(-Na/q)`$. When $`\xi`$ has conductor $`\ell`$ and $`q=\ell j`$, expand the unit restriction outside $`\ell`$ by Möbius inversion. The repeated complete character sum forces a divisor of $`j`$ to divide $`N`$; the primitive Gauss sum has size at most $`\sqrt\ell`$. Explicitly
$$
 |G_q(\xi)|\le\sqrt\ell\sum_{d\mid(j,N)}d .
$$
For each product character $`\xi`$ there are at most $`\varphi(q)`$ pairs $`(\chi,\psi)`$ with $`\chi\psi=\xi`$. On the retained logarithmic windows, partial summation of the multiplicative-twist estimate gives $`|A_{1,\chi}(t)|\ll_\delta\sqrt N\,L^{O_K(1)}`$. Counting primitive $`\xi`$ of conductor $`\ell`$ by $`\ell`$, it follows that the **total absolute signed-coefficient cost** of product conductors at most $`Y`$ in the quadratic terms is at most
$$
 L^{O_K(1)}\sum_{\ell\le Y}\ell^{3/2}
   \sum_{j\le2X/\ell}\sum_{d\mid(j,N)}d
 \ \ll\ X\tau(N)Y^{3/2}L^{O_K(1)}.
$$
For fixed $`0<\varepsilon<2/3`$, choosing $`Y=X^{2/3-\varepsilon}`$ gives $`o(H)`$, since $`\tau(N)=N^{o(1)}`$. This deletion includes **all** conjugate-character pairs, whose product conductor is one.

Q'`$, so its group Fourier transform has that support. Combining the two facts, the only surviving quadratic product conductors lie in
$
       L^{-K''}Q'<\operatorname{cond}(\chi\psi)\le Q',\qquad Q'=q/(q,N).
$
In particular the conjugate-character diagonal disappears even after retaining all the larger conductors individually.

## Principal term and remaining signed quantity

For $`q>N^{\delta/2}`$, the principal square in (1) costs
$$
 O\!\left(N\sum_{q>N^{\delta/2}}
              \frac{\tau(q)^2(q,N)}{\varphi(q)^2}\right)
       =O_\delta(N^{1-\delta/2+o(1)}),
$$
where the sum is over $`q\le2X`$ and one groups by divisors of $`N`$. For smaller $`q`$, all prime slots of $`b`$ are coprime to $`q`$, so $`\Pi_q(t)=\mu(q)F(t/N)/\varphi(q)`$.

For this principal calculation one can replace the three prime measures by $`du/\log u`$ in the scaled Fourier integral. To justify the replacement, discard repeated tuples and the excluded nonunit tuples using periodic orthogonality: they affect at most $`N^{1-\delta+o(1)}`$ integers of bounded multiplicity. Expand the prime measures as continuous measures plus discrepancy measures. A term with at least one continuous slot and one discrepancy slot has a continuous density $`O_\delta(N^{-\delta/2}L^{O(1)})`$: at fixed product $`x`$ and third slot, use the continuous slot to impose the product, then the remaining balanced-angle and floor constraints restrict the discrepancy slot to an interval; apply the RH prime error on dyads and partial summation with the reciprocal density. The third slot has at most logarithmic harmonic variation. The all-discrepancy term obeys the same Mellin and weighted additive estimates as (4) using the RH principal-character estimate after subtracting the pole term. Its weighted square integral is $`O(N^{3/2}L^{O(1)})`$, negligible versus $`N^2/L^2`$. The all-continuous density $`f_N(x)`$ satisfies $`f_N\ll_\delta L^{-1}`$ and $`Lf_N(Nv)\to d_\delta(B)`$ for fixed $`0<v<1`$, by the simplex change of variables; outside this interval it is zero. Thus its rescaled density converges in $`L^2`$. By Plancherel and (2), uniformly for $`q\le N^{\delta/2}`$,
$$
 \int W_q(t)e(-t)F(t/N)^2\,dt
       =(d_\delta(B)^2+o(1))N^2/L^2.
$$
Using the absolutely convergent Ramanujan series for the binary singular series, $`\sum_q\mu(q)^2c_q(N)/\varphi(q)^2=2C_N`$, proves the stated principal term. The absolute series is $`O(C_N)`$ by the Euler factors, and its tail at $`N^{\delta/2}`$ is negligible by the same divisor argument as above.

What remains in (1) after subtracting the principal term is
$$
 \mathcal R(N)=\frac1N\sum_{X/L^K\le q\le2X}
 \int_{|t|\le L^{K+2}} W_q(t)e(-t)\!
 \left(
 2\Pi_q(t)\sum_\chi Z_\chi(t)G_q(\chi)
 +\sum_{\substack{\chi,\psi\\
             L^{-K''}q/(q,N)<\operatorname{cond}(\chi\psi)\le q/(q,N)}}
       Z_\chi(t)Z_\psi(t)G_q(\chi\psi)
 \right)\,dt .
$$
Both sums use only nonprincipal characters of conductor exceeding $`q/L^{K'}`$. There is no separate diagonal term hidden here. The principal–high-conductor cross term and the high-product-conductor nonconjugate quadratic term remain. Controlling their **sum with its sign on the same even target** is the outstanding arithmetic step.
