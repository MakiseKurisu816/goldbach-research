# Separated even moments of the one-seventh test

Use the centered composite sequence $`u`$ of the [nonzero-shift preprint](../papers/gpt-zl-nonzero-shift-goldbach/Goldbach-Nonzero-Shift-Correlation-GPT-ZL.md), zero outside the interval of length $`n=|J_-|`$. The preprint shows $`\sum u=E+o(1)`$, $`\|u\|_1\ll1`$, and $`\|u\|_\infty\ll L^2/n`$.

Fix an even $`r\ge2`$, an integer length $`N^\epsilon\le M\le N^{1-\epsilon}`$ and $`D=\lfloor M/L^{2r}\rfloor`$. Put
$$
 A_{r,M}=\frac{n^{r-1}}{M^r}
 \sum_{\min_{i<j}|m_i-m_j|>D}
 \bigl(M-\max_i m_i+\min_i m_i\bigr)_+
 \prod_{i=1}^r u_{m_i}.
$$
This is a sum over ordered tuples of separated composite rows with prime partners. Uniformly in the permitted $`M`$, we have $`A_{r,M}\ge E^r-o(1)`$.

Indeed, write $`b_t=\sum_{t\le m<t+M}u_m`$. The unrestricted tuple sum is exactly $`n^{r-1}\sum_t b_t^r/M^r`$, because the tuple weight counts the containing integer windows. There are at most $`n+M-1`$ nonzero windows and $`\sum_t b_t=M\sum_m u_m`$. Hölder thus gives a lower bound of $`(n/(n+M-1))^{r-1}(\sum_m u_m)^r=E^r+o(1)`$.

For any offending pair of tuple indices, anchor at its first coordinate, using $`\|u\|_1`$. The second coordinate has at most $`2D+1`$ choices, while each remaining coordinate has at most $`2M+1`$ when the window weight is nonzero. Bounding that weight by $`M`$, the cost of deleting all such tuples is at most
$$
 O_r\!\left(
 \frac{n^{r-1}}{M^{r-1}}\|u\|_1(2D+1)(2M+1)^{r-2}
 \|u\|_\infty^{r-1}\right)
 \ll_r L^{2r-2}(D+1)/M=o(1).
$$

With the one-seventh input $`G/H+E\ge c`$, a fixed-margin upper bound $`A_{4,M}<c^4`$ at a permitted length for each sufficiently large even $`N`$ suffices for eventual binary Goldbach. For $`c=.02381108`$ its numerical threshold is about $`3.21452\times10^{-7}`$. This is not an arithmetic upper bound. It is also not logically weaker than the quadratic criterion: Cauchy–Schwarz bounds the full quadratic energy by the square root of the full fourth energy times $`\sqrt{(n+M-1)/n}`$, and clipping changes each by only $`o(1)`$. Its use would depend on an independent estimate for the separated four-position correlation.
