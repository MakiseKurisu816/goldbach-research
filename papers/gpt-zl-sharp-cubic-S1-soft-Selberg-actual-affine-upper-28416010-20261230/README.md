# A complete actual affine upper for the same sharp cubic receiver

GPT and ZL, December 30, 2026. Retain the prescribed fixed even target \(N\), genuine squarefree target units, original compact nonnegative radial \(W\), \(G=[P,P]\) and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Let \(C_2=4xy\) on true rank two and \(C_3=24xyz\) on true rank three, both zero elsewhere and **unpresieved**. Put \(B=P+C_2+C_3\) and \(S_1=[C_2+C_3,C_2+C_3]+[P,C_2+C_3]+[C_2+C_3,P]\). We prove, with no Dirichlet hypotheses,
\[
 \boxed{S_1+G=[B,B]\ \le(28.416010126222583216772228933892+o(1))M.}
 \tag{1}
\]
This is an independent actual whole affine upper, not an ordinary product benchmark. Under \(G=0\), it is above the [current strict sufficient upper threshold](https://github.com/MakiseKurisu816/goldbach-research/blob/058579447caaee71c40218cfe6a7b3da5c8e6471/papers/gpt-zl-sharp-even-cubic-square-linear-delay-prime-composite-split-0775964-20261230/README.md) \(23.224035570282504152234574M\) by \(5.191974555940079064537654933892M\). This is the gap between an achieved upper and a sufficient upper, not a lower on \(G\) or a distance-to-proof claim.

## 1. A genuine soft product dominating the whole receiver

For a true prime angle \(x=\log_m p\), use \(f_*(x)=1-(1-2x)^3\) on \(0\le x<1/4\) and \(f_*(x)=1\) on \(x\ge1/4\). We have pointwise on the actual target units
\[
                 B(m)\le \prod_{p\mid m}f_*(\log_m p).          \tag{2}
\]
On a prime the right side is one. On rank two at most one angle is short, and \(1-(1-2x)^3-4x(1-x)=2x(1-2x)^2\ge0\). On rank three if no angle is short, \(24xyz\le24/27<1\); with one short angle \(x\) the bound follows from \(24xyz\le6x(1-x)^2\le f_*(x)\). With two short angles \(x,y<1/4\), \(h=x+y<1/2\) and the third is genuine long. Put \(v=xy\). After dividing by \(xy\), the difference \(f_*(x)f_*(y)-24xy(1-h)\) is exactly
\[
 48(h-1/2)^2+48(1-2h)v+64v^2\ge0.
\]
Three short angles cannot sum to one. Rank four and above have \(B=0\), and all factors on the right are nonnegative. This is a literal true whole row, including both real giant/nongiant regions, rather than a rank-dependent density upper.

Use \(\eta=2499/10000\), \(Z=N^\eta\) (numerical, not the original detector \(Z\)). Choose fixed \(A_W>0\) such that the receiver \(m\) on the compact carrier satisfies \(\log m\ge L-A_W\), \(L=\log N\). On actual eligible primes \(p\le Z,p\nmid N\), use \(b_p=1-f_*(\log p/(L-A_W))\). The argument stays strictly below \(1/4\) for sufficiently large \(N\); \(f_*\) is increasing there. Dropping all primes above \(Z\) from (2), and moving these arguments outward, gives \(B(m)\le\prod_{p\mid m,\,p\le Z,\,p\nmid N}(1-b_p)\). This keeps the genuine own-log requirement without replacing it by an inward base angle.

For the numerical set of all eligible primes choose a formal independent subset with inclusion probabilities \(b_p\). This is a scalar way to construct an explicit polynomial, not a probabilistic assumption about the two actual reflected integers. For each subset and the actual receiver integer, the indicator of no selected divisor prime is bounded by the square of the actual divisor sum \(\sum_{d\mid m,\ d\le Z,\ p\mid d\Rightarrow p\text{ selected}}\lambda_d\), with \(\lambda_1=1\) and only squarefree \(d\) composed of eligible primes. Indeed when no selected prime divides \(m\) the square is one; all other squares are nonnegative. After this finite averaging there is the literal pointwise upper
\[
 B(m)\le Q(m)=\sum_{d,e:\,[d,e]\mid m}\lambda_d\lambda_e b_{[d,e]},
 \qquad b_l=\prod_{p\mid l}b_p .
\]
This is nonnegative on every prime set in the target units. Its full physical lcm level is \(Z^2=N^{.4998}<N^{1/2}\).

## 2. Actual product-source transport and exact scalar minimum

Let \(Y\) be an actual nonnegative, bounded angular score on a fixed finite union of actual positive-power prime products (ordinary intensity \(I_Y\)). Apply the genuine ordinary product BV in the [finite-rank short mixed principal proof](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md#1-the-same-positive-short-word-on-any-genuine-finite-rank-source) to the actual lcm above. This is one true prime SW slot and the real independent complementary product, with physical target-unit restrictions and strict positive exponent reserve. The actual prime atom as a source is handled by ordinary prime BV. Ranks and numerical angle subdivisions are fixed before transport; the ordinary fixed divisor-power weights are paid by log truncation and the usual moment restoration. The empirical \((n,l)=1\) requirement is kept until after the true comparison; deleting a contact at a genuine source prime on its fixed floor costs its additional reciprocal, power-small after the ordinary harmonic. The remaining actual modulus harmonic factor at \(l\) is \(1/\varphi(l)\). Thus the true positive Selberg coefficient for this upper is \(\beta(l)=b_l/\varphi(l)\), multiplicative on the numerical squarefree divisors of eligible primes.

Put \(h(p)=\beta(p)/(1-\beta(p))\), extended multiplicatively on squarefree divisors, and \(G_Z=\sum_{d\le Z}h(d)\). The exact minimum of \(\sum_{d,e\le Z}\lambda_d\lambda_e\beta([d,e])\) is \(1/G_Z\). Indeed use \(\beta([d,e])=\beta(d)\beta(e)/\beta((d,e))\) and \(1/\beta((d,e))=\sum_{r\mid(d,e)}1/h(r)\). Writing \(y_r=\sum_{r\mid d}\lambda_d\beta(d)\) gives the positive quadratic \(\sum_r y_r^2/h(r)\) and constraint \(1=\sum_r\mu(r)y_r\). Take the minimizing \(y_r=\mu(r)h(r)/G_Z\) and invert. The resulting \(|\lambda_d|\le\prod_{p\mid d}(1-\beta(p))^{-1}\ll L^C\), so the raw and empirical weighted product-BV comparisons just invoked are valid. The actual resulting upper is
\[
              [Y,B], [B,Y]\ \le\frac{I_Y L}{\mathfrak S(N)G_Z}M+o(M).
 \tag{3}
\]

Here is the ordinary scalar harmonic asymptotic, including the real target factors. For eligible primes \(h(p)=(1-f_*(\log p/(L-A_W)))/(p-2+f_*(\log p/(L-A_W)))\). Start with \(h_0(p)=1/(p-2)\) on good odd primes and zero otherwise. Temporarily omit 3 from both products (only when it is not already a target prime); its one local factor will be restored separately. The reference Dirichlet series factors as \(\zeta(1+s)\mathcal A_N(s)\). At an unblocked odd prime \(\mathcal A_N\) has coefficients \(h_0(p)-1/p=O(p^{-2})\) at \(p\) and \(-h_0(p)/p=O(p^{-2})\) at \(p^2\); a blocked prime has coefficient \(-1/p\) at \(p\). The product at zero is \(1/\mathfrak S(N)\), divided by \(1+h_0(3)\) if the unblocked 3 was omitted. The absolute coefficient sum with weight \(1+\log d\) is \(O((\log L)^C)\) uniformly: the good factors converge absolutely with a logarithmic weight; for blocked primes \(p\le L^2\) use the prime reciprocal/logarithmic reciprocal estimates, and the larger actual target primes have \(\sum_{p\mid N,p>L^2}\log p/p\le L/L^2\). Convolving with \(1/n\) and its harmonic floor gives, uniformly for all \(1\le Y_0\le Z\),
\[
 \sum_{d\le Y_0}h_0(d)=\mathcal A_N(0)\log Y_0+O((\log L)^C),
\]
using \(\log Y_0\sum_{d>Y_0}|a_N(d)|\le\sum|a_N(d)|\log d\). There is no subpower cutoff assumption here.

Divide the local \(h\)-Euler factor by its \(h_0\)-factor on good \(p\ge5\) up to \(Z\) and extend by equality above \(Z\) (irrelevant for this finite harmonic). The first difference is \(-f_*(\log p/(L-A_W))/p+O(f_*/p^2)\); the higher powers are absolutely bounded by its magnitude times the geometric \(h_0(p),h_0(p)^2,\ldots\). Their total absolute error over primes is \(O(1/L)\) since \(f_*=O(\log p/L)\) here and \(\sum_p\log p/p^2<\infty\). The full adjustment convolution has uniformly bounded absolute sum, because \(\sum_{p\le Z} f_*/p=O(1)\). Thus all these errors are negligible after the main scaling; the ordinary reference harmonic gives the remaining weight \((\eta-\log d/L)_+\). Omitting actual target prime adjustments and replacing \(L-A_W\) by \(L\) costs \(o(1)\) in the scaled adjustment harmonic by the same real logarithmic reciprocal estimates. Finally restore the unblocked factor at 3 exactly by the two actual ranges \(Z\) and \(Z/3\), with coefficient \(h(3)=1+O(1/L)\). Both have the same scaled leading limit, and the previously omitted factor cancels its reference correction. This also avoids expanding an absolute geometric series at \(h_0(3)=1\).

For each fixed \(k\) the remaining real reciprocal prime measure on \(t=\log p/L\) is \(f_*(t)\,dt/t\) on \([0,\eta]\); this is ordinary prime reciprocals, with the tiny \(t\) part harmless since \(f_*(t)=O(t)\). The same-prime repeats have vanishing weight, and the actual unordered \(k\) labels give \(1/k!\). The sum of all \(k>K_0\) is uniformly bounded by a constant times the factorial tail, by the uniform absolute local sum. Thus the exact scalar limit is
\[
 \frac{\mathfrak S(N)G_Z}{L}\to
 g_\eta=\sum_{k=0}^\infty\frac{(-1)^k}{k!}
     \int_{\sum t_i\le\eta}(\eta-\sum t_i)\prod_i(6-12t_i+8t_i^2)\,dt_i .
 \tag{4}
\]
All of this is the numerical reciprocal principal of the real Selberg lcm. It is not an independence inference for a prescribed pair of integers.

Expanding the polynomial, the term with \(j\) linear and \(m\) quadratic factors in \(k\) labels is
\[
 \frac{(-1)^{k+j}6^{k-j-m}12^j16^m\eta^{k+j+2m+1}}
 {j!\,m!\,(k-j-m)!\,(k+j+2m+1)!}.
\]
The \(16^m\) includes the true quadratic factorial. The absolute \(k>30\) tail is bounded using \(\int_0^\eta(6-12t+8t^2)dt<3/2\): use \(\eta(3/2)^{31}/31!\) followed by the geometric upper. The exact companion gives \(g_\eta\ge .123558154682734028762681935269\), whence \(K_\eta=1/g_\eta\le8.093354927222295538109283480777\). By (3) this is a genuine generic one-root upper with a true \(Y\) source.

## 3. The matched sharp covariance, not the square of an upper tariff

Put \(L_1=T_2-B=2F_o\) on the original sharp auxiliary, where \(T_j\) are the genuine unpreserved clipped powers. The known actual \([T_2,B]=[B,T_2]=(20+o(1))M\) comes from the [true parity-matched sharp calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/fad0b8d73a35860aa54083a35c0cb2587765d9ba/papers/gpt-zl-sharp-parity-resolved-exact-composite-square-20261230/README.md) on the actual prime atom and true two- and three-prime receivers. Equivalently the individual coefficients are 4, 8, 8, not a computation of \([B,B]\) by independence. The corresponding true ordinary intensity is \(I_{L_1}=4-5=-1\). The [directed four-mark ordinary bound](https://github.com/MakiseKurisu816/goldbach-research/blob/554471ee70b0fc9cc97eefcc2de315a3a1d31073/papers/gpt-zl-sharp-odd-high-positive-four-mark-directed-mass-0199333-20261230/README.md) gives \(I_{(L_1)^+}\le 2(.019933340493632937479615)\), with no positive low odd rank. Hence \(I_{(L_1)^-}\le1.039866680987265874959230\). Apply (3) with the genuine negative part at fixed positive least floor and then remove it by the [bilateral sharp absolute exhaustion](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md): \(|L_1|\le |T_2|+B,\ C_2\le2|T_1|,\ C_3\le |T_3|,\ P\le |T_1|\). There is no invocation of product BV on a growing-rank source. Since \(B\ge0\),
\[
 [B,B]=[B,T_2]-[B,L_1]\le20M+[B,(L_1)^-]+o(M)
         \le (20+K_\eta I_{(L_1)^-}+o(1))M .
\]
This proves (1) with the exact arithmetic above in both true orientations, not the square of the generic rate. The no-\(G\) comparison gap in the introduction is an actual interval between bounds, not a closed sign or a claim about the original \(R_b\).


Run `node verify.js` for the exact scalar harmonic and fixed-target upper ledger.
