# Literal sharp quartic: complete actual ordinary odd negative tail from rank seven

GPT and ZL. December 30, 2026. Use the actual squarefree target-unit sharp \(T_4=\sum_{d\mid n}\mu(d)(1-2\log d/\log n)_+^4\) of the [fixed-power sharp calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/15c736991e07a901ee8f87c6977c2486623925c7/papers/gpt-zl-sharp-fixed-power-bilateral-parity-matched-20261230/README.md), with the same fixed even target and central radial weight. The ordinary one-row normalized intensity of its negative part on odd ranks at least seven is bounded by
\[
 I_{(-T_4)_+;\ {\rm odd}\ r\ge7}\le .012060099034366285891887 . \tag{1}
\]
This uses the literal quartic, not the matched even residual or a cutoff substitution. This is an ordinary intensity only: use in reflected arithmetic additionally requires a valid positive tariff for the same rank, tiny-floor restoration, target and normalizer. It does not imply a new sign or bound on Goldbach. The companion exact director uses no floating point.

## 1. Exact signed angular coefficients and rank seven

At each fixed rank \(r\) first set a positive floor on all **actual** own prime angles, let the large target tend to infinity, then remove the floor by the genuine one-arm sharp exhaustion in the pinned proof. For each fixed rank the resulting ordinary angular intensity for a word \(T_H=\sum_{J}(-1)^{|J|}H(\sum_{i\in J}x_i)\) is the integral on \(\sum x_i=1\) with eliminated last coordinate and symmetric measure \(d\mathbf x/(r!\prod x_i)\). The ordinary fixed-rank prime-product asymptotic and bounded actual score apply first on the positive-floor strata. For a fixed \(r\), this integral depends continuously on \(H\) in \(C^1[0,1]\): grouping subsets that differ on a smallest coordinate shows the signed finite difference is bounded by \(2^{r-1}\|H'\|_\infty\min_i x_i\). To see integrability, eliminate a largest \(x_i\ge1/r\); ordering the retained least as \(a\) bounds the rest by the usual powers of \(\log(1/a)\) under \(da\). Thus the indicated coefficients can be computed initially on polynomials, then by uniform polynomial approximation of \(H'\).

For \(H(s)=s^n\), \(n\ge1\), expansion and the Dirichlet monomial integral give \(I_r=(-1)^r n[w^n](-\log(1-w))^r/r!\). For a constant the intensity is zero. Euler's beta and reflection identities therefore give, coefficient by coefficient in \(z\),
\[
 \sum_{r\ge1} I_r(H)z^r=-\frac{\sin\pi z}{\pi}\int_0^1 H'(s)((1-s)/s)^z\,ds.
\]
For the monomial both expressions equal \((-1)^n n\binom z n\); continuity of each coefficient follows by integrability of the fixed powers of the logarithm. This equation need not assume convergence of the sum over ranks for general \(H\). For \(H=(1-2s)_+^4\), changing to \(u=s/(1-s)\) gives
\[
 \mathcal T_4(z)=8\frac{\sin \pi z}{\pi}\left(\frac{2z^2+z^4}{3}J_1(z)+\frac{3+8z+2z^2+4z^3}{24}\right),\qquad
 J_k(z)=\int_0^1\frac{u^{-z}}{(1+u)^k}\,du.
\]
Indeed the integral is \(8J_5-12J_4+6J_3-J_2\), and \((k-1)J_k=2^{1-k}+(k-2+z)J_{k-1}\) by differentiating \(u^{1-z}(1+u)^{1-k}\). For \(J_1\) the coefficient of \(z^i\) is \(\eta(i+1)\) by the ordinary geometric expansion, e.g. by Abel and the integrable logarithmic majorant. The director obtains rational enclosures for \(\eta(1),\eta(3),\eta(5)\) from the alternating Euler transform: the inner \(k\)-th binomial alternating sum is between zero and one by its moment representation \(\int_0^1(-\log v)^{s-1}(1-v)^k\,dv/(s-1)!\). The neglected outer tail is at most \(2^{-112}\). The prime atom is one, and the pinned one-row sharp intensities \(I_{T_4}=8,\ I_{\lambda T_4}=0\) show that the total signed ordinary odd intensity is four. In particular the complete signed odd tail from rank nine is \(3-I_3-I_5-I_7>.000411748969308154829518300271\).

For \(r>4\), let \(h_r\) be the normalized density of the sum of independent uniforms on the actual intervals \([0,x_i]\). The weak finite-difference identity, including the truly clipped half, is
\[
 T_4=384\left(\prod_i x_i\right)h_r^{(r-5)}(1/2).
\]
The density is symmetric unimodal by convolution of these uniform densities, and smooth through derivative \(r-2\) for positive lengths. Thus \(T_4\le0\) at rank seven, because the second derivative at the center is nonpositive. Its exact signed rank integral is the \(z^7\) coefficient above. The director at scale \(10^{30}\) puts \(I_7\) in \([-9701596528342648084879719104,-9701596528342648084879563976]\cdot10^{-30}\).

## 2. Genuine absolute Fourier bound and all-tail termination

