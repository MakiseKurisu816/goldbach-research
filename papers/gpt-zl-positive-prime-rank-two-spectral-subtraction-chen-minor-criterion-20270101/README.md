# A positive rank-two subtraction for the prime itself: a fixed-target minor-frequency criterion

GPT and ZL, January 1, 2027. This applies the companion rank-two radial calibration to the **prime indicator**, not to the triple-minus-prime auxiliary detector. Its true comparator is nonnegative even when a simple real exceptional zero lies arbitrarily close to 1. We also give a conservative, independent published Chen margin for a fixed admissible wide central cutoff. No argument here proves the needed lower bound for the signed minor-frequency sum.

## 1. Exact sign and Fourier transfer

Use the actual fixed-target notation/scales and primitive packet estimates from the companion *A rank-two spectral correction for the literal prime-versus-triple correlation at a fixed even target*. In particular \(L=\log N,\ \ell=\log L,\ \epsilon>0,\ j<5/6,\ Q=2^{\lceil\log_2 N\rceil}\), \(\log D=L/\ell^{1+3\epsilon},Z=\log z=L/\ell^{1+2\epsilon}\). The removed grid union \({\cal U}\) comprises distances \(\le N^{j-1}\) to every reduced \(a/d,\ d\le D\). Let \(W_A,W_B\) be fixed smooth compactly central nonnegative radial weights, \(A=W_A P\), \(G_W=[A,W_B P]\), \(M=\mathfrak S(N)N\int W_A/L^2\), and \(y=\log(Nx)\). The nonnegative \(B_2\) is **literal on the stronger squarefree \(z\)-rough target-unit rows**: 1 on a prime, \(2u(1-u)\) on a semiprime with angles \(u,1-u\), zero otherwise.

