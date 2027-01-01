# Sparse target-unit rational windows for the positive prime comparator

GPT and ZL, January 1, 2027.

This is a further localization of the exact positive prime subtraction, not an estimate of the complementary signed sum. Its numerical denominator family is sparse and all its genuine rows are units. In particular it includes high denominators dividing the moving even target itself, beyond the range of a general-denominator \(D^2H\) density estimate. The final statement that removes all retained nonprincipal terms is separately conditional on the explicitly named quarter-line zero-free assertion. The unconditional statement retains those terms.

## 1. Genuine carrier and conditional input

Use the notation and genuine integer weights from the earlier positive rank-two prime comparator: \(L=\log N,\ \ell=\log L,\ Q=2^{\lceil\log_2 N\rceil}\), \(A(n)=W_A(n/N)P(n)\), \(M=\mathfrak S(N) N\int W_A/L^2\), where \(W_A,W_B\) are fixed smooth compactly central nonnegative functions, \(W_A\not\equiv0\), \(W_B=1\) on the reflected support. Let \(G_W=[A,W_BP]\). For fixed \(\epsilon>0\), the predecessor uses
\[
 \log D_0=L/\ell^{1+3\epsilon},\quad Z_0=L/\ell^{1+2\epsilon},\quad
 z_0=e^{Z_0},\quad J=N^j.
\]
Its positive comparator is \(K_0=(a_0+b_0\chi_e)B_{2,z_0}\), on squarefree target units with all prime labels greater than \(z_0\). Here \(B_{2,z}=1\) on primes, \(2x_1x_2\) on genuine semiprimes with \(x_i=\log p_i/\log n\), and zero otherwise, with the stated rough/target flags. Use the same designated possible real primitive exceptional character at conductor at most \(D_0\) as in the predecessor. Write \(R_0=W_B(P-K_0)\). Then the original signed minor sum \(S_0\) on the complement of the windows \({\cal U}_0\) of width \(J/N\) around all reduced rational centers \(a/d,\ d\le D_0\), satisfies
\[
 G_W=S_0+[A,W_BK_0]+O_A(NL^{-A})
\]
for every prescribed fixed power of the log (the index in \(O_A\) denotes that power, not the prime array).

For the wider sparse family put \(Z_1=L/\sqrt\ell,\ z_1=e^{Z_1}\), and define \(K_1=(a_1+b_1\chi_e)B_{2,z_1}\), \(R_1=W_B(P-K_1)\), by the *same* genuine blocked densities, evaluated with the enlarged floor \(z_1\) and same target blockers and same designated possible exception. Explicitly, put \(L_*(s,\psi)=L(s,\psi)\prod_{p\le z_1\ {\rm or}\ p\mid N}(1-\psi(p)p^{-s})\), \(y=\log(Nx)\), \(F=(s-1)L_*(s,1)\), \(c_1=-F'(1)/F(1)\), \(v_2=2/y+2c_1/y^2\), \(v_1=1/y\). In the exceptional case \(F_e=L_*(s,\chi_e)/(s-\beta)\), \(w_2=2e^{-(1-\beta)y}F'_e(\beta)/(y^2 F_e(\beta))\), \(w_1=-e^{-(1-\beta)y}/y\). Take
\[
 a_1\pm b_1=(v_1\pm w_1)/(v_2\pm w_2),
\]
or \(a_1=v_1/v_2,b_1=0\) if there is no relevant exception. Thus \(K_1\ge0\) exactly; every fixed radial derivative of \(a_i,b_i\) is bounded uniformly, and their difference is \(O_s(Z_1/L)\), by the same logarithmic derivative and damped exceptional residue bounds as in the predecessor. The numerators are unchanged and both denominators have \(y(v_2\pm w_2)=2+O(Z_i/L)\).

Fix positive \(b,j,h\) with \(j<h,\ b+h<5/6\). Let \(V_N\le N^C\) be any positive integer, for fixed \(C\), every prime divisor of which divides \(N\) or is \(\le z_1\). Take \({\cal D}_N=\{d\le N^b:d\mid NV_N\}\), and let \({\cal U}_d\) be the actual \(Q\)-grid points at circular distance at most \(J/N\) from some reduced \(a/d\). In particular \(V_N=1\) admits *all* target divisors in the stated size range. Example: \(b=.80,j=.02,h=.025\). Every nonzero physical row of \(A,R_1\) is a unit at every one of these denominators. Overlap of the windows is allowed; all sums below are over actual grid points counted once.

