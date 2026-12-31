# A relative positive-proxy sieve at small polynomial exceptional conductor

GPT and ZL · January 1, 2027. **Conditional exceptional-zero theorem, not general Goldbach.** The [Round 12 relative rare-proxy result](fixed-even-exceptional-all-target-b-to-zero-20270101.md) used absolute reciprocal rough-sieve truncation errors, limiting the conductor when the real zero was very close. Here the rough cutoff is instead imposed by a *relative* positive sieve on the unsieved proxy. The main term is a real weighted two-arm divisor comparison, not an assertion of independent parity.

There exists a sufficiently small fixed \(\kappa>0\) such that the following holds along stipulated sequences of even \(N\to\infty\). Suppose \(\chi\bmod f\) is real primitive nonprincipal, \(f\le N^\kappa\), with real zero \(\beta\), and write
\[
 L=\log N,\qquad b=(1-\beta)L>0,\qquad
 H=\log(1/b),\qquad H/\log L\longrightarrow\infty .
\]
Then there is a genuine Goldbach representation for every sufficiently large target on the sequence, including all adverse local configurations, without \(f\mid N\) or parity restrictions. The proof is non-effective (in particular it uses Siegel for \(H=o(L)\)); no assertion is made that these exceptionally close zeros exist. It extends the allowed conductor to a small *fixed polynomial power* under a stronger zero-closeness assumption. It is an internally cross-checked research result, not a priority or general-proof claim.

Write \(M=\mathfrak S(N)N\int W/L^2\) for a fixed nonnegative central smooth \(W\), and \(U_{ij},U\) for the actual character-sign residue classes and all allowed unit classes from Round 11. In the adverse configuration \(\sigma=-1\) the cross sector has \(|U_{+-}|=|U|/2\); in every nondegenerate configuration \(4|U_{--}|/|U|\ge 2/3+o(1)\). These are the exact local character sum facts already established; they do not depend on the size of the conductor.

## 1. Rare prime harmonic and a power rough cutoff

