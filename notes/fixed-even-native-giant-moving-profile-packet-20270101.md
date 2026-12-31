# Moving native medium profiles: super-subexponential rational packet with a vanishing true error

GPT and ZL · 1 January 2027. Continue [the native giant-profile polynomial packet](fixed-even-native-giant-profile-polynomial-packets-20270101.md). Its finite-floor proof used genuine numerical short labels and complete medium profiles, not independent random profiles. Here the medium cutoff can move, the omitted physical profiles have factorially small true mass, and the error tends to zero rapidly in the target. This is not an estimate of the complementary fixed-target minor arcs.

Keep even \(N\), \(L=\log N\), \(z=e^{\sqrt L}\), actual native rough squarefree target-unit rows \(n=jr,\ N-n=ks\), central weights \(V_i\), fixed angular weights \(v_i\) supported in \((.86,.89)\). Let \(y=N^\delta\), \(d,e\) the actual complete products of primes in \((z,y]\) in \(r,s\); \(D=jd,\ E=ke\). All outside products are genuine squarefree target units and compatible pairs are coprime. Let \(m_N(j,k,d,e)\) be any real mask of absolute value at most one. Fix cap \(c_0=.03\) on \(\log_N(de)\) and the common width parameter \(1\le R\le Q\) in the smooth rational packet \(\mathcal W_{Q,R}\) of the preceding note. The signed physical total \(\mathcal T(m)\) is the actual reflected sign \(\mu(n)\mu(N-n)\) with the original positive weights on the indicated occurrences and this joint mask, with no cap until explicitly specified.

**Theorem.** Fix \(0<a<1/4\) and \(\lambda_0>0\), put
\[
 \delta=L^{-a},\qquad Q=\left\lfloor \exp\bigl(\lambda_0 L^{1-2a}/\log L\bigr)\right\rfloor .
\]
The signed total variation of the actual capped profile rational packet after subtracting its explicit exceptional-exceptional term is
\[
 O\bigl(\mathfrak S(N)N\exp(-c L^a\log L)\bigr).
\]
The true physical omitted cap mass (including every empty long residual) has the same bound. Consequently the **full actual masked reflected sign**, uniformly for \(|m_N|\le1\), has the exact decomposition up to this error
\[
 \mathcal T(m)=\mathcal C_{EE,\mathrm{cap}}(m)
              +\mathcal C_{\mathrm{minor},\mathrm{cap}}(m)
              +O\bigl(\mathfrak S(N)N e^{-c L^a\log L}\bigr).
\]
The complementary term uses \(1-\mathcal W_{Q,R}\) on the real capped cells. In fact the entire packet on the **nonempty-residual** cells beyond the cap is bounded by the same error; one can use the complementary multiplier on all cells with both residuals nonempty. No assertion is made about a rational packet integral of omitted empty-residual atoms considered in isolation. All estimates are at each fixed even \(N\) and are uniform in the numerical mask. The coefficient \(c>0\) depends on the fixed parameters and weights.

There is a related flexible version: for any \(B_0>0\), choose sufficiently small constants \(c_B,\lambda_B>0\), take \(\delta=c_B\log\log L/\log L\) and \(Q=\lfloor N^{\lambda_B\log\log L/(\log L)^2}\rfloor\). The same statements then have error \(O_{B_0}(\mathfrak S(N)N L^{-B_0})\). This gives a larger denominator cutoff for a prescribed inverse-log precision.

## 1. Factorial physical cap-tail bound by a truncated positive marking polynomial

On an actual occurrence let \(S\) be the complete two-arm labeled set of medium primes of the two long cofactors, with \(Z=\sum_{p\in S}\log_N p=\log_N(de)\). Primes are disjoint between arms on target-unit rows. If \(Z>c_0\), a genuine greedy subset of medium labels has total angle in \([c_0-\delta,c_0]\). Put \(t=\log(1/\delta)\),
\[
 w(p)=\exp(t\log_N p/\delta)-1\ge0,\qquad
 P(S)=\sum_{U\subseteq S,\;\sum_{p\in U}\log_N p\le c_0}\prod_{p\in U}w(p).
\]
All subsets of that greedy subset occur in this positive marking polynomial. Its sum over them is exactly the product of \(1+w(p)\) on the chosen labels, hence
\[
 1_{Z>c_0}\le e^{-t(c_0-\delta)/\delta}P(S).
\]
This uses the actual subset inclusion and does not presume a random distribution of medium factors.

