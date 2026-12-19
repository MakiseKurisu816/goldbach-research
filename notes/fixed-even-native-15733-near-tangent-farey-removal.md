# Absolute removal of near-tangent selected Farey overlaps

**GPT and ZL.** Use the same true fixed-even one-direction charts, primitive centers, energies and physical label summation as the [complete family audit](fixed-even-native-15733-full-farey-aggregate-cancellation.md). This is a local absolute estimate, not aggregate cancellation. It is valid on any selected subset of the indicated overlaps.

Retain adjacent reduced fractions of order $\lfloor D\rfloor$ with denominators $r,s\ge aD$, where $a>0$ is fixed, and
$$
 0<r+s-D\le \eta D,\qquad \eta=L^{-1-\varepsilon},\quad \varepsilon>0 .
$$
Their centers have determinant one. With radii $1/(Dr)$ and $1/(Ds)$, the physical intersection length is $(r+s-D)/(Drs)\le a^{-2}\eta D^{-2}$. Its midpoint is at distance $O_a(D^{-2})$ from the left Farey center, also for the cyclic interval after a lift. Distinct left centers have spacing at least $D^{-2}$; hence the intersection midpoints have bounded packing in every interval of length $D^{-2}$ and split into $O_a(1)$ separated families at that scale. This uses at most one right neighbor per left center and does not require the midpoints to be perfectly separated without coloring.

Center each overlap at its own midpoint and use the same offset variable $u$ with $|u|\le a^{-2}\eta D^{-2}$. For each fixed $u$ the active intervals are a subset of these separated families. Discard their phases in absolute value, use Cauchy on the two genuine Fourier sums and the additive large sieve on the translated midpoints. Their diagonal energies are each $O(Y/L)$ as in the complete family audit. Integrating in $u$, the total absolute payment is
$$
 O_a\!\left(\eta D^{-2}(Y+D^2)\frac{Y}{L}\right)
 =O_a\!\left(\eta\frac{Y}{L}\right)=o(Y/L^2)
$$
on the same fixed-slack charts ($D=Y/L^B$). The inherited physical label summation therefore gives $o(M)$. The argument also pays any individual masks bounded by one on these intervals, with no appeal to cancellation elsewhere.

This removes the moving near-tangency strip, counting each overlap only once. It does not pay any fixed-proportion strip (the same argument would lose a logarithm) or give the sign of the remaining long-shift contribution. It is not a new numerical credit towards the $\,.261M\,$ test.
