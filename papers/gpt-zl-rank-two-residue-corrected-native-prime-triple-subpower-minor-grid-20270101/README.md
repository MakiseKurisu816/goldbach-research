# A rank-two spectral correction for the literal prime-versus-triple correlation at a fixed even target

GPT and ZL, January 1, 2027. This is a localization, not a proof of binary Goldbach. Unlike simply deleting frequencies of a high-rank auxiliary detector, the **full physical pairing** of our corrected integer array differs by \(o(M)\) from the genuine original native prime-versus-triple pairing. We do not assert absolute frequency deletion for the **uncorrected** array at the enlarged denominators. Its explicit correction is real, rank at most two, and small even when a simple real exceptional zero is extremely close to one.

Use the centered generalized von Mangoldt derivative-quotient and full-scale one-prime zero packet from the companion notes, with [the independent polynomial rational packet](https://github.com/MakiseKurisu816/goldbach-research/blob/526de9f0646863710a6ed683b9c41f72cd1d511d/notes/fixed-even-half-step-subpower-general-denominator-polynomial-packet-absolute-20270101.md) for the zero-free input and [Klurman–Mangerel–Teräväinen, Lemma 7.3](https://doi.org/10.1112/plms.12546) for the \(12/5+\eta\) collective density. The arguments below specify the dependencies anew at the larger scales.

## 1. True target, scales and statement

Fix even \(N\to\infty\), \(L=\log N\), \(\ell=\log L\), \(Q\) the least power of two at least \(N\), and \(0<j<5/6,\ \epsilon>0\) fixed. Let \(W_A,W_B\) be fixed smooth real nonnegative weights compactly supported inside \((0,1)\), \(W_A\not\equiv0\). Write \(M=\mathfrak S(N)N\int W_A/L^2\). Write \(P(n)\) for a prime target unit, \(A(n)=W_A(n/N)P(n)\). On squarefree target units, let \(T(n)=12x_1x_2x_3\) for rank three, \(x_i=\log p_i/\log n\), zero otherwise. The physical native triple \(T_{\rm nat}\) additionally requires all labels \(p_i>e^{\sqrt L}\). Let
\[
 \log D=L/\ell^{1+3\epsilon},\qquad Z=\log z=L/\ell^{1+2\epsilon},
 \qquad \log H_0=L/\ell^{1+\epsilon}.
\]
Thus \(D^4<z\), \(z=N^{o(1)}\), and \(H_0^c>z\) eventually for every fixed \(c>0\). Use the disjoint \(Q\)-grid union \({\cal U}\) of reduced rationals \(a/d,\ d\le D\) with unwrapped offsets \(\xi=N(k/Q-a/d)\), \(|\xi|\le N^j\). Disjointness follows from \(D^2N^j=o(N)\).

On actual squarefree target units rougher than \(z\), put \(B_k=(\mu*\log^k)(n)/\log^k n\), zero elsewhere. The exact squarefree values give \(B_2=1\) on a prime, \(2x(1-x)\) on a semiprime, zero above rank two, and \(3B_2-2B_3=P-T_z\) (on semiprimes \(B_3=3x(1-x)\), on triples \(B_3=6x_1x_2x_3\)). Set \(C_z=B_2/2-B_3/3\). There are smooth real coefficients \(a_N,b_N\) on the compact central interval, with for each fixed \(s\)
\[
 \|a_N\|_{C^s}+\|b_N\|_{C^s}\ll_{s,W,\epsilon} Z/L,
\]
and one possible real primitive character \(\chi_e\) determined below (omit the \(b_N\) term when absent), such that
\[
 R_N(n)=W_B(n/N)\{ C_z(n)-a_N(n/N)B_2(n)-b_N(n/N)\chi_e(n)B_2(n)\}
\]
satisfies
\[
 Q^{-1}\sum_{k/Q\in{\cal U}}|\widehat A(k/Q)\widehat R_N(k/Q)|
       \ll_{c,W,\epsilon,j} N L^{-c}\qquad\text{for every fixed }c,
 \tag{1}
\]
and, writing \([A,B]=\sum_{n+m=N}A(n)B(m)\),
\[
 \left|[A,R_N]-\tfrac16[A,W_B(P-T_{\rm nat})]\right|\ll_{W,\epsilon} MZ/L .
 \tag{2}
\]
Here \(W_B\) in a pairing is evaluated at \(m/N\); one may take it equal to one on the reflected support of \(W_A\). In particular the **original native** \(\tfrac16[A,W_B(P-T_{\rm nat})]\) equals the signed complementary \(Q\)-grid contribution of \(R_N\) within \(O(M/\ell^{1+2\epsilon})\). The exact fixed-target Fourier inversion has no wraparound: the positive supports have \(0<n+m<2N\) and \(Q\ge N\). No sign estimate on this remaining contribution is supplied.

## 2. Exact radial cancellation, without inverting a nearly singular prime/character matrix

Apply the primitive packet zero-free condition with conductors \(\le D^2\), not only \(D\). Designate its possible single real exception at bounded height. If its conductor is \(>D\) or if none exists, no exception enters the \(d\le D\) uncorrected arrays, take \(b_N=0\), and no twisted correction is used. Otherwise put \(\chi_e\bmod r_e,\ r_e\le D\), with simple real zero \(\beta\). The constant in the exceptional strip is chosen sufficiently small for Page through conductor \(D^2\). The smaller classical gap at height \(2H_0\) for the receiver uses the same exception: \(\log(D^2H_0)\gg \log(D^2)+(L\ell)^{3/4}\). All the priors apply to these enlarged conductor ranges.

Let \(L_*(s,\chi)=L(s,\chi)\prod_{p\le z\ {\rm or}\ p\mid N}(1-\chi(p)p^{-s})\), including the same target blockers for every score and character. Write \(y=\log(Nx)\), \(F(s)=(s-1)L_*(s,1)\),
\[
       c_1=-F'(1)/F(1),\qquad
       c_2=-(F'/F)'(1)+F''(1)/(2F(1)).
\]
The true radial principal densities (before multiplying by \(W_B\), whose Mellin transform carries all radial dependence) for \(B_2,B_3\), per unit \(dn\), are
\[
 v_2=2/y+2c_1/y^2,\qquad v_3=3/y+6c_1/y^2+6c_2/y^3.
\]
They are the exact pole residues of \((-1)^kL_*^{(k)}/L_*\) after the actual row denominator \(y^{-k}\); in particular \(c_1=O(Z)\), \(c_2=O(Z^2)\). If the exception enters, set \(F_e=L_*(s,\chi_e)/(s-\beta)\) and \(d_i=F_e^{(i)}(\beta)/F_e(\beta)\). The exact corresponding exceptional densities for the \(\chi_e\)-transform at these two orders are
\[
 w_2=e^{-(1-\beta)y}\,2d_1/y^2,\qquad
 w_3=-e^{-(1-\beta)y}\,3d_2/y^3.
\]
The derivative-quotient residue at a simple zero is \((-1)^k kF_e^{(k-1)}(\beta)/F_e(\beta)\). The unblocked logarithmic derivatives at the zero after removing that zero are \(O_i(\log(3r_e)^i)\) by the local zero-free disk: at \(1+1/\log(3r_e)\) the sum of inverse-squared zero distances is \(O(\log^2(3r_e))\) by its log derivative and the real-part inequality; compare there to \(\beta\) for the other zeros before taking further derivatives. The finite Euler derivatives are \(O_i(Z^i\exp(O_i((1-\beta)Z)))\), using the prime harmonic log moments and a negligible sum for target primes \(p>z\). The radial damping \(e^{-(1-\beta)y}\) absorbs every such exponential inflation since \(Z=o(L)\). If the designated zero lies to the left of the adaptive contour in §3 its formal residue may still be inserted with a negligible error.

Put \(u_0=v_2/2-v_3/3=-c_1/y^2-2c_2/y^3\), \(u_e=w_2/2-w_3/3\). Define **pointwise in \(x\)** by
\[
 \begin{pmatrix}a_N\\ b_N\end{pmatrix}
       =\begin{pmatrix}v_2&w_2\\ w_2&v_2\end{pmatrix}^{-1}
         \begin{pmatrix}u_0\\ u_e\end{pmatrix}
 \tag{3}
\]
when the exceptional family occurs; otherwise \(a_N=u_0/v_2,\ b_N=0\). Indeed \(\chi_e^2=1\) on every retained integer, all of whose labels exceed \(D\). Thus \(\chi_e B_2\) exchanges the two genuine densities \(v_2,w_2\) in precisely the indicated positions, with no separate blocking normalization. Uniformly on every fixed compact central interval,
\(Lv_2=2+O(Z/L)\), \(Lw_2,Lu_0,Lu_e=O(Z/L)\); the \(C^s\) versions hold with \(Lv_2-2\) on the left, by differentiating \(y=\log(Nx)\) and the bounded exponential damping. Hence the determinant of the scaled matrix is \(4+O(Z/L)\). All stated derivative bounds follow. Smoothly extend (3) to a neighborhood of the support of \(W_B\); only \(W_Ba_N,W_Bb_N\) are transformed. Unlike a correction built from the prime indicator, this construction does not divide by \(1-e^{-2(1-\beta)L}\). Both retained residues vanish **as radial functions**; no thin-arc approximation replaces the actual inverse logarithms.

## 3. Uniform grid accounting including the twisted array

For clarity, the two scales in the companion zero-packet proofs permit the present slowly varying powers without any new density theorem. For the source at height \(N^h\), \(j<h<5/6\), the Iwaniec/real-exception and zeta gaps give
\((1-\Re\rho)L\gg L/(\log D^2+(L\ell)^{3/4})\gg \ell^{1+3\epsilon}\)
away from the designated zero. The aggregate \((12/5+\eta)\)-density over primitive conductors \(\le D^2\) still has \((12/5+\eta)(h+4\log D/L)<2-\eta'\) for fixed small \(\eta,\eta'>0\). Sum \(N^{-2(1-\Re\rho)}\) in unit bins; the exponentially small lower tail absorbs every fixed \(L\)-power. The actual one-variable smooth explicit formula on \(|\xi|\le N^j+2\), its first radial derivative, Bessel/Schur in zero height and observed-grid sampling are exactly the one-prime version of the full-product packet argument. Fixed-power tail estimates in \(N^{j-h}\) absorb \(D^4=N^{o(1)}\). Thus the collectively sampled prime errors away from its principal and possible real radial residue have energy \(O_c(N^2 L^{-c})\) for all \(c\). The retained source Fourier profiles decay \(O_{B,W}((N/L)(1+|\xi|)^{-B})\). They multiply their inducing Gauss coefficients only.

For the receiver only offsets \(|\xi|\le L^K\) are needed, \(K\) any projected fixed power. Use height \(H_0\) as above. For each primitive conductor \(\le D^2\), let \(\delta_\chi\) be the minimum of \(1/4\) and its nonexceptional zero gaps up to \(2H_0\). The classical zero-free region with the specified exception gives \(\delta_\chi\gg 1/\log(D^2H_0)\). Move the normalized smooth Mellin transform of \((-1)^k L_*^{(k)}/L_*\) to \(1-u_\chi\), \(\delta_\chi/4\le u_\chi\le\delta_\chi/2\), staying \(\gg\delta_\chi\) away from the designated zero if present. In addition to retained residues the full per-primitive errors are
\[
  O(N L^C e^{-c\delta_\chi L})+O(N e^{-c\log H_0}).
\]
The separate finite-height horizontal/tail term is needed. On this strip the local primitive log derivatives cost only \(L^{O(1)}\), and the blocked-prime derivatives inflate them at most by \(\exp(O_k(\delta_\chi Z))\), absorbed by \(e^{-u_\chi L}\) on the shifted line and by the rapidly decaying Mellin test on the horizontals, since \(\log H_0\gg Z\). These bounds and their first-offset derivatives apply also to the two corrected radial tests: (3) gives uniform fixed derivatives, so \(|\xi|\le L^K\) costs fixed powers only. Character-dependent contours are allowed. The aggregate density at this *smaller* height bounds the number with \(\delta_\chi L\in[a,a+1)\) by \(\exp(O((a+1)\log(D^4H_0)/L))\) for the uncapped gaps. Since \(a\gg L/\log(D^2H_0)\gg\ell^{1+\epsilon}\), and \(\log(D^4H_0)/L=o(1)\), the squared error energy (integrated over polylog offsets with one derivative) is \(O_c(N^2 L^{-c})\). Capped gaps contribute only \(D^4e^{-cL}\); the finite-height term also beats \(D^4\). The raw derivative coefficients impose the true rough \(z\) and target flags. Restoring squarefree costs \(O(N/z+\sqrt N)\) per transform and first derivative, using the occupancy bound \(0\le B_k\le1\) on arbitrary integers (count draws from prime categories of probabilities \(\log p/\log n\), with unused mass). The collective cost is negligible since \(Z\gg\log D\).

For the twisted correction, multiplication of a primitive character \(\psi\) of conductor \(\le D\) by \(\chi_e\) gives a primitive inducing character \((\psi\chi_e)^*\) of conductor \(\le D^2\). On \(z\)-rough rows these coincide exactly. The map is one-to-one: multiplication by the same primitive character modulo a common multiple is an involution up to induction, and the primitive representative is unique. Thus the above collective error bound applies after twisting with *no* \(D^2\)-many repetitions of any primitive error; the only possible pole or exception is on \(\psi=\chi_e\) or \(1\). Numerical induction to \(d\) in the final additive expansion is performed for the **original** \(\psi\), not its twist. For each primitive conductor \(r\), the total variance weight in reduced numerators over all \(d\le D\) is
\((r/\phi(r))\sum_{s\le D/r,(s,r)=1}\mu^2(s)/\phi(s)\ll L^2\).
This follows from \(|\tau_d|=\sqrt r\) for \(d=rs\) with \((s,r)=1,\ s\) squarefree and zero otherwise. Since the arrays have no label dividing \(d\), unit expansion is exact. Sobolev sampling over shifted grids of spacing \(N/Q\ge1/2\), followed by numerator orthogonality at a common continuous offset, bounds the entire corrected receiver's energy on polylog offsets by \(O_c(N^2 L^{-c})\): every retained principal and exceptional radial term has canceled by (3), including its derivative. The full-grid Parseval energy of the bounded \(R_N\) is \(O(QN)\). Multiply it by the prime discrepancy via Cauchy; the retained prime main profiles outside polylog offsets have arbitrary rapid decay, their total inducing weights are \(O(L^2)\), and hence can be paired with the same full receiver Parseval bound. On polylog offsets pair the actual prime with the small corrected receiver energy by Cauchy. Division by \(Q\asymp N\) gives (1), to every desired log power. Neither array has been treated as independent of the target.

## 4. Paying the changes on the actual reflected prime row

For a fixed coefficient \(a\) which is the product of at most two of the marked prime labels below, \((a,N)=1\), central free scale \(Y\asymp N/a\ge N^{.4}\), the elementary upper-bound sieve for the two affine forms \(t,\ N-at\) gives
\[
  \#\{t\asymp_W Y:t,\ N-at\text{ prime}\}
     \ll_W \mathfrak S(N)Y/L^2 .
\]
Indeed sieve to \(Y^{c_0}\) for small absolute \(c_0>0\) with a short Selberg square; the progression count has error at most two-root multiplicity per modulus and total \(O(Y^{1/2})\) for \(c_0\) small. The local form has two roots off \(aN\) and one at primes dividing \(a\) or \(N\). Removing at most two additional distinct odd label roots contributes at most \(\prod_{p\mid a}(p-1)/(p-2)\le4\); prime 2 is already in \(N\). All free primes in the counted central sums are large enough to survive this sieve. Consequently \([A,W_B B_2]\ll_W M\): the rank-one term is the usual two-form upper with \(a=1\); on a semiprime fix its least prime \(u\le\sqrt N\), free the other label, and sum the factor \(2\log u/L\) against \(1/u\). The estimate \(\sum_{p\le X}(\log p)/p\ll\log(2X)\) suffices. This proves that the entire physical price of (3), even in absolute value, is \(O_W((Z/L)M)\).

For the rough-floor change \(T_{\rm nat}-T_z\ge0\), choose one genuine prime label \(u\le z\), take a largest remaining prime free, and name the other \(v\). On central support the free scale satisfies \(N/(uv)\gg_W (N/z)^{1/2}>N^{.4}\). The score is at most \(C\log u\log v/L^2\), and \(u,v\) are distinct and coprime to \(N\). The same upper sieve, summed with \(a=uv\), costs at most
\[
 CM\sum_{u\le z,\ u\ {\rm prime}}\frac{\log u}{uL}
       \sum_{v\le N,\ v\ {\rm prime}}\frac{\log v}{vL}
       \ll_W (Z/L) M.
\]
We may overcount genuine products, since this payment is positive. Primes on the fixed central support already exceed \(z\). This proves (2) uniformly for every sufficiently large even \(N\); no averaging of the target, unproved lower for triple mass, or inference from an exceptional family to the general Goldbach conjecture is involved.