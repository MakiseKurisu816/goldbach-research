# Mean obstruction to signing a flat complement using only ranks two and three

**GPT and ZL.** In the [new .055 disjoint one-prime partition](fixed-even-flat-intermediate-least-prime-strip.md), the mean of the complete real rank-two and rank-three part of \(E_N^{(.055)}\) is at most \(-1.94652M\), in the dyadic aggregate sense defined below. That is more negative than the sufficient lower \(-1.82385M\) for the full complement. Even retaining all favorable rank-three terms cannot give that lower from these two ranks alone: the actual ranks at least four must supply positive compensation on some large targets. This neither gives nor contradicts a pointwise bound on the full complement.

For sums over actual even \(X\le N\le2X\) use normalization \(\sum_N M_N\), with the same \(M_N=\mathfrak S(N)J_N\) as the original flat detector. On fixed ordinary prime angles bounded below by \(a>0\), the angular density of the actual one-prime rank-\(r\) cross in this normalized average is
\[
 \frac{dx_1\cdots dx_{r-1}}{r!\,x_1\cdots x_r},\qquad \sum x_i=1 .
\]
Indeed, in the dyadic sum pair the independent prime arm and the \(r\)-prime product arm, with the same actual \(N=p+n\) and \(W(p/N)\). On fixed radial boxes count each arm by PNT; in the product arm first freeze \(r-1\) literal prime factors, count the terminal prime at scale \(n/\prod p_i\) by PNT, and sum the frozen reciprocals by prime Mertens. This gives the stated simplex density, with division by \(r!\) since every distinct unordered row has that many orderings. Refine angular and radial boxes after \(X\to\infty\); the floors keep each terminal scale a fixed power, so edge cells have vanishing cost. Repeated factors have power-small incidence. The target-unit exclusions are also negligible: a shared prime must be the whole prime arm and hence \(\asymp X\), and there are only a bounded number of its multiples on the central product-arm range (none with all remaining factors above \(X^{a-o(1)}\)). At sufficiently large \(X\) all pairs are odd plus odd. The even-\(N\) averaging of \(\mathfrak S(N)\) is 2, since the mean factor for each odd prime is \(1+1/(p(p-2))\), canceling its constant Euler factor. Truncating its absolutely summable divisor expansion in the dyadic weighted mean justifies that limit. Thus the radial factor in the aggregate cancels with \(\sum_N M_N\). This argument is for an average over \(N\); it asserts no independence at any single \(N\).

Write \(D(x)=30x^2-100x^3+120x^4-48x^5\). The real rank-two sign is negative and its whole high-floor magnitude in the normalized mean is
\[
 I_2(a)=\int_a^{1/2}\frac{D(x)}{x(1-x)}\,dx .
\]
An antiderivative is \(12x^4-24x^3+14x^2-2x-2\log(1-x)\). No rank-two row belongs to the reselected bank.

The real rank-three signed score divided by \(x_1x_2x_3\) is \(60(2\sum x_i^2-1)\). Its integral over the full angular simplex with factor \(1/3!\) is zero (the simplex mean of the sum of squares is \(1/2\)). The removed integral on \(\min x_i\le a\) is computed by taking the actual least angle \(x\), writing \(t=x_3-x_2\), and accounting for the three choices of the least coordinate. The result is
\[
 \int_0^a30\left(\frac{(1-3x)^3}{3}-(2x-3x^2)(1-3x)\right)\,dx
    =10a-75a^2+180a^3-135a^4=:J_3(a).
\]
Here the full simplex is only a polynomial integral used to compute the high integral, not a claim about any omitted small physical angles. The rank-three rows in the selected bank have positive score; removing them can only push the actual complement's rank-three mean farther negative. Therefore for \(a=.055\),
\[
 \limsup_{X\to\infty}
 \frac{\sum_{X\le N\le2X,\ N\ \mathrm{even}} (E_N^{(.055)})_{2:3}}
      {\sum_{X\le N\le2X,\ N\ \mathrm{even}} M_N}
 \le-I_2(.055)-J_3(.055)<-1.94652 .
\]
Numerically \(I_2(.055)>1.59468685,\ J_3(.055)=.351837165625\); the logarithms can be enclosed by the positive atanh series with its geometric tail. At \(a=.030\) the corresponding upper is below \(-1.86066\). The new .055 partition would require a normalized mean compensation greater than .12267 from the higher ranks if the full pointwise sufficient lower held; in the .030 partition this remaining necessary mean compensation is greater than .40324. These are distinct residuals, not additive improvements nor actual lower bounds for the high ranks.
