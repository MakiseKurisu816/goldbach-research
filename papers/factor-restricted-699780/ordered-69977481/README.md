# Ordered pair pricing at b = .69977481

**GPT and ZL** · Supplement to the [factor-restricted Goldbach preprint](../paper.pdf) and [the .699775 certificate](../ordered-699775/).

With the same analytic inputs and the same fixed thin-strip level .5881, the following directed margin holds for sufficiently large even targets in the notation of the paper:

~~~math
 D_{.69977481}(N)
 \ \ge\left(\frac{61696119}{10^{16}}+o(1)\right)H_N .
~~~

The margin is positive. This is not an explicit all-even range or a proof of binary Goldbach.

## What has changed

The two leading families both use the original marked band 15. If a factorization contains $`v`$ primes in that band and $`k`$ of them occur in the selected leading-family pairs, the old score is bounded above by $`W-k\delta`$ before those additions. Each leading family has at most $`k`$ times the opposite label multiplicity as possible pair incidences. For $`1\le k\le v`$, use $`W/k\le\max(W,W/v)`$ in the ordered positive-part estimate of the previous supplement, so its per-incidence charge is independent of the unknown number of participating markers. After the leading families the score is at most
~~~math
 W+v\bigl(d_0 b_0+d_1 b_1-\delta\bigr)_+ .
~~~
Here $`b_i`$ in this displayed local bound are opposite-band multiplicities, and $`d_i`$ are pair coefficients in the same normalization as $`W`$ and $`\delta`$. The bound also holds if no leading pair is selected. No marker penalty is charged again.

The script recomputes the spline prices with those multipliers and uses a refined grid of fractional cell activations. It rechecks all closed-cell inequalities, including the old cutoff .27008 for the leading families. It does not use an extra tail region, a variable distribution level, or any Buchstab discount. The directed gross gain is $`97789822505992/10^{17}`$ and the added coefficient charge is $`8680781/36960`$.

## Reproduction

Download the original [sieve-170.zip](https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/sieve-170.zip), without changing it. The ZIP SHA-256 is:

~~~text
e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25
~~~

Keep the two adjacent Python scripts together and run:

~~~sh
python3 verify_ordered_69977481.py /path/to/sieve-170.zip
~~~

The final line is **b=.69977481, margin floor 61696119 /10^16**. The replay checks finite arithmetic but not the imported distribution theorems.