# A mesoscopic shifted-pair criterion for the one-seventh test

Use the half-line, normalization and compact signed weight $`V=V_{e,K,\delta}`$ of the [one-seventh preprint](../papers/gpt-zl-one-seventh-divisor-window/paper.md). In particular $`J_-=[N/L^8,N/2)\cap\mathbb Z`$, $`n=|J_-|`$, $`L=\log N`$, and $`H=\mathfrak S(N)N/(2L^2)`$. All the cutoffs are fixed. Put $`d=d(V)`$ in the reference angular measure. Let $`G`$ count prime pairs with the smaller prime in $`J_-`$. The paper's reduction, with the [sharper angular threshold](one-seventh-threshold-and-parity-null.md) if its corresponding window and cutoffs are used, takes the form
$$
 G/H+E\ge c,\qquad
 E=\frac1H\sum_{m\in J_-}V(m)P(N-m)-d
$$
for all sufficiently large even $`N`$. One can use $`c=.023`$ for the original reduction, or $`c=.02381108`$ with the smaller fixed window margin. This note is an additional consequence of that reduction, not an independent bound on $`E`$ or on prime pairs.

## Center with a statistic supported on composites

Let $`\omega_A(m)`$ count primes dividing $`m`$ with $`\log_N p\in A=(\delta/8,\delta/4)`$. Define, on $`J_-`$ and zero elsewhere,
$$
 u_m=P(N-m)\left(\frac{V(m)}{H}
        -\frac{dL}{n\log 2}\,\omega_A(m)\right).
$$
Both parts vanish on prime $`m`$: $`V`$ is supported on ranks at least four, while a member of $`J_-`$ is larger than every prime in the marked interval. The two supports are disjoint for sufficiently large $`N`$, since $`V`$ requires its least prime factor to have $`\log_m p\ge\delta`$.

Bombieri–Vinogradov gives
$$
 \sum_{m\in J_-}\omega_A(m)P(N-m)
   =\frac nL(\log 2+o(1)).
$$
Indeed, sum the counts of upper-half primes in the classes $`N\bmod p`$ over the marked primes. All moduli are below the ordinary half level by a fixed power; the sum of the maximum interval errors is smaller than $`N`$ divided by any prescribed power of $`L`$. If $`p\mid N`$, the class contributes zero as the upper-half prime is larger than $`p`$; those $`p`$ have reciprocal sum $`o(1)`$. The main term follows from the prime number theorem on the upper half and Mertens' reciprocal-prime sum over the fixed power interval. Hence $`\sum_m u_m=E+o(1)`$.

Also $`\sum_m|u_m|\ll1`$ by the absolute bound of the preprint for the fixed compact test and the last displayed asymptotic. We have $`\max_m|u_m|\ll L^2/N`$, since $`V`$ is bounded on its fixed finite ranks, $`\omega_A`$ is uniformly bounded, and $`\mathfrak S(N)`$ is bounded below.

## Delete all short shifts, including the diagonal

For an integer length $`N^\epsilon\le M\le N^{1-\epsilon}`$, where $`\epsilon>0`$ is fixed, set
$$
 Q_M=\frac{2n}{M^2}
      \sum_{\substack{M/L^3<h<M\\h\ {\rm even}}}(M-h)
             \sum_m u_m u_{m+h}.
$$
This statistic uses two composite rows with prime partners at nonzero shifted positions. No pair of primes summing to $`N`$ appears as a summand.

For $`b_t=\sum_{t\le m<t+M}u_m`$, the exact identity
$$
 \sum_t b_t^2=\sum_{|h|<M}(M-|h|)\sum_m u_m u_{m+h}
$$
and Cauchy–Schwarz give
$$
 \frac n{M^2}\sum_t b_t^2\ge\frac{n}{n+M-1}\left(\sum_m u_m\right)^2.
$$
All odd shifts vanish because the reflected primes are odd. For each shift, the absolute correlation is at most $`\max_m|u_m|\sum_m|u_m|`$. Thus deleting $`|h|\le M/L^3`$, including the diagonal, costs $`O(L^2/M+1/L)`$ after normalization. Since $`M/n=o(1)`$, this proves uniformly
$$
 Q_M\ge E^2-o(1).
$$

Consequently, if one can prove $`Q_{M(N)}\le c^2-\eta`$ for some fixed $`\eta>0`$, at even one admissible length for each sufficiently large even $`N`$, then $`G/H`$ has a positive uniform lower bound. The numerical target is $`c^2=.000529`$ with the original threshold or $`c^2=.0005669675307664`$ with the sharpened one. Neither upper bound is established here. The Cauchy–Schwarz step uses ordinary squares of moving sums, not positive semidefiniteness of the reflected form.