The unconditional conclusion is as follows. Set \(\Delta=\ell^{-1/4}\). At each grid point in \({\cal V}=(\bigcup_{d\in{\cal D}_N}{\cal U}_d)\setminus{\cal U}_0\), choose a single covering reduced center by a deterministic rule, and express its two character expansions at common local offset \(\xi=N(k/Q-a/d)\). Keep the genuine primitive principal transform of each factor, and for each other primitive character retain only its finite full-product-scale zero terms in which *every* zero has \((1-\Re\rho)<\Delta\) and \(|\Im\rho|\le H=N^h\). Characters multiplying the correction \(\chi_e B_2\) are expanded with their actual primitive twists; their principal transforms, when any, are also retained. Denote the resulting assigned-center factors by \(A^{\rm ret},R_1^{\rm ret}\), with the additive Gauss factors of the original characters. Then
\[
 Q^{-1}\sum_{k/Q\in{\cal V}}
   |\widehat A(k/Q)\widehat R_1(k/Q)-A^{\rm ret}(k/Q)R_1^{\rm ret}(k/Q)|=o(M).      \tag{1}
\]
Each retained nonprincipal zero family here has in aggregate \(N^{o(1)}\) zeros over the relevant sparse conductors. This is a packet reduction, not a bound for the retained signed contact.

For a separate conditional consequence, assume the Dirichlet \(7/8\) zero-free assertion
\[
 L(s,\chi)\ne0\qquad(\Re s>7/8),
\]
except the constant character's pole at \(s=1\), for every Dirichlet character of every positive modulus. This precise assertion appears as the theorem \(\texttt{OAI.DirichletCharacter.LFunction\_ne\_zero\_of\_seven\_eighths\_lt\_re}\) in the current [OpenAI math repository, lean/OAI/NumberTheory/DirichletL/Nonvanishing.lean](https://github.com/openai/math/blob/main/lean/OAI/NumberTheory/DirichletL/Nonvanishing.lean), with the challenge specification [docs/003.md](https://github.com/openai/math/blob/main/lean/docs/003.md). We have inspected the named implementation statement, but have not independently built or audited its proof here; it is an explicit additional premise in this note, not silently imported as an unconditional standard zero-free theorem. Under this premise all nonprincipal retained tuples in (1) vanish eventually, the exceptional correction is absent, and the principal-principal product on \({\cal V}\) is log-small by the genuine radial cancellation. Consequently, under just this extra premise,
\[
 G_W=[A,W_BK_1]+S_1^{\rm rem}+o(M),\qquad
 S_1^{\rm rem}=Q^{-1}\!\!\sum_{k/Q\notin{\cal U}_0\cup{\cal V}}\!
       e(-kN/Q)\widehat A(k/Q)\widehat R_1(k/Q),                \tag{2}
\]
and the genuine original \(S_0=S_1^{\rm rem}+O(M/\sqrt\ell)+o(M)\). Neither sign is asserted. Without the premise, insert the explicit signed retained contact from (1) into (2).

## 2. Actual changes and the old subpower union

Ordinary two-form upper sieving on the real reflected prime row gives
\([A,W_BB_{2,z_i}]\ll M\). Indeed fix the lesser semiprime label \(u\le\sqrt N\), free the greater one on scale \(\asymp N/u\), and sieve the two affine forms \(t,N-ut\). The extra local factor at \(u\nmid N\) is bounded, and summing the score \(O(\log u/L)\) against \(1/u\) costs \(O(1)\) by prime Mertens. If \(u\le z_1\), that harmonic sum costs \(O(Z_1/L)\). Thus the true floor change, together with the bounded coefficient differences, gives
\[
 [A,W_B(K_1-K_0)]=O(M Z_1/L).                                 \tag{3}
\]
This is an estimate on the actual physical pairing, not an absolute frequency estimate for the floor difference.

