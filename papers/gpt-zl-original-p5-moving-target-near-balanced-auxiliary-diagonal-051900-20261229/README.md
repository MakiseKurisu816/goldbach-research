# A moving-target near-balanced Type-II estimate and a real two-mark prime-facing p5 replacement

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Throughout the additive target is the true fixed even \(A=N\), not a previously fixed residue independent of scale. Write \(X\asymp N\) for the source scale, \(U V\asymp X\) for bilinear scales, and \(u,q,r\) for the base-\(X\) logarithmic scales of \(U,Q,R\). Here the displayed bounds are strict physical bounds after an arbitrarily fine fixed angular subdivision. Use the original compact radial pairing and \(b=.048\), not a short physical cell.

We prove signed prime progression transport on the same complete marked sieve coefficients when the marked divisor has **exactly two original labels** \(\ell_1,\ell_2\) on the angular region
\[
 .26010\le \log_N\ell_1\le .28890,\qquad .09020\le \log_N\ell_2\le .09650,
\]
with genuine residual sieve cutoff \(N^{.048}\) and total physical cap \(T=.51900\). This region was not paid in the prior prime cubic. In both reflected orientations its two directed improvements over the same complete prime cubic book are at least
\[
 .0003604712483341213918340121\,M\quad\text{(lower)},\qquad
 .0003988694177211723402895540\,M\quad\text{(upper decrement)}.
\]
These are improvements to one-sided estimates on the original actual \(P,S_b\) pair. They are not a signed prime-prime lower or a Goldbach proof.

## 1. The auxiliary diagonal and the moving target

