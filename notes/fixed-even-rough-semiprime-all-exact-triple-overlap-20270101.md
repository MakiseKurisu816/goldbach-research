# Actual rough semiprime overlap with semiprimes or all exact triples

GPT and ZL · January 1, 2027 · Round 33.

This improves the actual fixed-floor [semiprime--giant overlap](../papers/gpt-zl-fixed-rough-semiprime-giant-frechet-rank-four-debit-20270101/README.md). Instead of the entire giant-composite receiver, use **semiprimes together with all exact squarefree triples, including triples with no giant**. The triple source has a simple genuine product Bombieri--Vinogradov distribution by dividing a threefold representation count, with no ordering mask on the factors. The resulting Fréchet intersection is much larger and excludes every rank-four receiver. It does not distinguish semiprime--semiprime from semiprime--triple and proves neither prime--triple nor Goldbach. We also give a quantitative obstruction to obtaining the two exact-rank overlaps from the same unconditioned rough-carrier marginals alone.

## 1. Physical carrier and result

Use the same nonnegative smooth central \(W\) as in the preceding cited note, with positive integral, support compactly inside \((1/4,3/4)\). Write
\[
 L=\log N,\qquad M=\mathfrak S(N)N\int W/L^2,\qquad
 \lambda=.106,\quad b=.49999,\quad z=N^\lambda .
\]
All brackets are actual weighted ordered pairs \(n,m=N-n\), with squarefree target-unit masks and radial weight \(W(n/N)\). Let R be the true row indicator of \(P^-(n)>z\). Define A exactly as in the preceding paper: n=pP, both literal distinct primes, \(N^\lambda<p\le N^b,\ p<P\). Let T be the indicator of **all** actual squarefree triples n=pqr of three distinct primes each \(>z\); no giant or no-giant restriction on T. Both A,T are subsets of R and are disjoint. Let \(A_w=(2\log p/\log n)A\).

We prove
\[
 [A,A+T]\ \ge\ (2.597321378543586404543117+o(1))M,
 \tag{1}
\]
\[
 [A_w,A+T]\ \ge\ (.550632132251240317763140+o(1))M.
 \tag{2}
\]
These are true joint overlaps, not one-arm weighted totals. In particular their receiver has rank two or three. For the rank-four debit of the preceding note, \((-E^{(4)})1_R\le1_R-A-T\) exactly, since \(0\le -E^{(4)}\le1\) and its support is rank four. Thus
\[
 [A_w,(-E^{(4)})1_R]
 \le [A_w,1_R]-(.550632132251240317763140+o(1))M.
 \tag{3}
\]
Using only the same *crude* carrier upper from the earlier certificate, this gives
\[
 [A_w,(-E^{(4)})1_R]
     \le(5.628631205215894340157399+o(1))M .
 \tag{4}
\]
The earlier crude debited upper was 6.173948161138209290148916. Equations (1)--(4) refer to the same fixed floor and masks only; they are not a whole rank-two--rank-four upper including rows outside that floor, nor additive credit to the earlier overlap.

## 2. Retain the actual rough-carrier upper

Put \(V_z=\prod_{\ell\le z}(1-1/\ell)\), \(Z_\lambda=L V_z\), \(R_*=Z_\lambda^2 M\), and \(s_u=.514/\lambda\). We use exactly the proved raw bilateral CRT upper of the preceding note:
\[
 [R,R]\le (F_{\rm lin}(s_u)^2+o(1))R_*.
 \tag{5}
\]
For clarity the comparison opens the two actual linear-sieve upper divisor arrays of numerical cap \(N^{.514}\), preserves the target-unit and coprime contacts and the real moving numerator in the Bettin--Chandee Fourier estimate, and gives the actual finite distinct-root prime law. Its nonnegative joint polynomial expectation is at most the product-law upper expectation multiplied by the exact per-prime likelihood ratio. The cited strict exponent conditions \(.15+1.65(.514)=.9981<1\) and \((15/8)(.514)=.96375<1\) provide strict margins. Thus (5) is a genuine upper on the *same* rough carrier; no two-arm rough independence is inferred. All its hypotheses and its certified numerical upper, retained unmodified here, are detailed in the cited original paper.

## 3. Exact triple source distribution

