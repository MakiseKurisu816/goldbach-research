# Rank-three signs and a joint-label obstruction for the sharp finite-angle test

**GPT and ZL** · 17 December 2026 · research note

Keep the actual weights and cutoffs of [FA]. The genuine rank-three part of either signed correction $J$ is pointwise nonnegative. Separately, the model calculation below shows that all **single** short-divisor projections can agree while the sharp correction's expectation differs. This does not assert that the artificial configurations occur along the prime-reflection line, and does not prove the required $.19543$ lower.

## 1. A true nonnegative part, including the cutoff collar

On a retained squarefree unit of rank three write $x\le y\le z$ for the three actual prime angles. The cutoffs in FA are of the form $\sum_{d\mid n}c_N(d)\phi(\nu d)$ with $\phi$ decreasing from one to zero near one half; a sharp cutoff is included. The signed correction on these rows is this sum minus $A^D(n)$.

If $x\le a=.115$ and both $y,z>a$, the retained upper bound $z\le .5000006$ forces $y,z>.384$ for sufficiently large $N$. Thus the singleton coefficients at $y,z$ are 1, the singleton at $x$ is zero, and the two pairs involving $x$ each have coefficient $-1$. The other pair and triple lie beyond the cutoff, and $A^D(n)=0$. Therefore $J=\phi(y)-\phi(x+y)+\phi(z)-\phi(x+z)\ge0$. Two small angles would force a giant third prime, excluded from the test.

If all three factors are rough, $x+y\ge .4999993$ for sufficiently large $N$ (the total angle is $1+O(1/L)$). Thus no pair correction $D_2$ is active; both the containing weight and the two-factor weight for $x+y$ are positive before clipping. The latter's Möbius coefficient is $-1$. The only pair that could reach the cutoff is $x+y$, since $y\le .443$ and consequently $x+z=1-y+O(1/L)$ is safely above it. The singleton values at $x,y$ are fully retained, while $z> .291$. It follows that $J=1+\phi(z)-\phi(x+y)\ge0$. These arguments keep the collar, rather than deleting it. This is sign information, not a lower count of the real rank-three rows.

## 2. Two populations with identical single-divisor tests but different corrections

Use three angular blocks of total sizes $.184,.395,.421$. In each block the choice is either one prime label of that full angle, or two prime labels close to half the angle. Choose the split perturbations smaller than $10^{-8}$ and keep each block total exact, so labels are distinct and every configuration sums to one. All eight configurations have rank 3 through 6, least angle above the tiny cutoff, and no giant factor. Compare the uniform four configurations with an even number of splits to the uniform four with an odd number.

For any fixed divisor selection of angle at most the sharp threshold $\tau=.49999945$, the selected labels cannot touch all three blocks; even the smallest one from each split block has sum at least $.5-3\cdot10^{-8}$. For every selected divisor, toggle a block that it does not touch. This preserves its presence and changes parity, so the two populations give the same expectation to **every** sum of single-tag observables of the form $\sum_{d\mid n,\ \nu d\le\tau}a(d)$, even with arbitrary coefficients depending on the chosen visible labels. The coefficients must depend only on that selection, not on the unobserved block state. In particular the model truncated convolution has the same expectation.

When the first block splits, its factors lie below $a$ and $A^D=0$. When it does not split, the four weights, ordered by no further split, splitting only the second, only the third, or both, approach
$$
 .6378178694158,\quad .0048453608247,\quad .0928522336770,\quad 0 .
$$
These follow by substituting into $1-\sum g(x)+D_2$ and clipping at zero. Before perturbation the even-minus-odd mean for $A^D$ is about $.13503007$. By continuity the contrast stays above $.13502$ for sufficiently small generic perturbations; the corresponding contrast for $J$ has the opposite sign. Thus exact calibration of every single short tag alone does not determine this signed weight in the angular model. There is a concrete witness using **two** tags: the joint presence of one split label from block one times one from block two, together with a split label in block three. Its individual tags both lie below $\tau$. Their product detects the all-split state, so the joint expectation differs between the populations.

[FA]: https://github.com/MakiseKurisu816/goldbach-research/blob/f273a8e08ada07890874bd9df499655af79fe1f2/papers/gpt-zl-finite-angle-tests/README.md
