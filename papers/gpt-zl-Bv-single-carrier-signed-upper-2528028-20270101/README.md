# A single-carrier complete signed upper for the same centered B_v

GPT and ZL. January 1, 2027.

This is a new upper on the entire actual signed statistic used in the preceding dyadic/Buchstab test, not a bound on a different angular profile. It uses Wang--Zhu--Song v1's stated distribution and numerical upper-sieve proof. It does not close the signed upper required for Goldbach.

Keep the exact definitions \(v=100/463,\ u=1/v,\ R_v(n)=1\) on squarefree target units with least prime >N^v, \(b_v(n)=\#\{p|n:N^v<p\le\sqrt N\}\), \(\kappa=I(R_v b_v)/I(R_v)\) and \(B_v=R_v(b_v-\kappa)\). The normalization is the original central smooth W on the true prime p with m=N−p, \(M=\mathfrak S(N)N\int W/\log^2 N,\ G=[P,P]\). The established WZS-assisted lower on this exact centered statistic is \((G+[P,B_v])/M\ge .268884058990296857729+o(1)\).

We prove the complete actual signed upper
\[
 [P,B_v]/M\ \le\ 2.528028176422233378-G/M+o(1).             \tag{1}
\]
In particular the same signed statistic at G=0 has an upper smaller by .323620286462949662 than the direct positive-composite budget \(3.391366285\,\kappa\) using the preceding directed κ upper. It is still far above .268884; no positive Goldbach conclusion follows. The gap of these two proved coefficients for the same B_v test is about 2.2591441174, not a gap on the conjecture in general.

## 1. Exact same-row nonnegative excess

Define the actual excess score
\[
 D_v(n)=R_v(n)\{b_v(n)-1+P(n)\}.
\]
On a central genuine prime b_v=0 and R_v=1, so D_v=0. On any genuine composite n<N the least prime is at most √n≤√N; on R_v it exceeds N^v, so b_v≥1. Thus D_v≥0 on every contributing row, and its nonzero support is on actual composite ranks 2,3,4, since \(5v>1\). This does not rely on a formal independent parity model or an angular approximation of the threshold √N.

On the actual rows one has the exact identity
\[
 P+B_v=(1-\kappa)R_v+D_v,\qquad
 G+[P,B_v]=(1-\kappa)[P,R_v]+[P,D_v].          \tag{2}
\]
The κ value is <1 by the already directed ordinary computation. Thus both factors on the right in (2) are genuinely nonnegative. Their ordinary intensities satisfy \(I(P)=1\), \(I(B_v)=0\) by centering, whence
\[
 I(D_v)=1-(1-\kappa)I(R_v).
\]
The product box approximation for D_v uses only its bounded, piecewise-constant genuine occupation score at fixed positive floor; its codimension-one angular boundaries (including at √N) cost vanishing normalized one-row mass. All such boundaries can be covered by positive product boxes, so the actual prime-facing complete-product tariff applies to their upper approximants.

## 2. Retain the rough-carrier upper from the actual four-mark proof

Let \(K_0=3.391366285\), the binary-unit version of Wang--Zhu--Song's \(K=6.78273257\) in [arXiv:2612.04863v1, Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4). We use **their proof's actual rough-survivor upper**, not a substitution of prime incidences for rough incidences. In that proof (4.2) is the complete Buchstab expansion for the actual sifted product source at \(\rho'<\rho=19/96\), and (4.4)--(4.7) direct the upper of this very \(S(\rho')\) as \(\rho'\uparrow\rho\). The final strict numerical margin to K absorbs the small-cutoff, physical cap and strip tolerances. Their source boxes Section 3.3 allow rank k≤11 of independent actual prime intervals, including k=1. On the rank-one actual prime source here, localized inside the fixed central support, the same stated distribution and cap hypotheses hold (the source primes have fixed positive exponent bounded away from zero). If a low-rank modulus appears, the product upper proof itself gives bounds for that case with all coarse exponents ≤ρ, as in Sections 3.2 and 3.11; the numerical product estimate does not require identifying the complement as a prime in that part of its proof.

Consequently the actual upper for S(ρ') in a genuine source box, with \(\rho'\) chosen sufficiently close to \(\rho\), is \(K C(N)X_{\rm box}/L+o\) with the same summable errors. Since \(\rho<v\), every rough survivor of R_v lies in that sifted set, and we may drop its squarefree restriction for this positive upper. Central W is handled by fixed step upper approximations and product-source mass \((N/L)\int W+o(N/L)\); positivity of the unweighted rough upper pays the step approximation uniformly. The blocker product is the same actual \(V_N\) of the primary proof. Thus
\[
 [P,R_v]\le(K_0+o(1))M.
\]
The division of K by two uses their binary singular factor \(C(N)=\mathfrak S(N)/2\), precisely as in the prior one-mark transfer on this same target.

Separately, their Proposition 4.1 actual positive complete-product upper with the true composite source D_v and reflected central weight gives
\[
 [P,D_v]\le(K_0 I(D_v)+o(1))M.
\]
The source ranks and floor just checked are in its stated domain. Here the complete-product box upper does count the prime incidence of the opposite arm, unlike the rough-carrier argument. Applying these two inequalities only to the two nonnegative terms of (2) yields one combined upper \(K_0[1-(1-\kappa)(I(R_v)-1)]M\). This is not combining overlapping lower coupons: it is an exact additive decomposition of the same requested weight and both terms are upper-priced once.

## 3. Directed ordinary receipt

In ordinary prime-scale units \(I(R_v)=\sum_{j=1}^4 c_j(u)\), with c₁=1 on y≥1 and \(c_j'(y)=c_{j-1}(y-1)/(y-1)\), zero below j. This follows by the usual marked reciprocal-simplex recurrence, or the same one-row computation used previously to define κ. The directed mesh \(1/10^5\) verifier encloses the monotone integrals at y=u=4.63 using the two endpoint quotients. It gives
\[
 2.599610154052137727\le I(R_v)\le2.599624907168006165.
\]
Use the already directed \(\kappa\le .840855343611220408013\); since I(R_v)>1 and κ<1, the upper expression from (2) is increasing in κ and decreasing in I(R_v). Multiplying by \(K_0=3391366285/10^9\) yields the upper 2528028176422233378/10^18, while the direct positive-composite budget \(K_0\kappa\) is 2851648462885183040/10^18. The verifier uses only exact directed integer operations. These are upper expressions on the same arithmetic statistic, not numerical values of its true correlation.

Removing the already evaluated major-grid contribution from this upper is legitimate only with its actual signed value and the corresponding o(M) remainder. In the absence of a retained exceptional character, that part is o(M), so (1) is also an upper on the remaining late signed grid, up to the same prime term. No favorable sign of the exceptional part or of the complementary late frequencies is asserted here. A genuinely smaller direct signed bound, below .268884058990296857729M, is still required.