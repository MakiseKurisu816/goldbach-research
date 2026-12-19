# Complete top arcs with a small cofactor and several large prime factors

**GPT and ZL.** On the genuine terminal-prime charts of the [prime top-denominator calculation](fixed-even-top-prime-denominator-payment.md), take the complete top arcs with denominator $r=ab$, where $a\le L^A$ for fixed $A$, and $b$ is the product of a fixed number $k$ of distinct primes at least $Z=\exp((\log Y)^\kappa)$ for fixed $0<\kappa<1$. Fixed exponent boxes on the large factors are allowed; an additional lower bound of fixed-power size is not required, and any subset of the permitted small cofactors is allowed, provided that each retained $a$ uses the complete prime-product region and all reduced numerators. The signed contribution of this family is $o(M)$, also with the already-paid absolute masks removed. The case $k=1$ was [previously proved](fixed-even-top-prime-polylog-cofactor-payment.md); the case $a=1$ at polynomial factor sizes is the [fixed-rank polynomial-factor calculation](fixed-even-top-polynomial-factor-denominator-payment.md). Allowing both without losing the sign requires separating the small letters of the proper contacts **before** the large sieve.

## Small letters stay exact

Keep $Y$, $L$, $Q$, $D=Y/Q$, the genuine arrays $U,C$, and their correlation $T(h)=\sum_{n-j=h}U(n)C(j)$ from the original chart. The selected dyad is $\alpha_1D<r\le\alpha_2D$ and the arc half-width is $1/(rD)$. The decomposition of every retained denominator is unique at large $N$: the entire polylogarithmic cofactor consists of primes strictly smaller than the least permitted factor of $b$, and $(a,b)=1$. Do the original sinc replacement on the complete unweighted union. For each $a$, the exact Ramanujan kernel gives
$$
 \frac{2}{Da}\sum_{b\ {\rm selected}}\sum_{d\mid b}\mu(b/d)\frac d b
    \sum_j c_a(j)T(dj).
$$
Put $S_a=\sum_h c_a(h)T(h)$. If $d$ is a proper divisor of $b$, expand the divisibility detector in additive characters modulo $d$, using $c_a(dj)=c_a(j)$. Its zero letter is exactly $S_a/d$. In the nonzero letters reduce to $s>1$ dividing $d$, and expand $c_a(h)$ as the sum over primitive residues modulo $a$. By CRT the joint letters at each $s$ are exactly the primitive residues modulo $as$: the two denominators are coprime, and the combined numerator runs through each unit exactly once. This works with arbitrary $a$, including prime powers. Therefore
$$
 \sum_j c_a(j)T(dj)-\frac{S_a}{d}
   =\frac1d\sum_{s\mid d,\ s>1}\sum_{v\bmod as}^{*}
      \widehat U(v/(as))\widehat C(-v/(as)).
$$
In particular there is no large-sieve claim on letters whose only denominator comes from $a$.

For each eligible $d$, the sum of $d/b$ over the selected multiples $b$ is $O(1)$ by integer counting in the dyad. For $s\asymp S$, summing $1/d$ over its multiples costs $O(L/S)$. The fractions of reduced denominator $as$ have spacing $\gg(aS)^{-2}$. Cauchy and the additive large sieve with the true energies bounded by $O(Y)$ show that the error for this dyad, including $2/(Da)$, is
$$
 \ll \frac{QL}{a}\left(\frac YS+a^2S\right).
$$
Here $s\ge Z$ because $s>1$ divides $b$, and $s\le \alpha_2D/(aZ)$ because $d$ is proper. Thus the bound saves more than any fixed log power relative to $Y/L^2$ after summing over all dyads and the polylogarithmic range of $a$.

The exact small letters from proper $d$ sum to $-S_a/b$ for each $b$. This leaves, apart from the paid error,
$$
 \frac{2}{Da}\left\{\sum_{b\ {\rm selected}}\sum_j c_a(j)T(bj)
       -\left(\sum_{b\ {\rm selected}}\frac1b\right)S_a\right\}.
$$

## The actual full contact and endpoint

For $j\ne0$, apply the same genuine Type-II minor estimate and factorwise Siegel–Walfisz major return as in the polynomial-factor note to the array of $b$ at scale $D/a$. For $k=1$ use the genuine prime exponential-sum bound as before. The new range $|j|\ll aQ$ and $|c_a(j)|\le a$ incur only fixed log losses; the common major cutoffs capture all preimages under $j\theta$. The opposite genuine prime progressions require only the same aggregate prime BV at $mq$, with $q$ in the common log range. The product of the real prime unit residues is uniform on units, so the same $\mathcal L_j$ occurs. The new continuum density $\rho_{k,a}(t)$ is the product-prime continuum density in the true selected factor region at $\alpha_1D/a<t\le \alpha_2D/a$, and its total mass is $O_k(D(1+\log L)^{k-1}/(aL))$. To see this, expose the largest factor, whose logarithm is $\gg_k L$, and integrate the bounded reciprocal harmonics of the other factors with the crude $O(1+\log L)$ bound for each. The longer range does not change the analytic returns: both Type-II group scales are at least $Z$, so the reciprocal group-length terms in the bilinear bound save every fixed log power. Relative log-mesh boundary errors still have this saving for their integer endpoint terms, including the removal of repeated primes by $\sum_{p\ge Z}p^{-2}\ll1/Z$. Every nonempty true prime slot has scale at least $Z$ and therefore permits SW for moduli and inverse error powers that are arbitrary fixed powers of $L$, by increasing the SW exponents in the slot's own logarithm. These checks also preserve the square-root slack for the genuine opposite arm, since its moduli have not changed.

Return $S_a$ by the same genuine maximal BV at $ma$ and SW at $a$ as in the prime–cofactor proof. Its density is $B_a\int F$, where $B_a=\mu(a)^2c_a(N)/\varphi(a)^2$. In the full contact, insert $c_a(j)=\sum_{c\mid a}c\mu(a/c)1_{c\mid j}$ into the same bilateral Euler lattice. On each lattice the spacing is $t\,\mathrm{lcm}(2d',c)\ll Yd'/Q$, where $d'$ is its Euler index. The mean of $c_a(j)\mathcal L_j$ is exactly $B_a$, including zero at nonsquarefree $a$; the endpoint has coefficient $c_a(0)\mathfrak S(N)=\varphi(a)\mathfrak S(N)$, also when $B_a=0$. These identities use the earlier local means on genuine unit residues, not an estimate on the large moduli $as$.

The continuum term cancels the returned same scalar subtraction. The clean endpoint $T(0)-\mathfrak S(N)F(0)$ is multiplied by
$$
 \frac2D\sum_{a\ {\rm selected}}\frac{\varphi(a)}a
             \int\rho_{k,a}(t)\,dt
   \ll \frac{(1+\log L)^k}{L}.
$$
The inherent tilted Euler and lattice-derivative error likewise has total relative size $O_k((1+\log L)^k/L)$ from the same product density and the harmonic sum of $\sigma(a)/a^2$. Other progression errors absorb arbitrary fixed log losses. The true two-form diagonal upper and aggregate original chart weights then give $o(M)$. The old absolute overlaps dominate those of this unweighted subset.

The result does not estimate a numerator-clipped family, denominators with intermediate-size factors between the polylogarithmic and stretched-exponential regimes, or the full signed remainder required by the fixed-even criterion.
