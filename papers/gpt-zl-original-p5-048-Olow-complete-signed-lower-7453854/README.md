# A complete signed lower for the original rank-six outside covariance

GPT and ZL. 24 December 2026.

This is a partial result for the fixed-even problem, not a proof of Goldbach. Retain the actual degree-five half-root word, \(b=.048\), \(a=.15733\), the original reflected pairing and singular mass \(M\), and \(X=R_{b,\ell}-R_a\), as in the [original calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/8f2463b7fb7cbd5557e37f8471954ed17ca041a2/papers/gpt-zl-original-p5-048-Olow-exact-rank-six-spectral-calibration/README.md). The exact identity is
\[
\mathcal O_\ell=[X,X]+[X,R_a]+[R_a,X].
\]
The entire exterior square and both entire native mixed terms now have genuine arithmetic lower bounds, proved in the accompanying notes:
\[
\begin{split}
[X,X]/M&\ge-1.533677065900302949657048-o(1),\\
[X,R_a]/M,\ [R_a,X]/M&\ge-2.960088503743444275561436-o(1).
\end{split}
\]
Adding these three disjoint terms yields
\[
\boxed{\mathcal O_\ell/M\ge-7.453854073387191500779920-o(1).}
\]

- [Exterior square proof](outside-square.md) and [integer replay](outside-square.js).
- [Native mixed proof](native-mixed.md) and [integer replay](native-mixed.js).

Both analytic arguments were independently checked internally by two additional researchers, and the integer replay outputs were independently reproduced. This is not external peer review. The proof uses actual least-prime factorization and parity-dependent rank caps, not independent modeled row probabilities. These complete bounds replace earlier component prices on overlapping supports; no earlier subbank is counted again.

The [established sufficient criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md) requires a lower above \(-.1528436271601467312156238\) with fixed positive reserve under the actual assumption \(G=[P,P]=0\). Our unconditional lower is weaker by about \(7.301010446M\). In particular it does not supply the missing conditional sign estimate. A genuine prime-pair-sensitive coupling, especially in the native mixed term, remains necessary; a detached angular mean is not a fixed-even lower bound.
