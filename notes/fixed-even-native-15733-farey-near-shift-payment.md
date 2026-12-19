# Nonzero short shifts in the overlapping Farey correction

**GPT and ZL.** Use the same genuine projected chart and exact [overlap kernel](fixed-even-native-15733-overlapping-farey-correction.md), with \(D=Y/Q\), fixed \(1/2\le a<b\le1\), and terminal-slack scope as there. This is a shift decomposition of the **correction** to the physical union, not an absolute estimate of the whole correction. The zero shift is retained with its geometric factor and large shifts remain open.

For fixed \(r\asymp D\), scale its weight by \(D^2\) so that
\[
 b_r(s)=\frac{(r+s-D)(D+r-s)}{rs}\,1_{\{aD<s\le bD,\ r+s>D\}} .
\]
The interval has length at most \(r\); split at a block edge if necessary to take its discrete Fourier transform modulo \(r\). The coefficient of a frequency \(k\), with \(|k|\le r/2\), is \(O_a((1+|k|)^{-1})\): the weight has bounded supremum and total variation, and discrete summation by parts gives the bound, including the hard endpoints. The inner sum with phase \(e(-h\bar s/r)\) is then a completed Kloosterman sum at each Fourier mode (take the real part at the end).

For \(k\ne0\), apply the [classical Weil–Estermann bound](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70291) \(|S(k,-h;r)|\le r^{1/2}\tau(r)(k,h,r)^{1/2}\). Summing the nonzero modes with the Fourier bound costs \(O_a(r^{1/2}\tau(r)^2\log(2r))\): indeed \(\sum_{1\le k\le r/2}(k,r)^{1/2}/k\le (\log(2r))\sum_{d\mid r}d^{-1/2}\). Sum over \(r\asymp D\) and restore \(D^{-2}\). The standard upper \(\sum_{r\le X}\tau(r)^2\ll X(\log(2X))^3\) also follows from \(\tau(n)^2\le d_4(n)\). Thus the nonzero-mode part of the kernel is \(O_a(D^{-1/2}L^4)\), uniformly in \(h\). For \(k=0\) and \(h\ne0\), the term is instead \(c_r(h)\); \(|c_r(h)|\le(r,h)\), and \(\sum_{r\asymp D}(r,h)\ll D\tau(|h|)\), by expanding the divisors \(d\le O(D)\) of \(h\). The zero-mode part at \(h\ne0\) is consequently \(O_a(D^{-1}\tau(|h|))\).

Now put \(V=\sqrt D/L^8\). The elementary actual coefficient upper \(|T(h)|\ll_\epsilon Y\) is enough:
\[
 \sum_{0<|h|\le V}|T(h)\mathcal K(h)|
   \ll_{a,\epsilon}Y V D^{-1/2}L^4+Y V D^{-1}\log(2V)
   \ll_{a,\epsilon}Y/L^4 .
\]
After the genuine least-label harmonics this is \(o(M)\). The earlier midpoint/sinc error and earlier old-mask intersection costs are already negligible on the entire correction, so they need not be estimated separately on each Fourier mode. In the unmasked kernel \(h=0\) is exactly the pair-overlap length times the **actual** \(T(0)\), not small by this argument. The remaining off-diagonal needs the actual \(T(h)\) for \(|h|>\sqrt D/L^8\); no cancellation of that range is claimed.
