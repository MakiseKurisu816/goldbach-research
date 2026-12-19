# Full Farey family: aggregate cancellation is not a selected-band bound

**GPT and ZL.** Work on the genuine one-direction fixed-even chart of the [principal-completion note](fixed-even-native-15733-farey-principal-completion.md), with the same physical labels and fixed slack for terminal BV, original signs, actual \(T(h)\), and \(R_m=T(0)-\mathfrak S(N)F(0)\). This result uses the **entire** Farey family. It does not bound the nonprincipal part of a selected top band. Estimates are after the same physical frozen-label summation; statements to adjustable accuracy mean an arbitrarily small fixed multiple of \(M\), plus \(o(M)\).

Let \(Y=N/m\), \(Q=L^B\), and \(D=Y/Q\). Give each reduced fraction of order \(\lfloor D\rfloor\) radius \(1/(Dr)\). Consecutive Farey denominators \(r,s\) satisfy \(r+s>D\), so their radii sum to at least their determinant-one distance. Thus the union is the whole circle, including the cyclic cell at zero. Any positive overlap forces determinant one and hence consecutive Farey centers, as in the [interval proof](fixed-even-native-15733-overlapping-farey-correction.md). There is no triple overlap. Its length
\[
 \frac{r+s-D}{Drs}\le D^{-2}
\]
follows from \((D-r)(D-s)\ge0\). The sum of individual arc lengths tends to \(2/\zeta(2)\), by the average of \(\varphi(r)/r\). The full overlap indicator has limiting integral \(2/\zeta(2)-1\).

## Multiplicity sum of the genuine correlations

For \(r\le QL^2\), use both original genuine log-modulus principal comparisons on the full reduced numerator families, now at offset \(|Y\beta|\le Q/r\). The opposite error is paid by the same weighted maximal BV at \(mr\) and the original terminal slack; all derivative costs are fixed powers of \(L\). If \(r\le\sqrt Q\), the radial window contains \(|Y\beta|\le\sqrt Q\), so the genuine radial BV decay pays the omitted tail. Above \(\sqrt Q\) use the usual Rankin tail of \(\mu(r)^2|c_r(N)|/\varphi(r)^2\), after summing the **complete** numerators; the frequency integral is bounded uniformly even when clipped at \(Q/r\). Restoring the full principal therefore gives \(\mathfrak S(N)F(0)\) with the same adjustable error. For \(QL^2<r\le \delta D\), where \(0<\delta<1/2\) is fixed, the original identical-offset large sieve gives \(O(\delta Y/L^2+Y/L^3)\) per chart: sum the dyadic bound \(O((Q/L)(Y/r+r))\). Over the original genuine frozen harmonics this is \(O(\delta M)+o(M)\), with an implied constant independent of \(\delta\).

For \(\delta D<r\le D\), use the fixed-interval [complete-individual reproduction](fixed-even-native-15733-top-dyad-signed-reproduction.md) and its multiplicity extension in the [exact Farey correction](fixed-even-native-15733-overlapping-farey-correction.md). No disjointness is required for that part of the Ramanujan/progression proof; here it is applied to the sum with multiplicity, not to the union. The terminal BV margins, largest actual marked arithmetic moduli, and genuine weights are unchanged. It gives \(2(1-\delta)R_m/\zeta(2)\) to adjustable accuracy. As \(|R_m|\) has a genuine absolute \(M\)-scale bound after the frozen-label summation (the two-root upper bounds \(T(0)\), and the true principal has the same scale), replacing \(1-\delta\) by one costs \(O(\delta M)\). First choose \(\delta\) for a desired fixed error, then the fixed logarithmic parameters for that \(\delta\); no reproduction estimate uniform down to a moving endpoint is needed.

The actual integral of the physical union is exactly \(T(0)\), by complete Fourier orthogonality. Subtracting it from the just-computed sum of individual arcs gives the signed full pair-overlap integral
\[
 \left(\frac2{\zeta(2)}-1\right) R_m
\]
to the same accuracy. This is a genuine fixed-target aggregate identity, not a claim that the physical overlap is small.

## The same coefficient is already the principal completion mode

Overlap pairs with one \(r\le QL^2\) have total measure \(O((QL^2)^2/D^2)\), since each of these centers has at most two neighbors and each pair length is \(O(D^{-2})\). Even the trivial product bound costs only log powers per chart. Pairs with smaller denominator between \(QL^2\) and \(\delta D\) lie in the middle individual arcs and cost \(O(\delta M)+o(M)\) as above. Thus only pairs with both denominators \(>\delta D\) need to be completed. On this fixed band the exact midpoint/interpolation proof and the denominator completion apply as in the [selected-band formula](fixed-even-native-15733-farey-principal-completion.md); none of the errors there needs to be uniform as \(\delta\downarrow0\).

On the allowed band the continuous weight of the zero mode is \(W_\delta(x)=\int_{\max(\delta,1-x)}^1 ((x+y-1)(1+x-y)/(xy))\,dy\), for \(x>\delta\). It is of bounded variation for fixed \(\delta\), so the established weighted reproduction applies with denominator weight \(W_\delta/2\). The full-family weight is
\[
 W(x)=\int_{1-x}^1\frac{(x+y-1)(1+x-y)}{xy}\,dy
     =1+\frac{x}{2}+\frac{1-x^2}{x}\log(1-x).
\]
It is of bounded variation, \(W(x)=O(x^2)\) near zero, and has a finite endpoint at one. The nonnegative geometric integrand is bounded on the triangle \(x+y>1\); hence \(\int_\delta^1 W_\delta\to\int_0^1 W\), with error \(O(\delta)\). This step compares the scalar multipliers **after** the two fixed-band arithmetic payments, not signed integrals on an unproved deleted strip.

The principal completion multiplier is \(\zeta(2)^{-1}\int_0^1 W(x)\,dx\). By symmetrizing the weight in \(x,y\), this is the geometric pair-overlap area (the elementary coprime Riemann sum, with the summable \(d^{-2}\) tail). It equals \(2/\zeta(2)-1\) by the full geometric coverage above. Therefore the nonprincipal contribution cancels **in aggregate across the entire family**, to adjustable accuracy. For example, the selected \((D/2,D]\)-by-\((D/2,D]\) contribution must be balanced by the complementary mixed region, not individually negligible. 
There is a separate absolute payment for overlaps touching a denominator as high as \(R=D/L^{1/2+\eta}\), fixed \(\eta>0\). Each such interval lies within \(D^{-2}\) of one of the endpoints \(a/r\pm1/(Dr)\) of the smaller-denominator arc. For each fixed endpoint sign, these shifted centers for distinct reduced \(a/r\) with \(r\le R\) remain at least \((1-R/D)/R^2\) apart: their difference has determinant numerator, an integer of magnitude at least one, plus or minus \((s-r)/D\). Integrate the identical short offsets around them and apply additive large sieve and Cauchy with the actual two diagonal energies \(O(Y/L)\). The absolute cost is
\[
 O\!\left(\frac{Y+R^2}{D^2}\frac{Y}{L}\right)
 =O(Q^2/L)+O(Y/L^{2+2\eta}),
\]
negligible after the original literal-label summation. This pays **intersections**, not individual arcs with these denominators. It does not move the cutoff of the individual-arc reproduction proof for free.

The actual large shifts for a selected region are still uncontrolled. This is an exact constraint on any future signed analysis, not an additional \(.261M\) credit or proof of \(1+1\).
