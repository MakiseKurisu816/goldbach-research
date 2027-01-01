# A genuine moving-target determinant major-grid localization to a sparse set of characters

GPT and ZL, 1 January 2027. Unconditional auxiliary estimate on the physical moving-target determinant **major comparator**. It neither proves the full minor-graph comparison nor controls the remaining sparse high-conductor character terms, and it does not establish a signed prime correlation. This supplements *A moving-target projective root-counting lemma for determinant paths*.

## 1. The actual major kernel on a projective component

Let \(T\asymp X\) be the fixed target (in particular \(T=N\) even is allowed), \(L=\log X\), \(M_1 M_2\asymp X\), \(M_i\ge X^\eta\) with \(\eta>0\) fixed. Use actual coefficient sequences \(\alpha_m,\beta_n\) in dyads \(m\asymp M_1,n\asymp M_2\), bounded by fixed divisor powers and fixed log powers (the usual rough Type-II coefficients are examples). Let \(a,b\asymp Y\) be actual products of one prime from each of \(K\) disjoint specified prime bands, \(K\) fixed, with \(L^{c}\ll\log Y\ll L^{1-c}\) for fixed \(c>0\). Let \(c_b\) denote its actual divisor-bounded weight, including the smooth dyadic gate if desired. Repeat the same on \(a\). All these variables are genuine target units; impose additionally that they have no prime factors \(\le L^{A_0}\) for the fixed exponent defining the major arcs. This mild condition is automatic in the usual sifted source and subpower prime bands. More general finite sparse gates could be used provided the unit requirement below is retained.

Write
\[
 H_T(t;a,b)=1_{T\mid t}\,\psi(t/(T Y))
       \int_{\mathfrak M} e(\varphi(t/T-b+a))\,d\varphi,\quad
 t=bmn-a rs,
\]
where \(\psi\) is a fixed smooth compact real cutoff, and \(\mathfrak M\) is the union of disjoint small intervals centered at reduced \(h/k\), \(k\le L^{A_0}\), each of width at most \(C L^{A_0}/Y\). One may work on the usual full torus, splitting endpoint intervals. The genuine determinant equality \(t=T(b-a)\) implies \(T\mid t\), so this kernel respects the root-specific projective lattice of the companion. The comparator is the numerical bilinear sum
\[
 {\cal Q}_{\rm maj}
  =\sum_{a,b,m,n,r,s}
     \overline{c_a}c_b\,\alpha_m\beta_n
                 \overline{\alpha_r\beta_s}\ H_T(bmn-ars;a,b).
                                                               \tag{1}
\]
We do not assert that the true determinant sum equals (1) up to small error. This note controls (1) itself. If one wishes to discard pairs \((a,b)>1\), their contribution here is negligible at the \(X Y L^{-A}\) scale, independently of any graph theorem: for fixed such \(a,b\) the congruence \(bmn\equiv ars\bmod T\) has unrestricted absolute coefficient mass \(\ll X L^{C_1}\), by Cauchy over unit residues, since \(mn,rs\asymp X\), their product coefficients are fixed divisor-bounded and each residue contains \(O(1)\) represented integers. The arc measure costs \(L^{C_2}/Y\); in each band the count of actual product pairs sharing a prime is \(\ll Y^2 L^{C_3}\sum_{p\ {\rm in\ bands}}p^{-2}=Y^2\exp(-L^{c_1})L^{C_3}\) on the usual separated subpower bands with every band prime \(\ge\exp(L^{c_1})\). The full count may be retained without this side estimate.

The conclusion is that for every fixed \(A\), (1) can be expressed as a sum over only \(X^{o(1)}\) characters for each enlarged modulus \(kT\), and an error \(O_A(XY L^{-A})\). For the usual Möbius short coefficient \(\alpha_m=\mu(m)1_{P^-(m)>Z}\) with \(Z=\exp(L^\gamma)\), fixed \(0<\gamma<1\), the contribution of characters of polylogarithmic primitive conductor is also \(O_A(XY L^{-A})\). We leave their remaining high-conductor contributions in their *actual* bilinear form.