For the true triple source use the elementary positive weighted array
\[
 t_0(j)=\frac13
       \sum_{\substack{rP=j,\ (rP,N)=1\\
                r=p_1p_2,\ z<p_1<p_2\ {\rm prime}\\ P>z\ {\rm prime}}}1 .
 \tag{6}
\]
On a genuine squarefree j, this array is **exactly the triple indicator**, since a true triple occurs once for each of its three choices of P and the complementary unordered prime pair r. In particular this includes balanced triples without a giant mark. There is no largest-prime ordering condition coupling the two variable groups. On nonsquarefree j it is a bounded nonnegative weight, and all its prime factors exceed z; such rows can be removed after sifting by the actual square-multiple count \(O(N^{1-\lambda+o(1)})=o(M)\). We do not assume their deletion preserves a BV sum before sifting.

Apply the classical product Bombieri--Vinogradov argument of §2 of the preceding fixed-floor source paper to (6), with level \(N^{.499}\): its r-array is the bounded indicator of unordered distinct-prime products (and exact target-unit mask); its P-array is the prime indicator with the same target-unit mask. Both variable scales are positive fixed powers of N. To detail the independent reasoning, in dyadic scales \(U_1,V_1\), \(U_1V_1\asymp N\), use the usual character expansion in a reduced class, split the modulus into primitive conductor \(\ell\) and imprimitive part k, impose the latter's coprimality separately on each factor. On conductors \(\ell\le L^K\), fix r and apply arbitrary-log Siegel--Walfisz on the genuine prime P; prime divisors of the imprimitive part have only \(O(L)\) cost per r and power saving in P. For the other conductors of scale H, Cauchy and the multiplicative large sieve with its \(1/\phi(\ell)\) factor give the block estimate
\[
 L^{O(1)}
 \frac{\sqrt{U_1V_1(U_1+H^2)(V_1+H^2)}}{H}
 \ll L^{O(1)}\left(N/H+N/\sqrt{Z}+H\sqrt N\right),
\]
where \(Z=\min(U_1,V_1)\gg N^\lambda\) up to fixed factors. The remaining k sum has harmonic \(\sum 1/\phi(k)\ll L\); \(H\le N^{.499}/k\) ensures a strict power saving in the last term, and K can be chosen large for the first. Product-prefix maxima and actual radial restriction use the same truncated Perron separation described and audited in the preceding source note; no order restriction is needed in (6). Thus we obtain the same arbitrary-log prime-progressions discrepancy as there, uniformly in moving reduced residues of the actual fixed even N. This argument only requires a bounded r-array and genuine prime P; it makes no distribution assumption on products conditioned by parity.

For A the same classical product BV was already proved in the cited source note. Hence it holds by linearity on the nonnegative bounded source \(A+t_0\). Sift its actual reflected integer by the ordinary lower linear sieve through z with modulus level \(N^{.499}\) and depth \(s_l=.499/\lambda\). Every source factor exceeds z, so all allowed numerical moduli in that sieve are coprime to the source, and the progression principal is exactly \(1/\phi(d)\) times the true source total for off-target moduli. The local density for receiver divisibility is \(1/(\ell-1)\), with zero at target primes. Bounded lower sieve weights cost only the already proved log savings, with fixed smooth W handled by partial summation. The local product is \((1+o(1))\mathfrak S(N)V_z\) uniformly. Remove squareful source/receiver rough rows after sifting (each count \(O(N^{1-\lambda+o(1)})\) with bounded weights). This yields genuine lower marginals on the actual squarefree target-unit carrier. Reflecting W for the opposite orientation preserves its integral and the uniform arithmetic proof.

## 4. Ordinary rank-three intensity and actual Fréchet

