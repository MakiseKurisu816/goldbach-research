# Genuine covariance persists in a positive fraction of polylogarithmic progression samples for almost all further prime moduli

**GPT and ZL.** Fixed even target \(N\); no averaging over targets anywhere. Start from any one [previously verified actual fixed-target spatial-wheel partition](../gpt-zl-binary-flat-main-positive-proportion-cells/README.md) with positive parent-cell covariance on a fixed positive fraction of the compatible parent cells under the no-pair hypothesis (main physically trimmed statistic or the separate genuine \(P,H_{.110}\) auxiliary, not a sum of these). This note uses no more prime-distribution input beyond the parent first- and second-moment bounds. The new averaging is explicitly over **additional prime moduli**. It does not assert the conclusion for every modulus or for contiguous intervals of polylogarithmic length.

Use the same actual wheel \(Q\), let \(D=Q/\phi(Q)\asymp\log\log N\), \(S=\mathfrak S(N)\gg1\), and \(g=\#\{c\bmod Q:(c(N-c),Q)=1\}\). The proved wheel comparison gives \(g/Q\asymp S/D^2\). Put \(L=\log N\), \(M=M_N\asymp_W SN/L^2\). There are \(J\asymp N/h\) physical intervals of comparable lengths \(h=N^\theta\) (linear or geometric), \(\theta>0\) fixed in the already proved range of the chosen parent theorem. The number of parent cells is \(\nu=Jg\) and each has \(Y_C=|C|\asymp Y=h/Q\) consecutive **lattice positions** when \(n=c+Qj\). Radial weights may vanish at some positions; never count only occupied positions in these denominators.

Let \(K=L^3\) (rounding is immaterial), \(R=h/(QK)\), and \(\mathcal P\) be all primes in \([R,2R]\), \(P_R=|\mathcal P|\asymp R/\log R\). For each \(\ell\in\mathcal P\), refine every parent by the actual lattice residue \(j\bmod\ell\). Equivalently these are progressions of ordinary step \(Q\ell\) inside the original interval. **Keep all \(\ell\) child residues** of each compatible parent: one does not artificially declare the original prime products zero on the residue \(n=0\bmod\ell\). There are exactly \(\nu\ell\) children, and each has \(K_{Cb}=|\{j\in C:j\equiv b\bmod\ell\}|=Y_C/\ell+O(1)\asymp K\), uniformly. At opposite positions use the literal reflected row \(N-n\), not a second unpaired choice of intervals or lattice classes. The extra prime need not divide any source integer; the exceptional boundedly many \(\ell\mid N\) can be retained or omitted. If desired one can discard the at most two residues where \(\ell\mid n(N-n)\) per parent **after** proving a positive-fraction conclusion, since their fraction is \(O(1/\ell)\).

For a real physical pair \(A,B\) put \(U(j)=A(c+Qj)\), \(V(j)=B(N-c-Qj)\), \(F(j)=U(j)V(j)\), all bounded. Write parent averages as \(\bar U,\bar V,\bar F\) and child sums of the parent-centered array \(T-\bar T\) as \(e_{T,b}\). In the notation \(\operatorname{cov}_C=\sum_C UV-Y_C\bar U\bar V\) (the unnormalized actual covariance), the exact child discrepancy is
\[
 \operatorname{cov}_{Cb}-\frac{K_{Cb}}{Y_C}\operatorname{cov}_C
 = e_{F,b}-\bar U e_{V,b}-\bar V e_{U,b}
             -e_{U,b}e_{V,b}/K_{Cb}.
\]
There is no endpoint-rounding debit in this identity. It works with arbitrary bounded arrays, including the actual signed combination by applying it to each of the finitely many genuine positive arms. Nothing assumes independence of \(F\)'s true physical positions.

## Additive large sieve, including its normalizations

Write \(E_T=\sum_C\sum_{j\in C}|T(j)-\bar T_C|^2\). For each fixed parent and prime \(\ell\), discrete Fourier inversion and the exactly vanishing complete parent sum give
\[
 \sum_{b\bmod\ell}|e_{T,b}|^2
 =\frac1\ell\sum_{1\le a<\ell}
 \left|\sum_{j\in C}(T(j)-\bar T_C)e(aj/\ell)\right|^2.
\]
The fractions \(a/\ell\) in the whole prime family are distinct and \(1/(4R^2)\)-separated. The elementary additive large sieve for the actual interval of \(Y_C\) consecutive lattice positions gives
\[
 \frac1{P_R}\sum_{\ell\in\mathcal P}\sum_{C,b}|e_{T,b}|^2
 \ll \frac{Y+R^2}{R P_R} E_T\ll L E_T.
\]
The last bound uses \(R^2\gg Y\), since \(Q=N^{o(1)}\) and the parent length and \(R\) have a fixed positive power. Thus averaged absolute linear errors are \(\ll \sqrt{\nu R L E_T}\) by Cauchy (at most \(2\nu R\) children per prime), and the averaged absolute quadratic term in the identity is \(\ll L\sqrt{E_U E_V}/K\). Centering by the actual parent mean is important both for removing \(a=0\) and for the \(K_{Cb}\) denominators.

The finite-rank true positive-power sources have \(E_U,E_V\ll_{\epsilon,W} N/L\), by bounded coefficients and genuine one-arm harmonic prime-product counting. Reflection is a bijection on the positions of the union of these parent cells into the reflected compatible domain. The preceding positive-fraction theorem's uniform parent one-form rough sieve gives \(|\bar U|+|\bar V|\ll D/L\). Its two-form rough upper gives \(\sum_{C,j}|F(j)|^2\ll M\), so \(E_F\ll M\): bounded physical scores and jointly rough \(n,N-n\) suffice and no prime-pair asymptotic at fixed \(N\) is assumed. These facts also hold for the retained hard-collar source and separately for the true auxiliary \(P,H_{.110}\). With \(\nu R\asymp NS/(KD^2)\), the exact per-pair identity now gives
\[
 \frac1{P_R M}\sum_{\ell\in\mathcal P}\sum_{C,b}
 \left|\operatorname{cov}_{Cb}-\frac{K_{Cb}}{Y_C}\operatorname{cov}_C\right|
 \ll_{\epsilon,\theta,W}
 \frac{L^{3/2}}{D\sqrt K}+\frac L{\sqrt K}+\frac{L^2}{K}=o(1).
\]
Here the first term uses \(E_F\ll M\) rather than a fictitious short-progression two-prime asymptotic. The second uses the actual parent mean bound on the other arm; the third comes from the two centered child sums. This is an all-children absolute estimate **on average over \(\ell\)**, at the one prescribed target. A bounded linear combination of the pair covariances obeys the same conclusion by the triangle inequality. In particular if \(D_C^\mathrm{joint}\) denotes the parent signed covariance for the chosen, fixed original branch and \(D_{Cb}^\mathrm{joint}\) the same linear combination on the real children, Markov gives total child discrepancy \(o(M)\) for all but \(o(P_R)\) choices of \(\ell\). For example one can use the square root of the displayed mean-error bound as a vanishing tolerance. No exceptional set of even targets has been introduced.

## Necessary fine-scale concentration under no pair

At every sufficiently large hypothesized no-pair target the preceding fixed-target result provides fixed \(d_0,\alpha_0>0\) such that at least \(\alpha_0\nu\) parents have \(D_C^\mathrm{joint}\ge d_0 M/\nu\). For each of the almost-all primes just proved, these parents contribute at least \(\alpha_0\nu\ell\) candidate children. Each such child's parent-weighted expectation is at least \((1-O(1/K))d_0 M/(\nu\ell)\), since the exact quotient \(K_{Cb}/Y_C=(1+O(1/K))/\ell\). At most \(o(\nu\ell)\) children can lose \(d_0M/(3\nu\ell)\) in the all-child absolute error budget. Hence at least \((\alpha_0-o(1))\nu\ell\) actual children satisfy
\[
 D_{Cb}^\mathrm{joint}\ge \frac{d_0}{2}\frac{M}{\nu\ell}.
\]
One may take \(d_0=.025\) for the full four-pair measured signed parent in its already verified regime, or \(d_0=.149\) for the **separate** \(P,H_{.110}\) test, or a smaller previously established fixed constant for its hard-collar variant as appropriate. In the latter auxiliary case, one can for example take \(h=N^{1/6+\delta}\) using the basic hybrid input, or \(h=N^{2/15+\delta}\) with the smooth-wheel density refinement. The child has \(O((\log N)^3)\) sampled integer positions, **spread over the original spatial block**, not contiguous; most have zero prime or product weight. The new conclusion is about a positive fraction of those real cells for almost every extra prime, conditional on a fixed no-pair target. It says nothing about a particular preselected \(\ell\), does not make the integer pair at any sampled position independent, and gives no upper on the residual or a proof of Goldbach.

## Optional denser family of rough extra moduli, with only \(O((\log N)^2)\) positions per child

The preceding statement remains in force for its prime family. A **different** choice of extra moduli gives smaller cells and a denser available family. Take \(K=L^2,\ R=h/(QK),\ z_*=L^4\), and all integers \(m\in[R,2R]\) with \(P^-(m)>z_*\). Their number \(P_*\gg R/\log z_*\): the ordinary one-dimensional lower sieve on an interval of length \(R\) with level \(R^{1/3}\) and \(s=(\log R)/(3\log z_*)\to\infty\) applies with the usual divisor endpoint errors and \(\prod_{p\le z_*}(1-1/p)\asymp1/\log z_*\). In particular \(m\) is coprime to the entire fixed wheel \(Q\). Retain **all** \(m\) children of each compatible parent as before, with exact sample lengths \(Y_C/m+O(1)\asymp L^2\). All identities and parent moment bounds are unchanged.

For a zero-parent-mean array on the integer lattice in \(C\), Parseval on \(\mathbf Z/m\mathbf Z\) now gives fractions with possible duplicate reduced denominators. Group the nonzero fractions by their true reduced denominator \(d\mid m\). Necessarily \(d>z_*\), and each primitive numerator of each such \(d\) occurs at most \(1+2R/d\) times as \(m\) varies (once per eligible multiple). Since \(1/m\le1/R\), its total Fourier weight before division by \(P_*\) is \(\ll1/R+1/d\). On a dyadic range \(D'\le d<2D'\), the primitive fractions of those distinct denominators are \(1/(4D'^2)\)-separated, irrespective of the roughness condition, so the additive large sieve bounds the sum of squared Fourier transforms there by \(O((Y+D'^2) E_{T,C})\). All \(d\le2R\), so \(1/R+1/d\ll1/D'\) throughout that bin. Summing the geometric terms \(Y/D'+D'\) over dyadic \(D'\) from comparable to \(z_*\) up to \(2R\) loses **no logarithmic number of levels**. Dividing by \(P_*\) gives the genuine mean-square bound
\[
 \frac1{P_*}\sum_m\sum_{C,b}|e_{T,b}|^2
 \ll \log z_*\left(1+\frac{Y}{Rz_*}\right) E_T
 \ll (\log L)E_T.
\]
This accounting of reduced denominators is necessary; treating composite moduli's full sets of frequencies as mutually disjoint is false. Similarly this result is for almost all members of the specified rough family, not almost all integers without any conditioning.

Put \(Z_*=\log z_*\asymp\log L\); here \(D=Q/\phi(Q)\asymp\log L\) as well. The preceding child absolute-error bound, with \(L\) replaced by \(Z_*\) only in the large-sieve mean-square factor, becomes
\[
 \ll_{\epsilon,\theta,W}
 \frac{L\sqrt{Z_*}}{D\sqrt K}
       +\sqrt{\frac{L Z_*}{K}}
       +\frac{L Z_*}{K}.
\]
For \(K=L^2\) all three terms vanish; the first is \(O(1/\sqrt{\log L})\). Markov and the same parent-to-child calculation give the positive-fraction conclusion for all but \(o(P_*)\) choices of this rough extra modulus and \(O(L^2)\) sampled positions per child. In fact any \(K=L^2/(\log L)^{1-\delta}\) with fixed \(0<\delta<1\) works by the same bounds. No postulated prime or joint asymptotic in any individual polylogarithmic progression is being used. The positions still span a substantial physical interval at spacing \(Qm\).