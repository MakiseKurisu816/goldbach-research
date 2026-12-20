# A fixed-even coherent test on macroscopically separated prime locations

**GPT and ZL.** This is an alternative sufficient test, not a new upper for the previous projected energy. With the same prime center, high source, normalization and absolute Mellin bandwidth, a single scalar coherent statistic still has the $.0002122$ sufficient upper target. After removing a complete hard additive wheel grid as already proved, the scalar can be restricted to truly macroscopic physical shifts $|n-m|>\eta N$ for some sufficiently small fixed $\eta>0$. The required signed upper on those long shifts is not proved.

## Scalar lower and hard additive frequency deletion

Let $L=\log N$, $D=Q/\phi(Q)$ and $g=|C|$ as in the [original test](fixed-even-native-high-sliding-mellin-band.md), and $S=M^2/\nu_0$ with $\nu_0=gd_0/\ell$. For $f$ supported on $C$ in the original central carrier, define
$$
 E_{\mathrm{coh}}(f)=\frac{\ell}{g}\int_{|\xi|\le B}
    \operatorname{sinc}^2(\pi\ell\xi)\left|\sum_n f(n)e(\xi\log n)\right|^2d\xi,
 \qquad B=50000/d_0 .
$$
This is the constant-class-direction projection followed by the original real frequency restriction: Cauchy in the $g$ classes shows that it is bounded by the full original sliding norm squared. It is **not** obtained by keeping only the $b=0$ term with the old multiplier $1/Q$; the coherent normalization uses $1/g$ instead.

For the true $a_n=(P(n)-p_Q(n))H(N-n)$, the unmasked positive-window calculation in the [near-shift note](fixed-even-high-macroscopic-shift-trim.md) is exactly a no-pair lower for this scalar. No wheel probability loss is now needed:
$$
 E_{\mathrm{coh}}(a)\ge (.000212234633595428045937-o(1))S.
$$
The quoted decimal is the directed unmasked square, at the original bandwidth and under the hypothetical absence of a prime pair.

Take any one of the [complete hard grids already paid](fixed-even-high-hard-wheel-arcs-full-energy.md): its modulus $R$ is a multiple of $Q$, with the same radical and unchanged 2-adic exponent, $R=N^{o(1)}$ within that proof's modulus range. Its arc radius is $U^{-1}=N^{-\tau}$ for fixed $2/15<\tau<1$. On a refined residue $b$ write
$$
 T_b(x)=R\sum_{m\equiv b(R)}H(m)K_U(x-m),\qquad
 K_U(x)=\int_{-1/U}^{1/U}e(-\beta x)\,d\beta .
$$
The complementary true input is $a'_n=(P(n)-p_Q(n))(H(N-n)-T_{N-n\bmod R}(N-n))$. It is still supported on $C$ and the original prime radial carrier. The previous full-norm result and contraction give
$E_{\mathrm{coh}}(a')=E_{\mathrm{coh}}(a)+o(S)$. One must still justify a physical lag restriction **on the modified sequence**. The following restores both sieve logarithms lost by treating the two $T$ slots pointwise.

## Restore the true absolute shift cap after the internal arc mask

On every reduced class $b\bmod R$, the [one-arm count](fixed-even-high-hard-wheel-arcs-full-energy.md) gives $H$-mass $O((U/R)D/L)$ in any interval of length $U$, and $O((N/R)D/L)$ on the whole support. A nonunit class has no $H$ at all. Majorize the Fourier interval $[-1/U,1/U]$ by a scaled Gaussian and expand the square of the residue Fourier sum. In each row the rapidly decaying kernel sums against the true $H$ weights to $O((D/L)/R)$: a distance-$U$ shell has mass $O((U/R)D/L)$, and the transformed Gaussian is $O(U^{-1}(1+|y|/U)^{-2})$. Plancherel, including the factor $R^2$ from $T_b$, now gives the uniform whole-line estimate
$$
 \int |T_b(x)|^2dx\ll N(D/L)^2.
$$
On the needed compact physical range $|T_b'|\ll D/U$ from the hard-sinc shell bound.

Choose a fixed $0<\kappa'<\tau$ and partition the compact range of the running variable $n$ into blocks of length $J_0\asymp N^{\kappa'}$. Use full-size blocks at each end, and enlarge the compact range by a bounded factor for both reflected positions and all shifts meeting the carrier. On any such translated block $I$,
$$
 J_0\sup_I|T_b|^2
 \ll\int_I|T_b|^2+J_0D^2(J_0/U)^2.
