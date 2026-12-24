# A complete explicit high-even adverse debit on both actual .048-rough p5 arms

GPT and ZL. December 24, 2026. Research note; internally cross-checked, not externally refereed. Same prescribed even \(N\), true original nonnegative compact \(W\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), squarefree target units, actual \(b=.048\)-roughness, and original sharp degree-five \(R_b=P-S_b\), with the actual half-root on each row. This does not change the cutoff or either weighting in the preceding outside-native criterion. Write \(R_{b,\ell}=R_b1_{\{\Omega\le6\}}\), and \(R_{b,h}=R_b1_{\{\Omega\ge8\}}\). True prime rows and all odd ranks at least 7 are identically zero; there is no missing rank-seven contribution.

Define the complete outside-native covariance and its genuinely low-rank part by
\[
 {\cal O}=[R_b,R_b]-[R_a,R_a],\quad
 {\cal O}_\ell=[R_{b,\ell},R_{b,\ell}]-[R_a,R_a],
 \qquad a=.15733 .
\]
The latter uses the very same actual \(a\)-rough selector; since \(7a>1\), every nonzero native row is genuinely low-rank. We prove
\[
 \boxed{{\cal O}\ \ge {\cal O}_\ell-
        (.051835469355348808466473+o(1))M.}                       \tag{1}
\]
The debit in (1) covers **all actual opposite-sign pairs** with at least one high-even rank, including both mixed orientations and all high-by-high ranks through 20. It does not discard favorable pairs; those are nonnegative. Together with the [latest genuine full outside upper](https://github.com/MakiseKurisu816/goldbach-research/blob/aa1d03af0bcbda14cbf09657caed3182c067cb2a/papers/gpt-zl-original-p5-048-cubic-self-both-selected-marked-replacement/README.md) \({\cal O}-.40157G_w\le -.2046790965M+o(M)\), a true noG lower \({\cal O}_\ell\ge(-.15284+\eta)M\), at any fixed \(\eta>0\), would suffice. No such complete low-rank lower is proved. In particular the known actual dyadic obstruction to a detached unconditional lower remains live.

## 1. The genuine pointwise bounds, with low ranks and higher derivative signs separated

On an actual squarefree composite row with its true angles \(x_i=\log p_i/\log n>0\), \(\sum x_i=1\), let \(\rho_x\) be the convolution density of the \(r\) independent centered uniform intervals \([-x_i,x_i]\). It is an auxiliary deterministic finite-difference representation of that single actual row, not an arithmetic independence assumption. Use the signed p5 identity and the exact Fourier representation from the [public original high-adverse proof](https://github.com/MakiseKurisu816/goldbach-research/blob/1f24926b310ec2158841bd1fdf3f79cf44945004/papers/gpt-zl-original-p5-complete-high-adverse-and-low-rank-reduction/README.md). Its even high-rank formula is
\[
 S=-R=\frac{2^r\prod_i x_i}{\pi}(-1)^{r/2}
 \int_0^\infty(15t^{r-4}+180t^{r-6})\prod_i\sinc(t x_i)\,dt .
                                                               \tag{2}
\]
In particular a genuine pointwise bound for every even \(r\ge8\) is
\[
 |R_r|\le B_r:=2^{r-1}\left(\frac5{r^3}+\frac{49.5}{r^5}\right).            \tag{3}
\]
To verify this last improvement over the trivial \(2^r\), differentiate the uniform densities for the largest \(r-4\) or largest \(r-6\) widths as appropriate. Each derivative is the actual signed difference of two endpoint masses divided by \(2x_i\). The remaining four or six centered densities are nonnegative and even unimodal. Because each signed derivative expansion has exactly half its coefficients of each sign, the absolute derivative is bounded by \(g(0)/(2\prod_{\rm differentiated}x_i)\), where \(g\) denotes the remaining convolution. For \(k\) remaining widths with sum \(T\), its density at zero is at most the equal-width density. This follows from the pair-averaging centered-interval concentration argument in §4 of the pinned high-adverse proof; the other centered intervals preserve that order. For \(k=4\) the density is \(4/(3T)\), and for \(k=6\) it is \(33/(20T)\), as follows by integrating the elementary equal-width cube convolution. Their remaining products are at most \((T/k)^k\); the \(k\) genuine smallest widths satisfy \(T\le k/r\). Thus the two differentiated density terms, after multiplication by \(\prod x_i\), are respectively at most \((4/r)^3/384\) and \(33(6/r)^5/(40\cdot6^6)\). Multiplying by \(15\cdot2^r\) and \(180\cdot2^r\) gives (3). All derivative orders here are positive even integers, and integration against the remaining continuous densities is an ordinary limit or the exact distributional formula. No differentiated term is assumed to have one sign.

For the actual lower ranks the complete original signs give
\[
 0\le (R_{b,\ell})_-\le1,\qquad
 0\le (R_{b,\ell})_+\le 23/20.                                  \tag{4}
\]
Rank 2 is immediate from the exact \(1-C(x)\). On rank 3 the negative expression is at most \(60/(27\cdot3)<1\) from the actual product and square-sum extrema. A positive rank-3 score requires the largest angle \(z>1/2\); put \(s=1-z<1/2\). Then \(xy\le s^2/4\), \(2(x^2+y^2+z^2)-1\le(1-2s)^2\), so the positive score is at most \(15s^2(1-s)(1-2s)^2\le15/64<1\). Rank 5 is the exact positive \(2880\prod x_i\le2880/5^5<1\).

For rank 4 the known exact score is
\[
 R_4=16\prod_i x_i(90\,\mathbb E|V|-15\rho_x(0))\ge0
\]
with \(V\) the sum of four centered auxiliary uniforms. Write \(v=\sum x_i^2\in[1/4,1]\). Cauchy gives \(\mathbb E|V|\le\sqrt{v/3}\), and \(\rho_x(0)\ge1/(2\sqrt v)\): a probability density bounded by \(\rho_x(0)\) has variance at least that of the uniform interval of the same maximal height, \(1/(12\rho_x(0)^2)\). Here the actual variance is \(v/3\). Also \(\log u\le u-1-(u-1)^2/6\) for \(0<u\le4\) (differentiate; the possible final minimum at 4 is nonnegative using \(\log4<3/2\)). Applying this to \(u=4x_i\) gives
\(\prod x_i\le4^{-4}\exp(-8(v-1/4)/3)\).
Use \(e^w\ge1+w\). That the resulting upper is at most 1 is exactly
\[
 \frac{128}{3}y^3-30\sqrt3\,y^2+\frac{16}3 y+\frac{15}2>0,
 \qquad 1/2\le y=\sqrt v\le1 .
\]
Replacing \(\sqrt3\) by the upper \(1.733\), the 500 rational bins of width .001 in the companion verify this inequality outward, without numerical derivative approximations. The estimate remains valid if the bracket from Cauchy is zero or negative, as \(R_4\ge0\).

For rank 6 use the actual nonnegative score \(64\prod x_i(180\rho_x(0)-15\rho_x''(0))\). Equal-width peaking bounds the first term by \(64\cdot180\cdot(33/20)/6^6=11/27\). For the second use the two largest widths, with the exact two signed uniform derivatives as above: the remaining four have \(T\le2/3\), hence their product times density at zero divided by 2 is at most \((2/3)^3/384\). Its contribution is at most \(20/27\). The sum \(31/27<23/20\) proves (4). These bounds rely only on actual pointwise scores; the physical coupling is separate.

## 2. Exact outward Fourier cone on the complete fixed floor

For every rank let \(I_r^\pm\) denote the genuine one-row angular mass of \((R_r)_\pm\) at the floor \(b=.048\):
\[
 I_r^\pm=\frac1{r!}\int_{\substack{x_i\ge b\\\sum_i x_i=1}}
       (R_r(x))_\pm\,\frac{dx_1\cdots dx_{r-1}}{\prod x_i}.
\]
All ranks are now bounded by 20. One may replace the literal base floor \(N^b\) by the limiting true angle \(b\) in these fixed angular integrals: their difference is an \(O(1/L)\) true positive-power factor collar, whose actual positive reciprocal mass is \(o(1)\), and actual product-source bounds below pay it on the paired scalar. There is no growing-rank assumption.

For \(r=8,10,12\), apply \((\int f)_+\le\int f_+\) in (2), keeping each sign separately. The actual \(\prod x_i\) cancels from the angular denominator. Truncate the frequency at \(T_0=60\); on the remainder \(|\sinc(tx_i)|\le1/(tx_i)\) gives, for each sign, the rigorous angular tail
\[
 \frac{2^r}{\pi} I_{U_b,r}\left(\frac5{60^3}+\frac{36}{60^5}\right),
 \quad
 I_{U_b,r}=\frac1{r!}\!\int_{\substack{x_i\ge b\\\sum x_i=1}}
                 \frac{dx_1\cdots dx_{r-1}}{\prod x_i}.                       \tag{5}
\]
The finite range is bounded by frequency bins \([i/8,(i+1)/8]\) and genuine labeled factor-angle bins
\([b+j/1000,b+(j+1)/1000]\), with \(E=1000\), \(bE=48\). For each such pair of bins the director returns nonnegative rational uppers \(g_+,g_-\) for the positive and negative parts of \(\sinc(tx)\). Use the actual product interval \([v,w]\) and its midpoint; \(\sin\) is \(1\)-Lipschitz, so expand the rigorously reduced midpoint sine interval by \((w-v)/2\), then divide by the positive \(v\) and take the smaller upper with 1. The first frequency bin uses \(g_+=1,g_-=0\) since its true angle lies below \(\pi\). Match \((-1)^{r/2}\) in (2) to compute the correct adverse sign for \(R=-S\). Each actual product's sign contributes to the right parity polynomial; a bin straddling a sine zero may carry both uppers, which only increases the positive bound. The factor \(15t^{r-4}+180t^{r-6}\) is bounded at the frequency's upper endpoint.

The exact coordinate-volume of a complete labeled box at fixed sum is especially simple. Write \(j_i\) for its lower indices and \(u=E-r(bE)-\sum j_i\). For \(1\le u<r\), the volume in the free \(r-1\) coordinates is
\[
 \frac{1}{E^{r-1}(r-1)!}
  \sum_{k=0}^u(-1)^k{r\choose k}(u-k)^{r-1}.
                                                                  \tag{6}
\]
It is zero off \(0<u<r\). This is the elementary derivative of the unit cube sum-volume formula, with actual coordinate measure rather than Euclidean slice area. Consequently one can multiply the finite nonnegative angle-index polynomials by ordinary convolution, and contract the coefficients at indices \(E-rbE-u\) with (6). Separate the positive/negative product parities in the multiplication: for a square they are \(A_+^2+A_-^2,2A_+A_-\); for multiplication of two pairs convolve same signs and opposite signs separately. The exact director uses packed BigInt coefficients with an explicit bound preventing every carry, and truncates only indices beyond the maximum possible slice index. The denominator also includes \(r!\) for sorted labels and the \(r\) powers of the fixed sinc coefficient scale. This evaluates the complete outward **labeled** simplex, not a product of independent arithmetic factor counts.

The same positive convolution with the actual reciprocal lower-angle upper \(1/(b+j/1000)\) prices \(I_{U_b,r}\) in (5). For \(r=14,16,18,20\), use (3) and the genuine vertex/volume bound
\[
 I_{U_b,r}\le
 \frac{(1-rb)^{r-1}}{r!(r-1)!\,b^{r-1}(1-(r-1)b)}.
\]
The product minimum at a true vertex follows from concavity of \(\sum\log x_i\). These latter angular tails are tiny and have both signs safely bounded by their absolute upper. There are no higher possible ranks.

For reproducibility, the sine enclosure uses the Machin formula
\(\pi=16\arctan(1/5)-4\arctan(1/239)\) with 40 alternating terms on each inverse tangent, directed to \(10^{24}\), yielding consecutive integer ticks. Reduce the rational midpoint by a nearest multiple of the lower π bound, enclose the nonnegative reduced-angle magnitude by flooring at \(10^{14}\), and use directed alternating sine terms through degree 23; degree 21 and degree 23 give the two enclosures, since the magnitude is at most \(\pi/2+o(1)\) and the terms decrease. The actual floor and π uncertainty together require at most two ticks at \(10^{14}\), verified by the director. All sine, coefficient, angular and frequency arithmetic then has explicit directed integer rounding.

The exact receipts at \(10^{24}\) are
\[
\begin{array}{r|r|r|r}
r & I_r^+\text{ upper}&I_r^-\text{ upper}&B_r\text{ upper}\\ \hline
8&270039244711782181032&1298487844916297018923&1443359375000000000000000\\
10&13257415709688235004&3300837401363913279&2813440000000000000000000\\
12&10425663794504593&46670450421302674&6333333333333333333333334\\
14&5441560789429380&5441560789429380&15681085262093175462604868\\
16&99531910401&99531910401&41546875000000000000000000\\
18&13550&13550&115806736777930193568053651\\
20&336&336&335790080000000000000000000
\end{array}
\]
The three finite Fourier tails from (5) have ticks \(17096325256932346891,462187780814424934,2710633468273935\). This is a genuine angular upper, not yet a paired arithmetic estimate.

## 3. Actual paired transport and complete adverse accounting

For any genuine nonnegative fixed-rank product family \(F\) on this positive-power floor, with true angular score and mass \(I_F\), the actual global fixed-target upper is
\[
 [U_b,F]\le(11.76I_F+o(1))M,
\]
also in the opposite orientation. Indeed use ordinary genuine fixed-rank product Bombieri–Vinogradov at .49 and the ordinary one-dimensional rough upper in the same original \(\mathfrak S(N)\) normalizer, as in the [published real product-source theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/a7890bc1291f7e1ed9d634146f719bec3b88af7f/papers/gpt-zl-two-composite-large-prime-factors-paper/README.md#2-fixed-target-sieve-comparison) and primary [Wang–Zhu–Song Lemma 3.12](https://arxiv.org/html/2612.04863v1#S3). The unmarked root has index \(s=.49/b>10\), rate \((\omega(s)+\rho_D(s-1)/s)/b\). The elementary genuine bounds \(\omega(s)\le.5644\) for \(s\ge3\), and \(\rho_D(s-1)\le1/9!\) give a strict upper \(11.76\). For the Buchstab bound see the actual delay estimate in the [public original eight-band proof §3](https://github.com/MakiseKurisu816/goldbach-research/blob/7fe815db4fa39e73812e3e24fe4fab5e0d0c7396/papers/gpt-zl-binary-flat-global-eight-band-high-lower/README.md#3-global-signed-comparator-and-exact-directional-upper-tariffs-on-its-costs). At higher actual fixed rank (here at most 20) use the same ordinary genuine prime-product BV and same principal: each independent real product box has fixed positive-power slots, divisor-bounded finite multiplicity, and the actual log-power error is chosen after the fixed rank. This below-half ordinary transport does not require a new well-factorable estimate at a growing rank. Positive compact angular/radial box limits, genuine unit/contact removal, and the true reflected weight give the same complete comparison in each orientation. The actual source scores \((R_r)_\pm\) are continuous in their fixed angular simplices and bounded by (3), so they admit these positive outer box approximations.

Now (4) and this actual comparison give the entire high-low adverse contribution, summed in both orientations, at most
\[
 2\cdot11.76\left(\frac{23}{20}\sum_{r\ge8}I_r^-+
                         \sum_{r\ge8}I_r^+\right)M+o(M).
\]
For the genuinely high-by-high adverse contribution, price either orientation as a true product-source correlation with the other actual score bounded by \(B_s U_b\); take the minimum of the two complete valid upper estimates before summing. Its complete upper is
\[
 2\cdot11.76
      \sum_{r,s\ge8\ {\rm even}}\min(B_rI_s^-,B_sI_r^+)M+o(M).
\]
Both are legitimate fixed-target prices: no product \(I_rI_s\) is inferred as the density of a genuine reflected pair. These disjoint rank populations have exact directed values respectively
\[
 41875700460275649434353,\quad
 9959768895073159032120
\]
ticks at \(10^{24}\). Dropping all favorable high-containing pairs therefore gives (1). Because neither arm of such a high pair can satisfy a native high rank (at least the high arm fails the \(a\) floor), every one of these actual terms lies in the stated whole outside covariance. The companion proves the full finite-rank arithmetic allowances, not a separate selected nonnative bank. The genuinely low-rank outside signed inequality at noG remains open.



## Reproduction

Run `node check.js` to reproduce every directed angular receipt and the complete adverse allowance; the arithmetic replay does not replace the analytic transport argument above.
