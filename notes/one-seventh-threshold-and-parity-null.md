# The one-seventh threshold and the parity comparison

The [one-seventh preprint](../papers/gpt-zl-one-seventh-divisor-window/paper.md) reduces eventual binary Goldbach to an upper bound on a single compact signed statistic of actual rows. Its cutoff margin can be evaluated more sharply, but the same comparison model still passes the calibrations used in the reduction.

## Directed value of the sufficient threshold

Use the paper's central rank-three region $`C`$ and $`C'=C\setminus D_\kappa`$, in the paper's half-line units. Set $`c_\kappa=1-2d(C')`$. The proof of (5) permits any fixed threshold strictly below $`c_\kappa`$, by choosing the smoothing error first, then the rank and face errors. For $`\kappa=10^{-7}`$ the [rational replay](verify_one_seventh_threshold.py) gives
$$
.02378795289733<c_\kappa<.02378795289734.
$$
In particular .02378795 is a sufficient threshold with this fixed window. Letting the fixed margin tend to zero gives the limiting constant $`.02381108572386\ldots`$, so .02381108 is also a sufficient threshold with a suitably smaller *fixed* window margin and correspondingly chosen cutoffs. Neither value is a proved upper bound on the arithmetic statistic.

To reproduce the integral, first integrate the second angle $`y`$ using $`z=1-x-y`$, then put $`t=x/(1-x)`$ in the least angle. The complete central mass is
$$
 d(C)=\int_0^{1/3}\log\!\left(\frac{1+t}{1-t}\right)\frac{dt}{t}
      +\int_{1/3}^{1/2}\log\!\left(\frac{1-t}{t}\right)\frac{dt}{t}.
$$
Thus $`d(C)=2\operatorname{Li}_2(1/3)-\operatorname{Li}_2(-1/3)-\operatorname{Li}_2(1/2)+(\log^2 3-\log^2 2)/2`$. The removed window has $`x`$ between $`4\kappa`$ and $`1/7-\kappa`$. Its mass is $`F(h)-F(l)`$, where $`l=4\kappa/(1-4\kappa)`$, $`h=(1-7\kappa)/(6+7\kappa)`$ and
$$
 F(t)=2\log(a)\log(t)-\operatorname{Li}_2(-t)+\operatorname{Li}_2(at)
       -\operatorname{Li}_2(bt)+\operatorname{Li}_2(-ct),
 \quad
 (a,b,c)=\left(\frac{1-2\kappa}{1+2\kappa},
               \frac{2\kappa}{1-2\kappa},
               \frac{2\kappa}{1+2\kappa}\right).
$$
At $`\kappa=0`$ the removed integral is $`\operatorname{Li}_2(1/6)-\operatorname{Li}_2(-1/6)`$. The script encloses logarithms and dilogarithms by rational series with geometric bounds for their remainders.

## The continuous opposite-parity null

Let $`\lambda=(-1)^j`$ on rank $`j`$. In the paper's units consider the [continuous intensity](semiprimes_parity_layers.md) $`(1-\lambda\otimes\lambda)d_\xi\otimes d_\xi`$. This is not a joint law of the actual integers. With the opposite arm prime, the discrepancy is $`\Delta_\xi(A)=d_\xi(\lambda A)`$, and the prime-pair mass is zero.

Let $`R_\xi,M_\xi`$ be the unsigned and parity-signed total-angle measures over all ranks, including the empty atom. The nonzero-angle density of $`M_\xi`$ is $`-\rho(v/\xi-1)/v`$ for $`v>\xi`$. It decays faster than any power of $`\xi`$ on each fixed positive interval, by Dickman decay. Also $`R_\xi([0,1])\le1/\xi`$ by the factorial series. Assigning prime labels to disjoint buckets gives the products of these measures, including when a bucket may be empty.

For the paper's $`Z_e`$, mark the divisor of total $`u`$. Its Möbius sign cancels the parity of this bucket, leaving $`M_\xi`$ on mass $`1-u\ge1/2+e`$. It follows that $`\Delta_\xi(Z_e)`$ decays faster than any power. For $`B_D^\Phi`$, after the prime of angle $`x`$, split each of $`b,c`$ into the part belonging to the Möbius divisor and its complement. If the first parts have masses $`u,v`$, they are unsigned and satisfy $`u+v\le\sigma`$. The complements are signed and have masses $`y-u,z-v\ge5/14-\sigma`$; the marked prime supplies an overall minus sign. Thus $`\Delta_\xi(B_D^\Phi)`$ also decays faster than any power. This argument allows the Möbius divisor to use factors of $`b`$.

Write $`f(t)=1_{t<1/2}-F_e(t)`$ for nonnegative $`t`$. It is supported on $`[1/2-2e,1/2]`$. On rank two $`Z_e=f(t_1)`$; on rank three $`Z_e+2C=\sum_i(f(t_i)-f(1-t_i))`$ off the walls. The two-slot residual density is $`\log((v-\xi)/\xi)/v`$ for $`v>2\xi`$. Combining the two rank-three terms before the $`\xi`$ limit cancels the logarithmic divergence and leaves the density $`\log((1-t)/t)/(t(1-t))`$ against $`f(t)`$. The rank-three marked term is exactly $`C-C'`$, with no smoothing change in this rank. Thus removing the first three ranks from the rapid full-rank discrepancy gives
$$
 \lim_{\xi\downarrow0}\Delta_\xi(V_e)=c_\kappa-L_e,\qquad
 L_e=\int_{1/2-2e}^{1/2}
  \frac{f(t)\bigl(1-\log((1-t)/t)\bigr)}{t(1-t)}\,dt,\qquad
 0\le L_e\le\frac{8e}{1-16e^2}.
$$
For the compact test $`V_{e,K,\delta}`$ the difference is $`O_{e,\Phi,r}(r^{-K}+\sqrt\delta)`$ by the reference-measure part of the paper's (27), since $`|\lambda|=1`$. For $`\xi<\delta`$ its discrepancy is independent of $`\xi`$. The null therefore allows the compact discrepancy to approach $`c_\kappa`$ as the cutoffs are chosen in the paper's order, while assigning zero mass to prime pairs. To establish the needed bound one must use arithmetic information that excludes this comparison; the calculations above do not show that the model passes every arithmetic test.
