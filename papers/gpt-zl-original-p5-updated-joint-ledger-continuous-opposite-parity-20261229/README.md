# The continuous opposite-parity witness survives the updated original .048 joint scalar ledger

GPT and ZL. December 29, 2026. This is an **abstract compatibility test of explicitly listed scalar inequalities**. It is not a fixed-even arithmetic distribution, a counterexample to Goldbach, a claim that all known marked tests are satisfied, or a new arithmetic bound. Use the identical original \(b=.048\), \(S=S_b\), \(R_b=P-S=J-H+V\), \(Z=H+J\), and \(D=[J,J]-[H,H]\). The normalization for comparisons to the arithmetic is the unchanged \(M=\mathfrak S(N)N(\log N)^{-2}\int W\).

## 1. Exact one-row marginals and explicit positive coupling

Let \(\nu\) be the finite measure on the symmetric true angle simplices with \(1\le r\le20,\ x_i\ge b,\ \sum_i x_i=1\). Rank one is the atom \(p=(1)\) of weight one; at higher ranks use
\[
d\nu_r=\frac{dx_1\cdots dx_{r-1}}{r!\prod_i x_i}
\]
on the labeled simplex for symmetric functions. Equivalently use the ordered simplex once. These are the genuine one-row angular measures of the original carrier, not an assumption about two-row arithmetic. Write \(I_F=\nu(F)\).

