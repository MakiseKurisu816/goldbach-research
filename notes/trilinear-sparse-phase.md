# A sparse product sieve with an additive phase and the trilinear consequence

We use the fixed-shift dispersion calculation of [TPM](trilinear-fixed-merge.md), and the **spectral test** in [SPT §1](sparse-product-trace.md). We give the changes to the product sieve including a rational phase, and redo the coefficient accounting in its application. No distribution assertion with independently varying residues is made.

## 1. The spectral square with an extra rational phase

Use the notation of SPT §1, with z odd,
\(M,D\gg1\) polynomially bounded, \((d,z)=1\) on the sequence of coefficients \(b_d,\ d\asymp D\).
Let \(B\ge1\) be a polynomially bounded integer **coprime to z**, and let a be any integer. For fixed smooth W supported on a fixed compact subinterval of the positive reals, with \(C_W\) as in SPT, we have
\[
 \begin{split}
 &\sum_{|t_\pi|\le T}\left|\sum_{m,d}W(m/M)e(am/B)b_d
                      c_{\pi,\infty}(md)\right|^2d\omega_\pi\\
 &\qquad\ll X^{o(1)} T^{32} C_W^2 M
    \left(\|b\|_2^2+\frac{M+BD}{z}\|b\|_1^2\right) .              \tag{1}
 \end{split}
\]
The sum is over all Maass forms as there; \(2\le T\le X^{O(1)}\). The same bound holds on each fixed sign by parity. In particular we do **not** charge a factor \(M^2/z\) to the entire right side.

Use SPT's positive test, diagonal estimate and transform bound (4). Write \(c=zj,\ x=4\pi M\sqrt{dd'}/c\). After the two Poisson summations the frequencies are
\[
       M(u/c-a/B),\qquad M(v/c+a/B),
       \qquad u\equiv d\alpha,\quad v\equiv d'\bar\alpha\bmod c,
\]
where \(\alpha\bmod c\) is a unit (simultaneous negation of the two unit classes does not matter). Hence
\[
       (Bu-ac)(Bv+ac)\equiv B^2dd'-a^2c^2\pmod{Bc}.                \tag{2}
\]
Both factors are nonzero, being units modulo z. This remains true when \(B\mid c\), or when a shares primes with B. If both absolute frequencies are at most \(R(1+x)\) for \(R\ge1\), both factors have size at most \(R Bc(1+x)/M\). Count the nonzero products in the single progression (2), then factor. Each pair comes from at most \((d,c)\) classes by the first congruence. Thus the count is bounded by
\[
    X^{o(1)} c^{o(1)} R^{o(1)}(d,c)
                 \left(1+\frac{R^2 Bc(1+x)^2}{M^2}\right).
\]
The progression modulus **Bc**, not just c, is important here. Sum the R dyads using SPT (4). Apart from \(T^{30}C_W^2 X^{o(1)}c^{o(1)}(d,c)\), the cost per c is at most
\[
 \left(M^2/c+B(1+x)^2\right)\min(x^2,x^{-1})
        \ll (M/D)\min(x^3,1)+B\min(x^2,x).
\]
Since \(x\asymp P/j,\ P=MD/z\), and \((d,c)=(d,j)\), either minimum sums with those gcd weights to \(O(X^{o(1)} P)\) as in SPT §2. This is immediate by dyads from \(\sum_{j\sim J}(d,j)\ll J\tau(d)\), using the higher power on the whole sum if \(P<1\). It gives exactly (1).

## 2. The new trilinear range

Keep the sequences, real N, \(X,\mathcal L,U,V,K,L,Q,u,k_*,l_*,\lambda,\epsilon\) of TPM §1. Assume the first two lines of TPM (1) and
\[
 \begin{split}
   3u-1.5+\lambda&\le l_*,\\
   u+1.5l_*+(.25-l_*)_+&\le1-\lambda,\\
   2.5u+l_*+(.25-l_*)_+&\le1.75-\lambda.                         \tag{3}
 \end{split}
\]
Then the estimate TPM (2) holds. If the l sequence on the opened coefficient has **prime support** and \(u-.5\ge(7/32)l_*+\lambda\), the second line of (3) can instead be
\[
                 .5u+1.5l_*+(.25-l_*)_+\le .75-\lambda.           \tag{4}
\]
For example .28 and .28, with \(u=.56\), are included by (3); .29 and .29 are included by (4) with the prime support. No endpoint equality is asserted.

