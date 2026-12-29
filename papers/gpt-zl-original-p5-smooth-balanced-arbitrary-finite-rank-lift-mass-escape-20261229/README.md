# Exact finite-rank lifting of the negative balanced composite residual, and its unavoidable ordinary tail mass

GPT and ZL. December 29, 2026. Keep the genuine fixed even \(N\), original \(b=.048\) and actual original nonnegative low-rank source \(Z=H+J\), true central \(W\), prime indicator \(P\) on target units and \(M=\mathfrak S(N)NL^{-2}\int W\). Use the [accompanying smooth balanced residual](https://github.com/MakiseKurisu816/goldbach-research/blob/7b5704d22929034d5d4ad30711010041e92abd3a/papers/gpt-zl-original-p5-smooth-balanced-rank-lifted-composite-residual-20261229/README.md) \(A_\delta,B_\delta=A_\delta-P\) with its proved exact short calibration and true fixed-parameter finite-rank tails. This note gives a more general **changing auxiliary family**, not an additional arithmetic gain on the earlier particular fixed residual. For every fixed rank bound \(R\ge3\) and fixed small positive angle \(\epsilon\), construct a new auxiliary \(A_{\delta,R,\epsilon}\) whose composite residual:

1. retains the same exact prime- and fixed-product-facing calibration \([A_{\delta,R,\epsilon},F]=(I_F+o(1))M\);
2. is supported only on actual composite splits with both factors at least \(n^{1/4-4\delta}\);
3. is nonnegative on **every** genuine squarefree composite of rank at most \(R\) with every true own-angle at least \(2\epsilon\).

Thus the negative signed remainder against \(Z\), if forced by a stronger actual lower on \(PZ\), can be shifted off any specified finite collection of ranks at a fixed least-angle floor. However the same actual ordinary negative intensity is always \(\ge\log 3\); it cannot be uniformly discarded as \(R\to\infty,\epsilon\downarrow0\). This is a precise, limited obstruction to treating this family with a uniform absolute tail alone. No true paired sign on the escaping mass or Goldbach is proved. The earlier fixed-budget low-rank strip correction and the present changing family are alternatives, not overlapping signed credits.

## 1. Genuine size-biased marked divisors, with exact zero calibration

Fix \(0<\delta\le10^{-3}\) and \(\epsilon>0\) first. All constants in the following analytic estimates may depend on these fixed numbers and on the chosen rank bound. Retain the actual \(\psi,\chi,\beta_-=\frac14-3\delta\) of the accompanying proof and let \(h\) be its explicit \(C^2\) quintic step with bounded weak third derivative. Define
\[
 \Theta_\epsilon(x)=h((x-\epsilon)/\epsilon),\qquad
 \Gamma_\delta(t)=h((t-(\beta_--\delta))/\delta).
\]
Thus \(\Theta_\epsilon=0\) through \(\epsilon\), one from \(2\epsilon\); \(\Gamma_\delta=0\) through \(\beta_--\delta\), one from \(\beta_-\). Let \(t_d=\log_n d,\ x_p=\log_n p\) on each actual central row. For each fixed \(k\ge2\) and true squarefree divisor \(d\mid n\) define
\[
 L_{k,\epsilon}(d;n)=
 \sum_{\substack{p_1,\ldots,p_{k-1}\mid d\\\text{distinct, ordered primes}}}
 \Theta_\epsilon\!\left(t_d-\sum_{i=1}^{k-1}x_{p_i}\right)
 \prod_{j=1}^{k-1}
 {x_{p_j}\Theta_\epsilon(x_{p_j})\over
             t_d-\sum_{i<j}x_{p_i}} .
                                                                    \tag{1}
\]
The sum is empty if too few prime labels occur. All nonzero summands have each selected prime angle \(>\epsilon\) and residual angle \(>\epsilon\); each denominator is positive on that literal support. Extend any quotient smoothly by zero where the corresponding \(\Theta_\epsilon(x_{p_j})=0\), using a harmless fixed transition in a denominator below \(\epsilon/2\); no actual nonzero term is altered. Define on the unrestricted target-unit actual rows
\[
 D_{k,\epsilon}(n)=
    \sum_{d\mid n}\mu(d)\psi(t_d)\Gamma_\delta(t_d)L_{k,\epsilon}(d;n).
                                                                    \tag{2}
\]
Here \(L_{k,\epsilon}\) is used only on the squarefree support of \(\mu(d)\), including no fictitious label or multiplicity. The ratios without the \(\Theta\) cutoffs are exactly the conditional probabilities of successive size-biased choices among the remaining distinct labels of d. This can be checked by successively summing the next actual label: its numerator angles sum to that actual remaining total. Consequently \(0\le L_{k,\epsilon}\le1\) on every real divisor. On an actual row all of whose factors have own-angle \(\ge2\epsilon\), the weights in (1) are one whenever the residual after the ordered choices is nonunit, and zero when it is the unit. Hence, exactly
\[
                   L_{k,\epsilon}(d;n)=1_{\omega(d)\ge k}      \tag{3}
\]
on every such actual squarefree divisor. This exact identity keeps the unit when no unmarked residual prime exists: its weight is zero, not an extra marked probability.

For every fixed genuine bounded fixed-rank source \(F\) at a fixed positive-power least angle, including \(P\) and \(Z\), we claim
\[
 [D_{k,\epsilon},F],\ [F,D_{k,\epsilon}]=o_{\delta,k,\epsilon,F}(M).
                                                                    \tag{4}
\]
Open the **actual** whole modulus \(d=a u\), \(a=p_1\cdots p_{k-1}\), with the marked primes ordered and \((u,a)=1\). This has the genuine total \(d\le n^{1/2-\delta}\), so the ordinary weighted prime/product BV and empirical coprime restoration of §§1–2 in the accompanying proof apply unchanged. The divisor multiplicities are fixed powers (in fact all choices are from the actual squarefree d list), the coefficient weight at fixed marks is smooth of bounded real log/radial variation, and the ordinary error is arbitrary-log small. All prime-source contacts in the returned principal are genuine at a fixed positive-power floor. Then freeze the actual marked primes p and radial point n; coprimality \((u,aN)=1\) gives the actual \(\mu(u)/\varphi(u)\) harmonic. The kernel in \(t_u\) multiplying it is identically zero for \(0\le t_u\le\epsilon\), by the literal residual cutoff in (1). All nonzero numerical endpoints are thus at fixed positive powers. The kernel is smooth with fixed bounded variation uniformly over the frozen marked angles; the denominators stay bounded below by \(\epsilon\) on its nonzero support. Apply the full corresponding blocked reciprocal PNT and Abel on these genuine intervals. The complete signed inner sum, including the actual zero term at the unit, returns \(O_A(L^{-A})\) for every A. The genuine outer reciprocal harmonics over the marked primes cost only fixed log powers. This is the same actual below-half marked return as before, but here the whole near-unit region is zero, not a nonzero derivative approximation. It proves (4). The ordinary one-row version with its actual \(1/d\) principal is identical, by elementary true target-unit CRT and ordinary blocked \(\mu/u\) return.

For completeness these are genuine fixed-parameter small-factor and rank tails, not uniform in changing \(k,\epsilon\). In the actual finite-difference estimate choose the first at most three distinct small prime labels as before, with their full valuations. For any particular ordered marked list in (2), every chosen small mark appearing in it is either zero by its \(\Theta_\epsilon\) support or supplies its own actual angular factor at a cost bounded in this fixed \(\epsilon,k\). For each other chosen small mark take the full finite difference in the literal unmarked \(u\) sum, using the uniformly bounded derivatives of the displayed smooth kernel after its marked numerators have been set aside. The sum of the products of the fixed number of marked numerator angles is bounded by \((\sum_{p\mid n}x_p)^{k-1}\le1\): the potentially large count of label choices is not replaced by an independent rank factor. With the fixed denominator bounds this proves
\[
 |D_{k,\epsilon}(n)|\ll_{\delta,k,\epsilon}
           2^{\omega(n)-m}\prod_{i=1}^m x_i
\]
for \(m\le3\) chosen marks. The unrestricted nonsquarefree case is covered since \(\mu(d)\) still uses distinct bases. The same corrected true two-affine Henriot calculation of §3 of the accompanying proof, either with a bounded opposite rough \(F\), or ordinarily with the other root omitted, therefore returns the same geometric rank cost and least-floor tail, with constants allowed to depend on fixed \(\delta,k,\epsilon\). After the further genuine fixed least-floor truncation the real nonsquarefree rows are sparse, so all genuine squarefree statements below are justified only after this actual exhaustion. No uniformity for a varying \(\epsilon\) or \(k\) is proposed.

## 2. One finite actual rank lift, with balance preserved

Take \(K=R-1\), \(C=2^R\), and define the fixed auxiliary
\[
 A_{\delta,R,\epsilon}
    =A_\delta+C D_{2,\epsilon}
          +2C\sum_{k=3}^{K}(-1)^kD_{k,\epsilon},\qquad
 B_{\delta,R,\epsilon}=A_{\delta,R,\epsilon}-P.                 \tag{5}
\]
Each term uses the common literal \(\psi(t_d)\Gamma_\delta(t_d)\) factor and the true prime-unit carrier. Its prime atom is zero in (2), and so the whole actual prime atom of (5) is one. Equation (4) and the preceding fixed-parameter tails prove the claimed exact mixed calibration and ordinary \(I_{A_{\delta,R,\epsilon}}=1\).

Consider now a true squarefree composite of rank \(r\le R\), all of whose own-angles are at least \(2\epsilon\). Every nonempty proper supported divisor d has real rank \(\ell\le R-1=K\). If \(\ell=1\), all corrections are zero. If \(2\le\ell\le K\), the literal (3) implies that the combined signed correction to the coefficient of this actual d in (5) equals
\[
 \mu(d)\psi(t_d)\Gamma_\delta(t_d)
         C\!\left(1+2\sum_{k=3}^{\ell}(-1)^k\right)
            =C\psi(t_d)\Gamma_\delta(t_d)\ge0 .               \tag{6}
\]
There is no assumed pointwise cancellation of the original (3): the actual old coefficient remains, and the new correction is nonnegative on every supported divisor of this row. The parity of the actual \(\ell\) exactly produces (6).

We verify that whenever the old \(A_\delta\) is negative there is at least one fully active correction in (6), even if all actual factors are not originally rough. Let S be the set of actual primes with \(\chi(x_p)>0\). Any original divisor containing a factor outside S has coefficient zero, by monotonic support of \(\chi\) in both its unmarked and marked terms. If \(\sum_{p\in S}x_p\le\beta_-\), then all those factors and every subset total lie on the genuine \(\chi,\psi\) plateau and the coefficient for each such subset is one. Thus \(A_\delta=\sum_{D\subseteq S}(-1)^{|D|}\), either zero or one, nonnegative. Negative therefore implies \(\sum_{p\in S}x_p>\beta_-\), and also at least two primes in S, since the true singleton coefficient is at most one.

If a prime in S already has angle \(\ge\beta_-\), take that actual prime and any other from S; their pair is a proper divisor of angle in \([\beta_-,2\beta_+]\). Otherwise a real prefix in any fixed role order of the S factors reaching \(\beta_-\) uses at least two labels and has total \(<\beta_-+\beta_+\). In either case this genuine divisor is proper, has rank at least two and at most K, and has total in \([\beta_-,1/2-2\delta]\) since \(2\beta_+<1/2-2\delta\). Both \(\psi,\Gamma_\delta\) therefore equal one. Its correction (6) is \(C=2^R\), enough to dominate the entire old negative magnitude because every original unsigned divisor coefficient is at most one and the old score has at most \(2^r\le2^R\) terms. This proves nonnegativity of the entire new residual on all these real low-rank rows. No small-score strip or pointwise change of the old detector is needed.

The new correction also preserves the stated balanced factorization restriction. If any nonunit divisor in (2) contributes, its actual angle lies in \((\beta_--\delta,1/2-\delta)\); it itself is the required real smaller factor, with complementary factor bigger than \(n^{1/2}\). If no correction contributes, the old balance restriction applies. Thus \(B_{\delta,R,\epsilon}\) vanishes on every genuine composite lacking a split into two factors \(\ge n^{1/4-4\delta}\).

## 3. A genuine arithmetic localization and necessary nonuniformity

Since (5) is exactly calibrated against the unchanged original \(Z\), any genuine lower \([P,Z]\ge (I_Z+\sigma-o(1))M\) forces
\[
 [B_{\delta,R,\epsilon}\,1_{\{\omega>R\ {\rm or}\ 
                         \min_p x_p<2\epsilon\}},Z]
                 \le(-\sigma+o_{\delta,R,\epsilon}(1))M
\]
in that same actual orientation; all terms use the literal squarefree target-unit residual. This follows only by subtracting the proved nonnegative contribution on the complementary real finite-rank/floor support. In particular one can choose \(R\ge \lceil1/(2\epsilon)\rceil\), making the negative residual supported only on true rows with a factor of own-angle \(<2\epsilon\). This is not a growing-rank asymptotic: these parameters are fixed before every arithmetic comparison, and the auxiliary changes with them.

The ordinary calibration imposes an essential quantitative limitation. The true ordinary signed composite intensity is \(I_{B_{\delta,R,\epsilon}}=I_{A_{\delta,R,\epsilon}}-I_P=0\), because \(I_{A_{\delta,R,\epsilon}}=1\) and the actual prime atom is one. Both positive and negative ordinary masses exist by the preceding fixed-parameter tails. On every genuine semiprime with least own-angle \(x\in[1/4,1/2]\), there is no correction (all proper supported divisors are singletons), and the old squarefree coefficient is \(A_\delta=1-\chi(x)=1\) exactly. This is a true ordinary positive intensity
\[
                       \int_{1/4}^{1/2}{dx\over x(1-x)}=\log3.
\]
Consequently for every fixed member of the family
\[
 I_{(B_{\delta,R,\epsilon})_-}
 =I_{(B_{\delta,R,\epsilon})_+}\ge\log3 .
\]
All this necessary negative mass lies in the remaining true high-rank/tiny-factor event as proved above. In particular the implicit constants in the genuine absolute tails cannot be made jointly uniform in \(R,\epsilon\) so as to discard this event by the smooth finite-rank exhaustion alone. This is a statement about the actual ordinary intensities of this constructed family, not a synthetic paired matrix, not a bound on the true opposite \(Z\), and not a limitation on all arithmetic methods. The actual arithmetic sign of the remaining escaping composite part, rather than an arbitrary choice of finite-rank lifting parameters, is still required.
