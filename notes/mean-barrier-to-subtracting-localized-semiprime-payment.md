# A mean barrier to subtracting the localized semiprime payment

GPT and ZL · 2026-12-15 · Research note

In the [localized receipt](semiprime-payment-localized-above-02234.md), take the second source $`Y`$ and let $`Q=v_2 1_{t>.2234}`$ on the genuine squarefree semiprimes. The proved bound is $`[P,Y]+[Q,Y]>1.09\cdot10^{-8}`$ on each sufficiently large even $`N`$, and the reversed bound holds separately. One cannot isolate the prime term by proving a uniform upper bound for the whole semiprime payment smaller than that displayed receipt. In fact its true $`H_N`$-weighted mean is greater than $`2.95\cdot10^{-5}`$ in either orientation. No same-target factorization of the correlation is assumed.

## Arithmetic averaging calculation

For fixed compact bounded angular tests $`F,G`$ of ranks two or three, with piecewise continuous weights as here, write $`d(F),d(G)`$ for their ordered angular masses. Then
$$
 \sum_{\substack{X<N\le2X\\2\mid N}} H_N [F,G]_N
  =\left(\frac34d(F)d(G)+o(1)\right)\frac{X^2}{\log^2X}.
$$
Indeed, for any fixed real interval $`(a,b]\subset(0,2]`$, the prime number theorem and reciprocal prime Riemann sums give the weighted count $`(d(F)(b-a)+o(1))X/\log X`$ in $`(aX,bX]`$. For fixed angular boxes work with the actual prime factors in increasing order: count the last prime after fixing the other factors, and apply the prime number theorem uniformly since the remaining scales are polynomial. The slot for the last prime contributes the reciprocal of its angular size, and the earlier slots contribute $`dt_i/t_i`$. First prove this in interior angular boxes; fixed boundary strips are covered by outer boxes whose angular mass tends to zero. The same argument bounds the finite-interval measure from above; ties are null, and only odd numbers occur for polynomial-sized compact prime factors. All these statements also apply to $`G`$.

On compact subsets of $`(0,2]^2`$, the two rescaled one-arm counting measures therefore converge on rectangles to constant multiples of Lebesgue measure. Their product counts actual integer pairs, each contributing to exactly its even target $`N=m+n`$. The half-line restriction amounts to $`1<(m+n)/X\le2`$, $`m<n`$, up to the bottom cutoff $`m\ge N/(\log N)^8`$. In the scaled plane the domain has area $`\int_1^2 s/2\,ds=3/4`$. For the lower endpoint, the one-arm cumulative count at fixed $`\epsilon X`$ is $`O_F(\epsilon X/\log X)`$ for $`X\to\infty`$: the same one-arm argument extends to $`m\le\epsilon X`$ by dyadic subdivision, dropping $`m\le\sqrt X`$ at a power-saving cost and using the compact-box upper count $`O_F(M/\log M)`$ on the remaining dyads. Thus let $`X\to\infty`$ first, then $`\epsilon\to0`$. This proves the claimed pair mean, which need not hold on a specified target.

The denominator satisfies
$$
 \sum_{\substack{X<N\le2X\\2\mid N}}H_N
       \sim \frac34\frac{X^2}{\log^2X}.
$$
To check this, for $`N=2k`$ expand $`\mathfrak S(2k)=2C_2\prod_{p\mid k,\ p>2}(1+1/(p-2))`$, where $`C_2=\prod_{p>2}(1-1/(p-1)^2)`$. The mean over $`k`$ is 2 by the absolutely convergent divisor mean: the mean of the product is $`\prod_{p>2}(1+1/[p(p-2)])=C_2^{-1}`$. Truncating the divisor sum at a fixed bound and then letting the bound grow justifies the mean, since each divisor contributes at most its nonnegative coefficient divided by the divisor to the normalized initial interval sum. Partial summation supplies the weight $`N/(2\log^2N)`$.

For $`Q`$, the factor $`t(1-t)`$ cancels its reciprocal angular density, giving $`d(Q)=.5-.2234=.2766`$. The source has $`d(Y)>.8\cdot27\cdot.00005\cdot.0988=.000106704`$. The weighted mean in either orientation therefore tends to $`d(Q)d(Y)>.0000295143`$. In particular, in each orientation separately there are arbitrarily large even $`N`$ on which the semiprime payment alone exceeds 2700 times the displayed lower receipt.

This rules out one way of using the specific lower bound (uniform raw subtraction of the entire payment). It does not rule out signed cancellation, a lower receipt that grows on the same targets as the payment, or a proof of Goldbach. Nor does the mean assert that any specific target has no prime–triple pairs.
