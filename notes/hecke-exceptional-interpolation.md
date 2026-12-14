# Interpolating the exceptional spectrum at the short Fourier leg

This strengthens [H4](hecke-fourth-lift.md) in the ordinary unbalanced Type II range, allowing the whole interval up to its diagonal bound. It also records a split residual-factor variant. The extra input is [Lichtman, Theorem 9.5, (9.15)](https://arxiv.org/pdf/2309.08522#page=39) (L) on **unweighted intervals**, not a large sieve with the same exponent for arbitrary sequences.

## 1. Estimate

Start with H4 (2). First one can replace H4 (1) by

~~~math
 .22\le s\le .2505,\qquad u+s\ge .5+\kappa,\qquad
  2u+s\le1-\kappa,\qquad |\log_X(QS)-.5|\le\epsilon                 \tag{1}
~~~
with $`0<\kappa<10^{-4}`$, $`0<\epsilon<\kappa/10^4`$ fixed and all the same coefficient and residue assumptions. Thus $`u=.37,s=.25`$ is admissible, **not** $`u=.38,s=.25`$.

Here is the variant. Allow another modulus factor $`r\sim R`$, with one-bounded separated weight, all prime factors above $`X^{1/(\log\log X)^3}`$. In H4 (2) use $`qrt`$ in place of $`qt`$ and sum over r as well. Require the products $`rt`$ of nonzero weights to have unique representations and to lie in one dyad of length comparable with $`RS`$ (restrict the supports, not the sum by a further arbitrary mask). The same conclusion holds if

~~~math
 \begin{gathered}
  B_0=UR,\qquad v=\log_X B_0,\qquad
             |\log_X(QRS)-.5|\le\epsilon,\\
  .22\le s\le .2505,\qquad v+s\ge .5+\kappa,\qquad
                                  2v+s\le1-\kappa.                  \tag{2}
 \end{gathered}
~~~
For the unit factor use $`B_0=U`$, i.e. (1). As before $`UV\asymp X`$; $`B_0`$ is not the input short length.

We give the precise changes to H4, in particular how uniformity in its internal supremum over $`1\le A=|a|\le X^{1+\epsilon}`$ is retained.

## 2. The same square and its scales

Use [L, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) with main modulus q and residual factor $`rt`$ (entirely rough and with a one-bounded product coefficient by hypothesis), auxiliary factor 1. Now $`U/Q\gg X^{\kappa-\epsilon}`$ and $`QRS(\log X)^5/V<1`$ since $`u\le v+o(1)\le.39+o(1)`$. Take

~~~math
 F\asymp U/Q,\qquad H\asymp QR^2S^2(\log X)^5/V,\qquad
 F,H\ll X^{v+s-.5+2\epsilon},\quad FH/S\ll X^{-\kappa+4\epsilon},
~~~
with fixed large constants for the original ranges. In particular $`2F,2H<S`$ and $`FH\asymp B_0^2S^2(\log X)^5/X`$.

For clarity, in PC §2's second error denote the two residual factors by $`r_1p`$ and $`r_2t`$, with $`p,t`$ the prime slots of size S. After $`f=(i-j)/q`$ the new principal phase is
$`ahf\overline{j r_1p}/(i r_2t)`$; the slow phase is $`ah/(q r_1p r_2t i)`$, paid as in PC by two-variable summation by parts in $`p,h`$. The relation $`j\equiv i\bmod f`$ bounds the number of outer tuples $`f,i,j,r_1,r_2,t`$ by $`O(U^2R^2 S\log X)`$ before Cauchy. The only remaining conditions on p besides its own cut are $`(p,a i r_2t)=1`$; the residual weights are separated. The prefactor after Cauchy is therefore at most $`X^{2\epsilon+o(1)}U/(QR S^{3/2})`$. In the sum of nonnegative squares drop the f congruence, then merge $`j r_1`$ and $`i r_2t`$ into two variables of sizes $`B_0, C=B_0 S`$ respectively. They are relatively prime by the original unit conditions. The divisor multiplicities cost $`X^{o(1)}`$, and the prime slot p is unchanged. This is exactly the step at [L, (5.4)](https://arxiv.org/pdf/2309.08522#page=16).

Consequently H4 (3)–(6) apply with the outer scale U there replaced by $`B_0`$; the target for the square is $`B_0^2S^3`$. For example the n dyad $`D'\ll FHS`$ still satisfies $`D'\ll S^2 X^{-\kappa+4\epsilon}`$, while $`M\ll X^\epsilon S`$. Keep $`z=pp'\asymp S^2`$ for the level, $`\rho_D=D'/(FHS),\ \rho_M=M/S`$, and $`b_{n,z}`$ as in H4. The diagonal and zero-frequency relative exponents are now $`2v+s-1`$ and $`2(v+s)-1.5`$ up to $`O(\epsilon)+o(1)`$.

## 3. Common coefficients and the two squared estimates

Use the cusp pair and normalizations of H4 §§3–4. In its Fourier separation choose

~~~math
                  Z=\frac{CS}{4\pi\sqrt{A M D'}} .
~~~
If $`w=4\pi\sqrt{A mn}/(c\sqrt z)`$, then $`c/C=\sqrt{(m/M)(n/D')}\,(S/\sqrt z)/(wZ)`$. Thus the smooth test can also depend on $`z/S^2`$ in a compact range. Fourier inversion in $`\log(m/M),\log(n/D')`$ still has summable seminorms uniform in z. At a fixed pair of Fourier parameters $`\xi,\xi'`$ the m sequence is **the full common interval**

~~~math
              a_m=(m/M)^{i\xi}1_{m\text{ in the chosen interval}},
~~~
independent of z. The n sequence is the corresponding rotation of $`b_{n,z}`$. Do not impose $`(m,z)=1`$ in the common sequence. The z-dependence of each scalar Bessel transform is harmless after applying its uniform absolute bound. We have $`Z^2\ll X/(A\rho_M\rho_D)`$ and $`1/Z\ll X^{2\epsilon}`$.

Use the Hecke identity H4 (9) on the second leg. For each $`d\mid A`$ write $`a_0=A/d`$. At this step the n sequence is restricted to multiples of d and downsampled to length $`O(D'/d)`$, with no increase in norm. The multiplier $`\lambda_\pi(a_0)`$ is on the m leg in the following squared estimates. Define

~~~math
        l_\pi=\sum_m a_m c_{\pi,\infty}(m),\qquad
        \alpha=\min(1,\log_X A),\qquad
        E(s)=\max(.25-s,0),\qquad P=S^3 .
~~~
Only levels z actually used, all coprime to A, are in the sums unless a nonnegative majorant is extended. Use $`d\omega`$ of H4 for the full orthonormal Maass basis at each level.

First, for $`T\ge2`$, summing the per-level estimate H4 (8) gives

~~~math
 \sum_{z}\sum_{|t_\pi|\le T}|\lambda_\pi(a_0)l_\pi|^2\,d\omega_\pi
   \ll X^{\vartheta\alpha/2+E(s)+4\epsilon+o(1)}
                                              T^2 S^2 M .           \tag{3}
~~~
To apply (8) separate the terms with $`(m,z)>1`$ **only in proving (3)**. Those terms by the ordinary sieve and the pointwise Hecke bound cost at most $`X^{o(1)}T^2 A^\vartheta M/S`$ per level, admissible since $`s\ge.22>\vartheta`$. Restore the full m sum by the triangle inequality in the norm. Neither the translated n sequence nor a test on the exceptional spectrum is used in (3).

Second, for the exceptional spectrum write $`\tau_\pi=|\Im t_\pi|`$. We have

~~~math
 \sum_z\sum_{\rm exc} P^{2\tau_\pi}|\lambda_\pi(a_0)l_\pi|^2 d\omega_\pi
      \ll (1+|\xi|)^2 X^{\vartheta\alpha+3\epsilon+o(1)}
                                                 S^2 M.             \tag{4}
~~~
Indeed first bound the squared Hecke multiplier by $`X^{o(1)}A^\vartheta`$. The remaining expression is positive, with the full common m sequence, so **only now** enlarge z to all levels in the indicated dyads. In [L (9.15)](https://arxiv.org/pdf/2309.08522#page=39) take its Q of size $`S^2`$, its N of size M, and the square of its X equal to P. The factor $`MP/(S^2+M)^2\ll X^\epsilon`$ is sufficient. Partial summation on the interval adds at most $`(1+|\xi|)^2`$ to the squared norm. The index 1, if separate, is bounded before enlargement over odd z by the Hecke relation at 2 as in H4 §4, then by the same theorem on the fixed indices 2 and 4. This proves (4). No extension of (9.15) to arbitrary m weights is being used.

## 4. Splitting the Bessel growth

Set

~~~math
  \lambda=\min\{1,(1-\alpha)/(3s)\},\qquad
  Y_m=P^\lambda,\qquad Y_n=X^{1-\alpha}/Y_m\ge1 .
~~~
The exceptional transform at each z is
$`\ll X^{o(1)}(1+(\rho_M\rho_D)^{-\vartheta/2}) Y_m^{\tau_\pi}Y_n^{\tau_\pi}`$
by $`2\tau_\pi\le\vartheta`$ and the bound on Z. Apply Cauchy over levels and forms with these two weights. For the first squared sum use Hölder between (3) at $`T=2`$ and (4), with respective powers $`1-\lambda,\lambda`$. Its exponent apart from $`S^2 M`$, $`4\epsilon+o(1)`$ and the summable Fourier cost is at most

~~~math
             \vartheta\alpha(1+\lambda)/2+E(s).
~~~
For the second squared sum use $`Y_n^{2\tau_\pi}\le Y_n^\vartheta`$ and the ordinary large sieve at 0 level by level. Since $`D'\ll S^2`$, this gives $`\ll X^{o(1)} Y_n^\vartheta\sum_z\|b_{\cdot,z}\|_2^2`$. The sum over d costs $`X^{o(1)}`$.

If $`\lambda=1`$, the combined exponent in these **squared** estimates is at most $`\vartheta(1-3s)+E(s)`$. Otherwise $`Y_n=1`$ and it is at most

~~~math
    \frac{\vartheta}2\max_{0\le\alpha\le1}
         \alpha\left(1+\frac{1-\alpha}{3s}\right)+E(s)
       =\frac{\vartheta}2\frac{(1+3s)^2}{12s}+E(s)
       < .115+E(s)=:\beta_1(s) .                                   \tag{5}
~~~
The last inequality holds on $`[.22,.2505]`$, with the rational expression largest at $`.22`$. The ordinary Maass transforms use (3) without interpolation, with exponent at most $`\vartheta/2+E(s)`$. The holomorphic and continuous cases and the summation over ordinary heights are unchanged from H4 §4.

Combining with H4 (6) and restoring $`C\sqrt z/S\asymp B_0 S`$, we get exactly the bound of H4 (11) with $`B_0,\beta_1`$ in place of $`U,\beta_*`$. Explicitly the off-diagonal away from frequency zero is

~~~math
    \ll X^{\beta_1(s)/2+16\epsilon+o(1)}
                         B_0 S^{7/2} H\sqrt F .
~~~
Here $`\sqrt{\rho_M\rho_D}(1+(\rho_M\rho_D)^{-\vartheta/2})\ll X^\epsilon`$ was absorbed as in H4. Its relative exponent is at most
$`(v+4s+\beta_1(s)-1.5)/2+20\epsilon+o(1)`$. Since $`v\le .5-s/2`$, the numerator before division by 2 is at most $`-.00825`$ on (2). The diagonal and zero frequencies from §2 have the stated power margin, which more than covers the original summation by parts. This proves (2) and in particular (1).

