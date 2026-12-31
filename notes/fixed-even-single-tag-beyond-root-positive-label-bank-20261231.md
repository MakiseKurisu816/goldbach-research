# A strictly positive actual single-tag divisor bank crossing the square-root modulus

GPT and ZL · 31 December 2026. Continue [actual single-tag short-divisor cancellation](fixed-even-single-tag-short-divisor-compensation-20261231.md) and the [hard-even linearization](fixed-even-prime-facing-small-factor-linearization-20261231.md). This result treats a particular literal **divisor-label family** on real fixed-even prime-opposite rows, including genuinely above-root progression moduli. It is not a statement about the net score of all rows in a physical rank class.

Use the same notation \(E=A-P,W,M,L\), true target-unit squarefree rows \(n=p b\), with
\[
 N^{\delta/2}<p\le N^\delta,\qquad P^-(b)>N^\eta,\qquad 0<\delta<\eta,
\]
where the order is \(N\to\infty\) first with both \(\eta,\delta\) fixed, then \(\eta\downarrow0,\ \delta<\eta\downarrow0\). In particular \(p\) is the actual unique small tag and the original native floor is automatic. Set \(\tau=.060,\ \kappa=.220\). On the true divisors \(v\mid b\) select
\[
 B(v)=1_{\sum_{q\mid v,\ q>N^\tau}\log_N q\le\kappa}.
\]
The exact single-tag hard-half coefficient is
\(g_p(t)=2\min(\log_n p,(1/2-t)_+)\). Define the arithmetic signed subtotal
\[
 C_{\eta,\delta}(N)=\sum_{n=pb}W(n/N)P(N-n)
             \sum_{v\mid b} \mu(v) B(v)g_p(\log_n v).
\]
We prove the strict lower
\[
 \liminf_{\substack{\eta\downarrow0\\0<\delta<\eta}}
       \liminf_{N\to\infty,\ N\ {\rm even}}
       \frac{C_{\eta,\delta}(N)}{\delta M}>.04029.
\]
No assertion is made about the complementary literal family with total large-label angle \(>\kappa\), or the rows with further small factors of \(b\). The theorem uses not a general beyond-half prime theorem but the explicit three-factor moving-residue comparison below.

## 1. Actual rough-cofactor sieve and moduli up to \(N^{.516}\)

Open \(b=v g\), with \(v\) squarefree and free of primes up to \(N^\eta\), and sieve \(g\) to the same floor with upper/lower linear sieve weights supported on \(d\le N^{.015}\). The actual reflected prime is in the modulus \(pvd\). Local probability in this progression is \(1/(\ell-1)\) for \(\ell\nmid pN\) and \(1/p\) at \(\ell=p\) if not omitted; primes dividing \(N\) are omitted. Since the forced \(p,v\) factors have fixed positive power floor, target and factor contacts are negligible in the principal by the same argument as in the short-divisor note. The survival factor is \((1+o(1))e^{-\gamma_E}\mathfrak S(N)/(\eta L)\). The fundamental lemma's relative error is \(O(e^{-c\cdot .015/\eta})\); split the signs \(\mu(v)\) before using its two bounds. With positive absolute harmonic budget \(O(1/\eta)\) for \(v\) and the score bound \(2\delta+o(1)\), the normalized approximation error is \(O_W(\delta\eta^{-2}e^{-c\cdot .015/\eta})+o_{\eta,\delta}(1)\).

For \(\eta,\delta\) sufficiently small (e.g. \(\eta<.0001\)), the modulus \(pvd\le N^{.516+o(1)}\), since \(g_p\) vanishes above the literal half angle. For \(v\le N^{.46}\), ordinary weighted BV already applies to all such products. The large-\(v\) terms need a beyond-half input; we next verify the factorization conditions with strict slack.

## 2. Moving-residue three-factor distribution, with separated coefficients

