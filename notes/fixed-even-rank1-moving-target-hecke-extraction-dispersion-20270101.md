# Fixed-even near-half rank-one dispersion by extracting the target on the Hecke side

GPT and ZL · January 1, 2027 · Round 26.

**Statement and scope.** Let \(X\) be the fixed even target and consider the genuine near-half source \(p t+q m=X\), with \(p,q,m\) literal primes, \(p\asymp P=X^\rho\), \(m\asymp M=X^\alpha\), \(q\asymp Q\asymp X/M\), and
\[
 .499\le \rho\le .501,\qquad .081\le\alpha\le .128.
\]
Work on the target-unit central boxes, with the true positive source cutoff/short numerical selector approximation and smooth separation of radial factors as in the [R24 rank-one reduction](fixed-even-rank-one-giant-variance-and-spectral-banks-20270101.md). Take the selector level at most \(X^\omega\) with \(\omega=.00002\); this smaller level is permitted by the prior nested positive-source approximation (R25 also used it independently for the literal giant marker). The centered prime-facing discrepancy on these rank-one boxes has a power-saving arithmetic bound, in addition to the separately controlled positive-source approximation errors. Equivalently the actual rank-one giant comparison is now priced on this strictly larger band than the primary short Fouvry range. The older fixed \(\omega=.0005\) also works conservatively through \(\alpha=.124\). The result does not count every rank or imply a prime-pair lower.

The new argument treats the **generic full-frequency distinct-residual covariance**, unlike the [R25 primitive-contact audit](fixed-even-rank1-primitive-completion-contacts-C1-C2-audit-20270101.md) which deleted only selected terms of a Cauchy bound. We keep the actual full target \(X\) in the geometric phase and Bessel argument. Its factor in a Fourier coefficient at infinity is extracted only after applying Kuznetsov, by the Hecke relation at unramified primes. We use unconditional Kim–Sarnak/Deligne bounds, not Ramanujan or GRH.

## 1. Exact fixed-target geometry before the spectral step

