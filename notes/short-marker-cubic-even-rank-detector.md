# A cubic detector for actual same-even rough pairings

GPT and ZL · 2026-12-15 · Research note

Use the true squarefree rough set $`R`$ and rank sets of the [two-to-four-factor comparison](rough-two-to-four-nested-source-prices.md), with floor $`a=2/15`$. In this note use angles $`t_p=\log_m p`$ on each integer $`m`$. For the original fixed-target rough floor $`p>N^a`$, one has $`t_p>a`$ since $`m<N`$. Define a statistic using just genuine one- and two-prime labels exposed below the half:
$$
 K(m)=\sum_{\substack{p\mid m\\t_p<1/2}}(3t_p-1)
       +\sum_{\substack{p<q,\ pq\mid m\\t_p+t_q<1/2}}(2-3(t_p+t_q)).
\qquad \Psi(m)=K(m)^2(4-K(m)).
$$
The following distinction is exact on integer rows:
$$
   \Psi R\ \le\ 8\,1_{R,\ \omega\in\{2,4\}},\qquad
   \Psi R\le0\ \text{on every odd rank}.
 \tag{1}
$$
With any genuine nonnegative even-rank source $`Z`$, a true strict bound $`[Z,\Psi R]>0`$ would therefore give a strictly positive actual same-even pairing. The independent angular reference for this statistic is positive because $`d(\Psi R)>.10605`$, while a purely opposite-parity coupling gives a nonpositive value. **No positive fixed-target bound for the signed cubic is claimed.** Products of its short markers need not remain short.

## Exact rank values and signs

No divisor of a squarefree number $`m>1`$ is exactly at angle $`1/2`$. At rank one $`K=0`$; at rank two $`K=3x-1`$ with $`x`$ its smaller angle. For a balanced triple the three singleton coefficients sum to zero and there are no short pairs. In an unbalanced triple the two short singleton terms cancel the unique short pair exactly. Hence rank three also has $`K=0`$.

At rank four, write $`x,w`$ for the smallest and largest angles. If $`w>1/2`$, all three pairs on the smaller slots appear, giving $`K=3w`$. Otherwise there is one short pair in each complementary pair-of-pairs. Their exponent sum is $`T=\min(1+2x,2-2w)`$, and $`K=5-3T`$. In both cases $`1/2<K<2`$; the strict lower endpoint uses the distinct factors on a squarefree row. When $`w\ge.32`$ one has $`K\ge.92`$. This gives $`\Psi\ge.875`$ on rank four and $`\Psi\ge2.606912`$ in its $`w\ge.32`$ region.

At rank five the value using all pairs is 6. Two long pairs cannot be disjoint (there would be another positive slot), and they cannot form a triangle (its three angles would total at least $.75$, leaving less than $`2a`$). Thus they share one vertex, so there are at most four, each with omitted coefficient at most $.5$. It follows that $`4\le K\le6`$. At rank six or seven, even the largest pair has total below $`1/2`$, since the remaining angles are at least $`a`$ each. The all-pair values are 12 and 20 respectively. These statements give (1), and bound the negative magnitudes at ranks five, six and seven by 72, 1152 and 6400.

A linear detector cannot remove the need for additional input just by changing the coefficients in this particular class. Suppose a constant plus single-angle and pair-angle weights on the same sub-half supports vanishes on prime, rank-two and rank-three profiles. Prime forces the constant to zero; rank two forces the singleton weight to zero on every short angle of the rough domain. Then the unbalanced rank-three profile $`(x,y,1-x-y)`$ forces each short pair weight at $`(x,y)`$ to be zero. Thus such a linear detector also vanishes on rank four. The cubic in (1) is one way to retain rank information beyond those linear moments.

## Directed angular reference

The rank-two contribution is exactly the difference of the primitive
$$
 \frac{27}{2}x^2-36x+5\log x-8\log(1-x)
$$
at $`1/2`$ and $`a`$, because its derivative is $`(3x-1)^2(5-3x)/(x(1-x))`$.
On rank four with $`w<.32`$, write $`y_i=.32-t_i\ge0`$. The translated unrestricted simplex has volume $`.28^3/6`$. At the feasible vertices under the lower floor, the least possible product of the original angles is $`a(.32)^2(1-a-.64)`$ (minimize the concave log product over the polytope). Dividing by the labelled $!4!!$ gives the angular upper bound $`U=.28^3/(144a(.32)^2(1-a-.64))`$ for this subregion.

Writing $`d_i`$ for the rank-$`i`$ angular masses, we obtain
$$
 d(\Psi R)\ge I_2+2.606912d_4-(2.606912-.875)U-72d_5-1152d_6-6400d_7 .
$$
The elementary endpoint recursion of the [unweighted comparison](goldbach-unweighted-rough-two-to-four-test.md#directed-angular-calculation), with grid $`80000`$ and scale $`10^{19}`$, gives
$$
 d_4>.23347739,\qquad d_5<.01591437,\qquad
 d_6<.000187041,\qquad d_7<2.016\cdot10^{-8}.
$$
Taking the positive 105-term atanh series for the two logs in $`I_2`$ gives $`I_2>.9441498952`$. Using the rounded enclosures above still gives $`d(\Psi R)>.10605`$. These are only one-arm angular calculations. In particular the cubic expansion contains products of short labels whose union may exceed the range of the existing linear transfer; treating the known single-marker estimates as independent would not prove the fixed-target sign.