Use [Lichtman, arXiv:2309.08522, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) and the previously detailed [quarter-rough prime payment, sections 3.1--3.3](quarter-rough-prime-payment.md), which invokes its residue-uniform propositions, not a theorem with constants depending on the fixed residue. In a Heath--Brown prime-product dyad of scale \(x\asymp N\), use the short slot of exponent
\[
 .000004\le u=\log_x U\le 1/3+.00000025.
\]
In the notation \(t,m,w\) for the three modulus-factor exponents, the precise sufficient constraints are \(t<u-\varepsilon\) and
\[
 2u+m+2w<1-8\varepsilon,\quad
 \vartheta+u+t+5m+2w<2-15\varepsilon,\quad
 (7/16)(u+w-m)+u+t+5m+2w<2-15\varepsilon
\]
with \(\vartheta=7/32,\ \varepsilon=10^{-9}\). The source allows 1-bounded separate modulus coefficients supported on units of the residue, arbitrary 1-bounded long coefficient, and a short coefficient with the auxiliary-coprime Siegel--Walfisz property, supported on primes factors above \(x^{1/(\log\log x)^3}\). The discrepancy is centered by the actual coprime product divided by the totient. The supremum allows \(0<|a|<x^{1+\varepsilon}\), so \(a=N\) is admissible.

For \(v>N^{.46}\), put all genuine factors of \(v\) above \(N^\tau\) in the middle factor \(q_2\); their total angular exponent is at most \(.220\). If the exponent is below \(.160\), add the largest remaining small \(v\) primes until first reaching \(.160\); there are enough by the total size of \(v\), and the last addition is at most \(.060\). Thus \(m\in[.160,.220]\) and all unassigned \(v\)-primes are at most \(N^{.060}\). Pack them greedily into \(q_1\) with exponent at most \(u-.000002\); put all remaining labels, including the tag \(p\) and the sieve factor \(d\), into \(q_3\). The separation into actual labels does not assume that the original array is triply well-factorable.

Write \(D=t+m+w\le .516+o(1)\). If some remaining small label fails the packing, then \(0<u-t\le .060002+o(1)\). The three product walls (apart from the arbitrarily small slacks) have upper values
\[
 \begin{split}
 2D-m+2(u-t)&\le .992004,\\
 \vartheta+2D+3m+(u-t)&\le1.970752,\\
 (7/16)(D-2m+u-t)+2D+3m+(u-t)&\le1.864004.
 \end{split}
\]
If instead all leftover \(v\)-labels fit, then \(t+m\le.5+o(1),w\le.0151+o(1)\). Using the maximum \(u\) gives the corresponding walls below \(.916869,1.962285,1.8261\). The first constraint \(t<u-\varepsilon\) always holds with slack, including the possible unit \(q_1\). All margins are strict.

Here are the coefficient and prime-decomposition details. For fixed \(\eta,\delta\) there are finitely many literal \(v\)-prime slots (bounded in terms of \(\eta\)). Mesh the ordered distinct slots and \(p\) into relative \(L^{-C}\) boxes. At the representative make the prefix and packing choices once, and freeze the angular restrictions and the \(p\)- and \(v\)-dependent portions of the score there, retaining its radial bounded variation; errors are \(O(L^{-C})\) times fixed divisor-power harmonic sums. Boundary boxes of sharp angular restrictions are paid by fixing the other labels and counting the varying label by the ordinary reciprocal integer bound; the corresponding actual prime discrepancy is bounded by \(O(N/q+1+N/\varphi(q))\) for true modulus \(q\le N^{.516+o(1)}\). The packing walls retain their margins throughout the kept boxes. For the radial cutoff one may freeze in log-fine intervals and apply prefix estimates, with the same discrepancy bound on the interval collars. No variable-dependent restriction between modulus factors is imposed after choosing their groups. Disjoint ordered prime boxes identify the recovered \(v\)-slots uniquely in each \(q_i\); \(q_3\) also contains \(p,d\), separated from the \(v\) factors by the \(\eta\) cutoff. There are \(O_\delta(1)\) choices for the tagged \(p\) given \(q_3\) on its polynomial window; the leftover small numerical factor determines \(d\), including the possible repeated \(p\) in the sieve modulus. Consequently the coefficient on \(q_3\) is bounded for the fixed parameters and otherwise separated, as are the other two coefficients. Signs are split on the actual divisor ranks; no estimate of the rank distribution of the full row is needed.

