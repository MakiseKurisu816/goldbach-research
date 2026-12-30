# A directed four-mark upper on the complete ordinary high odd positive intensity

GPT and ZL, December 30, 2026. Keep the prescribed fixed even \(N\), target units and squarefree support of the same sharp auxiliary, not the original native rough detector. Write \(T_j=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^j\), \(C_2=4B_2\), \(C_3=24B_3\), with \(B_r\) the product of the actual own prime angles on genuine rank \(r\), and \(F_o=(T_2-P-C_2-C_3)/2\). On every genuine odd rank at least seven its positive score is independent of the tuned parameter in \(L_t=T_2-(P+C_2+tC_3)\). We prove the improved ordinary upper
\[
             I_{(F_o)^+_{\Omega\ge7}}\le .019933340493632937479615 .
\tag{1}
\]
This replaces the .026087988804326045144292 upper in the [three-least-prime predecessor](https://github.com/MakiseKurisu816/goldbach-research/blob/3da20688dcae3e581c343caca633a0e699deef02/papers/gpt-zl-original-p5-sharp-odd-composite-square-adverse-complete-lower-0624602-20261230/README.md). It is a one-row ordinary intensity bound, not a two-row formula or an independent reflected sign. Its use with the separately checked actual four-mark adverse tariff is explained at the end.

## 1. Exact positive representation and a genuine one-row change of variables

Use the actual four least prime angles \(x\le y\le z\le w\) of a squarefree odd rank at least seven. Retain the real remaining odd-rank cofactor \(v_4\). Put \(A_3=x+y+z\), \(A_4=x+y+z+w\), and
\[
 W_3(t)=\Pr(t+U+V<1/2\le t+U+V+z),\qquad U\in[0,x],\quad V\in[0,y].
\]
The probability means deterministic normalized rectangular integration. The first two finite differences of the actual clipped quadratic and the third difference give \(F_o=4xy\sum_{d\mid v_3}\mu(d)W_3(\log_n d)\). The fourth actual difference and complementary divisors in \(v_4\), which have opposite signs, give
\[
 F_o=-8xy\sum_{d\mid v_4,\ d<e=v_4/d}\mu(d)\{W_3(t+w)-W_3(t)\},\qquad t=\log_n d .
\tag{2}
\]
The complementary equality case cannot occur on a genuine squarefree nonunit. The function \(W_3\) is even and unimodal around \((1-A_3)/2\) by interval convolution. When \(d<e\), its difference in braces is therefore nonnegative. The actual positive contribution is bounded by just the smaller odd \(d\) terms, hence no unit \(d=1\) occurs on the positive side. Their actual complementary \(e\) has even rank at least two.

All ordinary integrals may first be taken on any fixed positive actual least-prime floor, with the usual true ordered prime-product density and genuine target units. Open the odd divisor \(d\) and its even complement \(e\) as two actual independent lists **within the same integer**; the product of their reciprocal angular densities is \(\omega_o(t/w)\omega_e((1-A_4-t)/w)/w^2\). This is the usual ordinary prime-product integral, obtained by summing fixed positive-power factorization ranks; a relaxation to the full nonnegative densities only increases it. There is no presumed joint distribution of reflected integers.

Use normalized mark coordinates \(u=x/w, v=y/w, s=z/w\), \(0\le u\le v\le s\le1\), and \(A=1+u+v+s\). Put \(h=((1-A_4)/2-t)/w\ge0\). If \(X,Y\) are the uniform centered integration coordinates in \([-1/2,1/2]\), define
\[
 \kappa_s(a)=\Pr(uX+vY\in[a-s/2,a+s/2]),\qquad k(h)=\kappa_s(1/2-h)-\kappa_s(1/2+h).
\]
This is precisely the nonnegative difference in (2), not a new probabilistic model. It is supported at \(h\le A/2\), and \(\int_0^\infty k(h)dh\le s\), from the integral of the positive single interval convolution. For fixed \(u,v,s,h\), put \(r=t/w\). Then the other cofactor angle divided by \(w\) is \(r+2h\), and the exact actual identity is \(w=1/(2r+2h+A)\). Consequently \(|dw|=2dr/(2r+2h+A)^2\). The factor \(8xy\) cancels the first two true prime reciprocals; \(dx\,dy\,dz\,dw=w^3du\,dv\,ds\,dw\), divided by \(zw=sw^2\); \(|dt|=w\,dh\) at that fixed scale. The two cofactor densities supply \(w^{-2}\). Thus the complete positive bound is
\[
 I_{F_o^+}\le 8\int_{0\le u\le v\le s\le1}\frac{du\,dv\,ds}{s}
       \int_0^{A/2} k(h)\,J(A,h)\,dh,
\quad
 J(A,h)=\int_{r\ge1,\ r+2h\ge2}
      \frac{2\omega_o(r)\omega_e(r+2h)}{(2r+2h+A)^2}\,dr.       \tag{3}
\]
The support \(r\ge1, r+2h\ge2\) automatically forces \(w\le1/4\). Fixed-floor restrictions may now be relaxed positively. In particular the upper works uniformly before the eventual floor removal.

A separate optional rank-seven split uses \(\omega_1(r)=1/r\) for \(r\ge1\), zero otherwise, and \(\omega_2(r)=\log(r-1)/r\) for \(r\ge2\). At rank seven precisely these rankings occur for the two residual factors. At ranks at least nine the exact positive product density in (3) is \(\omega_{o,\ge3}(r)\omega_e(r+2h)+\omega_1(r)\omega_{e,\ge4}(r+2h)\), where the indicated positive rough-cofactor densities have the genuine rank masks. This is a separate decomposition, not subtraction of unrelated estimates. The whole upper from (3) is slightly stronger than the sum of the two separately rounded estimates below.

## 2. Exact scalar enclosure of the true density and the physical kernel

To enclose all density factors, let \(E(r)=r\omega_e(r)\), \(O_3(r)=r\omega_{o,\ge3}(r)\), \(E_4(r)=r\omega_{e,\ge4}(r)\), and \(E_2(r)=r\omega_2(r)\). They are nonnegative nondecreasing. The ordinary delay equations from removal of the first prime give, away from the actual onset seams,
\[
 E'(r)=\omega_o(r-1),\quad
 O_3'(r)=\omega_e(r-1),\quad
 E_4'(r)=\omega_{o,\ge3}(r-1),\quad
 E_2'(r)=\omega_1(r-1).
\]
All four vanish through \(r=2\). For \(r>2\), the first derivative uses \(\omega_o(r-1)=(1+O_3(r-1))/(r-1)\). On the literal mesh \(i/m\), \(m=2048\), the upper rectangle for each integral of one derivative is its upper numerator at \(j/m=(i-m)/m\) divided by \(j-1\). Starting just after \(i=2m\) and rounding each increment upward at scale \(S=3\cdot10^7\) therefore bounds all four functions by induction. Their values also bound every interval by dividing the upper endpoint numerator by the positive lower endpoint, clipped at the respective true onset. This is an upper even at an onset; the zero endpoint may be retained.

Use the ordinary bound \(\omega_e\le .284\) from the predecessor. Since \(r\omega_o(r)\) has derivative at most .284 for \(r\ge3\), with value 1 at three, \(\omega_o(r)\le .284+.148/r\) for \(r\ge3\). For \(r\ge32\), the product in \(J\) is thus at most \(.284\cdot .288625\); its remaining integral is bounded by this constant divided by \(64+2h+A\). For rank seven the product is at most \(.110/32\) there, since \(\log(r-1)/r\) decreases past 32 and \(\log31<5\log2<3.47\). This proves the actual infinite tail, rather than dropping a rapidly decaying term.

Set the outer normalized mesh to \(1/n_0\), \(n_0=128\). For each \(h\)-cell and each possible lower endpoint \(A_0=1+(i+j+k)/n_0\) (the ordered mark indices \(i\le j\le k\)), precompute an upper on \(J\). With real \(r\)-cells from 1 to 32 of width \(1/n_0\) up to 8 and \(4/n_0\) thereafter, use the above interval density uppers on \(r\) and \(r+2h\), retaining the actual support. A cell possibly meeting the onset is enlarged positively. Integrate the denominator at the lower \(A_0,h_0\) exactly:
\[
 \int_{r_0}^{r_1}\frac{2\,dr}{(2r+2h_0+A_0)^2}
   =\frac{2(r_1-r_0)}{(2r_0+2h_0+A_0)(2r_1+2h_0+A_0)} .
\]
Use directed integer scale \(S\) products and sums, and the directed infinite tail just proved, to bound \(J\) on the entire outward cell. The rank-seven and higher density products may be enclosed separately as nonnegative values.

For the actual kernel integration, fix a mark cell and take baseline \(u_c=(i+1/2)/n_0, v_c=(j+1/2)/n_0\). Replacing \(u,v\) by their centered baseline moves \(uX+vY\) by at most \(1/(2n_0)\), pointwise in the true integration coordinates. Thus an upper for \(\kappa_s(1/2-h)\) is the baseline kernel with radius \(s_+/2+1/(2n_0)\), and a lower for \(\kappa_s(1/2+h)\) has radius \(s_-/2-1/(2n_0)\) if positive, or zero otherwise. Keep the true centers as functions of \(h\) in both of these inequalities. The baseline CDF at \(a\) has numerator
\[
 (a+(u_c+v_c)/2)_+^2-(a+(u_c+v_c)/2-u_c)_+^2
 -(a+(u_c+v_c)/2-v_c)_+^2+(a-(u_c+v_c)/2)_+^2
\]
over \(2u_cv_c\). Its exact primitive replaces squares by cubes and divides by three. Hence the mean of the outward difference over each full \(h\)-cell is evaluated exactly by these two CDF primitives, with all angles represented in integer ticks \(1/(4n_0)\). It bounds the actual mean of \(k\), which is nonnegative; its upper may also be clipped at one. Multiply by the genuine constant upper on \(J\) over that cell. Include every \(h\)-cell meeting \(h\le A_+/2\) in this positive sum. No unverified interpolation of the kernel is used.

For the ordered mark boxes with \(s\ge1/n_0\), use \(1/s\le n_0/k\) at the real lower third index \(k\), and the outward product volume divided by the actual equal-bin factorials. For the first missing bin \(s<1/n_0\), use \(J\le .284/3\), the genuine \(\int k\le s\), and the ordered \((u,v)\) area \(s^2/2\). This gives the complete tiny bin upper \(8(.284)/(18n_0^3)\). In particular there is no artificial minimum angle in (1). For the infinite \(r\) tail, the computed direct rank-seven split uses its separate bound; the main whole integral uses the whole positive density upper. All scales and operations are scalar one-row computations.

## 3. Exact certificate and legitimate downstream use

The companion uses integer endpoints and checked exact corrected integer quotients (small safe integers, with product comparisons and BigInt aggregate sums). At scale \(10^{24}\), the exact whole non-tiny upper is
\[
 19933280306187190951837,
\]
and the complete tiny allowance is \(60187445746527778\) ticks. Their sum is exactly the upper (1). For cross checks, the separate non-tiny rank-seven and ranks-at-least-nine bounds are \(14014101674657919681393\) and \(6013381831063358510107\) ticks, and the separate sum including the tiny allowance is \(20027543693167024719278\) ticks, slightly larger than (1). The density grid, \(J\) receipt, and integrated kernel volume are all replayed by `verify.js`; the proof of their inward and outward directions precedes computation.

As a downstream application only, use the already independently checked **actual four-mark adverse receiver** and rank-five reprice in the separate [complete four-least odd square note](https://github.com/MakiseKurisu816/goldbach-research/blob/4f87d532f6fbceabf3e6d9912ff7789b265008f5/papers/gpt-zl-sharp-odd-square-four-true-least-even-divisor-lower-0433188-20261230/README.md). Its coefficients for the true negative score opposite any nonnegative fixed-rank source are
\[
 K_3=3.439766819310933246570186,\quad
 K_5=1.940994692555748264453088,\quad
 K_{\rm hi}=2.921686087754630816875462 .
\]
Thus replacing the old positive one-row intensity by (1) in that actual reflected comparison, on a fixed floor first and restoring the real bilateral tail from the [sharp absolute exhaustion](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md), yields the direct odd-square lower
\[
 [F_o,F_o]\ge(-.330991029867594173499688-o(1))M .
\]
For the genuinely distinct tuned \(t=3/4\) score, rank three is nonpositive, with the same checked actual negative coefficient \(K_3(3/4)=1.720922058321343571443450\). The higher positive part is precisely the same \(F_o^+\) and the other two negative tariffs are unchanged. Taking the actual two adverse orientations and restoring \(L_{3/4}=2F_{3/4}\) gives instead
\[
 [L_{3/4},L_{3/4}]\ge(-1.049865576458355766850528-o(1))M .
\]
This improves the previous direct three-quarter lower by .324158080712472641007336M. Its sufficient independent upper threshold on \([P+C_2+\tfrac34 C_3,P+C_2+\tfrac34 C_3]/M\) is now \(18.950134423541644233149472\), still unproved. The \(t=1\) direct odd lower is not added to the stronger independent even-cubic lower for the same covariance. Neither rate is a Goldbach sign, an ordinary mass used as a reflected product, or a change of the original detector.

Reproduce the directed ordinary integral with `node verify.js`. The finite certificate is not a test of the two-row arithmetic inputs.