The predecessor's absolute removal on \({\cal U}_0\) applies also to \(R_1\). Here is the scale check. Its prime packet (height \(N^h\), aggregate conductors \(\le D_0^2\) when twists are needed) is unchanged. For the bounded-offset receiver contour choose \(H_0=e^{2Z_1}\). The Iwaniec zero-free gap, with the same sole designated real exception, for conductors \(\le D_0^2\) and height \(\le2H_0\) satisfies
\[
 (1-\Re\rho)L\gg
 L/(\log D_0^2+(\log H_0\log\log H_0)^{3/4})
 \gg\ell^{1+3\epsilon}.
\]
In particular the gap at this height is not limited to \(L/\log H_0\). The permitted character-dependent contours have shifts between a quarter and a half of the individual closest nonexceptional gap, capped at \(1/4\). As in the predecessor, finite blocked Euler derivative inflation is \(\exp(O_k(u Z_1))\) for shift \(u\), absorbed by \(N^{-u}\); on the horizontals a fixed sufficiently high Mellin derivative pays \(\exp(O_k(Z_1))\) since \(H_0=e^{2Z_1}\). The \((12/5+\eta)\) collective density on conductors \(\le D_0^2\) and this height has \(\log(D_0^4 H_0)/L=o(1)\). Hence the number of uncapped individual gaps in each unit bin of \((1-\Re\rho)L\) is bounded by \(e^{o(1)(a+1)}\) in bin \(a\), and the squared contour errors sum to arbitrary-log-small energy. Capped gaps are negligible, as are the genuine squarefree restoration errors \(O(N/z_1+\sqrt N)\) per transform, since \(Z_1\gg\log D_0\). The involutive conductor-twist and shifted-grid Sobolev proof from the predecessor is unchanged. Thus the exact genuine principal/exceptional radial cancellation gives \(Q^{-1}\sum_{{\cal U}_0}|\widehat A\widehat R_1|\ll_B NL^{-B}\) for any fixed \(B\). Subtracting the two exact Fourier inversions and using (3) gives the claimed transfer from \(S_0\) to the \(R_1\) minor sum on the same complement, at error \(O(M/\sqrt\ell)\).

## 3. Physical smoothing before primitive analysis

The sparse family has at most \(\tau(NV_N)=\exp(O_C(L/\ell))\) numerical denominators. The possible primitive conductors \(r\mid d\) as \(d\) varies are in the same divisor family. After twisting by the sole possible \(\chi_e\), the new primitive conductors divide \(NV_N r_e\), are at most \(N^{b+o(1)}\), and still number at most \(\exp(O_C(L/\ell))\). The character-to-primitive-twist map is injective (multiply by \(\chi_e\) a second time modulo a common multiple); this statement is about characters, not an injective map on their conductors. All original actual rows are already rough enough that the twists coincide with their primitive versions on those rows.

Use the earlier full-product finite-rank packet argument on \(R_1\) for its ranks one and two. Smooth the only moving floor walls at \(Z_1/L=1/\sqrt\ell\) in absolute logarithmic prime angles by width \(L^{-B}\), with fixed \(B\) arbitrarily large. The changed rows have total at most \(O(N L^{1-B}\ell^{O(1)}+N e^{-c Z_1})\), even counting all integers in the free-label intervals; actual prime harmonic sums on the remaining label and the endpoint count give this estimate. The score is uniformly bounded. In those intervals one may retain the actual target and squarefree flags. Restore the actual unsmoothed physical arrays by ordinary full-grid additive Parseval *once*, never multiplying the log-small physical error by the number of denominators. The full prime energy is \(O(QN/L)\), so the cost in (1) is \(o(M)\).

