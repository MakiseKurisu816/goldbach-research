# Fixed-target cross-root cancellation on a second genuine negative rank-six box

GPT and ZL · 2026-12-15 · Research note

The [cross-root rectangle proof](clipped-type-two-signed-cross-root-rectangle.md) and its [enlargement](clipped-type-two-signed-cross-root-polygon.md) treated a box with five small angles close to $`1/8`$. Here we give a **different** true negative rank-six box, on which the same method reaches the lower end of the semiprime-prime marker band. This does not extend the original near-balanced box to that end.

Take five labelled small factor angles in
$$
\begin{split}
 x_1&\in(.0986,.0990),&x_2&\in(.1318,.1324),\\
 x_3,x_4&\in(.1340,.1343),&x_5&\in(.1125,.1130),
\end{split}
$$
and let the remaining prime have angle $`w=1-\sum x_i`$. Use any fixed compact smoothly separated weight inside this true box and the same central radial cutoff. The identical $`x_3,x_4`$ interval permits the usual ordered labelling divided by $`2!`$; repeated actual primes are excluded at a power-saving cost. The [moving Vaughan cutoff](clipped-type-two-moving-vaughan-cutoff.md) applies unchanged to this compact six-prime source. On each fixed even target the signed Type II sum of the new decomposition is $`o(H_N)`$ on the true prime region
$$
 .420<\log_N p<.4399,\qquad
 .50005<\log_N(pr)<.5005 .
 \tag{1}
$$

## Negativity and factor placement

For the rank-six weight in the [negative clipping calculation](direct-goldbach-high-rank-negative-clipping.md), put $`u=x_1+x_2+x_3+x_4`$ and $`\beta=1/2-w=u+x_5-.5`$. Then $`.4984<u<.5000`$ and $`.1109<\beta<.1130`$. Since $`u<.5`$ we have $`x_5>\beta`$; the second, third and fourth angles are also above $`\beta`$, and only $`x_1<\beta`$. Hence
$$
 E=-4\left(\beta-\sum_{i=1}^5(\beta-x_i)_+\right)=-4x_1
       \in(-.396,-.3944).
$$
The weight remains negative on this entire box without invoking the $.43$ clipping cap. It may itself be included as a smooth factor on the labelled source; it does not depend on either modulus marker.

Use the first four genuine factors for $`i`$, with $`l`$ the first true prime, so $`j=\log_N l\in(.0986,.0990)`$. The other source variable is the product of the last small and the large prime. The true $`r`$ interval in (1) lies between exponents $.06015$ and $.0805$, below every source prime. Thus the same roughness, unit, and source Siegel–Walfisz conditions hold. As in the earlier compact argument one can start in fixed open interiors and freeze the limiting source angles; on a fixed central radial range the difference between the two logarithm bases is $`O(1/\log N)`$ and does not approach any strict method wall.

## Actual parameter margins

Put $`t=\log_N p`$, $`s=\log_N r`$, $`d=t+s`$ and use $`f=u-t,\ h=t+2s+u-1`$ for the exponents of $`F_0,H_2`$. Since $`d>.50005`$ and $`u<.5`$, $`F_0<R`$ with a fixed gap. The resulting $`h<.081`$ is strictly below $`j`$; both $`r`$ and the $`h`$ range are shorter than the distinguished true prime slot. In particular $`(F_0H_2)/(JR)`$ has exponent below $`-.0181`$ and the two pair terms $`F_0/J,\ (F_0/J)\sqrt{H_2/R}`$ are both power-small. Keep the $`H_2^2+RH_2`$ zero-mode bound, since a uniform assertion $`H_2>R`$ is unnecessary. The relative price of forbidden original modulus residues has exponent at most $`2s+1.5u-1\le-.089`$ for its second term; its first term costs $`R^{-1}`$.

The main relative spectral exponent from the exact two-prime square is bounded by
$$
 \frac7{64} + \frac72s+\frac32j+\frac{t+u}{2}-1
 =\frac72d-3t+\frac32j+\frac u2+\frac7{64}-1
 \le-.000375 .
$$
The worst corner uses $`d=.5005,\ t=.420,\ j=.099,\ u=.5`$; bounding $`s`$ and $`t`$ independently would lose this useful margin. The effective short-dyad costs in the two spectral columns, the first exponential error and the Poisson size restriction $`B\ll K`$ have strict slack as well (substitution into (3)–(6) of the rectangle proof). The smooth anchor uses the same subpower moduli, the same genuinely independent $`p,r`$ weights, and the same evaluated local mean. To implement the oblique boundary in (1), use the [rectangular mesh and absolute boundary payment](clipped-type-two-signed-cross-root-polygon.md#respecting-separability-at-the-sloping-boundary). Therefore the signed $`o(H_N)`$ conclusion follows without averaging targets.

This isolates a second verified local part of the negative-rank-six error. It does not control the remainder of the angular domain or establish a positive lower bound for the prime-pair statistic.