The input TPM §§2–3 uses only its first two lines of (1). Use that calculation through the transformed positive square (4) there. Keep all notation, in particular \(F\asymp U/Q,\ H\asymp Q\mathcal L^5/V,\ b\mid N,\ b\le HX^{2\epsilon},\ B_f=fb,\ F/\mathcal L^{O(1)}\le f\le F\). The ordered pair \(l_1,l_2\asymp L\) satisfies
\[
        l_1\equiv l_2\equiv w\bmod B_f,\qquad
        (z,NB_f)=1,\qquad z=l_1l_2 .
\]
First remove equal pairs by the triangle inequality before Poisson in t. The price is
\(\ll X^{o(1)}\sum_f U L(K/B_f) H^2\ll X^{o(1)}U^2 H^2\)
since each l fixes w. Relative to \(U^2L/F\) it is \(O(X^{o(1)} F H^2/L)\), acceptable by the first line of (3). On the rest keep the zero-mode estimates and notation of TPM (5)–(9).

## 3. Smoothness, heights and the merged sum

For the fixed pair the m sequence of TPM (5) is the product of a smooth dyadic function in \(m/M\) and \(e(m\bar w_{B_f}/B_f)\), separately for the two signs. Indeed all other dependence on m is through the smooth cutoff, the Fourier transform at \(m K/(B_f i)\), and the Bessel variable. At fixed
\[
         Z_{\rm tr}=\frac{U\sqrt z}{4\pi\sqrt{(N/b) M D'}},
\]
separate the two absolute indices on their scaled logarithmic dyads, holding the Bessel variable times \(Z_{\rm tr}\) fixed, just as in [FD §1](fricke-single-giant-level-0599.md). The scaled derivatives of the smooth part are uniformly bounded: large \(M/(B_f L)\) is absorbed by Schwartz decay. Keep a smooth bump on the m dyad; the remaining Mellin phase there has polynomial derivative costs swallowed by arbitrarily many integrations by parts in the Fourier expansion. This is done before applying (1). No smoothness of \(e(m\bar w_{B_f}/B_f)\) is assumed.

The high regular heights may use the original large sieve costs of TPM. We record why these heights can be made negligible with the present derivative bounds. For Maass kernels, \(J_{\pm2it}(x)\) and \(K_{2it}(x)\) satisfy the differential equations
\[
     ((x\partial_x)^2\pm x^2)\mathcal J=-4t^2\mathcal J
\]
with respectively the plus and minus signs. Move the operator by parts against \(dx/x\) any fixed number r of times. On the support \(x\asymp Z_{\rm tr}^{-1}\ll X^{2\epsilon}\), each application costs \(O_r(X^{4\epsilon})\) in any fixed seminorm, before division by \(4t^2\). Use the usual real-transform bounds of TPM on the resulting rescaled smooth functions. Thus above \(X^{4\epsilon}\) the gain is arbitrarily many powers of \(X^{-\epsilon}\), enough even using the ordinary merged length in TPM; the number of iterations is allowed to depend on the fixed \(\epsilon\). The same reasoning or ordinary large-order decay applies to the holomorphic kernels. At heights up to \(X^{4\epsilon}\), even the exponent 32 of T in (1) costs a fixed \(O(\epsilon)\) in the final exponent.

Use TPM (7) with \(A=N/b\). For fixed e,d,h there, the first leg now has the form
\[
  \sum_{m',d'} W(m'/(M/h))\,e(\pm h m'\bar w_{B_f}/B_f)
       \, b^{(e)}_{\pm e d h d'}\,c_{\pi,\infty}(\pm m'd'),
       \qquad d'\asymp \frac{D'}{e d h},\quad (d',z)=1 .
\]
All signs are fixed before the estimate. In particular (1) applies with unchanged denominator \(B_f\), whether or not h is a unit at that modulus. Each \(b^{(e)}\) is supported on at most \(H^2\) entries by the actual difference \(n=h_1l_2-h_2l_1\). Thus its subsampled sequence has \(\ell^1\) norm bounded by H times its \(\ell^2\) norm. After Cauchy over the spectra the other leg costs at most
\(X^{o(1)}T\sqrt e(1+\sqrt N/z)^{1/2}\)
as in TPM. Sum h by Cauchy, using \(h^{-1/2}\) from \(\sqrt{M/h}\) and divisor multiplicity on the subsampled norms. The \(d\mid A\) sum and the number of e per level cost \(X^{o(1)}\). The new analogue of the last parentheses in TPM (6) is therefore
\[
    \left(1+H\sqrt{M/z}\right)\sum_e\sqrt e\,\|b^{(e)}\|_2
                       +H\sqrt{B_fD'/z}\,\|b\|_2 .                   \tag{5}
\]
Here the last term again cancels the ramified \(\sqrt e\) exactly. The replacement for \(X^{20\epsilon+o(1)}\) in TPM (6) can be taken to be \(X^{100\epsilon+o(1)}\): \(T^{16}\) on the first norm and T on the second, and \(T\le X^{4\epsilon}\). The exceptional transform still costs \(1+(\rho_M\rho_D)^{-7/64}\) up to \(X^{o(1)}\). For the holomorphic and continuous pieces the ordinary two separate sequences of lengths \(M,D'\ll z\) suffice as in TPM.

## 4. The three costs

For the distinct l pairs retain \(l_1\equiv l_2\bmod B_f\) even in TPM (8). The calculation there is unchanged in each gcd group g until Cauchy. Now \(g\ll L/B_f\), \((g,B_f)=1\), and the number of such pairs is \(O(L^2/(B_f g^2))\). Consequently
\[
 \sum_{\rm pairs}\sum_e\sqrt e\,\|b^{(e)}\|_2
              \ll X^{o(1)}\frac{L^2H}{\sqrt{B_f}}\sqrt{\rho_D}.
                                                                    \tag{6}
\]
For the unweighted norm the bound of TPM (9) is \(O(X^{o(1)}L^2H/B_f)\), since equal pairs are gone.

Suppress the common factor \(X^{110\epsilon+o(1)}C_z\), \(C_z=X^{(.25-l_*)_+}\). Restore \(U\sqrt M/B_f\) in (5) and sum over the pairs and f. For the first two terms the outer \(\sqrt{\rho_M}\) and (6)'s \(\sqrt{\rho_D}\) absorb the exceptional factor. Their costs are at most
\[
      U L^{5/2}H\sum_f B_f^{-1}
        \quad\text{and}\quad U L^2 H^2\sum_f B_f^{-1/2}
            \ll X^{o(1)} U L^2 H^2\sqrt F
                 \quad\text{for the second}.
\]
For the third term \(\sqrt{D'}\) supplies the needed \(\sqrt{\rho_D}\). Its cost is at most
\[
                     U L^2 H^{5/2}\sum_f B_f^{-1}.
\]
As \(\sum_f B_f^{-1}\ll X^{o(1)}\), after division by \(U^2L/F\) the three exponents, including the common factors, are bounded by
\[
  (.25-l_*)_++130\epsilon+o(1)+
       \max\{u+1.5l_*-1,\ 2.5u+l_*-1.75\}.
\]
This proves the assertion under (3).

For the variant (4) improve only the first term. For distinct primes \(l_1,l_2>H\) the integer \(h_1l_2-h_2l_1\ne0\) is coprime to z, so \(e=1\). At a fixed pair the map from the two h variables to n is injective. Hence
\[
 \|b\|_2\ll\min\{\sqrt{D'},\ \sqrt{H(1+D'/L)}\}.
\]
This gives \(\|b\|_2(1+\rho_D^{-7/64})\ll H\): for \(D'\ge L\) use \(D'\ll HL\); below L the relative cost in the second factor is at most a constant times \(L^{7/64}/\sqrt H\), maximized at \(D'\asymp H\), and this is bounded by the extra hypothesis. The \(\rho_M\) factor is still absorbed by the outer square root. The pair count \(O(L^2/B_f)\) thus improves the first total to
\[
           U L^{5/2}H\sum_{f} B_f^{-3/2}
               \ll X^{o(1)} U L^{5/2}H F^{-1/2},
\]
using \(f\gg F/\mathcal L^{O(1)}\). Its relative exponent is now at most \(.5u+1.5l_*-.75+(.25-l_*)_++130\epsilon+o(1)\). This proves (4) under the stated prime restriction.

The estimate concerns fixed-N progressions with genuinely separated coefficients. It does not assert a sign for the sum remaining after such progressions have been removed.
