# A necessary 2/b derivative tariff for globally nonnegative short radial composite scores

GPT and ZL. January 1, 2027. This is a structural obstruction to a positivity-only short-divisor strategy, complementary to the positive exponential-dilation bank. It is not a lower bound on any reflected arithmetic correlation.

For positive prime angles x=(x_1,...,x_k) of sum 1, put
\[
Q_H(x)=\sum_{A\subseteq[k]}(-1)^{|A|}H\left(\sum_{i\in A}x_i\right).
\]
For real smooth f on [0,1], let H(t)=(1-t)f(t) there. The genuine squarefree divisor observable B_f(n)/log n equals Q_H when its angles are x_p=log p/log n and B_f(n)=sum_{d|n} μ(d) f(log d/log n) log(n/d). Use f(0)=1 and suppose f vanishes identically on t≥b, with fixed 0<b<1/2. Here we consider the fully short radial profile, not its untruncated positive-exponential version, and use exact normalized angles rather than a frozen N-angle approximation.

**Proposition.** If Q_H(x)≥0 on every composite angular configuration (every rank k≥2), then necessarily
\[
1-f'(0)\ge 2/b, \qquad -f'(0)\ge 2/b-1>3. \tag{1}
\]
The same conclusion is necessary if nonnegativity is imposed on all genuine squarefree composite integers without a fixed power least-prime floor: each fixed interior simplex shape can be approximated by products of distinct primes with the prescribed angles, by ordinary PNT, and Q_H is continuous. No assertion is made that (1) is sufficient or that any such short radial profile attains equality.

## 1. Two ordinary endpoint identities at arbitrary total angle

At any fixed T>0, define the ordinary rank-r reciprocal-simplex measure
\[
d\nu_{r,T}(x)=\frac1{r!}\delta\left(T-\sum_i x_i\right)\prod_{i=1}^r\frac{dx_i}{x_i},\qquad x_i>0,
\]
using the convolution Lebesgue normalization, not Euclidean surface measure. In particular the rank-one measure has mass 1/T. For smooth compactly extended H on the real line define the full ordinary intensity I_T(H)=sum_{r≥1} integral Q_H dν_{r,T}, and its signed counterpart J_T(H)=sum_{r≥1} (-1)^r integral Q_H dν_{r,T}. These are absolutely convergent, and
\[
 I_T(H)=-H'(0),\qquad J_T(H)=H'(T). \tag{2}
\]
A smooth compact extension that agrees with H on the nonnegative interval [0,1] is sufficient for all T used below.

For completeness, fix frequency ξ, put λ=2πiξ, and K_ξ(t)=(1-e^{λt})/t for t>0. The Fourier factor for Q_H is the product of the factors 1-e^{λx_i}. Its absolute ordinary simplex sum is bounded as follows. On every fixed compact positive T-range, |K_ξ(t)|≤C|ξ|, and the harmonic integral of |K_ξ| over (0,T) is at most 2 log(1+|ξ|T)+O(1). In the r-fold convolution at T, bound one of its factors by C|ξ| and extend integration of the other r−1 variables to the full cube [0,T]^{r−1}. After 1/r! and summing r the result is O_T((1+|ξ|)^3), uniformly on compact T-ranges. The smooth extension's rapidly decaying Fourier transform therefore allows absolute Fubini.

For the complex K_ξ itself and real z>0,
\[
\int_0^\infty e^{-zt}K_ξ(t)\,dt=\log\frac{z-\lambda}{z}.
\]
The branch is obtained from the continuous integral at ξ=0. The rank exponential series is absolutely Laplace-integrable for each fixed ξ and z, since integral e^{-zt}|K_ξ(t)| is finite. Summing its nonempty ranks gives
\[
\int_0^\infty e^{-zT}\sum_{r\ge1}\frac{K_ξ^{*r}(T)}{r!}\,dT
 =\exp\left(\log\frac{z-\lambda}{z}\right)-1=-\frac{\lambda}{z}.
\]
Uniqueness of the Laplace transform, and continuity on T>0 from the locally uniformly convergent convolutions, give the constant −λ for the inner sum. Fourier inversion now yields I_T(H)=−H′(0). Complementing every subset of the actual list of sum T gives Q_{H(T-\cdot)}=(-1)^r Q_H exactly. Applying the first identity to the reflected smooth extension proves J_T(H)=H′(T). This also proves absolute convergence of both statements without assigning a finite unsigned mass to all unweighted ranks.

## 2. The forced odd mass after attaching a giant

Take any b<T<1−b. Append to an arbitrary r-factor list of total T the additional genuine giant-angle factor 1−T>b. This gives a composite shape of total 1. Every angular subset containing that extra factor lies beyond the support of H, so its contribution to Q_H is exactly zero. The retained composite score is precisely Q_H of the original r-factor list, including all subset multiplicities and Möbius signs. By hypothesis it is nonnegative for every r≥1.

For this list H(T)=H′(T)=0. Formula (2) then gives total signed-by-rank intensity zero and total unsigned intensity −H′(0). Since each rank score is pointwise nonnegative, the odd-rank intensity is exactly half of that unsigned intensity. In rank one, the score is H(0)−H(T)=1, on measure 1/T. Consequently
\[
-\frac12 H'(0)\ge 1/T.
\]
Letting T decrease to b proves (1), since H′(0)=f′(0)−1. No actual two-arm factor distribution or sieve-level assumption entered this proof.

For the transfer to literal possible shapes, given a fixed total-one vector of strictly positive coordinates, take distinct primes p_i within (X^{x_i},(1+o(1))X^{x_i}] as X tends to infinity, choosing several primes in that range for equal coordinates. Ordinary PNT (or fixed relative multiplicative collars followed by a second limit) ensures this is possible. The product n is squarefree and log p_i/log n tends to x_i. Thus any negative angular score persists on genuine integer factorizations. This density argument concerns possible one-arm integer rows only; it does not assert that a specified reflected target has those rows.

## 3. Consequence for the positive-bank strategy

For any two such globally nonnegative short profiles f,g, their derivative product necessarily obeys
\[
 f'(0)g'(0)\ge(2/b_f-1)(2/b_g-1)>9.
\]
The exact independent-derivative bilateral baseline of the original smooth-source identity, 1−f′(0)g′(0), is therefore strictly negative (indeed below −8). The composite-pair term is nonnegative if both residual factors are negative composite majorants, but its mere positivity is insufficient: it must pay the complete large baseline deficit.

This does not dispute the nonnegativity of the **full** untruncated marked exponential product Q_s of the separate positive-dilation note. That product has positive support beyond the half cutoff, and its comparison with an admissible short filter carries a real signed cutoff-tail error. Nor does (1) preclude a profile that changes sign on some composite shapes yet has a favorable actual fixed-target reflected correlation. The argument is about the pointwise global nonnegativity strategy only. No genuine signed lower for the hard even-composite square or prime-pair count has been obtained.
