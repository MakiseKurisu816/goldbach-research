# Localize the positive low-rank credit in the marked direct criterion

This is a variant of the [unmarked composite-only criterion](half-wall-composite-criterion-with-positive-receipt.md), using the marked divisor calibrations of W7 and the [extended two-prime polygon](one-seventh-extended-two-prime-polygon.md). It also uses the true directed [expanded Richert receipt](balanced-triple-positive-prime-or-weighted-semiprime.md#expanded-boxes-and-a-layer-integral-129cdot10-5). The contribution here pays only for the compact source on which that receipt is actually known. It gives a sufficient criterion for positive prime-pair mass, not a proof that its composite statistic exceeds the threshold.

Use the directed half-line bracket. Keep $`E=A-P`$, the triangular marked half-wall weight $`M_e`$, and $`h=h_B`$ from the unmarked criterion. Let $`h_*=h\,1_{B\setminus(D_\kappa\cup R_*)}`$ on balanced triples, with the two disjoint polygons in the cited notes and $`\kappa=10^{-7}`$. Write $`H_0=d(h),\ H_*=d(h_*),\ H=H_*+H_0`$. In the **left** $`M_e`$ add the W7 and extended-polygon residual marks with coefficient $`h`$ on their angular boxes; the right $`M_e`$ remains unmarked. Remove rank three from each modified weight and take finite compact cuts to obtain $`U_1,U_2`$. Put $`Q_i=E+U_i`$. For arbitrarily small fixed error one can choose the tests so that
$$
 \mathcal J_0=[Q_1,Q_2]-[U_1,h]
             =g+2H-[h_*,P]-[P,h]+\mathrm{error}. \tag{1}
$$
The marked calibrations are only needed opposite the prime and in the angular mass: multiplying the compact masks by $`h=4x`$ on those boxes follows by finite subdivision and their uniform absolute bounds. On the rank-three rows the marks restore $`h`$ on the two polygons, giving $`-h_*`$ rather than $`-h`$. The right arm is unmarked, so the compact calibration against the now-fixed $`U_1`$ is still the one verified in the unmarked note. No two-arm marked dispersion theorem is added to the hypotheses.

## A larger receipt on a smaller compact source

Let $`Y=h1_{\mathcal X}`$ be the source in the **77 positive-gain boxes** of the expanded receipt (indices 365 through 441). This source is supported on smallest angle greater than .2 and largest angle below .45. Thus it lies outside $`D_\kappa`$ (smallest below $`1/7`$ there) and outside $`R_*`$ (largest at least .476 there), so $`0\le Y\le h_*,h`$. Write $`v_2=t(1-t)`$ on semiprimes of smaller angle $`t`$ and zero elsewhere. The expanded Richert proof, before its thin-band deletion, gives
$$
        [P,Y]+[1_{\mathrm{rank}\ 2,\ t>.15},Y]>.03649
$$
in **each** orientation, with the actual Richert weight on that semiprime term if retained. That weight is at most
$`R_2(t)=\min(1,(t-.09)/.365)`$.
On $`.15\le t\le1/2`$ one has $`v_2\ge .247975R_2(t)`$: below .455 their ratio decreases to the value .247975, and above .455 the quadratic is increasing. The prime coefficient one is also at least .247975. Hence for every sufficiently large even target,
$$
                 [P,Y]+[v_2,Y]>c,\qquad c=.0090486, \tag{2}
$$
and the reverse orientation has the same bound. There is **no** square-root thin-band cost for this quadratic weight.

The same boxes give a directed angle enclosure
$$
                .16885455<d(Y)<.18480414 .
$$
For the upper bound, on a strip $`s\in[a,b]`$ and $`x\in[x_0,x_1]`$ from the receipt use
$`sxy\ge a x_0(1-b-x_0)`$. For the lower bound use $`xy\le(1-s)^2/4`$. The primitive for $`\min(4x,1)`$ is $`2x^2`$ up through $`x=1/4`$, and $`x-1/8`$ after it. More explicitly, in the integer replay of the receipt, for each positive-gain box add
~~~python
den = a*lo*(T-b-lo)
mass_hi += (100*S*(R(hi)-R(lo))+den-1)//den
mass_lo += 400*S*(R(hi)-R(lo))//(a*(T-a)**2)
~~~
to counters scaled by $`S=10^{18}`$. The resulting integers are respectively 184804131829237953 and 168854550769477859.

## Remove the semiprime payment on this compact source

Use the quadratic divisor kernel
$$
 K_e(m)=\sum_{d\mid m}\mu(d)\,s(1-s)F_e(s),\qquad s=\log_m d .
$$
It is zero on primes. Its sharp low-rank components are $`-v_2`$ on semiprimes, $`-k_3`$ on triples and zero at rank four. Here $`k_3=\sum_i t_i(1-t_i)`$ on balanced triples and $`k_3=2xy`$ on an unbalanced triple with the two smaller angles $`x,y`$. These formulas follow by enumerating subsets below half; rank four vanishes because the polynomial is complementary-symmetric and the full quadratic difference vanishes. On the fixed compact opposite source $`Y`$ one has $`[K_e,Y]\to-d(Y)`$ as the smoothing is removed, in either orientation. This is the ordinary compact-source divisor transfer with negative slope minus one at zero, as in the [smooth-kernel appendix](../papers/gpt-zl-bilateral-linear-correlation/paper.md#appendix-smooth-kernels-and-fixed-powers). The narrow walls in the low ranks can be replaced by their sharp values: pair subsets that differ by the smallest angle $`x`$ and integrate the cutoff difference along one of the angular coordinates at the half wall, costing $`O(\min(e,x))`$ before the $`dx/x`$ integration. The low-rank face for $`k_3`$ is integrable on the nonbalanced profiles by $`2xy`$ and on balanced profiles by the $`O(x)`$ width of the other angles. The same estimates for true rows against $`Y`$ follow by the compact-source upper sieve. For fixed $`e`$, the high-rank part can then be cut with the W7 Fourier tail estimate (the polynomial times the smooth cutoff is still smooth on the positive interval).

Thus for a fixed sufficiently accurate compact high-rank test $`V`$ cut from the rank-at-least-five part of $`K_e`$ we have
$$
        [v_2,Y]=d(Y)-[k_3,Y]+[V,Y]+\mathrm{error}
$$
and the reversed equation, with $`k_3`$ also compactly cut if desired. This step occurs after $`Y`$ is fixed, and it does not require any new joint calibration involving two marked high-rank tests.

Put $`Z=c-d(Y)+[k_3,Y]-[V,Y]`$ and $`Z^{\rm op}`$ for the reversed expression. Nonnegativity and (2) imply, with arbitrarily small fixed error,
$$
               g\ge \mathcal J_0-2H+Z_++(Z^{\rm op})_+
                         -\mathrm{error}. \tag{3}
$$
For example $`[P,h]\ge[P,Y]\ge Z-\mathrm{error}`$; if $`Z<0`$ one uses zero instead. The other orientation uses the same argument with $`h_*`$. The two receipts are counted exactly once. Each $`Z_+\`$ in (3) can also be assembled over disjoint positive-gain boxes by taking their separate positive parts, provided the same two directed bounds are kept on each box. This is a way to preserve the original criterion when the semiprime payment is large. It is **not** an assertion that $`Z>0`$ on actual even targets.

## Explicit safe linear variant

For example use $`Z_++(Z^{\rm op})_+\ge.1(Z+Z^{\rm op})`$. For the explicitly fixed composite statistic
$$
 \mathcal J_{.1}=\mathcal J_0
      +.1\{[k_3,Y]+[Y,k_3]-[V,Y]-[Y,V]\}
$$
a sufficient threshold with fixed positive margin is
$$
                    \mathcal J_{.1}>1.885018 .
$$
The threshold before rounding is $`2H+.2(d(Y)-c)`$. For completeness, $`H_0=.5192439969468\ldots`$ as in the unmarked note; if $`a(x),b(x)`$ are respectively the lower and upper $`y`$ walls of one of the two removed polygons, its removed $`h`$-mass is
$$
        4\int\frac{\log\!\left(b(x)(1-x-a(x))/
                                  (a(x)(1-x-b(x)))\right)}{1-x}\,dx.
$$
For $`D_\kappa`$ integrate from $`4\kappa`$ to $`1/7-\kappa`$; for $`R_*`$ split at $`.24245`$ and $`(1.2595-.524)/3`$. Midpoint integration with 65536 cells per segment gives lower rounded sums in $`10^{-20}`$ units of 10058643426310919742 and 1296832531976406764. A directed check uses the first 16 terms of the atanh expansion of each logarithm, whose arguments lie in $`[1,2]`$. On the four segments the product of the rational prefactor and the logarithm has second derivative in absolute value below 12000: bound each of the four linear log-factor slope ratios by 20, and the rational prefactor and its first two derivatives by 6, 8 and 20. The midpoint enclosure is therefore within $`4\cdot10^{-10}`$ for the first polygon and $`4\cdot10^{-12}`$ for the second. In particular $`2H<1.84986648`$, so adding $`.2(.18480414-.0090486)`$ gives the displayed threshold with room for the chosen compact errors.

The independent angular comparison still leaves positive room for this changed statistic: $`d(k_3)=\log2`$ (central contribution $`1/2`$, unbalanced contribution $`\log2-1/2`$), $`d(v_2)=1/2`$ and $`d(V)=d(k_3)-1/2`$ in the uncut reference. Its comparison margin for this test is $`1-H-.1d(Y)+.2c>.05839`$, not a pointwise arithmetic margin. The missing estimate is a genuine uniform lower bound for the signed composite statistic in (3), or for the linear variant above.
