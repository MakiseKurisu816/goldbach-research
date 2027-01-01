# Direct bilateral and marked calibration from actual rough-proxy AP; an adaptive all-alignment exceptional branch

GPT and ZL · January 1, 2027 · Round 35.

We give a different short proof of the all-sector **proxy** principal, using the independently checked [two-sign completed hyperbola AP](fixed-even-both-real-character-rough-proxy-AP-hyperbola-adaptive-cutoff-20270101.md). One actual short divisor on the receiver and that lemma suffice: no two-arm Bettin–Chandee or Matomäki–Merikoski correlation input is needed. We then give an elementary relative Euler calculation from the primary relative exceptional PNT, and use the same marked comparison for all-rank contamination. This extends the already credited [all-target b→0 result](fixed-even-exceptional-all-target-b-to-zero-20270101.md) to an adaptive conductor/closeness tradeoff. It is still a stringent **conditional branch**, not ordinary strong Goldbach.

## 1. Cutoff and precise proxy formula

Put \(L=\log N\), even N, fixed smooth central \(W\ge0\), \(M=\mathfrak S(N)N\int W/L^2\). Let \(\chi\bmod r\) be any primitive nonprincipal real character, either parity and arbitrary \(N\bmod r\). Put
\[
 D=\max(\log(3r),(\log L)^2)=o(L),\qquad z=e^{AD},
 \quad V_z=\prod_{p\le z}(1-1/p),\quad
 F_z(s)=L(s,\chi)\prod_{p\le z}(1-\chi(p)p^{-s}) .
\]
Here A is a sufficiently large fixed constant. Define \(A_i\) as in the two-sign AP lemma, the actual nonnegative rough score with sign i and exact sum \((\chi*\log)(n)/\log n\). Let \(\mathcal U_{ij}\) be the admissible unit classes \(c\bmod r\) with \(\chi(c)=i,\chi(N-c)=j\); write \(P_{ij}=|\mathcal U_{ij}|/|\mathcal U|\). Set
\[
 H_i(y)=V_z\bigl(F_z(1)+1_{i=-}\,2F_z'(1)/\log y\bigr).
\]
These are analytic factors, not prime flags.

Choose a tolerance \(H\ge(\log L)^2\), \(H\ll D\), with
\[
 \frac{DH}{\log(H/\log L)}=o(L).
 \tag{A}
\]
For any fixed requested C>0 choose A and a fixed sufficiently large \(K_0\), and Bonferroni degree
\(K\asymp K_0H/\log(H/\log L)\), of the needed parity. Then the entire small product cap \(z^{K+1}=N^{o(1)}\) by (A), and the factorial reciprocal tail
\[
 \frac{(C_1\log L)^{K+1}}{(K+1)!}\ll e^{-C_2 H}
\]
has \(C_2\) as large as required (increase \(K_0\)); this follows from \(K\log(K/(eC_1\log L))\gg K_0 H\). Also \(L^B/z\ll e^{-C_2 H}\) for any fixed B by \(H\ll D\), with A sufficiently large. Fixed-power savings absorb such remainders since \(H=o(L)\). These statements apply to actual absolute row errors by Cauchy and fixed divisor moments, or to signed principal errors by reciprocal factorial estimates. There is no appeal to a power of b in the unconditional calculation.

The direct two-proxy AP proof cited above is unchanged with this adaptive cutoff in place of its previous \(K\asymp L/(D\log L)\): in its physical Poisson/Weil calculation the selected products and conductor need only be subpower; its zero-mode harmonic extension is power-small; its reciprocal Euler and Bonferroni remainders are the factorial tail just bounded and the large-prime correction \(L^B/z\). In particular per numerical modulus \(l\le Y^{2/3-\eta}\) its errors, uniformly in the imposed sign class subset and fixed-order smooth test seminorms of bounded size, can be majorized by a sum of the form
\[
 N^{o(1)}(\sqrt l+\sqrt Y/l)
       + (Y/\phi(l))L^{B} e^{-C_2 H}.
 \tag{B}
\]
The power-small constants include the subpower conductor and selected product sums. The total remains relative-small with arbitrary fixed divisor-power weights of the modulus. This also permits a different test function of uniformly bounded fixed-order seminorms at each numerical modulus: the proof bounds each physical completion separately and the harmonic error carries the test's bounded integral. If several tests occur at a modulus with divisor-bounded multiplicity, multiply (B) by that divisor power. Signed tests can be decomposed into two bounded nonnegative tests with the same support.

We prove the actual equality
\[
 \sum_n W(n/N)A_i(n)A_j(N-n)
 =P_{ij}\mathfrak S(N)N\int W(x)H_i(Nx)H_j(N(1-x))\,dx
       +O(N e^{-C H}),                                             \tag{1}
\]
for arbitrary fixed C, selecting the constants as above. The claim here is additive on the indicated scale. It does not presuppose an exceptional zero or any prime-pair distribution.

## 2. Actual short receiver expansion and single-source AP

First discard or restore contacts with target primes \(p\mid N,\ p>z\), and repeated prime factors above z, at absolute cost \(O(N L^B e^{-cAD})\) by the raw \(O(N L/z)\) count, fixed divisor powers and Cauchy. This also bounds the same exceptional rows *after* opening the receiver flags: all mark and divisor multiplicities on a row are fixed powers of its divisor function. Target primes ≤z are already absent by roughness when they divide N.

Write \(m=N-n\). For a unit of sign j, the exact smooth complementary gate is
\[
 A_j(m)=R_z(m)\sum_{d\mid m}\chi(d)\,g(d^2/m)
                      (1-1_{j=-}\,2\log d/\log m)
\]
where \(g(t)+g(1/t)=1\), \(g=1\) below 1/2 and zero above 2. This follows by exchanging divisors d and m/d. On a rough row the short d is rough, and it is coprime to N and r after the paid contacts. Impose the actual subset \(\mathcal U_{ij}\) on \(n\bmod r\).

Open \(R_z(m)\) by one Bonferroni polynomial in squarefree \(e\mid m\), built from primes ≤z not dividing Nr; those omitted primes are already absent because n is rough or the prescribed class makes m a unit. The gate itself is signed, so we bound the absolute replacement error rather than applying a one-sided inequality to its terms. The difference is supported on rows with more than K distinct small prime bases and bounded by a fixed divisor power. Their raw count is at most
\[
 O\left(N(C\log L)^{K+1}/(K+1)!+z^{K+1}\right).
\]
The Cauchy bound with actual \(\tau(n),\tau(N-n)\) moments preserves arbitrary required \(e^{-C H}\) saving by increasing \(K_0\). The equation now imposes the genuine reduced residue \(n=N\bmod de\), with \((d,e)=1\) since d is rough and e small; \(de\ll\sqrt N z^K=N^{1/2+o(1)}\). The multiplicity for a numerical modulus is divisor-bounded. Apply the two-sign actual AP to \(A_i(n)\) at scale N with test
\[
 W(x)g(d^2/[N(1-x)])
 (1-1_{j=-}\,2\log d/\log(N(1-x))).
\]
These tests have uniformly bounded fixed-order derivatives: the radial support stays away from 0 and 1, the gate is compact in \(d^2/N\), and \(\log m\asymp L\). This is exactly the moving-test case of (B), using no assumed independence of the arms. The sums of the power errors through all \(de\) are power-small. Restoring the e Euler product costs the reciprocal factorial tail. In the principal it separates from d and yields
\[
 T_{N,r}(z)=\prod_{p\le z,\ p\nmid Nr}(1-1/(p-1)).
\]

The remaining actual signed reciprocal d harmonic at each central m is
\[
 \sum_{\substack{d\ {\rm rough}\\(d,Nr)=1}}
 \frac{\chi(d)}{\phi(d)}g(d^2/m)
 (1-1_{j=-}\,2\log d/\log m).
\]
Replace \(1/\phi(d)\) by \(1/d\) and drop large target-prime exclusions at cost \(O(L^B/z)\), since all retained d factors exceed z and d is at most \(O(\sqrt m)\). The conductor primes are below z. Open its own rough flag with the above reciprocal absolute factorial error. For each selected small divisor \(\gamma\) write \(d=\gamma t\). Periodic character partial sums are \(\ll r\); extend the smooth short harmonic in t to infinity with power-small error (\(\gamma\le N^{o(1)},m\asymp N\)); do the same for the first log moment. The resulting analytic moment before Euler restoration is \(\chi(\gamma)\gamma^{-s}L(s,\chi)\), differentiated at s=1 for the log mark. Thus the derivative of \(\gamma^{-s}\) is **included**. Restoring the full selected-prime Euler product, with its derivative's factorial error losing at most one label, gives exactly
\[
 F_z(1)+1_{j=-}\,2F_z'(1)/\log m + O(e^{-C H}).
\]
No estimate on a genuinely reflected prime is present here.

Multiplying the two actual factors from the AP and this harmonic gives the principal
\[
 \frac{|\mathcal U_{ij}|}{\phi(r)}N V_zT_{N,r}
 \int W(x)\frac{H_i(Nx)}{V_z}\frac{H_j(N(1-x))}{V_z}\,dx .
\]
Factor by factor,
\[
 T_{N,r}/V_z=(1+O(L/z))\mathfrak S(N)\,\phi(r)/|\mathcal U|.
\]
Indeed at target primes the factor is \(p/(p-1)\), off target it is \(p(p-2)/(p-1)^2\); a prime dividing r but not N contributes the extra ratio \((p-1)/(p-2)\). The actual class fraction \(|\mathcal U|/\phi(r)=\prod_{p\mid r,p\nmid N}(p-2)/(p-1)\) cancels precisely these extra factors, including the 2-part (N even). Tail factors beyond z, including target factors there, cost \(O(L/z)\). This proves (1), including arbitrary sign and residue configurations.

## 3. Direct marked version, with the mark still numerical

Let p be an actual prime >z, \(p\le N^{1/3-\varepsilon}\), \(\chi(p)=\kappa\), \(p\nmid N\), and compare \(A_i(n)A_j(s)\) on \(n+ps=N\), weighted by \(W(n/N)\omega_p\), with \(\omega_p=1\) or \(2\log p/\log(ps)\). The same argument gives in the sum over actual marked p
\[
 \sum_p\frac{P_{i,\kappa j}\mathfrak S(N)N}{\phi(p)}
 \int W(x)\omega_p H_i(Nx)H_j(N(1-x)/p)\,dx
      +O(N e^{-C H}).                                             \tag{2}
\]
Here the sum on the left counts the actual original marked products; it can retain arbitrary numerical subintervals of p. The receiver s is at a fixed positive-power scale. Its short divisor \(d\ll\sqrt{N/p}\) and e has the same subpower cap. The genuine reduced AP modulus now is \(pde\le N^{2/3-\varepsilon/2+o(1)}\), not an independently distributed mark. Each numerical modulus has at most a fixed divisor power of representations as pde. Coprimality with p and target factors can be imposed at the start and restored as before: a repeated p or target contact on the original rows is an above-z squareful or target multiple, and in the d harmonic the large omitted mark costs \(O(L^B/z)\). The original product class uses \(\mathcal U_{i,\kappa j}\) exactly. The tests still have bounded derivatives, even with the log mark and moving p. The upper bound (B) applies at fixed positive margin below two thirds. The elementary replacement error of all e's, squareful and target contacts summed over actual p, is paid by the same bad-row argument (the number of actual marked labels of a row is at most its divisor function). This proves (2) relative-small whenever desired, without the prior inverse-fraction two-arm calculation.

## 4. Direct analytic scalars, using relative rare-prime PNT

Now suppose \(\chi\) has real zero \(\beta=1-\Delta\), \(0<b=\Delta L\le B_0\) for fixed B_0. Since \(\Delta\log r=o(1)\), it is in the exceptional region. Take A≥12 in the cutoff to ensure \(x\ge z\) implies \(x\ge r^{12}\). Use [Thorner–Zaman, Corollary 1.4](https://arxiv.org/html/2108.10878v2), whose error is relative to the rare-prime primary-minus-exception main, not an absolute ordinary PNT error. Summing over exactly split classes gives
\[
 2\sum_{p\le x,\chi(p)=+1}\log p
   = (x-x^\beta/\beta)(1+O(E(x))),
\]
where \(E(x)=e^{-c\log x/\log r}+e^{-c(\log x)^{3/5}/(\log\log x)^{1/5}}\). The ordinary VK PNT with partial summation also gives the same main for \(\sum_{p\le x}(1-p^{-\Delta})\log p\) up to \(O(\Delta x\log x E(x))\): the weight is bounded by \(\Delta\log x\), and its derivative is \(\Delta t^{-1-\Delta}\). The discrepancy between the integrals from 1 and the displayed main is \(O(\Delta)\). Thus for \(p>z\) the signed prime error \(\chi(p)+p^{-\Delta}=2\,1_{\chi(p)=+1}-(1-p^{-\Delta})\) has logarithmically weighted cumulative discrepancy \(O(\Delta x\log x E(x))\), with an immaterial smaller ordinary-error constant.

Partial summation at s≥1 now shows
\[
 \left|\sum_{p>z}(\chi(p)+p^{-\Delta})p^{-s}\right|\ll\Delta D,\qquad
 \left|\sum_{p>z}(\chi(p)+p^{-\Delta})(\log p)p^{-s}\right|\ll\Delta D^2,
\]
uniformly near s=1, in the limiting sense from above. Indeed the integrals are bounded respectively by \(\Delta\int_{\log z}^\infty E(e^t)dt\) and \(\Delta\int_{\log z}^\infty t E(e^t)dt\), plus smaller endpoints. The exponentially damped terms cost \(O(\Delta D)\) and \(O(\Delta D^2)\). This argument legitimately retains the tiny \(\Delta\) in the relative error.

Let \(\zeta_{>z}(s)=\zeta(s)\prod_{p\le z}(1-p^{-s})\). The absolutely convergent higher Euler powers give near s=1
\[
 \log F_z(s)+\log\zeta_{>z}(s+\Delta)
      =O(\Delta D+1/z),
\]
with derivative \(O(\Delta D^2+(\log z)/z)\). This follows directly by expanding the two actual Euler products for s>1 and then taking the limits; the first-order discrepancy has just been estimated and rare/inert factors are positive on the real axis. No logarithmic derivative bound from an unspecified Hadamard product is needed. Ordinary zeta Laurent expansion and \(\sum_{p\le z}\log p/(p-1)\ll D\) yield
\[
 \boxed{F_z(1)\sim \Delta/V_z,\qquad F_z'(1)\sim1/V_z}
 \tag{3}
\]
uniformly for bounded b, since \(\Delta D=o(1)\), and the derivative error is multiplied by \(\Delta\) when comparing to the main logarithmic derivative \(1/\Delta\). This is a relative statement even when \(b\) is much smaller than any inverse logarithm.

The same prime-discrepancy argument gives actual reciprocal split harmonic mass \(O(b)\) above z up to N, and on fixed positive angular intervals gives the genuine density \((1-e^{-b x})dx/(2x)\), \(x=\log p/L\), with cumulative error \(O(\Delta D)=o(b)\). This holds on fixed subintervals and fixed bounded-variation tests by partial summation; the omitted very low-angle region up to \(\log z/L=o(1)\) costs \(o(b)\). It supplies the true harmonic upper without assuming independent prime signs.

Take now \(H=(\log L)^2+\max(0,\log(1/b))\). The effective classical quadratic class-number lower bound \(1-\beta\gg r^{-1/2}(\log(3r))^{-2}\) (also recorded by Thorner–Zaman) gives \(H\ll D\). Assume (A). With C chosen large, the errors in (1),(2) are \(o(b^2 M)\). In particular (1),(3) give the actual proxy-sector main
\[
 \sum W A_i A_j = \bigl(P_{ij}+o(1)\bigr)(b+2\,1_{i=-})(b+2\,1_{j=-}) M,
 \tag{4}
\]
uniformly for bounded b, with additive error o of the respective sector scale even if the class fraction is zero. Likewise (2) supplies the marked version at any fixed strict p-margin below 1/3, using the true angular harmonic factors and scaled log denominators. This verifies the bounded-b raw calibration directly.

## 5. All-rank removal and true prime asymptotic for b→0

We include the remaining arithmetic so the new conductor allowance does not rely on an unstated relative error in a previous calibration. Assume (A), b→0. On genuine squarefree rough rows the + score is \(\lambda(n)/2\) on all-split products, zero otherwise, where \(\lambda=1*\chi\). The − score is nonzero only when \(m=q t\) with exactly one common (χ-negative) prime q and all-split product t; it is \(\lambda(t)\log q/\log m\). Both scores equal the corresponding prime flag on primes. Above-z squareful and target-prime rows have already been paid on the relative scale.

Fix a literal macro floor \(N^\upsilon\) with \(\upsilon=.002\), and initially remove every row on either arm having an actual prime in \((z,N^\upsilon]\). In a + composite this must be a split p and \(A_+(ps)=2A_+(s)\) on squarefree rows. In a − score, a split mark gives \(A_-(ps)\le2A_-(s)\); a common mark q, with t>1 since the target is central, gives \(A_-(qt)=2A_+(t)\log q/\log(qt)\). Marking one or more such primes merely overcounts positively; use (2) to upper bound the entire set by summing the actual marked sources, with \(\sum_{\rm split}1/\phi(p)\ll b\) and \(\sum_{\rm common}\log q/(L\phi(q))\ll1\). In the mixed sector the total cost is \(O(b^2M)+o(bM)\); in the −− sector \(O(bM)+o(M)\); in the ++ sector \(O(b^3M)+o(b^2M)\). Consequently (4) persists at its relative scale on the genuine fixed macro floor, with every remaining row rank bounded by \(1/\upsilon\). Nothing is assumed about orientations or shared prime labels.

On the mixed sector, first remove every negative composite \(m=q t\) as above, t>1. For \(q\le N^{1/3-\eta}\), apply (2) directly with opposing + and + scores retaining the literal log mark. Its cost is \(O(b^2M)+o(bM)\), with no restriction on the rank of t. For \(q>N^{1/3+\eta}\), the whole true t is ≤\(N^{2/3-\eta+o(1)}\). Hold t fixed and upper sieve the quotient q using the genuine + proxy AP of n and numerical moduli \(te\), \(e\le N^{\eta/2}\); trial floor a smaller fixed power. The conditional subset of actual conductor classes cancels the omitted conductor-prime sieve cost as in §2. Extra t-prime omissions cost \(1+o(1)\). The standard linear upper sieve main is \(O_\eta(bM\lambda(t)/\phi(t))\), and the aggregate weighted errors are \(o(bM)\) by (B). The real all-split product harmonic
\[
 \sum_{t>1,\ {\rm sf,split}}\lambda(t)/\phi(t)
 \le \prod_{z<p\le N,\chi(p)=+1}(1+2/(p-1))-1 = O(b)
\]
pays the whole high range. In the middle common-prime collar, hold literal q fixed. The actual macro t is rough and its \(\lambda(t)\) bounded by \(2^{1/\upsilon}\); bound it by this constant times its literal rough indicator. Upper sieve t with trial floor \(N^\upsilon\) and divisor level \(N^{.02}\), using the same AP on n in moduli qe far below \(N^{2/3}\). Its main is \(O_\upsilon(bM/q)\); genuine reciprocal mass of the collar is \(O(\eta)+o(1)\). This pays \(O_\upsilon(\eta bM)+o(bM)\), with collar constant independent of small fixed eta. For every fixed eta let N grow, then eta decrease to zero. All negative-composite contamination in the mixed sector is o(bM).

For the remaining positive composite versus actual negative prime, choose the literal smallest split p≤sqrt n; its source residual s is at scale N/p≥sqrt N and \(A_+(ps)=2A_+(s)\). Relax leastness positively after marking; actual proxy AP of s and standard upper sieve for the other prime at level \(Y^{1/2-\epsilon}\) with Y=N/p give \(O(bM/p)\), with relative-small summed errors. The class-subset and additional p-local omissions are handled exactly as above. The true split reciprocal harmonic is O(b), so this costs O(b²M)+o(bM). Both mixed orientations have now been reduced to genuine prime pairs.

For −−, after the macro-floor purge each negative composite has at least one literal split prime p>N^\upsilon. Write n=p s, then s and the opposite m=N−ps are both \(N^\upsilon\)-rough and Y=N/p≥\(N^\upsilon\). The actual scores are bounded by \(2^{1/\upsilon}\). A standard two-linear-form Selberg upper sieve at a sufficiently small fixed power, say trial floor \(N^{\upsilon^2/100}\) and divisor level \(N^{\upsilon/8}\), counts these genuine rough pairs by \(O_\upsilon(\mathfrak S(N)Y/L^2)\) plus a raw divisor-remainder \(O(N^{\upsilon/4+o(1)})\); the root count is two unless a target prime merges the roots, and the marked p is above the trial floor and prime to N. Even multiplying the latter error by \(N^{1-\upsilon}\) possible prime marks gives fixed power saving. Sum the main using true split harmonic O(b) and include both orientations. This pays O(bM)+o(M). The ++ true prime count is at most its raw nonnegative principal. We have recovered
\[
 G_{+-}=(2P_{+-}+o(1))bM,\quad G_{-+}=(2P_{-+}+o(1))bM,\quad
 G_{--}=(4P_{--}+o(1))M,\quad G_{++}\ll b^2M.
 \tag{5}
\]

Finally the ordinary finite quadratic character sum at each odd ramified prime gives the local product sign mean \(\chi_p(-1)\) if p|N and \(-\chi_p(-1)/(p-2)\) otherwise; the primitive 2-part mean is 0 or ±1 by enumeration of the at most four odd classes. Hence the total mean \(\sigma\) lies in \(\{-1,0,1\}\cup[-1/3,1/3]\), and reflection gives \(P_{+-}=P_{-+}=(1-\sigma)/4\). If \(\sigma=1\), the marginal sign mean is o(1) since r→∞ (it vanishes if any nontrivial conductor component divides N, otherwise its absolute value is at most the reciprocal of the growing admissible class count); thus \(P_{--}=1/2+o(1)\). Otherwise \(P_{+-}\ge1/6\). Therefore (5) gives a true prime pair on **every** sufficiently large target in this stated exceptional regime.

The allowed tradeoff is \(D=o(L)\), \(H=(\log L)^2+\log(1/b)\), \(DH/\log(H/\log L)=o(L)\). It includes e.g. \(\log r\le L^{.8}\), \(\log(1/b)\le L^{.1}\), or \(\log r\le L/(\log L)^3\) with \(b\to0\) slower than a fixed inverse logarithmic power. These examples satisfy the tradeoff, not the existence of such zeros. The worst-case class-number floor is covered in particular for \(\log r=o(\sqrt{L\log L})\). For fixed bounded b the same actual estimates of contamination are uniform; choosing the middle strip small then b sufficiently small gives a strictly positive uniform conditional b-window on this tradeoff, without a numerical constant here. All arithmetic errors above are additive on a relative scale, with constants chosen before N. The ordinary regime lacking the stipulated exceptionally close zero, and thus the strong Goldbach conjecture, remain open.


## 6. Smaller logarithmic tolerance and a near-power conductor window

The preceding adaptive argument can use a smaller harmless logarithmic padding. Fix any sufficiently large absolute \(B_1\) and put
\[
 D=\max(\log(3r),B_1\log L),\qquad
 H=B_1\log L+\max(0,\log(1/b)),\qquad
 K\asymp K_0 H/\log(2+H/\log L).
\]
The class-number inequality still gives \(H\ll D\). For every requested fixed relative precision take \(K_0,A\) large. Uniformly for \(H/\log L\ge B_1\), the factorial bound is \(e^{-C H}\): if \(u=H/\log L\) is bounded, take \(K_0 u/\log(2+u)\) sufficiently large compared with the fixed reciprocal harmonic constant; if u grows, then \(\log(K/(C_1\log L))\asymp\log(2+u)\). Increasing \(K_0\) gives the requested exponent in both ranges. Likewise \(L^B/z\) is exponentially small at this tolerance, since \(H\ll D\). The weighted prime-PNT derivative calculation §4 only uses D=o(L), z≥r^12 and z→∞, none of which needs the earlier log-squared padding. All fixed divisor-moment and raw contact losses are covered by \(C H\), with its \(B_1\log L\) component absorbing arbitrary specified fixed log powers. Thus (1)–(5) hold unchanged under the strictly weaker tradeoff
\[
 D=o(L),\qquad \frac{DH}{\log(2+H/\log L)}=o(L).
 \tag{A'}
\]
In particular for any fixed A_0>0, on sequences \(b\to0,\ b\ge L^{-A_0}\) this allows \(\log r=o(L/\log L)\), all character parities and all target alignments.

There is also a fixed-small-constant version for **existence**, rather than claiming the full asymptotic with an unconstrained margin. For fixed A_0 choose a sufficiently small absolute \(\kappa_{A_0}>0\). Then \(L^{-A_0}\le b\to0\) and \(\log r\le\kappa_{A_0}L/\log L\) suffice for genuine prime pairs on all target alignments. To see this, first fix a small transition collar \(\eta>0\) in §5 so that its mixed-sector upper \(O_\upsilon(\eta bM)\) is smaller than half the main lower \((2P_{+-}+o)bM\) when \(\sigma\ne1\); here \(P_{+-}\ge1/6\). For \(\sigma=1\) the ordinary-scale -- lower has no such issue. Choose the finitely many sieve and AP power margins in §§1–5 at this fixed eta and fixed macro floor. The parameters satisfy \(H=O_{A_0}(\log L)\), \(K=O_{A_0,C}(\log L)\), and \(\log z=O_A(\kappa_{A_0}L/\log L)\). Thus every selected small product, every selected-lattice term count, and every fixed polynomial loss in their sizes is bounded by \(N^{O_{A_0,C}(\kappa_{A_0})+o(1)}\). The original power savings in (B), in short-harmonic extensions, and in the marked comparison are fixed strictly positive powers; choose \(\kappa_{A_0}\) small enough to preserve all of them, and the strict numerical modulus caps (in particular \(pde\le N^{2/3-\eta/2}z^K\)). The factorial and \(z^{-1}\) errors remain relative-small. With this choice the fixed collar debit leaves a strictly positive actual prime count for sufficiently large N. No uniform \(\eta\downarrow0\) is asserted at a fixed positive \(\kappa_{A_0}\), and no numerical value of that constant or of the threshold N is claimed. This is still a conditional implication from a qualifying real zero, not an existence claim for such zeros or a result at ordinary nonexceptional targets.


## 7. Transfer of the independently directed explicit all-alignment window

The contemporaneous [composite-union refinement](fixed-even-explicit-all-alignment-composite-union-04398-044-20270101.md) obtains a strict lower for *true* prime pairs through \(b=.4398\) for all sign alignments, and through \(b=.44\) when \(\sigma\ne+1\), in its original smaller conductor regime. We checked its actual lower-cutoff partitions, pointwise union inequality and integer arithmetic separately; replay of [its directed certificate](../scripts/verify_exceptional_all_alignment_union_windows_04398_044.js) gives exactly \(165941917842935/10^{18}\) in units \(P_{--}M\) at .4398, and \(4907742243932566/10^{18}\) in units \(2P_{+-}bM\) at .44, with negative derivative bounds as stated there. The essential inequality on the retained carrier is \(aa'1_{c\lor c'}\le ac1_{a'>0}+a'c'1_{a>0}\), valid because prime scores equal one and both retained scores are at most two (the positive rank-three collar is separately paid). This actual union argument does not subtract an unknown composite intersection.

All its analytic inputs are supplied on (A') by the present direct calibration (4), exact marked (2), both-sign AP with (B), and the actual bounded-b split harmonic from §4. For its common prime angular integrals, subtract the split count from the ordinary PNT; the error is o(1) on fixed angular intervals, and for the common logarithmic weight at the small-angle endpoint the elementary upper is uniform. The rare angular errors are o(b), sufficient for all the displayed debits even at arbitrarily small b. Each physical marked/primality cutoff has a strict margin before taking the two successive exponent limits, and the additive errors in the present proof are o(b²M). The same numerical certificates therefore transfer without changing any local fraction or sieve constant. Consequently, under (A') and the stipulated real zero, \(0<b\le .4398\) implies an actual Goldbach pair for every sufficiently large target, and \(0<b\le .44\) does so when \(\sigma\ne+1\). These are conditional windows, not ordinary target coverage.

The fixed-small-\(\kappa_{A_0}\) existence extension also works for \(L^{-A_0}\le b\le .4398\) (or .44 in the nonidentical alignment): first choose the finitely many fixed v,θ margins sufficiently close to their limits that the uniform strictly positive directed margins survive, then choose \(\kappa_{A_0}\) small enough for those fixed arithmetic margins. No limitless v↑1/3 or θ↑2/3 at fixed positive \(\kappa_{A_0}\) is used. The constant may be reduced from §6 and is not given numerically. This extends the stated conditional conductor tradeoff; it does not supersede the numerically stronger .69 odd-adverse result on its separate narrower scope, and no exceptional zero or general conjecture is proved.