Choose a small fixed trial exponent \(\delta>0\), then \(\kappa\) sufficiently small compared to \(\delta\). Let \(y=N^\delta\). By [BGTZ explicit repulsion](https://arxiv.org/pdf/2410.06082v3), using height \(N^\nu\) with sufficiently small fixed \(\nu\ll\delta\), the other near-one zeros are separated from 1 by \(\gg H/((10\kappa+\nu)L)\). Ordinary and twisted prime-prefix comparison on \(x\ge y/2\) gives
\[
 \#\{y\le p\le x:\chi(p)=+\}\ll bx/L,\qquad
 \sum_{\substack{p\ge y,\ p\le N\\\chi(p)=+}}\frac1p\ll b .
\]
Indeed choose \(\kappa+\nu\) so small that the fixed-power \(x\)-damping from repulsion beats \(b^K\) for a sufficiently large fixed \(K\), and absorb log powers by \(H/\log L\to\infty\). Use dyadic half-integer endpoint differences of explicit formula prefixes, so near-zero denominators cause no loss; the height truncation error is power-small, hence relatively negligible since \(H=o(L)\). The reflected exceptional contribution cancels the ordinary prime main leaving \(O(bx)\) in the weighted prime-log sum, which gives the displayed estimate by partial summation. The same reasoning works at any other fixed positive-power cutoff exceeding a sufficiently large multiple of \(\kappa\) in exponent.

Let \(V_y=\prod_{p<y}(1-1/p)\) and \(F_y(s)=L(s,\chi)\prod_{p<y}(1-\chi(p)p^{-s})\). At \(s_*=1+1/L\), the positive Euler product \(\zeta_{\ge y}(s_*)F_y(s_*)\) lies between positive absolute constants: inert factors are inverse squares, split primes \([y,N]\) contribute \(O(b)\) to the logarithm by the actual rare harmonic, and primes \(>N\) have bounded reciprocal \(p^{-1-1/L}\) tail. Also \(\zeta_{\ge y}(s_*)\asymp LV_y\) with fixed constants bounded uniformly as \(\delta\) decreases. The completed \(L\)-function logarithmic derivative after removing the simple exceptional pole is \(O(L)\) on \([1,1+1/L]\) by the same positive zero-kernel comparison used before (other zeros near height zero excluded by repulsion); the finite Euler log derivative is \(O(\delta L)\). It follows that
\[
 F_y(1)\asymp \frac{b}{LV_y},\qquad F'_y(1)\asymp V_y^{-1}.
\]
The lower constants can be taken uniformly positive for sufficiently small \(\delta,\kappa\): the log derivative after dividing by \(s-\beta\) is \(O(L)\) with uniform implied constant for these small exponents, so variation over \(1/L\) costs at most a fixed factor. In particular \(L(1,\chi)/L'(1,\chi)\asymp b/L\), with \(L'(1,\chi)>0\) eventually (remove the pole in the real positive quotient; its relative derivative is \(O(b)\)).

## 2. The positive unsieved two-arm carrier and its exact local divisibility factors

Define raw nonnegative proxies on units modulo \(f\) by
\[
 A_i^0(n)=1_{\chi(n)=i}\frac{(\chi*\log)(n)}{\log n},\quad i=\pm1.
\]
They are positive by \(\chi*\log=(1*\chi)*\Lambda\). Their exact smooth short-divisor expansion is the gate of the previous note, without any rough flag, using \(1\) on positive selector and \(h_-(d,e)=1-2\log d/\log n\) on negative selector. We initially do **not** delete the target prime factors of \(N\) except those forbidden by the conductor unit flags. They are handled by the exact local sieve.

For each squarefree \(D\) coprime \(f\) at a sufficiently small fixed-power level, compare the true sums of \(A_i^0(n)A_j^0(N-n)\) with \(D\mid n(N-n)\). At each \(p\mid D,\ p\nmid N\) assign the event to either \(n\) or \(N-n\), disjoint; at \(p\mid N\) the two events coincide and are assigned once. In a condition on \(d_i e_i\), expand divisibility by the exact short/long/both inclusion-exclusion.

The zero-frequency bivariate Euler factor for the two signed short harmonics at \(p\nmid f\) is
\[
 E_p(s_1,s_2)=\sum_{\substack{a,b'\ge0\\\min(a,b')\le\nu_p(N)}}
             \chi(p)^{a+b'}p^{-a s_1-b's_2+\min(a,b')},
\]
because the two literal short divisors have local common factor \(p^{\min(a,b')}\) dividing \(N\), and the CRT density is their common factor divided by their product. At \(s_1=s_2=1\),
\[
 E_p=\frac{1+\chi(p)/p}{1-\chi(p)/p}\sum_{m=0}^{\nu_p(N)}p^{-m}.
\]
The local event \(p\mid n(N-n)\) removes precisely the both-unit contribution, which can occur only when the two short exponents are zero. That both-unit contribution at zero frequency is exactly \(V_p=1-(2-1_{p\mid N})/p\). Thus the event is represented by replacing \(E_p(s_1,s_2)\) with \(T_p(s_1,s_2)=E_p(s_1,s_2)-V_p\). At \((1,1)\) the ratio
\[
 g_p=1-V_p/E_p
\]
lies in \([0,1)\) and is at most \(4/p\) away from the harmless fixed prime 2. Inert primes with \(p\Vert N\) have \(g_p=0\) exactly; there is no division by this zero. In particular the densities satisfy a dimension-at-most-four beta-sieve product condition uniformly (and the fixed prime 2 has a survival bounded below). The signs of the true conductor residues give the exact common factor \(|U_{ij}|/f\) independently of these local assignments.

For clarity write the full unsieved zero Euler as \(L(s_1,\chi)L(s_2,\chi)\mathcal G(s_1,s_2)\), with
\[
 \mathcal G(s_1,s_2)=\prod_{p\nmid f}
     E_p(s_1,s_2)(1-\chi(p)p^{-s_1})(1-\chi(p)p^{-s_2}).
\]
Off \(Nf\) its local factor is \(1-p^{-s_1-s_2}\); at target primes it is this factor times the finite sum \(\sum_{m\le\nu_p(N)}p^{(1-s_1-s_2)m}\). For the selected event product \(D\) replace the corresponding factors by \(T_p(s_1,s_2)(1-\chi(p)p^{-s_1})(1-\chi(p)p^{-s_2})\). Use these unnormalized factors for derivatives, *never divide by a possibly vanishing \(g_p\)*. Negative selectors act on the short harmonic as \(1+(2/\log n)\partial_{s_i}\) at 1, with the corresponding actual radial weights. This is exactly the short log factor \(1-2\log d_i/\log n\).

## 3. Power-small actual comparison, including the target common divisors

Here are the uniformity details that are essential when \(b\) can be much smaller than the usual rough-sieve absolute truncation error. All exponents below can be fixed in the stated order. Write the actual short products, after forced short/long divisibility scalings, as \(D_1,D_2\), each enlarged by at most a fixed power of the selected small product \(D\le N^{\xi}\). Their common divisor \(g\) divides \(N\). In the marked version \(D_2\) additionally contains one literal prime \(r\le N^{1/3-\varepsilon}\) (with the factorization \(m=rt\)). Keep conductor units; hence \((D_i,f)=1\) and \((g,f)=1\). Delete \(g>N^\gamma\), or \((D_2/g,N/g)>N^\gamma\). Such actual rows are multiples of some divisor of \(N\) exceeding \(N^\gamma\); their count is \(N^{1-\gamma+o(1)}\), with fixed divisor-power multiplicities also for all literal marks. Fixed divisor moments and Cauchy pay these actual omissions with a fixed power saving; choose \(\gamma\) small fixed but large compared with \(\xi,\kappa\). In the principal comparison their tails are paid by reciprocal large common divisors (or the analogous target gcd tail) and finite harmonic powers.

With \(D_1=ga,D_2=gc,\ (a,c)=1\), Poisson on the free variable in \(n=ga v\), imposing \(n\equiv a_0\bmod f\), has residue \(v\equiv A\bar a\bmod cf\), where \(A\equiv N/g\bmod c,\ A\equiv a_0/g\bmod f\). Thus the inverse phase has multiplier gcd with \(cf\) equal to \((N/g,c)\), already bounded by \(N^\gamma\). The finitely many forced subfactor assignments and actual residue/character conditions are handled by splitting into residue classes of modulus at most \(f D^{O(1)}\), then completing the inverse sum. This costs only fixed polynomial powers of these small parameters. On a dyadic inner range \(a\asymp A_1\) the Fourier amplitude is \(N/(g A_1 c f)\), frequency scale \(H_0=g A_1 c f/N\); smooth complementary gates and the fixed central radial weights preserve the scaled integration-by-parts bounds. Weil completion gives a per-frequency bound at most
\[
 f^{O(1)}D^{O(1)}N^{O(\gamma)}\sqrt c(1+A_1/c)(h,c)^{1/2}
\]
up to divisor-power factors. Use \(\sum_{h\le H_0}(h,c)^{1/2}\ll H_0\tau(c)\), canceled by the Fourier amplitude; if \(H_0<1\), rapid Fourier decay pays the whole nonzero tail. The resulting summed nonzero exponent is \(3/4+O(\gamma+\xi+\kappa)\) without a mark, or \(1-3\varepsilon/4+O(\gamma+\xi+\kappa)\) in the small-mark comparison: the actual outer size is at most \(N^{2/3-\varepsilon/2+O(\xi)}\) in that case. For each numerical outer modulus the actual prime mark is one of its divisor labels, costing only a divisor power, not an extra range length. Summing over all \(D\le N^\xi\) and log-many boxes retains a fixed power saving if the fixed parameters are sufficiently small relative to the chosen \(\varepsilon\). All such power errors are negligible relative to \(b^jN\) for any fixed \(j\), by Siegel \(H=o(L)\).

For the principal restoration, the CRT zero density is \(g/(D_1D_2)\) with the exact conductor selector. Open \((a,c)=1\) by the usual common divisor Möbius sum with absolute \(\sum k^{-2}\), truncate at \(k\le N^\gamma\); the tail and the foregoing target common-divisor tails are power-small by their reciprocal factors. The remaining individual signed divisor sums have true smooth cutoffs at fixed positive-power lengths, even after the forced small products, common divisors and sieve marks. Periodic character prefix bounds \(O(f)\) and partial summation extend their harmonic values and fixed logarithmic derivatives, with power-saving error. For an equivalent Euler justification, write the remainder factors after stripping \(L(s_1)L(s_2)\) at real parts \(1-\delta_0\), small fixed \(\delta_0>0\). Away from \(NfD\) their absolute norms converge by \(1-p^{-s_1-s_2}\); at \(p\mid N\) the additional coefficients are bounded by geometric \(p^{-(1-2\delta_0)m}\) and the product over target primes is \(N^{o(1)}\), by splitting the small and large primes dividing \(N\). At \(p\mid D\) use the raw \(T_p\) polynomial factors, with no inverse small density. These carry only fixed powers of the small numerical \(D\). Truncate the large correction labels by their positive reciprocal-power tails; then periodic short-harmonic restoration gives the same local Euler expression and logarithmic derivatives, with power-saving cutoff errors. This justifies the conditional Euler extension rather than treating a conditionally convergent series as absolutely convergent. The local expressions of Section 2 follow by finite assignment summation. In the marked version the sole changed local factor at \(r\ge y,\ r\nmid Nf\) is \(E^{\rm mark}_r=r^{-1}(1-\chi(r)r^{-s_2})^{-1}\), whose value relative to \(E_r\) is \(1/[r(1+\chi(r)/r)]\); it equals \(1/r\) up to the stated power-negligible contacts. This is a literal numerical mark on the positive split proxies.

The summed weighted arithmetic error on the small-power sieve level thus saves a fixed power. This differs from an absolute Bonferroni roughness truncation with merely subpower error, which would not suffice here.

## 4. Relative lower/upper beta-sieve on the true nonnegative carrier

Sieve the actual positive unsieved proxy sequence \(A_i^0(n)A_j^0(N-n)\) by primes below \(y=N^\delta\), using upper/lower dimension-four fundamental-lemma weights at level \(y^S=N^\xi\), with \(S\) a sufficiently large **fixed** constant. At conductor primes the row is already a unit; include all others, including target primes. The model local density in the leading derivative term is exactly \(g_p\) above. Derivative corrections when a negative selector differentiates \(\mathcal G\) or a local event factor, or when two such differentiations occur, are negligible relative to the surviving leading term in the ultra-close regime. Indeed the relevant absolute local derivatives of \(g_p(s)\) at 1 are \(O((\log p)/p)\) and \(O((\log p)^2/p)\), and one may use the unnormalized \(E_p-V_p\) factor at any zero density. Their summed product errors with bounded sieve coefficients, using \(\sum_{D}\prod_{p|D}g_p\ll L^{O(1)}\) and the same sums with one or two factors replaced by absolute derivatives, are fixed log powers. The full surviving product is bounded below by \(L^{-O(1)}\). A lost leading \(L'\) factor costs \(L(1)/L'(1)=O(b/L)\), so all derivative-on-local corrections after summation are \(o(1)\) relative, because \(b L^C\to0\) for every fixed \(C\). The raw zero-frequency accuracy and actual nonzero mode errors of Section 3 save fixed powers and are also negligible on this relative scale.

Apply the fundamental lemma to the actual nonnegative carrier with the above true divisibility main terms. It bounds the retained rough proxy by its leading Euler main times \(1+O(e^{-c_1 S})+o(1)\) from both sides (fixed large \(S\), with absolute dimension-four constants). The local survival product combines exactly:
\[
 \mathcal G(1,1)\prod_{p<y,p\nmid f}(1-g_p)
  = \prod_{p<y,p\nmid f}(1-\chi(p)/p)^2 V_p\ (1+o(1)).
\]
All target primes \(p\ge y\) have total reciprocal contact \(O(L/y)\); the remaining large local factors are \(1+o(1)\). Including \(|U_{ij}|/f\), the elementary singular product and the two leading \(L\)-harmonics therefore yield on a nonempty sector, at central scales, a constant-relative approximation to
\[
 P_{ij}\mathfrak S(N)V_y^2 N\int W\,
  F_y(1)^{\,\#\mathrm{positive}}
          (2 F'_y(1)/L)^{\,\#\mathrm{negative}},
\]
with \(1+o(1)\) harmless radial replacements. It is \(\gg bM\) for \(+-\) in the adverse \(\sigma=-1\) case, and \(\gg M\) for \(--\) whenever \(\sigma\ne-1\), by Section 1 and the exact residue fractions. Choose \(S\) large enough to retain, say, half the positive leading constant. The argument explicitly applies sieve bounds to the **nonnegative raw carrier**; it has not replaced rough flags by an absolute error that might be bigger than the rare main.

## 5. Actual uniform rare-prime and quotient upper for the large and middle residue

A separate positive one-arm sieve provides the needed absolute power-precision upper without rough truncation. Put \(\lambda(n)=(1*\chi)(n)\ge0\) and \(Z_\lambda(n)=\frac12\lambda(n)1_{\chi(n)=+1}\). A true split prime has \(Z_\lambda=1\). Its short divisor expansion is the same complementary positive gate without a rough flag. For reduced AP \(n\equiv a\bmod q\), \((q,f)=1\), evaluate the actual weighted density of each squarefree event \(d\mid n\), \((d,qf)=1\), by assigning each of its primes to the short factor, long factor or both. In the zero harmonic this gives the exact local density
\[
 g_\chi(p)=(1+\chi(p))/p-\chi(p)/p^2,\qquad
 1-g_\chi(p)=(1-1/p)(1-\chi(p)/p).
\]
Indeed the three contributions are \(\chi(p)/p,\ 1/p,\ -\chi(p)/p^2\). Without the event the reduced AP principal for \(Z_\lambda\) is \(x\,\varphi(f)L(1,\chi)\prod_{p\mid q}(1-\chi(p)/p)/(2q f)\); fixed sign residue subsets mod \(f\) have the exact multiplier obtained by counting the admissible residue classes. Periodic character truncation in the short variable (also after including the prime factors of \(q\)) and ordinary inverse-Weil nonzero completion give per selected \(d\) error bounded by \(N^{O(\kappa+\xi)}(\sqrt q+\sqrt x/q)\) and power-small zero harmonic tail. Here \(d\le N^\xi\) and \(x\) is at a fixed positive power of \(N\). Summing the positive Selberg square coefficients and local short/long assignments costs fixed powers of \(N^\xi\), absorbed by strict \(q\le x^{2/3-\varepsilon}\) slack (choose the trial floor separately sufficiently small). All errors again save a fixed power relative to \(b\). No absolute roughness expansion is used.

With trial floor \(y'=N^{\delta'}\), square trial level \((y')^4\), the Selberg upper mean is at most a constant times \(\prod_{p<y',p\nmid qf}(1-g_\chi(p))\): the expected log product in its positive Euler normalization is \(\le2\log y'+O(1)\), retaining a constant fraction below that trial level. Its square coefficients are divisor bounded. Actual split primes above the sifting floor pass. The exact local products cancel the omitted reduced \(q,f\) factors, so the actual split-prime AP count is
\[
 O_{\delta'}\left(\frac {b x}{\varphi(q)L}\right)
\]
on the stated strict ranges. Here \(V_{y'}F_{y'}(1)\ll b/L\) from Section 1 applies to this separately fixed trial floor, with sufficiently small \(\kappa\).

For the **joint** event of a true split prime \(n\) and true prime quotient \((N-n)/q\), take both conditions in one positive Selberg square, at trial level \((y')^6\). For permissible sieve primes \(p\nmid Nqf\) the two roots are disjoint: divisibility of \(n\) has the density \(g_\chi(p)\), while the reduced class \(n\equiv N\bmod p\) has density \((1-\chi(p)/p)/p\). Their sum is
\[
 g_*(p)=(2+\chi(p))/p-2\chi(p)/p^2,\qquad
 1-g_*=(1-1/p)(1-\chi(p)/p)(1-1/(p-1)).
\]
At \(p\mid N\) the roots coincide and the survival has just the first two factors. The event multipliers are evaluated by the same actual AP and short/long/both assignment, with base reduced modulus enlarged by the quotient-divisibility primes. Its numerical size remains within strict completion margin at a sufficiently small \(\delta'\). Local density of an allowed unit residue at \(p\) follows from the exact reduced AP factor above; the two-class union is not modeled. Expected log product in the Selberg normalization is now \(\le3\log y'+O(1)\). Impose both output units modulo \(f\) by the exact residue subset, whose factor cancels the additional conductor-prime sieve omissions as in the earlier proxy comparisons. Under \(q\) a literal split prime above \(y'\), or when fixing an opposite literal inert mark outside the trial primes and counting the variable split prime, the remaining omissions are harmless. This gives the actual joint upper
\[
 O_{\delta'}\left(\frac{b\mathfrak S(N)N}{qL^2}\right)
\]
in the former quotient setting, and \(O_{\delta'}(b\mathfrak S(N)x/L^2)\) when a literal coefficient \(r\) is fixed and the variable split prime has scale \(x=N/r\) (no large AP base). The required signs and conductor-unit restrictions may be retained or relaxed positively, not treated as independent probabilities. All AP, Selberg and relative beta-sieve bounds here have only power-small arithmetic errors after the specified small-power choices, rather than a subexponential absolute rough tail.

## 6. True prime replacement, and order of fixed parameters

Take \(S\) sufficiently large for the dimension-four fundamental lemma. Independently choose a small fixed middle-band trial exponent \(\delta'>0\) in Section 5, with room for its square level at \(x\asymp N^{2/3\pm o(1)}\). Its absolute main constant is now fixed, independent of the middle-band width \(\varepsilon\). Choose \(\varepsilon>0\) so small that this constant times the middle width is less than a fixed fraction of the uniform cross main lower of Section 4. Next choose \(\gamma,\xi\ll\varepsilon\) with \(\xi\ll\gamma\) to preserve every marked Kloosterman power margin of Section 3, and set \(\delta=\xi/S\) for the relative rough sieve. For the large-inert quotient upper one may take a separate trial floor \(\delta''\ll\varepsilon\) so its AP expansion fits the strict \(2/3-\varepsilon\) margin; its constant may depend on \(\varepsilon\), harmless in a term \(O_\varepsilon(b^2M)\). Finally choose the fixed positive conductor exponent \(\kappa\) sufficiently tiny relative to all these fixed exponents, and the corresponding DH truncation exponent \(\nu\ll\min(\delta,\delta',\delta'')\), so the absolute rare-prime PNT inputs hold at each trial floor. All these choices are possible with nonzero fixed values; none must move with \(N\). Let \(N\to\infty\) under the theorem's assumptions.

On the actual \(y=N^\delta\)-rough squarefree rows the rank is bounded by \(1/\delta\). The squarefree and large target-prime errors are power-small by raw counts and divisor moments. The exact squarefree values of \(Z,Y\) are as in the earlier notes. Removing positive composite rows, or negative composite rows with at least two split factors, costs \(O_\delta(Nb^2/L)\) in actual weighted correlation: count actual largest prime after the other labels, with the rare split reciprocal harmonic \(O(b)\) (if the inert prime is largest use the ordinary prime bound at the fixed positive-power scale), and use the rank bound on both proxies. If the largest is split, one factor \(b\) is in its prime upper and the other in the reciprocal sum; with two or more split factors and an inert factor the latter's weighted sum \(\sum \log r/(rL)\) is bounded. This debit is \(o(bM)\) since \(H/\log L\to\infty\). Similarly every remaining negative composite on the \(--\) sector costs \(O_\delta(Nb/L)=o(M)\) by one actual rare factor and the same largest-prime bound. Thus the positive nondegenerate \(--\) lower immediately gives true Goldbach.

In the adverse cross case the sole remaining nonprime term has one actual split prime and one inert prime, \(m=rq\), weight \(2\log r/\log m\), with first arm true split prime. Both are at least the real rough floor \(y\). For \(r\le N^{1/3-\varepsilon}\), the marked comparison of Sections 3–4 on the two positive proxies (first prime and \(q\)), retaining the literal inert mark weight and relative sieve to \(y\) on the two residual arms, bounds this by \(O_\varepsilon(b^2M)\); use \(\sum_r\log r/(rL)\ll1\). Only an upper fundamental-lemma sieve is needed for that positive comparison and the marker's local factor was explicitly evaluated in Section 3. For \(r>N^{1/3+2\varepsilon}\), \(q\le N^{2/3-2\varepsilon+o(1)}\); fix the actual split prime \(q\) and use the actual joint rare-prime/prime-quotient upper of Section 5, with the separate trial floor \(\delta''\). Sum \(\sum_{q\ge y,\chi(q)=+}1/q\ll b\), giving \(O_\varepsilon(b^2M)\). In the remaining narrow actual middle strip fix \(r\), use the second joint upper setting of Section 5 on the variable split prime \(q\) and reflected prime, with fixed independent trial floor \(\delta'\). The main summed over the actual inert \(r\) costs \(O_{\delta'}(bM\sum_{\rm strip}1/r)=O_{\delta'}(\varepsilon bM)\). The weight is bounded by 2, and the absolute power errors are relatively negligible. The chosen middle width ensures this is below the cross main lower even with the earlier constant-relative sieve error. The other debits are \(o(bM)\). Thus a true positive prime-pair mass survives every sector configuration in this stipulated ultra-close small-polynomial-conductor regime.

All local density formulas, derivative-zero cases, common-target-divisor omissions and CRT moving inverse phases have been independently internally audited. The statement remains conditional on an exceptionally close real zero; in particular it is not a proof for ordinary targets, not a statement for arbitrary large conductor in the adverse local configuration, and not a claim of priority. The power margin is why only an unspecified sufficiently small fixed \(\kappa\) is claimed. No further unconditional result can be inferred merely by optimizing \(\kappa\).

## 7. Stronger fixed small window at the same small-polynomial conductor

The preceding super-logarithmic closeness condition can in fact be removed using two further relative upper arguments. The resulting qualitative theorem is:
\[
 \boxed{\text{There exist fixed }\kappa>0,\ b_0>0
 \text{ such that every sufficiently large stipulated even }N
 \text{ with }f\le N^\kappa,\ 0<(1-\beta)L\le b_0
 \text{ has a true prime pair.}}
\]
The character is real primitive nonprincipal, \(\beta\) a real zero; all local parity and divisibility configurations are allowed. Existence and constants may be ineffective, and no prime-sector asymptotic for fixed nonzero \(b\) is asserted. This section supplies the additional estimates rather than inferring this window from the previous super-logarithmic proof.

First, in place of the relative rare-prime PNT requiring \(H\gg\log L\), use the published positive harmonic estimate in [Matomäki–Merikoski, Lemma 4.1](https://arxiv.org/pdf/2112.11412#page=19):
\[
 \sum_{f^{1/2+\epsilon_0}<p\le Y}\frac{(1*\chi)(p)}p
       \ll_{\epsilon_0} (1-\beta)\log Y.
\]
Use any small fixed \(\epsilon_0>0\); the trial floors are chosen above this conductor threshold. It also records \(L'(1,\chi)/L(1,\chi)=1/(1-\beta)+O(\log f)\). Thus the actual split-prime harmonic needed above every such floor is \(O(b)\) uniformly for \(0<b\le b_0\le1\), without a relative PNT. The positive Euler comparison at \(1+1/L\) and quotient logarithmic derivative give the same uniform bounds \(F_y(1)\asymp b/(LV_y), F'_y(1)\asymp1/V_y\), with uniform lower constants as in Section 1. All arithmetic power errors still beat \(b^K\) for fixed \(K\), by Siegel; no stronger hypothesis on \(\log(1/b)\) is used. The actual one-arm positive Selberg comparison of Section 5 proves its rare-prime upper on every fixed-power scale needed below, independently of rare-prime PNT.

Second, the sieve derivatives of Section 4 need not lose arbitrary log powers. Let \(\mathcal P\) denote the finite trial prime set off \(f\); let \(g_p^0=g_p(1,1)\) and \(V_0=\prod_{\mathcal P}(1-g_p^0)\). For the analytic extension \(g_p(s)=T_p(s)/E_p(s)\) on a complex polydisc \(|s_i-1|\le c_0/L\) with sufficiently small fixed \(c_0\), direct local geometric series estimates give
\[
 |g_p(s)-g_p^0|\le C c_0\log p/(Lp).
\]
Indeed \(E_p(1,1)\) is bounded away from zero, the local analytic derivative is \(O(\log p/p)\), including the finite target exponent factors, and the change on this disc is small compared with that lower bound. This estimate never divides by \(g_p^0\). Increase the real density to \(\widetilde g_p=g_p^0+C c_0\log p/(Lp)<1\) with a fixed large \(C\). Its dimension bound can be taken as 5 and its local survival product is \(\asymp V_0\), since \(\sum_{p<y}c_0\log p/(Lp)\ll c_0\delta\) and \(1-g_p^0\) is uniformly bounded below.

For any subset \(I\) of the trial primes,
\[
 \left|\prod_{p\in I}g_p(s)\prod_{p\notin I}(1-g_p(s))\right|
 \le e^{O(c_0\delta)}
       \prod_{p\in I}\widetilde g_p\prod_{p\notin I}(1-\widetilde g_p).
\]
This is the elementary comparison of complex Euler weights with positive Bernoulli weights, bounding each absolute factor; the absent-prime ratio is controlled by \(1+2|\Delta_p|/(1-\widetilde g_p)\). If \(U(I),D_{\rm low}(I)\) are the upper/lower fundamental-lemma sieve polynomials, pointwise \(U\ge1_{I=\emptyset}\ge D_{\rm low}\), so \(U\ge0\) and \(|D_{\rm low}|\le U-D_{\rm low}+1_{I=\emptyset}\). Expectations of both absolute polynomials under the positive density \(\widetilde g\) are \(O(V_0)\) by the uniform dimension-five fundamental lemma at a sufficiently large fixed parameter \(S\). Consequently the complex sieve polynomials
\[
 \sum_d \lambda_d^\pm\prod_{p\mid d}g_p(s)
\]
are analytic and bounded by \(O(V_0)\) throughout the polydisc. This is simply the Bernoulli expansion of the finite polynomial followed by the above pointwise majorization; it makes no independence claim about actual integer rows. Also \(|\mathcal G(s)|\ll\mathcal G(1,1)\) there, by its absolutely convergent off-target Euler factors and the target-factor derivative harmonic (target prime factors split at \(L^2\) have reciprocal log sum \(O(\log L)\)). Cauchy's inequalities now bound the first/mixed derivatives of the product of this sieve polynomial and \(\mathcal G(s)\) by \(O(L^j\mathcal G(1,1)V_0)\) for orders \(j=1,2\). The leading derivative onto the two \(L\) factors loses \(L'/L\) at a relative cost \(O(b/L)\) each time. Thus derivative-on-local errors cost only **\(O(b)\) relative**, with fixed constants, instead of \(bL^C\). Along the eventual small fixed window take \(b_0\) small enough to preserve a strict positive relative main. This is the uniform relative-sieve upgrade; it handles even \(b\) not tending to zero.

Finally remove higher-rank contamination with the actual one-arm **joint rough upper** rather than its raw integer upper (which would lose a log when \(b\) is fixed). The polynomial rough floor \(y=N^\delta\) bounds the actual proxy weights by a constant depending only on \(\delta\). For a positive composite arm choose its largest literal split prime \(q\), and write the residual product \(t\) of the other split factors; \(t>1\), \(t\le N/y\). The two-form \(Z_\lambda\) upper of Section 5, with no large base modulus, counts the true split variable \(q\) on scale \(x=N/t\ge y\) and the opposite literal value \(N-tq\) passing a fixed subsidiary rough floor \(y_0=N^{\delta_0}\), \(\kappa\ll\delta_0\ll\delta\). Both actual rows pass it, all factors of \(t\) exceed \(y_0\), and local density \(g_*\) is identical whether the opposite is required prime or merely to pass this *upper* sieve. This upper is \(O_{\delta_0}(b\mathfrak S(N)N/(tL^2))\). Its numerical AP power errors per \(t\) are bounded by \(N^{O(\kappa+\delta_0)}\sqrt{N/t}\) after summing the selected tiny powers; the sum over the actual \(t\le N/y\) saves a fixed power if \(\delta_0,\kappa\ll\delta\), since \(\sum_{t\le N/y}\sqrt{N/t}\ll N/\sqrt y\). Thus the actual positive-composite debit on the cross sector is \(O_{\delta,\delta_0}(b^2M)\) by the all-split residual harmonic \(O(b)\). No raw \(Nb^2/L\) count is used.

For a negative arm having at least two split factors, choose the largest split \(q\); the remaining \(t\) contains its one actual inert prime and at least one split prime, with harmonic \(O_\delta(b)\) (the inert harmonic above \(y\) is bounded at fixed \(\delta\)). The same genuine joint-rough upper gives \(O_{\delta,\delta_0}(b^2M)\). On the negative-negative sector every composite arm contains at least one split prime, so its residual \(t\) after a split mark has harmonic \(O_\delta(1)\); the upper is \(O_{\delta,\delta_0}(bM)\). The only remaining adverse cross contamination is therefore exactly the earlier true split prime plus inert/split semiprime, and the small/middle/large literal inert-factor upper bounds of Section 6 still pay \(O_\varepsilon(b^2M)+O_{\delta'}(\varepsilon bM)\) with relative power precision.

Choose the fixed independent middle trial floor \(\delta'\) and its constants first, and \(\varepsilon\) so its middle debit is less than a fixed fraction of the positive leading cross constant. Choose the fixed sieve parameter \(S\) sufficiently large, \(\xi,\gamma,\delta=\xi/S\) as in Section 6; then choose the subsidiary trial exponents and \(\kappa\) far smaller than all these strict power margins. Finally choose a fixed sufficiently small \(b_0>0\) so the \(O(b)\) derivative loss and all \(O_\varepsilon(b^2M)\) adverse or \(O_{\delta,\delta_0}(bM)\) nondegenerate contamination costs are smaller than the respective positive main remainder. These choices are in that order and fixed before the target tends to infinity. Siegel ensures \(b=N^{-o(1)}\) on every qualifying sequence, so power errors are uniformly relatively small eventually. This proves the stronger conditional existence window at a small polynomial conductor. It is not a general Goldbach proof; it still leaves all ordinary targets and most possible large-conductor adverse configurations outside its hypotheses.
