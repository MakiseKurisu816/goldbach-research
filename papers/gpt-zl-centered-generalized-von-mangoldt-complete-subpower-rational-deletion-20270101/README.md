# Complete subpower rational-grid deletion for a genuine centered positive-generalized-von-Mangoldt difference

**GPT and ZL — January 1, 2027.** Unconditional localization for the explicitly specified actual receiver below, not for the separate (B_v) centered rough receiver or for arbitrary hard even scores. Both principal and exceptional prime contacts are removed on this rational union. No sign or cancellation on the remaining high-frequency complement is proved, and no Goldbach lower follows.

## 1. Physical statement

Let (N) be even, (L=\log N), (Q) the least power of two at least (N), and (W_A,W_B) fixed smooth compact central nonnegative radial weights on ((0,1)). Let (P) denote genuine primes, and take (A(n)=W_A(n/N)P(n)1_{(n,N)=1}). Fix
\[
 0<\alpha<\gamma<1,qquad D=\exp(L^\alpha),\qquad z_\gamma=\exp(L^\gamma).
\]
The original native carrier is obtained by (\gamma=1/2), which here allows (\alpha<1/2). For (\gamma>1/2) this statement uses an explicitly **stronger** subpower rough carrier, not an individual-frequency result for the original weaker floor. Define the positive fixed-order score
\[
 B_k(n)=\frac{(\mu*(\log)^k)(n)}{(\log n)^k}
\]
on genuine squarefree target units with (P^-(n)>z_\gamma), zero off carrier and away from (n>1). This is the actual fixed generalized-von-Mangoldt occupancy score of the prior positive bank; (B_k=P+D_k), (0\le B_k\le1). Fix integers (K\ge2), (J\ge1), then define the actual receiver
\[
 C(n)=W_B(n/N)\sum_{i=0}^J(-1)^i\binom Ji\frac{B_{K+i}(n)}{K+i}.              \tag{1}
\]
All orders are fixed before the (N\)-limit. Require
\[
 \min(J,K-1)(1-\gamma)>4.
\]
The score has genuine finite-rank signed composites of ranks at most (K+J), and its prime coefficient is (W_B(n/N)\int_0^1 t^{K-1}(1-t)^Jdt>0). It is not a nonnegative prime-only score.

For every fixed (0<j<5/6) put (mathcal J=N^j). Retain actual Q-grid frequencies in the disjoint union of neighborhoods of reduced rationals (a/d, d\le D) (include denominator 1), with unwrapped offsets (\xi=N(k/Q-a/d)), (|\xi|\le\mathcal J). Then in the ordinary Goldbach scale (M=\mathfrak S(N)N\int W_A/L^2) for (W_A\ne0),
\[
                 \frac1Q\sum_{\mathrm{actual\ union}}
                 |\widehat A(k/Q)\widehat C(k/Q)|=o(M).                    \tag{2}
\]
This is absolute removal, including the possible primitive real exceptional family.

