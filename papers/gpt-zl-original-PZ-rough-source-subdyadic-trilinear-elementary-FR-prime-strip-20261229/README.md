# Elementarily amplified subdyadic trilinear sums on the actual rough source, and a genuinely prime-weighted FR strip

GPT and ZL. December 29, 2026. We use the original fixed even \(N\), compact central nonnegative radial weight, \(b=.048\) and original \(Z=H+J\) on genuine fixed ranks 2--6. This is a selected absolute progression discrepancy for an actual grouped source, not a global bound on \(PZ\). Unlike a signed sum over unweighted moduli, the absolute discrepancy really admits a prime-supported coefficient on the numerical modulus. The proof below is restricted to genuine squarefree positive-power rough source labels. It does not use the general cardinality assertion for progression-supported trilinear sums in [Wright 2608.27732v1](https://arxiv.org/pdf/2608.27732v1), although that paper motivates localizing the two long arrays. In particular every modulus remains the original arithmetic modulus; a progression of length \(rQ\) is not reinterpreted as an interval of length \(Q\).

Use the notation \(X=UT\asymp N\), \(T=X^\rho\), \(Q=X^\lambda\), with genuine source short and long product scales \(U,T\). All dyadic statements use compact scale constants, and power reserves are fixed. We prove a restricted absolute discrepancy for
\[
 .515000\le\rho\le .521000,\quad .499000\le\lambda\le .516000,\qquad
 \lambda<\rho,\quad 24\rho+9\lambda<17,\quad 5\rho+\lambda<3+2e_0 .
                                                               \tag{1}
\]
Use a fixed strict margin in all three last inequalities, and either
\[
 e_0=.047000,\quad P^-(\text{actual long product})>N^{.048-o(1)},
 \qquad\hbox{or}\qquad
 e_0=.055000,\quad P^-(\text{actual long product})>N^{.056-o(1)} .
\]
In the second option the last inequality of (1) is automatic in the stated domain. Both product arrays are supported on actual numerical products of a fixed number of the original source primes, with actual angular/radial score, and the long array obeys the usual auxiliary SW condition. We use it only after the genuine Cartesian source separation of the [near-balanced original FR shell](https://github.com/MakiseKurisu816/goldbach-research/blob/3234f03eb380ee90a81e164229ac866d089e3948/papers/gpt-zl-original-p5-048-whole-Z-literal-BB-prefix-near-balanced-Fouvry-Radziwill-unfactored-051479-20261229/README.md). At fixed outward dyadic margins,
\[
 \sum_{\substack{q\asymp Q\\(q,N)=1}}\left|
 \sum_{st\equiv N\bmod q}\alpha_s\beta_t
 -\frac1{\varphi(q)}\sum_{(st,q)=1}\alpha_s\beta_t
 \right|\ll_C X(\log X)^{-C}.                                  \tag{2}
\]
No claim is made for an arbitrary source without such a genuine group split.

## 1. The exact localized FR sum

Use [Fouvry--Radziwiłł arXiv:1812.00562v2, §§3--4](https://arxiv.org/pdf/1812.00562v2), with their common target \(a_{\rm FR}=N=O(X)\). This compact-scale extension of the exact printed moving target is justified in the pinned comparison: all shifts, smooth partial-summation derivatives and original divisor costs remain at the same powers. The ordinary corrections (10)--(30), the zero-mode cancellation (32)--(33), and the reduction of the remaining \(\widetilde W_{\rm Err1}\) are retained. In the final retained term the primary \(d,d_1\le X^\epsilon\), \(d=(n_1,n_2)\), \(d_1\mid d^\infty\), have \(d=d_1=1\), since the actual supported long products are squarefree and all their prime factors exceed \(N^{.048-o(1)}\). Their discarded large gcd terms have already been paid by the original genuine shifted divisor estimates.

Thus in (37)--(38) the two long arguments, denoted \(m,n\) within this section's trilinear notation, have size \(T\), \((m,n)=1\), and \(m\equiv n\bmod r\) with \(1\le |r|\ll T/Q\). Every actual prime factor of a long argument exceeds \(r\), because \(\rho-\lambda\le .022\). In particular both are actual units to \(r\) and \(a_{\rm FR}\), after the source's separately paid target-prime removal. The phase after the primary reciprocity is \(e(\Theta h\bar m/n)\), with \(\Theta=a_{\rm FR}r\) up to its literal sign and \(0<|h|\le H=QX^\epsilon/U\). Its multiplier satisfies
\[
                   |\Theta|H/T^2\ll X^\epsilon.                \tag{3}
\]
The remaining \((q,a_{\rm FR})=1\), if not already separated, is the exact Möbius sum over \(v\mid a_{\rm FR}\), with \(q=(m-n)/r\). The condition \(v\mid q\) is \(m-n\equiv0\bmod |r|v\); detect it with its full mass-one additive character average. This costs at most \(\tau(a_{\rm FR})=X^{o(1)}\) after taking absolute values, and twists the two actual long arrays separately. No new factorization or target size reduction occurs.

Fix a reduced class \(j\bmod |r|\); both actual arguments are in this same class. The genuine cutoff requires \(|m-n|\asymp |r|Q\), so partition both \(T\)-scale intervals into literal adjacent intervals of length \(C|r|Q\). Each has only a fixed number of possible neighbors; there are \(O(T/(|r|Q))\) compatible pairs (with a fixed-constant interpretation when \(|r|Q\asymp T\)). The partial derivatives in primary (39) are now multiplied by the **local physical lengths** \(|r|Q,|r|Q,H\), not by \(T,T,H\). This removes its long-coordinate factors \(T/(|r|Q)\): the other factors \(HU/Q\) and \(|a_{\rm FR}|H/(TQ)\) are \(X^{O(\epsilon)}\). Local Abel or fixed compact Fourier gives the same soft cost, uniformly for actual subinterval prefixes. The resulting inner trilinear form has actual coefficient support
\[
 \mathcal M,\mathcal N\subset[T,2T]\cap\{v:v\equiv j\bmod |r|\},
 \quad\text{each inside a physical interval of length }O(|r|Q).
                                                               \tag{4}
\]
Changing either fixed dyadic constant is harmless. Each support is inside a complete progression with \(O(Q)\) points; the denominator coefficient retains its actual squarefree rough target-unit support. The numerator coefficient may be arbitrary inside its original progression; after Cauchy we will enlarge its support to the whole interval progression, not change its arithmetic size. The \(h\)-coefficient can be arbitrary on \(1\le h\le H\) on each sign, so we may use the upper \(H\) itself in the following optimization, without reducing the amplifier on the tiny \(h\)-prefixes. Each true \(h\) sign is treated separately.

## 2. A restricted amplified bound on the literal progressions

We give the actual argument in this special rough regime. Write \(A=H\) for the upper numerator length in this section (it is not the short Möbius function of the original p5 opening). Let \(E\) be an amplifier prime scale with
\[
 A\ll E,\qquad |r|\ll E,\qquad
 CE<N^{b_{\rm long}-o(1)},\qquad AE^3\ll Q,
\]
where \(b_{\rm long}\) is .048 or .056 as above, \(C\) any fixed constant needed in the complementary divisor bounds. These conditions will follow from the actual choice in §3. Take amp primes \(\ell\in[E,2E]\) with \((\ell,\Theta)=1\); there are \(\gg E/\log E\) even after deleting those dividing any fixed \(m\asymp T\). In (4) consider
\[
 B_{\rm tri}=\sum_{\substack{m,n\\(m,n)=1}}\alpha_m\beta_n
                 \sum_{1\le a\le A}\nu_a e(\Theta a\bar m/n).
\]
Inherit the elementary character amplifier in [Bettin--Chandee arXiv:1502.00769v1, (2.2)--(2.3)](https://arxiv.org/pdf/1502.00769v1) with their extra denominator \(b=1\). Cauchy in the actual numerator \(m\) and the positive principal-character amplifier give
\[
 |B_{\rm tri}|^2 \ll \|\alpha\|_2^2\,T E^{-2+o(1)}\,\mathscr D, \tag{5}
\]
where \(\mathscr D\) is the character-amplified positive second moment, expanded as
\[
 \sum_{\substack{m,n_1,n_2,\ell_1,\ell_2,a_1,a_2\\
     (m,\ell_1\ell_2 n_1n_2)=1\\
     \ell_1 n_1\equiv\ell_2 n_2\bmod m}}
 \beta_{n_1}\overline{\beta_{n_2}}\nu_{a_1}\overline{\nu_{a_2}}\,
 e\left(\Theta\left(a_1\bar m/n_1-a_2\bar m/n_2\right)\right).
                                                               \tag{6}
\]
Here m runs over its actual enlarged interval progression, and the two \(n_i\) retain their original true denominator support. The amp primes are disjoint from every prime in that support. We claim
\[
\begin{split}
 \mathscr D\ll &X^{O(\epsilon)+o(1)}\|\beta\|_2^2\|\nu\|_2^2\\
 &\quad\cdot\left\{E(A\sqrt T+Q)
       +A E^{7/2} Q^{1/2}T^{1/4}/|r|
       +A^{1/2}E Q\right\}.                                   \tag{7}
\end{split}
\]

**Ordinary inverse sums used below.** All applications are to literal integer progressions, not cardinality-rescaled moduli. In particular consider a variable \(v\) in its actual interval and a progression with step \(s\), with \((s,n_1)=1\), where \(n_1\) is an actual squarefree denominator. For modulus \(B n_1\), with \(B\) a product of at most two amp primes, the phase \(e(c\bar v/(Bn_1))\) is evaluated on its actual units. Remove from its phase denominator the factor \((B,c)\) (maintaining all original unit conditions); its remaining amp modulus \(B_1=B/(B,c)\) has primitive numerator there. Additional exclusions at amp primes absent from the phase denominator are elementary inclusion-exclusion on their actual progressions, with these added step factors still coprime to \(n_1\). After writing \(v=v_0+s t\), the true period is \(n_1 B_1/(s,B_1)\). On \(n_1\), ordinary CRT and Weil give \(\ll n_1^{1/2+o(1)}(k,c,n_1)^{1/2}\) for a complete \(k\)-frequency (with the harmless inverse unit from the step). On each amp prime power \(p^k\mid B_1\), \(k\le2\); if the step is a unit use classical complete Weil with primitive numerator, and if it is not then the reduced-period length is at most \(p^{k/2}\), so the trivial bound suffices. Thus the amp factor in every complete frequency is \(O(B_1^{1/2})\) up to divisor powers. For any nonzero centered dual frequency, completion and the true harmonic multiplicity give the bound \(O(E\sqrt T\,X^{o(1)})\) in total, since
\[
 \sum_{0<|k|\le \mathrm{period}/2}\frac{(k,c,n_1)^{1/2}}{|k|}
                 \ll X^{o(1)} .
\]
For the zero frequency, the genuine Ramanujan factor on squarefree \(n_1\) is bounded by \((c,n_1)\), while the amp factor divided by its actual period is at most one. On an interval with at most \(O(T)\) numerical progression terms this gives \(O((c,n_1))\) (we actually have \(O(Q)\)); the \(O(1)\) endpoint term is harmless. The same reasoning with \(B=1\) yields \(\sqrt T\) in place of \(E\sqrt T\). Smooth elementary reciprocity multipliers of total variation \(X^{O(\epsilon)}\) are removed by genuine prefix Abel. These estimates need no unverified saving for an arbitrary incomplete exponential sum on a sparse set.

**Amplifier diagonal.** If \(\ell_1n_1=\ell_2n_2\), true roughness implies \(\ell_1=\ell_2,\ n_1=n_2\). For \(a_1=a_2\) the actual m progression has \(O(Q)\) terms. Otherwise its true inverse modulus is \(n_1\), not \(\ell_1 n_1\); the nonzero difference \(|a_1-a_2|<A<N^{b_{\rm long}}\) is coprime to \(n_1\), as are \(\Theta,r,\ell_1\). The actual \((m,\ell_1)=1\) can be separated by one literal congruence exclusion (step remains a unit to \(n_1\)). The preceding incomplete inverse bound is \(O(\sqrt T X^{o(1)})\). Use \(2|xy|\le |x|^2+|y|^2\), or the \(a_i\)-norm, and sum the actual amp. This gives the first term of (7).

**Distinct amplifier primes, exact structural restrictions.** Off the diagonal set
\[
                   m d=\ell_1 n_1-\ell_2 n_2,\qquad
                     0<|d|\ll E .                             \tag{8}
\]
If \(n_1,n_2\) had a common prime, its true size \(>CE\) and the unit \(m\) condition would force it to divide the nonzero \(d\), impossible. Hence \((n_1,n_2)=1\), and \(d\) is coprime to both. In particular the usual extra common-denominator branch of the general amplified proof is absent here. For \(\ell_1\ne\ell_2\), reduction of (8) modulo either actual amp prime gives \((d,\ell_1\ell_2)=1\). Moreover all three actual \(m,n_1,n_2\) are congruent to the same unit j modulo r, so
\[
                       d\equiv\ell_1-\ell_2\bmod |r| .          \tag{9}
\]
Each true signed d interval therefore has \(O(E/|r|)\) choices, because \(E\gg |r|\). No fictitious independent uniformity is used.

Eliminate \(m\) in the phase:
\[
 -\Theta d\left(a_1\overline{\ell_2 n_2}/n_1+
                    a_2\overline{\ell_1 n_1}/n_2\right).
\]
Apply Cauchy in \(n_1,n_2,a_2\), so the squared distinct-amp contribution is at most \(\|\beta\|_2^4\|\nu\|_2^2\) times the positive sum of the squared remaining \((\ell_1,\ell_2,d,a_1)\) sum. In that positive sum keep \(n_1\) on its actual rough support and enlarge \(n_2\) to its actual interval progression. This is legitimate before expansion, as all extra \(n_2\) terms are nonnegative squares. Define the enlarged inner expression with the exact original arithmetic conditions in (8) and the corresponding \((m,n_i\ell_1\ell_2)=1\); equivalently retain \((n_2,n_1\ell_1\ell_2)=1\), the true d unit conditions and the congruences and intervals. All original \(n_2\) belong. The conditions on an enlarged \(n_2\), for fixed genuine \(n_1\) and the other inner labels after squaring, are still literal affine interval and residue conditions. In particular the original \(m\equiv j\bmod r\) is \(\ell_2 n_2\equiv\ell_1 n_1-dj\bmod |d r|\); with the primed condition this gives one true progression of step \(|r|[|d|,|d'|]\), if consistent. Its step is a unit to actual \(n_1\). Extra amp unit flags are kept as in the preceding completion. There is no need to keep a rough mask on enlarged \(n_2\).

**Nonzero determinant.** After expansion put
\[
 B=\ell_1\ell'_1,\quad C=\ell_2\ell'_2,\quad
 U=d a_1\ell'_2-d'a'_1\ell_2,\quad
 V=a_2(d\ell'_1-d'\ell_1),\quad \Delta=BU-CV .
\]
Use the literal reciprocity \(\overline{Bn_1}/n_2\equiv-\bar n_2/(Bn_1)+1/(Bn_1 n_2)\). The true residual inverse modulus is \(Bn_1\) and its numerator is \(\Theta(V-BU\bar C)\), with \(\bar C\) taken modulo \(n_1\); any lift works because of the factor B. This formula still holds if B and C share amp primes: the first fraction only used the inverse of C modulo the actual rough \(n_1\). Its gcd with \(n_1\) is exactly \((\Delta,n_1)\) since \(C,\Theta\) are units there. The remaining smooth phase is \(-\Theta V/(Bn_1n_2)\); its normalized derivatives are at most \(X^{O(\epsilon)}\) by \(|V|\ll AE^2\), \(B\asymp E^2\), and (3). Complete on the literal \(n_2\) progression just specified. The preceding inverse bound is
\[
                  X^{O(\epsilon)+o(1)}(E\sqrt T+(\Delta,n_1)).
\]
For \(\Delta\ne0\) we have \(|\Delta|\ll AE^3\ll Q\). For each actual divisor \(v\mid(\Delta,n_1)\) the unit \(r\) condition gives exactly \(O(Q/v+1)\ll Q/v\) numerical \(n_1\) in its actual interval progression. Hence summing the gcd costs \(QX^{o(1)}\), not a modulus-cardinality scaling assumption. The four amp primes have \(O(E^4)\) possible tuples; (9) gives \(O(E^2/r^2)\) actual \(d,d'\). With \(\sum_{a_1,a'_1}|\nu_{a_1}\nu_{a'_1}|\le A\|\nu\|_2^2\) and \(O(A)\) choices of \(a_2\), the entire nonzero determinant part of the positive expanded square is at most
\[
 X^{O(\epsilon)+o(1)}\|\nu\|_2^2 \,
                    A^2 Q E^7 T^{1/2}/r^2 .                   \tag{10}
\]

**Zero determinant.** The identity
\[
 \Delta=d\,\ell'_1\ell'_2(a_1\ell_1-a_2\ell_2)
       -d'\,\ell_1\ell_2(a'_1\ell'_1-a_2\ell'_2)
\]
forces \(\{\ell_1,\ell_2\}=\{\ell'_1,\ell'_2\}\), because reduction modulo each original amp prime, with its own d unit and \(1\le a_i\le A\ll E\), forces it to be one of the primed primes. If the oriented pairs are identical, \(\Delta=0\) is
\[
     d(a_1\ell_1-a_2\ell_2)=d'(a'_1\ell_1-a_2\ell_2).
\]
We have \(d'\equiv d\bmod\ell_1\). For \(d=d'\) one must have \(a_1=a'_1\); count the actual \(n_2\) progression as \(O(Q/|d|+1)\ll Q/|d|\), since \(|d|\ll E\ll Q\). Its sum over d is harmonic. For \(d'\ne d\), write \(d'=d+k\ell_1\) with bounded nonzero integer k. Then
\[
     (a_1-a'_1)d=k(a'_1\ell_1-a_2\ell_2)\ne0 .
\]
At fixed \(a'_1,a_2,k\), the actual divisor count gives \(X^{o(1)}\) choices of \(a_1,d\), and the symmetric bound holds at fixed \(a_1,a_2,k\). Apply \(2|\nu_{a_1}\nu_{a'_1}|\le|\nu_{a_1}|^2+|\nu_{a'_1}|^2\). With the two actual \(O(Q)\) long progressions, this part, including its genuine repeated d diagonal, costs \(\ll X^{o(1)}\|\nu\|_2^2 A E^2 Q^2\).

For the reversed pair \(B=C=\ell_1\ell_2\) and \(\Delta=0\) imply \(U=V\). The inverse phase reduces exactly to modulus B, with numerator a unit there: modulo \(\ell_1\) or \(\ell_2\) the actual V is a product of \(a_2,d\) or \(d'\), and the other amp prime, all units. The factor \(\Theta\) and actual \(n_1\) are also units. Both d and \(d'\), and r, are coprime to B; the progression step is thus a unit to B. Keep any \((n_2,n_1)=1\) by actual divisor inclusion-exclusion; these step factors are also units to B. The complete nonzero terms cost \(E X^{o(1)}\); the actual zero mode is \(O(Q/(B[|d|,|d'|]))\), since the genuine Ramanujan sum of a unit modulo the squarefree B has absolute value one. Endpoint floors are absorbed by E. Thus the entire reversed-pair part costs
\[
 \ll X^{O(\epsilon)+o(1)}\|\nu\|_2^2 A^2
           \{Q E^5/r^2+Q^2\},
\]
using the true reciprocal lcm sum \(\sum_{d,d'\le CE}1/[d,d']\ll(\log X)^3\). Its first term is absorbed in (10) and its second in \(A E^2 Q^2\), as \(A\ll E\). This proves the two distinct-amp terms of (7) after square root.

**Repeated amp primes off the original diagonal.** If \(\ell_1=\ell_2=\ell\), (8) and \((m,\ell)=1\) give \(d=\ell e\), \(0<|e|\ll1\), \(m e=n_1-n_2\). In fact \(r\mid e\), so this part occurs only for bounded r. For each fixed actual \(\ell,e\), Cauchy in \(n_1,n_2,a_2\) as above leaves just the \(a_1,a'_1\) phase difference with numerator \(\Theta e(a_1-a'_1)\) modulo \(n_1\). All true \(m\) intervals and congruences and its amp unit condition remain affine interval/residue tests on \(n_2\), with step coprime to \(n_1\) (for \((m,\ell)=1\) subtract its one real divisible progression). The diagonal costs \(A Q^2\|\nu\|_2^2\); nonzero differences cost \(A^2 Q\sqrt T\|\nu\|_2^2 X^{o(1)}\) since \(|e(a_1-a'_1)|\ll A\) is below the genuine least prime of \(n_1\). Upon the same Cauchy square root and summing \(O(E)\) amps and bounded e, this is absorbed in (7) for bounded r. This proves (7) in all actual cases.

## 3. Optimization and the complete absolute FR discrepancy

By (5)--(7) (using \(A\ge1\)),
\[
 |B_{\rm tri}|^2\ll X^{O(\epsilon)+o(1)}
  \|\alpha\|_2^2\|\beta\|_2^2\|\nu\|_2^2
  \left\{AT^{3/2}/E+
     A^{1/2}TQ/E+
     AE^{3/2}Q^{1/2}T^{5/4}/|r|\right\}.
\]
The first term is smaller than the second, since \(A^{1/2}T^{1/2}\ll Q\) in (1). Put \(\sigma=Q/T\) and choose
\[
 E=\min\{X^{e_0},\ A^{-1/5}T^{1/10}\sigma^{1/5}|r|^{2/5}\}.
\]
A real scale with fixed dyadic constants suffices. Here \(A=H=QX^\epsilon/U\), which has exponent at most .037 plus the chosen soft reserve. The adaptive scale before the cap has exponent between \( .2-.3\rho+O(\epsilon)\) and \( .2+.1\rho-.4\lambda+O(\epsilon)\); thus it is at least .0437 before soft losses, at most .0525, and is strictly above both A and \(|r|\). Its capped scale stays strictly below the true least prime exponent. Also \(AE^3\ll Q\) with fixed reserve. All genuine hypotheses of the proof of (7) are therefore checked; in particular the second option \(e_0=.055\) is uncapped in (1).

The optimized trilinear bound is
\[
 |B_{\rm tri}|\ll X^{O(\epsilon)+o(1)}
 \|\alpha\|\,\|\beta\|\,\|\nu\|
 \left\{ A^{7/20}T^{19/20}\sigma^{2/5}|r|^{-1/5}
          +A^{1/4}(TQ)^{1/2}X^{-e_0/2}\right\}.               \tag{11}
\]
The two terms are the adaptive and capped bounds, respectively; taking their sum is harmless.

For each true compatible interval pair and each actual j modulo r in §1, the three norms cost \(Q\sqrt H X^{o(1)}\). There are \(O(|r|)\) classes and \(O(T/(|r|Q))\) pairs, so summing their norm factor costs \(T\sqrt H X^{o(1)}\) at each r. The primary exterior prefactor in (36) is \(U/Q\); the local Abel did not incur the original global \(T^2/(rQ)^2\). Sum the first bound of (11) over \(1\le |r|\ll T/Q\) by the true \(r^{-1/5}\) harmonic, and the other by the true number of r. After outer Cauchy \(UQ\) and division by \(X^2=U^2T^2\), the two relative **squared discrepancy** powers are exactly
\[
  X^{-17/20}Q^{9/20}T^{6/5},\qquad
  X^{-3/4} T^{5/4}Q^{1/4}X^{-e_0/2}.
\]
For the first, directly \(T^{-2}(T/Q)^{4/5}
 T H^{17/20}T^{19/20}(Q/T)^{2/5}
 =X^{-17/20}Q^{9/20}T^{6/5}\).
For the cap use \(T^{-2}(T/Q) T H^{3/4}(TQ)^{1/2}X^{-e_0/2}\).
Their strict walls are precisely (1). The other genuine FR relative errors have the power bounds \(1/U,\ Q/U^2,\ T^{1/2}/U,\ Q/T\) up to the original soft losses. All save in this domain. In particular one retains the original arbitrary-log SW main cancellation of (32)--(33) **separately** from these power errors, not multiplied by a new fixed \(X^\epsilon\) factor. This replaces only the original last trilinear error, with its older exponent restriction removed, and proves (2).

For \(e_0=.047\), for example, an actual long angle band \(\rho\in[.518550,.518650]\) and modulus exponent \(\lambda\in[.499800,.500100]\) lies in (1) with minimum cap-wall numerator reserve \(3.094-5(.518650)-.500100=.000650\), and the other wall has larger reserve. For the true .056-rough long group use \(\rho\in[.520450,.520550]\) and \(\lambda\in[.499800,.500100]\), giving \(17-24(.520550)-9(.500100)=.005900\). These particular bands are deeper-gap than the narrow near-long-shell comparisons; they illustrate the scope, without claiming to dominate the separate stronger spectral FR method.

## 4. A genuinely prime-weighted selected strip of the short cofactor score

On a true \(z\)-rough squarefree target-unit row \(n\), \(z=N^{1/(\log\log N)^3}\), the signed cofactor word has literal terms
\[
 \sum_{\substack{n=p k,\ p\ \mathrm{prime},\ k>1}}
  \frac{\log p}{\log n}\sum_{\substack{c\mid k\\c\le N^\xi}}\mu_z(c).
\]
In the first explicit band above retain real prime exponents in
\([.499840,.500040]\), and choose \(\xi+\omega<.000020\) with positive reserve for the true \(h\)-rough trials \(f_h\le N^\omega\). The short labels and true trial produce actual numerical modulus \(q=p c f_h\), in the displayed \(\lambda\)-domain. In the second example use the analogous same p-band with the extra genuine fixed least-prime .056 floor of the long source group. In both cases the opposite original \(Z\) source has its actual long group in the indicated band: choose an actual proper prime subset/complement and finite priority based solely on the opposite tuple. True grouped SW, positive-width comparison, raw/empirical actual source/angular and radial collars, and shifted divisor clipping are those of the pinned classical FR comparison; the only new input is the valid absolute (2). In particular the prime coefficient supported on this actual p is allowed inside the divisor-power modulus multiplicity of the **absolute** estimate. No signed-unweighted ABL assertion is being used for it.

Write \(n=p c h\), with the genuine \(h\)-rough flag enforced by the adjacent trials and restored before signed cancellation. The actual \(h\) has a fixed positive-power scale for every c in its whole short prefix. Freeze actual p, real n,m, the right source tuple, and the actual trial label in the restored empirical principal. The chosen true p-band and opposite group priority never inspect c. The complete blocked unit-inclusive \(\mu_z(c)/\varphi(c)\) prefix gives the same arbitrary-log saving as in the pinned ordinary short return (all surrounding genuine harmonics have fixed log power; extra rough empirical contacts cost their true reciprocal tail). Consequently this entire actual selected large-prime cofactor strip is \(o(M)\). This result pays neither general giant primes nor the true exterior sign of the full cofactor score. No whole original \(PZ\), \(D\), or Goldbach sign is asserted.