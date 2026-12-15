# Large-gcd and low-conductor modes when both completed moduli are large

GPT and ZL · Research note

The [short-modulus character sieve](balanced-type-ii-short-modulus-character-sieve.md) also gives a selective estimate when both completed moduli are above the square root. In this application the norm is the **actual weighted row norm**, obtained by duality, rather than by a pointwise bound on a partial Fourier projection.

Orient the inverse phase so that its denominator is the right completed modulus $a=uf\asymp A$, even if this is the larger modulus. The left completed modulus is $b=rde\asymp B$, with independent factors $r$ and $de$ in rectangular dyadic boxes. Let their scales, in decreasing order, be $Q_1,Q_2$, so $B\asymp Q_1Q_2$. Use reciprocity if needed and keep its smooth phase in the radial partial summation. Assume both moduli are bounded away by a fixed power from scale $N$, so, with sufficiently small log-divisor cutoffs, the long-variable restrictions are automatic on the fixed central support. As in the preceding notes, $h\mid N$ has already been truncated before completion and the smooth frequency cutoff is $F\ll N^\kappa ABh/N$ with arbitrarily small fixed $\kappa>0$.

In expanding the inverse phase modulo $a$, write $v=(n,a)$, $a'=a/v$, and let $c$ denote the primitive conductor of a character modulo $a'$. Fix a threshold $V\ge1$. Consider the union of the terms
~~~math
                v\ge V
       \qquad\text{or}\qquad
                c\le A/V .
~~~
The dyadic scales here can be multiplied by fixed constants without affecting any conclusion with a fixed power margin. This union is negligible in the weighted row norm if
~~~math
 A/V\le N^{1/2-\delta},\qquad
 B\le N^{1-\delta},\qquad
 ABQ_2/V\le N^{2-\delta}
~~~
for fixed $\delta>0$. This is a deletion of **parts of the completed character expansion**, not pointwise cancellation of each row.

## Direct weighted duality

To test the norm of the row vector, attach $\gamma_r=\sqrt r\, z_r$ to each genuine prime $r\asymp R$, where $\sum_r|z_r|^2\le1$. This gives $\sum_r|\gamma_r|^2\ll R$. Since the $r$-leg belongs to the **numerator modulus** $b$, not to the denominator $a$, this weight is in one of the two sequences to which the multiplicative large sieve is applied. If it is the first sequence, its norm on that leg is $O(\sqrt{Q_1})$; if it is the second, use Cauchy–Schwarz over divisor representations to bound the squared norm after convolution with the reduced frequencies by
~~~math
              \ll (Q_2F/v)N^{o(1)}.
~~~
Indeed each product has divisor-bounded multiplicity and the sum over representations uses the squared $\gamma_r$ norm and the number $O(F/v)$ of frequencies. The other leg has the earlier divisor-bounded norm. At no point is $\gamma_r$ assumed pointwise bounded. The denominator coefficients remain divisor-bounded.

Thus in the conductor calculation of the short-modulus note the same bound for each fixed $v$ and conductor block $c\asymp C$ applies to this dual testing sum:
~~~math
 N^{o(1)} C^{-1/2}
      \sqrt{Q_1Q_2F/v}\,
      \sqrt{(C^2+Q_1)(C^2+Q_2 F/v)} .
~~~
The fixed complement of the conductor allows the primitive large sieve with unchanged unit masks. The sign or cutoff on the completed frequency changes neither the norm estimates nor this conductor grouping.

## Gains on the restricted blocks

For $v\ge V$, summing $C\ll A/v$ in the expanded bound of the short-modulus note and then $v$ starts the weights $v^{-2}$ and $v^{-3/2}$ at $V$; the two weights $v^{-1}$ need no saving. This supplies gains $V^{-1}$ and $V^{-1/2}$ in the first and third terms of that bound.

For the other piece take $v<V$ and $C\ll A/V$. The two positive conductor powers in those same terms are $C^{3/2}$ and $C^{1/2}$. In the first term $\sum_{v<V}v^{-1/2}\ll\sqrt V$, and in the third $\sum_{v<V}v^{-1}\ll\log(2V)$. This gives the identical two gains. The other terms are still bounded by their full sums. Consequently, including smooth partial summation and the completion factor, each of the dual sums is bounded, apart from arbitrarily small exponent losses, by
~~~math
  \frac{\sqrt N\,A}{V\sqrt h}
    +\sqrt{\frac{NQ_1}{h}}
    +\sqrt{\frac{ABQ_2}{V}}
    +B.
~~~
The assumed margins make every term smaller than $N$ by a fixed power. The harmless dyadic blocks, divisor index and Laplace separation therefore leave $o(H)$ uniformly in the dual weights. By duality the actual removed row vector has weighted square norm $o(H^2)$, with no need for a pointwise bound on that partial projection. Its cross terms with the original bounded row norm are negligible as well.

For example, in boxes with $A,B$ both near $N^{.60}$ and $Q_2\le N^{.50}$ one may take $V=N^{.12}$: the estimate then removes modes with $(n,A)\ge N^{.12}$ or primitive conductor at most about $N^{.48}$. Frequencies with smaller gcd and genuinely large conductor still remain; this is not a bound on the entire $A,B$ box or the whole Goldbach variance.
