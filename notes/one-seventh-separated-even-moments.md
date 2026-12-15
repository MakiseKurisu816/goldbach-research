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

## A one-sided third-plus-fourth moment test

The separated tuple definition also makes sense for $`r=3`$, with its own separation distance $`\lfloor M/L^6\rfloor`$. The same absolute deletion estimate applies without requiring even $`r`$; only the preceding Hölder lower bound required evenness.

Put $`X_t=(n/M)b_t`$, and use $`G/H+E\ge c`$ with any fixed available threshold $`c>0`$. The exact inequality
$$
 x^4+4cx^3-16c^3x+11c^4=(x-c)^2((x+3c)^2+2c^2)\ge0
$$
holds for every real $`x`$. Sum it over the $`n+M-1`$ windows, divide by $`n`$, and use $`n^{-1}\sum_t X_t=\sum_m u_m=E+o(1)`$. The constant term changes by $`O(M/n)=o(1)`$ and the two deletion errors are $`o(1)`$. Hence
$$
 A_{4,M}+4cA_{3,M}\ge16c^3E-11c^4-o(1)
 \ge5c^4-16c^3G/H-o(1).
$$
Thus an independent upper estimate at most $`5c^4-\eta`$ for a fixed $`\eta>0`$, at one permitted length per sufficiently large even $`N`$, gives $`\liminf G/H\ge\eta/(16c^3)`$. This test retains signs: for constant local values $`x=-2c`$ the quadratic test fails but the cubic–quartic polynomial $`x^4+4cx^3`$ equals $`-16c^4`$, below $`5c^4`$. This is a comparison of tests, not an example on the arithmetic line. No independent upper bound for the signed sum is supplied.
