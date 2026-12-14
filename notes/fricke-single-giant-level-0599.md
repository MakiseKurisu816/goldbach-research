# Dualizing the smooth spectral leg: level 0.599 on the single-giant input

Use [P58](single-giant-level-058.md), not the original smaller exponent range of [OSM](one-smooth-merged.md). This note proves P58 (2) with \(q\le N^{.599}\) and right side \(O(N^{.9997})\). The resulting bound in P58 (1) is
\[
 \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P
 \le\frac2E\int_0^\infty\varrho(t)
         \min\left(\frac{2000}{599},\frac{2E}{\min(t,3)}\right)dt
 <5.835.                                                            \tag{1}
\]
As there, this is an upper bound for the prime column on one scalar branch at each target, not for all labels or all columns.

The gain comes from **smoothness of the Fourier variable j after the second Poisson summation**. We transfer its Maass series from \(\infty\) to 0 by Fricke before merging. The dual index of typical size \(z/J\) now joins the other short index of typical size \(D'\), replacing the product \(JD'\) by \(zD'/J\). The direct estimate is also kept for shorter dyads and the other spectra are treated separately. None of the arbitrary original d coefficients are smoothed by this operation.

## 1. New range and the separated test

Use P58 (3) with \(Q\le N^{.599}\) instead of \(N^{.58}\), and \(\epsilon=10^{-7}\). We prove P58 (4) in this range with bound \(O(N^{.9996})\). In particular
\[
 .10-2\epsilon\le k=\nu K\le .25+2\epsilon,\qquad
 \nu(KM)=.5+\zeta,\quad |\zeta|\le5\epsilon,\quad
 \nu T=.5-\zeta+o(1),\qquad \theta=\nu Q-.5\le .099.
\]
The Maass argument is needed only for \(H_1=N^\epsilon Q/T\ge1\), so \(\theta\ge-7\epsilon\). Put \(B_1=Q/M,\ z=d_1d_2\asymp K^2\). P58 §2 gives, relative to \(QM K^2\), diagonal and Ramanujan ratios at most
\(N^{o(1)}H_1/K\le N^{-.00099}\) and \(N^{o(1)}H_1^2/Q\le N^{-.4}\).
In the rest take smooth signed dyads, \(J\ll N^\epsilon B_1,\ D'\ll H_1K\), and as there put
\[
 \rho_J=J/B_1,\quad\rho_D=D'/(H_1K),\qquad
 J,D'\ll z N^{-.00099},\quad
 \frac{JD'}z\ll N^{2\theta+2\epsilon+o(1)},\quad
 \frac{D'}J=N^{2\zeta+\epsilon+o(1)}\frac{\rho_D}{\rho_J}.             \tag{2}
\]
Here \(J,D'\) refer to the absolute values of the indices. At the top of the j range take a smooth cutoff with a fixed-factor transition; rapid decay of \(\widehat\psi_2\) pays this change. The bottom dyad may start with a bump supported above \(1/2\) and equal to one at 1.

For fixed \(d_1,d_2\), before restoring the factor \(M\sqrt z\), the Kuznetsov sum has trace argument
\(x=4\pi\sqrt{|j|N|n|}/(q\sqrt z)\).
For \(a=|j|/J,\ b=|n|/D'\) on compact positive intervals and
\[
 Z_*=\frac{Q\sqrt z}{4\pi\sqrt{NJD'}},\qquad
 u=\frac{\sqrt{ab}}{xZ_*}=\frac qQ,\qquad
 Z_*^2\asymp\frac{KMT}{N}\frac{N^{-\epsilon}}{\rho_J\rho_D},
\]
the nontrivial joint test is \(\psi_1(u)\widehat\psi_2(\pm a\rho_J/u)\) times the dyadic bumps. The test has arbitrary bounded fixed logarithmic derivatives in \(x,a,b\), uniformly in the indices and z: large arguments of the Fourier transform are absorbed by its decay with derivatives. Separate using a Fourier series in \(\log a,\log b\) on enlarged compact intervals. Retain smooth bumps equal to one on the required support in the two separated coordinates. Thus the j weight is a smooth compact bump \(g(|j|/J)\) times at most a log-phase included in g; its fixed derivatives grow at worst polynomially in the Fourier indices. Every fixed number of scaled derivatives of the corresponding test in x has arbitrary power decay in those same Fourier indices. This follows by repeated integration by parts in the two log coordinates with a smooth extension. They may be summed after all subsequent estimates. In particular **there is no arbitrary phase on the j sequence**, even though the coefficients at \(d_1,d_2\) are arbitrary.

Use the exact Fricke scaling from [H4 §4](hecke-fourth-lift.md) at level z, so the geometric sum is \(S(j\bar z,Nn;q)\), \((q,z)=1\), with no residual translation phase. The external factor is the same \(M\sqrt z\) as in P58. On each of the separated terms the height transform depends on the dyad parameters and z, not on the individual j and n. The spectral input and measures are P58 §3.

## 2. An elementary Fricke identity on the full cuspidal basis

Take an orthonormal Maass basis of trivial character diagonalizing all unramified Hecke operators and reflection. Denote a vector by F, its parameter by t, and its parity under reflection by \((-1)^\omega,\ \omega=0,1\). Let \(F^*(w)=F(-1/(zw))\). Its coefficients at infinity are those of F at 0 in the above normalization. Use \(c_{\mathfrak a}(n)=\sqrt{|n|}\rho_{\mathfrak a}(n)\) in the Whittaker convention of [Humphries §2](https://arxiv.org/pdf/1609.06740#page=5), and let
\[
 L_{\mathfrak a}(s)=\sum_{j\ge1}c_{\mathfrak a}(j)j^{-s},\qquad
 G_\omega(s,t)=\pi^{-s}\prod_{\pm}\Gamma((s+\omega\pm it)/2).
\]
These are Fourier series of the individual vectors, with **no division by a first coefficient**. We have
\[
 G_\omega(s,t)L_\infty(s)=(-1)^\omega z^{1/2-s}
                       G_\omega(1-s,t)L_0(1-s).                     \tag{3}
\]
Indeed use \(F(iy)\) if F is even and \(y\partial_xF(x+iy)|_{x=0}\) if it is odd. Their Mellin integrals against \(y^{s-1/2}dy/y\) are the left side up to a fixed nonzero constant depending only on parity, by
\(W_{0,it}(4\pi j y)=2\sqrt{j y}K_{it}(2\pi j y)\) and the Mellin integral of the K-Bessel function. In the odd case the factor \(y\partial_x\) adds a factor proportional to \(j y\). Under Fricke these functions become \((-1)^\omega\) times the corresponding functions at \(1/(zy)\) (differentiate the Fricke map in the odd case). This proves (3). Both ends are cuspidal, so the completed functions are entire. For a fixed vector, its Fourier coefficients are \(O_F(\sqrt j)\) by boundedness and Fourier inversion at \(y=y_0/j\) with a nonzero Bessel value. Thus the original series converges absolutely on \(\Re s=3\); (3) and Stirling give polynomial vertical growth on \(\Re s=-2\). The same holds inside the strip by the maximum principle after polynomial normalization and multiplication by \(e^{a s^2}\), \(a\downarrow0\): the Mellin integrals and reciprocal gamma factors give at most exponential growth there. These qualitative arguments are only for individual contour shifts. All quantitative bounds below are via the common gamma ratio and spectral norms.

For \(\widetilde g(s)=\int g(x)x^s dx/x\), this gives
\[
 \sum_{j\ge1}g(j/J)c_\infty(j)
 =\frac{(-1)^\omega}{2\pi i}\int_{(-2)}
          \widetilde g(s)J^s z^{1/2-s}
            \frac{G_\omega(1-s,t)}{G_\omega(s,t)}
                       \sum_{j'\ge1} c_0(j') (j')^{s-1}\,ds.         \tag{4}
\]
Fixed signs in the original sum are handled by parity, and one may conjugate the whole relation. Split the dual index into dyads \(j'\asymp U'\), and put \(w=J U'/z\). For \(w\le1\) shift that finite block to \(\Re s=3/4\), otherwise keep \(\Re s=-2\). There is no numerator gamma pole in this strip: the nearest possible real part is \(1+\omega-|\Im t|\ge1-7/64>3/4\) by Kim–Sarnak. For either line \(s=a+i v\),
\[
        \left|\frac{G_\omega(1-s,t)}{G_\omega(s,t)}\right|
                    \ll (1+|t|+|v|)^5 .                            \tag{5}
\]
For real t pair the gamma factors with opposite signs of t, so the exponentials cancel and the polynomial exponents are \(1/2-a\) each. For exceptional t the same bound follows by Stirling at large \(|v|\) and compactness for bounded \(|v|\), treating denominator poles by reciprocal gamma. The Mellin factor has arbitrary decay in v at polynomial cost in the Fourier indices of §1.

To make the height summation explicit, the regular Maass transform at height \(|t|\ge2\) can be bounded by
\[
      N^{16\epsilon+o(1)}(1+|t|)^{-8}                               \tag{6}
\]
besides the polynomially summable Fourier-index factors. In either Bessel kernel \(J_{\pm2it}\) or \(K_{2it}\), apply the equation with \((x\,d/dx)^2+x^2\) or \((x\,d/dx)^2-x^2\), respectively. These operators are symmetric for \(dx/x\); four integrations of the operators give the factor \(O(|t|^{-8})\). On the compactly supported transformed test the fixed scaled derivatives then cost \(O((1+Z_*^{-2})^4)\ll N^{16\epsilon}\) up to constants, since \(Z_*^{-1}\le N^{2\epsilon}\). Apply the regular bound [Lichtman, Lemma 8.3 (8.12)](https://arxiv.org/pdf/2309.08522#page=34) to this new test, partitioning into a bounded number of support intervals if necessary. The usual \(O(N^{o(1)})\) bound suffices for bounded real heights; for exceptional heights retain \(O(N^{o(1)}(1+Z_*^{7/32}))\). Thus the polynomial of degree five in (5) is summable against the paired \(T_0^2\) spectral norm on dyadic regular heights. No uniform estimates depending on the particular F from the preliminary analytic continuation are needed.

## 3. Dual and direct pairings on the same dyad

Use the n-coefficients \(b^{(f)}\) of P58 (6), including the unit phases from §1. For \(n=f n_0>0,\ f=(n,z^\infty)\), we now pair the dual j index with the n index **at the same cusp 0**. The exact identity is
\[
 c_0(j')\overline{c_0(N n)}
 =\sum_{\ell\mid(N,n_0)}\mu(\ell)
   \sum_{h\mid(j',n_0/\ell)}
     c_0\left(\frac{j'n_0}{\ell h^2}\right)
                  \overline{c_0(N f/\ell)}.                         \tag{7}
\]
Indeed (3) did not change the initial vector; unramified Hecke multiplication is valid at its Fricke cusp, with real eigenvalues and the inverse formula on the other factor exactly as in P58. This uses \((N,z)=1,\ (n_0,z)=1\), not \((j',z)=1\). The Fricke transform need not be the original vector or an eigenvector of Fricke. Signs can be dealt with on each parity subspace, and upper bounds on its squared norms follow from those on the full orthonormal basis.

On the line \(\Re s=a\) of (4), first extract the absolute coefficient
\(J^a z^{1/2-a}(U')^{a-1}\) on the dyad. The remaining \(j'\) coefficients (including their Mellin phase) are bounded. The merged sequence at 0 in (7) has length \(O(U'D'/(f\ell h^2))\), and its norm is bounded by
\[
 (N U')^{o(1)}\sqrt{U'/h}
     \left(\sum_b |b^{(f)}_{f\ell h b}|^2\right)^{1/2},
\]
by the same product divisor bound as in P58. The sum over h uses \(\sum_{h\ll U'}1/h\) and divisor multiplicity, so the result after also summing \(\ell\mid N\) is bounded by
\((N U')^{o(1)}\sqrt{U'}\,\|b^{(f)}\|_2\).
As usual one may retain an arbitrarily small fixed power for the unbounded \(U'\) sum. Apply the spectral large sieve at 0 and Cauchy with the single coefficient in (7). The paired cost apart from the height transform, the Mellin and gamma factors, and the above extracted coefficient, is at most
\[
  (N U')^{o(1)} T_0^2
     (1+\sqrt{U'D'/z})\sqrt{U'}\|b^{(f)}\|_2\,
               \sqrt f(1+\sqrt N/z)^{1/2} .
\]
Here use P58 §3's nonunit pre-trace estimate at \(Nf/\ell\), and the ordinary sieve at the Fricke cusp also for the merged index. The same dyadic singleton convention works at this odd level. This estimate is for each Mellin frequency; its coefficients on the merged leg do not depend on the individual spectral parameter. The gamma quotient depends on that parameter but has already been bounded as a scalar by (5).

Restoring the extracted coefficient times \(\sqrt{U'}\) gives
\[
          J^a z^{1/2-a}(U')^{a-1}\sqrt{U'}
                       =\sqrt J\,w^{a-1/2}.
\]
Hence after the dyadic sum the new length cost relative to the original \(\sqrt J\) is
\[
 \sum_{U'}(N U')^{o(1)}
       w^{a-1/2}\left(1+\sqrt{wD'/J}\right)
                     \ll N^{o(1)}(1+\sqrt{D'/J}),                    \tag{8}
\]
using \(a=3/4\) below 1 and \(a=-2\) above. This is absolutely summable, also justifying the rearrangements by first truncating heights and dual dyads, using (5)–(6) and then taking limits. The f sum has exactly the \(\sqrt f\) loss already covered by P58 (6). The direct method of P58, with its actual merged length, gives the alternative cost \(N^{o(1)}(1+\sqrt{JD'/z})\). The better of the two may be used at each pair of dyads before summing them.

Here is the short-dyad calculation, including the exceptional spectrum. Write \(p_*=\rho_J\rho_D\). Up to \(N^{30\epsilon+o(1)}\), (2), (6), (8), the direct alternative and P58 (6) leave the factor
\[
 \begin{split}
  &(1+p_*^{-7/64})\sqrt{p_*}
            \left[1+\min\left(N^{\theta_+}\sqrt{p_*},
                               \sqrt{\rho_D/\rho_J}\right)\right]\\
  &\hspace{35mm}\ll N^{(7/64)\theta_+ +2\epsilon+o(1)},
                  \qquad \theta_+=\max(\theta,0).                   \tag{9}
 \end{split}
\]
Indeed \(\rho_D\ll1,\ \rho_J\ll N^\epsilon\), and the nonconstant part uses
\[
          p_*^{-7/64}\min(N^{\theta_+}p_*,1)
                        \le N^{(7/64)\theta_+}.
\]
For clarity, the dyadic conversion \(\sqrt{D'/J}\) in (2) costs up to \(N^{5.5\epsilon+o(1)}\) in front of \(\sqrt{\rho_D/\rho_J}\). The \(N^{30\epsilon+o(1)}\) allowance before (9) covers (6) and this conversion together. The holomorphic and Eisenstein spectra are not dualized at all. Their original two lengths \(J,D'\) are each below z by (2), so P58 §3's separate large sieves with the unramified multiplier estimate of exponent zero still apply, with the factor \(\sqrt{p_*}\) and no positive length loss.

Reassemble with the same \(MK\), \(K^2H_1\) and \(\sqrt{B_1}\) as in P58. The relative off-diagonal exponent, with slack for all explicit powers, is at most
\[
    1.5k-.5+(.25-k)_++\theta/2+(7/64)\theta_+
             +\zeta/2+60\epsilon+o(1)<-.06 .
\]
The worst central values \(k=.25,\theta=.099,\zeta=0\) give
\(-.125+.0495+.099\cdot7/64<-.0646\). The overall saving for the square is now limited by its diagonal ratio \(N^{-.00099}\), not by the off-diagonal. Taking the square root gives the claimed \(O(N^{.9996})\) in the changed P58 (4).

## 4. Return to the original progression and prime column

Use exactly the Vaughan cutoff \(N^{.10}\) of P58 §4. Its short smooth-smooth case still has the two vanishing axes in P58 (8); the Weil error at this new bound is
\[
                  N^{.10+1.5(.599)+o(1)}=N^{.9985+o(1)}
\]
for each fixed rough divisor c. The longer terms use §3 above, because the support of b, the small c cutoff and all the d,m separations are unchanged. This proves P58 (2) with \(q\le N^{.599}\) and error \(O(N^{.9997})\). No statement is made at \(Q=N^{.6}\), where both the short d error and the long d diagonal calculation would lose their fixed slack.

Apply P58 §§5–6 with \(z_0=N^{.2995}\), so \(z_0^2=N^{.599}\). The rough expansion still has \(c\le N^\epsilon\), and the summed error \(N^{.9997+\epsilon}L^{O(1)}\) is \(o(H)\); the principal term is unchanged except for the new Selberg denominator. The cap is \(L/\log z_0=2000/599\). In the same endpoint recursion at \(n=10^5\), the upper sum is
\[
             n^{-1}\sum_{i<3n} b_i\min(2000/599,3.564n/i)
                         <5.1691,
\]
and the lower integral estimate through 3 remains \(>1.7595\). Thus the integral in (1) is at most
\((2/1.781)(5.1691+(3.564/3)(1.782-1.7595))<5.835\).
All steps retain the original large prime and the original weight in the iterated limits. Nothing here supplies a sign for the complementary sectors.