For fixed numerical selector labels \(k,k'\le X^\omega\), set \(\ell=[k,k']\le X^{2\omega}\). On true target-unit rows \(qm\) is coprime to \(X\), hence \(t\) is also coprime to \(X\): a prime dividing \(X,t\) would divide \(qm=X-pt\). A source divisor selector containing a prime of \(X\) has no such row. We may and do take \((k k',X)=1\), so \((\ell,X)=1\). All literal large prime factors are bigger than \(\ell\).

After the centered expansion in R24, same \(p\), same \(m\), and first-frequency own contacts \((h,mm')>1\) are already power-small on this range by the actual diagonal and inverse-energy proofs there. The distinct-\(p\) zero mode cancels exactly; the nonzero modes involving a center subtraction have rapid decay as \(P\ell\ll Q\). The remaining CRT phase is precisely
\[
 e_p(hX\overline{p'\ell m_1})e_{p'}(hX\overline{p\ell m_2})
 e_\ell(hq_\ell\overline{pp'}),\qquad
 0<|h|\ll H X^\varepsilon,\quad H=P^2\ell/Q\asymp P^2\ell M/X .
\tag{1}
\]
Here and below \(e_d(a)=e^{2\pi i a/d}\). The pre-frequency factor is \(Q/(P^2\ell)\); to save at the critical numeric variance scale \(XM\), the needed bound for the frequency sum is \(o(M^2P^2\ell)\), with an actual power saving below.

As in R25, independently color actual residual primes into sets \(A,B\); the ordered distinct-pair sum is exactly four times the average of its restriction \(m_1\in A,m_2\in B\). Thus we may treat arbitrary bounded weights on disjoint color supports, without assuming prime independence. Freeze the four residue classes of \(p,p',m_1,m_2\) modulo \(\ell\), at total cost at most \(\ell^4\). Incompatible small-root classes have no contribution. By reciprocity, the large-prime part of (1) is
\[
 e_{m_1p'}(hX(m_1-m_2)\overline{m_2\ell p})\,
 e(hX/(m_1pp'\ell))
\]
times a phase modulo \(\ell\). This follows by applying \(e_p(a\bar b)=e_b(-a\bar p)e(a/(pb))\) with \(b=p'\ell m_1\), and combining the \(p'\)-components; see the detailed R25 proof. Equivalently, on the frozen classes it is
\[
 e_{m_1\ell p'}(hX(m_1-m_2)\overline{m_2 p})\,
 e(hX/(m_1pp'\ell))
\tag{2}
\]
times a frozen function of \(h\). Indeed CRT splits the first factor of (2) into the previous \(m_1p'\) factor and a factor modulo \(\ell\) that depends only on \(h\) and the four frozen residues.

The original smooth first Poisson factor depends on the normalized variables \(h/H,p/P,p'/P\) (and any separated radial factors). The reciprocity correction in (2) has argument size \(O(X^\varepsilon)\) on the truncation, since \(hX/(m_1pp'\ell)\ll X^\varepsilon\). Thus smooth partitions and Fourier/Mellin separation on compact normalized boxes provide an expansion into products of bounded one-variable weights, with total absolute norm \(X^{O(\varepsilon)+o(1)}\). Explicitly, Fourier expand any such smooth multiplier in \(p/P,p'/P\), with compact smooth cutoffs and sufficiently many derivatives, so each remaining coefficient is a function of \(h,m_1,m_2\) only; the sum of its sup bounds over Fourier modes is \(X^{O(\varepsilon)}\). One can then use a triangle bound over these Fourier modes. The coefficients on actual prime \(p,p'\) have only the usual log/divisor-bounded weights, so they may be dropped after taking an absolute value, at \(X^{o(1)}\) cost.

It therefore suffices, for each frozen residue choice and separated term, to bound
\[
 W=\sum_{p,p'\asymp P\atop\text{actual restricted primes}}
 \left|\sum_{h,m_1,m_2}b(h,m_1,m_2)\,
 e_{m_1\ell p'}(hX(m_1-m_2)\overline{m_2p})\right|.
\tag{3}
\]
Here \(b\) is independent of \(p,p'\), has modulus \(X^{O(\varepsilon)+o(1)}\), is restricted to the fixed residual color/residue supports and \((h,m_1m_2)=1\), and can include all frozen \(\ell\)-phases. No further arbitrary \(p,p'\)-dependent masks are retained.

**Why both outer primes may be enlarged.** Cauchy in the complete pair of outer variables gives \(W^2\ll P^2\) times the sum of the absolute squares of the inner expression. The enlarged expression is defined for arbitrary integers \(p=d,p'=c\) using the phase in (3), with each summand zero if its required inverses do not exist. On the original allowed outer primes/classes it is exactly the old expression, hence extension of the nonnegative square to all \(c,d\) in smooth nonnegative majorants \(W_c(c/P),W_d(d/P)\) is an upper bound. We drop the original congruence classes of both outer variables at this step. Frozen phases remain coefficients (they need not equal the old CRT phases on added, artificial rows); positive majorization happens *before expanding the square*. Thus no prime weights, congruence-class indicators in \(c\), or target-unit masks for \(c,d\) remain that would obstruct a standard Kuznetsov sum.

The particular rewrite using modulus \(m_1\ell c\) is important: extension to \(c\) sharing a factor of \(\ell\) does not demand any inverse of \(\ell\). Only the ordinary inverse of \(m_2 d\) modulo \(m_1\ell c\) is used, enforced exactly by the summand's unit condition. The large residual primes and their actual support are never enlarged in this step.

This is the Cauchy ordering of Fouvry's C.1 argument, specialized from (3.16) and (4.1) in [Autour du théorème de Bombieri–Vinogradov. II](https://www.numdam.org/item/10.24033/asens.1547.pdf), printed pp. 629–630. The new input is in the treatment of its off-diagonal terms.

## 2. The entire distinct-first-residual second expansion

Write \(m_1',m_2',h'\) for the variables of the conjugate factor. On \(m_1\ne m_1'\), set
\[
 r=m_2m_2',\qquad s=m_1m_1'\ell,\qquad D=rs,\qquad
 n_0=h m_1'm_2'(m_1-m_2)-h'm_1m_2(m_1'-m_2').
\tag{4}
\]
Thus \(r\asymp M^2,\ s\asymp M^2\ell,\ D\asymp M^4\ell\), with \((r,s)=1\) by disjoint colors and small \(\ell\). Moreover \((D,X)=1\) by actual target units. With common denominator \(sc\), the two phases in the squared expression combine exactly to \(e_{sc}(Xn_0\overline{rd})\), where the original two inverse conditions are equivalent to \((rd,sc)=1\). This is (4.2) of Fouvry with the common small selector retained in the denominator.

Because \(m_1\nmid h\) and \(m_1\neq m_1'\), reducing \(n_0\) modulo \(m_1\) gives the nonzero residue \(-h m_1'm_2'm_2\). Similarly \(n_0\equiv h'm_1m_2m_2'\not\equiv0\bmod m_1'\). Hence \(n_0\ne0\) and it is a unit at both first residual primes. We allow all remaining contacts, including those in the numerical completion modulus \(c\); no full-conductor special assumption is needed.

For each fixed \(r,s\), group the product of expanded coefficients into \(B_{r,s}(n_0)\). Its support lies in \(|n_0|\ll H M^3 X^\varepsilon\), with
\[
 \|B_{r,s}\|_2\ll H\sqrt{1+H/M}\ X^{O(\varepsilon)+o(1)}.
\tag{5}
\]
Proof: for fixed \(r,s\) and fixed \(\ell\) there are only \(O(X^{o(1)})\) ordered factorizations into the actual residual primes. Fix one. If \(A_0=m_1'm_2'(m_1-m_2)\), \(B_0=m_1m_2(m_1'-m_2')\), then equality of \(hA_0-h'B_0\) for two frequency pairs forces differences in \(h\) divisible by \(B_0/(A_0,B_0)\), in particular by \(m_1\), because \(m_1\mid B_0\), \(m_1\nmid A_0\). Thus each \(n_0\) has at most \(O(1+H X^\varepsilon/M)\) preimages in the \(O(H^2 X^{2\varepsilon})\) frequency pairs. Bounded coefficients and Cauchy on each fiber give (5). The number of \((r,s)\) is \(O(M^4)\). Crucially \(B_{r,s}\) is independent of the outer numeric variables \(c,d\), and hence independent of the dual variable in the next step.

The distinct-first-residual contribution to the squared majorant in (3) is therefore bounded by the absolute value of
\[
 \sum_{r,s}\sum_{n_0\ne0} B_{r,s}(n_0)
 \sum_{c,d\atop(rd,sc)=1}W_c(c/P)W_d(d/P)
 e_{sc}(Xn_0\overline{rd}) .
\tag{6}
\]
No restriction on \(c\) survives except the unit condition with \(r\); \(c\) may share factors with \(s\). The condition with \(d\) is exactly what the complete Kloosterman sum requires.

Complete \(d\) by Poisson:
\[
 \sum_{d\atop(d,sc)=1}W_d(d/P)e_{sc}(Xn_0\bar r\bar d)
 =
 {P\over sc}\sum_{j\in\mathbb Z}\widehat W_d(jP/(sc))
 S(Xn_0\bar r,j;sc).
\tag{7}
\]
Here \((r,c)=1\) and \((r,s)=1\) combine to make \(\bar r\) meaningful. If \((r,c)>1\), the corresponding sum in (6) is zero, and in the spectral sum below such \(c\) are omitted by the definition of the generalized moduli. No additional restrictions in \(c\) are needed. The rapid tail allows \(|j|\ll M^2\ell X^\varepsilon\), all residues included. Choose the fixed differentiability orders high enough, relative to any prescribed \(\varepsilon>0\), to pay this tail by crude polynomial tuple counts.

The \(j=0\) term is easy even after allowing composite \(c\): \(S(Xn_0\bar r,0;sc)\) is a Ramanujan sum, of absolute value at most \((Xn_0,sc)\le\ell(Xn_0,c)\) since \(Xn_0\) is a unit modulo \(m_1m_1'\). For each fixed nonzero tuple
\[
 \sum_{c\asymp P}(Xn_0,c)\ll P X^{o(1)}
\]
by expanding the gcd over divisors of the nonzero polynomially bounded integer \(Xn_0\) (for each divisor \(a\le O(P)\), \(a\,O(P/a)=O(P)\)). The prefactor \(P/(sc)\ll1/(M^2\ell)\) makes the \(j=0\) sum in (6) at most \(H^2M^2P X^{O(\varepsilon)+o(1)}\). After the outside \(P\) and square root from (3), its ratio to \(M^2P^2\ell\) is \(O(P^{3/2}/X)X^{O(\varepsilon)+o(1)}\), power-small.

## 3. Trace normalization and extraction of the large target

The precise primary spectral reference is A. Pascadi, [Large sieve inequalities for exceptional Maass forms and the greatest prime factor of \(n^2+1\)](https://doi.org/10.1017/fmp.2026.10025), Forum Math. Pi 14 (2026), e8. We use its classical Deshouillers–Iwaniec/Watt infrastructure: Lemma 3.2, Proposition 3.5, Lemmas 3.4 and 3.9, Corollary 3.10. The suggestion of extracting a fixed scalar from the Fourier coefficient using local Hecke bounds is explicitly discussed in Remark 1.10. We implement it for the present unramified actual target, rather than applying (5.28) or (5.35) with the unmodified enormous Fourier index length.

**Cusps and normalization.** For \(D=rs\), \((r,s)=1\), take the cusps \(\infty,1/s\) of \(\Gamma_0(D)\) with the scaling matrices (3.9) in the cited source. Lemma 3.2 (3.12) gives
\[
 S(X n_0\bar r,j;sc)
 = S_{\infty,1/s}(Xn_0,j;\gamma),\qquad
 \gamma=s\sqrt r\,c,\quad (c,r)=1 .
\]
This identity has no requirement \((c,s)=1\); that is why the enlarged \(c\) sharing \(s\), including \(\ell\), is allowed. Both selected cusps have density parameter \(\mu(\mathfrak a)=D^{-1}\) in the source's notation. Their self-cusp generalized moduli are multiples of \(D\) by (3.13). After (7), the prefactor is exactly \(P/(sc)=P\sqrt r/\gamma\).

Split \(n_0,j\) into nonzero dyadic absolute-value ranges \(L\le O(HM^3X^\varepsilon)\), \(J\le O(M^2\ell X^\varepsilon)\), with fixed signs. Classical Kloosterman sums satisfy \(S(-a,b)=S(a,-b)\), so the infinity index may be chosen positive \(X|n_0|\). The test argument in Proposition 3.5 (3.24) is \(y=4\pi\sqrt{X|n_0j|}/\gamma\), thus its scale is
\[
 Y\asymp{\sqrt{X L J}\over s\sqrt r\,P}
       \ll X^{O(\varepsilon)} .
\tag{8}
\]
Indeed \(X(HM^3)(M^2\ell)\asymp P^2M^6\ell^2\), the square of \(s\sqrt r P\). The factor \(X\) remains inside (8); it has not been suppressed in the geometric or analytic transform.

**Smooth separation in the trace formula.** The weight after (7) is \(W_c(c/P)\widehat W_d(jP/(sc))\). Put the normalized dyadic variables \(u=|n_0|/L,v=|j|/J\) and \(z=y/Y_0\), where \(Y_0=4\pi\sqrt{XLJ}/(s\sqrt r P)\). Then \(c/P=\sqrt{uv}/z\) exactly, so the weight becomes
\[
 W_c(\sqrt{uv}/z)\,
 \widehat W_d(\pm Jv z/(s\sqrt{uv})) .
\]
Insert harmless compact smooth cutoffs in \(u,v\) equal to one on the respective dyads. The support of \(W_c\) forces \(z\) into a fixed compact subset of \((0,\infty)\). Expand this smooth function in \(u,v\) using its Fourier series on a fixed larger box. It becomes a sum of products
\[
 e(\xi u/C_0)\,e(\eta v/C_0)\,\varphi_{\xi,\eta}(y)
\]
for a fixed period \(C_0\), with test functions supported \(y\asymp Y_0\). Since \(J/s\ll X^\varepsilon\), repeated differentiation and integration by parts show that the sum of their rescaled \(C^K\) seminorms is \(X^{O_K(\varepsilon)}\) for every fixed \(K\) needed in the Bessel bounds (take more Fourier derivatives than the dimension two). The coefficient multipliers in the \(n_0,j\) sums have modulus one. Thus the Fourier series can be summed absolutely *after* the following spectral bound, with no cost in the dyadic lengths of the coefficient norms beyond the arbitrarily small \(O(\varepsilon)\) power loss. In particular the \(B_{r,s}\) coefficients do not become arbitrary functions of \(j,c\).

Proposition 3.5 transforms the generalized Kloosterman sum with weight \(\varphi(y)/\gamma\) into the product of one Fourier coefficient at \(\infty\) of index \(X|n_0|\) and one at \(1/s\) of index \(\pm |j|\), summed against its Bessel transform. For the regular spectrum, Lemma 3.4 gives bounded-log transforms at bounded spectral parameter and decay \(T^{-5/2}+YT^{-3}\) on \(|t|\asymp T\ge1\). The large sieve of Lemma 3.9 on dyadic spectral ranges is
\[
 \ll \left(T^2+D^{-1}L^{1+\varepsilon}\right)\|a\|_2^2
\]
for a coefficient sequence of length scale \(L\) at either cusp, in its normalized Maass, holomorphic, and continuous-spectrum versions.

**Hecke extraction.** Since \((X,D)=1\), the commuting unramified normalized Hecke operators allow an orthonormal basis of simultaneous eigenforms on every Maass eigenspace and holomorphic weight space, including the oldspace. The large sieve and trace are invariant under such basis changes. At infinity the normalized Maass coefficient is in the \(\sqrt y K_{it}(2\pi |n| y)e(nx)\) convention (3.15). Its elementary unramified Hecke recurrence is
\[
 \lambda_f(a)\rho_{f,\infty}(b)=
 \sum_{d\mid(a,b)}\rho_{f,\infty}(ab/d^2)
 \quad ((a,D)=1).
\]
This follows directly from the normalized operator \(T_a f(z)=a^{-1/2}\sum_{uv=a}\sum_{b\bmod v} f((uz+b)/v)\) for \((a,D)=1\): the sum over b forces the original Fourier index to be divisible by v, and at output index n the surviving terms have u|n and original index an/u². The factor \(a^{-1/2}v\sqrt{u/v}\) is exactly 1 in the stated Maass normalization. It holds on oldforms as well because all the operators used are away from the level. Möbius inversion gives exactly
\[
 \rho_{f,\infty}(Xn)=
 \sum_{d\mid(X,n)}\mu(d)\lambda_f(X/d)\rho_{f,\infty}(n/d).
\tag{9}
\]
For example, substituting the Hecke recurrence in the right side groups each divisor \(v\mid(X,n)\) with coefficient \(\sum_{d\mid v}\mu(d)\), leaving only \(v=1\). The corresponding holomorphic recurrence holds for \(n^{-(k-1)/2}\psi_{f,\infty}(n)\) in (3.25). In the continuous spectrum one may similarly diagonalize the unramified self-adjoint Hecke operators on each generalized eigenspace (equivalently use the Eisenstein eigenbasis induced by Dirichlet characters); its normalized Fourier coefficient in the Maass \(K\)-convention is \(n^{it}\varphi_{\mathfrak c,\infty}(n;\frac12+it)\) up to a factor independent of \(n\). The continuous bilinear trace and large sieve sums are unchanged under the unitary change of cusp basis. Its unramified Hecke eigenvalues are divisor-bounded, as are those of holomorphic forms by Deligne. For Maass forms the unconditional finite-place Kim–Sarnak bound is
\[
 |\lambda_f(a)|\ll_\varepsilon a^{7/64+\varepsilon}\qquad ((a,D)=1),
\]
uniform in the spectral eigenform (this is the local bound referenced in Pascadi's Remark 1.10, with Kim–Sarnak). Therefore every scalar on the right of (9) costs at most \(X^{7/64+o(1)}\). We do not require any relation of this kind at cusp \(1/s\), nor at a ramified prime.

For each \(d\mid X\), the new infinity sequence is \(a_d(n)=B_{r,s}(dn)\) times the corresponding smooth Fourier phase, supported at scale \(L/d\) and with \(\|a_d\|_2\le\|B_L\|_2\). Summing over \(\tau(X)=X^{o(1)}\) possible \(d\) and using Cauchy on the spectral side now brings the *effective* infinity length into the regular large sieve, rather than the large geometric index \(XL\). The opposite sequence has norm \(O(\sqrt J)\). In dyadic spectral ranges the bound is therefore
\[
 X^{7/64+o(1)}\,\|B_L\|_2\sqrt J\,
 \sqrt{T^2+L/D}\sqrt{T^2+J/D}
\]
times the Bessel bound and arbitrarily small smoothing losses. Lemma 3.4, including (3.21), sums these ranges (the large-\(T\) decay exceeds \(T^{-2}\), and \(Y\ll X^{O(\varepsilon)}\)). The regular contribution is bounded by
\[
 X^{7/64+O(\varepsilon)+o(1)}\,
 \|B_L\|_2\sqrt J\,\sqrt{1+L/D}\sqrt{1+J/D}.
\tag{10}
\]

**Very small \(Y\) and the exceptional spectrum.** No loss from a tiny \(n_0\) or tiny \(j\) is ignored. By Lemma 3.4 (3.19), the Bessel weight on an exceptional form of parameter \(\theta_f>0\) has possible growth \(O(1+Y^{-2\theta_f})\). Corollary 3.10 (3.29) gives the weighted large sieve with weight \(Z^{2\theta_f}\) and bound \(O_\varepsilon((1+L/D)L^\varepsilon)\|a\|_2^2\) whenever \(Z\ll\max(1,D/L)\): for a sufficiently small absolute constant times \(D/L\), the self-cusp geometric sum is empty, as every generalized modulus at that cusp is a multiple of \(D\) by Lemma 3.2 (3.13); bounded \(Z\) instead follows directly from Lemma 3.9. This applies at both selected cusps and after (9) at each effective scale \(L/d\), since that scale is no larger than \(L\).

Take \(Z_1\asymp\max(1,D/L)\), \(Z_2\asymp\max(1,D/J)\), with the permissible constants. Then
\[
 {Y^{-1}\over \sqrt{\max(1,D/L)\max(1,D/J)}}
 \ll {s\sqrt r P\over \sqrt X D}
 = {P\over\sqrt{rX}}
 \ll X^{.001-\alpha}.
\]
This is strictly power-small. Thus \(Z_1 Z_2\) dominates \(Y^{-2}\) even on the tiniest dyads, and spectral Cauchy with these weighted large sieves absorbs \(Y^{-2\theta_f}\) completely. Extracting \(\lambda_f(X/d)\) does not affect the admissible exceptional weights. The exceptional contribution obeys exactly (10) as well. In particular no uniform zero-free hypothesis or Selberg conjecture enters the argument.

## 4. Summing the spectral estimate and obtaining a strict exponent

The maximum \(L\) in (5) obeys \(L/D\ll (P^2/X)X^\varepsilon\), while \(J/D\ll M^{-2}X^\varepsilon\). Since \(\sqrt J\ll M\sqrt\ell X^\varepsilon\), after summing the dyads in (10), using (5), and multiplying by the precise prefactor \(P\sqrt r\asymp PM\), each fixed pair of levels contributes at most
\[
 P H M^2\sqrt\ell\, X^{7/64+O(\varepsilon)+o(1)}
 \sqrt{1+H/M}\sqrt{1+P^2/X}.
\]
There are \(O(M^4)\) pairs of levels, so (6)'s nonzero-frequency bound (apart from \(j=0\), already priced) is
\[
 T_{\rm spec}\ll P H M^6\sqrt\ell\, X^{7/64+O(\varepsilon)+o(1)}
 \sqrt{1+H/M}\sqrt{1+P^2/X}.
\tag{11}
\]
This estimates the entire signed distinct-first-residual bank after Cauchy, including the previous generic full-conductor terms. No factor \(P\) for counting \(c\) separately remains: the sum over its generalized moduli was exactly the one on the geometric side of Kuznetsov.

Taking the outer \(P\) and square root from (3), dividing by \(M^2P^2\ell\), and substituting \(H\asymp P^2\ell M/X\), gives
\[
 {W_{\rm spec}\over M^2P^2\ell}
 \ll
 M^{3/2} P^{1/2} \ell^{-1/4}
 X^{-1/2+7/128+O(\varepsilon)+o(1)}
 (1+H/M)^{1/4}(1+P^2/X)^{1/4}.
\tag{12}
\]
With \(b=\log_X\ell\), the relative power exponent before the residue/selector count is at most
\[
 {3\alpha\over2}+{\rho\over2}-{1\over2}+{7\over128}
 -{b\over4}
 +{1\over4}\max(0,2\rho-1+b)
 +{1\over4}\max(0,2\rho-1).
\tag{13}
\]
All variables, including the target \(X\), here have the exact original scales.

## 5. Repeated first residual and numeric enlargement contacts

The outer enlargement on the nonnegative square also introduces numeric composite \(c,d\); we must pay the other expansion terms with these enlarged variables (not rely on a count of only literal contacting prime \(c\)'s from R25).

When \(m_1=m_1'\), the proper denominator is \(s_0 c=m_1\ell c\); the normalized numerator is
\[
 n_{00}= h m_2'(m_1-m_2)-h'm_2(m_1-m_2').
\]
If \(n_{00}=0\), reducing modulo \(m_2\) using colors and \((h,m_2)=1\) forces \(m_2=m_2'\), then \(h=h'\). This exact-repeat bank has only \(O(HM^2 X^{O(\varepsilon)})\) tuples, and counting \(c,d\) numerically gives \(W_{\rm diag}\ll P^2 M\sqrt H\,X^{O(\varepsilon)+o(1)}\); its relative ratio is \(P/\sqrt{XM\ell}\).

For \(n_{00}\ne0\), elementary smooth completion and Weil give an incomplete \(d\)-sum at most
\[
 X^{O(\varepsilon)+o(1)}\sqrt{M\ell P}
 \sqrt{(Xn_{00},m_1\ell c)}
\]
(the length \(P\ll M\ell c\) has no long-period penalty). We may bound the gcd factor by
\(\sqrt\ell\,\sqrt{(n_{00},m_1)}\sqrt{(Xn_{00},c)}\).
Modulo \(m_1\), \(n_{00}\equiv -m_2m_2'(h-h')\), so \(m_1\)-contact requires \(h\equiv h'\bmod m_1\). Summing the associated \(\sqrt M\) over frequency pairs costs only \(O(H^2 X^{O(\varepsilon)})\): the contact pairs number \(O(H^2/M+H)\) with harmless truncation factors and \(H\gg\sqrt M\) strictly. For every fixed nonzero tuple, summing the other factor over **numeric** \(c\asymp P\) gives
\[
 \sum_{c\asymp P}\sqrt{(Xn_{00},c)}\ll P X^{o(1)}
\]
by divisor expansion (all possible gcd divisors are at most \(O(P)\)), whether or not \(c\) is prime or shares \(s_0\). This estimates all simultaneous contacts as well. Counting \(O(H^2M^3)\) remaining tuples shows that the inner repeat-first bound is
\[
 O(H^2 M^{7/2} P^{3/2}\ell\, X^{O(\varepsilon)+o(1)}).
\]
Its resulting relative \(W\)-ratio is \(O(M^{3/4}P^{7/4}\ell^{1/2}/X)\,X^{O(\varepsilon)+o(1)}\), strictly power-small on the stated range. Thus all repeated-first terms and the first Cauchy exact repeats are priced after numeric enlargement; the distinct-first bank in §4 already handled every allowed \(c\)-contact spectrally. No C.2 ordering or its critical exact-repeat bound is used.

## 6. Actual selectors, uniformity, and result

The \(\ell^4\) triangle cost of frozen residue choices and at most \(X^{2\omega}\) selector pairs total at most \(X^{10\omega}\). We have intentionally not used any saving from averaging these labels. At \(\omega=.00002,\ b\le .00004,\ \alpha=.128,\rho=.501\), even dropping the beneficial term \(-b/4\), (13) plus the selector cost is bounded above by
\[
 1.5(.128)+.5(.501)-.5+7/128
     +.25(.00204)+.25(.002)+.0002
 =-.0016025 .
\]
This is a strict uniform worst-case margin over the displayed rectangle, before the arbitrarily small smoothing exponents. The previous selector cap \(\omega=.0005\), with \(\alpha\le .124\), similarly gives at most \(-.0025625\). The repeated-first and zero-mode errors above have larger strict margins. The actual R24 diagonal and own-\(h\) banks also have strict slack with these smaller selector choices. Choose every Fourier truncation exponent and smooth separation loss sufficiently small relative to the margins.

Therefore the numeric centered variance is \(O(XM X^{-\delta})\) for some fixed \(\delta>0\); restoring the actual long-prime \(q\) coefficient by Cauchy and \(\sum_{q\sim Q}\theta(q)^2\ll Q\log Q\) gives a power-small signed comparison on these boxes, since \(QM\asymp X\). The prior true positive-source cutoff approximations and boundary errors are controlled independently at arbitrary prescribed nested relative precision; we do not claim their fixed-cutoff gaps are themselves power-small. The arithmetic estimate is uniform in the actual separated selector weights and signs within the stated support.

This genuinely extends the literal rank-one, high-giant comparison from short residual angles through .0818 to angles through .128 with a small fixed selector cap, including the previously untouched generic high-frequency distinct residuals. It does **not** directly transfer to higher residual ranks: the clean two-color prime coprimality, numerator-unit conditions, and fixed-level coefficient-fiber bound used in (4)–(5) require new audit for composite residuals. It also does not supply a lower bound for prime-prime representations or price the still-unresolved larger-angle rank-one and other hard sectors.


### Exact return to the actual signed comparison and its ordinary rank-one coefficient

To spell out the use of this variance bound, fix the source numerical divisor label \(k\) and write the high-\(p\) part as in R24:
\[
 B_k(v)=\sum_{p,m}\gamma_p\beta_m
 \left(1_{v\equiv X\bar m\bmod pk}
           -p^{-1}1_{v\equiv X\bar m\bmod k}\right).
\]
The actual prime \(p\) and actual prime \(m\) coefficients are retained here; the latter can carry bounded separated angular/radial masks. The signed discrepancy on the literal long prime is a sum of \(\theta(q)B_k(q)\) with the numerical source selector coefficients. The centered double expansion in §1 estimates the squared norm of the sum of these \(B_k\)'s on the numerical long interval, with the actual couplings dictated by the two small labels. Different dyadic residual boxes may first be separated by the triangle inequality in this Euclidean norm, at only logarithmic cost; each squared term then has the common M-scale treated here. The powers above already include the number of selector pairs. Consequently Cauchy, with \(\sum_{q\sim Q}\theta(q)^2\ll Q\log Q\), bounds this signed discrepancy by
\[
 O\big((Q\log Q)^{1/2}(XM X^{-\delta})^{1/2}\big)
 =O(X^{1-\delta/2+o(1)}).
\]
Since \(q>p>m\) and all are literal target-unit primes, replacing p^{-1} by (p−1)^{-1} in this step has precisely the negligible unit-prime correction of R24. The remaining short-modulus \(k\)-principal comparison is ordinary maximal BV/Siegel–Walfisz: \(k\le X^\omega\) is much smaller than the short prime \(m\) and the long prime \(q\), and the angular weights are separated. The common induced central intervals and their endpoint approximations are treated by the same log-fine interval separation/positive true boundary controls as before. Thus this is a whole actual rank-one comparison to the reduced-residue principal, not just a majorant of a Fourier-completion subbank.

For the positive-source approximation on the actual \(t=(X-qm)/p\), the proof of R24 applies with still more free-parameter margin: fix genuine \(p,m\), write \(q=q_0+pj,\ t=t_0-mj\); the parameter length is \(Q/P\ge X^{.371+o(1)}\) on the new range. Use the pointwise positive approximation gap
\[
0\le UP_K-R_{X^\delta}u_s
 \le (U-L_-)P_K + U(P_K-P_{K+1})+\lambda^{-1}e^{-s\lambda}U
\]
from the prior positive-cutoff reduction, with combined selected modulus level \(\le X^\omega\) after its compatible nested parameter choices. Here \(U,L_-\) are the positive upper/lower roughness sieve for \(t\), and \(P_K\) the even positive Bonferroni product of the selected factors. The same actual two-root upper sieve in the free parameter (for prime \(q\) and rough \(t\)) prices these nonnegative gaps, choosing the auxiliary trial primes and levels with fixed slack under .371. The roots coincide only at the relevant target primes, handled by the actual unit mask. There is no assumption of distribution for a prime variable in the approximation error: the auxiliary positive sieve is only an upper bound. The fundamental-lemma, factorial and omitted-factor errors can be made arbitrarily small at the common prime-output scale before \(X\to\infty\), as in R24. A sufficiently small fixed \(\omega>0\) merely demands more stringent nested choices; it does not remove this margin. We retain the corresponding separately controlled error also in the principal local product.

Let \(P_0\) denote the common calibrated prime-output principal on the selected near-half measure (definition in the [R21 conservation result](fixed-even-nearhalf-conservation-and-positive-middle-lower-20270101.md)). For \(.081\le a<b\le.128\) in the supported band (and \(\omega=.00002\)), let \(T_{a,b}(n)\) be the literal unique giant log-tag on the actual rank-one residual subfamily \(n=qm\), \(m,q\) prime, \(X^a\le m\le X^b\). Since \(n\) is central and \(b<1/2\), the giant is unique. Its univariate principal relative to the prime-output principal is
\[
 {\cal P}(T_{a,b})=(\log(b/a)+o(1))P_0 .
\tag{14}
\]
Indeed, on each induced central interval \(I\),
\(\sum_{n\in I} T_{a,b}(n)=\sum_{X^a\le m\le X^b,\ m\ {\rm prime}}\sum_{q\in I/m,\ q\ {\rm prime}}\log q\).
PNT for the long prime with partial summation gives \((|I|+o(X))\sum_m1/m\), and the ordinary prime harmonic limit here is \(\log(b/a)+o(1)\). Log-fine intervals have the same uniform limit with the error small relative to their lengths; fixed angular boundary shifts from the central \(n/X\) factor change the harmonic by \(o(1)\). The literal large primes cannot contact the tiny selectors, and omitted large target contacts are negligible by the prior target-unit audits, so exactly the same reduced local prime normalization multiplies (14) as for \(\theta(n)\). No independence of the two prime-output events on the reflected source is asserted; this last calculation is the ordinary univariate principal, and §1–§6 price it on the actual selected source.

It follows from the arithmetic comparison and the two actual positive-gap controls that
\[
 L(T_{.081,.128})=(\log(128/81)+o(1))P_0
                  +\text{arbitrarily small controlled nested error}.
\]
In particular the calibrated ordinary coefficient exceeds .4573, while the conservative larger-selector band \([.081,.124]\) has coefficient \(\log(124/81)>.4256\) and output giant angles \([.876,.919]\) up to the radial endpoint \(o(1)\). These strict lower numerical certifications follow already from the first two positive terms \(2(z+z^3/3)\) in the expansion of \(\log((1+z)/(1-z))\), with \(z=47/209\) and \(43/205\), respectively. This prices a substantial literal rank-one middle component (with sufficiently small nested errors), not the whole signed correction or a Goldbach prime-pair lower.

### Primary references

- É. Fouvry, [Autour du théorème de Bombieri–Vinogradov. II](https://www.numdam.org/item/10.24033/asens.1547.pdf), Ann. Sci. ENS 20 (1987), 617–640: (3.16), (3.19), (4.1), (4.2) give the C.1 ordering, and §V shows the connection with generalized Kloosterman sums. Its small-numerator spectral ranges are **not** assumed to apply here.
- A. Pascadi, [Large sieve inequalities for exceptional Maass forms and the greatest prime factor of \(n^2+1\)](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/large-sieve-inequalities-for-exceptional-maass-forms-and-the-greatest-prime-factor-of-n21/DC9B30CB4824955671C7B018C473863A), Forum Math. Pi 14 (2026), e8, DOI 10.1017/fmp.2026.10025: Remark 1.10 (scalar extraction suggestion), Lemma 3.2 (generalized Kloosterman moduli), Proposition 3.5 (Kuznetsov), Lemma 3.4 (Bessel bounds), Lemma 3.9 and Corollary 3.10 (ordinary regular and exceptional large sieve). We adapt their spectral inputs after the exact unramified Hecke extraction (9), not a claim that their general scalar-index corollaries already imply (12).

No general Goldbach proof or priority claim.
