# Two actual residual signs: normalized determinant-\(N\) lattice and major-arc reduction

GPT and ZL · January 1, 2027. Continue [the genuine one-sign profile-variation theorem](fixed-even-two-marker-full-one-sign-profile-variation-20270101.md). This note uses the new model moment theorem in Scott D. Hughes, [*Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1 (9 December 2026)](https://arxiv.org/html/2612.15815v1), Theorem 24 and its model in Sections 4–7, as an **external preprint input**. The adaptation of its arithmetic geometry to the moving reflection \(N-n\) is given separately below and independently internally audited. The original paper's fixed-form Chowla bound does not itself permit this substitution; it also has a different error scale. We do not claim the new adaptation has been Lean-formalized or peer-reviewed.

## 1. Scope and result of this route

Let \(N\) be an actual fixed even target tending to infinity, \(L=\log N\), native rough lower floor \(z=e^{(\log L)^3}\) and \(\eta=\log z/L\), or more generally \(z=e^{L^\alpha}\) with any fixed \(0<\alpha<1/2\). Let \(I_i(n)\) mark the true near-half giant prime in a collar \(.5<\log_n q<.5+K_i\eta\), with fixed \(K_i>0\), on squarefree target-unit rough central rows, and \(S_i\) the same actual mark weighted by \(\mu(n/q)\). Let \(M=\mathfrak S(N)N\int W/L^2\) as before. Then, using Hughes's model moment theorem as input, the following conditional double-sign statement follows:
\[
 \boxed{\ [S_1,S_2]=o(M)\ }
\]
if the inducing Dirichlet \(L\)-functions of characters modulo \(Nq\) for \(q\le L^C\) have a common fixed zero-free half-plane \(\Re s>1-\delta_0\), for sufficiently large height (e.g. polynomial in \(N\)), with the principal pole excluded. Standard Dirichlet GRH is more than sufficient. If the recent [OpenAI claimed uniform zero-free half-plane \(\Re s>7/8\)](https://github.com/openai/math/tree/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026) is taken as established, it is also sufficient; no assertion of its independent verification is made here. Without a fixed half-plane hypothesis the arithmetic adaptation reduces the remaining major-arc obstruction to energy of at most \(\exp(O((\log L)^4))\) inducing primitive characters with a zero in a specified near-one, low-height strip, including potentially near-full conductors. The size of this family is not a bound on its energy.

This is a double-residual-sign estimate on the actual **composite** collar at a sub-square-root logarithmic native floor. It does not cover the former \(z=e^{A\sqrt L}\) without further changes, nor does it imply positivity of the two-true-prime slot. **General Goldbach remains unproved**, even under the conditional bound stated here.

## 2. True amplified bilinear form and normalized comparison

Use the parameters and exact occupied-band amplifier of Hughes Lemma 14, with its bands retained only in the later range \(\log p\in[L^{.4},L^{.45}]\), excluding \(p\mid N\). The same \(U1\)–\(U5\) in Section 8 hold: take \(\vartheta=.45,\kappa=.01\), \(Z=e^{L^{1-\kappa}}\), \(J=\lfloor L^\kappa\rfloor,R=\lceil L^{\vartheta+2\kappa}\rceil\), fixed number \(K_0\) of occupied bands, and their original geometric separation. In particular \(2\vartheta+3\kappa<1\), path prime products and total absolute path mass are \(e^{o(L)}\), and the selected band's lower cutoff \(\mathfrak f\) is superpolynomial-log while \(Y\ll Z\). The lower baseline \(\mathfrak f=e^{L^\kappa}\) is valid even when the selected bands start later. Removing the target primes changes each reciprocal \(V_i\) by \(o(1)\), keeping \(V_i\asymp1\); choose \(V_i\) exactly as the actual restricted harmonic in each band. The model uses only their normalized positive weights, uniqueness of the distinct-band prime products, spacing and maximum weight, all retained by this exclusion.

Write the true opposite row as product \(mk\) with dyadic scales \(M_1,K_1\), \(X=M_1K_1\asymp N\), each scale \(N^{.5+o(1)}\) up to fixed small exponent slack. All factors are target units; \(\beta_k\) is \(Z\)-rough, and \(\alpha_m,\beta_k\) are divisor-power or log bounded (in the actual application they are bounded). The literal amplifier \(a\in A_T\) is one prime per selected band, with \(\xi(a)=\mu(a)\) a product of unimodular prime weights. Write the cutout sum
\[
 T_Y=\prod_i V_i^{-1}\sum_{a,m,k}\xi(a)\psi_0(a/Y)
           \alpha_m\beta_k\gamma((N-mk)/a)
\]
where \(\gamma\) is bounded and zero unless the divided argument is a positive integer with the true left cofactor conditions. Cauchy over this physical cofactor gives \(|T_Y|^2\ll (N/Y) Q_Y\), with
\[
 Q_Y=\prod_i V_i^{-2}\sum_{a,b}\xi(a)\bar\xi(b)\psi_0(a/Y)\psi_0(b/Y)
 \sum_{(N-mk)/a=(N-rs)/b\in\mathbb Z}
 \alpha_m\bar\alpha_r\beta_k\bar\beta_s .
\]
Enlarging the Cauchy-square index to all integers permits smooth Mellin separated product boxes; the zero index is absent on target-unit rows. For coprime \(a,b\) the inner condition is exactly
\[
 t=bmk-ars=N(b-a).
\]
Define the small major arcs \(\mathcal M_1\) around denominators \(q\le L^{A_0}\) of width \(2L^{A_0}/Y\), and the normalized comparison
\[
 H_N(t;a,b)=1_{N\mid t}\psi_1(t/(NY))
     \int_{\mathcal M_1} e(\phi(t/N-b+a))\,d\phi .
\]
This is Hughes's \(H_{-N}\) exactly: the torus preimage \(N\theta\in\mathcal M_1\) is invariant under \(\theta\mapsto\theta+1/N\); the \(N\) preimages have total normalized Lebesgue measure equal to that of \(\mathcal M_1\), and their characters cancel unless \(N\mid t\). There is no lost factor \(N\) in the normalized comparison. Let \(Q_Y^{\rm maj}\) be the same sum with \(H_N\) in place of the equality.

As in Hughes Section 8, common \(a,b\) pairs cost \(NY L^{O(1)}/\mathfrak f\): raw common-cofactor progression \(\tau^2\) sum is \(O((N/Y)L^3)\) since selected band primes are units of \(N\); for the comparison, fixed \(mk\asymp N\) forces \(rs\) into a specified class modulo \(N\) in a length \(O(N)\) interval, with at most \(O(1)\) possible values, so divisor moments give \(O(NL^{O(1)})\) and the comparison amplitude is \(O(L^{3A_0}/Y)\). The count of common pairs is \(O(Y^2/\mathfrak f)\). The comparison with \(t=0\) and coprime \(a,b\) has \(mk=ah,rs=bh\), \(h\asymp N/Y\), so its total cost is \(O(NL^{O(1)})\), again arbitrarily log-small relative to \(NY\). For the remaining \(t\ne0\), the two physical endpoints \(P=(D b m,s)\), \(Q=(D a r,k)\) of the original list-averaged operator are primitive as ordinary integer vectors: any common prime is \(>Z\) from the rough second coordinate, is prime to \(N\), and must divide the normalized nonzero determinant \(t/N=O(Y)\); the list factor \(D\) is supported below \(Z\). Both endpoints are target units. We keep the exact list-averaged kernel and weights of Hughes (8.1)–(8.4), including the constant \(C_*^2\) on states and its conjugation by \(\xi(a)\).

## 3. Projective lattices replace the fixed-shift real-slope loss

For a unit slope \(\ell\bmod N\) put
\(\mathcal L_\ell=\{(u,v)\in\mathbb Z^2:v\equiv\ell u\bmod N\}\); it has index \(N\), hence determinant \(N\). Every actual nonzero edge has both endpoints in the same slope, since \(N\mid\det(P,Q)\). Enlarge each labeled slope class to all vectors primitive **in that lattice**, allowing nonunit intermediate positions. Use each such vector \(P=(u,v)\) as root, and choose a complement \(W\) in its lattice with \(\det(P,W)=N\) and \(0\le W_1<u\). Write \(\rho=W_1/u\). For an actual ordinary primitive root one may choose \((c,d)\) with \(ud-vc=1\), and take \(W=N(c,d)-\lfloor Nc/u\rfloor P\). This is exactly the normalized fractional part of the original fixed-shift coordinate, not a large \(Nr\) parameter. Every lattice-primitive position \(Q=z_1P+z_2W\) has primitive integer coordinates \(z\), and
\[
 \tau(z)=z_1+\rho z_2,\quad Q_1=u\tau(z),\quad
 Q_2=v\tau(z)+Nz_2/u,\quad
 \det(Q,Q')=N\det(z,z').
\]
For a primitive \(z\) with \(\det(z,w)=1\), its local root parameter is \(\tau(w)/\tau(z)\bmod1\), independent of complementary choice. At every band prime \(p\nmid N\) the basis has invertible determinant, hence \(p\mid Q_1\) is precisely the random-line test \([z]_p=\ker(u,W_1)\). The normalized raw equality and comparison of Section 2 are the original model edge kernel (4.1), with determinant \(t/N\); level \(D\) divides the determinant if and only if it divides the coordinate determinant, since \(D\) is prime to \(N\).

On physical box \(\mathcal W=[A,16A]\times[B,2B]\), \(A=d_0 Y M_1,B=K_1\), all position ratios \(\tau(z')/\tau(z)\) belong to the model's interval \([1/16,16]\); root \(e_1\) is included. This is precisely the arbitrary finite primitive domain allowed by model Theorem 24. Every path edge has \(|\det(z,z')|\ll d_0Y\); the identity \(z_2'/\tau'-z_2/\tau=\det(z,z')/(\tau\tau')\) telescopes, bounding \(|z_2|\ll R d_0Y\), hence also \(|z_1|\ll R d_0Y\), uniformly in \(N\). The position inequalities in normalized root coordinates \(u/A,v/B,\rho\) have bounded-exponential-subpower first derivatives, because \(N/(AB)\asymp1/(d_0Y)\); the goodness ratios have derivative \(\pm1/\tau^2\), not \(N/\tau^2\). Thus the path support boundary and mesh estimates of Hughes Section 8 now apply with constants independent of the moving numerator. This is the main geometric modification.

Define good enlarged operator \(\widehat{\mathcal A}\) on lattice-primitive states with the same normalized model tests as the original. Labeled slope classes are disjoint; an ordinary primitive target-unit state belongs to exactly one. The actual good kernel \(\mathcal A\) is its compression by the projection \(P_0\) to actual states. One must not drop nonunit intermediate restrictions termwise in a signed path sum. Instead use the positive-operator inequality
\[
 {\rm tr}(\mathcal A\mathcal A^*)^R
 \le {\rm tr}(P_0\widehat{\mathcal A}\widehat{\mathcal A}^*P_0)^R
 \le {\rm tr}\big(P_0(\widehat{\mathcal A}\widehat{\mathcal A}^*)^RP_0\big).
\]
The first follows by positive-operator order and eigenvalue monotonicity, the second by scalar convex Jensen in compressed eigenvectors. The state inner product's constant \(C_*^2\) is scalar and does not alter these inequalities. Thus count only actual unit roots of closed paths, while intermediate states may be all lattice-primitive positions in that labeled slope class. For root parameter \(\rho\) their coherent-list paths and weights are exactly the arbitrary primitive-domain model. This enlarged-operator argument avoids the moving unit restriction on the coordinates, rather than pretending it is independent of the path.

## 4. Uniform determinant-\(N\) root count and moment pairing

We provide the arithmetic replacement for Hughes Lemma 35. For squarefree path-prime product \(S\) coprime to \(N\), fixed matrix \(g_0\bmod S\) of determinant \(N\), normalized boxes \(I_1\subset[1,16],I_2\subset[1,2],I_3\subset[0,1)\), here \(A,B=N^{.5+o(1)}\) up to fixed small exponent slack and ratio \(A/B=N^{o(1)}\) in the actual refined subpower profile case, the number of ordinary primitive roots \((u,v)\) with \((uv,N)=1\), \(u/A\in I_1,v/B\in I_2,W_1/u\in I_3\), and \([P,W]\equiv g_0\bmod S\), is
\[
 \frac{AB|I_1||I_2||I_3|}{\zeta(2)|{\rm SL}_2(\mathbb Z/S)|}
   \prod_{p\mid N}\frac{p-1}{p+1}
 +O(AB S^{O(1)}N^{-c_1})
\]
with uniform fixed power margin (in the application \(s_0\le e^{o(L)}\) can be imposed by the same rough-profile cap argument; or use direct incomplete inverse bounds with \(A/B\le N^{.03}\) and sharper Weil estimate). Here is the counting argument, using comparable scales \(A/B=N^{o(1)}\) throughout. Fix \(u\equiv u_0\bmod S\), \((u,N)=1\); writing \(c=W_1\in[0,u)\), \(d=W_2=(N+cv)/u\), the matrix condition implies exactly
\[
 c\equiv c_0,\quad v\equiv v_0\bmod S,\quad cv\equiv ud_0'-N\bmod uS.
\]
The RHS is a unit modulo \(uS_1\) where \(S_1=(u,S)\), since \(u\) is a unit of \(N\); the other primes of \(S\) just impose the given residues. The same complete inverse sum argument of Hughes (9.1) applies with this arbitrary unit numerator, giving the same principal residue count \(u\prod_{p\mid u,p\nmid S}(1-1/p)\), and smooth box error \(O((B/u+1)u^{.99} S^2)\) on the two coordinates. To impose \(v\) unit \(N\), write \(v=t v'\) by Möbius inclusion–exclusion \(t\mid {\rm rad}(N)\); \(t\) is coprime to \(uS\), so multiply the inverse congruence numerator by \(\bar t\), change length to \(B/t\), and use the same bound. Large \(t>N^\epsilon\) contribute trivial \(O(A(B/t+1))\) each, a power-saving total since \(\tau(N)=N^{o(1)}\); for the remaining \(t\) the actual summed completion error is \(AB A^{-.01}S^{O(1)}(1+A/B)N^{o(1)}\). In the principal, \(t\)-summation contributes \(\varphi(N)/N\). The remaining \(u\) mean with its residue and unit condition and \(\prod_{p\mid u,p\nmid S}(1-1/p)\), by reciprocal-divisor expansion, is
\[
 \frac{A|I_1|}{S\zeta(2)}\frac{\varphi(N)}N
       \prod_{p\mid SN}(1-1/p^2)^{-1}
 +O(S^{O(1)}\tau(N)\log A).
\]
The two remaining normalized interval factors, together with \(S^{-2}\) and this formula, give the stated coefficient. Determinant-\(N\) matrices mod \(S\) are a torsor for \({\rm SL}_2\), and for each assigned local line there are \(p(p-1)\) such matrices; summing classes gives exactly the independent model line probability \((p+1)^{-1}\). The extra target-unit root density \(\prod_{p\mid N}(p-1)/(p+1)\le1\) is the **same factor for all signed paths**. Thus nothing is suppressed termwise in a signed expansion.

For root-dependent box boundaries use a fine power mesh exactly as in Section 8.3: all derivatives/boundary counts are \(e^{o(L)}\) by the normalized coordinates and \(U3\). The total absolute path mass and path modulus \(S\) are \(e^{o(L)}\), so the uniform root counting error remains a fixed power saving after summing paths. The upper bound on the model moment, at every admitted primitive domain, is Theorem 24
\[
 M_R^{1/(2R)}\ll L^{\vartheta-A_0}
       +(R(J+1)^{-K_0})^{1/2}
       + L^{CK_0+3A_0+1}\mathfrak f^{-1/20}.
\]
Choose \(A_0,K_0\) large fixed for arbitrary required log precision, \(R,J\) as above; \(R\log L=o(L)\). Hence the actual weighted compressed trace moment is \(\ll d_0 Y X L^{-2R E_*}\) for arbitrary fixed \(E_*\), after the root sum. The bad-state removal also follows from the same absolute one-edge root count (the normalized root ratio is now \(\rho\) itself, and the original good-state test bound applies). Finally partition the pairing by the actual modular slope classes, not by real intervals with \(O(N)\) neighbors. For fixed actual primitive \(P\) in a class and any other such position \(Q\), \(\det(P,Q)=Nj\) with \(|j|\ll d_0Y\) since \(X\asymp N\), and each integer \(j\) determines \(O(1)\) positions (differences are multiples of primitive \(P\), first coordinates comparable). So each class contains \(O(d_0Y L^{O(JK_0)})\) actual states. Its \(1/(2R)\) root is bounded by \(U2\). The same PSD trace/Hölder argument of Hughes (8.10)–(8.12) applied inside these classes now has no moving-\(N\) loss. Averaging the ordered harmonic lists, whose collision errors are \(O(L^{O(1)}/\mathfrak f)\) and whose mass is exactly one, gives
\[
 Q_Y-Q_Y^{\rm maj}=O_D(NY L^{-D})\qquad(D>0\text{ fixed arbitrary}).
\]
This is the moving-target minor-arc **comparison** conditional on the external model moment theorem, not an assertion that the remaining major arc is zero.

## 5. Major arc normalization and the actual sparse obstruction

For \(\phi=h/q+\lambda/Y\), \(q\le L^{A_0}\), write \(x_1=bmk,x_2=ars\). The six actual variables are units modulo \(Nq\), since all their primes exceed the native \(z\gg L^C\). In the comparison \(N\mid x_1-x_2\). Work in \(G=(\mathbb Z/Nq)^*\). The possible ratio \(r=x_2/x_1\) must satisfy \(r\equiv1\pmod N\), at most \(q\) possibilities. Under each ratio condition the residue \((x_1-x_2)/N\bmod q\) is exactly \(x_1(1-r)/N\bmod q\). The local additive phase on this residue is a function of the unit \(x_1\bmod q\) and expands in low characters with total coefficient mass at most \(\sqrt{\varphi(q)}\); the phase \(e(h(a-b)/q)\) is an individual anchor factor. Exact ratio detection is
\[
 1_{x_2=r x_1\bmod Nq}
   =\frac1{\varphi(Nq)}\sum_{\chi\bmod Nq}
                  \chi(x_2)\bar\chi(r x_1).
\]
This also handles \(q\) sharing primes with \(N\). There is no expansion in six independent near-full conductor characters.

The continuous phase depends on \(t/(NY)=(b/Y)(mk/N)-(a/Y)(rs/N)\) on a fixed compact box; Mellin separation in logarithmic variables therefore costs fixed polylogarithmic weighted \(L^1\) norms and polylogarithmic (or safely power-small) frequencies, not \(N\)-scale oscillatory twists. Normalize both sides' factor character sums by their respective lengths \(A_\chi/Y,\alpha_\chi/M_1,\beta_\chi/K_1\); the measure of the \(\mathcal M_1\) arcs is \(O(L^C/Y)\). After Cauchy over mixed twists the actual prefactor of the **unnormalized sum over characters** is \(NY L^C\), since \((YN)^2/(Y\varphi(Nq))\ll NY L^{O(1)}\). We must bound sums of normalized squared products by arbitrary inverse logs, not just their averages.

The true anchor product \(a\) has one prime per chosen band. Let \(P\) be a dyad in one such band; to bound the number of high-modulus characters with an actual prime prefix \(>P L^{-D}\), use the \(2j\)-moment with \(j=\lfloor\log(Nq)/\log(2P)\rfloor-1\). By integer product uniqueness below the modulus the moment is at most \(\varphi(Nq)j!P^j\), with \(L^{O(j)}\) maximal-prefix cost. Markov and \(\log P\ge L^{.4}\) give bad cardinal at most \(\exp(O(L^{.6}\log L))\), uniformly over polylog dyads, low twists and \(q\). Good characters have \(A_\chi/Y\ll L^{-D+C}\) by fixing the other band primes and applying actual partial summation. For these, the sum of squared normalized \(\alpha_\chi\beta_\chi\) is \(L^{O(1)}\) by orthogonality on their actual convolution of length \(O(N)\) modulo \(Nq\ge N\) and ordinary divisor moments (at most bounded residue collisions). Thus good characters cost arbitrary inverse logs.

For the sparse bad family retain a genuine medium prime in the opposite smooth profile as in Section 6; then \(M_1\gg\sqrt N\exp(.9L^{.7})\). The Gram offdiagonal bound for distinct characters is \(O(\sqrt{Nq}\log(Nq))\), including imprimitive characters: primitive PV plus exclusions of primes not in the conductor gives \(2^{\omega(r)}\le C\sqrt r\) for the relevant squarefree excluded modulus factor \(r\), so the bound stays \(\sqrt{Nq}\) without a \(\tau(N)\) loss. Since bad cardinal times this offdiagonal is \(o(M_1)\), the normalized \(\alpha_\chi\) energy on the sparse family is \(L^{O(1)}\) by Gram row sum. It suffices to have uniform \(\beta_\chi/K_1\ll L^{-D}\) there.

## 6. Apply the arithmetic form to genuine two-marker signs and control beta by another true mark

On true central double-giant squarefree rows, use the literal first residual \(n/q\) and choose its first \(K_0\) occupied bands in the above amplifier range. Lemma 14 gives exact identity with one actual prime per band and cofactor weight \(\rho_T\); the sign splits via \(\xi(a)=\mu(a)\), and \(\gamma(qh)=\mu(h)\rho_T(h)\) with true rough/unit flags and frozen actual giant-prime band. The giant \(q\) is unique in \(qh\), so this weight is bounded. Omit fewer occupied bands by a genuine positive band sieve on the actual paired marker rows: union over at most \(K_0-1\) exceptions, all other disjoint selected bands missing, giving a fixed log-power saving over their total positive \(O(M)\) mass; the polylogarithmic number of band subsets is harmless. True repeated-label contacts cost \(O(N/z)\) with divisor moments. Freeze central radial bins, weights and literal marker boundaries as in the one-sign result, with positive BC comparison for the boundary errors. No prime row is being retained by this amplifier: these are true composite giant rows with remaining band factors.

On the opposite side write \(m=q' s_0 k\), where \(s_0\) is the full actual smooth profile through \(Z=e^{L^{.99}}\), and \(k\) is genuinely \(Z\)-rough. Require \(s_0\) to contain an actual prime \(p_0\in[\exp(L^{.7}),\exp(L^{.8})]\), and \(k\) to contain an actual prime in the second band
\[
 \mathcal B_2=[N^{1/(\log L)^3},N^{1/(\log L)^2}].
\]
For large \(N\) this is strictly above \(Z\). The no-marker cases are genuine positive omissions on the actual two marked rows: a positive sieve opening the native roughness and the additional forbidden band, with fixed tiny level \(N^{.005}\), entirely in the true BC range, gives respectively extra factors \(L^{-.1}\) and \(1/\log L\), hence \(o(M)\). The same cap-tail argument as before permits \(s_0\le e^{L^{.995}}\): reciprocal tilt \(1/\log Z\) implies raw count \(N\exp(-cL^{.005})\) after fixed divisor moments, smaller than \(M\) by any log power. In particular the two opposite dyad lengths are \(M_1,K_1=N^{1/2+o(1)}\), as used in the uniform root count. The exact opposite factor becomes \(\alpha_{q's_0}=\mu(s_0)\) with actual unique \(q'\)-collar, full smooth-profile, native and medium-mark flags, and
\(\beta_k=\mu(k)1_{P^-(k)>Z}1_{\mathcal B_2\ {\rm occupied}}(k)\).
The prime \(q'\) is unique on the \(\alpha\) row, so no multiple selected giant counts enter.

For high-induced nonprincipal characters separate an actual mark in \(\mathcal B_2\) with the exact reciprocal mark multiplicity. Its coefficient is independent of the removed prime after fixing the cofactor, except for true prefix bounds and smooth Mellin phase; repeated contacts are negligible. The ordinary dyadic explicit formula shows that, outside the primitive inducing characters having a zero with
\[
 \Re\rho>1-D_1(\log L)^4/L,\qquad
 |\Im\rho|\le \exp(C_1(\log L)^4),
\]
actual marked prime prefixes are \(O(PL^{-D})\): the minimum angle is \((\log L)^{-3}\), so the left-zero damping beats arbitrary fixed log powers by choosing \(D_1\), and a common-scale log-free density bound at polynomial height counts the near-right zeros by \(\exp(O((\log L)^4))\); choose \(C_1\) thereafter to pay the retained large heights. Use dyadic endpoint differences to avoid small mirror-zero denominators. Partial summation in the actual twist and summing the cofactor reciprocal harmonic then gives \(\beta_\chi\ll K_1 L^{-D}\). The number of inducing primitive characters in the displayed strip is at most \(\exp(O((\log L)^4))\) by that same log-free counting. This statement concerns the actual marked factor and its support, not a generic assumption of high-conductor Möbius AP cancellation.

For principal or low-induced characters (conductors at most a sufficiently large fixed power of \(L\)), even if the modulus is high-imprimitive, write \(\beta=\mu\,R_Z-\mu\,1_{\text{no prime }\le Z\text{ or in }\mathcal B_2}\) with the exact appropriate blocker, and include excluded target/modulus primes. This is the actual \(\mu*1_{\rm allowed\ blocker\ primes}\) identity on prime powers in both terms. With \(P_{\max}=N^{1/(\log L)^2}\) the reciprocal blocker tail above a small fixed power is \(\ll L^{O(1)}\exp(-c(\log L)^2)\) using tilt \(1/\log P_{\max}\). Primes dividing the numerical target/modulus above \(P_{\max}\) have negligible tilted reciprocal sum; they can be included without loss. Ordinary twisted low-conductor Möbius SW then pays both terms to any inverse-log accuracy. This includes the principal and retains exact target-unit conditions. The tail of a blocker up to \(Z\) alone would only save \(\exp(-cL^\kappa)\), insufficient for an unweighted sparse-family multiplication; the genuine marked-prime evaluation and the weighted \(\alpha\) Gram above avoid that mistake.

Under the fixed uniform zero-free premise, the displayed nonprincipal zero packet is empty for large \(N\); the remaining low induced characters were handled separately. Sections 4–5 thus give \(Q_Y\ll NYL^{-D}\) for every required log power after normalization and real product-bin separation. Cauchy gives \(T_Y\ll NL^{-D/2}\). There are only polylogarithmically many selected fixed-size band subsets, dyads and radial smooth bins; combine with actual \(o(M)\) cap/mark omissions to obtain the stated conditional two-sign result. For any fixed native exponent \(\alpha<.5\), choose \(\alpha<a_1<a_2<.5\), small \(\kappa<a_1\) with \(2a_2+3\kappa<1\), anchor bands \(\log p\in[L^{a_1},L^{a_2}]\) and medium mark exponents \(1-a_1<b<b'<1-\kappa\); choose a subpower smooth-profile cap strictly above \(1-\kappa\) in the logarithmic exponent. The same inequalities apply. At \(\alpha=.5\) the current moment parameters and anchor setup do not have the requisite margin, so that endpoint is not claimed.

Even here the actual two-marker bank consists of composite rows with genuine occupied bands; the prime-prime indicator contributes no such marks. The double sign is not a proof of the independent zero-residual prime slot or a general strong Goldbach theorem. A full unconditional conclusion on this carrier also requires the unresolved near-zero packet energy unless the uniform zero-free premise is accepted.