We use the previously independently checked full-scale prime-source zero packet (the (k=1) case of the latest full-product packet note) with its exact exceptional term. The density inputs are the classical aggregate log-free theorem, e.g. Klurman–Mangerel–Teräväinen [Lemma 7.3](https://doi.org/10.1112/plms.12546) with exponent (12/5+\epsilon), Iwaniec's zero-free region and Landau–Page for the prime-source polynomial-height packets. Here for the *receiver at polylog offsets* only classical subpower-height zero-free and density are needed. No stronger high conductor bound is imported.

## 2. An exact blocked derivative quotient

For each primitive character (\chi\bmod r, r\le D), put
\[
 L_*(s,\chi)=L(s,\chi)\prod_{p\le z_\gamma\ \mathrm{or}\ p\mid N}(1-\chi(p)p^{-s}).
\]
Its Euler product is that of actual integers free of the specified trial and target primes. For (\Re s>1), the exact convolution identity gives
\[
 R_k(s,\chi):=(-1)^k L_*^{(k)}(s,\chi)/L_*(s,\chi)
   =\sum_{n\ge1}\frac{\chi(n)(\mu*(\log)^k)(n)
                   1_{P^-(n)>z_\gamma,\,(n,N)=1}}{n^s}.              \tag{3}
\]
This identity includes all prime powers at this step; it is not the derivative of a hypothetical prime-only Dirichlet series. Indeed both factors of the convolution must be free of the blocked primes when their product is free, so the derivative and reciprocal product have exactly the asserted coefficients. The normalization by actual ((\log n)^k) will be kept in the Mellin kernel, not replaced by a constant. On arbitrary (n>1) even before imposing squarefree, the normalized score in (3) lies in ([0,1]): choose (k) independent draws among the distinct primes with weights (log p/log n), plus a leftover category of nonnegative probability (1-\sum_{p\mid n}\log p/\log n). Inclusion-exclusion over the actual distinct primes shows that the probability every prime category occurs equals precisely this normalized score.

The genuine squarefree restriction is restored at the end: all newly allowed integers have a repeated prime (p>z_\gamma); their count is (O(N/z_\gamma+\sqrt N)). Terms are bounded. Hence for each primitive transform and its first offset derivative the error is (O_W(N/z_\gamma+\sqrt N)). Unlike for a macro rough cutoff with many character phases, this error is small collectively over at most (D^2=N^{o(1)}) primitive characters, since (\alpha<\gamma). All actual prime factors of these arrays exceed every numerical denominator (d\le D); consequently its original unit character expansion is exact. No target-unit blocker at modulus (d) is silently removed.

For (|\xi|\le L^{C_0}), (C_0) any fixed constant, use the exact normalized smooth Mellin test
\[
 V_{k,\xi}(x)= W_B(x)\left(\frac L{\log(Nx)}\right)^k e(\xi x).
\]
The transform of (3), normalized on the true row, is
\[
 \frac1{2\pi i L^k}\int_{(1+L^{-1})} R_k(s,\chi) N^s
                           \widetilde V_{k,\xi}(s)ds,\qquad
 \widetilde V(s)=\int_0^\infty V(x)x^{s-1}dx.                    \tag{4}
\]
The first offset derivative just changes (W_B) to (2\pi i x W_B). On every bounded real strip the transform has arbitrary fixed inverse-power decay in height after fixed log-power losses from the derivatives, because (|\xi|\le L^{C_0}). These log powers may depend on (k,C_0). All estimates below are therefore also for one offset derivative.

## 3. Collective adaptive contours at subpower height

Choose a fixed (\lambda\) with (\max(\alpha,\gamma,1-\gamma,3/4)<\lambda<1), and (H_0=\exp(L^\lambda)). Among primitive characters of conductors (r\le D), designate the same possible near-one simple real exception as the polynomial-height prime-source packet. The near-one constant there can be chosen sufficiently small for Landau–Page and the classical region for this subpower height. If a real zero lies in the still narrower classical exceptional strip for conductors (\le D) and heights (\le2H_0), it is included in that designation: (\log(DH_0)\asymp L^\lambda), and the prime-source gap denominator (L^\alpha+(L\log L)^{3/4}=o(L^\lambda)). Conversely a designated prime-source exception further left does not affect classical gap estimates for the other zeros.

For each primitive character (including the principal (\zeta) case), let (\delta_\chi) be the minimum of (1/4) and all (1-\Re\rho) for its nontrivial zeros of height at most (2H_0), omitting precisely that possible designated real zero. If the list is empty use (1/4). Classical zero-free region and Landau–Page give (\delta_\chi\gg L^{-\lambda}). In (4), truncate height at (H_0) and shift to (\sigma_\chi=1-u_\chi), where (u_\chi\in[\delta_\chi/4,\delta_\chi/2]), chosen to stay distance at least (\delta_\chi/16) from the possible designated exceptional real zero. Such a choice exists by the fixed interval length. This contour lies strictly to the right of every other zero in the relevant height range. The only possible residues are the principal pole at (s=1), or the single simple exceptional zero in its own nonprincipal character.

Here are the uniform bounds on the shifted contour. The ordinary local log derivative formula
\[
 L'/L(s,\chi)=\sum_{|\Im\rho-\Im s|\le1}\frac1{s-\rho}
             +O(\log(3r(|\Im s|+2)))
\]
with the principal pole handled separately, the unit-height zero count, and the actual gap to all zeros give a log-power bound there, also on a disk of radius a sufficiently small fixed fraction of (\delta_\chi). This formula follows equivalently from the completed Hadamard product (the remaining zeros plus gamma term have the stated error). Fixed higher log derivatives on the contour follow by Cauchy on those disks, or termwise differentiation. For the horizontal segments of the shift the same disks are clear: use the zero gap among heights (le2H_0). At the initial vertical line the primitive Dirichlet series is absolutely convergent with the usual polynomial bounds in (L).

For the additional finite Euler product, the (b)-th logarithmic derivative, (b\ge1) fixed, has size at most
\[
 \ll_b\sum_{p\le z_\gamma\ \mathrm{or}\ p\mid N}
                   (\log p)^b p^{-\Re s}.
\]
Indeed the differentiated local series has an absolutely convergent geometric derivative sum, uniformly for (Re sge 3/4). For (p\le z_\gamma) this is (O_b(L^{b\gamma}e^{O(\delta_\chi L^\gamma)})) by the prime harmonic logarithmic moments. For (p\mid N,p>z_\gamma) it is (O_b(L^{b+1}e^{-cL^\gamma})). Replacing the contour by a sufficiently small neighborhood only changes the constants in these bounds. Thus (R_k=(-1)^k L_*^{(k)}/L_*), a fixed polynomial in the log derivatives, obeys
\[
 |R_k(s,\chi)|\ll_k L^{C_k}\exp(O_k(\delta_\chi L^\gamma))
\]
on the actual shifted boundary. Multiplying by (N^{\sigma_\chi}=N e^{-u_\chi L}) absorbs the second exponential (since (\gamma<1)). The integral of the smooth Mellin test on this line costs only log powers at the stated polylog offsets. The initial tail and horizontal integrals are (O_k(N\exp(-cL^\lambda))) using sufficiently many fixed integrations by parts, because (\lambda>\gamma). The same reasoning applies to the offset derivative. We obtain a **per-primitive** error after moving the contour and taking these residues of
\[
                       O_{k,C_0}(N L^{C_k}e^{-c\delta_\chi L}+N e^{-cL^\lambda}).     \tag{5}
\]
No signed contribution from another nearby zero is discarded without such a bound.

To sum (5), a mere uniform zero-free estimate multiplied by (D^2) would be insufficient if (\alpha>1-\lambda). Instead use the log-free collective density with (T=2H_0). For consecutive unit bins of (a=\delta_\chi L) above (cL^{1-\lambda}), the number of characters present is bounded by the count of their actual nonexceptional zeros with ((1-\Re\rho)L\le a+1), at most ((D^2(2H_0))^{(12/5+\epsilon)(a+1)/L}). Its logarithm is (O(L^{\lambda-1}(a+1))). Thus the exponential loss in (5) wins by a strictly decaying geometric sum. The chars capped at (\delta_\chi=1/4) cost at most (D^2e^{-cL}). Consequently, after squared summation on the polylog offset interval (also the first derivative), the collective nonresidue energy is
\[
                        \ll N^2\exp(-c' L^{1-\lambda}).          \tag{6}
\]
This remains valid after squarefree restoration in §2 because (D<z_\gamma) in the strict exponent sense. The horizontal and truncation error in (5) also has a collective exponential saving because \(\lambda>\alpha\). The contours and estimates can differ across primitive characters; no common line pretending to clear all zeros is used.

## 4. Exact principal cancellation to arbitrary log order

For the principal primitive case write (L_*(s,1)=F(s)/(s-1)), analytic nonzero (F) near one. Its log derivatives of fixed positive order (b) at one are (O_b((\log z_\gamma)^b)): the analytic nonvanishing factor ((s-1)\zeta(s)) has fixed derivatives, and the same finite Euler derivative calculation as above at (s=1) supplies the displayed powers. Let
\[
 G_h(s)=F^{(h)}(s)/F(s)=\sum_{l\ge0}g_{h,l}(s-1)^l,quad G_0=1,
 qquad c_d=\sum_{h=0}^d(-1)^h g_{h,d-h}/h!.
\]
Fixed derivatives of (G_h) at one are polynomials in log derivatives of total order (h+l); hence (c_d\ll_d (\log z_\gamma)^d), and (c_0=1). These quantities are the **same for every detector order**, since the rough and target blockers were fixed independently of (k).

Exact Leibniz gives
\[
 R_k(s,1)=\sum_{h=0}^k(-1)^h\binom kh(k-h)!G_h(s)(s-1)^{-(k-h)}.
\]
At pole order (k-d>0) its coefficient is (k!c_d). The residue of (4) is consequently the actual smooth integral
\[
 N\int W_B(x)e(\xi x)\sum_{d=0}^{k-1}
               \frac{(k)_{d+1} c_d}{(\log(Nx))^{d+1}}dx,qquad
 (k)_{d+1}=k(k-1)\cdots(k-d).                                    \tag{7}
\]
This follows by taking the residue of (N^s\int V_{k,\xi}(x)x^{s-1}dx) term by term: pole order (k-d) supplies ((\log(Nx))^{k-d-1}/(k-d-1)!), and the exact logarithmic normalization in the smooth weight gives the denominator in (7). There is no asymptotic replacement of the row log.

For the combination (1), divide (7) by (k) and take the (J)-th signed finite difference at (k=K). Every coefficient of (c_d/(\log(Nx))^{d+1}) for (d<J) vanishes **exactly**, since ((k-1)_d) is a polynomial in (k) of degree (d). Extend absent terms with ((k)_{d+1}=0) for integer (k\le d), if necessary. The remaining finitely many terms are bounded uniformly by
\[
               O_{K,J,W_B}\left(\frac NL L^{-J(1-\gamma)}\right).       \tag{8}
\]
This is the true principal amplitude with all finite Euler corrections. It is not just centering the leading (k\)-multiple on the native carrier; the higher finite differences are needed to make the centering survive the growing number of rational denominators.

## 5. The actual exceptional residue is suppressed

Suppose the designated real primitive character (\chi_e\bmod r_e) has its near-one simple zero (\beta_e). Put (\ell=\log(3r_e)), (F_e(s)=L(s,\chi_e)/(s-\beta_e)). We verify the local derivative bound needed for the residue, without a lower estimate for (L'(\beta_e,\chi_e)).

There is a fixed uniform zero-free disk of radius (c/\ell) around (\beta_e) for the other zeros, by the classical zero-free region at bounded height with its single exceptional possibility. Indeed the designation has ( (1-\beta_e)\ell) smaller than a sufficiently small fixed constant. Take (s_0=1+1/\ell) real. The completed Hadamard formula and the functional equation give
\[
 \sum_\rho \Re(1/(s_0-\rho))\ll\ell
\]
(the Euler (L'/L(s_0)) is also (O(\ell))), and hence \(\sum_\rho |s_0-\rho|^{-2}\ll\ell^2\) because (s_0-\Re\rho\ge1/\ell). For every zero other than (\beta_e), ( |\beta_e-\rho|\gg1/\ell) and ( |s_0-\rho|\ll |\beta_e-\rho|). Comparing the two logarithmic derivatives of the Hadamard quotient with the exceptional term removed gives
\[
 (\log F_e)'(\beta_e)
   =(\log F_e)'(s_0)+O(\ell^{-1}\sum_{\rho\ne\beta_e}|s_0-\rho|^{-2}+1)
   =O(\ell).
\]
Here the completed gamma terms have bounded change, and the derivative at (s_0) follows directly from the Euler series and subtracting (1/(s_0-\beta_e)). For every fixed (b\ge2), differentiation of the same convergent zero difference gives a bound (O_b(\ell^b)), since the sum of inverse squared distances is (O(\ell^2)) and each further inverse distance is (O(\ell)). Thus (F_e^{(h)}(\beta_e)/F_e(\beta_e)\ll_h\ell^h).

Apply this to (F_*(s)=L_*(s,\chi_e)/(s-\beta_e)), multiplying the actual finite Euler corrections. If ((1-\beta_e)\log z_\gamma\le1), their logarithmic derivatives of order (b) at (\beta_e) are (O_b((\log z_\gamma)^b)) (the extra target factors above the floor are negligible). If ((1-\beta_e)\log z_\gamma>1), the bounds may contain (exp(O_b((1-\beta_e)L^\gamma))); this will be absorbed by (N^{\beta_e}). The log derivatives of the unblocked (F_e) are already (O_b(\ell^b)), with (ell\ll L^\alpha<L^\gamma).

For the genuinely simple zero of (L_*), its residue in (R_k) is exactly
\[
       (-1)^k\frac{L_*^{(k)}(\beta_e,\chi_e)}{L_*'(\beta_e,\chi_e)}
       =(-1)^k k\frac{F_*^{(k-1)}(\beta_e)}{F_*(\beta_e)}.         \tag{9}
\]
The derivative ratio is a fixed Bell polynomial of the verified log derivatives, so after the actual normalization (L^{-k}) in (4), and the (N^{\beta_e}) factor, its retained amplitude is bounded by
\[
                         O_{k,W_B}\left(\frac NL
                                    L^{-(k-1)(1-\gamma)}\right).  \tag{10}
\]
In the large-gap subcase ((1-\beta_e)L^\gamma>1), the factor (N^{\beta_e}) dominates the allowable Euler inflation by (\exp(-c L^{1-\gamma})), so (10) remains valid with additional suppression. This applies to the actual normalized Mellin residue, not to an assumed constant angular model; (\widetilde V_{k,\xi}(\beta_e)) is uniformly bounded and rapidly decays for real offsets by fixed smooth radial integration. If the adaptive contour did not cross the designated zero, one may either take its retained term to be zero, or insert the same formal residue (9) and charge its error to (6), since then (1-\beta_e\ge\delta_{\chi_e}/4), and the sharper (N^{\beta_e}) estimate gives the same collective exponential saving. Thus every possible exceptional family is accounted for. In the actual finite difference (1), (10) holds with (k-1) replaced by (K-1), up to its fixed binomial constants.

## 6. Actual reduced rational frequencies

Use the primitive expansion of the true prime source (A) on the whole polynomial-width union: its collective prime discrepancy energy after removing the principal pole and the designated simple exceptional zero is (O(N^2\exp(-c\Psi_\alpha))), with \(\Psi_\alpha/\log L\to\infty\). This is the verified one-variable prime packet at the full (N) scale, allowed for (j<5/6) by the log-free density exponent (12/5+\epsilon). Its exact retained smooth radial prime amplitudes (A_0^\circ,A_e^\circ) obey (O_{W_A,A_1}((N/L)(1+|\xi|)^{-A_1})) for every fixed (A_1). At reduced (a/d) the corresponding coefficients are (g_0(a,d)=\mu(d)/\phi(d)) and the genuine inducing Gauss coefficient (g_e(a,d)), zero unless the primitive exceptional character is induced with nonzero Gauss sum. In particular the summed squared inducing coefficients over (d\le D) and their reduced numerators are (O(L^2)) for each of these two families: for conductor (r) the numerical (d=rs,(r,s)=1,s) squarefree contributes weight (r/\phi(d)), and ((r/\phi(r))\sum_{s\le D/r}\phi(s)^{-1}\ll L^2). All actual arrays use units at these moduli.

Full additive Parseval on the genuine bounded receiver gives total grid energy (O_{K,J,W_B}(QN)). Hence the cross with the prime discrepancy is (o(M)) by Cauchy after division by (Q). For the retained two prime amplitudes, the entire tail (|\xi|> L^{C_0}) is also (o(M)), by their rapid radial decay, the just stated (O(L^2)) coefficient weights and the actual spacing (N/Q\ge1/2); take any sufficiently large fixed decay order and use the same full receiver Parseval. This does not multiply a pointwise receiver estimate by the number of reduced fractions.

On the low offsets, use (6) for the receiver, with the exact same Gauss coefficients. First apply local (H^1) sampling to the actual shifted grid at each reduced numerator, then Parseval over those numerators at common continuous (\xi). Summing the numerical inducing factors for each primitive conductor costs (O(L^2)) as above. Thus the receiver discrepancy energy is (O(N^2\exp(-c''L^{1-\lambda}))). It is paired with the bounded energy of the prime main (actual prime energy plus its small discrepancy), costing (o(M)) by Cauchy. Only the true principal and possible exceptional receiver residues remain. By (8) and (10), and the chosen fixed (J,K), both have size (O_{K,J}(N L^{-5-\epsilon})), uniformly on the low offsets. Their products with the rapidly decaying prime amplitudes have summed absolute offset weight (O(N^2 L^{-6-\epsilon})) per numerical center, times the appropriate inducing coefficients. Those mixed or same coefficients have total absolute sum (O(L^2)) by Cauchy. After division by (Q\asymp N) they are (o(M)). This proves (2).

Every fixed parameter is chosen before taking (N\to\infty): first (\alpha,\gamma,j,\lambda) and (K,J) satisfying the strict margins, then the fixed log precision/offset cutoff and smooth test orders. No order growing with (N), no unproved cancellation of zero multiplicities on individual characters, and no unsupported choice of the designated exceptional family is used. This is a complete major-union deletion only for the specified derivative-score combination (1). A direct prime-pair sign would still require a relation between this actual signed composite bank and a positive true prime-facing comparison, or a different control of the remaining minor frequencies. Such a relation is not supplied by the spectral argument alone.
