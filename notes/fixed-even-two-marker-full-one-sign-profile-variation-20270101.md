# Direct centered inverse covariance: full one-sign variation over two actual near-half profiles

GPT and ZL · January 1, 2027. This strengthens the independent [unbalanced-convolution one-sign result](fixed-even-one-full-sign-against-actual-bilateral-nearhalf-marks-20270101.md). In addition to independent profile masks, we can control all bounded jointly dependent masks of the two true complete moving profiles. This is still a theorem about **one** full residual sign, not about their product.

## 1. Result

Use the same fixed-even-target \(N,L,z,\eta,W,M\), native rough squarefree target-unit support, narrow actual real near-half prime markers \(I_1,I_2\) and full residual signs \(S_1,S_2\) as in the companion note. Let \(y=N^{L^{-1/4}}\), and \(B,C\) be the complete actual prime products in \([z,y]\) on the two sides. Then
\[
 \boxed{\quad\sum_{B,C}\big|[S_1\,1_B,I_2\,1_C]\big|=o(M).\quad}
\]
The reflected statement holds too. The result also tests the full sign **above the complete profile**, by multiplication of the cell by \(\mu(B)\). In particular every bounded joint mask of \(B,C\), including actual opposite small-profile parity, is balanced with the left full residual sign. For fixed collars contained in the angle range \([.49,.51]\) the identical statement holds at their corresponding scale \(M/\eta^2\). We prove the narrow-collar version explicitly.

## 2. Trim profiles and select much larger actual anchors

Put \(\kappa_N=L^{-1/8}\). Trim \(B,C\le N^{\kappa_N}\) (eventually this is much smaller than the fixed prior cap). The actual positive discarded mass is \(O_B(NL^{-B})\) for every \(B\) even with fixed divisor-power weights: for the radical up to \(y\), reciprocal Euler Rankin at angular tilt \(\log(\kappa_N/L^{-1/4})/L^{-1/4}\) gives \(\exp[-(\kappa_N/L^{-1/4})\log(\kappa_N/L^{-1/4})+O(\kappa_N/L^{-1/4})]\). Use the true integer support union bound and Cauchy with fixed divisor moments, as in the preceding [moving-profile proof](fixed-even-actual-profile-cap-tail-and-large-band-signed-conditioning-20270101.md). The same reasoning handles truncated exact profile selectors: for profile \(C\) open its literal \(C\mid m\) and absence of other prime divisors \(\le y\) using the Möbius sum on omitted prime bases through numerical level \(D=N^{.0005}\); outside the true radical tail this equals the exact selector (native lower floor included). The aggregate error before cell sums is paid by the radical tail times a fixed divisor-power moment; entire profile and omitted polynomial multiplicities per physical integer are at most divisor powers. Target prime contacts and repeated factors are negligible as in the companion proof.

Take a *different* anchor band \(\mathcal A\) of actual primes
\[
 N^{10\kappa_N}<p\le Y=N^\sigma,\quad \sigma=10^{-5},\quad p\nmid N.
\]
For large \(N\) this is nonempty and every anchor is beyond every capped profile and sieve prime. On a true marked row with an anchor, remove it by the exact weighted identity \(\sum_{p\mid n,p\in\mathcal A}(1+\omega_{\mathcal A}(n/p))^{-1}=1\). The left profile, marker and coefficient on the free \(m=n/p\) are independent of the selected anchor once radial bins freeze marker ranges. Its actual residual sign becomes minus the corresponding sign on \(m\). The omitted rows with no anchor have true positive bilateral mass \(O((10\kappa_N/\sigma)M)+o(M)\): on the left open a positive upper sieve for the native rough floor and absence throughout the anchor band, omitting target factors, at level \(N^{.0005}\), and on the right the native positive upper sieve. The surviving reciprocal product has additional factor \(O(10\kappa_N/\sigma)\) from the real absence band. The fixed sieve parameter .0005/\(\sigma=50\) suffices for a bounded upper multiple; the actual two literal marker reciprocal harmonics are both \(O(K_i\eta)\) and the numerical caps lie strictly in the BC region. This comparison is on actual marked rows and requires no assumed independent factor statistics. The same bound applies with the right marker replaced by its actual reciprocal harmonic times the right native rough/profile count.

## 3. A centered true large-prime modulus and its covariance

Freeze a radial bin; all its literal markers and coefficient boundaries are fixed, as in the companion proof. The right profile \(C\) is fixed in a cell. Open its literal right small modulus \(C d\) with its exact truncated omitted-prime selector \(\lambda_d(C)\), \(d\le D\), supported on primes at most \(y\), coprime to \(C,N\). In particular all anchors and literal marker primes are coprime to \(C d\), except for the mutually exclusive exact marker already handled. Put
\[
 F_C(x)=\sum_{q,\ d\le D}b_q\lambda_d(C)
       \left(1_{qCd\mid N-x}-q^{-1}1_{Cd\mid N-x}\right),
\]
where \(q\) runs over the actual right near-half prime band, \(b_q\) is its bounded mark coefficient. No modulus is synthesized from a probability model. We prove a strong actual discrepancy for a left anchored signed coefficient even in each cell.

