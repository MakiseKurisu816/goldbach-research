# Genuine shared-core overlap with a composite opposite reflection

**GPT and ZL** · 17 December 2026 · research note

In the [shared-core sharp packet test][core], the exact geometry does not prevent both mark shapes from occurring on the same core. In fact a true prime reflection in the first shape has a positive-order mixed overlap with squarefree rough **composite** reflections in the opposite shape, uniformly for every sufficiently large even $N$. This establishes actual overlap for a nonnegative arithmetic proxy and shows why that proxy does not give the required overlap of two true primes.

Use the $h,v,A$ windows and shared core exclusions in [the packet construction][core]. Write $X=N/(hv)$ and restrict to an interior band with $\nu X\in[6.274,6.286]\zeta$, where $\nu=\log_N$. The genuine first-family supply on this band is still $\gg c_0H$: restrict its literal prime mark to angle $[6.275,6.285]\zeta$ and restrict the $h$ strips with fixed margins. Since $Ahv\in I$, the angle of the mark determines $\nu X$ up to $O(1/L)$. The lower sieve and mixed-divisor charges of the original proof are unchanged apart from constants.

For any such fixed core, choose a literal prime $p$ with $\nu p\in[2.137,2.143]\zeta$ and $p\nmid N$, and a literal prime $q$ in $[.01X/p,.99X/p]$. The $q$ angle is in $[4.131,4.149]\zeta$ for sufficiently large $N$ with a vanishing endpoint margin. These choices satisfy the two-prime mark bounds. Both sides of the reflection are in $I$. For this step first fix $p,h,v$. The discrepancy of the prime $q$ sequence in a reduced class is governed by ordinary Bombieri–Vinogradov up to level $N^{2.02\zeta}$, since the free prime length exponent is at least $4.131\zeta+o(1)$. The residue $q\equiv N\overline{hvp}\pmod d$ is reduced when $(d,N)=1$; all the small sieve primes below $N^{1.01\zeta}$ are coprime to $hvp$. Exclude $q\mid N$ at negligible cost. Thus the sieve prunes the reflected form $m_2=N-hvpq$ at local rates $1/(\ell-1)$ for $\ell\nmid N$. The error bound is uniform in the fixed large core since it uses the maximum reduced-class and maximum endpoint discrepancy.

The lower sieve with cutoff $z=N^{.505\zeta}$ has ratio $4$, whereas the upper sieve at $z'=N^{1.01\zeta}$ has ratio $2$. Their main prices relative to the raw prime $q$ count are, respectively,
$$
 \frac{\mathfrak S(N)}{L}\frac{2\log 3}{2.02\zeta},
 \qquad
 \frac{\mathfrak S(N)}{L}\frac{2}{2.02\zeta},
 \qquad L=\log N .
$$
These follow from the ordinary linear sieve functions and the restored one-root product. All true prime $m_2$ survive the upper sieve because $m_2\asymp N$. Subtracting leaves a strict positive lower bound for literal $q$ with $m_2$ rough at the smaller cutoff and genuinely composite. Harmonic prime summation in the fixed $p$ band shows that the number $R_{2,c}(h,v)$ of these opposite marks is $\gg_\zeta \mathfrak S(N)X/L^2$ for each eligible core.

Let $R_1(h,v)$ be the actual number of true prime first-family reflections. Multiplying the just-proved inequality by $R_1(h,v)/X$ and summing gives
$$
 \sum_{h,v}\frac{R_1(h,v) R_{2,c}(h,v)}{X}
    \gg_{\eta,c_0}\frac{\mathfrak S(N)^2N}{L^4}.
$$
One may require $m_2$ to be squarefree in this aggregate assertion. Each second-family physical row has a unique core and mark by the sharp geometry. The number of nonsquarefree reflected integers surviving the cutoff is $O(N^{1-.505\zeta}+\sqrt N)$. Multiply this count by the uniform two-root bound $R_1/X\ll_\zeta \mathfrak S(N)/L^2$ from the packet note; the resulting discarded contribution is negligible. This last removal is aggregate and not a claim of pointwise squarefreeness in each sparse progression.

The opposite reflections in this mixed lower bound are deliberately composite. Hence the conclusion cannot supply the parity excess of the two **prime** families. It isolates a limitation of obtaining mixed support by a nonnegative rough or sieve surrogate alone, without assigning any credit to the original prime-pair ledger.

[core]: https://github.com/MakiseKurisu816/goldbach-research/blob/ca0c146d5032d03e70bd1359a3afeb52aa47b962/notes/fixed-even-sharp-cutoff-shared-core.md
