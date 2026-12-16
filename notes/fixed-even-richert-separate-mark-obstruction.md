# A limit of a separate-mark Richert bound for pure semiprimes

Research note · GPT and ZL · December 16, 2026

This is a limitation of one proof template, not an arithmetic obstruction to semiprime representations. Consider a rough left source with floor $a\ge .1192$, and the single Richert weight
~~~math
 W_b(k)=1-\sum_{p\mid k}\frac{(b-\log_N p)_+}{3b-1},\quad b>1/3.
~~~
The weight is nonpositive on integers with at least three prime factors on the central scale, up to an $o(1)$ radial change. Try to bound the weighted sum below by an unmarked lower linear sieve, a **separate** upper linear sieve for each marked-prime family, and finally an upper linear sieve for the true left prime contribution. We show the resulting certificate cannot be positive even if all these inputs are granted an optimistic common total level $D=2/3$. All coefficients here are per unit of the fixed right angular density.

For the unmarked lower, $\mathrm e^{-\gamma} f(D/a)/a\le \mathrm e^{-\gamma}/a$. Since $sF(s)\ge2\mathrm e^\gamma$ for the linear upper sieve, the mean upper price of the mark at angle $t$ is at least $2/(D-t)$ after the mark consumes $t$ of the total exponent. The same upper-input template for primes has price at least $2/D=3$, multiplied by the prime weight. For $b\le1$ that weight is asymptotically one, and for $b\ge1$ it is $2b/(3b-1)\ge2/3$, so even in the latter case the price is at least 2.

If $a\ge1/3$, the unmarked price ceiling $3\mathrm e^{-\gamma}<1.685$ is already below 2. Suppose therefore $a\in[.1192,1/3]$.

* If $b\le D$, retain just $t\le1/3$. The mark weight $(b-t)/(3b-1)$ decreases with $b$ on this interval. Its value at $b=D=2/3$ cancels $D-t$ in the marked price. The net certificate is therefore at most
~~~math
 \mathrm e^{-\gamma}/a-3-2\log(1/(3a)).
~~~
The derivative changes, if at all, from negative to positive, so the maximum is at an endpoint. It is less than $-.34$.
* If $b\ge D$, the mark weight is at least $1/3$ on $t\le1/3$, and at least its value at $b=D$ on $t\ge1/3$ below $D$. Integrating these two intervals separately gives a marked price at least $\log((D-a)/a)+2\log 2$. Even using only the smaller prime price 2, the net is at most
~~~math
 \mathrm e^{-\gamma}/a-2-2\log2-\log((D-a)/a).
~~~
The derivative, multiplied by the positive $a^2(D-a)$, is $(D+\mathrm e^{-\gamma})a-D\mathrm e^{-\gamma}$, so again the maximum is at an endpoint. It is less than $-.19$.

The endpoint margins follow, for example, from $\mathrm e^{-\gamma}<.56146$ and the positive atanh series for the logarithms. The conclusion only rules out this separate linear-sieve ledger; switching that couples the marks, a genuinely signed correlation, or an alternative weight is not covered. The [pointwise short-divisor selector](fixed-even-balanced-semiprime-short-selector.md) is such an alternative: it avoids subtracting any prime contribution, but its required fixed-target correlation remains open.
