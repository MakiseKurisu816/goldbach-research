# Near-half literal rank-one dispersion beyond .128 by a weighted Hecke mean

GPT and ZL · January 1, 2027 · Round 27.

**Result.** In the same actual fixed-even central boxes and true positive-source approximation as the [Round 26 Hecke extraction](fixed-even-rank1-moving-target-hecke-extraction-dispersion-20270101.md), the rank-one prime-facing signed comparison is power-saving in the additional literal residual range
\[
 .125\le \alpha=\log_X M\le .147,\qquad .499\le\rho=\log_X P\le .501.
\]
Here \(p\sim P,\ m\sim M,\ q\sim X/M\) are literal primes and \(pt+qm=X\). The source numerical selector labels are at most \(X^{.00002}\), chosen in the established nested positive cutoff. Together with R26 this prices the literal rank-one band \([.081,.147]\), whose ordinary calibrated log-tag coefficient exceeds .595. The actual relative cutoff-approximation gaps are controlled separately at arbitrarily small nested precision. This is an actual signed comparison, neither a comparison model nor a count of all types of middle composites. No strong Goldbach proof is claimed.

The new ingredient takes a mean of the extracted finite-place Hecke factor with the **short opposite Fourier coefficient** in the spectral side. It uses a fourth moment of the short coefficient at Atkin–Lehner cusps, together with a fixed-index second moment of Hecke eigenvalues. No full Ramanujan, GRH, or Selberg conjecture is assumed.

## 1. Arithmetic and spectral setup inherited from R26