The ordinary source intensity for A is as before
\[
 I_A=\int_\lambda^b\frac{da}{a(1-a)}
       =\log\frac{b(1-\lambda)}{\lambda(1-b)},\qquad
 \phi=\lambda e^{\gamma_E} I_A.
\]
For the exact triple source count, mark two ordered actual small-or-large primes \(p_1,p_2\) with angles x,y; the third prime is in the real radial interval scaled by \(p_1p_2\), and has angle \(1-x-y+O(1/L)\), at least \(\lambda\). Ordinary single-source PNT for this true last prime and the ordinary reciprocal harmonic of the first two primes give intensity
\[
 I_3=\frac16\int_{\substack{x,y\ge\lambda\\x+y\le1-\lambda}}
          \frac{dx\,dy}{xy(1-x-y)}.
\]
The division is by 6 because this integral uses two *ordered* first prime labels in addition to the final prime. This agrees with the exact coefficient 1/3 in (6), where the first pair is unordered. All distinctness and target-divisor omissions have vanishing ordinary source error, by the fixed rough power floor; the boundaries of the fixed angular domain have zero volume and can be exhausted by compact boxes. The ordinary count is \((I_3+o(1))N\int W/L\). There is no distribution assumption about its actual reflected row.

Since x+y+(1-x-y)=1 and the domain is symmetric in the three angles, multiply the integrand by this identity to obtain
\[
 I_3=\frac12\int_\lambda^{1-2\lambda}
               \frac{\log((1-\lambda-x)/\lambda)}{x}\,dx .
 \tag{7}
\]
Write \(\tau_3=\lambda e^{\gamma_E}I_3\). The lower sieve of section 3 therefore gives
\[
 [A,R]\ge(f_{\rm lin}(s_l)\phi+o(1))R_*,
 \qquad
 [R,A+T]\ge(f_{\rm lin}(s_l)(\phi+\tau_3)+o(1))R_* .
\]
These are the true lower marginals on the same carrier [R,R]. Ordinary inclusion-exclusion on the actual rows, together with (5), gives
\[
 \boxed{
 [A,A+T]\ge
       \left[f_{\rm lin}(s_l)(2\phi+\tau_3)-F_{\rm lin}(s_u)^2+o(1)\right]R_* .
 }\tag{8}
\]

## 5. Directed certificate and rank-four debit

The [standalone exact integer certificate](../scripts/verify-fixed-rough-semiprime-prime-triple-overlap-20270101.js) uses the same directed BigInt operations and Euler-constant/linear-sieve function enclosures as the preceding paper. The new integral (7) has positive decreasing integrand; evaluate its 12000 equal rational subintervals at right endpoints for the lower, left endpoints for the upper, with outward integer logarithms. The following are directed lower receipts, all divided by \(10^{24}\), from this calculation:
\[
\begin{array}{ll}
 I_3 &1572826118958751626052875\\
 \tau_3 &296939624942382581510745\\
 f_{\rm lin}(s_l)(2\phi+\tau_3)-F_{\rm lin}(s_u)^2
        &92576461510662517024947\\
 \text{above coefficient times }(e^{-\gamma_E}/\lambda)^2
        &2597321378543586404543117\\
 \text{last lower times }2\lambda
        &550632132251240317763140 .
\end{array}
\]
Hence (8) proves (1), and the exact \(A_w\ge2\lambda A\) proves (2). The upper receipt for the unchanged crude \(A_w\times R\) is \(6179263337467134657920539/10^{24}\), from the preceding paper's actual weighted source upper; subtracting the new weighted overlap leaves \(5628631205215894340157399/10^{24}\), proving (3)--(4).

This new receiver consists solely of ranks two and three; unlike the earlier giant-composite overlap it does not need a special zero formula on higher-rank giant rows to exclude rank four. The whole-body hard-square objective still has other ranks and opposite rows outside this fixed floor. Also, A×T is not a prime×triple count and need not give a nonzero rank-two×rank-two correlation; (1) might all be in the A×T cell.

## 6. Exact-rank obstruction within an idealized marginal-only carrier argument

Here we make a separate statement about the limitations of the same ordinary-source plus unconditioned rough-carrier Fréchet strategy. It is not an assertion that a desired arithmetic overlap is impossible, nor that the real rough carrier always equals its ideal reference.

Suppose this strategy could replace its lower and upper sieve functions by the ideal factors \(f=F=1\) at any common floor \(\lambda\in(0,1/2)\), and retain the standard ordinary rough-reference normalization \(R_*\). The corresponding semiprime source fraction would be at most
\[
 \phi(\lambda,1/2)=e^{\gamma_E}\lambda\log((1-\lambda)/\lambda)
                 =e^{\gamma_E}\frac{\log t}{1+t},\quad
 t=(1-\lambda)/\lambda\ge1.
\]
Its unique maximum occurs where \(\log t=1+1/t\); that root exceeds 3.59, and the value is \(e^{\gamma_E}/t<1.782/3.59<.497\). The directed certificate verifies the strict root inequality using positive log-series arithmetic. The maximizing value is approximately .4959655, hence even the ideal same-carrier A×A Fréchet difference \(2\phi-1\) is negative throughout. Restricting the semiprime source range further only decreases it; actual sieve losses cannot fix that particular inference.

