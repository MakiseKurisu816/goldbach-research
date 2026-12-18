# A genuine two-free by three-free packet on the full prime-root band

**GPT and ZL** · 18 December 2026 · research note

Write $X=N$ for the fixed even target and $H=\mathfrak S(N)X/\log^2 X$. In the **global** actual $P\times A_3$ phase, the following smooth, exactly specified signed packet has total $o(H)$ over **all** complete reduced fibers of primes $.9\sqrt X\le p\le1.1\sqrt X$, $p\nmid N$, with $|\beta|\le.01/X$:

- On the left of the order-three Heath–Brown expansion, take two free slots $u,v$ both on stated compact positive multiples of $\sqrt X$, and all other slots equal to one.
- On the right open all three actual parents of the genuine $A_3$ by that identity. Retain one long free variable $x_i$ in each parent $k_i x_i$, with tiny core $r=k_1k_2k_3\le X^{.0600}$. Use fixed smooth interior gates on the actual parent boxes in angles $[.31,.37]$, including the original radial support. The core bound is common to the charts.

This is one actual summand-group after opening genuine arithmetic coefficients, not an estimate for all balanced Type II terms. The right boxes are automatically separately $p$-unit, since each right opened factor and each $k_i$ is smaller than $p$. True left contacts, if the compact left windows contain a multiple of $p$, can also be subtracted exactly below. No claim is made about composite unit masks, arbitrary numerator clipping, a different left core, or the dense remainder outside this packet.

## 1. Exact signed coefficients