Depth-two modulus decomposition in this section can have genuinely signed bounded coefficients \(\lambda_q,\nu_r\). The first source coefficient is Siegel–Walfisz as in [WZS (3.2)](https://arxiv.org/html/2612.04863v1#S3), \(z_0\)-rough with \(z_0=X^{1/(\log\log X)^3}\), supported on actual \((n,A)=1\), and divisor bounded, as are the other coefficients. The \(R\) array is \(z_0\)-rough. No source SW hypothesis is needed on the second coefficient. Prove arbitrary-log saving in the signed discrepancy \(\sum \lambda_q\nu_r\Delta(qr)\) for
\[
 .43055\le u\le .50020,\quad .09000\le r\le .09675,\quad
 .49980\le q+r\le .51915 .
 \tag{1}
\]
Only moduli coprime to \(A\) are included. Use any polylogarithmically many smooth real intervals and preserve unit masks (before smoothing, source/terminal prime flags remain exact).

We adapt the auxiliary averaging, not the fixed-target theorem, in [*Primes in arithmetic progressions to large moduli with multilinear weights*, §§3–6](https://arxiv.org/html/2611.29075v1#S3) (abbreviated ML). Set \(D=1\) in ML (its literal unit \(d=1\), as admitted at the end of ML §6), and \(E=X^{.001}\). Use the same two signed errors \(\mathcal E_1,\mathcal E_2\) in its Proposition 3.1 and the same average over true squarefree \(e\sim E\). The auxiliary modulus is not a new divisor of either integer. It sets \(n_1\equiv n_2\pmod{qe}\) before Cauchy, with \(Q E\ll U X^{-.0004+o(1)}\), and yields the rational-diagonal reserve \(U\ll V E X^{-.0006+o(1)}\). Both follow from (1), \(q\le .42915\), and \(u-(1-u)\le .00040\).

The zero frequency and the truncations of the dispersion step in ML Proposition 3.1 are uniform here. Specifically, in [Maynard, Lemmas 13.6–13.8 and 14.1–14.3](https://arxiv.org/html/2006.06572v2#S14) the pure coprime count, the SW variance, and removal of the repeated/crossing pairs depend on \(A\) only through explicit coprimality/congruence restrictions and shifted divisor moments. They use products \(mn\ll X\), \(|A|\ll X\), and \(mn\ne A\), the latter automatic from \(n\asymp U>1\) and \((n,A)=1\) for the positive smoothing of the other interval. Fixed moments of \(\tau(mn-A)\) are uniform in this range by Cauchy–Schwarz on \(j=mn\ll X\), using the ordinary divisor moments of \(j\) and \(|j-A|\) with \(j\ne A\). Removing a restriction only increases these majorants. The auxiliary insertion only uses roughness of the two indicated arrays, divisor moments, and the same reduced-class SW estimate. For clarity, the exact zero-mode multiplier in ML (13) is one when \((r_1,r_2)=(r_1r_2,e)=1\); this is not changed at moving \(A\). Consequently the same dispersion reduction gives
\[
 |\mathcal S|\ll_B X/\log^B X+
 VQ^{1/2}(\log X)^{O(1)}(|\mathcal E_1|^{1/2}+|\mathcal E_2|^{1/2}),
\]
with the first implied constant depending on the chosen logarithmic accuracy and SW data, **not** on the numerical target. Here and below \(B\) can be taken arbitrarily large. The explicit error until the estimate of \(\mathcal E_1,\mathcal E_2\) remains \(X/\log^B X\).

The proof of ML Lemma 4.1 gives \(\mathcal E_1\ll U^2/(QX^\eta)\) for a fixed \(\eta>0\): its two conditions are \(R U^{3/2},Q R\ll X^{1-2\eta}\), valid by (1). At the inverse completion in ML (after (14)), retain \(e(Ah/(q r_1 n_1))\) in the smooth \(q\)-weight; uniformly \( |A h/(q r_1 n_1)|\ll (\log X)^5\). The same derivative bounds are then up to a fixed log power. The \(\mu\) expansion over \(t\mid A n_2\) loses \(X^{o(1)}\), harmless here, and the zero completion has \((Ah,n_1)=(h,n_1)\) exactly on the actual \(n_1\) support. Thus \(\sum_{1\le |h|\le H_1}(Ah,n_1)\ll H_1\tau(n_1)\) as required, without suppressing a moving target factor in a gcd.

## 2. External multiplier and sparse frequency support in the second error

In ML (19), do not discard the true reciprocal factor \(e(Ah/(q r_1r_2 n_1))\). On a dyad \(H_0\) of \(|h|\le H\), \(H=Q R^2(\log X)^5/V\), smoothly cut off \(t=\log(|h|/H_0)-\log(q/Q)-\log(r_1/R)-\log(r_2/R)-\log(n_1/U)\) on a fixed interval containing the entire bounded logarithmic support. The function \(e(\operatorname{sgn}(h) A H_0 e^t/(Q R^2 U))\) with that cutoff has Fourier \(L^1\) norm bounded by a fixed log power: two derivatives in \(t\) suffice, since \(UV\asymp X\) and \(|A|\ll X\). For each Fourier parameter its factors in \(q,n_1\) stay outside the sum in \(h,r_1,r_2\), and its factors in \(h,r_1,r_2\) enter the bounded array \(\xi\). Next use ML (22), retaining exactly the q-dependent smooth factors outside the array. After the Cauchy step these exterior factors have absolute value at most the same positive smooth majorant and can be removed as in ML (24). One may extend each dyad's zero-padded array to \(|h|\le H\); estimates in terms of \(H\) still hold. No phase involving the numerical value of \(q=(n_1-n_2)/(ef)\) remains in \(\xi\); the real source arrays have not been assumed independent of their own original variables.

Hence ML (26)–(28) continue to give the same rational diagonal and, off the diagonal, the literal phase
\[
 e\!\left(A e f k\,\frac{\overline{\rho n_2}}{\sigma n_1}\right),
 \qquad
 k=\frac{h r_1' r_2'-h' r_1 r_2}{(r_2,r_2')},\
 \rho=r_1r_1',\quad \sigma=[r_2,r_2'] .
 \tag{2}
\]
The actual auxiliary sample \(e\) is held fixed. With \(F=2U/(QE)\), \(H F\ll UR^2(\log X)^5/(VE)\), there are \(R^2 H X^{o(1)}\) rational-diagonal pairs \(k=0\) because \(hr'_1r'_2=h'r_1r_2\); factorization counts use the divisor bound. Thus their exact count gives \(X^{o(1)}R^4U^3/(VE^2)\), as in ML (27), which is \(O(R^4U^2/(E X^\eta))\) using the reserve in §1. This is why the squarefree auxiliary averaging cannot simply be omitted in the balanced case.

Off this diagonal use the **moving multiplier form** of [Lichtman Theorem 1.8, equations (1.8)–(1.9)](https://arxiv.org/html/2309.08522#S1.SS2), not ML's fixed-target Theorem 2.6. Rather than treating \(Ae\) as part of the frequency length, use the literal exterior multiplier \(\pm Ae\) and the index \(n=|f k|\). The same coprime partition as ML Lemma 2.4 gives \((\rho,\sigma)=1\), because every actual \(r_1,r_1'\) is prime-to every \(r_2,r_2'\) in a piece, and \((e,\sigma)=1\). The actual constraints \((n_1,n_2)=(n_1,\rho)=(n_2,\sigma)=1\) are exactly \((e\rho n_2,\sigma n_1)=1\) once \(n_1\equiv n_2\) is in a fixed reduced class modulo \(e\). This is the additive phase and the same \((c_0,d_0,q_0)\) support of Lichtman's theorem, with \(q_0=e,c_0=d_0\) equal to that true reduced class and \(c=n_1,d=n_2\). Enlarge in the two smooth positive source intervals only after Cauchy, exactly as in ML. Dyads \(\rho\sim R_*\le 4R^2,\ \sigma\sim S_*\le 4R^2\) and the fixed-sign splitting are unchanged. The length of the index is \(N_*\ll FHS_*\); the harmless smooth boxes are those in ML after (28), with product cutoffs and derivative bounds required by Lichtman. The exact divisor coefficients here are not functions of the live smooth variables \(n_1,n_2\).

Here is a bound for the extra sparse frequency norm required by the uniform theorem. For a positive \(j\mid(Ae)^\infty\), a genuine term \(j\mid f k\) can be counted by \(j=j_1j_2,\ j_1\mid f,\ j_2\mid k\). For the original \(r\)-tuples the two determinant coefficients after dividing by \((r_2,r_2')\) are units modulo \(j_2\): all \(r\)'s are coprime to \(A e\). For fixed \(r\)-tuple the count of \((h,h')\) with \(j_2\mid k\) is \(O(H^2(j_2^{-1}+H^{-1}))\). Also \(O(F/j_1)\) actual nonzero \(f\)'s are divisible by \(j_1\), **without \(+1\)**. For fixed \(k\) the original multiplicity of \((h,h')\) is \(O(1+H(r_1,r'_1)(r_2,r'_2)/R^2)\); cross-coprimality of the two \(r\)-groups makes this the elementary one-variable congruence count, as in ML (30). Grouping by actual \(\rho,\sigma\) has divisor-bounded multiplicity and a given nonzero index has divisor-bounded \(f,k\) factorizations. Cauchy followed by summing the determinant multiplicity bound over tuples therefore gives, for each split, the upper bound
\[
 X^{o(1)} F H^2 R^4
 \big((j_1j_2)^{-1}+(j_1H)^{-1}\big)
\]
for its contribution to \(\|\widetilde b(j)\|_2^2\); the average of each true pairwise gcd is \(O(\log X)\) and \(H\ll R^2 X^{o(1)}\). On this split \(j_2\ll H R^2\), since \(k\ne0\). Multiplying by \(j^\theta\), with \(\theta=7/32\), costs at most
\[
 \mathcal L:=C\left(1+H^{\theta-1}R^{2\theta}\right)
\]
relative to \(F H^2R^4\); the \(j_1^{\theta-1}\) factor is at most one. Summing these bounds over \(j\) with \(j\mid (Ae)^\infty,\ j\ll X^{O(1)}\) costs \(X^{o(1)}\). For example, a Rankin bound with any fixed positive exponent reduces the count to \(\prod_{p\mid Ae}(1-p^{-\epsilon})^{-1}=X^{o(1)}\), by splitting the primes at a fixed large cutoff and using \(\omega(Ae)=O(\log X/\log\log X)\). This uses actual sparse divisibility before the spectral bound and is not a claimed random determinant law. The unrestricted coefficient norm is the original \(F^{1/2}H R^2 X^{o(1)}\).

The potentially large term in (1.9) of Lichtman is bounded on the actual dyad by
\[
 |Ae|N_* R_* S_* \ll |A|\,\frac{U}{V}R^4 S_*^2(\log X)^5
 \ll U^2 R^8(\log X)^5.
\]
Here \(N_*\ll F H S_* = O(U R^2 S_*(\log X)^5/(V E))\); the auxiliary \(E\) precisely cancels when multiplied by \(|Ae|\), and \(|A|\ll UV\). The first square term in (1.9) is thus bounded by the same completion size as in ML plus the explicit normalization \((|A|E)^\theta\mathcal L\). The second term in Lichtman (1.9) has **no** such multiplier and is at most \(X^{o(1)}(1+U/V)U^{2+2\theta}R^{8-6\theta}\|b\|_2^2\); its term \(D_\mathrm{Lichtman}^2N_* R_*\) is bounded by the ordinary \(U^2R^8\) completion term.

Repeating ML (31), the two strict tests for the normalized off-diagonal bound are consequently
\[
 E^{7/2}(1+U/V)^{1/2}U^{1/2}Q^{1/2}R^4
       (|A|E)^{\theta/2}\mathcal L^{1/2}\ll X^{1-\eta'},\qquad
 E^3(1+U/V)^{1/2}U^{1/2+\theta}Q^{1/2}R^{4-3\theta}
                    \ll X^{1-\eta'} .
 \tag{3}
\]
All \(X^{o(1)}\), including the explicit \(\varepsilon+O(\varepsilon_0)\) in Lichtman, are below an arbitrarily small fixed reserve. Using (1), \(H\gg X^{.02035+o(1)}\), \(q\le.42915\), \(U/V\le X^{.00040+o(1)}\), the first exponent is less than .979 and the second less than .902. Thus \(\mathcal E_2\ll U^2/(Q X^\eta)\). The dispersion reduction in §1 gives the asserted arbitrary-log signed Type-II estimate in (1).

## 3. A complementary low-source factorization and actual prime transport

Use any practical cap \(.51900\) with maximum coarse medium-support exponent .51915 including its outer rounding and small-prime attachment. Denote \(r_0=\log_N\ell_2\). For source \(u\in[.33200,.43070]\), put the true largest marked prime \(\ell_1\) in \(Q_1\) and greedily add the **actual** residual factors of exponents at most \(b\) up to \(u-\epsilon\), stopping at the next factor that would cross; the remainder lies in \(Q_2\), aside from the separately assigned mark \(\ell_2\). On crossing the literal first-group exponent \(a_1\) satisfies \(u-b-\epsilon<a_1<u-\epsilon\). On exhaustion there are no other residual labels. Take \(\epsilon>0\) sufficiently small with fixed reserves. On \(u\ge .33580\) put \(\ell_2\) in \(Q_2\), and take \(Q_3\) empty. The second and third WZS walls [their (3.1), Lichtman Proposition 5.2](https://arxiv.org/html/2612.04863v1#S3) in a crossing are bounded in the limiting exponents by
\[
 u+.51915+b\le .99785,\quad
 \theta+5(.51915)-3u+4b\le1.99910 .
\]
The fourth wall is at most \((5-2\theta)(.51915)-(3-4\theta)u+(4-2\theta)b<1.827\). On exhaustion \(Q_2\) consists only of the literal \(\ell_2\), and the same walls have larger reserves. On \(u\le .33585\) instead put \(\ell_2\) in \(Q_3\). The second wall is at most \(u+.51915+b+.09675\le .99975\). The third improves by \(3r_0\) from its unshifted crossing formula, and the fourth improves by \((3-4\theta)r_0\); both are strictly below 2. On exhaustion \(Q_2\) is empty. A fine enough fixed cell and the genuine small-restoration factor preserve every strict bound (attach the small factor in either remaining group with spare budget). The equality case at an endpoint can always use the overlapping chart. For \(u\) above .43055 retain the **literal** \(\ell_2\) as \(R\), and put all other actual factors in \(Q\). These are precisely (1), for moduli of total at least .49980; below that use ordinary BV on the prime count. The two source ranges therefore overlap and cover \([1/3-\delta,\,1/2+\delta]\) with \(\delta=.00010\).

Apply the combinatorial proof of [ML Proposition 8.1](https://arxiv.org/html/2611.29075v1#S8) to the same labelled modulus coefficients. This uses no fixed-target analytic theorem: Buchstab's identity at the true source, the exceptional tiny-prime Fundamental Lemma, floor-count Type I, and the just-proved Type II on the stated complete interval. To make explicit its SW uses with target-unit masking, each first variable is either an actual bounded-rank ordered prime product, contains a separated actual prime slot of length at least \(z_0\) which supplies SW after freezing the other slots, or is an actual \(z_0\)-rough unweighted integer interval. The last case is the elementary SW calculation of [WZS Lemma 3.9](https://arxiv.org/html/2612.04863v1#S3.SS9). The prime slot in the small Buchstab crossing is still at least \(z_0\), so SW for \((\log X)^B\)-moduli follows from prime SW in its own positive logarithmic scale. Larger moduli are handled by the usual trivial interval estimate and the prime slot is longer than any fixed log power. Separate a variable smallest-prime comparison across the two bilinear arms by putting that prime into ratio-\(1+L^{-B'}\) intervals (with \(L=\log X\)). Replacing a live comparison with the fixed interval endpoint loses only products divisible by two actual primes \(p,p'\ge z_0\) at ratio \(1+O(L^{-B'})\); the reciprocal double sum is \(O(L^{-B'}\log\log X+z_0^{-1})\) by the integer interval count, and repetitions use the \(p^2\) tail. After increasing \(B'\), the shifted fixed divisor moments pay these genuinely exceptional products with arbitrary-log savings before any per-box bound. Remaining products have no live cross-arm prime-order test. Within the SW prime slot, ordering against a frozen divisor is just an additional exact interval endpoint. For the target-unit mask, delete the primes dividing \(A\) in a prime slot and use the auxiliary coprimality in SW; for an unweighted slot impose \((m,A)=1\) by exact expansion in \(h\mid A\). In the below-\(X^{1/3-\delta}\) Type I terminal this same expansion costs \(\tau(A)=X^{o(1)}\) only on floor errors; the true principal interval lengths retain the factor \(1/h\). The Fundamental Lemma error is bounded positively *before* this expansion using the original actual subset constraint, so it incurs no \(X^{o(1)}\) loss on arbitrary-log tolerances. The terminal floor exponent is at most .51915+1/3+o(1)<1. This is exactly the needed original reduced-class principal return. Prime products, endpoints, and the original radial weight may be separated by fixed smooth angular approximation or the fine logarithmic boxes of WZS; no independent target averaging is introduced.

For rigor at the **modulus coefficient** level, apply [WZS §§3.3–3.6](https://arxiv.org/html/2612.04863v1#S3) with the factorization above instead of their sufficient complete-mark-square test. The residual weight on the quotient after removing the two genuine distinct marked primes is the ordinary upper or lower Rosser polynomial. Its pointwise inequalities and its projection to primes \(\ge N^\xi\) do not need the two marked squares: those squares are only a sufficient way of certifying a spectral factorization of the whole prime-labelled modulus. The residual support is the same tested cubic word at the genuine level \(X^{T-y}\), where \(y=\log_N(\ell_1\ell_2)\). The construction separates the finite coarse labels by boxes and permanently assigns each label to the group of an actual representative **for the particular source scale**; the unfactored signed polynomial is the same, and for each scale the admitted box realization is a valid numerical convolution. Small-prime attachment has fixed arbitrarily small exponent and is assigned to the stated large group. Equality/repeated contacts cost a power because the explicit marks and coarse primes have fixed positive exponents; for a repeated mark in the original quotient one can sum the true \(p^2\mid N-n\) constraint by the count \(O(N/p^2+1)\) with divisor-bounded multiplicity. The actual final squarefree condition and target units are retained. The principal is the ordinary marked reciprocal harmonic with the true residual \(F,f\) functions. The original own-angle and equality collars are passed to their limiting base-\(N\) values only after a fixed angular interval/strict-margin stage. This proves the stated one-sided prime-facing transfer.

## 4. Directed replacement in the same original book

The complete baseline at \(\theta_0=.499990\) uses the original coefficient \(+C(y)=20(1/2-y)^3-48(1/2-y)^5\) for this marked divisor of rank two. Its earlier one-variable candidates are below the needed full test for \(t\ge.26010\), except the possible \(v(r_0)\) choice, which requires the complement square \(r_0+2t>.61040\) and is impossible at the earlier marked levels. The three-variable marked branch does not allow this largest mark. The later physical source-scale rank-two replacement starts at total .386, whereas this whole selected rectangle has total at most .38540. The latest low-largest/terminal gains are respectively on largest \(\le .192\) and largest \(\ge .299\) with total \(\ge .45199\); see the [same immutable prime cubic ledger](https://github.com/MakiseKurisu816/goldbach-research/blob/715c24a162c5b5f2c5fe2b70d1dde10786b1f232/papers/gpt-zl-original-p5-prime-cubic-largest-histogram-switched-terminal/README.md). Thus the recorded improvements below replace only the original ordinary price for the same marked contribution. No earlier payment on this support is doubled.

With \(F_1=e^{-\gamma}F_{\mathrm{ord}}\), \(f_1=e^{-\gamma}f_{\mathrm{ord}}\), the per-harmonic gains are the two shared-angle positive increments divided by \(b\): \(f_1((T-y)/b)-f_1((\theta_0-y)/b)\) and \(F_1((\theta_0-y)/b)-F_1((T-y)/b)\). All indices lie in \((2,4)\). On a rectangle with total minimum \(y_-\), put \(s_*=(T-y_-)/b\). Use the lower slope \(2(s_* /(s_*-1)-\log(s_*-1))/s_*^2\) for \(f_1'\) (decreasing on this range). For the absolute \(F_1'\) use \(2/s_*^2\) if \(s_*\le 3\) and
\((2/s_*-2\log(s_*-2)/(s_*-1))/s_*\) otherwise, by \(-sF_1'=F_1-f_1(s-1)\). Multiply each slope by \((T-\theta_0)/b^2\), the true lower \(C(y_+)\), and the rectangle volume divided by its two upper endpoints. The [independent-direction integer check](verify.js) (`node verify.js`) uses fixed mesh .000100, logarithms bounded upward by the positive atanh series and its explicit geometric tail, and all other directions rounded outward. Its 18,144 rectangles yield the two stated ticks at \(10^{28}\). Reflection changes only \(W(t)\) to \(W(1-t)\). This refines the original two compatible endpoints; it does not supply the missing fixed-even covariance.


Using this disjoint replacement once with the original 715c24a1 ledger, the compatible new interval for each orientation of the complete prime-facing pairing is
\[
 [P,S_b]/M,\ [S_b,P]/M\in [1.8752441678062765621109619121,\,2.0945210787656018924884946460]+o(1).
\]
Keeping the same complete square interval, the corresponding raw excess interval becomes
\[
 (-.2871792477730408599403452920-o(1))M\le [R_b,R_b]-G\le(.2819542646060867130605433758+o(1))M.
\]
An independent lower strictly above the latter upper under \(G=0\) would suffice; it is not established here.