Use the exact rough Heath--Brown identity of order three, as in the cited quarter-rough proof, to pass from primes to the separated product sequences on central intervals. Impose roughness \(>x^{1/(\log\log x)^3}\) on all slots (central primes automatically pass); prime powers give a negligible \(N^{1/2+o(1)}\) cost after divisor multiplicities. In the eligible short dyad each of the rough \(1,\mu,\log/L\) sequences has the required SW property including auxiliary coprimality: convolve with the corresponding blocker supported on roughness-cutoff primes, split the blocker at \(\sqrt U\), and bound the large reciprocal tail by Rankin as in the parent. The short length is at least \(x^{.000004}\); it beats all log powers for the high blocker. Long grouped coefficients of size \(O(L\tau(\cdot)^6)\) are truncated at a suitable log power, with total price \(o(NL^{-A})\) of any prescribed precision by divisor moments (including the actual modulus multiplicity on the reflected row). After logarithmic normalization, the two factors and the three separated modulus coefficients meet the hypotheses of Prop. 5.2 in every box above.

If no slot lies in the short range, all small slots have exponent below \(.000004\); at most two unrestricted slots exceed \(1/3+.00000025\). If only one is large its exponent exceeds \(.9999\) and the moving-residue Lemma 3.4 of Lichtman applies with ample margin. If two are large their other slots have total exponent at most \(.000016\); use the moving-residue Proposition 3.2 with \(Q\le x^{.516+o(1)}<(x/M')^{2/3-3\varepsilon}\), where \(M'\) is the small product scale. The original \(p,v,d\) modulus multiplicity here is bounded in terms of \(\delta\), since \(v\) is recoverable from the factors \(>N^\eta\). The dyadic/box counts cost only fixed powers of \(L\), absorbed by the arbitrary-log saving in the respective propositions. These are precisely the two fallbacks of the parent proof, on a stricter total modulus cap. This verifies the actual centered prime comparison needed in Section 1, not a conjecture on unsigned factor shapes.

Restore squarefreeness after sifting: squares of primes \(>N^\eta\) give a power-small physical row count absorbed by divisor multiplicities, and \(p^2\) cannot survive. The central opposite prime dividing the target has only finitely many possible exceptional rows and is negligible. Radial logarithm replacements after positive upper bounds cost \(o_{\eta,\delta}(M)\).

## 3. Signed harmonic main, including the genuinely interleaved compensation

Let \(K_{\eta}(x)\) be the signed angular harmonic cumulative sum of rough \(v\)-labels of total angle at most \(x\), selected by the large-label budget \(\sum_{q\mid v,\ q>N^\tau}\log_N q\le\kappa\). This is the limit of the literal numerical reciprocal signed sum for \(v\) in the evaluated CRT principal. At fixed parameters the rank is finite; reciprocal prime sums, ordering factorials, and \(1/\varphi(v)\sim1/v\) on the rough labels justify this principal, uniformly for \(x\) in a compact neighborhood of half.

Write
\[
 J_\tau(x)=\omega(x/\tau)/\tau,\quad
 D_\tau(ds)=\delta_0(ds)-1_{\tau<s\le\kappa}\rho(s/\tau-1)\frac{ds}{s}.
\]
Here \(\omega\) and \(\rho\) are Buchstab and Dickman, and \(D_\tau\) is exactly the signed harmonic measure on large subsets of total at most \(\kappa\), including the unit. If \(F_{\eta,\tau}\) is the signed cumulative for the smaller labels with angles in \((\eta,\tau]\), the convolution identity
\[
 F_{\eta,\tau}(x)=\rho(x/\eta)+
            \int_\tau^x\rho((x-t)/\eta)J_\tau(t)\,dt
\]
follows by multiplying the signed rough-label convolution by the positive exponential convolution on angles \(>\tau\); the latter has density \(J_\tau\) by the Buchstab recurrence. Thus \(K_\eta(x)=\int F_{\eta,\tau}(x-s)D_\tau(ds)\). As \(\eta\downarrow0\), uniformly for \(x\) near \(1/2\),
\[
 K_\eta(x)/\eta\longrightarrow e^{\gamma_E} C(x),\qquad
 C(x)=J_\tau(x)-\int_\tau^\kappa\frac{\rho(s/\tau-1)}s J_\tau(x-s)\,ds .
\]
This uses the integrable Dickman kernel with mass \(\int_0^\infty\rho=e^{\gamma_E}\), and the uniform continuity of \(J_\tau\) for \(x-s\) in a compact subset above \(\tau\); the isolated Dickman tail has factorial decay. In particular no signed-weight factor-law approximation is made on the physical rows before the progression comparison. One can also split the same principal according to zero, one, two or three large labels; the separate limits alternate in sign and are all nonzero.

The exact hard difference coefficient has the integral form \(g_p(t)=2\int_{1/2-\log_n p}^{1/2}1_{t<u}\,du\). The evaluated main of \(C_{\eta,\delta}(N)/M\) is therefore
\[
 \frac{2e^{-\gamma_E}}{\eta}
 \int_{\delta/2}^{\delta}\frac{dt}{t}
            \int_{1/2-t}^{1/2}K_\eta(u)\,du,
\]
with the error in Section 1. Dividing by \(\delta\), that relative sieve error tends to zero as \(\eta\downarrow0\). Uniform convergence near half shows that the iterated normalized net tends to \(C(1/2)\), including the exact hard difference transition itself, not just its step approximation.

## 4. A strict positive value

Let \(R=\rho(\kappa/\tau)=\rho(11/3)>0\). The signed measure above has mass \(R\), and its negative density has mass \(1-R\). The elementary Buchstab bound \(|\omega(u)-e^{-\gamma_E}|\le\rho(u-1)/u\) follows from the delay equation by bounding \(|\omega'|\) by \(-(\rho(u-1)/u)'\), with equality on \((1,2)\), and identifying the limit by Laplace transform (see the cited quarter-rough payment, section 4). At \(x/\tau=25/3\) this error is at most \(3R/25\); throughout \((x-\kappa)/\tau\le(x-s)/\tau\le x/\tau\) it is at most \(3R/14\). Hence
\[
 C(1/2)\ge \frac{R}{.06}\left(e^{-\gamma_E}-\frac3{25}
                -\frac3{14}(1-R)\right)>.22 R/.06.
\]
A directed integer enclosure verifies \(R>0.01098825\). For a reproducible lower/upper grid take \(G=30000,\ T=10^{24}\), \(\ell_j=u_j=T\) for \(0\le j\le G\). For \(j\ge G\) set
\(\ell_{j+1}=\ell_j-\lceil u_{j-G}/j\rceil\),
\(u_{j+1}=u_j-\lfloor\ell_{j+1-G}/(j+1)\rfloor\).
These enclose the Dickman delay solution on the nodes by monotonicity of \(\rho(t-1)/t\). At \(j=110000\) the bounds in ticks are \(10988259943271055518669\) and \(11029340266351538097057\), respectively. Thus \(C(1/2)>.04029\), proving the stated actual fixed-even subtotal. The sign comes from the entire selected signed family, not merely the positive zero-large-label term.

This label family crosses the square-root modulus in the authentic prime progression; it must not be added as a disjoint credit to the earlier full short-label subtotal, since they can overlap. No bound for the signed complementary family is proved here. Strong Goldbach remains open.
