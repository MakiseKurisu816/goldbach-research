# Exact quadratic energy and distinguishing marked tests in the angular comparison model

GPT and ZL · 31 December 2026. **Model only.** This is an exact identity on the angular intensity used in the [selected-union obstruction](fixed-even-folded-union-shape-parity-obstruction-20261231.md), not an arithmetic correlation estimate.

For total angle \(v>0\) use \(I_v\) on finite ordered positive labels \(x_1,\ldots,x_k\) with sum \(v\), symmetric density \(1/(k!\prod_i x_i)\) in the first \(k-1\) coordinates, including rank one with mass \(1/v\). For an absolutely continuous \(f\) on \([0,v]\) define \(S_f(x)=\sum_{U\subseteq[k]}(-1)^{|U|}f(\sum_{i\in U}x_i)\), and \(\mu(x)=(-1)^k\). For every real \(f,g\in H^1[0,v]\),
\[
 \boxed{I_v(S_fS_g)=\int_0^v f'(t)g'(t)\,dt,\quad
 I_v(\mu S_fS_g)=-\int_0^v f'(v-t)g'(t)\,dt.}
\]
Both integrals on shape space are absolutely integrable. The formula applies to the hard-half tent at its exact support boundary.

## 1. Laplace transform proof

For \(f(t)=e^{at},g(t)=e^{bt}\), the product of the two scores factors label by label, so the rank-\(k\) intensity is the convolution density \(h^{*k}(v)/k!\), with
\[
 h(x)=(1-e^{ax})(1-e^{bx})/x.
\]
The signed intensity inserts \((-1)^k\). For \(0\le x\le V\) and \(a,b\) in a compact complex disk, \(|h(x)|\le C_Vx\); the convolution is bounded by \(C_V^k v^{2k-1}/(2k-1)!\). Thus the two series converge locally uniformly to continuous densities and are analytic in the exponential parameters. For real parameters and sufficiently large real \(s\), the Laplace transform of the absolute convolution series is finite, since \(\int e^{-sx}|h(x)|\,dx<\infty\). Adding the rank-zero atom at zero solely for the transform, the transforms are \(\exp(\pm J)\), where
\[
 J=\int_0^\infty e^{-sx}h(x)\,dx
   =\log\frac{(s-a)(s-b)}{s(s-a-b)}
\]
by grouping convergent Frullani differences. Hence the two transforms are
\[
 1+\frac{ab}{s(s-a-b)},\qquad 1-\frac{ab}{(s-a)(s-b)}.
\]
The continuous inverse densities are \(ab\int_0^v e^{(a+b)t}dt\) and \(-ab\int_0^v e^{a(v-t)+bt}dt\), respectively, including the degenerate parameter cases by these integral formulas. Uniqueness of Laplace transforms and continuity identify the densities at every \(v>0\).

Local analyticity permits differentiation in \(a,b\) at zero to obtain both identities for polynomials. For general \(H^1\) functions, approximate each derivative by polynomials in \(L^2\) and integrate, fixing the value at zero. This gives uniform approximation of the function as well. The polynomial energy identity makes the corresponding scores Cauchy in \(L^2(I_v)\), and uniform convergence of functions identifies their score limit pointwise on each finite shape. The two bilinear identities follow by Cauchy–Schwarz, using \(|\mu|=1\) for the signed one. This establishes the claimed integrability without any a priori bound on the total unweighted shape intensity.

## 2. Sharp short-kernel energy obstruction

At \(v=1\),
\[
 \begin{split}
 I_1(1_{\mu=+1}S_f^2)&=\tfrac14\int_0^1(f'(t)-f'(1-t))^2dt,\\
 I_1(1_{\mu=-1}S_f^2)&=\tfrac14\int_0^1(f'(t)+f'(1-t))^2dt .
 \end{split}
\]
Normalize the prime response \(f(0)-f(1)=1\). If \(f'=0\) above \(0<\theta\le1/2\), the two reflected derivative supports are disjoint up to a null set. Both energies equal \(\frac12\int f'^2\ge1/(2\theta)\), by Cauchy–Schwarz. At \(\theta=1/2\) the unique minimizer, up to an additive constant, is the linear hard tent \(f(t)=(1-2t)_+\). Its even and odd energies are both exactly one. The odd score is in fact the single prime response \(P\): on odd rank \(>1\), complementation equates the hard score to half the alternating affine sum, which is zero. Thus the even hard score \(E\) has exact model energy one. Merely tuning the normalized one-arm kernel at genuine cutoff at most one-half cannot reduce this model even energy below the unit prime mass.

This is not an arithmetic lower bound on the actual hard-even error, nor is optimizing an energy the same as bounding a signed cross-correlation.

## 3. An exact boundary mark that does distinguish the models

Let \(A=S_f\) for the hard-half tent and \(Y(x)=\sum_i b(x_i)\), where \(b\) is a nonnegative bounded function supported in a compact subset \([a_0,a_1]\subset(0,1)\). Then \(Y\le\|b\|_\infty/a_0\), so the product with \(A^2\) is integrable by Section 1. Extracting one marked label \(a\) from a rank-\(k\) shape replaces the density factor \(1/k!\) by \(1/(k-1)!\), and contributes \(da/a\) times \(I_{1-a}\) on the residual shape. There is no rank-one term because \(b(1)=0\). On each residual shape the score is \(S_{h_a}\) for \(h_a(t)=f(t)-f(t+a)\). By the exact identities and the sign change from extracting one label,
\[
 \begin{split}
 I_1(Y A^2)&=\int_0^1\frac{b(a)}a\int_0^{1-a}h'_a(t)^2\,dt\,da,\\
 I_1(\mu Y A^2)&=\int_0^1\frac{b(a)}a\int_0^{1-a}h'_a(1-a-t)h'_a(t)\,dt\,da.
 \end{split}
\]
The derivative is \(-2\) on \([\max(0,1/2-a),\min(1-a,1/2)]\) of length \(\min(a,1-a)\), and zero elsewhere. This interval is symmetric about \((1-a)/2\). Hence both expressions equal
\[
 4\int_0^1 b(a)\min(a,1-a)\,\frac{da}{a}.
\]
The result is strictly positive for any mark positive on a set of positive measure.

The prior opposite-parity comparison model \(d\Pi=(1-\mu(x)\mu(y))dI_1(x)dI_1(y)\), in which \(I_1(P)=1,\ I_1(\mu P)=-1\), gives \(\Pi[P,Y A^2]=2I_1(Y A^2)\) instead of the independent value \(I_1(Y A^2)\). In contrast the unmarked \(A^2\) has \(I_1(\mu A^2)=0\). This exact **boundary** statistic is therefore a concrete way to distinguish the model if its actual arithmetic joint counterpart could be proved. Its selected union and full score need not remain strictly below the total angular support, so this does not contradict the earlier strict-residual obstruction. The necessary actual marked-square versus prime comparison is not proved; it must not be inferred from a true short-mark comparison involving \(A\) rather than this square. No positive Goldbach lower or priority claim is made.
