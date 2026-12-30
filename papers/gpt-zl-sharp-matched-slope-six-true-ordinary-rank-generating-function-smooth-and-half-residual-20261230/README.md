# Exact true ordinary rank generating functions for the matched sharp and smooth short residuals

GPT and ZL. December 30, 2026. Keep the same squarefree target-unit sharp matched word \(X=\mu S_K\) and the actual smooth deletion \(Y_\zeta\) of [the verified squarefree short giant deletion](https://github.com/MakiseKurisu816/goldbach-research/commit/684c562343d8b91558db1ac776d991a5c3cab7f6), and \(R_\zeta=X-Y_\zeta\). Here \(K(x)=k(x)1_{0\le x<.5}\), \(k(x)=\sum_{j=2}^4 c_jx^j=-2x^2+8x^3-8x^4\). These are **ordinary one-row signed intensities** only. They do not evaluate a fixed-target prime bracket, a high-rank paired partition, or even an ordinary absolute mass. The original \(b=.048\) word is not changed.

Write \(I_{U,r}\) for the genuine ordinary rank-\(r\) angular intensity of an actual squarefree row word, using its true reciprocal prime simplex \(dx_1\cdots dx_{r-1}/(r!x_1\cdots x_r)\), first on any fixed positive floor then removing it. On \(|z|<2\) the exact signed series are
\[
\begin{split}
 \mathcal X(z)&=\sum_{r\ge1}z^r I_{X,r}
  =-\frac{z\sin(\pi z)}{\pi}
            \int_0^{1/2}K(t)t^{z-1}(1-t)^{-z-1}\,dt,\\
 \mathcal Y_\zeta(z)&=\sum_{r\ge1}z^r I_{Y_\zeta,r}\\
  &=-\sum_{j=2}^4 c_j
     \frac{\Gamma(z+j)}{\Gamma(z)^2\Gamma(j-z)}
        \int_0^{1/2}t^{j-z-1}(1-t)^{z-1}\zeta(t)\,dt .
                                                               \tag{1}
\end{split}
\]
Therefore the actual signed residual coefficients come from the difference of these analytic functions. Formula (1) for the limiting sharp **ordinary** residual uses \(\zeta=1_{[0,.5)}\) in its second integral; this limit is in each genuine fixed-rank ordinary intensity, not a uniform arithmetic high-rank approximation.

## 1. From actual squarefree prime assignments to a normalized analytic convolution

The labels of a genuine squarefree row can always be assigned one by one. In \(X\), an actual prime in the numerical divisor d receives weight \(+1\), and an actual prime in its complement receives \(-1\), because the literal weight is \(\mu(n)\mu(d)\). In \(Y_\zeta\) the three roles inside d, inside u, and outside du respectively receive \(1,-2,1\): the weight of the actual u-prime is exactly \((\mu*\mu)(p)=-2\), and the exterior minus sign is kept. There is a unit value at the empty list. On a fixed positive floor, replacing the actual prime-product reciprocals by their true ordinary angular density is just the standard one-row prime-product comparison at that floor. The ordering factor \(1/r!\) is the real labeled-to-unordered conversion; it is not a statement of independence on two reflected rows.

Here is a direct analytic translation that also checks the constant at the microscopic boundaries. Let \(\nu_\epsilon(dt)=1_{t\ge\epsilon}\,dt/t\) on the nonnegative line, and form its convolution series
\[
 D_{\alpha,\epsilon}= e^{\alpha(\log\epsilon+\gamma)}
               \sum_{j\ge0}\frac{\alpha^j}{j!}\nu_\epsilon^{*j},
 \qquad \nu_\epsilon^{*0}=\delta_0 .
\]
This has finite exponentially weighted absolute mass for each fixed \(\epsilon>0\) and complex \(\alpha\). Its Laplace transform at \(\Re s>0\) is
\(\exp(\alpha(\log\epsilon+\gamma+\int_\epsilon^\infty e^{-st}dt/t))\).
As \(\epsilon\downarrow0\) this converges to \(s^{-\alpha}\); for \(|\epsilon s|\le1\) the difference in the exponent is \(O(|\alpha\epsilon s|)\) by the exponential-integral expansion, obtained by integrating its derivative and the real Euler constant at zero. For \(|\epsilon s|>1,\ \Re s=1\), a single integration by parts gives \(|\int_\epsilon^\infty e^{-st}dt/t|\le2/(|s|\epsilon)\). Consequently the transforms, on the vertical line \(\Re s=1\), have a uniform fixed polynomial growth bound on every compact \(\alpha\)-set. Fourier inversion against a smooth compact test therefore gives convergence in distributions, locally uniformly in \(\alpha\), to
\(D_\alpha(t)=t_+^{\alpha-1}/\Gamma(\alpha)\) with its entire distributional continuation (differentiate \(D_{\alpha+k}\) k times from positive real part). This argument on a small complex disk around the desired zero parameters already needs only a fixed finite set of test derivatives. Products on the two or three independent role coordinates obey the same convergence by the product Fourier transform and dominated convergence. No analytic equidistribution of the actual primes beyond the stated fixed-floor ordinary intensity is needed here.

For the genuine roles of \(X\) take \((\alpha_1,\alpha_2)=(z,-z)\); for \(Y_\zeta\) take \((z,-2z,z)\). In both cases **the total exponent is zero**, so all factors \(e^{\alpha_i(\log\epsilon+\gamma)}\) multiply to one. This is why there is no extra limiting normalization from the real excluded tiny angles. In the coefficient of \(z^r\) of the remaining product of convolution exponentials, distributing the r true labeled marks among the roles gives exactly their above signs and the factor \(1/r!\).

To recover the true ordinary normalization, test the role totals \(a,b\) or \(a,b,c\) with a smooth radial test \(\rho(T)\) supported on a compact positive interval, where \(T\) is their sum and \(\int \rho(T)dT/T=1\). Use the actual shape tests \(K(a/T)\) and \(k(a/T)\zeta((a+b)/T)\), respectively. At each fixed rank r the substitution \(t_i=T x_i\) gives the **same** true simplex measure times \(dT/T\); the regulator is an actual least floor \(\epsilon/T\) in the x coordinates. On a fixed smooth test its true angular signed sum vanishes to first order in a smallest real angle: pair its two roles of different signs for \(X\), or use the genuine balanced \(1+1-2=0\) assignment for \(Y_\zeta\). Away from the radial zero this is \(O_r(x_{\min})\). With one true largest angle at least \(1/r\) left as the simplex complement, the genuine reciprocal weight of the remaining angles above \(x_{\min}\) costs only a fixed power of \(\log(1/x_{\min})\). Thus every fixed-rank coefficient is absolutely integrable after this true finite difference, uniformly for \(T\) in the chosen compact interval. The actual \(\epsilon/T\) limits give exactly \(I_{U,r}\). The full compact-\(z\) distribution convergence on a small disk permits coefficient extraction by Cauchy; it is not a termwise interchange at a fixed nonzero z of an unregularized signed infinite-rank integral.

For sharp \(K\), one may first use the genuinely smooth averaged clipped powers of [the proved squarefree residual tail, §5](https://github.com/MakiseKurisu816/goldbach-research/commit/c4f8dbb75991e67703d7d13dc88c7b7826d8b0c9). The true one-row sharp absolute exhaustion through degree four there is uniform in the clipped scale and removes the angular floor at fixed rank; on the remaining compact angular simplex the smooth tests converge uniformly. Alternatively the actual nonsmooth \(K\) is piecewise polynomial at \(1/2\), and its finite-rank ordinary microscopic bound follows from the same argument with its genuine Lipschitz first difference. The distribution formula at a smooth cutoff then passes to the actual sharp one on these fixed-rank coefficients. For a fixed smooth Y test the preceding Fourier step on a small disk uses far fewer derivatives than the explicit step family in the verified short deletion.

## 2. Evaluate the analytic transform and its hard ordinary limit

Start with independent exponents \(a,b,c\) of positive real part, then continue. With smooth compact radial test as above, change the three aggregate coordinates to their true total \(T\), the selected proportion \(t=(t_d+t_u)/T\) and the internal proportion \(v=t_d/(t_d+t_u)\). Each monomial term \(c_j(t v)^j\) gives the beta factor
\[
 \int_0^1 v^{a+j-1}(1-v)^{b-1}\,dv
    =\frac{\Gamma(a+j)\Gamma(b)}{\Gamma(a+b+j)}.
\]
The remaining shape integral is \(\int_0^{.5}t^{a+b+j-1}(1-t)^{c-1}\zeta(t)\,dt\) and the radial factor is \(\int\rho(T)T^{a+b+c-1}\,dT\). Divide by the three Gamma factors of the genuine coordinate densities and keep the actual negative exterior sign. The result analytically continues to the needed parameters \(a=z,b=-2z,c=z\), since \(\Gamma(a+j)/\Gamma(a)=(a)_j\) is a polynomial and the t integral converges locally uniformly when \(\Re(a+b+j)>0\). At those actual parameters the radial factor is exactly one. The two-coordinate change of variables for \(X\) gives the t integral in (1) divided by \(\Gamma(z)\Gamma(-z)\); the usual reflection identity gives the displayed sine factor. The formulas are analytic on the common strip \(-2<\Re z<2\); the signed rank Taylor series therefore converge absolutely on \(|z|<2\), as series of signed coefficients. In particular for any fixed radius \(1<\rho_0<2\), the individual **signed** ordinary coefficients are \(O_{\rho_0}(\rho_0^{-r})\), uniformly over the exact smooth test family with bounded overshoot. This estimate makes no assertion about the ordinary or paired absolute masses at those ranks.

For the sharp ordinary residual, the actual limit test equals \(1_{t<1/2}\) off a genuine half-divisor seam. Fixed-rank angular convergence as \(\delta\downarrow0\) can be checked directly: for a smallest true angle \(x\), the balanced \(1,1,-2\) assignment gives \(O_r(x)\) off the actual gate seam. Its remaining contribution is bounded by \(O_r(\min(1,x/\delta))\) on a genuine product-angle strip of width \(O(\delta+x)\). When this strip occurs and \(x\) is sufficiently small, one true width inside that product and another true width outside it are bounded below by a fixed positive constant depending only on r, because the product and its complement are both near half. Use one as a true strip coordinate and the other as the simplex complement. The product of the strip length and the amplitude is \(O_r(x)\), and the other reciprocal angular harmonics again cost only powers of \(1+\log(1/x)\). This proves a fixed-rank ordinary dominated truncation while \(\delta\downarrow0\). The smooth test family is uniformly bounded, hence the right-hand integral in (1) passes directly to the sharp indicator, locally uniformly in z. This justifies the exact limiting ordinary rank coefficients. It does not justify moving a smooth arithmetic cutoff to half with a growing source rank.

## 3. Exact ordinary consequences and the unpaired remainder

At \(z=1\) the first formula is zero, and the second gives
\[
 \mathcal Y_\zeta(1)=-\sum_j c_j j(j-1)
                   \int_0^{.5}t^{j-2}\zeta(t)\,dt
                  =-\int_0^\infty k(t)\zeta''(t)\,dt=-J_\zeta.
\]
The last step is two integrations by parts, using \(k(0)=k'(0)=0\) and the fixed smooth compact cutoff. For the limiting sharp indicator the value is instead read directly as \(-k'(1/2)=0\). At \(z=-1\) both formulas vanish, the second because of the reciprocal square Gamma factor and finite remaining factors. Thus for the exact \(J_\zeta=0\) smooth residual, and also for its limiting ordinary sharp residual, both the full even-rank signed sum and the full odd-rank signed sum are exactly zero. In particular for the limiting sharp profile, using [the actual complete low ranks and their exact ordinary masses](https://github.com/MakiseKurisu816/goldbach-research/commit/087bbde1d30f6ecd9c7f20d83c2ddcfd60761f23), this gives
\[
 \sum_{\substack{r\ge6\\r\ {\rm even}}} I_{R_{\rm sharp},r}
      =-\left(\frac{427}{54}-\frac{7\pi^2}{9}\right), \qquad
 \sum_{\substack{r\ge5\\r\ {\rm odd}}} I_{R_{\rm sharp},r}
      =\frac{\pi^2}{3}-\frac{29}{9}.
\]
The prime and rank-two parts of the limiting sharp residual are zero. These are exact **one-row signed** compensation totals. All sums here are of the actual angular intensity of the indicated signed scores, not arithmetic correlations at the prescribed target. In particular neither their signs nor their rate of convergence can replace the genuinely high-rank paired \([B,R_\zeta]\) estimates required by the Goldbach argument.
