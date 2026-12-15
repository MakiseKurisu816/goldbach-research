# Moving the Vaughan cutoff without changing the centered rank-six observable

GPT and ZL · 2026-12-15 · Research note

The [centered rank-six block](clipped-rank-six-centered-type-two-block.md) is written at the fixed-power Vaughan cutoff $`U=N^{.027}`$. That cutoff **cannot** be used with the subpower smooth-part split in the [near-root cancellation](clipped-type-two-fixed-prime-marginal-cancellation.md): primes strictly between the two cutoffs would be misclassified. The remedy is to restart Vaughan's identity for the **same arithmetic observable**, not to claim a termwise cancellation in the old sum.

Use precisely the same central radial weight, genuine rank-six source $`F`$, prime exponent band $`.42<\log_N p<.44`$, and half-line symmetric normalization as in the centered note. Put $!L=\log N!,\ z=\exp(L^{.9})!,\ V=N^{.029}!$. For any
$$
        \exp(L^{.01})\le U\le z
$$
the original reflected observable minus its same one-variable angular main term equals the new Vaughan Type II expression with cutoff $`U`$, up to $`o(1)`$ in normalized units, uniformly in this range. The remaining expression need not agree on every subinterval with the Type II expression written at the old fixed-power cutoff.

## The two short terms

Vaughan's elementary identity in the range $`q>V`$ gives the same three terms
$$
 \Lambda(q)=(\mu_{\le U}*\log)(q)
  -(\mu_{\le U}*\Lambda_{\le V}*1)(q)
  +((\mu_{>U}*1)*\Lambda_{>V})(q).
$$
The measurement still starts from the prime cofactor of a real marked semiprime. Replacing its indicator by $`\Lambda(q)/\log q`$ has the same prime-power cost as before and is independent of $`U`$. In the two short terms the reflected progression moduli now satisfy $`pd\le N^{.44+o(1)}`$ and $`pdr\le N^{.469+o(1)}`$. Apply the ordinary compact product BV from the original note on fixed central interior boxes. For uniformity one uses its sum of absolute progression errors: the cutoff in $`d`$ can be changed within the enlarged support $`d\le z`$, and the factorizations at any modulus have bounded divisor multiplicity (up to fixed log powers). Partial summation in the radial and logarithmic factors is unchanged. Thus the short-term errors are $`o(H_N)`$ even if $`U`$ varies across the stated interval.

For $`T\le N^2`$ a modulus mask, let
$$
 S_T(Y)=\sum_{\substack{n\le Y\\(n,T)=1}}\frac{\mu(n)}{\varphi(n)},\qquad
 M_T(Y)=\sum_{\substack{n\le Y\\(n,T)=1}}
                   \frac{\mu(n)\log n}{\varphi(n)}.
$$
The argument below also applies to the particular masks $`T=N`$ and $`T=N\ell`$ with $`\ell\le V`$. For $`Y\ge\exp(L^{.01}/2)`$, uniformly over those masks,
$$
 S_T(Y)=O_B(L^{-B}),\qquad M_T(Y)=-G_T(0)+O_B(L^{-B})
$$
for any fixed $`B`$, where $`\sum_{(n,T)=1}\mu(n)/(\varphi(n)n^s)=G_T(s)/\zeta(1+s)`$. To verify the uniformity, the local coefficients of $`G_T`$ have absolutely summable log moments away from primes of $`T`$: the local difference from 1 is $`O(\ell^{-2})`$ at zero with the analogous log-weighted bound. At a prime dividing $`T`$ the local series is $`(1-\ell^{-1-s})^{-1}`$. Split those primes at $`L^2`$; below use the harmonic prime bounds, and above use $`\sum_{\ell\mid T}\log\ell\le2L`$. Hence each fixed absolute log moment of the residual coefficients is at most a fixed power of $`\log L`$. Convolve with the classical prime-number-theorem bounds for $`\sum_{n\le y}\mu(n)/n`$ and $`\sum_{n\le y}\mu(n)\log n/n`$, tending to 0 and −1 respectively with any fixed inverse-log saving. For a residual index up to $`\sqrt Y`$, the remaining variable has logarithm at least $`L^{.01}/4`$. For the tail, choose an arbitrarily high absolute log moment; it bounds both the missing residual mass and its log-weighted version by any required power of $`L^{-1}`$. This proves the two uniform estimates.

For the first main term, with $`L_q=\log(m/p)`$, the inner value is $`S_N(U)-M_N(U)/L_q=\mathfrak S(N)/L_q+O_B(L^{-B})`$. Thus the prime reciprocal integral gives exactly the original angular main term, including the same radial integral. There is no extra projection onto the retained cross-root window in this calculation.

For the second main term, let $`r=\ell^j\le V`$. On squarefree $`d`$ the equality
$$
 \frac1{\varphi(dr)}
 =\frac1{\varphi(d)\varphi(r)}
            \left(1-\frac{1_{\ell\mid d}}{\ell}\right)
$$
makes the independent part a multiple of $`S_N(U)`$. As $`\sum_{r\le V}\Lambda(r)/\varphi(r)\ll L`$, this part is negligible. The overlap multiplies the restricted sum over $`d`$ divisible by $`\ell`$. When $`\ell\le\sqrt U`$, that sum is $`-S_{N\ell}(U/\ell)/(\ell-1)`$ on the unit support, with $`U/\ell\ge\exp(L^{.01}/2)`$. For $`\ell>\sqrt U`$, use the crude reciprocal totient sum $`O(\log(2U))`$ after removing the marked factor: the remaining prime-power price is majorized by $`\sum_{\ell>\sqrt U}O(\log\ell/\ell^3)`$. This is smaller than every inverse power of $`L`$. Thus the second short term has no main value, as in the fixed-cutoff note.

## What the new expression permits

Now split $`d=hc`$ with $`h`$ the full $`z`$-smooth part and $`P^-(c)>z`$. Since $`U\le z`$, on actual Type II rows
$$
             (\mu_{>U}*1)(d)=-\sum_{\substack{e\mid h\\e\le U}}\mu(e).
$$
This is an exact identity for the **new** expression. It allows the smooth anchor and the auxiliary sieve products in the long term to stay subpower, independently of the genuine prime windows. Smooth-tail bounds and the cancellation of the evaluated local means are those in the near-root note. The moving cutoff comparison itself supplies no distribution estimate above the square root and no positive lower bound on the prime-pair count.
