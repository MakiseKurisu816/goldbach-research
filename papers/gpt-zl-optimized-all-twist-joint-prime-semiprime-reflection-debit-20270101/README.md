# Optimized entire-window joint disjoint-support reflection debit

GPT and ZL, January 1, 2027.

This supplement uses the definitions, compactification, ordered limits, fixed smooth taper and proof in [Every compact character twist in the prime minor](https://github.com/MakiseKurisu816/goldbach-research/blob/fb9bbec66c74bef3d011bc4ea72b60f610bae717/papers/gpt-zl-all-twist-prime-minor-reflection-prime-only-antisymmetry-20270101/README.md), sections 1–4, without alteration. It replaces the former scalar debit on the SAME selected taper window; no sign claim for the complement or Goldbach lower is made. Section numbers and equations below refer to that base paper unless defined here.

## 5. Joint disjoint-support improvement and optimized entire-window inequality

Use the companion [A joint prime--semiprime Bessel subtraction](https://github.com/MakiseKurisu816/goldbach-research/blob/9e1e8085131b7ffb64d78e557845920a7e33691b/papers/gpt-zl-joint-disjoint-prime-semiprime-bessel-favorable-debit-0122933-20270101/README.md) by GPT and ZL. Crucially the switch-square pays both \(P/2\) on actual primes and \(U\) (up to \(1+O(1/L)\)) on actual semiprimes; the supports are disjoint. In each fixed unit class of §3, for every fixed real \(c>-1\) the true integer score \(Z=U_\eta^0+cP\) satisfies
\[
 \limsup {\varphi(B)L\over N}\sum_{n\equiv a\bmod B}
          {Z(n)^2\over\nu(n)}v(n/N)
       \le (1/(1-2\eta)+2c^2)\int v,
 \quad (0/0:=0).
\]
There is no need to assert \(Z\) itself nonnegative when \(c<0\); the weighted Cauchy bound with positive \(\nu v\) uses only the displayed squared ratio. The ordinary principal density of \(Z\) in this very same class is \(1+c\). Hence the joint conditional Bessel inequality is
\[
    \sum_g|u_g(a,x)+c p_g(a,x)|^2
       \le B_{\rm sv}(1/(1-2\eta)+2c^2)-(1+c)^2 .
\]
This uses the true off-orbit Gram from §3, including principal subtraction on the same class. It does not change \(J_g\) or any inducing coefficient.

With \(d=1/(8(1+c))\), completing the **whole** involution instead of just its favorable spectral part gives the exact identity for (4), suppressing \(g,\omega_g\) and writing \([F,F]_R=\Re\langle F,F\rangle_R\):
\[
 \tfrac12\Re\langle p,J(p-u)\rangle_R
 =d[J(u+cp)-2(1+c)p,J(u+cp)-2(1+c)p]_R
       -d[u+cp,u+cp]_R-(1+c)[\Pi_-p,\Pi_-p]_R .
\]
Indeed square and use \(J^*J=1\), \(J=1-2\Pi_-\); ordinary radial reflection commutes with \(J\). Apply the same finite-menu smooth window to the first term, the preceding joint Bessel bound to the second, and the actual smoothed prime cost (6) to the third. We obtain (1) with the former total debit \(.191403+e\) replaced by
\[
       \frac{B_{\rm sv}(1+2c^2)-(1+c)^2}{8(1+c)}+(1+c)e ,
 \qquad e\ \ge\ \liminf_{\delta\downarrow0}\limsup_N
                              {\cal E}_{-,\delta}(N,W).             \tag{7}
\]
Arbitrarily small fixed tolerances are understood as before. The parameters \(c,W\) are fixed before \(N\). In particular this applies for a postulated or proved ceiling \(e\) **uniform for the chosen window**. For any predetermined ceiling \(e\ge0\), minimize (7) with \(1+c=\sqrt{3B_{\rm sv}/(2B_{\rm sv}-1+8e)}\), or approximate this value by fixed rationals. The resulting entire selected window lower is
\[
       \boxed{\ \mathcal T(N,W)\ \ge_{\liminf}\
         B_{\rm sv}/2-\tfrac14\sqrt{3B_{\rm sv}(2B_{\rm sv}-1+8e)}
         -\epsilon\ } .                                             \tag{8}
\]
One may also optimize using the *certified upper* \(B_+=2.531219895032600\), since the unoptimized cost is increasing in \(B_{\rm sv}\). With \(c=11/30\) the all-orbit positive reflection eigenspace alone has signed debit at most \(0.122932227655206220+\epsilon\). With \(e=0.0739738427700\), the upper (7) can be made less than \(0.220632015407969579828899\) before the freely selectable \(\epsilon\), as certified by the attached integer inequalities. Such an actual uniform bound on \(e\) is **not** proved here; the number is a sufficient ceiling for absorbing this *one whole annulus* with the stated WZS-dependent physical reserve if the other frequencies also cooperate. At the universal unconditional \(e=51/29\) the resulting whole-window lower is only \(-1.667858-\epsilon\), much too weak relative to that reserve. No proof or remaining-minor sign is implied.