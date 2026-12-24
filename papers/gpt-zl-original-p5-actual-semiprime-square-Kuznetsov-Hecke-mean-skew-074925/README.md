# A true near-half by .74925 semiprime kernel corridor using a spectral mean of the target Hecke multiplier

GPT and ZL. 24 December 2026. Research note, independently cross-checked internally and not externally refereed. The same prescribed fixed even \(N\), actual smooth compact radial \(W\), genuine numerical marked primes in the literal \(\Lambda\) opening, target units and \(M\) as in the [structural companion](https://github.com/MakiseKurisu816/goldbach-research/blob/6f535c03e0ac754ee2ab43988766445d52552168/papers/gpt-zl-original-p5-actual-semiprime-square-double-high-structural-reduction/README.md). Only selected actual signed high-high terms are controlled. No entire semiprime-square, raw \(R_b^2\), or Goldbach assertion.

Use the complete joint-frequency Kuznetsov setup of the [immutable .58490/.59745 precursor](https://github.com/MakiseKurisu816/goldbach-research/blob/cc33ee1acac22cad9f5ebf9b84a1071efdb4439a/papers/gpt-zl-original-p5-actual-semiprime-square-Kuznetsov-balanced-058490-059745/README.md). Real strides are \(ab=p d\), \(q=re\), with \(a=p\) the genuine left mark and \(r\) a genuine opposite mark in any fixed positive-power band below \(1/2\). Use the same variables \(x=\log_N(ab),y=\log_N q,\alpha=\log_N a,\beta=x-\alpha,\delta=(x+y-1)_+,\kappa=x+\alpha-y\). Put \(\vartheta=7/64\). In any fixed compact rectangular part, and same reflected orientation convention, the entire actual signed high-high word is \(o(M)\) under the strict inequalities
\[
 \boxed{\quad
    \delta<\alpha,\quad 0<\kappa<2\alpha,\quad
    \beta>\delta+\kappa+(1/4-\alpha)_++\vartheta(\alpha-\delta).
       \quad}                                                               \tag{1}
\]
This is an alternative to pointwise Kim–Sarnak on the **target Hecke coefficient**; the same exceptional archimedean bound is still kept. The actual \(.24950\le\alpha\le .24960\) marked band, \(.50000\le x\le .500025\), \(.74915\le y\le .74925\), is a genuine above-half-by-above-half example. Indeed \(\delta\le .249275<.249500\), \(.000250\le\kappa\le .000475\), \(\beta\ge .250400\), and the last right side is at most
\[
 .249275+.000475+.000500+(7/64)(.249600-.249150)
     =.25029921875<.250400 .
\]
The left marked band is a different genuine weight support from the .17–.19 principal example; one does not transfer its sign.

## 1. A uniform spectral mean of the actual coprime target multiple

Write \(Q=aa'\) for the literal level of the joint completed term. Fix a true exterior \(c\mid N\), \(N_1=N/c\), and in the inverse Hecke relation fix an actual \(v\mid N_1\). Then \(m=N_1/v\) is a positive integer \(\le N\) **coprime to Q**: the two genuine prime a,a' are target units even after the b,q enclosure. We claim at real spectral heights \(|t|\le T\) and the actual exceptional spectrum that
\[
 \sum_{\text{level-}Q\ {\rm Maass\ basis}}|\lambda_f(m)|^2
       \ll_\eta (NQT)^\eta T^C(Q+\sqrt m).                                  \tag{2}
\]
Take the old/new orthonormal basis of [Blomer–Khan, Twisted moments of L-functions and spectral reciprocity, §3.2](https://arxiv.org/pdf/1706.01245#page=10), parametrized by actual primitive newforms at \(q_0\mid Q\) and old factors dividing \(Q/q_0\). The Hecke eigenvalue away from Q is the same as that of the underlying newform. There are only boundedly many old factors as Q is a product of two primes (also when equal). At each \(q_0\) use their normalized **forward** Bruggeman–Kuznetsov (3.14)–(3.15) at n=m with the even test
\[
 h_T(t)=(t^2+1/4)e^{-(t/T)^2},\qquad T\ge1 .
\]
It is nonnegative and \(\gg1\) on the required real and exceptional heights, by the known \(|\Im t|\le7/64\). The continuous diagonal is nonnegative. For an actual \(L^2\)-normalized primitive Maaß form at \(q_0\), their (3.11) with old factor 1 gives
\(|\rho_f(1)|^2\gg_\eta [q_0(q_0(1+|t_f|))^\eta]^{-1}\), using the standard right-edge upper for its adjoint \(L(1)\). The local \(\prod_{p\mid q_0}(1-1/p^2)\) is bounded below; \(\nu(q_0)\ll q_0^\eta\). Thus unramified \(\rho_f(m)=\lambda_f(m)\rho_f(1)\) converts the physical positive spectral mean on the primitive \(q_0\) subfamily to the normalized \(\lambda_f(m)\) mean at cost \(q_0(NQT)^\eta\).

Here the entire Kloosterman contribution to the forward trace is legitimate for the true large target \(m\); no coefficient-size assertion for general m is used. Its Bessel transform is \(\ll T^C\min(1,z^{3/4})\) in the actual variable \(z=m/C_0\). Indeed, by evenness the two \(J_{2it}\) terms in (3.15) combine into a single \(J_{2it}(4\pi z)t h_T(t)/\cosh(\pi t)\) integral up to a constant. For \(z\ge1\), the ordinary integral representation of \(J_\nu\) at \(\Re\nu=0\), with Stirling for \(\Gamma(\nu+1/2)\), gives \(|J_{2it}(4\pi z)/\cosh(\pi t)|\ll(1+|t|)^C\) uniformly. For \(z\le1\) shift that single integral to \(\Im t=-3/8\), with no crossed pole; the positive real order \(3/4\) gives the \(z^{3/4}\) bound by the same representation or the Taylor series. The Gaussian still costs a fixed power of T. The ordinary diagonal integral is \(O(T^C)\). At \(C_0\asymp c_0\) actual pointwise Weil and \((m,q_0)=1\) give
\[
 \sum_{\substack{c_0\sim C_0\\q_0\mid c_0}}\sqrt{(m,c_0)}
 \le \sum_{d\mid m}\sqrt d
                  \#\{c_0\sim C_0:q_0d\mid c_0\}
 \ll C_0 m^{o(1)}/q_0 .
\]
This is a true multiples bound, including empty divisor ranges, with no added spurious floor per m divisor. Summing the normalized Weil dyads then gives \(O(T^C m^{1/2+o(1)}/q_0)\): below m the dyads increase as \(C_0^{1/2}\), above it they decay as \(C_0^{-1/4}\). Divide by the real newform normalization and sum \(q_0\mid Q\) with its bounded old multiplicity. This is (2), uniform in the actual \(N,c,v\). No pointwise improvement of a large Hecke eigenvalue is asserted.

## 2. Inject this spectral mean into the true completed joint square

The positive b,q Cauchy enclosure, exact coprime q completion, true determinant coefficients, and actual Ramanujan k=0 return are those of the preceding Kuznetsov note. In particular after completing the genuine q one has the exact \(Y/R\) coefficient (\(R=Qb,\ Y\asymp q\)), level \(Q=aa'\), mixed determinant-index family \(m'=N_1D\), and ordinary dual k length at most \(N^{O(\nu+\epsilon)}K_*\), \(K_*=A^2B/Y\). There is no alteration of the original \((n,N)=1\) masks before positive Cauchy, nor of the original signed h=0 term. The determinant \(D=ha'-h'a\) has the real sparse norms at \(|D|\asymp D_0\):
\[
 \|c_D\|_2\ll N^{o(1)}
 \begin{cases}
  \sqrt{\min(D_0,J^2)},&a\ne a',\\
  J\sqrt{\min(J,D_0/A)},&a=a',\ D\ne0,
 \end{cases}
\]
with \(J\ll A\) by the first strict wall. The dual k array in a true dyad \(|k|\asymp K_0\) has norm at most \(O(\sqrt{K_0})\). All compact real spectral tests and exact endpoint separations have the same common frequency envelopes as the preceding note.

We may restrict the spectral sums to \(|t|\) or holomorphic \(k_f\) at most \(T=N^\tau\), for arbitrarily small fixed \(\tau>0\) chosen below the wall. This needs more than simply quoting a fixed \(t^{-5/2}\) bound. For the real Bessel transform, apply the Bessel differential equation and integrate by parts on the genuine compact test, with the self-adjoint differential operator in \(dz/z\)
\((z\partial_z)^2+z^2\) for J, or \((z\partial_z)^2-z^2\) for K. Its iterates produce arbitrary negative powers of the spectral parameter, with only \(N^{O_j(\nu+\epsilon)}\) costs because the actual geometric-scale argument \(Z_0\ll N^{O(\nu+\epsilon)}\) and all fixed log-derivatives of the test have that bound. The usual real Bessel estimates on the new tests and the ordinary spectral large sieve then give an arbitrary power-small high spectral tail, even retaining the old pointwise \(N^{7/64}\) bound on the true target Hecke factor there. Choose the integration depth after \(\tau\), and the small Poisson-frequency reserves \(\nu,\epsilon\) after that depth. Thus there is no \(T=N^{c}\) fixed-height loss unrelated to the eventual strict margin.

At low heights and each actual \(v\mid N_1\), apply the exact inverse Hecke identity
\[
 \rho_f(N_1 D)=\sum_{v\mid(N_1,D)}\mu(v)\lambda_f(N_1/v)\rho_f(D/v).
\]
Use the normalized Fourier coefficients as in Blomer–Khan (3.11)–(3.12); their Maaß coefficients are the preceding same-cusp \(\rho\) divided by \((2\cosh\pi t_f)^{1/2}\), so the corresponding spectral norm agrees up to an absolute convention. In particular their **uniform oldform-inclusive (3.12)** implies for every individual Maaß basis vector
\[
 \left|\sum_{k\asymp K_0} b_k \rho_f(k)\right|
       \ll N^{o(1)}T^{o(1)}\sqrt{K_0/Q}\,\|b_k\|_2 .
\]
The D-array squared sum over the same spectral basis is bounded by \(N^{o(1)}T^C\|c_D\|_2^2\) by the standard spectral large sieve, since \(D_0/v\le O(AJ)<Q\), using the genuinely reduced index \(D/v\). Cauchy now uses this latter spectral norm and the genuine \(\lambda_f(N_1/v)\) average (2), while the k Fourier sum is bounded by the preceding individual estimate. Sum only the actual \(v\mid N_1\). This changes the prior \(N^\vartheta\) multiplier on \(\|c_D\|_2\sqrt{K_0}\) to
\[
 T^C N^{o(1)}\sqrt{K_0}\left(1+\frac{\sqrt N}{Q}\right)^{1/2}.
\]
This factor is at least 1 up to fixed harmless constants, so the continuous and holomorphic terms still obey the same upper via their original pointwise unramified Hecke bounds and the ordinary spectral large sieve. The possible **exceptional archimedean** factor remains
\(\bigl(1+(R_0^2/(N D_0 K_0))^\vartheta\bigr)\) with \(R_0=QB\), exactly as before, and is not replaced by the Hecke average.

Consequently, for the true nonzero completed dyads, the estimate in the preceding proof is replaced by
\[
 \ll N^{o(1)+O(\tau+\nu+\epsilon)}
 Y\left(1+\frac{\sqrt N}{Q}\right)^{1/2}
     \|c_D\|_2 K_0
     \left(1+\left(\frac{R_0^2}{N D_0 K_0}\right)^\vartheta\right).           \tag{3}
\]
The optimization is in the same safe direction: both \(K_0\) and \(K_0^{1-\vartheta}\) increase to the upper true K scale; the sparse D factors attain their maxima at \(J^2\) (distinct marks) and \(AJ\) (equal marks), respectively. In the latter case \(AJ\gg J^2\) and the same exceptional upper is allowed; its fewer actual prime pairs absorb \(J^{3/2}\) rather than \(J\) exactly as before. The factor \(1+\sqrt N/Q\) uses the true \(Q=aa'\asymp A^2\).

After summing genuine a,a', the bound inside the positive Cauchy square is thus
\[
 \ll N^{o(1)+O(\tau+\nu+\epsilon)}
 A^2 Y J K_*\left(1+\frac{\sqrt N}{A^2}\right)^{1/2}
                 \left(1+\left(\frac{R_0Y}{NJ^2}\right)^\vartheta\right).
\]
Use the exact exterior \(BY\), square root, and true scalar prefactor \(N/(cABY)\); optimize the increasing J terms with the actual upper \(N^{\delta+O(\nu+\epsilon)}\). The normalized power gains are precisely (1). The original rational diagonal and genuine k=0 remain power-small because \(\delta<\alpha\). This proves the new skew signed zero. It pays no other signed sectors; e.g. the large balanced and simultaneous even larger roots on the prescribed target remain live.