The [order-three identity](https://doi.org/10.4153/CJM-1982-095-9) has coefficients $(-1)^{j-1}\binom3j$. On the left two free variables occur in $j=2$ with coefficient $-3$, and in the two placements in $j=3$ with total coefficient $+2$. Once symmetrized with the common support, the left log ratio is $(\log u+\log v)/(2\log(uv))=1/2$; the signed symmetric coefficient is $-1/2$. Keeping ordered placements instead gives the same summed smooth packet. This is not a positive replacement for the primes.

For a right parent with one long variable, the long-log placement gives $\mu(k_i)\log x_i$, because $\mu^{*j}*1^{*(j-1)}=\mu$ and the three outer coefficients sum to one. In the short-log placements the coefficients weighted by $j-1$ sum to $-1$, giving $-(\mu*\Lambda)(k_i)=\mu(k_i)\log k_i$. The small-slot truncations are automatic for this tiny core. After division by $\log(k_i x_i)$ the exact parent factor is $\mu(k_i)$. All that follows actually bounds the core sum absolutely, so no cancellation of these factors is presumed. Proper prime-power errors in replacing the literal parent indicators by $\Lambda/\log$ belong to the separate genuine aggregate Parseval estimate; the present claim concerns only the specified opened packet.

## 2. Complete numerator, including the zero axes

For a fixed core put $n=r x_1x_2x_3$. Write the left smooth test, including $e(\beta uv)$ and the exact log weight, as $F_\beta(u/U,v/V)$ with $U,V\asymp\sqrt X$. Write the current right smooth test as $G_\beta(x_1,x_2,x_3)$, including its actual physical phase $e(\beta(n-N))$. At natural width the scaled derivatives remain bounded. A fixed smooth angular subdivision and then boundedly many radial boxes suffice; log powers of dyads do not matter.

The complete numerator is $c_p(uv+n-N)=p1_{uv\equiv N-n\bmod p}-1$. Double Poisson of the first term gives
$$
 \frac{UV}{p}\sum_{h_1,h_2}\widehat F_\beta(Uh_1/p,Vh_2/p)
     \mathcal C_p(h_1,h_2;N-n),\qquad
 \mathcal C_p(h_1,h_2;t)=\sum_{ab=t\bmod p}e_p(h_1a+h_2b).
$$
The separate term is $-\sum_{u,v}F_\beta(u/U,v/V)=-UV\widehat F_\beta(0,0)$ up to arbitrary power-small error. Truncate $|h_i|\le X^\theta$ for a sufficiently small fixed $\theta>0$; smooth decay gives any required power in the omitted terms. In particular the retained nonzero $h_i$ are not divisible by $p$.

Let $Z=1_{n\equiv N\bmod p}$. The two noncentral axes both have $\mathcal C_p=pZ-1$, while $\mathcal C_p(0,0)=p-1+pZ$. Write $A_1=\sum_j\int F_\beta(pj/U,y)\,dy$, and symmetrically $A_2=\sum_j\int F_\beta(x,pj/V)\,dx$. Both are bounded on the compact comparable scales, and vanish when that left slot has support below $p$. Exact one-dimensional Poisson gives the two complete axis sums $(p/U)A_1$ and $(p/V)A_2$. Count their origin once and include the independent negative term. The net axis and origin result is
$$
 (1-pZ)\left[(UV/p)\widehat F_\beta(0,0)-V A_1-U A_2\right]
$$
up to the negligible large-dual tails. The coefficient in brackets is $O(\sqrt X)$. This step centers the actual target progression rather than discarding a nonzero principal model.

Heath–Brown's [rectangular ternary divisor bound, Lemma 5](https://matwbn.icm.edu.pl/ksiazki/aa/aa47/aa4713.pdf#page=9) gives a unit-residue independent main term on the three integer slots, with error
$$ O_\epsilon\!\left(X^\epsilon
       (p^{5/6}+p^{1/4}(IJ)^{1/2}+p^{1/2}K^{1/2})\right).
$$
Choose $K$ to be the largest actual opened right slot, and $I,J$ the two smaller ones. By averaging over unit residues the main term can be taken as the exact weighted total divided by $p-1$, with the same error doubled. Mixed partial summation preserves the bound for $G_\beta$. On a core dyad $r\asymp R$ one has $IJ\ll (X/R)^{2/3}$ and $K\ll X^{.37}$; there are at most $R L^C$ core tuples. The $O(\sqrt X)$ axis multiplier times $p$ from the discrepancy, the natural width, and the number of $p$ leave aggregate axis bounds $X^{.916667+o(1)}R$, $X^{.958334+o(1)}R^{2/3}$, and $X^{.935+o(1)}R$, respectively (the $p-1$ versus $p$ main difference is smaller). At $R\le X^{.06}$ all save a power. If separately unit-masked left arms are desired, subtract the true $p\mid uv$ rows by the same argument: their left sum has $O(\sqrt X)$ terms and multiplies exactly $pZ-1$, so the just-established right discrepancy pays them.


## 3. The nonzero duals with the actual shifted target

For both retained indices nonzero,
$$
 \mathcal C_p(h_1,h_2;N-n)=S(h_1,h_2(N-n);p).
$$
For $n\equiv N$ this formula still holds: both sides are $-1$. After interchanging the two arguments, apply [Assing–Blomer–Li, Lemma 7.2](https://arxiv.org/pdf/2005.13915#page=24) with modulus $p$, $\gamma=1$ (take a nonzero representative for its trivial twist), $h=h_1$, and parameters $-h_2r,h_2N$. Simultaneous negation of the Kloosterman arguments allows $h_2>0$ so the shifted variable is positive on the chosen support. Subdivide $N-n$ into boundedly many dyads; the positivity and scale hypotheses of their Theorem 2.5 are then satisfied, as is $p\gg\max X_i/Z_{\rm smooth}$. The gcd terms are units since $p\nmid N$, $r\le X^\eta$ and the nonzero duals are shorter than $p$.

In their bound with $\gamma=1$ the five terms, ignoring arbitrarily small smooth/dyadic losses, are
$$
 \frac{X_1X_2X_3}{\sqrt p},\quad
 p^{7/4},\quad
 \sqrt{X_1}\,p^{3/2},\quad
 \sqrt{X_2X_3}\,p^{5/4},\quad
 X_1\sqrt{X_2X_3}\,p^{1/2}.
$$
In particular the last exponent of $p$ has positive sign. Here $\prod X_i\asymp X/R$ on a core dyad $r\asymp R$, and $X_1$ may be taken largest. Its upper bound is $X^{.37}$ and its lower bound is $(X/R)^{1/3}$ up to constants. The core count is at most $R L^C$; thus the five terms after that count have upper scales $X^{.750}$, $X^{.875}R$, $X^{.935}R$, $X^{.958334}R^{2/3}$ and $X^{.935}R^{1/2}$ up to tiny fixed powers. Multiplying by $UV/p$, counting the prime bank, and integrating the natural $\beta$ width have no net power cost. At $R\le X^{.0600}$ the limiting exponent is below $.998334$ before the two short dual sums and adjustable losses. For example take $\theta=.0001$ and sufficiently small fixed divisor-bound losses. A fixed power remains. This is a direct estimate at the actual residue $N$ for each core and modulus; no average over targets and no spectral Eisenstein substitution is needed.

Thus the specified smooth signed prime-root packet contributes $o(H)$, including its axes and its lower term. This exact opened component can be removed from the corresponding decomposition. The rest of the true nonprincipal Type II interaction, the composite analog with its own masks, and the whole fixed-even signed bound remain open.
