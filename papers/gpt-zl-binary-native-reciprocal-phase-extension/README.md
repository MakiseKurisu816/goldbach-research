# Keeping the reciprocal real phase in the Pascadi dispersion bound

**GPT and ZL.** This note bounds a complete native marked rectangle, not selected prime-factor configurations and not the net signed complement. It gives a larger range on the genuine fixed-\(N\) central contribution by the proof transfer below. The integer target \(X=N\) is fixed, not averaged. The only external new analytic input is A. Pascadi, *Sums of Kloosterman fractions and applications*, arXiv:2611.34917, [PDF](https://arxiv.org/pdf/2611.34917).

## 1. Modified dyadic estimate

Use \(M_1\ge M_2\) for the two dyadic lengths, \(A\) for the variation of the integer numerator label, \(\vartheta\ne0\) for the fixed integer multiplying that label, and \(\mathcal L\) for Pascadi's amplifier. Set \(R_0=1+|\vartheta|A/(M_1M_2)\). Let
\[
S=\sum_{m\sim M_1,n\sim M_2,(m,n)=1}\alpha_m\beta_n
          \sum_{a\sim A}\nu_a e(\vartheta a\bar m/n).
\]
Take polynomial-height parameters as in the source, in particular \(A,\mathcal L,|\vartheta|\le (M_1M_2)^C\). With \(\mathcal L\ge C_0+2\log(2+2|\vartheta|M_1)\), one obtains
\[
|S|^2\ll_{\epsilon,C} X^\epsilon R_0^{C_1}
    \|\alpha\|^2\|\beta\|^2\|\nu\|^2
 \left[
  \frac{M_1^2}{\mathcal L}
 +\frac{M_1^{3/2}A}{\sqrt{\mathcal L}}
 +\frac{M_1M_2\sqrt A}{\mathcal L^{3/2}}
 + A M_2^{3/2}\mathcal L^2
 \left(1+\frac{|\vartheta|AM_1^3}{M_2^3\mathcal L^8}
           +\frac{M_1^6}{M_2^4\mathcal L^{14}}\right)^{1/8}
 \right] .                                                   \tag{1}
\]
Here \(C_1\) is a fixed absolute constant. In contrast to a direct use of printed (4.11), there is no isolated \(|\vartheta|A^2\) loss. We need only the displayed version using (4.12).

The source of the isolated loss in printed (4.11) is identifiable: the first quantity inside parentheses in (3.38) containing \(|\vartheta|\) comes from estimating \(E_2\) in (3.16). This is the error incurred by replacing the first *real*, nonreciprocal factor in (3.13) by 1 after divisor-switching. In Pascadi's local notation this factor is
\[
  E=e\big(-\vartheta\, d a_1/(g g_2u_1u_2\ell_2)\big).
\]
Instead treat the switched sum at the end of Proposition 3.3, (3.17), with \(E\) still inside. The switch and restrictions are unchanged. On every resulting dyad, after also splitting the sign of \(d\), its argument is \(R\,v\) with \(v\) in a fixed compact positive interval and \(|R|\ll R_0\), by (3.14). Here \(v\) is a product/quotient of the normalized dyadic variables. A fixed smooth cutoff equal to 1 on that interval, and Fourier inversion in \(\log v\), give
\[
 E=\int_{\mathbb R} b_R(t)\,v^{it}\,dt,\qquad
 \int_{\mathbb R}|b_R(t)|\,dt\ll(1+|R|)^2 .
\]
Indeed integrate twice by parts and split at \(|t|=1\); all derivatives up to order two of the cutoff and exponential are \(O((1+|R|)^2)\). This is uniform in the dyadic indices, including \(g,g_2\), or can be performed after their already-present dyadic subdivisions.

In the passage (3.20)–(3.24), the \(u_1,u_2,g,g_2\) factors of \(v^{it}\) are outside the inner absolute value and have modulus one. The \(d,\ell_2\) factors replace \(\gamma_{\ell_1,\ell_2,d,g}\) in (3.18) by \(\gamma_{\ell_1,\ell_2,d,g}(|d|/\ell_2)^{it}\), up to constant unit phases. The \(a_1\) factor replaces \(\nu_{a_1}\) by \(\nu_{a_1}(a_1/A)^{it}\); the second copy \(\overline{\nu_{a_2}}\) is unchanged. For the inner expression at each outer tuple in (3.18), polarize this mixed sesquilinear form using diagonal tests \(\nu^{(t)}+i^j\nu\), \(j=0,1,2,3\). Each test has norm at most \(2\|\nu\|\), and the outer weighted sum of absolute values is bounded by the sum of the four diagonal bounds. No symmetry or Hermitian property of the inner form is required for the complex polarization identity.

The modified \(\gamma\) has the same uniform bound as (3.19) and still has no dependence on \(u_1,u_2,a_1,a_2\) (or on the residue \(r\)). This is precisely what the proofs of Propositions 3.5, 3.7 and 4.6 need. In (3.27) the \(\gamma\)'s go into the squared inner sum; after expansion they stand as coefficients independent of \(u_1,u_2\). The diagonal estimate bounds both by their absolute values. The specific restriction that each coefficient is assembled only from \(e\mid dg\) is preserved too, since the unit twist is independent of \(e\). In the passage to (3.31), the inner Kloosterman sum is formed in \(u_2,h\) with those coefficients outside and they are bounded absolutely in both the \(\Delta_1=0\) and \(\Delta_1\ne0\) branches. In Proposition 4.6, the spectral weight \(w_{r,s,t}\) is obtained from the geometric tuples and the product of the four absolute \(\nu\)-entries. The already-extracted \(\gamma\)-bound does not change its residue incidence or weight distribution. Thus the Mellin correction only multiplies these bounds by \(O(R_0^{C_1})\) and does not insert a new dependence into the spectral test functions.

The printed condition \(|\vartheta|A\le M_1M_2\) in Proposition 4.6 is used to bound \(M_{\mathrm{spec}}H/(R_{\mathrm{spec}}S_{\mathrm{spec}}^2 C_{\mathrm{spec}}^2)\) in the inequality before (4.7). Retaining the ratio instead gives \(O(X^\epsilon R_0)\) there because \(GD\ll M_2\mathcal L/M_1\). In Corollary 4.5, (4.6), this ratio occurs additively in an explicit half power. It is therefore absorbed at polynomial cost in \(R_0\); the admissibility condition for the spectral parameter in Corollary 4.5 does not contain this ratio. In particular the choices of \(X_0,W_0\) around (4.7), the residue incidence counts, and the remaining proof of Proposition 4.6 are unchanged. Some harmless \(X^\epsilon\) factors can be redistributed. This proves the same (4.12) term up to \(X^\epsilon R_0^{C_1}\). Reassemble (3.38), with the \(E_2\) term absent, then the algebra in the proof of (4.11). Splitting by \(d=(n,\vartheta)\) reduces \(M_2,\vartheta\) together and leaves the ratio \(R_0\) unchanged; the bracket is nondecreasing in those positive lengths after simplification. If the natural orientation is opposite to \(M_1\ge M_2\), additive reciprocity and the same one-variable Mellin step for \(e(\vartheta a/(mn))\) swap them, still at polynomial cost in \(R_0\). This verifies (1) under the polynomial-height parameters being used.

## 2. The literal fixed-target sector

Use the repository's exact genuine outer marked packet. At fixed \(q,d|q,\beta\), the second Poisson frequency \(h=0\), common mark gcd \(g|X\), and genuine cofactors \(m=g u,m'=g v\) with \((u,v)=1\), the unequal-determinant sum has \(\ell\ne0\),
\[
 e_u(-(X/g)\ell\bar v)\,\Phi_0(\ell/(g u v/X)).
\]
The raw target for this dyadic sum is \(d\,gUV\) once the fixed outside factor \(Nq\) is divided out; as before, it suffices to bound the raw inner sum by \(gUV X^{-c}\). The exact two marked arrays are \(a_{g u},a_{g v}\), with \((guv,q)=1\), and \(|a_n|\le \tau(n)\log n\). Thus the \(U/u,V/v\) factors and true prime/Möbius structure are included, not replaced by a different convolution. The bound in (1) is for arbitrary arrays of these supports, so unlike replacing a prime or Möbius by a smooth surrogate it treats **every actual term** in the selected mark rectangles.