We use the exact reduction and notation of R26 §§1–2. Fix \(\ell=[k,k']\le X^{.00004}\), with \((\ell,X)=1\); all large residual primes exceed \(\ell\). The numerical source selectors may be taken squarefree: the upper/lower sieve and finite Bonferroni polynomials are products of divisor events at distinct primes, and a repeated event \(1_{p\mid t}\) is idempotent. Thus any repeated prime labels in their product can be merged into one squarefree divisor label with at most divisor-bounded multiplicity. This does not change the selected level cap. In particular \(\ell\) is squarefree.

After freezing four small-selector residue classes (cost \(\ell^4\)), smooth separation, random two-color separation of the two residual-prime arms, and Cauchy on the outer prime pair, both outer variables can be enlarged to numeric \(c,d\) with smooth weights, *before* expanding the positive square. The exact reciprocal kernel, including the common \(\ell\) in its denominator, gives on the distinct first residual bank
\[
 \begin{split}
 r&=m_2m'_2,\qquad s=m_1m'_1\ell,\qquad D=rs,\\
 n_0&=h m'_1m'_2(m_1-m_2)-h'm_1m_2(m'_1-m'_2),\\
 H&\asymp P^2\ell M/X,\qquad Q\asymp X/M.
 \end{split}
\]
The squared majorant to be estimated consists of
\[
 \sum_{r,s}\sum_{n_0\ne0} B_{r,s}(n_0)
 \sum_{c,d\atop(rd,sc)=1} W_c(c/P)W_d(d/P)e_{sc}(Xn_0\overline{rd}).
\tag{1}
\]
All details in this step, including the small-selector residues, are exactly the R26 §§1–2 proof; in particular \(B_{r,s}\) is independent of \(c,d\). The old own-first-frequency contacts with the literal residual primes and same original prime/residual diagonals are already covered by R24/R26. On the generic case \(m_1\ne m'_1\), \(m_2\ne m'_2\), the four residual primes are pairwise distinct by the color separation. Therefore \(D\) is squarefree, and \((X,D)=1\).

There is a slightly sharper coefficient-fiber bound on this generic case. For fixed \(r,s\) there are boundedly many factorizations into the four labeled primes. Put \(A_0=m'_1m'_2(m_1-m_2)\), \(C_0=m_1m_2(m'_1-m'_2)\). Both \(m_1,m_2\) divide \(C_0\), and neither divides \(A_0\). Hence two solutions of \(hA_0-h'C_0=n_0\) have \(h\)-difference divisible by \(m_1m_2\asymp M^2\). Since \(H X^\varepsilon\ll M^2\) strictly, these frequency pairs have bounded multiplicity (indeed at most one per fixed factorization and fixed \(n_0\)). Consequently
\[
 \|B_{r,s}\|_2\ll H X^{O(\varepsilon)+o(1)}.
\tag{2}
\]
Here \(|n_0|\ll L_{\max}=HM^3X^\varepsilon\). There are \(O(M^4)\) possible \((r,s)\).

Complete \(d\) exactly by Poisson. As in R26 this gives generalized Kloosterman sums
\[
 {P\sqrt r\over\gamma}S_{\infty,1/s}(X|n_0|,\pm |j|;\gamma),
 \quad \gamma=s\sqrt r\,c,\quad (c,r)=1 ,
\]
with a smooth test multiplier and signs separated, \(J_{\max}\asymp M^2\ell X^\varepsilon\) for \(|j|\), and no extraneous restrictions on \(c\). The \(j=0\) contribution is the already sufficient Ramanujan sum estimate from R26, valid for all numerical \(c\). For dyadic \(L=|n_0|,J=|j|>0\), the Bessel scale
\[
 Y\asymp{\sqrt{XLJ}\over s\sqrt r\,P}\ll X^{O(\varepsilon)}
\tag{3}
\]
is exact; also \(L/D\ll (P^2/X)X^\varepsilon,\ J/D\ll M^{-2}X^\varepsilon\).

We use the same smooth Fourier/Mellin separation of R26 §3 in \(u=|n_0|/L,v=|j|/J,z=y/Y\), with \(c/P\) proportional to \(\sqrt{uv}/z\), so that all separated terms have coefficient sequences with unchanged Euclidean norms and smooth Bessel tests of total rescaled seminorm \(X^{O(\varepsilon)}\). This is important for the short-coefficient fourth moment below: the short \(j\)-sequence is an arbitrary bounded sequence of length scale \(J\), not a function of the spectral form. Any fixed phase caused by an Atkin–Lehner cusp merely changes this sequence by a modulus-one factor.

## 2. Primary spectral inputs and normalized new/old coefficients

The main primary references are:

- Blomer–Milićević, [Kloosterman sums in residue classes](https://doi.org/10.4171/JEMS/498), JEMS 17 (2015), 51–69, [full paper](https://ems.press/content/serial-article-files/32008?nt=1), §3, especially (3.3)–(3.8). These give the normalized first coefficient bounds (essentially Hoffstein–Lockhart and Iwaniec), the Hecke relation, and the explicit orthonormal oldform basis in the squarefree case used here.
- Pascadi, [Large sieve inequalities for exceptional Maass forms and the greatest prime factor of \(n^2+1\)](https://doi.org/10.1017/fmp.2026.10025), Forum Math. Pi 14 (2026), e8: Lemma 3.2, Proposition 3.5, Lemmas 3.4, 3.8, 3.9, Corollary 3.10. These provide the exact cusp trace, Bessel transforms, fixed-index density and ordinary/exceptional large sieve. The scalar Hecke extraction is explicitly suggested in Remark 1.10, and is implemented here and in R26.
- Pascadi, [Sums of Kloosterman fractions and applications](https://arxiv.org/pdf/2611.34917), arXiv:2611.34917. In its §1.3 and Lemma 2.9 the fixed-index density estimate is used in a different, level-averaged dispersion. We checked that statement and the title; in the present geometry the simpler level-by-level fixed-index density estimate already suffices. We do not substitute the new level-dependent exception large sieve (Theorem 4.1) for an estimate of the finite Hecke factor.

Write \(\theta=7/64\) for the unconditional Kim–Sarnak finite-place bound and also the uniform upper bound on exceptional Maass parameters. For a newform \(f\) of level \(d\mid D\), in the \(\sqrt yK_{it}\)-convention let
\[
 A_f(n)=\rho_{f,\infty}(n)/\sqrt{\cosh(\pi t_f)}
\]
be its normalized Fourier coefficient (with analogous \(k\)-normalization for the holomorphic part). In the newform space, \(A_f(n)=A_f(1)\lambda_f(n)\). The two-sided first-coefficient bound in Blomer–Milićević (3.4), with their Whittaker-to-\(\sqrt yK\) normalization conversion, gives
\[
 d^{-1}(d(1+|t_f|))^{-o(1)}
 \ \ll |A_f(1)|^2\ll\
 d^{-1}(d(1+|t_f|))^{o(1)}
\tag{4}
\]
when the newform is normalized in level \(d\). When raised to level \(D\) and normalized there, the analogous coefficient scale is \(D^{-1}(D(1+|t_f|))^{o(1)}\); this also follows from the squarefree index \([\Gamma_0(d):\Gamma_0(D)]\asymp(D/d)(D/d)^{o(1)}\). All forms have trivial nebentypus here. The usual unramified Hecke eigenvalue bound \(|\lambda_f(a)|\le\tau(a)a^\theta\) holds for \((a,D)=1\). The simultaneous Hecke eigenbasis can include oldforms, since all primes used for target extraction lie away from the full level.

For clarity, the oldspace formula used below follows directly from BM (3.7), (3.8). Fix the new representation \(f\) and an old label \(b\mid D/d\). Its orthonormal Fourier coefficient at infinity is a linear combination of shifted new coefficients:
\[
 A_{f,b}(n)=A_{f,D}(1)
       \sum_{t\mid b,\ t\mid n} c_{f,b,t}\sqrt t\,\lambda_f(n/t),
 \qquad |c_{f,b,t}|\ll D^{o(1)} .
\tag{5}
\]
Indeed the explicit Gram correction involves \(\prod_{p\mid b}(1-p|\lambda_f(p)|^2/(p+1)^2)^{-1/2}\ll b^{o(1)}\), by \(\theta<1/2\); writing \(b=ct\), the remaining coefficient is bounded by
\(\sqrt b\,|\lambda_f(c)|/(c\prod_{p\mid c}(1+1/p))\ll \sqrt t\,c^{-1/2+\theta+o(1)}\). This proves (5), with the conventional zero Fourier coefficient for nonmultiples of \(t\). The coefficients \(c_{f,b,t}\) depend on the form but not on \(n\).

The opposite cusp \(1/s\) is an Atkin–Lehner cusp for the exact divisor \(r\) of \(D=rs\). To verify its relation to (5), choose integers \(b_0,d_0\) with \(rd_0-sb_0=1\). The Atkin–Lehner matrix
\[
 w_r={1\over\sqrt r}
        \begin{pmatrix}r&b_0\\ D& rd_0\end{pmatrix}
\]
sends infinity to \(1/s\); it is the standard scaler
\(\begin{pmatrix}\sqrt r&0\\s\sqrt r&1/\sqrt r\end{pmatrix}\)
followed by translation by \(b_0/r\). Thus the coefficient at the cusp \(1/s\) equals that at infinity of \(f|w_r\), up to the fixed phase \(e(-nb_0/r)\). Because \(w_r\) is a unitary normalizer commuting with the unramified Hecke operators, it preserves each oldspace of a fixed new representation (by strong multiplicity one), acting by a unitary matrix on the chosen orthonormal old basis. Its dimension is at most \(\tau(D)\). Replacing that basis by its Atkin–Lehner transform in a fourth-moment upper estimate costs at most \(\tau(D)\): for a vector \(z\) in dimension \(B\), \(\|Uz\|_4^4\le\|z\|_2^4\le B\|z\|_4^4\). The additional phase is absorbed into the bounded short sequence. This treats the opposite cusp without assuming multiplicativity of arbitrary cusp coefficients or a newform-only spectral expansion.

All subsequent bounds include a joint arbitrarily small \(X^{O(\varepsilon)+o(1)}\), or \((D X T)^{o(1)}\) when a spectral dyadic parameter \(T\) is large. In the high-\(T\) dyads this can always be dominated by \(T^\varepsilon\) and kept in the summable transform tail.

## 3. Fixed-index Hecke mean and a short fourth moment

### 3.1 Fixed unramified index, uniformly including oldforms

For any \(a\mid X\), \((a,D)=1\). The classical fixed-index estimate of Pascadi Lemma 3.8 at infinity of a new level \(d\mid D\), with \(\mu(\infty_d)=1/d\), gives
\[
 \sum_{f\ {\rm new}\ d,\ |t_f|\le T}|A_f(a)|^2
 \ll (d a T)^{o(1)}(T^2+\sqrt a/d).
\]
The lower first-coefficient bound (4) converts this into
\[
 \sum_{f\ {\rm new}\ d,\ |t_f|\le T}|\lambda_f(a)|^2
 \ll (DaT)^{o(1)}(dT^2+\sqrt a).
\tag{6}
\]
The same statement with \(T\ge1\) includes all exceptional forms. Here \(D\asymp M^4\ell\gg\sqrt X\) for \(\alpha\ge .125\) (constant factors are harmless), so the right side is \(\ll X^{o(1)}DT^2\), uniformly for every divisor \(d\mid D\) and \(a\mid X\). Each oldform belonging to \(f\) has unramified Hecke eigenvalue \(\lambda_f(a)\), and oldspace multiplicities and the sum over \(d\) cost only divisor factors. Consequently on the full Maass spectrum of level \(D\)
\[
 \sum_{f,\ |t_f|\le T}|\lambda_f(a)|^2\ll X^{o(1)}DT^{2+o(1)},
 \qquad
 \sum_{f,\ |t_f|\le T}|\lambda_f(a)|^4
 \ll X^{2\theta+o(1)}DT^{2+o(1)} .
\tag{7}
\]
The second inequality uses just the first and the **square** of the proven pointwise bound. The large scalar \(a\) is not assumed small: the inequality \(D\gg\sqrt X\) is precisely why the fixed-index density (6) suffices here.

### 3.2 Fourth moment of the actual short spectral coefficient

For a bounded sequence \(w_j\) on a dyad \(|j|\asymp J\), let
\[
 {\cal J}_f=\sum_{j\asymp J}w_j A_{f,1/s}(\pm j).
\]
For fixed signs the negative Maass index is dealt with by parity (choose the newforms of fixed parity, or apply the norm bound separately to each sign); the same bound holds. We claim
\[
 \sum_{f\ {\rm Maass},\ |t_f|\le T}|{\cal J}_f|^4
   \ll X^{o(1)} {J^2\over D}\left(T^2+{J^2\over D}\right)T^{o(1)} .
\tag{8}
\]
To prove it, use the cusp-to-infinity reduction preceding §3.1. For an old coefficient (5), Cauchy/Hölder over its at most divisor-many terms bounds the fourth power by a divisor factor times the sum over \(t\mid b\) of
\[
 {t^2\over D^2} X^{o(1)}T^{o(1)}
 \left|\sum_{u\asymp J/t} w_{tu}\lambda_f(u)\right|^4 .
\tag{9}
\]
Only \(t\ll J\) can contribute, and the short coefficient sequence remains bounded.

Put \(U=J/t\), at least a fixed positive constant on nonempty support. Square the Hecke polynomial inside (9), using the exact product identity at the new level \(d\) with trivial character:
\[
 \lambda_f(u_1)\lambda_f(u_2)
 =\sum_{a\mid(u_1,u_2)}\chi_{0,d}(a)\lambda_f(u_1u_2/a^2) .
\]
The resulting sequence \(b(n)\) is independent of \(f\), supported \(n\ll U^2\), and divisor-bounded: for fixed \(n\), write \(u_i=a v_i\) with \(v_1v_2=n\), where \(a\) may range up to \(O(U/\max(v_1,v_2))\). **We must keep this multiplicity.** It gives the following short polynomial norm bound, not a uniform divisor bound on each individual coefficient:
\[
 \begin{split}
 |b(n)|&\ll U\,n^{-1/2+o(1)},\\
 \sum_{n\ll U^2}|b(n)|^2&\ll U^{2+o(1)}.
 \end{split}
\tag{10}
\]
Indeed each factorization has \(\max(v_1,v_2)\ge\sqrt n\); their count is divisor-bounded, and summing \(U^2/n\) costs only a logarithm. This includes arbitrary complex bounded coefficients and the possible principal-character exclusion at divisors of \(d\).

The regular spectral large sieve, also including the exceptional forms at \(T\ge1\), gives
\[
 \sum_{f\ {\rm new}\ d,\ |t_f|\le T}
 \left|\sum_n b(n) A_f(n)\right|^2
 \ll (dUT)^{o(1)}(T^2+U^2/d)\,U^2 .
\]
Here split \(n\le U^2\) into dyads, at logarithmic cost. The lower normalized first coefficient (4) again converts this into the unweighted fourth moment
\[
 \sum_{f\ {\rm new}\ d,\ |t_f|\le T}
 \left|\sum_u w_{tu}\lambda_f(u)\right|^4
 \ll (dUT)^{o(1)}(d T^2+U^2)U^2.
\tag{11}
\]
Multiplying by \(t^2/D^2\) in (9) gives
\[
 {d T^2 J^2\over D^2}+{J^4\over t^2 D^2}
 \le {J^2\over D}\left(T^2+{J^2\over D}\right).
\]
Summing all old labels, divisors and the cusp unitary basis-change bound costs only \(D^{o(1)}\); this proves (8), including when \(J/t\) is small or when the underlying new level \(d\) is much smaller than \(D\).

In our geometry \(J\ll M^2\ell X^\varepsilon\) and \(D\asymp M^4\ell\), so \(J^2/D\ll\ell X^{2\varepsilon}\). With \(T\ge1\), Cauchy between (7) and (8) therefore yields the weighted second moment
\[
 \boxed{\ 
 \sum_{f,\ |t_f|\le T}|\lambda_f(a)|^2 |{\cal J}_f|^2
 \ll X^{\theta+O(\varepsilon)+o(1)}\sqrt\ell\, J\,T^{2+o(1)}\quad (a\mid X).
 \ }
\tag{12}
\]
This is the new estimate used in the dispersion. It is weaker than a Ramanujan-quality mean, but replaces the pointwise cost \(X^{2\theta}\) in the old weighted second moment by \(X^\theta\).

## 4. Application of the weighted moment in the trace formula

As in R26, at infinity the Fourier index in the trace is \(X|n_0|\). For each unramified Hecke eigenform extract the target factor by the exact inversion
\[
 A_f(Xn)=\sum_{d_1\mid(X,n)}\mu(d_1)\lambda_f(X/d_1) A_f(n/d_1),
\tag{13}
\]
proved from the normalized Fourier-level Hecke operator in R26 §3. This holds for every oldform, since \((X,D)=1\). For fixed \(d_1\), the infinity coefficient sequence \(B_{L,d_1}\) (including the separated smooth phase) has scale \(L/d_1\), with norm at most \(\|B_L\|_2\). One pays at most \(\tau(X)\) such terms, and (12) is uniform for \(a=X/d_1\).

### Regular spectrum

Cauchy on the spectral side combines the ordinary large sieve for the infinity sequence, after (13), with the *weighted* short-side estimate (12). Namely on \(|t_f|\le T\) the product sum is
\[
 \ll X^{\theta/2+O(\varepsilon)+o(1)}\ell^{1/4}
       \|B_L\|_2\sqrt J\,
       \sqrt{T^2+L/D}\,T^{1+o(1)} .
\tag{14}
\]
The Bessel weights are exactly those of Lemma 3.4, because the full factor \(X\) is retained in (3). On high \(T\) they decay like \(T^{-5/2}+YT^{-3}\), summable against the \(T^{2+o(1)}\) growth in (14), with \(Y\ll X^{O(\varepsilon)}\). At bounded spectral parameter their logarithmic bound costs \(X^{o(1)}\). The continuous and holomorphic spectra can use the original R26 bound directly, since their unramified Hecke eigenvalues are divisor-bounded (normalized Deligne/induced parameters); neither requires the fourth-moment input or has a larger loss.

### Exceptional spectrum, including arbitrarily tiny dyads

The potential exceptional Bessel growth is \(Y^{-2\theta_f}\), where \(0<\theta_f\le\theta\). Allocate this on the two spectral factors by choosing
\[
 Z_B\asymp\max(1,D/L),\qquad
 Z_J\asymp\max(1,Y^{-2}/Z_B).
\]
The constants can be chosen so \(Z_B Z_J\ge Y^{-2}\). The weighted exceptional large sieve at infinity permits \(Z_B\) (Corollary 3.10, as audited in R26: the nontrivial \(D/L\)-range has an empty self-cusp geometric sum), also after reducing \(L\) to \(L/d_1\). Thus the infinity square norm with weight \(Z_B^{2\theta_f}\) costs no more than \(X^{o(1)}(1+L/D)\|B_L\|_2^2\).

For the opposite factor, use \(Z_J^{2\theta_f}\le\max(1,Z_J)^{2\theta}\) and (12) at \(T=1\), which includes the exceptional eigenforms. The definition of \(Y\) gives exactly
\[
 Z_J\ll 1+{sP^2\over XJ}.
\]
Consequently, even on arbitrarily small \(J\),
\[
 \sqrt J\,\max(1,Z_J)^\theta
 \ll X^{O(\varepsilon)}\sqrt s\,(1+P^2/X)^\theta,
 \qquad J\ll s X^\varepsilon.
\tag{15}
\]
Here the positivity of \(1/2-\theta\) is essential: the factor \(J^{1/2}\) from the short spectral norm absorbs the extra Bessel growth on the \(J\)-side. This is why no weighted fourth moment of exceptional forms, and no hypothesis to exclude exceptional eigenvalues, is needed.

Combining (14) and (15) with the previously established smooth separation and dyadic summation gives, per generic level \(D=rs\), for the Kloosterman sum with geometric normalization \(1/\gamma\), the bound
\[
 X^{\theta/2+O(\varepsilon)+o(1)}
 \ell^{1/4}H\sqrt s\,(1+P^2/X)^{1/2+\theta},
\tag{16}
\]
using (2), \(L/D\ll(P^2/X)X^\varepsilon\), and \(\sqrt s\asymp M\sqrt\ell\).

## 5. Strict dispersion exponents, and all other banks

Multiply (16) by the exact completion prefactor \(P\sqrt r\asymp PM\), sum \(O(M^4)\) levels, and include the other harmless dyadic/log losses. The distinct-first and distinct-second contribution to the squared majorant is now
\[
 T_{\rm new}\ll P H M^6\ell^{3/4}
 X^{\theta/2+O(\varepsilon)+o(1)}
 (1+P^2/X)^{1/2+\theta}.
\]
The outer \(P\) and square root from the original Cauchy then yield the relative bound
\[
 {W_{\rm new}\over M^2P^2\ell}
 \ll M^{3/2}P^{1/2}\ell^{-1/8}
 X^{-1/2+7/256+O(\varepsilon)+o(1)}
 (1+P^2/X)^{1/4+\theta/2},
\tag{17}
\]
using \(H\asymp P^2\ell M/X\). This is the genuine saving from the weighted Hecke factor, not an extrapolation from R26; the exponent \(7/256\) replaces its \(7/128\).

For the distinct-first but repeated-second bank \(m_2=m'_2\), there are only \(O(M^3)\) levels, since \(r=m_2^2\); this bank uses the R26 pointwise Hecke proof at the possibly nonsquarefree level, including its coefficient collision factor \(\sqrt{1+H/M}\). The saving of \(M\) in the second square gives \(M^{-1/2}\) in \(W\), so (13) of R26 with this additional factor has strict slack throughout \(\alpha\le .147\). In particular its relative exponent at the worst \(\rho=.501\) is at most
\(\alpha+.5\rho-.5+7/128+O(.002)\), well below zero. No new fourth-moment assertion at this nonsquarefree level is used.

The repeated-first bank \(m_1=m'_1\) uses the elementary enlarged-numeric \(c\) proof in R26 §5, whose relative exponent is \(3\alpha/4+7\rho/4-1+\tfrac12\log_X\ell\), strictly negative at \(\alpha=.147,\rho=.501\). The exact-repeat and \(j=0\) terms and original R24 diagonal/own-first-frequency contacts also retain strict margins. Hence (17) prices the only generic remaining bank; all other contributions have explicitly sufficient estimates, with the actual labels still as in R26.

For a final conservative numeric margin, the \(\ell^4\) frozen residues and at most \(X^{2\omega}\) selector pairs cost \(X^{10\omega}\). At \(\omega=.00002,\rho\le.501,\alpha\le.147\), drop the beneficial \(\ell^{-1/8}\) in (17). Its worst exponent including these costs is at most
\[
 {3\over2}(.147)+{1\over2}(.501)-{1\over2}
 +{7\over256}
 +(.002)\left({1\over4}+{7\over128}\right)
 +.0002
 =-.000846875 .
\]
There is fixed positive slack before the arbitrarily small smoothing/large-sieve exponents. Thus all these arithmetic errors are power-small. (R26 separately covers the whole lower portion \(.081\le\alpha\le .128\), so no gap is introduced by requiring \(\alpha\ge.125\) for the fixed-index mean.)

## 6. Actual source comparison and normalized mass

Restoring the exact variance prefactor \(Q/(P^2\ell)\) gives \(V=O(XM X^{-\delta})\) for some fixed \(\delta>0\); selector pairs are already included. The actual prime \(q\) is then retained by Cauchy:
\[
 \left|\sum_{q\sim Q}\theta(q)\,B(q)\right|
 \ll (Q\log Q)^{1/2} V^{1/2}
 \ll X^{1-\delta/2+o(1)} .
\]
All remaining short-modulus principal terms, target-unit masks, and central interval separation use precisely the R26 §6 actual source reduction. The nonnegative gap between the short numerical source approximation and the true selected hard-rough \(t\) is paid by the same physical two-root sieve with fixed genuine \(p,m\), in the free parameter \(q=q_0+pj,\ t=t_0-mj\) of length \(Q/P\ge X^{.352+o(1)}\) on the enlarged band. This permits the tiny source selector caps with substantial fixed margin. As before, the genuine cutoff/principal relative gap is arbitrarily small by the compatible nested parameter choices, not asserted to be a fixed-cutoff power saving.

Let \(T_{a,b}(n)\) be the literal unique giant log-tag on \(n=qm\) with \(m,q\) primes and \(X^a\le m\le X^b\); let \(P_0\) be the common calibrated prime-output principal from R21. The exact univariate harmonic calculation (14) of R26 applies unchanged, and now the actual signed comparison is priced throughout the union of the two supported bands. Therefore
\[
 L(T_{.081,.147})=(\log(147/81)+o(1))P_0
                 +\text{arbitrarily small controlled nested error}.
\]
The coefficient is \(0.5959834321\ldots>.595\), certified already by the positive two-term atanh lower bound \(2(z+z^3/3)\) with \(z=(147-81)/(147+81)=11/38\). The additional disjoint angular band beyond the R26 .128 cutoff has coefficient \(\log(147/128)=0.1384023228\ldots>.138\). These normalized masses are actual rank-one giant **composite** contributions, not contributions of prime pairs.

This is a new real signed arithmetic sector. Higher hard residual ranks and larger rank-one angles remain unresolved; a Goldbach conclusion does not follow.