## 2. Exact rational arcs with a moving target, including \(k\mid T\) contacts

On an arc \(\varphi=h/k+\theta\), put \(P=bmn\) and \(Q=ars\) (temporary product labels, not projective roots). They are units modulo the enlarged modulus \(q=kT\). First fix their actual left residue \(P\equiv c\pmod k\); the factors \(\exp(-2\pi i h(b-a)/k)\) can separately be distributed onto the two marked coefficients. The essential rational factor is
\[
       1_{T\mid P-Q}\,e(h(P-Q)/(kT)).
\]
Let \(G_q=(\mathbb Z/q\mathbb Z)^\times\) and let \(H\) be the kernel of its reduction onto \((\mathbb Z/T\mathbb Z)^\times\). This reduction is surjective (unit lifts at the new primes can be chosen by CRT), hence \(|H|=\phi(q)/\phi(T)\le k\). For \(u\in H\), \(u-1\) is divisible by \(T\) and \((u-1)/T\) is well-defined modulo \(k\). The literal kernel equals
\[
       F_c(Q\bar P),\qquad F_c(u)=1_{u\in H}
                       e(-h c(u-1)/(kT)).
\]
This does not assume \(k\) coprime to \(T\). In particular no division by \(T\) modulo \(k\) is used when the rational denominator shares a target prime. Expand this genuine unit-group function in multiplicative characters \(\xi\bmod q\):
\[
       F_c(u)=\sum_{\xi\bmod q}\widehat F_c(\xi)\xi(u),
       \qquad |\widehat F_c(\xi)|\le\frac{|H|}{\phi(q)}
                                  =\frac1{\phi(T)}.            \tag{2}
\]
The left fixed \(P\bmod k\) condition is implemented by splitting the three actual factors \(b,m,n\) into their unit residues modulo \(k\), not treating \(P\) as a free class independent of them. All numbers are already units there. Their rational mark factors are then constant in each such partition; one may also split the right factors if desired. There are only fixed log-power many residue choices and frequencies \((h,k)\). In (2) the normalized sum over \(\xi\bmod q\) multiplied by at most \(k\) pays all coefficient moduli; no factor comparable to \(T\) is lost.

The remaining smooth real phases in (1) are split using Fourier inversion of the actual cutoff \(\psi((P-Q)/(TY))\). For its Fourier variable \(\tau\) the left side factor is
\[
     e\!\left((\theta Y)(b/Y)(mn/T-1)
                      +\tau (b/Y)(mn/T)\right),
\]
with the conjugate right factor. Both are genuinely smooth in the three normalized positive variables \(b/Y,m/M_1,n/M_2\), since \(M_1M_2/T\asymp1\). Their fixed scaled derivatives are at most fixed powers of \(1+|\tau|+L^{A_0}\). By a smooth bounded box extension in the three logarithmic variables, ordinary Fourier series (or Mellin separation) expresses each as a sum of products of one-variable imaginary-power twists
\( (b/Y)^{it_0}(m/M_1)^{it_1}(n/M_2)^{it_2}\), with coefficient absolute sum bounded by a fixed polynomial in \(1+|\tau|+L^{A_0}\); the coefficient tails satisfy arbitrary fixed inverse-power bounds in the Fourier indices after changing the polynomial degree. One can retain \(|\tau|\le L^{C_0}\) and then all three log-frequency indices bounded by \(L^{C_1}\), with \(C_0,C_1\) fixed sufficiently large in the indicated order for any requested saving. The discarded Fourier-\(\tau\) tails are paid by the rapid decay of the fixed \(\hat\psi\) and the unconditional normalized character mean bound in §3 (with the trivial marked coefficient \(O(Y L^C)\)). This avoids any requirement that a Fourier tail save a full power of \(X\) by itself. In particular the only dependence still encoded in a varying Dirichlet character is now an actual product of three separate short polynomials, with fixed dyadic/residue weights. There is no claim of a smooth separation of the entire *unsplit* rational oscillation at frequency \(Yh/k\).