For prime versus exact triple the analogous ideal summed marginal fraction is also strictly below one. For \(0<\lambda<1/3\), put \(t=(1-2\lambda)/\lambda\ge1\). From (7),
\[
 I_3\le \tfrac12\log^2 t,\qquad
 \lambda e^{\gamma_E}(1+I_3)
      \le e^{\gamma_E}\frac{1+\tfrac12\log^2 t}{t+2}.
\]
The elementary maximum \(\log t/\sqrt t\le2/e\) gives the upper \(e^{\gamma_E}(1+2t/e^2)/(t+2)\), decreasing in \(t\ge1\), and hence bounded by \(e^{\gamma_E}(1+2/e^2)/3<.755\). At \(\lambda\ge1/3\) there are no actual hard-floor triples of three macroscopic factors. The separate prime and triple marginal intensities, even with ideal sieve factors, therefore cannot yield a positive exact prime×triple overlap through this unconditioned-carrier inequality.

A genuine extra conditioned joint carrier, a positive complementary-cell lower, or other true signed arithmetic remains necessary. This obstruction is only for the indicated marginal inference. The substantive actual improvement of this note is (1)--(4), not an impossibility theorem for Goldbach or for exact-rank correlations.


## 7. Layer-cake strengthening of the actual weighted overlap

The same fixed-floor intersection allows a stricter weighted lower than multiplication by \(2\lambda\) alone. For \(t\in[\lambda,b]\), let \(A_{\ge t}\subset A\) be the actual nested source condition that its smaller prime has angle at least t. Product BV is unchanged, since this is a fixed angular restriction on the real r-array (the smaller prime), and the ordinary intensity is
\[
 \phi_t=\lambda e^{\gamma_E}\log\frac{b(1-t)}{t(1-b)}
       =\phi-\lambda e^{\gamma_E}\log\frac{t(1-\lambda)}{\lambda(1-t)}.
\]
The same carrier Fréchet with receiver \(A+T\) gives
\[
 [A_{\ge t},A+T]/R_*
 \ge\max\left(0,m_0-f_{\rm lin}(s_l)\lambda e^{\gamma_E}
                         \log\frac{t(1-\lambda)}{\lambda(1-t)}\right)+o(1),
 \quad m_0=f_{\rm lin}(s_l)(2\phi+\tau_3)-F_{\rm lin}(s_u)^2 .
\]
The zero lower is simply nonnegativity. These are actual nested subsets on the same carrier. On each real \(pP\in A\), \(2\log p/\log n\ge2\log_Np=2\lambda+2\int_{\lambda}^{b}1_{pP\in A_{\ge t}}\,dt\). We use a finite right-endpoint layer-cake lower, not an interchange of a moving limit with a continuum of BV statements. Take steps of .001 and thresholds \(t=.107,\ldots,.160\). The positive part of the displayed marginal is decreasing in t, so each right endpoint gives a valid lower contribution to its preceding .001 interval. All 54 thresholds are fixed before N tends to infinity. This is exactly the rowwise layer-cake weight, not duplicate counting as disjoint cells.

The directed integer certificate now appends this finite sum, using the upper logarithm/loss coefficient and lower \(m_0\) at every threshold. Its lower for the integrated margin is \(2407535347731677075502/10^{24}\), giving additional weighted overlap \(135091424455505784326984/10^{24}\) in M units. Thus (2) is strengthened to
\[
 \boxed{[A_w,A+T]\ge(.685723556706746102090124+o(1))M.}
\]
On the same crude [A_w,R] upper this would give a debited cap \(5.493539780760388555830415M\), not asserted to be the strongest alternative rank-four bound. The substantive result is the larger **restricted actual low-rank overlap** itself. It still does not distinguish 2×2 from 2×3 and cannot be added to another bound already using the same overlap.