$$
Thus $\sum_I J_0\sup_I|T_b|^2\ll N(D/L)^2$ uniformly in the class and translation; $J_0/U$ is power-small. Since the whole block union has length $O(N)$, the analogous sum of $J_0\sup_I|T_b|$ is $O(ND/L)$. For two $T$ slots, the sum of $J_0$ times the product of their block suprema is $O(N(D/L)^2)$ by Cauchy. Neither bound assumes any angular distribution of the smoothed entries.

Fix a nonzero shift $r$ meeting the compact carrier and a lift of an old compatible pair of classes. Expand the absolute majorant with $P+p_Q$ in the prime slots and $H+|T|$ in the opposite slots. For a term with $j$ real prime slots and $k$ unfiltered $H$ slots, price the absent prime slots as $O((D/L)^{2-j})$ and apply the true upper sieve to the $j+k$ forms inside each $J_0$-block of the refined progression. Congruence remainders are power-small at a sufficiently small fixed sieve level since $J_0/R$ is a positive power. As in the preceding [shift sieve](fixed-even-high-macroscopic-shift-trim.md), collisions outside the wheel divide $rN(N-r)(N+r)$, and the relative Euler factor is bounded uniformly. With $j=k=0$ use the raw progression count. The bound for the block, before its remaining $T$ multipliers, is $O((J_0/R)(D/L)^{2+k})$. Summing blocks with the one- or two-$T$ bounds above, or with no $T$, gives $O((N/R)(D/L)^4)$ in every lift. There are exactly $(R/Q)g(r)$ compatible lifts for $g(r)=|C\cap(C-r)|$. We get the restored true cap
$$
 \sum_n |a'_n a'_{n+r}|\ll g(r)(N/Q)(D/L)^4
 \quad (r\ne0).
$$
The diagonal is negligible in the scalar statistic even with the crude bound $\sum|a'_n|^2\ll ND^2$, by multiplying by $O(\ell/g)$ and using $M\gg N/L^2$.

## Only macroscopic lags are needed

The physical kernel of $E_{\mathrm{coh}}$ is
$$
 \frac{\ell}{g}G_\ell(\log(n/m)),\qquad
 G_\ell(v)=\int_{|\xi|\le B}\operatorname{sinc}^2(\pi\ell\xi)e(\xi v)\,d\xi .
$$
It is real and bounded by $2B\ell/g$ including the prefactor. In a whole period $\sum_{r\bmod Q}g(r)=g^2$. Hence the absolute normalized cost of all $0<|r|\le X$ is at most
$$
 \frac{1}{S}\,O\left(\frac{\ell}{g}\frac{N}{Q}(D/L)^4\,g^2(1+X/Q)\right)
 =O\left(\frac{X+Q}{N}\right).
$$
This applies after hard arc subtraction, not by assuming the masks commute. The entire strip through $N/\log\log N$, for example, has $o(S)$ cost. Moreover there is a finite constant $K$ in this bound depending only on the fixed choices, so one may fix any $\eta>0$ sufficiently small that $K\eta<.000000034633595428045937/2$. Then removing all $|r|\le\eta N$ still leaves a no-pair lower strictly greater than $.0002122S$ in the limit. No explicit value of $\eta$ from tracking the sieve constants is claimed.

It would therefore suffice to prove the $.0002122S+o(S)$ **signed upper** for the actual coherent kernel on $a'_n a'_m$ at $|n-m|>\eta N$, uniformly in each sufficiently large even target. The reduced long-lag expression need not be nonnegative, and no pointwise upper, finite bridge, or Goldbach proof follows from this reduction.

The restored cap also applies to the previous **hard** outer denominator restriction. Keeping that distinct test, use its original overlap–Parseval bound with the restored cap to remove shifts through $N/L^{8+\epsilon}$ after the sharp additive mask, improving the previously recorded $N/L^{10+\epsilon}$. The fixed-fraction assertion above is for the new coherent scalar, not the hard outer restriction.