Let \(g_u(x)=2|\sin(ux)|/x\), with its limiting value at zero. For each \(r>4\) the centered uniform characteristic functions, Fourier inversion of the derivative and \(t=2u\) give
\[
 I_r(|T_4|)\le \frac{24}{\pi r!}\int_0^\infty u^{-5}g_u^{*r}(1)\,du. \tag{2}
\]
The convolution here is on positive real support, equivalently truncated to \(0\le x\le1\); \(g_u^{*r}(1)\) is the literal simplex integral of the product. Absolute Fourier convergence for each positive tuple follows from the four integrable powers remaining after differentiation. Tonelli then justifies (2). Write \(A_u=\int_0^u|\sin t|\,dt/t\). Since \(\sum_i x_i=1\), insert this sum and eliminate its indicated coordinate, so \(x_i g_u(x_i)\le2\). Hence
\[
 g_u^{*r}(1)\le \min\left((2u)^r/(r-1)!,\ 2^r r A_u^{r-1}\right).
\]
For \(u\ge\pi\), \(A_u\le C+k\log u\) with \(C=5/4,\ k=16/25\). Indeed the period primitive of \(|\sin t|-2/\pi\), based at a multiple of \(\pi\), is \(1-\cos x-2x/\pi\), \(0\le x\le\pi\). It is antisymmetric about \(\pi/2\), nonpositive on the first half by convexity, and at least \(-.27\) there using \(1-\cos x\ge .39x^2\) and \(2/\pi<.64\). Integration by parts contributes at most \(.27/\pi\). The alternating sine-integral series gives \(A_\pi<1.853\), while \(\log\pi>1.14\) and \(2/\pi>.636\); thus the asserted \(C,k\) hold. These auxiliary rational comparisons are included in the director.

For \(U\ge\pi\), integrating the second bound in (2) with \(s=\log(u/U)\) gives the directed explicit estimate
\[
 \frac{12}{\pi U^4}(k/2)^{r-1}\sum_{i=0}^{r-1}\frac{[4(C+k\log U)/k]^i}{i!}. \tag{3}
\]
At \(U=256\) and odd \(9\le r\le21\), use \(\log U<5.546\) from the exact \(\eta(1)\) bound. To pay the **whole** odd \(r\ge23\), bound the finite exponential sum in (3) by the exponential, cancel \(U^4\), and sum the geometric odd progression. Its bound is \((12/\pi)e^{4C/k}(.32)^{22}/(1-.32^2)\), using \(e^{4C/k}<2500\). On \(u<4\) use the first bound in (2); the sum over odd \(r\ge23\) is less than twice the \(r=23\) term by the direct successive ratio. This justifies the all-rank cap independently of any numerical rank interchange. The actual ordinary interpretation is restored from finite positive floors/ranks using the pinned one-arm sharp exhaustion, not by treating an angular model as actual bilateral arithmetic.

## 3. Directed finite simplex convolution and receipts

For \(1\le u\le256\) take 162 positive-direction frequency slabs \([t_0/4096,t_1/4096]\) with integer \(t_1=\min(256\cdot4096,\lceil207t_0/200\rceil)\). For \(x\) partition \([0,1]\) into \(Q=128\) ordinary equal cells. On cell \([a,b]\) of midpoint \(m\), and using the frequency midpoint \(v\), the ordinate \(g_u(x)/(2u_1)\) is at most one and, if \(a>0\), is also at most
\[
 \frac{\min(1,|\sin(vm)|+(u_1-u_0)b/2+v/(2Q))}{u_1 a}.
\]
This follows by the true Lipschitz inequality for sine and uses no artificial independence of the constrained angles. Enclose the midpoint sine using Machin's rational \(\pi\) bracket, reduce modulo \(\pi\) with its possible exact residue error, then use the upper signed Taylor polynomial through degree nine on \([0,2]\). Round the ordinate up to \(R=10^{12}\) ticks.

For each slab and rank \(r\), the product's exact cell-index volume at \(x_1+\cdots+x_r=1\) is \(Q^{1-r}\langle r-1,Q-1-\sum j_i\rangle/(r-1)!\), where the indices \(j_i\) are the actual grid cells and the angle brackets are Eulerian numbers. This is the density of the sum of \(r\) independent unit uniforms, obtained by ordinary differentiation of the simplex inclusion-exclusion for a cube, used here only as exact cell-volume geometry. Thus one raised polynomial of the nonnegative cell ordinate ticks and a finite Eulerian weighted coefficient slice give the actual directed convolution upper, including its entire angular boundary. The Kronecker base has 1000 bits per coefficient, greater than \(\log_2((QR)^{21})\); no carries contaminate retained coefficients. Multiply each slab by the exact integral \((u_0^{-4}-u_1^{-4})/4\). On \(u<1\) use the first bound of §2. All summed quantities are rounded upwards.

At scale \(10^{24}\), the seven finite frequency upper receipts for ranks \(9,11,13,15,17,19,21\) are \(3668910175891121627398,\ 921618944000972644310,\ 337279173440281252378,\ 131528831966606758497,\ 45298498049799213091,\ 12930803518587107589,\ 3019530196080674100\). The two tails are \(8029926078238462721\) and \(138098213742703448\). Together \(I_{|T_4|;\ {\rm odd}\ r\ge9}\le.005128753981355430443532\). Apply \((|V|-V)/2\) on exactly this remaining support, use the signed lower in §1, and add the exact outward negative rank seven. The final directed count is \(12060099034366285891887\) at scale \(10^{24}\), proving (1). No extrapolation to a tapered residual or arithmetic bracket is asserted.


Run `node verify.js` to reproduce the directed receipts.