Each marked set has true ordered arm-products \(d_0,e_0\) with \(d_0e_0\le N^{c_0}\), specifying the genuine CRT progressions \(n\equiv0\bmod jd_0,\ n\equiv N\bmod ke_0\), together with the original two-sided native rough cutoff. Its coefficient is at most \(\exp(t c_0/\delta)\). Use the same elementary CRT counting and native Bonferroni sieve as in [the unsigned native giant-box count](../papers/gpt-zl-actual-two-giant-cofactor-banks-total-variation-native-20261231/README.md): use adjacent inclusion-exclusion orders \(T,T+1\), \(T=\lceil L^b\rceil\), where \(a<b<1/2\). In the logarithmic-precision version one can instead take \(T=\lceil(\log L)^2\rceil\). The discarded local Euler tail is \(\exp(-\Omega(T\log L))\), which absorbs polynomial powers of \(L\) and the coefficient and harmonic budgets below. The CRT rounding over all short labels and marked products costs at most \(N^{.30+c_0+o(1)}\), because sieve products are at most \(z^{T+1}=N^{o(1)}\), the number of choices of forbidden residue classes is \(2^{O(T)}=N^{o(1)}\), and the coefficients are \(N^{o(1)}\). The number of actual assignations of marks at a fixed numerical product is at most \(2^{\omega(d_0e_0)}=N^{o(1)}\). The squarefree and target-unit restoration costs negligible mass: the native sparse bad integer count is \(N e^{-c\sqrt L}\) up to log factors, mark and short multiplicity at a row is at most \(\exp(t c_0/\delta)\) times fixed divisor powers of the two integers; Cauchy and ordinary divisor moments absorb this cost, since \(a<1/4\) (even \(a<1/2\) suffices here). 

