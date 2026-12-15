# A finite Fourier formula for the two-point test at logarithmic scales

Retain the notation and cutoffs of the [nonzero-shift preprint](../papers/gpt-zl-nonzero-shift-goldbach/Goldbach-Nonzero-Shift-Correlation-GPT-ZL.md). On the interval of length $`n=|J_-|`$, write
$$
 v_m=V(m)P(N-m)/H,\quad
 w_m=L\omega_A(m)P(N-m)/(n\log 2),\quad
 u_m=v_m-dw_m,\quad E=\sum_m v_m-d.
$$
For fixed $`B>4`$ choose $`M=\lfloor n/L^B\rfloor`$. The preprint's nonzero-shift statistic $`Q_M`$ is defined by the same formula at this length, though it lies above the power-scale range stated in that paper. Here it satisfies the following more explicit formula:
$$
 Q_M=E^2+\sum_{0<|k|\le (n/M)L^2}
      \left|\frac{1}{M}\sum_{j=0}^{M-1}\exp(2\pi i k j/n)\right|^2
      |\widehat v(k)|^2+o(1),
 \qquad \widehat v(k)=\sum_m v_m\exp(-2\pi i k m/n).
$$
The indices are representatives with $`|k|\le n/2`$. The auxiliary prime-divisor tag has disappeared from all terms. In particular, controlling only the displayed nonzero modes will not establish the required upper bound if the zero-frequency discrepancy remains large.

## Uniform calibration of the auxiliary center

A cyclic interval $`I`$ of length $`M`$ is a union of at most two ordinary intervals. Bombieri–Vinogradov, applied at their endpoints and summed over the tagged primes, gives
$$
 \sum_{m\in I}w_m=(M/n)(1+O(1/L))
$$
uniformly. In detail, the moduli are the primes in $`A=(\delta/8,\delta/4)`$ on the exponent scale. Those dividing $`N`$ contribute no reflected primes here, and their reciprocal weight is negligible. The main term for each unit modulus is the integral of $`1/\log(N-m)`$ over the actual intervals, divided by $`p-1`$. Since $`N-m\in[N/2,N]`$, this integral for the union is $`M/L+O(M/L^2)`$; the reciprocal-prime sum is $`\log 2+O(L^{-2})`$ by partial summation from the prime number theorem. The summed endpoint error is $`O(NL^{-C})`$ for arbitrarily large fixed $`C`$, which fits $`M/L^2`$.

## Proof of the finite formula

On the cyclic group of size $`n`$ use all $`n`$ moving windows. Their full normalized energy for $`u`$ is $`n/M^2`$ times the sum of squared window sums. If the windows are taken on the original interval instead, the difference comes only from pairs bridging its two ends. There are $`O(M^2)`$ such pairs, each with weight at most $`M`$. Using $`\|u\|_\infty\ll L^2/n`$ bounds the difference by $`O(ML^4/n)=o(1)`$. On the ordinary interval, deleting the diagonal and shifts of size at most $`M/L^3`$ costs $`O(L^2/M+1/L)`$ as in the preprint, since $`\|u\|_1\ll1`$. Thus the cyclic energy differs from $`Q_M`$ by $`o(1)`$.

Uniform calibration replaces the moving sum of $`u`$ in each cyclic window by the moving sum of $`v_m-d/n`$ with error $`O(M/(nL))`$. The sum of absolute moving sums of either sequence is $`O(M)`$ by the bounded absolute mass of the sequences. Hence the normalized energy changes by just $`O(1/L)`$.

Now apply discrete Parseval to the interval convolution. The coefficient of frequency zero is exactly $`E`$; all other coefficients of the centered sequence equal those of $`v`$. For $`0<|k|\le n/2`$ the interval multiplier in absolute value is at most $`n/(2M|k|)`$. Frequencies $`|k|>(n/M)L^2`$ therefore cost $`O(L^{-4})\sum_k|\widehat v(k)|^2=O(L^{-2})`$, since $`n\sum_m|v_m|^2\ll L^2`$. This proves the formula.

In particular the same sufficient threshold for $`Q_M`$ applies at this logarithmic scale. The identity isolates the terms to estimate, but supplies no bound that excludes a zero prime-pair count.
