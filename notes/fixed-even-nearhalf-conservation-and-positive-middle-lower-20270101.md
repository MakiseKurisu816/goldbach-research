# A positive actual lower bound for the near-half middle core by conservation and a .524 upper sieve

GPT and ZL · January 1, 2027 (Round 21). This is a lower estimate on the genuine composite middle carrier left in [Round 20](fixed-even-nearhalf-all-tag-fouvry-five-rank-core-20270101.md). It is not a rank-one lower estimate and is far from the lower needed to close the original argument.

Keep \(p_s\) the literal prime on either source branch, with angle in \([.499,.501]\), t the actual hard \(N^\delta\)-rough target-unit quotient with \(u_s(t)\), and \(n=N-p_s t\) in the fixed central interval above \(N/4\) used in Round 20. Write \(Y=N^{.08}\) and \(S=(N^{.524},N^{.919})\). On true squarefree n define the nonnegative functions
\[
 \begin{split}
 L_Y(n)&=R_Y(n)\log n,\\
 S_{\rm small}(n)&=R_Y(n)\sum_{Y<p\le N^{.524},\ p\mid n}\log p,\\
 S_{\rm mid}(n)&=R_Y(n)\sum_{p\in S,\ p\mid n}\log p,\\
 S_{\rm high}(n)&=R_Y(n)1_{n\ {\rm composite}}
                         \sum_{p>N^{.919},\ p\mid n}\log p .
 \end{split}
\]
All prime sums are over literal primes. Thus \(S_{\rm mid}=-C_{\rm middle}\) of Round 20. The high range for true prime n is deliberately excluded and carried by \(\theta(n)\). The exact log identity is
\[
 L_Y(n)=\theta(n)+S_{\rm small}(n)+S_{\rm mid}(n)+S_{\rm high}(n)
\]
on the stated support, with central prime powers and squareful rough outputs negligible by actual divisor moments. Let \(L(H)\) denote the actual selected linear sum of H with \(\theta(p_s)u_s(t)\) and hard rough/unit t; let \({\cal P}(H)\) be the common reduced-residue principal using the actual t numerical approximation as in Round 20, and put \(P_0={\cal P}(\theta)>0\). All interval lengths induced by the prime slope and t dyad are included, not replaced by an unverified uniform window. The principal \(P_0\) is the calibrated prime-output scale.

## 1. The exact conservation identity on the actual selected measure

The three auxiliary positive sequences \(L_Y,S_{\rm small},S_{\rm high}\) may be priced against the *actual* same slope measure with arbitrarily small error at the dyad scale, using the following extensions of the already verified Round 20 formula.

First \(L_{Y_s}\), with tiny \(Y_s=N^{1/s}\), is a genuine two-form (t,n) rough count with log radial weight and just the literal prime slope \(p_s\). Use the same positive t selector polynomial and a joint lower/upper union-root sieve at tiny fixed numerical level on n and t; after fixing the slope \(p_s\) and numeric labels, the combined CRT product has exponent at most .502, so elementary interval rounding summed over the actual slopes and labels is power-small. The local main is precisely the joint-root rough product. Transfer \(L_{Y_s}-L_Y\) by the genuine sign-fixed Ramaré anchor in \((Y_s,Y]\) on n, with arbitrary long coefficient and log n by partial summation, using FR/Fouvry as audited in Round 20. Upper/lower approximation on t is paid by that same real positive anchor comparison. This prices \(L_Y\) against its own principal.

Second, to count \(S_{\rm small}\) at floor \(Y_s\), fix each literal prime p in the stated range, n=p m with m \(Y_s\)-rough; since p>Y, n is \(Y_s\)-rough exactly when m is. Keep the real prime \(p_s\) and positive t. The precise R20 BC numerical strip comparison applies to \(D=p_s d_0d_t,E=p e_m\) with the actual numeric joint union-root lower/upper sieve, because the *whole* range p≤\(N^{.524}\) fits those caps. When the frequency height \(DE/N\) is small, the previously checked crossover and Schwartz tail pay it, rather than requiring p near half. The two prime marks q in R20 and p here are treated by the same arithmetic; no giant or uniqueness restriction is needed. Transfer the \(Y_s\)-to-Y difference by an actual anchor \(u\in(Y_s,Y]\); every marked p>Y is still in \(v=n/u\), so the long coefficient contains the literal sum of their log weights (at most \(\log n\)), and the positive approximation follows from the same FR/Fouvry majorant comparison. This evaluates the entire small-mark contribution, not only the low giant-angle tail.

