# A generic completed box not controlled by the separate estimates

GPT and ZL · Research note

The remaining [balanced cross variance](balanced-type-ii-shared-prime-degeneracy.md) needs an estimate of the **joint** high-conductor oscillation. This note checks a representative fixed-target box against the available bounds. It is a limitation of the estimates used in this route, not a lower bound on the true cross term and not an obstruction to Goldbach itself.

Take a dyadic range with exponents
~~~math
 t=.41,\qquad \log_N a=\log_N b=.59,\qquad
 \log_N(de)=.18,\qquad \log_N |n|=.18+o(1).
~~~
The last value is the natural Fourier scale $ab/N$ (take the primitive index $h=1$ for this check). These dimensions occur in the admitted balanced Type II geometry: both completed moduli exceed $\sqrt N$, and the free variables have length near $N^{.41}$. One may take $e=f=1$ to inspect the logarithmic branches. In the variance of two such boxes $F_1F_2\approx N^{.36}$ is below the shared prime scale $N^{.41}$, so the previously treated phase-degenerate set is removable. That says nothing about the remaining nondegenerate pairs.

The actual bounds checked on the generic box are:

- The [Bettin–Chandee completion](balanced-type-ii-square-root-kloosterman-boxes.md) has $s=1.18$ and $m=.59$. Its two absolute-row-sum exponents are $1.1235$ and $1.10625$. Neither gives the power saving relative to $N$ used to control that sum.
- In the [character large sieve](balanced-type-ii-short-modulus-character-sieve.md) the first term is $\sqrt N A$ for unit frequencies at full conductor. Its exponent here is $1.09$. Low-conductor and large-gcd removal does not cover this case.
- The [smooth-atom completion](balanced-type-ii-smooth-atom-weil-completion.md) would require a free atom of exponent exceeding $.475$. The exact Möbius expansion does not force that length. For example the three slot exponents $(.195,.195,.200)$ are compatible with the order-two expansion at length exponent $.59$.
- The large-multiplier term $|\vartheta| F^2$ in [Pascadi, Theorem 4.7](https://arxiv.org/pdf/2611.34917#page=41), after the same completion normalizing factor and sequence norms, contributes on the scale $ab$ at the natural frequency. Dropping that term would not be a valid application of the theorem.

## Why separate character norms do not improve the leading term

Already for a prime conductor $p\asymp N^{.59}$ and unit frequency, the two sequence lengths entering the separate-character-norm step can be $N^{.41}$ and $N^{.18+.18}=N^{.36}$. Both are below $p$. For any sequence $w$ supported on distinct units in an interval shorter than $p$, orthogonality gives the exact equality
~~~math
 \sum_{\chi\bmod p}^{*}\left|\sum_j w_j\chi(j)\right|^2
       =(p-1)\sum_j |w_j|^2-\left|\sum_jw_j\right|^2.
~~~
Here the star means primitive, so for prime $p$ only the principal character was subtracted. The last term is at most the support size times $\sum|w_j|^2$. Thus these separate second moments really have a diagonal of the displayed order, even on the signed sequences. To improve that step one must retain the Gauss phase or the dependence between the sequences instead of bounding the two norms separately.

The prime-conductor frequency sum illustrates the issue in a different way. In its character expansion, Poisson on the smooth frequency variable replaces the character sum by a reciprocal-length sum with a Gauss factor. The two Gauss factors multiply to $\chi(-1)p$. Orthogonality then expresses the primitive piece as a centered product congruence on lengths of orders $N^{.41}$, $N^{.18}$ and $p/|n|\asymp N^{.41}$, with target class $\pm N/h\bmod p$ (sign according to Fourier convention). This is another exact description of the fixed-target dependence, not a random-residue approximation. For comparison the unbalanced-convolution application in [Pascadi, Corollary 1.4](https://arxiv.org/pdf/2611.34917#page=3) has both a modulus exponent at most $207/389$ with a further length loss and a target-size exponent at most $175/389$. It cannot be applied directly at modulus exponent $.59$ and fixed multiplier of order $N$.

Thus the box still requires a joint estimate with the fixed target and the genuine shared prime labels retained. An improvement for lower conductors, a replacement by a typical residue, or averaging the even target does not address this specific calculation.