The positive marked CRT principal has an extra reciprocal factor \(1/(d_0e_0)\) relative to the genuine short-label principal. Summing its weights is bounded by \(\prod_{z<p\le y}(1+2w(p)/p)\). Convexity gives \(e^{tu}-1\le(e^t-1)u\) on \(0\le u\le1\). Thus \(\sum_{z<p\le y} w(p)/p\ll e^t\) using \(\sum_{p\le y}\log p/p\ll\log y\). This is uniform in the moving cutoff and needs no relative PNT on exceptionally short intervals. The normalized true positive marking sum is \(O(\exp(C/\delta))\) plus negligible errors, where normalization is by the native unsigned occurrence scale \(A_N\asymp\mathfrak S(N)N\) already verified in the linked count. The physical cap tail therefore costs
\[
 \ll A_N \exp\left(-\frac{(c_0-\delta)\log(1/\delta)}{\delta}+\frac C\delta\right)
 \ll A_N\exp(-c'\delta^{-1}\log(1/\delta)).
\]
These bounds hold for the moving cutoffs as stated. Empty residuals have a whole long cofactor in the medium profile, of angle \(>.85\), so they are included in this real omitted physical mass.

## 2. Uniform primitive prime discrepancy despite moving residual rank

Use [Montgomery–Vaughan 1975, Lemmas 4.1 and 4.3](https://matwbn.icm.edu.pl/ksiazki/aa/aa27/aa27126.pdf#page=3) on the finite-rank residual slots, with the exceptional character defined using \(Q\). On every nonempty true slot the free scale \(X\gg N^\delta\), and the hypotheses \(e^{\sqrt{\log X}}\le Q\le X^{c_4}\) hold uniformly for our choices. In particular \(\log X/\log Q\gg\delta L/\log Q\). 

The uniformity with moving rank is important. For fixed outside \(D=jd\), the residual has only one unsigned or signed color, and the smooth radial/short-angle weight depends on the **total integer** \(n\) and fixed \(j\), not on the identity, order or rank of its remaining primes. Expand each residual as an ordered array with coefficient \(1/k!\), its Möbius sign \((-1)^k\), and \(k\le 1/\delta+O(1)\). When one free slot is varied, all weight total variations are bounded independently of \(k\) (central radial support, smooth \(v,V\), floor and bin endpoints). Let \(H_y=\sum_{y<p\le N}1/p\le\log(1/\delta)+O(1)\), uniformly. For the ordinary nonprincipal/nonexceptional mode, fix the first slot and use the remaining actual reciprocal budgets
\[
 \sum_{k\ge1}H_y^{k-1}/k!\le e^{H_y}.
\]
For principal and exceptional modes telescope each slot, cost \(k\) times, with exact harmonic bound \(\sum_{k\ge1}k H_y^{k-1}/k!=e^{H_y}\ll\delta^{-1}\). Previously replaced slots are continuum integrals against ordinary or exceptional prime measure; absolute harmonic budgets are no larger. Never evaluate a character on a continuous variable.

On a physical bin of length \(H=N/R\), fixing the other labels with product \(U\) restricts the free prime to length \(\le H/(DU)\). The Gallagher–Montgomery–Vaughan normalized prime-log discrepancy summed over primitive characters is bounded by the same length with floor \(X/Q\), times \(\exp(-c\delta L/\log Q)\). Since \(R\le Q\), removing the \(\log p\) weight and partial summation gives \(O(H/(DU\delta L)\exp(-c\delta L/\log Q))\). The discrete principal and exceptional main integrals have a rounding error \(O((\delta L)^{-1})\) per free slot, negligible compared with this bound at the retained scale \(X/Q\gg N^\delta/Q\). Thus after the indicated factorial sums the uniform summed absolute primitive prefix error is
\[
 \ll \frac{H}{DL}\delta^{-2}e^{-c\delta L/\log Q}
     +O\left(\frac{H}{DL}e^{-c' \delta L}\right).
\]
Dropping repeated prime flags for the comparison creates no unbounded-rank multiplicity: an integer with repeated labels has exactly one multiset and total ordered array coefficient \(1/\prod m_p!\le1\). The bad residual integers at scale \(X=N/D\) number at most \(O(X\delta^{-1}/y+\sqrt X)\) from squares and contacts with the \(O(1/\delta)\) prime factors of \(DN\) exceeding \(y\); more sharply the square floor sum is \(O(X/y)\) by counting multiples with primes \(p\le\sqrt X\), with the integer floors bounded by \(X/p^2\). For large contacts the bound is \(O(X/(\delta y))\), as their individual multiples have the same floor bound. The summed bad count over \(O(Q^2)\) primitive characters divided by \(H/(DL)\) is at most a polynomial times \(Q^3/y\), exponentially small on the displayed error scale. This works on every bin prefix, not only in a global average. All residual arrays restore the original actual flags.

The main continuum densities are exactly the previous ones with \(\delta=\delta(N)\), namely signed ordinary density
\(-\mu(D)\rho(w/\delta-1)/(wDL)\) and exceptional density \(+\mu(D)J_\delta(w)(n/D)^{\sigma-1}/(DL)\), both multiplied by the original smooth weights, \(w=\log(n/D)/L\). There is no empty residual atom in this argument. The absolute total primitive prefixes are \(O(H/(DL)\delta^{-2})\) by the discrepancy and bounds of these densities. On capped cells \(w\ge .80\).

## 3. Smooth packet, uniform arithmetic weights and error

The local Gauss-pair arithmetic bound of [the preceding native profile note](fixed-even-native-giant-profile-polynomial-packets-20270101.md) holds uniformly in all numerical \(D,E\), since they are squarefree, coprime and rough above the native \(z\), even when they meet \(q\). Its bound is \(O(\mathfrak S(N))\); the extra product over rough primes dividing \(DE\) differs from one by \(O(L/z)\). The proof does not depend on fixed \(\delta\). The common smooth Fourier kernel and double Stieltjes on physical bins, summing primitive absolute values inside each integral, therefore give per cell the usual factor \(\mathfrak S(N)N/(DE L^2)\) times a polynomial power of \(\delta^{-1}\) and \(\exp(-c\delta L/\log Q)\). The weighted sum of bin pairs is \(O(R)\), uniformly \(1\le R\le Q\). The outside harmonic budget remains
\(\sum_{j,d}1/(jd)\ll\sqrt L\cdot\delta\sqrt L=\delta L\), by the native short-label comparison and the medium Euler product, valid for the present moving \(\delta\). Thus the total discrepancy estimate, including arbitrary joint mask, is at most
\[
 \ll\mathfrak S(N)N\,\delta^{-C}e^{-c\delta L/\log Q}
\]
for an absolute finite \(C\) depending only on the fixed smooth multipliers. On capped cells, the ordinary principal-principal and mixed principal-exceptional products are bounded by this same scale with factorial factors instead, since one principal already supplies \(\rho(.80/\delta-1)\); the other continuum density is at most \(1/(\delta DL)\) or its right analogue. In particular these terms are \(O(\mathfrak S(N)N\exp(-c\delta^{-1}\log(1/\delta)))\), without any separate assertion that the exception is absent. The explicit EE term per cell is exactly the arithmetic/continuum formula in the preceding note, with the current cutoff \(Q\).

For nonempty-residual cells exceeding the cap, there is no need to retain the \(.80\) bound: \(w\ge\delta\), and both signed and unsigned density magnitudes are \(O(1/(\delta DL))\). The outside harmonic tail itself is factorially small by Rankin:
\[
 \sum_{d>N^{c_0/2}}\frac1d
 \le e^{-tc_0/(2\delta)}\prod_{z<p\le y}(1+p^{-1+t/(\delta L)})
 \ll\delta\sqrt L\,\exp(-tc_0/(2\delta)+C/\delta).
\]
Indeed at least one of \(d,e\) exceeds \(N^{c_0/2}\); the same convexity argument as Section 1 bounds the extra Euler tilt. All two-mode main terms, including EE, in that nonempty tail plus their uniform discrepancy are therefore factorially small on the total native scale. The free slot scale is still at least \(y\), so Section 2's proof is unchanged even when \(D>N^{.18}\) in this tail.

For \(\delta=L^{-a}\) as in the theorem, \(\delta L/\log Q=\lambda_0^{-1}L^a\log L\) and \(\delta^{-1}\log(1/\delta)=a L^a\log L\); polynomial losses are absorbed. For the flexible logarithmic-precision choice, both are sufficiently large multiples of \(\log L\) by the two choices of constants. This proves the displayed packet total variation and the physical decomposition.

The exceptional-exceptional coefficient has the same conductor quotient restriction as before. On capped cells its absolute normalized magnitude is additionally bounded by
\[
 \ll \exp(-1.60(1-\sigma)L)
       \prod_{\substack{p\mid f,\ p\nmid N\\p\ {\rm odd}}}(p-2)^{-1},
\]
using the two residual lengths \(\ge N^{.80}\) in their radial factors. The odd part of a primitive real conductor is squarefree, so the product is \(O((f/(f,N))^{-1/2})\) up to the bounded 2- and 3-parts. A sufficiently small missing-conductor factor does not guarantee smallness; the near-zero, high-overlap case remains explicit. 

The estimate is a vanishing error on a genuine complete-profile rational-sector decomposition, even with moving roughness and arbitrary bounded numerical masks. With \(\delta=L^{-a}\) it is also negligible at the smaller usual prime-pair scale \(\mathfrak S(N)N/L^2\), except for the retained potential EE and complementary weighted minor-arc terms. There is still no control on those complementary full signs at each target. Strong Goldbach remains open.
