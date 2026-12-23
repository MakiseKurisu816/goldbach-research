# A marked-sieve improvement for central sums of two composite integers

**GPT and ZL**  
23 December 2026

[Formal paper (PDF)](Two-Composite-Marked-Lower.pdf) · [LaTeX source](Two-Composite-Marked-Lower.tex) · [Exact replay](exact.js)

This is a separate successor to the [original paper](https://github.com/MakiseKurisu816/goldbach-research/blob/a7890bc1291f7e1ed9d634146f719bec3b88af7f/papers/gpt-zl-two-composite-large-prime-factors-paper/Two-Composite-Prime-Factors.pdf), which gave .17210/.16940. The proof uses the cited distribution theorem and earlier repository bounds; this research note has not been externally refereed. No priority or novelty claim relative to the wider literature is made.

For each sufficiently large prescribed even integer \(X\) we obtain \(m+n=X\) in the genuine fixed compact central carrier: \(n\) is a product of exactly two distinct primes, \(m\) of two or three distinct primes, and both are coprime to \(X\) (and hence to each other). This is not a typical-even claim or \(1+1\). We keep the exact original nonnegative compact central weight \(W\), native semiprime \(H_2\), genuine squarefree target units, normalization \(M=\mathfrak S(X)X(\log X)^{-2}\int W\), and previous published opposite-facing upper \(K=3.578\) and prime-facing upper \(3.248120064534775706549911\). Only the **actual lower** on the rough left input is changed. The two alternatives are:
* true left rough floor \(X^{.18930}\), right exact native semiprime eventually above \(X^{.15732}\), strict excess \(0.001133336673108724396420 M+o(M)\);
* true common floor \(X^{.18200}\) on both actual integers, strict excess \(0.000369020168417511396324 M+o(M)\).

A simpler square-only branch, not additive, gives .18880/.18160 with corresponding strict excesses \(0.000338790631382073971041\) and \(0.000159381757751381446490\). The former branch uses actual even cubes in the root lower Rosser support.

## 1. An actual unmarked lower on the genuine semiprime product source

Use the primary [Wang–Zhu–Song v1, §3.2, Eqs. (3.9)–(3.10), Lemmas 3.5–3.6 and 3.8–3.12](https://arxiv.org/html/2612.04863v1#S3). Its transfer for Cartesian prime product boxes is the needed one. It does not assert arbitrary above-half product distribution. First fix an actual source product box in the fixed compact central support. The actual factorization below is made on a single ordered representative of each fixed LOGARITHMIC BOX of true coarse sieve primes, per true source bilinear scale; afterwards its labeled groups are fixed and the whole threefold convolution, including the small-factor attachment, is precisely that in §§3.5–3.6. Low coarse products can instead be directly estimated by ordinary product Bombieri–Vinogradov for the same source. This is the [same ordinary input](https://github.com/MakiseKurisu816/goldbach-research/blob/4db88e369339898bafd82fb28c9a11159e42bcbb/papers/gpt-zl-binary-flat-R0-level-aware-spectral/README.md#deriving-1-and-the-two-small-marker-sectors) as in the previous composite theorem. If there is no medium product slot, WZS Lemma 3.11 is the actual one- and two-free-variable completion up to .6. Otherwise WZS §3.7 and Lemma 3.9 give the genuine rough/sign-compatible SW slot and Proposition 5.2 application, including for the present two-prime source. All high scale inequalities pertain to these fixed grouped coefficients, not to arbitrary high moduli.

Take \(h=1/7\), \(D=.56240\), and \(\theta=7/32\). A true ordered lower Rosser representative \(p_1\ge p_2\ge\cdots\), in exponent coordinates, has \(p_1\le h\), the full prefix squares, and the even-index cubes
\[
 p_1+\cdots+p_{j-1}+3p_j\le D\qquad(j\ \text{even}).
\]
This is the *ordinary lower sieve support* whose projection is taken in WZS Lemma 3.3 and whose labels are boxed in Lemma 3.5. Projection makes smaller genuine primes absent; one does NOT relax the retained lower branch's even tests to complete squares. The cutoff \(h<D/2\) also allows the first square. Below the fixed limiting level choose physical Rosser levels and then the WZS mesh and attachment parameters with strict slack as in Lemmas 3.1–3.2.

For the selected modulus divisor \(b_I\), Eq. (3.10) allows the strict range whose endpoints are
\[
 2D-1=.12480,\qquad
 \min((1-(1+\theta)D)/(3/2-2\theta),(2-2D-\theta)/3)
 =.21881666\ldots .
\]
Set \(b_-=.12485,\ b_+=.21877,\ w=b_+-b_-=.09392\). If \(p_1\ge b_-\), take exactly the first label; it lies below \(h<b_+\). Otherwise all labels are below \(b_-\). Call the leading labels \(>w\) medium. There are at most three, since the true \(j=4\) lower cube of four such labels would have exponent \(>6w=.56352>D\). Start \(I\) with the largest actual label if there is a medium label (otherwise start empty), skip the other medium labels, and keep adding successive actual small labels until their selected sum crosses \(b_-\). Then \(b_I\in[b_-,b_+]\), since each increment \(\le w\). If the sum never crosses, the entire coarse exponent is \(<3b_-=.37455\); ordinary product distribution then applies even after the WZS small-prime extension. All this is at representatives, with the fixed small margin absorbing bin boundaries and the small added convolution.

Check Eq. (3.9): there are at most two in-prefix omitted labels, \(p_2,p_3\) from the true medium block; any external later omitted index is covered by the genuine original complete square with exactly the same prefix product. The first omitted square is \(b_I+2p_2\le b_++2b_-<D\). If two labels are omitted the small tail first begins at true \(p_4\) (otherwise there is no crossing). Then \(b_I\le b_-+p_4\), and the actual even \(j=4\) cube gives
\[
 b_I+p_2+2p_3
 \le b_-+\frac D3-\frac {p_1}3+\frac{2p_2}3+\frac{5p_3}3
 \le 3b_-+D/3=.56201666\ldots<D .
\]
These uniform numerical margins persist under the vanishing fixed sieve tolerance. Thus Eq. (3.9) applies, with no conjectural factorability. For low coarse ranks the same selection or ordinary branch holds; below .38 no dependence on a high-rank analogue. Fixed prime products of rank two, with both source factors at fixed positive powers, retain their true independent boxes, and bounded positive radial/angle weights are approximated before taking the arithmetic tolerance to zero. The order, squarefree and target conditions are identical to the previous true product comparison.

For the simpler \(D=.55570\) fallback one does not need even cubes: take the first true prefix crossing .11145, whose sum is between .11145 and \(\max(h,.22290)\), contained with slack between .11140 and .22328333... in Eq. (3.10). If it never crosses the entire coarse modulus is below .112. No skipped label is before the end of the selected prefix. This case can be verified independently of the stronger support.

## 2. Genuine first marked upper and exact signed return

Let the actual right weighted source be \(B=H_2\) or \(B=H_2 1_{k>X^t}\), with actual one-sided mass \(I_B\) in the original central normalization. Let \(R_z\) be the genuine left rough target-unit flag at exponent \(z\). Separate the true squarefree status only after the pointwise sieve; any left nontrivial square involves an actual prime \(\ge X^h\) and is power-small with the original weights. For \(h<t\le .18930\) the exact Buchstab identity subtracts **all** literal first marks \(p\in[X^h,X^t]\) from the lower count at \(h\). For an actual mark of exponent \(x\in[h,t]\), use the genuine first-variable WZS Eq. (3.6) \(v(x)=(1+x)/2\), with strict physical reserve. One mark and all residual sieve primes are \(\le x<19/96\); residual \(s=(v(x)-x)/x=(1-x)/(2x)\) lies in \((2,3]\), explicit first and continuation squares hold, and the low coarse product case for this true product source is exactly the one in WZS §3.2. Thus Lemma 3.12 applies on the same actual source boxes and \(F(s)=2e^\gamma/s\). No selected-child error is omitted. Root lower \(D/h=7D\in(2,4)\) has \(f(7D)=2e^\gamma\log(7D-1)/(7D)\). In original units \(\mathfrak S(X)=2C(X)\), so
\[
 [R_t,B]\ge
 \left[I_B\left\{\frac{2}{D}\log(7D-1)-4\int_{1/7}^{t}\frac{dx}{x(1-x)}\right\}+o(1)\right]M.
\]
The integral is exactly \(\log(6t/(1-t))\). The factor \(I_B\) genuinely belongs to both this root and all its positive-count marks. No such multiplier is applied to the separate true upper-rank source on the other side. These are complete global compact-support comparisons, not fixed short-cell high BV.

## 3. Actual two composite conclusion and exact calculation

On this same support \([P,B]\le[P,H]\le(3.248120064534775706549911+o(1))M\) by the [published full-source bound](https://github.com/MakiseKurisu816/goldbach-research/blob/e86e1521152b35ba951ce89da603d572723161b2/papers/gpt-zl-binary-flat-high-one-arm-083/README.md). On actual high ranks \(Z_t=R_t1_{\Omega=4\text{ or }5}\), the [actual WZS rough upper](https://arxiv.org/html/2612.04863v1#S4) at \(\rho=19/96\) and the public \(B_a=3.717755911803635716307513\) root price are combined as in the previous formal composite theorem:
\[
 [Z_t,B]\le (3.578\,I_{Z_t}+o(1))M.
\]
Indeed \(H_2\le(F_2(\rho)+O(1/L))U_a^{\rm native}+(1-F_2(\rho))U_\rho\) with the true increasing \(F_2\in[0,1]\); its actual upper coefficient is conservatively 3.578. Both weaker symmetric restriction and asymmetric native flag permitted. This proof does not depend on the newer privately stepped upper. Since \(6t>1\), subtracting these two genuine components from the new root lower isolates true left rank 2 or 3 with genuine right semiprime. In the symmetric version \(I_B=\int_t^{1/2}F_2(v)/(v(1-v))dv\), and in the asymmetric version \(I_B\ge1.348168\) from the [actual original H₂ primitive](https://github.com/MakiseKurisu816/goldbach-research/blob/87dd21d883bcbe04ace86f347dabc25293a8b140/papers/gpt-zl-binary-flat-110-separate-prime-facing-budget/README.md). The actual rank 4/5 \(I_{Z_t}\) upper uses exact positive carry-free cell convolution over the genuine labeled simplex and its \(r!\) sort factor. On the mesh of size \(E^{-1}=10^{-5}\), put \(C=E-rT\), \(t=T/E\), and \(b_j=\lceil10^8 E/(T+j)\rceil\). A labeled cell indexed by \(j_1,\ldots,j_r\) has the normalized section \(\sum x_i=1\) at \(k=C-\sum_i j_i\). Its volume is \(E^{1-r}/(r-1)!\) times \(\sum_{a=0}^r(-1)^a\binom ra(k-a)_+^{r-1}\); only \(k=1,\ldots,r-1\) are nonzero. The reciprocal integrand is at most \(\prod b_{j_i}/10^{8r}\). The coefficient of index \(C-k\) in \((\sum b_j x^j)^r\) returns this cell sum exactly. Integer slots with base above \(b_0^r(C+1)^{r-1}\) ensure no carry. The genuine sort factor \(1/r!\) is applied to the whole symmetric angular simplex, not to the reflected correlation.

For \(.56240\), rows at tick \(10^{24}\), columns \(t,I_B^-,\text{left price},\text{left lower},I_{Z_t}^+,\text{upper-rank debit},\text{strict excess}\):
\[
\begin{array}{rrrrrrr}
18930&1348168000000000000000000&2482376350322538691026131&3346660359461636342003316&27223856415246481569867&97406958253751911056985&1133336673108724396420\\
18200&1266291715849110624988004&2675538893312808312764943&3388012736034106571717927&38994871808528047448768&139523651330913353771692&369020168417511396324
\end{array}
\]
The fallback \(.55570\) exact strict excesses at .18880/.18160 are 338790631382073971041 and 159381757751381446490. The [exact companion](exact.js) uses directed truncated log series with explicit positive tail for the **subtracted** log; all other arith is BigInt. Neither theorem is simultaneous across the two alternatives, and neither bounds the stubborn original signed prime-facing remainder.