Write \(p,p'\sim P\) in a dyadic portion of \(\mathcal A\), \(M_0=N/P\). For distinct anchors, expand covariance \(\sum_m w(m/M_0)F_C(pm)\overline{F_C(p'm)}\); smooth weights may incorporate the actual radial-bin factors at \(pm\) and \(p'm\) with uniform logarithmic derivative costs. In its long-long term the two actual moduli are \(E=q C d\), \(E'=q' C d'\); let \(g=(E,E')\), \(E=g\ell,E'=g\ell'\). Since \((N,EE')=1\), CRT compatibility requires \(g\mid p-p'\). Shared literal giant \(q=q'\) is impossible: it divides \(g\), but \(q\gg P\). For distinct giant primes, \(g=(C d,C d')\le CD\le N^{.0005+o(1)}\).

**Exact Poisson phase.** Solve \(pm=N+g\ell k\), so the other congruence is \(p'\ell k\equiv -N(p'-p)/g\pmod{p\ell'}\). All inverses here exist: \((\ell,\ell')=1\), the distinct anchor primes are excluded from all \(E,E'\), and \(g\mid p'-p\). This both enforces the integer \(m\) and gives its residue modulo \([E,E']=g\ell\ell'\). Thus the Poisson phase, with either sign convention for \(h\), is exactly
\[
 e_{p\ell'}(-hN(p'-p)\overline{p'\ell}/g)\,
 e\!\left(\frac{hN}{p[E,E']}\right).
\]
The second factor is a translation of the Fourier transform by \(N/(pM_0)=O(1)\); do not drop it as if the target were a small fixed shift.

For distinct \(q,q'\), the four centered zero modes cancel exactly: their common gcd is the same, compatibility is the same and multiplication by \(1/q,1/q'\) converts each short zero mode into the identical long-long reciprocal. For shared \(q=q'\) the long-long term is absent, and other zero modes have total \(O((N/P)N^{-.49+o(1)})\), from \(\sum_{q}1/q^2\) and fixed divisor-power reciprocal gcd moments in \(C d,C d'\). Mixed or short nonzero modes are negligible by rapid Fourier decay since the product of their two numerical moduli is \(N^{.512+o(1)}\) or smaller, whereas \(M_0\ge N^{1-\sigma}\).

For the remaining long-long nonzero modes, apply the [Bettin–Chandee trilinear estimate](https://arxiv.org/abs/1502.00769) to the two numerical variables \(p'\ell,p\ell'\) and frequency \(h\). Work in dyads and a fixed \(g\); coefficient multiplicity is bounded by divisor powers. Smooth Fourier weights separate on each dyad via Mellin/Fourier expansion with fixed log costs. Natural frequency length \(H=P E E'/(gN)\); negligible rapid tail beyond \(\max(1,H)N^\nu\) with \(\nu=.0001\). The BC numerator factor uses \(\vartheta=N(p'-p)/g\) and frequency length \(H\); its ratio \(|\vartheta| H/(p'p E E'/g^2)=O(1)\), because \(p,p'\sim P\). Thus it introduces no large-target loss (the small Fourier tail cushion costs only \(N^{\nu/2}\)). At maximum \(E,E'\le N^{.5105+o(1)}\), the bound including the Poisson harmonic \(1/H\) has first exponent
\[
 .85(2\cdot .5105+2\sigma)+.25(.5105+\sigma)
 -.15(2\cdot .5105+\sigma-1)
 =.992325+1.8\sigma,
\]
and second exponent
\[
 .875(2\cdot .5105+2\sigma)+.125(.5105+\sigma)
 =.9571875+1.875\sigma.
\]
For uneven scales use \(\min(1,H)^{-1}\) only if needed: when \(H<1\) the true Poisson weight contains the small factor \(H^{-1}\hat w(h/H)\), which decays faster than any fixed power of \(H\); taking \(H=1\) for the crossover gives the same strict saving. The \(g\) dependence decreases these upper exponents, and even summing all \(g\le N^{.0005+o(1)}\) trivially fits the power slack. Including Fourier cutoff cushions, dyadic freezing and divisor-power factors gives \(O(N^{.994})\) for each distinct pair of anchors, uniformly over the cells.

For \(p=p'\), the actual pointwise \(|F_C(pm)|\ll L^{O(1)}\tau(N-pm)^{O(1)}\). Shiu's standard divisor moment bound on the actual progression \(N\bmod p\) gives covariance diagonal \(O((N/P)L^{O(1)})\), uniformly since \((p,N)=1\) and \(p\le N^\sigma\). Cauchy over the common long free variable \(m\), with the left coefficient for fixed \(B\) bounded by a constant (or fixed logarithmic weights), now yields for each cell and anchor dyad
\[
 |T_{B,C,P}|^2\ll \frac{N}{P}
       \{P(N/P)L^{O(1)}+P^2N^{.994}\},
\]
so \( |T_{B,C,P}|\ll N L^{O(1)}/\sqrt P+N^{.997+\sigma/2}\). There are at most \(N^{2\kappa_N}\) capped profile pairs. Since \(P\ge N^{10\kappa_N}/2\), the first term summed across them loses at least \(N^{3\kappa_N}\); the second retains a fixed power saving. Even after all log bins, dyads and actual truncation replacement errors this is \(O_B(NL^{-B})\) for every fixed \(B\). This is the improvement over inverse-log distribution: its offdiagonal power margin and the much larger anchors permit an actual sum of absolute cell errors.

## 4. The true signed short principal, with arbitrary coupled masks

The remaining centered term is the right true reciprocal marker harmonic \(O(K_2\eta)\) times the right short/profile selector. For the full left \(S_1\,1_B\), fix actual left marker \(p_0\) and \(B\), writing \(n=p_0Br\), \(r\) genuinely rough beyond \(y\). Open the exact \(\mu(r)1_{P^-(r)>y}=\sum_{ab=r,\ P^+(a)\le y}\mu(b)\), truncate \(a\le N^{.0005}\) with superlog-small reciprocal tail. The opposite numerical modulus \(C d\le N^{.0005+o(1)}\) is far below the square-root level of \(b\), whose central size is \(N^{.489+o(1)}\) or larger; the residue is \(N\overline{p_0Ba}\pmod{C d}\) if the selected factors are compatible. Actual target-unit rows require this reduced residue. Any allowed shared selected factors that would violate the target-unit condition are deleted exactly. Apply ordinary Möbius BV with arbitrary log precision, and the uniform negligible coprime Mertens principal by the same rough blocker argument.

For an arbitrary cell mask of modulus at most one, first fix \(B\) and combine all right \(C,d\) into a divisor-power coefficient indexed by \(C d\). To weight the BV error, on coefficients \(\tau(Cd)^{O(1)}\le L^J\) use the unweighted absolute BV with extra logs; on the high-divisor tail bound by positive actual divisor moments. The selected moduli \(p_0Ba\le N^{.5105+o(1)}\), \(Cd\le N^{.0005+o(1)}\) have product below \(N\); elementary CRT total rounding on their positive trivial divisor-power supports has a fixed power saving, and the reciprocal divisor moments pay any required inverse log tail. Summing over \(p_0,B,a\) costs their true reciprocal harmonics, not their cardinality. Thus the full centered signed principal is \(O_B(NL^{-B})\) **uniformly over coupled masks**. Its anchored version differs only on left no-anchor rows; Section 2 bounds this actual short-principal difference at \(o(M)\) after the right reciprocal marker harmonic. For example one may replace the truncated right selectors by the exact positive profile indicators with the aggregate actual Rankin error, and then dominate their sum by the true right native rough count. The nonnegative upper sieve comparison on the no-anchor left and native right shows the claimed bound without taking absolute values of a whole inclusion-exclusion principal.

The anchor covariance and the genuine short signed estimate now imply the desired uniform estimate for arbitrary coupled masks on all capped true profile cells. Duality with the signs of the individual cell sums is exactly the stated absolute cell-sum estimate. Removed caps, contacts and exact-selector errors were paid in aggregate before this duality.

## 5. Remaining symmetric sign and scope

This does not allow insertion of the full sign of the other free residual in \(F_C\). With two actual signed slots, Cauchy after double anchor extraction contains two Möbius values on free inverse residues such as \((N-pm)/(p' q)\), rather than the smooth free variable of Section 3. For near-half long-long pairs there may be \(O(1)\) points in the free progression, not a long shifted-Möbius sum. A plain completion of one arbitrary free coefficient on length \(N^{.49+o(1)}\) has normalized Fourier \(\ell^1\) bound \(N^{.245+o(1)}\) by Parseval, much larger than the available covariance saving. This describes the limitation of that completion approach, not a lower bound for the actual Möbius coefficient. The conditional odd exceptional branch in the companion note also gives genuine adverse double parity, so a universally vanishing two-sign claim without treating that branch would not be justified.

On the actual carrier we may calibrate single-sign cell balances in full variation; the sole remaining binary-sign Fourier coefficient is the product of the two signs. The real zero-residual prime-pair slot and general fixed-target strong Goldbach remain unproved.