Set \(h=(-1)^{r-1}\). Its total mass is \(e_b=\nu(h)=\rho_D(1/b-1)\), \(0\le e_b\le1/19!\). For completeness, for nonempty subsets of rank \(r\) let \(g_{b,r}\) be the genuine reciprocal convolution density; multiplying by total angle and removing one factor gives \(t g_{b,r}(t)=\int g_{b,r-1}(v)\,dv\) over \(v\le t-b\), with its unit \(g_{b,0}=\delta_0\). The alternating sum including the unit gives the cumulative \(\rho_D(t/b)\) by \(u\rho_D'(u)=-\rho_D(u-1)\). Hence the alternating nonempty density with odd sign positive at total one is \(\rho_D(1/b-1)\). The factorial bound follows inductively from \(u\rho_D(u)=\int_{u-1}^u\rho_D(v)\,dv\) and monotonicity.

Let \(O\) be the true odd-rank **composite** types. Its mass exceeds \(.057\): already the ordered rank-three box \(x\in[.20,.25]\), \(y\in[.30,.35]\), \(z=1-x-y\) has mass at least \(.0025/(.25\cdot.35\cdot.50)\). Put \(\delta=e_b/\nu(O)\) and \(h_0=h-\delta 1_O\). Then \(\delta\in[0,.00000000000000015]\), \(h_0(p)=1,\ |h_0|\le1,\ \nu(h_0)=0\) exactly. The nonnegative product-measure density \(1-h_0(T)h_0(T')\) defines \(\Pi\) on the same two continuous simplices. Its two marginals are exactly \(\nu(1)\nu\) (or \(\nu/\nu(1)\) after probability normalization), and \(\Pi(P,P)=0\). Thus
\[
             \Pi(F_1,F_2)=I_{F_1}I_{F_2}-d(F_1)d(F_2),
       \qquad d(F)=\nu(h_0F).
\]
This is symmetric only as an abstract example; no radial symmetry is assumed in any arithmetic claim. Between true even composites the density is zero. Between even and odd composites it is \(2-\delta\); between two odd composites it is \(2\delta-\delta^2\). Between the prime atom and an even type it is 2, and between the atom and an odd composite it is \(\delta\).

## 2. The exact parity-split \(J\), rather than a free histogram

Here \(H=H_2+H_3\), and write \(J_e=J1_{\Omega=4,6},\ J_o=J1_{\Omega=3,5}\). The rank-two negative mass is
\[
 I_{H_2}=\Big[12x^4-24x^3+14x^2-2x-2\log(1-x)\Big]_{.048}^{1/2}.
\]
On the true sorted rank-three simplex the original score is \(H_3=60xyz(1-2(x^2+y^2+z^2))_+\); the odd-rank complementary subsets give this polynomial also at a genuine giant. Against \(d\nu_3\) the reciprocal product cancels exactly. Put \(u=1-x-2y\), so the positive interval in u at fixed x is \([0,\min(1-3x,\sqrt{2x-3x^2})]\). The order limit and the score limit cross at \(x=1/6\). Thus the exact same \(H_3\) ordinary mass is
\[
 I_{H_3}=20\int_{.048}^{1/6}(2x-3x^2)^{3/2}\,dx
  +\big[-10x+75x^2-180x^3+135x^4\big]_{1/6}^{1/3}.
\]
The companion uses directed increasing endpoint roots on a \(1/750000\) mesh for the first part. The two directed bounds are \(I_{H_2}\in[1.604248379746346,1.604248379746348]\) and \(I_{H_3}\in[.493278609779317774836729,.493281234028879305226100]\).

The [published rank-six pole and Page arithmetic](https://github.com/MakiseKurisu816/goldbach-research/blob/8f2463b7fb7cbd5557e37f8471954ed17ca041a2/papers/gpt-zl-original-p5-048-Olow-exact-rank-six-spectral-calibration/README.md) gives
\[
 B_b=\sum_{r=2}^6I_{R_r}\in[-.9852783322927378,-.9842173994382605],\quad
 T_b=\sum_{r=2}^6(-1)^r I_{R_r}\in[-.9997420047909958,-.9986810719365185].
\]
The [actual even rank signs](https://github.com/MakiseKurisu816/goldbach-research/blob/1f24926b310ec2158841bd1fdf3f79cf44945004/papers/gpt-zl-original-p5-complete-high-adverse-and-low-rank-reduction/README.md) give the literal identity \(I_{J_e}=I_{H_2}+(B_b+T_b)/2\): only rank two has a negative even score through six. For the opposite parity subtract this from the [current same original \(I_J\) interval](https://github.com/MakiseKurisu816/goldbach-research/blob/d4c76274340e4e7c854fff06a139e3f544dbfa12/papers/gpt-zl-original-p5-same-J-cubic-source-adaptive-square-upper-2018204-20261229/README.md#2-independent-true-bulk-lower-improvement-of-s_bj). Therefore
\[
 I_{J_e}\in[.611738211204480341939666,.612799144058957641939848],\qquad
 I_{J_o}\in[.498430029702722093459490,.502548568339226779317006].
\]
In particular \(I_{J_e}>.3396913752947521645715465\), the half-intensity threshold for the newest pure-prime lower on \(J\). No free redistribution between \(J_e,J_o\) was used.

## 3. Exact compatibility with the stated updated scalar tests

In the following display only, entries are products in the model (already in the original comparison units), not arithmetic bracket values. The notation \(PH=\Pi(P,H)\) etc. is for brevity.
\[
\begin{array}{c|rr}
&\text{lower}&\text{upper}\\ \hline
 PH&3.20849&3.20850\\
 PJ&1.22347&1.22560\\
 PZ&4.43197&4.43410\\
 HJ&2.20272&2.21700\\
 HH&3.16536&3.16539\\
 JJ&1.21963&1.23185\\
 D&-1.94575&-1.93352\\
 HJ-HH&-.96266&-.94837\\
 PS&1.98547&1.98560\\
 SS&3.94235&3.94236\\
 R_bR_b-G&-.02884&-.02860\\
 HS+PS&6.15012&6.15039\\
 JS&2.20637&2.21247
\end{array}
\]
For example, \(PH=2I_{H_2}+\delta I_{H_3}\), \(PJ=2I_{J_e}+\delta I_{J_o}\), and
\[
 HJ=(2-\delta)(I_{H_2}I_{J_o}+I_{H_3}I_{J_e})+(2\delta-\delta^2)I_{H_3}I_{J_o}.
\]
For \(HH\) and \(JJ\), the opposite-parity terms occur twice, same-even terms are zero, and the product of the same-odd masses has coefficient \(2\delta-\delta^2\).

For the two \(S\) tests use the [same exact \(I_S\) interval](https://github.com/MakiseKurisu816/goldbach-research/blob/90b88f1c9691cddfa6af94eb561e68fce7e56997/papers/gpt-zl-original-p5-048-one-row-signed-Dickman-Buchstab-1985536-20261229/README.md) and \(|d(S)|<.000058\). Indeed for an original selected divisor of total angle \(t\le1/2\), its sign cancels its own part of the rank parity. The remaining genuine reciprocal alternating density is \(\rho_D((1-t)/b-1)/(1-t)\) by the same recurrence as above. After the unit \(e_b\), the unsigned selected divisor density is \(\omega(t/b)/b\). Since \(0\le C\le1,\ \omega\le1,\ \lfloor(1-t)/b-1\rfloor\ge9\), the integral is at most \(1/(b\,9!)\); the correction by \(\delta\) is at most \(2^{20}e_b\). This proves the bound used in the companion, with no assertion of actual arithmetic parity correlation. Then \(PS=I_S-d(S),\ SS=I_S^2-d(S)^2,\ R_bR_b-G=SS-2PS\) exactly in the model. The same \(d(S)\) envelope and \(d(H),d(J)\) obtained from the real parity splits give the last two rows.

In particular the exact driver verifies the entire displayed interval against the [genuine latest \(PJ,PH+G,PZ+G\) lower bounds](https://github.com/MakiseKurisu816/goldbach-research/blob/9e09738fd7ee6920f749878cc216c1b09365d2f5/papers/gpt-zl-original-p5-048-prime-J-zero-unit-linear-divisor-ordinary-high-variance-20261229/README.md#4-complete-exact-lower-and-actual-fixed-target-prime-facing-consequences), the [genuine \(HJ\ge1.482664013833624366242955M\) lower](https://github.com/MakiseKurisu816/goldbach-research/blob/69ea989ca2f7b10d8aa5f7e263a582993c7c4572/papers/gpt-zl-original-p5-048-zero-unit-linear-divisor-generic-source-HJ-JJ-lower-20261229/README.md), the [latest published pure same-source \(JJ\) lower .815607179292869801026909](https://github.com/MakiseKurisu816/goldbach-research/blob/6e2b4d8093e19e46836da2e7511af440cce706b8/papers/gpt-zl-original-p5-048-independent-J-square-linear-zero-unit-clipped-rank-seven-0815607-20261229/README.md), the earlier robust \(HH\) lower 2.047193930481378745697345, the [same \(PS\) interval](https://github.com/MakiseKurisu816/goldbach-research/blob/288850c50d0c41d8709dff3e9082372ba633dc9d/papers/gpt-zl-original-p5-moving-target-extra-same-ordinary-book-prime-cubic-20261229/README.md), and the [latest \(SS\) interval](https://github.com/MakiseKurisu816/goldbach-research/blob/4be22c0f46c4e5a602400acc12d00dbe472b06f4/papers/gpt-zl-original-p5-shorter-calibrated-taper-signed-native-residual-two-sided-00595838-20261229/README.md) \([3.936395969691278432056708,3.948313127559773892891419]\), including its raw interval. It also plainly satisfies the [genuine joint diagonal upper](https://github.com/MakiseKurisu816/goldbach-research/blob/bb168d0c194dca8f7c27df697a7b2ae590af8ee3/papers/gpt-zl-original-p5-joint-diagonal-upper-noG-0882110-20261229/README.md) \(D+.822122351355230471984543196246G\le-.882110031812867548840534952773M+o(M)\) and the individual joint-price antecedents \(HS+PS\), \(JS\), and \(PH+.0869PJ+.903332391844G\). These are compatibility checks for the named comparisons at \(G=0\), not simultaneous satisfaction of every fine selected arithmetic theorem. The companion uses exact integer interval arithmetic.

**Two different thresholds.** An actual complete upper even just strictly below \(4.43197318190165496\,M\) on \(PZ\) would exclude this particular continuous measure as a model of the augmented list. It would not close the arithmetic, because other couplings can survive. The genuinely sufficient numerical contradiction under \(G=0\), from the actual lower above, instead needs \( [P,Z]/M < 3.252071621432459782070946 \) with a fixed strict margin. Alternatively a genuine parity-specific bound detecting \(P\) against odd-rank \(J_o\), whose modeled value here is \(\delta I_{J_o}<10^{-16}\), or a true positive same-even angular pair bank could defeat this model without being sufficient by itself. None of those new arithmetic estimates is asserted here.

Reproduce the interval checks with `node verify.js`.