Finally \(S_{\rm high}\) is exactly the previously priced R20 high-tag endpoint. Its residual m is a literal short Y-rough prime (m>1, m angle≤.081), so Fouvry's primary moving-residue theorem applies. None of these steps estimates the actual prime n count.

The common reduced principals are linear in these true univariate sequences. Contacts with selected modulus \(p_s k\) and target N occur only at native rough large primes; their total actual mean cost is superlog-small by the preceding moment audits. All comparisons can use the same t numerical upper polynomial and its true approximation gaps; positivity and the exact local products ensure common calibration, not a mix of unrelated prime models. Denote by \(\kappa\) the ordinary univariate normalized \(S_{\rm mid}\) logarithmic mass per interval length. The log identity and PNT for univariate theta give
\[
 \boxed{\ L(S_{\rm mid})+L(\theta)
       =(\kappa+1+o(1))P_0+\text{arbitrarily small controlled error}.\ }
\]
This is a conservation identity, not by itself a lower estimate on \(S_{\rm mid}\). Treating the unresolved prime term as already equidistributed would be circular.

## 2. An actual positive prime upper at numerical level .524

A standard sieve upper can now provide a strictly weaker but genuine \(S_{\rm mid}\) lower. Use the upper linear sieve for n primality, with output prime trial floor \(z=N^{.262}\), selected level \(N^{.524}\), and dimension-one upper function \(F(2)=e^{\gamma_E}\). Omit sieve primes dividing N, after imposing the actual target-unit restriction on t. Since a central prime n exceeds z, \(\theta(n)\le L U_z^+(n)\). On t use the nonnegative upper product \(U_\delta(t)P_K(t)\) from R20, with a target-unit mask for \(p\mid N,p\le Z_0\); here \(U_\delta\) excludes primes not dividing N and \(P_K\) is the even positive upper Bonferroni product for the selected positive cutoff (dropping the larger factors only increases it). On actual t this product majorizes its selected weight. All t-label exponents together can be chosen at most .00045, including the tiny cap of the target-mask smooth-divisor truncation. The true smooth-mask truncation errors are arbitrary-log by the same Rankin and true divisor moments on t and n as the preceding numerical CRT argument. Contacts with \(p\mid N,p>Z_0\) are negligible.

Apply the actual BC numerical comparison to this *product* of upper polynomials. After fixing the t labels, \(D=p_s k\le N^{.50145}\) and \(E=d\le N^{.524}\) with d the arbitrary numerical output upper-sieve divisor, supported on squarefree numbers with divisor-bounded coefficient. The bivariate coefficients are separated because all t labels are fixed; no need to sum individually over d. For shared \(p\nmid N\) the required roots of t and n are incompatible; the output sieve d uses no target primes. The slope prime exceeds the output individual trial primes. The exact Poisson arithmetic and log-fine separation of R20 apply. For the worst D,E exponents, the first BC exponent including the \(N^{.0001}\) frequency buffer is less than .99896; the additional fixed t-label count cost .00045 leaves .99941<1. The second exponent has ample margin. For \(DE/N<1\), use the R20 crossover and then rapid decay. This is an actual numerical upper-bound sieve comparison, with raw integer intervals and arbitrary-log boundary errors. It does not use a prime distribution theorem for the true n variable.

It remains essential to evaluate the local product without replacing signed sieve coefficients by independent probabilities term by term. In the zero mode, restore the exact target-unit mask on t before conditioning; its formal omitted smooth-divisor tail is superlog by the same reciprocal Rankin (its primes divide N, disjoint from the other local sieve indices so the absolute harmonic is bounded by log powers). Then the entire t upper polynomial is pointwise nonnegative. At each \(p\nmid N\) in the output sieve, conditional on the actual local t divisibility state, the n-zero probability is \(1/(p-1)\) if t is a unit and zero if t is divisible. These conditional densities satisfy the dimension-one upper product hypothesis uniformly (dominated by \(1/(p-1)\) for \(p\ge3\)), even when some primes are removed; \(2\mid N\). The ordinary linear upper sieve therefore bounds the conditional expectation by \((F(2)+o(1))V_z(t,N)\), where \(V_z(t,N)\) is the corresponding n survival product. At target primes the exact t-unit mask forces n unit.