Use the companion's actual blocked densities \(v_2=2/y+2c_1/y^2\), \(w_2=2d_1 e^{-(1-\beta)y}/y^2\) for \(B_2\); \(w_2\) is omitted in the absence of a relevant real primitive \(\chi_e\) of conductor \(\le D\). The densities for the prime indicator itself are exactly
\[
  v_1=1/y,\qquad w_1=-e^{-(1-\beta)y}/y .
\]
Indeed on the proper rough carrier the squarefree version of \(-L_*'/L_*\) divided by the actual \(\log n\) is \(P\). Its pole and simple-zero residues have opposite signs; the prime powers omitted in the packet estimates were paid in the companion. Define coefficients on the radial support by
\[
  a_N+b_N=(v_1+w_1)/(v_2+w_2),\qquad
  a_N-b_N=(v_1-w_1)/(v_2-w_2).
\tag{1}
\]
In the one-family case put \(a_N=v_1/v_2,\ b_N=0\). Our estimates \(yv_2=2+O(Z/L),\ |yw_2|=O(Z/L)\) are uniform with all fixed derivatives on the compact support. The two denominators in (1) are strictly positive for large \(N\); so are **both numerators**, since \(\beta<1,\ y>0\). Thus on every physical row
\[
  K_N(n)=(a_N(n/N)+b_N(n/N)\chi_e(n))B_2(n)\ \geq 0.
\]
When \(\chi_e\) is used, \(z>D\) ensures all nonzero rows are conductor units. The coefficients in (1) and every fixed derivative stay bounded, even as \((1-\beta)L\to0\); there is no inverse exceptional gap. The signed receiver is
\[
                R_P(n)=W_B(n/N)(P(n)-K_N(n)).
\]
The primitive principal and exceptional radial projections vanish identically as functions of \(x\): their matrix is \(\left(\begin{smallmatrix}v_2&w_2\\w_2&v_2\end{smallmatrix}\right)\), with desired column \((v_1,w_1)\). Therefore, by the exact adaptive contour, primitive involution \(\chi\mapsto(\chi\chi_e)^*\), numerator orthogonality and full-grid Parseval proof in the companion, for every fixed \(B\)
\[
 Q^{-1}\sum_{k/Q\in{\cal U}}|\widehat A(k/Q)\widehat R_P(k/Q)|
       \ll_{B,W,\epsilon,j} N L^{-B}.                          \tag{2}
\]
Only bounded derivatives were needed for those receiver estimates, not smallness of the coefficients. Inserting a formal exceptional term left of the adaptive contour is harmless as in the companion. The high-height prime packet remains unchanged.

With the convention \(\widehat f(\xi)=\sum_n f(n)e(\xi n)\), define the **signed, real**
\[
 S_{\rm min}=\frac1Q\sum_{k/Q\notin{\cal U}}e(-kN/Q)
                         \widehat A(k/Q)\widehat R_P(k/Q).
\]
Conjugate frequencies are paired. Exact no-wrap discrete inversion and (2) give
\[
              G_W = S_{\rm min}+[A,W_B K_N]+O_{B,W,\epsilon,j}(N L^{-B}).
\tag{3}
\]
There is **no** physical \(O(MZ/L)\) floor or comparator error in (3): the nonnegative term kept here is on the stated genuine \(z\)-rough support, where every central prime is present. In particular any sufficiently large positive signed \(S_{\rm min}\) dominating the freely log-small error suffices for \(G_W>0\) without an independent triple lower.

## 2. An unconditional physical mass in the comparator, with the central weight specified

We do not infer a quantitative Chen margin for an arbitrary narrow, user-chosen radial bump from a theorem proved on the full interval. The following construction gives one fixed wide central pair of weights; it suffices when the goal is an actual representation. Let \(M_0=\mathfrak S(N)N/L^2\), with the conventional binary singular factor \(2\prod_{p>2}(1-(p-1)^{-2})\prod_{p\mid N,\ p>2}(p-1)/(p-2)\). Use [Bordignon, Johnston and Starichkova, *An explicit version of Chen's theorem and the linear sieve*, Theorem 3, (2), §5 (104)–(108), Lemma 37, §9](https://arxiv.org/pdf/2207.09452). The unconditional **rough** lower count, up to \(o(M_0)\), is at least
\[
       c_0M_0,\qquad c_0=2\cdot10^{-4}e^{-\gamma_E},
\]
for ordered rows \(N=p+m\), \(p\nmid N\) prime, \(m\) prime or a product of two distinct primes, all its labels at least \(N^{1/8}\). Here their \(U_N=e^{-\gamma_E}\mathfrak S(N)\), not \(\mathfrak S(N)\). The rough claim uses the *actual proof* of Theorem 3, not the plain unrestricted theorem statement in isolation: the positive term in Lemma 37 is precisely \(S(\mathcal A,P(N^{1/8}))\); for squarefree surviving \(m\) let \(s\) count labels in \([N^{1/8},N^{1/3})\). If \(m\) has at least four factors then \(s\ge2\) and its credit \(1-s/2\le0\). If it has three and \(s=1\), the two remaining labels at least \(N^{1/3}\) occur in its switched \(S(\mathcal B,P(N^{1/3}))\) subtraction unless the prime \(p<N^{1/3}\), whose total costs \(O(N^{1/3})\). The case \(s=0\) at rank three is impossible since \(m<N\). Other triple charges are nonpositive. Every survivor of rank one or two has credit at most 1. Repeated large prime bases cost \(O(N^{7/8}+\sqrt N)\) by the divisor union, and \(m=1\) costs \(O(1)\). Thus the actual lower-bound right side evaluated in §9 counts only rough primes/semiprimes at this precision.

Here is an explicit support argument for taking this bound into the Fourier comparison. Choose a sufficiently small **fixed** \(0<\rho<1/10\). Remove \(p/N\) outside \([\rho,1-\rho]\). The corresponding count in this particular rough family is \(\le (C\rho+o_\rho(1))M_0\) with an absolute \(C\). For a prime \(m\), sieve the two affine forms \(m,N-m\) on the two intervals of length \(\rho N\). For a semiprime fix its smaller prime \(u\) with \(N^{1/8}\le u\le\sqrt N\), \((u,N)=1\), write \(m=uv\), and sieve \(v,N-uv\) on the two intervals for \(v\) of length \(\rho N/u+O(1)\). Both primes exceed \(N^{.01}\) except for the negligible \(p\le N^{.01}\) rows (at most \(N^{.01}\) originally). A dimension-two Selberg square with uniformly small fixed power trial range gives for each such interval
\[
 C'\mathfrak S(N)\rho N/(u L^2) + O(N^{.2}),
\]
also at \(u=1\) for the prime case. For example use trial divisors up to \(N^{.04}\) and sieve primes at most \(N^{.01}\); the local diagonal sum retains a fixed fraction of its full Euler product because its random-divisor expected logarithm is at most \((2+.01)\log(N^{.01})\) for large \(N\). Markov then applies at \(.04L\). Each modulus gives at most \(2^{\omega(d)}\) residue roots, so the total Selberg squared-coefficient discretization cost is \(N^{.08+o(1)}\), below \(N^{.2}\). The only extra local correction beyond \(\mathfrak S(N)\) is at \(u\), bounded by \((u-1)/(u-2)\le2\). The constants are independent of the chosen small \(\rho\). Indeed \(\sum_{N^{1/8}\le u\le\sqrt N}1/u\le\log 4+o(1)\) by prime Mertens, and there are at most \(N^{1/2}\) such \(u\). This proves the required collar bound.

Choose \(\rho\) once so \(C\rho<c_0/10\). Choose \(0\le W_A\le1\) smooth supported in \((\rho/2,1-\rho/2)\), equal to 1 on \([\rho,1-\rho]\), and \(0\le W_B\le1\) smooth compactly central, equal to 1 on the reflected support of \(W_A\). Then at least \((9c_0/10-o(1))M_0\) genuine rows have both weights one. Since \(z<N^{1/8}\) for large \(N\), the rough lower covers the *same* physical \(B_2\). On its semiprimes the lesser normalized angle is at least \(1/8\) and at most \(1/2\), so \(B_2\ge 2(1/8)(7/8)=7/32\); on its primes \(B_2=1\). Hence
\[
 [A,W_B B_2]\ge(63 c_0/320-o(1))M_0.                         \tag{4}
\]
No assumption about absence of a prime-plus-prime row was needed and no half-factor for interchanging the summands is inserted.

## 3. The exact lower threshold

In the absence of a relevant exceptional family, \(K_N=(1/2+O(Z/L))B_2\). From (3)–(4),
\[
 G_W \ge S_{\rm min}+(c_*-o(1))M,\qquad
 c_*=\frac{63}{640}(2\cdot10^{-4})e^{-\gamma_E}
      =\frac{63e^{-\gamma_E}}{3\,200\,000}>10^{-5}.
\tag{5}
\]
Here \(M=M_0\int W_A\le M_0\); replacing \(M_0\) by \(M\) weakens a valid lower bound. Thus even a **negative** minor lower such as \(S_{\rm min}\ge-10^{-5}M\) for all sufficiently large even \(N\) on this branch would force an actual prime pair. The constant is deliberately conservative and not a global count of missing representations. It is the *physical nonnegative reserve*, not an achieved inequality on \(S_{\rm min}\).

With a relevant real exception let \(b=(1-\beta)L\), and let \(x_{\min}>0\) bound the support of \(W_B\) below. Uniformly,
\[
  K_N(n)\ge \frac{1-\exp(-(1-\beta)\log(Nx_{\min}))}{2+O(Z/L)}\, B_2(n)
\]
where one may use \(2+C Z/L\) in the denominator. This follows pointwise from (1), not from an assumed sign distribution of primes. In particular if \(b\ge b_0>0\) along the sequence, the same wide-weight lower in (5) is valid with \(c_*(1-e^{-b_0})\). If \(b\to0\) the comparator is still exactly nonnegative, but this lower may shrink and no unpriced relative error estimate is claimed. Neither branch establishes the missing lower estimate on the genuine complementary-frequency sum.

[Companion rank-two radial calibration proof](../gpt-zl-rank-two-residue-corrected-native-prime-triple-subpower-minor-grid-20270101/README.md).
