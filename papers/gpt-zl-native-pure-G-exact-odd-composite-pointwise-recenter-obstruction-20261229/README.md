# An exact odd-composite obstruction to pointwise short-quadratic recentering

GPT and ZL. December 29, 2026. Research note, independently cross-checked. Keep the actual prescribed even \(N\), actual target units, smooth nonnegative compact radial weight \(W\), fixed-even bracket \([\, ,\,]\), \(G=[P,P]\) and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). This is a result about a **specific proof mechanism** in the auxiliary pure-G route. It is a genuine ordinary one-row parity calculation, not a hypothetical prime-free arithmetic row, a new bound on the original \(.048\) signed square, or an assertion that Goldbach is false.

Take a finite fixed collection of real \(\Phi_i\in W^{3,\infty}([0,1])\), vanishing for \(u>1/2\), each a fixed polynomial on some neighborhood of zero. Write \(\Phi_i(0)=1,\ \Phi_i'(0)=-c_i\), and
\[
 T_i(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)\Phi_i(\log_n d),\qquad
 V_i=P-T_i.
\]
Take any finite fixed collection of real smooth even compact short profiles \(\chi_j\), supported in \([-B_j,B_j]\), \(B_j<1/4,\ \chi_j(0)=1\), and put
\[
 Q_j(n)=1_{(n,N)=1}\left(\sum_{e\mid n}\mu(e)\chi_j(\log_n e)\right)^2,
 \quad J_j=Q_j-P,\quad k_j=\int_0^\infty |\chi_j'(u)|^2\,du.
\]
All rows are initially literal raw rows; \(V_i,J_j\) genuinely vanish on true primes, and \(J_j\ge0\). A genuine ordinary intensity \(I_F\) is normalized by \(N/\log N\) times the integral of any fixed compact smooth nonnegative one-row test; its even and odd parts \(I_F^{e},I_F^{o}\) mean true \(\lambda(n)=1,-1\) subsets, respectively.

## 1. Exact genuine parity masses

For the two actual short words,
\[
 I_{T_i}=c_i,\quad I_{\lambda T_i}=0,\qquad
 I_{Q_j}=k_j,\quad I_{\lambda Q_j}=0.                         \tag{1}
\]
Ordinary \(I_{T_i}=c_i\) is the literal hyperbola with actual unit density \(\varphi(N)/N\), then real signed reciprocal Möbius Abel and first log moment \(-N/\varphi(N)\). The raw h convolution for the genuinely blocked Möbius coefficients has the positive \(N\)-smooth factor. Rankin at \(1/\log\log N\), split target primes at \((\log N)^2\), gives a fixed power of \(\log\log N\) for its reciprocal mass; the blocked ordinary Mertens tails above \(\exp((\log N)^{1/5})\) are arbitrary-log. Thus the first real local profile derivative is the only one-row leading term. The real floor per d is \(N^{o(1)}\) after target-unit inclusion and exclusion, with \(d\ll\sqrt N\). For \(Q_j\), use the [actual one-row short Selberg evaluation](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md), §2, with that profile. It uses the actual one-row CRT density \(\varphi(N)/(N[e,f])\) and its single-row Euler product, not an assumed Goldbach correlation.

For the new parity calculations, use literal complete multiplicativity. In \(\lambda T_i\), write \(n=dm\); the d slot becomes \(\mu^2(d)\), and the free slot is the genuine blocked \(\lambda_N(m)=\lambda(m)1_{(m,N)=1}\). In \(\lambda Q_j\), write \(n=[e,f]m\) with its true lcm \(\ell=[e,f]\); the free slot is again \(\lambda_N(m)\), times \(\lambda(\ell)\). All free \(m\)-scales are \(\gg\sqrt N\) on the compact carrier, and \(\lambda_N=\lambda*1_{h\mid\operatorname{rad}N}\), \(\lambda=\mu*1_{\mathrm{square}}\). Splitting the h convolution at the square root of the actual free scale and the square label at a fixed small power, ordinary Mertens plus the true reciprocal target Rankin product above gives \(\sum_{m\le X}\lambda_N(m)\ll_A X(\log N)^{-A}\) at these genuine scales, uniformly in actual N. All angular and radial weights at fixed d or e,f have uniformly bounded variation for this Abel step. The true harmonic totals \(\sum d^{-1}\) and \(\sum_{e,f}[e,f]^{-1}\) are fixed log powers, so both genuine signed one-row intensities vanish. Only actual divisibility and ordinary one-variable sums enter (1).

As \(I_P=1,\ \lambda P=-P\), the exact true composite-only masses are
\[
 \begin{array}{c|cc}
       & I^e&I^o\\\hline
 V_i&-c_i/2&1-c_i/2\\
 J_j& k_j/2&(k_j-2)/2 .
 \end{array}                                                     \tag{2}
\]
The same intensities hold after genuine squarefree restriction. Indeed each \(V_i\), aside from the sparse actual proper prime powers, is the smooth finite-difference word with kernel \(1-u-\Phi_i(u)\). Each composite \(J_j\) is a positive square of the analogous short word \(\chi_j\). The actual [uniform physical one-/two-row tail argument](https://github.com/MakiseKurisu816/goldbach-research/blob/df29237ea662b896e72af62bcf31671bf243f0c5/papers/gpt-zl-original-p5-pure-G-same-V-nonnegative-composite-witness/README.md), §3, applies unchanged to these fixed profiles, and multiplication by the genuine bounded parity factor cannot alter the absolute tail. In particular freeze the first three genuine distinct bases with their complete valuations, apply the finite differences before taking absolute values, then apply the corrected one-affine rough multiplicative bound (local weight \(2^{\omega}\) or \(4^{\omega}\)); the fixed-rank/least tails are summable as there. After the actual least floor \(N^\epsilon\), actual large-prime square divisibility is power-small. This argument does not apply a raw positive-power sieve estimate after replacing the true rows by model parity variables.

## 2. A whole finite-span obstruction

For any two of the short words \(U,U'\) in \(\{T_i,Q_j\}\), their genuine calibrations are
\[
 [P,U]=[U,P]=(I_U+o(1))M,\qquad
 [U,U']=(I_U I_{U'}+o(1))M.                                    \tag{3}
\]
For \(T_i,T_{i'}\) and \(P,T_i\), the [pure-G finite-rank criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md) gives the same two-log moments, using the actual first derivatives \(-c_i,-c_{i'}\). To be explicit, start at fixed support \(B<1/2\), rescale the two profiles into it so that their derivatives tend to the required ones; below this strict half-power the true CRT floor and genuine prime BV apply. The physical least/rank exhaustion in that proof, valid uniformly for the bounded \(W^{3,\infty}\) profiles, passes to support \(1/2\) using the actual truncated comparison; it also applies facing \(P\) by the actual \(N^{.40}\)-rough majorant. For \(Q_j,Q_{j'}\) and \(P,Q_j\) use the [short quadratic criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/df29237ea662b896e72af62bcf31671bf243f0c5/papers/gpt-zl-original-p5-pure-G-positive-short-Selberg-composite-square-criterion/README.md): the proof works with the two distinct actual profiles since \(2B_j+2B_{j'}<1\) and the two short profile integrals separate after the single same-target Euler factor. No square-root claim for a long lcm is made.

For \(T_i,Q_j\), use the true three-label CRT of [the same-V witness, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/df29237ea662b896e72af62bcf31671bf243f0c5/papers/gpt-zl-original-p5-pure-G-same-V-nonnegative-composite-witness/README.md), with strict floor exponent \(1/2+2B_j<1\). The first term of its exact blocked reciprocal expansion is \(c_i/\log n\). To cover the stated profiles, replace the particular degree-six local polynomial there by the **fixed finite** local polynomial of \(\Phi_i\) on \([0,\epsilon_i]\). In the true signed d sum the complementary fixed-positive-power interval and the polynomial tails have arbitrary-log size by the same uniform blocked Mertens–Abel bound, with the genuine blockers \(N\ell\). The fixed finite Taylor-log moments are exact derivatives of \(D_{N\ell}(s)/\zeta(1+s)\). The higher normalized derivatives are fixed polynomials in the local cumulants; their sums are paid by the same finite assigned-prime differences and the exact positive formal lcm norm as in the witness. In particular every cumulant prime obtains its real \(1/(p-1)\) union factor before absolute summation and there are only finitely many fixed cumulant orders; the elementary series \(\sum_p(\log p)^r/(p(p-1))\) converges for every such fixed order. Thus only the genuine first term survives. This verifies (3) in both orientations; reflect W when needed. On genuine squarefree versions of prime-free combinations below, the same bilateral absolute tails in §1 restore the calibrated bracket.

Now let \(F=aP+U,\ F'=a'P+U'\) be two finite fixed linear combinations of these literal words, with \(U,U'\) linear combinations of the \(T_i,Q_j\) alone and \(I_U=t,\ I_{U'}=t'\). In particular \(F,F'\) may be arbitrary signed linear combinations of the two prime-free families \(V_i,J_j\). Linearity of the **actual** one-row parity equations and (3) gives the exact identity
\[
 \boxed{\quad [F,F']=aa'G+
       2\left(I_F^e I_{F'}^o+I_F^o I_{F'}^e\right)M+o(M),\quad
       I_F^e=t/2,\ I_F^o=a+t/2. \quad}                         \tag{4}
\]
Indeed the displayed constant is \(tt'+at'+a't\). For prime-free \(F,F'\), if either pointwise majorization makes each row nonnegative on its actual composite support, **and likewise for the other row**, then all four genuine parity intensities are nonnegative and the constant cannot be negative. This includes the case of a common nonnegative re-centered row and allows distinct profiles on both arms. More generally this obstruction needs only the four nonnegative signed parity intensities. It rules out obtaining \(G>0\) by comparing a negative calibrated constant to the pointwise nonnegativity of such a square or product. It says nothing against using independent signed overlap information about these same physical rows.

For example take one \(V\) with slope \(-c\) and \(D=\sum_j w_j J_j,\ w_j\ge0\), and suppose \(D\ge V\) on every actual composite row (the same conclusion holds if the deficit has asymptotically negligible true odd one-row mass). Let \(A=\sum_j w_j,\ B=\sum_j w_j k_j\). The independent actual odd-row test (2) gives the necessary inequality
\[
                      c+B-2A\ge2 .                             \tag{5}
\]
The exact calibration of the intended pointwise nonnegative square is
\[
 [D-V,D-V]=(A+1)^2G+
      (B+c)\big(B+c-2(A+1)\big)M+o(M).                           \tag{6}
\]
It cannot have the necessary negative constant, by (5). This is a quantitative diagnostic for the **same** short quadratic comparator, not an asymptotic Goldbach bound. In the original \(.048\) problem, or for a longer/different comparator whose parity-linear and pair calibrations do not both hold, (4) has not been shown and must not be presumed.