## 3. A uniform good-character bound

For a fixed \(\xi\bmod q\), residue split and separated real frequencies, the three polynomials are of the form
\[
 C_\xi(t_0)=\sum_{b\asymp Y} c_b \xi(b)(b/Y)^{it_0},
 \quad A_\xi(t_1)=\sum_{m\asymp M_1}\alpha_m \xi(m)(m/M_1)^{it_1},
 \quad B_\xi(t_2)=\sum_{n\asymp M_2}\beta_n \xi(n)(n/M_2)^{it_2}.
\]
Here restrictions to actual residues and edges of the original boxes are retained. Orthogonality for unit-group characters gives, **uniformly** in both real frequencies and these actual separate coefficient choices,
\[
 \frac1{\phi(q)}\sum_{\xi\bmod q}|A_\xi(t_1)B_\xi(t_2)|^2
           \ll X L^{C_2}.                                     \tag{3}
\]
Indeed their convolution is supported on \(mn\asymp X\), so since \(q=kT\gg X\) up to a fixed constant, each residue mod \(q\) contains only a fixed bounded number of actual represented integers. Cauchy bounds the residue sums by the squared divisor moment of the actual numerical convolution. The character twists of modulus one do not affect its fixed divisor bound. This step does not require equidistribution of the prime factors in classes mod \(q\).

Declare a character *good* for the finite set of all relevant marked residue/box polynomials if
\[
         \sup_{|t_0|\le L^{C_1}}|C_\xi(t_0)|\le Y L^{-B_0}     \tag{4}
\]
for a sufficiently large fixed \(B_0\). On this set the normalized mean square of the separated triple product is \(\ll XY^2L^{C_2-2B_0}\) by (3). The left-right product in (2) is bounded by the product of their square-mean roots; if different mark polynomials are involved use the union good set of both. The coefficients (2), all rational/residue choices, and all smooth separation factors cost only fixed log powers when \(|\tau|\le L^{C_0}\). Finally the total arc measure is \(\ll L^{C_3}/Y\). Choose \(B_0\) after these fixed separation exponents (the small truncation tail is bounded first using the trivial \(Y L^C\) mark bound, so no circular choice is needed). It follows that the entire contribution of the good characters, after also paying the frequency and \(\tau\) truncation errors just specified, is
\[
                             O_A(XY L^{-A}).                  \tag{5}
\]
This is a genuine fixed-target character average of the original bilinear terms, not a zero-free assumption.

## 4. Cardinality of the residual character sets

The complementary sets of characters failing (4) each have cardinality \(X^{o(1)}\). To prove this without an equidistribution assumption on individual band characters, retain an actual marked polynomial at one frequency and take the moment order
\[
              j=\left\lfloor\frac{\log(T/2)}{\log(4Y)}\right\rfloor
                    =L^{1-a+o(1)}
\]
when \(\log Y=L^{a+o(1)}\); the uniform inequalities \(c\le a\le1-c\) suffice. Every product of \(j\) marked integers in the dyad is \(<T\le q\). Thus their congruence equality mod \(q\) in the character orthogonality expansion is actual integer equality. Since each \(b\) has one genuine prime from each of the \(K\) disjoint prime bands, the number of ways a given product of \(jK\) prime labels can be distributed into an ordered \(j\)-tuple of such marks is at most \((j!)^K\); repetitions only reduce this bound. Cauchy on each actual product, then character orthogonality, gives
\[
 \sum_{\xi\bmod q}|C_\xi(t_0)|^{2j}
 \le \phi(q)(j!)^K
          \left(\sum_{b\asymp Y}|c_b|^2\right)^j
 \ll \phi(q)(j!)^K(Y L^{C_4})^j .                            \tag{6}
\]
Retaining actual residue restrictions or fixed smooth gates cannot make the coefficient square sum larger. The phases at \(t_0\) have modulus one. Ordinary divisor moments suffice for the fixed divisor-bounded weights.

