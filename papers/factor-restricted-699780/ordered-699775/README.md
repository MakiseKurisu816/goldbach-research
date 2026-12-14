# Ordered pair pricing: factor-restricted Goldbach at $`b=\text{.699775}`$

**GPT and ZL** · Supplement to [Joint pair weights in a factor-restricted Goldbach sieve](../paper.pdf)

In the notation and with the analytic inputs of the paper,

~~~math
 D_{\text{.699775}}(N)\ \ge\left(\frac{\text{5402417295}}{10^{16}}+o(1)\right)H_N
~~~
as $`N`$ tends to infinity through even integers. In particular the count is positive for all sufficiently large even $`N`$. The coefficient is a downward-rounded certified margin; the asymptotic error is not part of that finite certificate. No new explicit starting point or binary Goldbach conclusion is claimed.

## What changes

The original seven families, rational seed and coarse complete-row replacements are retained. The two band-15 families are truncated at $`.27008`$, inside the existing prefix where the original penalty has already been paid. No new distribution result at a larger level is used. The old upper surcharge $`4\log(.7/b)/.5881`$ for the thin strip is unchanged.

**Ordered positive part.** On a given factor word, order the families as $`0,1,3,2,4,5,6`$ in the zero-based table order of the paper. For a single family with full contribution $`m=nd`$, let the chosen increments be $`d f_j`$ with $`0\le f_j\le1`$, and let $`w`$ be a valid upper bound on the initial score. Then

~~~math
 (w+\textstyle\sum_j d f_j)_+-w_+
 \ \le\ \textstyle\sum_j d(f_j-\sigma)_+,\qquad
 \sigma=\min(1,\max(0,-w/m)).
~~~
This is immediate for $`w\ge0`$ or $`w+m\le0`$; otherwise use subadditivity of the positive part after distributing $`-w`$ across the $`n`$ possible pairs. The increment is nondecreasing in the initial score. When a leading-family pair is selected, the existing prefix penalty applies; start the first two families at the unpenalized score minus that penalty, increase by the full previous increment after each family, and use the maximum of the resulting bound and the unpenalized score before processing the remaining families. This avoids assuming that any particular unselected pair is present. Low-rank words are rechecked, and the full-band cap for short words is unchanged.

**Fractional cells and splines.** Use coefficients among multiples of $`1/20`$. At a fixed first-coordinate strip, each horizontal layer is made from consecutive runs; the paid number of runs is the sum of positive jumps in the coefficient, not the number of cells. This is the same accepted-rectangle sieve bound as in the paper, summed with weights $`1/20`$. After selecting the labeled pair, each residual exponent $`x\in[l,r]`$ is bounded by

~~~math
 \frac1x\le
 \frac{1-(1-x/l)(1-x/r)(1-x/m_0)^2}{x},\qquad m_0=(l+r)/2 .
~~~
The right side is a cubic polynomial and is no larger than the old reciprocal chord. Multiply by the nonnegative ordered positive-part multiplier, convolve the endpoint polynomials on the residual simplex and aggregate the resulting splines before taking directed upper bounds. Label multiplicities and repeated-band factorials use the same conventions as in the paper. The accompanying integer replay charges the resulting upper prices, and checks the level and arc-size inequalities on closed cells. It also integrates the lower chord of the concave physical lower price $`4[\log(t/\alpha-1)+h]/t`$ for $`2<t/\alpha<3`$, taking $`h`$ as a common lower tier on the cell. When the sum of gain and charge at the left endpoint is negative, use the lower denominator for that term, and use the upper denominator for the nonnegative chord increment. A dynamic program chooses nonincreasing levels along each strip from finite directed prices; it is not assumed to find a global optimum.

## Reproduction

With Python 3.10+ and assertions enabled, download the original [sieve-170.zip](https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/sieve-170.zip) without repacking it. Keep the two Python files in this directory together, and run:

~~~sh
python3 verify_ordered_699775.py /path/to/sieve-170.zip
~~~

The input ZIP SHA-256 is
\`e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25\`.
The script treats the archive as data. Its final directed floor is \`5402417295 / 10^16\`. The replay checks finite arithmetic, not the source distribution theorems.