Cut the radial argument smoothly at \(X^\eta\), with a tiny fixed \(\eta>0\); the omitted sum is \(O(X^{-C})\) for any required fixed \(C\) by taking the decay order large. Treat signs and dyads \(A\) of \(|\ell|\) exactly. On any nonempty such dyad \(A\ll X^\eta gUV/X\), so for \(\vartheta=\pm X/g\) we have \(R_0\ll X^\eta\). Mellin inversion of the original radial weight on the separated dyads has \(O(X^{C_2\eta})\) loss (and any rapid tail can be made negligible). A further sharp marked-product inequality is imposed at a half-integer edge by finite Perron with logarithmic mass as in the companion work; a polynomial cutoff suffices, and the induced unit coefficient twists preserve all norms. None of these weight treatments assumes cancellation over \(q\) or introduces overlap credits. If the reduced product \(UV\) is below \(X^{1-\epsilon_1}\) for a fixed \(\epsilon_1>0\), the retained label count \(A\ll X^\eta gUV/X\) and the trivial estimate suffice after the factor \(1/(gUV)\), for \(\eta<\epsilon_1\). Otherwise \(UV\ge X^{1-\epsilon_1}\), so the source polynomial-height requirement holds for these native parameters. Use a logarithmic floor for the amplifier if needed. The squared norm factor is \(\ll UV A X^{o(1)}\). The remaining bracket therefore must be \(\ll g^2UV/A\), which is at least of order \(gX^{1-\eta}\) by the radial cutoff. It suffices that every term in the bracket is \(O(X^{1-c})\) before the arbitrarily small losses. Since the fully simplified bracket is nondecreasing in \(M_1,M_2,A,|\vartheta|\), its size may conservatively be computed using the actual **full** mark exponents (i.e. no division by \(g\)) on the right. This avoids any extra summation loss for \(g\), and \(\tau(X)=X^{o(1)}\).