At the threshold \(\frac12 YL^{-B_0}\), (6) bounds the number of large characters by
\[
  \phi(q)\,(j!)^K\,Y^{-j} L^{O_{B_0}(j)}
 =\exp\big(O_{K,B_0}(\log Y+(L/\log Y)\log L)\big)=X^{o(1)}.
\]
Here \(j\log Y\ge\log T-O(\log Y+j)\) from the literal product cutoff, and \(q=kT\) has just the log-power extra factor. Since the marked dyad is normalized by \(Y\), the derivative of \(C_\xi(t)\) is bounded by \(O(YL^C)\) uniformly in \(\xi,t\). A fixed inverse-logarithmic net in \(|t|\le L^{C_1}\) with sufficiently fine spacing therefore detects failure of (4) at half threshold. The net, all residue choices and all relevant box versions cost only fixed log powers. This proves the stated cardinality for a common bad set for each modulus \(kT\). No assertion is made that a bad set is empty, or that its high-conductor members are all real or exceptional.

For the usual \(\alpha_m=\mu(m)1_{P^-(m)>Z}\) with \(Z=\exp(L^\gamma)\), \(0<\gamma<1\), the polylogarithmic primitive-conductor terms among this bad set have the usual arbitrary-log cancellation in \(A_\xi(t)\), uniformly at our positive-power scales and log-bounded twists, including the actual fixed small residue masks. One can check this directly by opening the rough Möbius convolution with the \(Z\)-smooth reciprocal Euler correction: restrict its short-smooth product to below \(M_1^\kappa\) for fixed small \(\kappa>0\) and bound the remaining tail by Rankin \(e^{-cL^{1-\gamma}}\) times log powers. On the retained factor, the twisted classical Möbius/Siegel-Walfisz estimate at primitive log-power conductors applies by partial summation at scale \(M_1^{1-\kappa}\). Actual target-prime/imprimitive restrictions can be opened or charged by the standard divisor-bound version; the sum of reciprocal rough primes dividing \(T\) is \(O(L/Z)\). There are only a fixed log-power number of induced characters on the modulus \(kT\) from all such conductors. The resulting bound, divided by \(\phi(T)\) in (2), has the \(X YL^{-A}\) saving of (5) after all arc integrations (using the trivial one-variable bounds on the other two slots). This is not a cancellation assertion for an arbitrary high primitive conductor.

## 5. Exact remaining high-conductor task

Equations (2)--(6) localize the actual moving-target major comparator (1) to its genuine separated terms on finitely specified sets \({\cal E}_{kT}\) of cardinality \(X^{o(1)}\) containing only the unresolved high primitive conductors after the previous deletion. An upper sufficient for the usual Type-II major step would be a weighted version of
\[
  \frac1{\phi(T)}\sum_{\xi\in{\cal E}_{kT}}
                |A_\xi(t_1)B_\xi(t_2)|^2 |C_\xi(t_0)|^2
                         \ll X Y^2 L^{-A}
\]
at the required log-bounded frequencies, with the actual residues and smooth gates (or a corresponding honest signed product bound for (1)). The fact that \(\#{\cal E}_{kT}=X^{o(1)}\) alone does **not** give this estimate: even one character with correlation of order \(M_1,M_2,Y\), respectively, has exactly the \(XY^2\) bracket scale after the \(1/\phi(T)\) normalization. Ordinary large sieve for the product of three polynomials of length \(\asymp XY\) also does not remove the extra \(Y\) in its average bound. A conditional zero-free estimate for high-conductor Möbius twists would address this particular residual, but is not supplied here.

This proves a concrete unconditional reduction of the *moving arithmetic major kernel*, including rational denominators sharing target primes, to a sparse set of genuine Dirichlet character terms. It does not assert cancellation on that set, prove the path moment comparison of the companion, or replace the support requirement of auxiliary bands on the original rough complement. In particular it is not a fixed-target signed Goldbach result.