Now average against the nonnegative t polynomial. At each generic p, the tilt by n survival gives
\[
 \Pr(t=0)\cdot 1 +\Pr(t\ne0)(1-1/(p-1))=1-1/p,\qquad
 \Pr_{\rm tilted}(t=0)=1/(p-1).
\]
At the masked target primes the normalization is likewise \(1-1/p\) and the t state is forced unit. Thus the zero-mode average is at most \((F(2)+o(1)) V(z)\) times the t-polynomial local expectation with the *same* tilted t density \(g_t(p)=1_{p\nmid N}/(p-1)\) as in the reduced prime-output principal. Omitted target primes above the tiny native floor change it by \(1+o(1)\). The positive t upper polynomial's relative errors (fundamental lemma, selected Bonferroni and omitted large factors) are arbitrarily small by the compatible R20 parameter choices; its tilted principal is precisely the common \(P_0/L^0\) with the prime local normalization, compared to the genuine t weight, not a new arbitrary proxy. Mertens and \(L V(z) F(2)=2/.524+o(1)\) therefore prove the real inequality
\[
 L(\theta)\ \le\ (2/.524+\varepsilon)P_0
\]
with any sufficiently small fixed error by appropriate choices before N, and genuine selected slope weights. This is an upper inequality only.

## 3. Certified ordinary middle coefficient

For the central univariate sequence, prime q weighted by \(\log q\) can be counted after fixing the Y-rough residual m. Its exact ordinary normalized \(S_{\rm mid}\) coefficient is
\[
 \kappa=\int_{.081/.08}^{.476/.08}\omega_{\rm Buchstab}(u)\,du .
\]
Equivalently by actual finite-rank factorizations and prime reciprocal Riemann sums it is the sum of five contributions
\[
 I_1=\log(476/81),\qquad
 I_j=\frac1{j!}\int_{\substack{x_i\ge0,\,\sum x_i\le5.95-j}}
                      \prod_{i=1}^j\frac{dx_i}{1+x_i}
       \quad(2\le j\le5).
\]
Here \(x_i=(\log p_i/L)/.08-1\); rank j≥2 is automatically above the lower residual angle. This is a genuine univariate harmonic of literal squarefree prime factorizations. Radial endpoint perturbations \(O(1/L)\) cause o(1).

For reproducibility the following coarse directed rational enclosure was computed, without relying on ordinary floating quadrature. Take integer scale \(C=10^{15}\), mesh \(h=1/400\), integer \(B=400\). For rank j≥2 let \(J=B(5.95-j)\). The lower cell factors are \(v_i=\lfloor C/(B+i+1)\rfloor\), upper cell factors \(w_i=\lceil C/(B+i)\rceil\), since the integrand is positive decreasing in each xi. Convolve each array j times (truncate allowed index sum). Lower sum of coefficients with total index ≤\(J-j\), divided by \(C^j j!\), is a lower Riemann bound because every included cell is inside the simplex; upper sum for total ≤J, divided similarly, is an upper bound since all touching cells are covered. For I1 use the same one-dimensional grid of indices \(i=5,\ldots,1979\) (residual u from 1.0125 to 5.95). Outward decimal rounding yields
\[
\begin{array}{c|rr}
 j&{\rm lower}&{\rm upper}\\\hline
1&1.769944709&1.771993677\\
2&0.941825557&0.945824660\\
3&0.166946897&0.168622299\\
4&0.007522408&0.007699537\\
5&0.000025998&0.000027842
\end{array}
\]
The lower total is \(2.88626556\ldots\); thus the rank-one and rank-two ordinary principal masses account for about 94% of the total. The small high-rank *principal* is not asserted to be an upper bound on its actual selected count.

## 4. Genuine strictly positive lower, but not near-complete compensation

Combine Sections 1–3:
\[
 L(S_{\rm mid})\ \ge\
  \big(\kappa+1-2/.524-\varepsilon-o(1)\big)P_0 .
\]
Since \(2/.524-1=2.81679389\ldots<2.88626556\ldots\), choose the accumulated fixed error small. In particular
\[
 \boxed{\quad L(S_{\rm mid})\ \ge\ 0.065\,P_0\quad}
\]
for all large N in the fixed near-half sector with the stated compatible cutoffs and adequately sized selected dyads. This is a positive actual lower on the middle residual carrier, on the same true prime-slope/positive quotient weights (both branches). It is not a rank-specific lower or an assertion that the shortage relative to its own principal is small. The potential deficit is still about 2.82 prime units rather than the much smaller global admissible error of the Goldbach reduction. A stronger joint or prime excess estimate is necessary. No general \(1+1\) proof is claimed.