Write \(x=\log_X\min(m,m')\) and \(y=\log_X\max(m,m')\) (dyad endpoints differing by \(O(1/\log X)\) are harmless). Near the square with \(x+y\ge 1-o(1)\), choose \(\mathcal L=X^{2y-1+\delta}\) for positive fixed \(\delta\) depending on the strict endpoint margin. At normalized exponent zero of \(\delta,\eta\), the non-spectral second entry is \(X^{x+1.5y-.5}\); the first and third have exponents \(1\) and \(1+1.5(x-y)\), respectively, and both are reduced by the choice of \(\delta\). The three possible leading spectral exponents are
\[
     2.5x+5y-3,\qquad 2.25x+3.5y-2,\qquad 2x+2.25y-1.25.
\]
For example the middle expression comes from \(A M_2^{3/2}\mathcal L^2(|\vartheta|A M_1^3/(M_2^3\mathcal L^8))^{1/8}\). Thus every native rectangle with fixed positive margins in \(x+1.5y<1.5\) and all three displayed exponents below 1 is removed near the balanced sector. In particular:
- the complete square with \(m,m'\le X^{12/23-\epsilon}\) is removed, after applying the already established sub-root and below-hyperbola estimates wherever \(x<.5-\kappa\) or \(x+y<1-\eta\); the critical middle inequality at \(x=y\) becomes \(5.75y<3\);
- the complete product region \(m m'\le X^{29/28-\epsilon}\) is removed in the same manner: for \(x\ge .5-\kappa\) and \(x+y\le29/28-\epsilon\), the middle exponent is at most \(3.5(29/28-\epsilon)-1.25(.5-\kappa)-2<1\) if \(\kappa\) is small enough. Each other inequality has ample fixed slack here.

This concerns the genuine central marked scalar only. Its removal from that signed scalar carries the same original normalization, and cannot be added to existing overlapping square or product estimates. No sign, no cancellation claim for the remaining large balanced sectors (e.g. \(x=y=.60\)), and no binary positivity conclusion follow.