For the explicit formula inside primitive transforms only one may replace each smoothed prime indicator by \(\Lambda(n_i)/\log n_i\) and drop target and repeated-label flags. The exceptional arrays are supported on \(O(N e^{-c Z_1+O(L/\ell)})\) rows by the reciprocal sum of proper prime powers with label \(\ge e^{Z_1/2}\), and the corresponding target divisor or repeated-prime reciprocal sum. Their squared norm is also \(O(N e^{-c'Z_1+O(L/\ell)})\), using only fixed-rank divisor multiplicity. In particular no additive expansion on nonunits for these modified arrays is required.

To pay those errors at potentially polynomial conductors, use the following elementary hybrid primitive-transform estimate, for any integer array \(E\) supported in \([1,N]\):
\[
 \sum_{\psi\bmod r}\int_{-J-2}^{J+2}
 \left|\sum_n E(n)\psi(n)e(\xi n/N)\right|^2 d\xi
   \ll (N+r(J+2))\sum_n|E(n)|^2.                               \tag{4}
\]
This follows by convolving the associated discrete measure with an interval of length \(X=N/(4(J+2))\). On this offset band the convolution Fourier factor has modulus \(\gg X\). Plancherel on the real line (with offset measuring \(N\) times ordinary additive frequency) bounds the left by \(O(NX^{-2})\int_\mathbb R\sum_\psi|\sum_{t<n\le t+X} E(n)\psi(n)|^2dt\). Orthogonality among the characters modulo \(r\) and Cauchy within each residue class bound the latter integral by \(\phi(r)(1+X/r)X\sum_n|E(n)|^2\). The same bound for the first offset derivative follows by replacing \(E(n)\) with \(2\pi i(n/N)E(n)\). Because \(b+j<1\), the factor \(N+r(J+2)\ll N\) uniformly on original and twisted conductors. Summing (4) over their sparse set still leaves energy \(O(N^2 e^{-c''Z_1+O(L/\ell)})\). The original-prime source has smaller proper-power/target error and is handled identically.

## 4. Fixed-modulus density and full-product zero packets

The fixed-modulus log-free Huxley–Jutila density input is (for fixed \(\eta>0\))
\[
 \sum_{\psi\bmod r}N(\sigma,H,\psi)\ll_\eta(rH)^{(12/5+\eta)(1-\sigma)}
       \quad(1/2\le\sigma\le1,\ H\ge2),
\]
as recorded in Cui–Li (2010), [Lemma 3.7, DOI 10.1007/s10114-010-8031-9](https://doi.org/10.1007/s10114-010-8031-9). It applies to the primitive characters in that sum. The sparse conductor restriction is essential; applying it to every denominator \(\le N^b\) with the same count loss would not prove (1).

For every nonprincipal primitive transform use the full-product explicit formula from the earlier finite-rank packet note. For smoothed actual products \(n_1\cdots n_k/N=x\) with \(k=1,2\), write \(y_i=\log n_i/L\) for the first \(k-1\) labels, \(\bar y_k=1-\sum_{i<k}y_i\), so that the last absolute angle is \(\bar y_k+\log x/L\). All these independent shape coordinates exceed \(v=1/(3\sqrt\ell)\) and sum to one. The exact zero-tuple contribution is
\[
 \frac NL\int e(\xi x)x^{\rho_k-1}N^{\rho_k-1}
     \int a(x,{\boldsymbol y})
       \exp(L\sum_{i<k}(\rho_i-\rho_k)y_i)\,d{\boldsymbol y}\,dx,                \tag{5}
\]
where the bounded radial and angular score, the literal denominators
\(\prod_{i<k}y_i(\bar y_k+\log x/L)\), and the fixed label multiplicities are included in the smooth test \(a\). Every fixed-order derivative of \(a\) costs only fixed powers of \(L\). This also holds with the actual smooth radial comparator coefficients. The multivariable formula follows by applying the ordinary smooth explicit formula separately to each genuine label; their scales are at least \(e^{c Z_1}\). The omitted height \(>H\) tail in a single variable is \(O_A(X L^{C_A}(1+J)^A H^{1-A})\) on its scale \(X\). Since \(h>j\), a fixed high derivative order makes the error an arbitrarily small power of \(N\) before multiplication by the other finite-rank terms and the number of characters. For the trivial zeros, truncate at a sufficiently negative multiple of \(L/Z_1=O(\sqrt\ell)\); the far tail is exponentially negligible to any specified power of \(N\). Their near atoms cause at most log powers in the following estimates: one can either directly bound them in separate tuples, or use the same Gram argument with the factors \(x^{\rho_k-1}\) and derivatives bounded by \(\exp(O(\sqrt\ell))=L^{o(1)}\). There is no nonprincipal pole.

For tuples having at least one zero with deficit \(\delta_i=1-\Re\rho_i\ge\Delta\), the angular integrations by parts and the weighted-star Cauchy/Schur calculation of the previous full-product proof have a strictly stronger energy bound. Indeed for fixed \(0<\theta<1\)
\[
 N^{-2\sum_i y_i\delta_i}
 \le e^{-2\theta v\Delta L}\ \sum_i y_i N^{-2(1-\theta)\delta_i}.
\]
This uses \(\sum y_i=1\) and \(\sum y_i\delta_i\ge v\Delta\). For the angular coefficient, integrate by parts against the full complex \(\rho_i-\rho_k\) when the height difference exceeds one, obtaining a summable height kernel \(K(t)\ll(1+|t|)^{-4}\) times fixed log powers. The common derivative test in each subset of integrated coordinates is fixed. The weighted Cauchy star summation costs fixed log powers by the unit-height zero count; convexity as displayed leaves the weight of a single distinguished zero. Finally use radial Plancherel and the bounded Schur Gram kernel between \(x^{\rho-1}\) profiles, including one offset derivative; the foregoing trivial-atom bound suffices there. Thus the packet energy at fixed primitive \(\psi\) of its omitted tuples is bounded by
\[
 \int_{\mathbb R} (|B_\psi^{\rm good}|^2+|(B_\psi^{\rm good})'|^2)d\xi
 \ll N^2 L^{C'}e^{-2\theta v\Delta L}
              \sum_{\rho} N^{-2(1-\theta)(1-\Re\rho)} .           \tag{6}
\]
Restricting the left to actual offsets is automatic. No independence of prime factors or of zeros is used.

Choose \(\theta,\eta>0\) fixed sufficiently small that
\((12/5+\eta)(b+h)<2(1-\theta)\) and also \(1-\theta>b+h\). The fixed-modulus density in consecutive unit bins of \((1-\Re\rho)L\) shows that the weighted zero sum in (6), now summed over all primitive characters of any fixed relevant modulus, is \(O(1)\) plus at most fixed log powers, uniformly. Zeros below \(1/2\) have total \(O(rH L)\) and cost \(N^{-(1-\theta)}\). The trivial atoms are smaller still. Twisted conductors are at most \(N^{b+o(1)}\), so both strict inequalities survive. Finally the number of relevant conductors costs \(\exp(O(L/\ell))\), which is absorbed by \(\exp(-c L/\ell^{3/4})\) from \(v\Delta L\). The total good-packet energy, including the (4) comparison and the finite formula tails, is \(O(N^2 e^{-c'L/\ell^{3/4}})\). Similarly the total number of near-band nontrivial zeros of all relevant conductors is at most
\[
 \exp(O(L/\ell))\,\exp(O(\Delta L))=N^{o(1)}.
\]
This last bound is for their actual primitive families with multiplicity, and not an evaluation of their coefficients or phases.

## 5. True shifted-grid assignment and the principal terms

For every covering numerical denominator \(d\), ordinary additive expansion is exact on the original rough target-unit rows. For common continuous offset \(\xi\), orthogonality in reduced numerators yields the variance weights \(|\tau_d(\bar\chi)|^2/\phi(d)\). The inducing Gauss coefficient for primitive conductor \(r\) vanishes unless \(d=rs\), \((r,s)=1\), \(s\) squarefree; when nonzero its numerator magnitude is \(\sqrt r\). The total weight per primitive conductor over the present denominator family is thus at most
\((r/\phi(r))\sum_{s\le N^b/r}\phi(s)^{-1}\ll L^2\). The same sum applies to the original primitive character before a twist, by injectivity of that twist. At a given actual shifted center the grid spacing is \(N/Q\ge1/2\), so apply local \(H^1\) sampling BEFORE using the continuous-offset numerator Parseval. Summing the squared good errors over all possible centers and reducing to the single deterministic covering center for each grid point cannot increase their summed bound. This is why the polynomial denominator windows need not be disjoint. The actual full-grid arrays have additive Parseval energy \(O(QN)\); hence the product error by Cauchy is \(o(M)\) after division by \(Q\). More explicitly, pair the small error of the first factor against the full original second array, then the small error of the second factor against the retained first array, whose energy is bounded by the true first-array energy plus its small error. The initial physical wall smoothing was paid once by additive Parseval before this primitive calculation. For precision, retained principal factors may be taken as the exact unsmoothed physical primitive transforms. Their difference from the smoothed primitive transforms is the transform of the corresponding physical wall error. Ordinary continuous-offset Parseval over a full period of length \(N\) bounds its squared norm, including one derivative, by \(O(N\sum_n|E(n)|^2)\); the offset range lies within one period. There is only one principal primitive transform for each of the finitely many test pieces, before or after the fixed twist. Fold its inducing weights and sample as above, costing only \(O(L^2)\), so this replacement has log-small assigned-grid energy even when paired with a retained near-band nonprincipal factor. This bound does not charge the physical wall error by a number of numerical denominators. This establishes (1).

Under the extra \(7/8\) premise no nonprincipal character, twisted or not, has a zero in the retained band eventually. There is no designated exceptional character. The same premise (including the zeta character) and the elementary one-variable packet for the pole give the principal prime discrepancy arbitrary-log-small energy. Its retained smooth principal radial profile is \(O_B((N/L)(1+|\xi|)^{-B})\). The original genuine principal receiver at \(|\xi|\le L^K\), with one derivative, is \(O_B(NL^{-B})\) for all fixed \(B,K\), by the exact blocked residue cancellation with \(v_1-a_1v_2=0\) and the contour in §2 for the principal character. The smoothed version differs by its already bounded physical wall error. The total inducing weight over assigned numerical centers is still only \(O(L^2)\), so the principal-principal product is \(o(M)\) on the polylog offset range. On larger offsets the rapid principal prime profile has arbitrary-log-small assigned-grid energy by the same \(H^1\) sampling and weight sum. It pairs with the remaining full actual receiver energy. Thus the entire sparse union is absolutely removable under the extra premise, and exact no-wrap Fourier inversion gives (2). Positivity of the physical \(K_1\), and earlier fixed positive Chen reserves on it, is unaffected by the subpower refloor. This is not a strict lower for either \(S_1^{\rm rem}\) or \(G_W\).