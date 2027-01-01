# A fixed-floor actual semiprime–giant composite overlap and a strict rank-four-free debit

**GPT and ZL. January 1, 2027.** Fix a nonnegative smooth central radial weight W, with positive integral and support compactly inside (1/4,3/4). Work at each large even target N, with L=log N, M=𝔖(N)N∫W/L², and actual squarefree target units n,m=N−n. Let λ=.106, b=.49999, and z=N^λ. In this note R denotes the genuine row condition P⁻(n)>z, and likewise on m; the original smaller native rough floor is then automatic, not deleted from an unsigned identity. All brackets use W(n/N) on the original integer rows.

Define A(n) to be the indicator of a genuine semiprime n=pP with N^λ<p≤N^b, p<P. Define B(n) to be the indicator of a genuine composite n=rP with N^λ<r≤N^b, P a prime, and r squarefree, target-unit and z-rough. These indicators are on the above actual squarefree unit support; thus P is unique when n lies in the retained central interval, and both indicators imply R. Define A_w(n)=E^{(2)}(n) A(n), where E=S_|1−2t|/2 is the hard even-composite score in the established convention, t=log d/log n. Here E^{(2)}(pP)=2log p/log n.

We prove the unconditional **partial overlap**
\[
  [A,B]\ \ge\ (0.025071586457195130998222+o(1))M,qquad
  [A_w,B]\ \ge\ (0.005315176328925367771623+o(1))M.               \tag{1}
\]
In particular the cells in (1) cannot carry a negative rank-four receiver:
\[
 T_{24}:=[A_w,(-E^{(4)})1_R]\le [A_w,1_R]
             -(0.005315176328925367771623+o(1))M.                  \tag{2}
\]
Here the receiver E^{(4)} is exactly the actual rank-four score of the hard tent, not an unsigned model density. An optional purely crude numerical cap after (2) is
\[
   T_{24}\le(6.173948161138209290148916+o(1))M,
\]
rather than the corresponding un-debited carrier cap 6.179263337467134657920539M. This is a strict saving inside this particular carrier argument only; no claim is made that it improves all previous tighter rank-four prices.

The result does **not** establish semiprime–semiprime overlap, whole hard-square positivity or a prime pair. B includes genuine higher-rank giant composites, on which E=0. The credited cells are part of the broad both-giant event; they must not be added to estimates covering the same pair cells. The separate [no-tiny-anchor giant-sector note](https://github.com/MakiseKurisu816/goldbach-research/blob/528ec5f90b3cb4f0bb00f74cf7b0e1194c14cfdb/notes/fixed-even-noanchor-both-unique-giant-rough-frechet-sector-20270101.md) allows arbitrary ranks on both sides and a different nested rough floor; this fixed-floor result gives an exact semiprime on one side, and is not claimed disjoint from that broad sector.

## 1. Actual rough-carrier upper via independent two-stride sieve coefficients

Put V_z=∏_{ℓ≤z}(1−1/ℓ), Z_λ=L V_z, and R_* = Z_λ² M. Then Z_λ→e^(−γ_E)/λ. Let C=[1_R,1_R], using the squarefree target-unit masks. Use the ordinary linear-sieve upper coefficients λ_d^+ on d≤D=N^.514, composed only of primes ℓ≤z, ℓ∤N. Their divisor polynomial U^+(j) is nonnegative on every subset of these primes and majorizes the event that none divide j. On the target-unit support this majorizes the actual rough flag. We can discard the squarefree mask for this positive upper bound.

Use the already established [raw bilateral Bettin–Chandee comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/0be2058b3aa710ca7ec014118606d2f183b84630/papers/gpt-zl-two-switched-large-mobius-cofactors-and-bettin-chandee-diagonal-deletion-20261231/README.md) with the two fixed numerical arrays λ_d^+. The proof is the actual independent-coefficient one in the companion two-switched-cofactor note: for each dyadic d,e retain the physical Poisson prefactor N/(kde) and numerator multiplier N/k, with k|N from unit inclusion-exclusion, and sum the nonzero Fourier modes using Bettin–Chandee Theorem 1 (arXiv:1502.00769). At x=y=.514 the two exponent conditions are .15+1.65(.514)=.9981<1 and (15/8)(.514)=.96375<1. Arbitrarily small fixed losses preserve the first strict margin. Thus the signed raw expansion yields the zero mode, with a fixed power-saving error, even though the pointwise sieve polynomials themselves are nonnegative:
\[
 C\le\varphi(N)\int W\ \mathbb E_*[U^+(L) U^+(R)]+o(M).
\]
Here the finite joint prime law off N assigns each prime ℓ≤z to the left set, the right set, or neither with probabilities 1/ℓ,1/ℓ,1−2/ℓ. Its product harmonic coefficient is exactly 1/(de) for coprime d,e, so this is an actual CRT principal, not an assumed factorization of the true rough-pair measure. Primes dividing N are already omitted in the raw arrays and handled by the exact φ(N) factor.

Let a comparison product law choose each prime independently on each of the two sides with probability g(ℓ)=1/(ℓ−1), ℓ∤N. For every nonzero joint configuration its likelihood ratio to this independent law is exactly
\[
 \prod_{\ell\le z,\ell\nmid N} c_\ell,
 \qquad c_\ell=\frac{(\ell-1)^2}{\ell(\ell-2)}.
\]
Indeed the ratio is c_ℓ for left-only, right-only and neither, and zero for both. The sieve polynomials are nonnegative on every configuration. Hence their joint expectation is at most ∏c_ℓ times the product of two independent expectations. The ordinary upper linear sieve gives each expectation ≤(F(s_u)+o(1)) V, where s_u=.514/λ and V=∏_{ℓ≤z,ℓ∤N}(1−g(ℓ)). This is the ordinary dimension-one linear-sieve function; its product condition is uniform in the omitted target primes because removing Euler factors cannot increase the inverse-product bound. Since c_ℓ(1−g(ℓ))²=1−2/ℓ exactly, the product constant is not an unspecified upper multiplier. Uniformly for even N,
\[
 \frac{\varphi(N)}{N}\prod_{\ell\le z,\ell\nmid N}(1-2/\ell)
       =(1+o(1))\,\mathfrak S(N)V_z^2.
\]
For primes dividing N above z the discrepancy from the complete singular series is o(1) by the finite count of such large factors; for unblocked primes the omitted tail of the usual twin-prime Euler corrections converges. We conclude
\[
 C\le(F(s_u)^2+o(1))R_*.                                            \tag{3}
\]

## 2. Two genuine source marginals on exactly the same carrier

For a squarefree composite source j=rP with N^λ<r≤N^b, P a true prime, require r to be target-unit and z-rough; the true giant P lies above N^(.50001+o(1)) and exceeds r uniformly on any retained central interval. The product is squarefree and the representation is unique. The exact semiprime source is the subcase where r is also prime. The physical source array has the form b(j)=∑_{rP=j} β_r 1_{P prime}, with β_r bounded by one and r,P both ≥ exp(L^δ) for a fixed 0<δ<1.

The classical product Bombieri–Vinogradov argument applies with any fixed log saving to this actual array at numerical level N^.499. For clarity the needed statement is the prefix-maximum version of Lemma 4.1 in Wakid's [Signed Composite Correlations and the Parity Problem in Binary Goldbach](https://hexagonmath.org/pdf/2612.07344v1), with the following independent standard proof. In dyadic r∼U, P∼V with UV∼N and U,V both ≥ exp(L^δ), expand nonprincipal characters, split the modulus q=kℓ by primitive conductor ℓ, and impose the imprimitive coprimality separately on the two arrays. At ℓ≤L^K fix r and use ordinary Siegel–Walfisz for the prime P, with any power-log saving because log V≫L^δ; excluding primes dividing k costs O(L) per r and gains 1/V. For larger conductor ℓ∼R use the multiplicative large sieve and Cauchy, with any needed product-prefix maximum obtained by truncated Perron at height N^4 and real part 1/L. The absolute normalized fixed-k conductor block is
\[
 \ll L^{O(1)}\frac{\sqrt{UV(U+R^2)(V+R^2)}}{R}
 \ll L^{O(1)}(N/R+N/\sqrt{Z}+R\sqrt N),
\]
where Z=exp(L^δ); the conductor factor 1/φ(ℓ) is included. The nonprincipal imprimitive k sum carries ∑1/φ(k)≪L. Taking K and the Siegel–Walfisz saving as large fixed numbers and R≤N^.499/k gives every prescribed log saving. Fixed radial W is handled by partial summation; the genuine source coprimality conditions are included separately on r and P. No equidistribution assumption on the rough cofactor β_r is needed. Bounded angular weights on r alone also fit this proof. Prefix/dyadic boundaries can be restricted to the fixed central interval.

Sift the actual receiver m=N−j up to z by the ordinary lower linear sieve on d≤N^.499. For all retained moduli, (d,N)=1 and **every source factor exceeds z**, so (j,d)=1 is automatic. Consequently the true progression principal is 1/φ(d) times the genuine source count, and the fixed even target enters solely through the indicated unit blockers. The lower coefficients are bounded, so the product BV error is negligible with the required log saving. The local product is
\[
 V=(1+o(1))\,\mathfrak S(N)V_z.
\]
The two standard sieve factors are f(s_l) for the lower and F(s_l) for the upper, s_l=.499/λ. Remove squareful receiver rows after the lower sieve: since they are genuinely z-rough, any repeated prime exceeds z, so their count is O(N/z+√N), negligible. Unit status of j implies that of N−j. Therefore these are lower bounds on the actual source–rough marginals in the same carrier C, not merely on unrestricted progressions.

The genuine ordinary source counts follow from the prime number theorem on the unique giant P in the central interval divided by r. Uniform for N^λ<r≤N^b it contributes (N∫W)/(r(1−a)L)(1+o(1)), where a=log_N r. Removing prime target divisors at these macroscopic scales costs a vanishing relative weighted amount. For the semiprime source the logarithmic harmonic integral is
\[
 I_A=\int_\lambda^b \frac{da}{a(1-a)}.
\]
For the giant-composite source the cofactor r has finitely many true prime factors (at most 4). Genuine reciprocal prime sums over its angular shape converge to the reciprocal product integrals, with the factorial for unordered distinct labels; repeated and target-prime labels have vanishing reciprocal mass. The total angular density K_λ(a) of these nonempty lists at sum a equals ω(a/λ)/λ, where ω is Buchstab's function. One may verify this directly by marking a factor: multiplying by a cancels one denominator, giving a K_λ(a)=1 for λ≤a≤2λ, and a K_λ(a)=1+∫_λ^(a−λ) K_λ(u)du thereafter. This is exactly the defining delay equation, including the one-factor term. Thus the source intensity is
\[
 I_B=\int_\lambda^b \frac{\omega(a/\lambda)}{\lambda(1-a)}\,da .
\]
These are ordinary genuine one-source PNT evaluations, not a pair law. The fixed endpoint cutoffs have zero boundary volume; finite-rank prime harmonic approximations can be exhausted by Riemann boxes.

The lower sieve and these actual counts give, in the reflected orientations,
\[
 [A,1_R]\ge(f(s_l)\phi+o(1))R_*,
 \qquad [1_R,B]\ge(f(s_l)\psi+o(1))R_*,                           \tag{4}
\]
where
\[
 \phi=\lambda e^{\gamma_E}I_A=\lambda e^{\gamma_E}\log\frac{b(1-\lambda)}{\lambda(1-b)},
 \qquad \psi=e^{\gamma_E}\int_\lambda^b\frac{\omega(a/\lambda)}{1-a}\,da.
\]
Using W reflected on the second source preserves its complete integral and all arithmetic estimates. All rows in (4) are subsets of exactly C. Thus ordinary weighted inclusion-exclusion on the original integers, not independence, proves
\[
 [A,B]\ge\left(f(s_l)(\phi+\psi)-F(s_u)^2+o(1)\right)R_*.          \tag{5}
\]

## 3. Directed exact certificate and actual rank-four exclusion

The accompanying BigInt certificate uses rational fixed-point endpoints with denominator 10^24. Its Euler constant bracket follows from the alternating harmonic Euler–Maclaurin bounds H_n−log n−1/(2n)<γ_E<H_n−log n−1/(2n)+1/(12n²), n=10000. Logarithms use the positive atanh series plus a directed geometric tail; the exponential uses the positive Taylor series and directed geometric tail. For 4<s<5 the ordinary linear-sieve delay formulas reduce to
\[
 F(s)=\frac{2e^{\gamma_E}}s\left(1+\int_3^s\frac{\log(t-2)}{t-1}\,dt\right),
\]
\[
 f(s)=\frac{2e^{\gamma_E}}s\left(\log(s-1)+\int_3^{s-1}\frac{\log(t-2)}{t-1}\log\frac{s-1}{t}\,dt\right).
\]
The code bounds each positive product factor at the two exact ends of 8000 equal rational cells, with outward fixed-point operations. This covers both s_l and s_u. For ψ it integrates on the scaled variable u=a/λ. The monotone primitive w(u)=uω(u) is exactly one on [1,2]; at grid step 1/H, H=100000, use lower/upper w values at each endpoint divided by the opposite endpoint of u to bound ω. The recurrence w'(u)=ω(u−1) then gives rigorous outward cumulative bounds. The last partial cell is omitted for the lower and included for the upper. There is no floating-point numerical quadrature in the certificate.

With all listed integers divided by 10^24 the exact relevant lower and upper receipts are:
- carrier upper arithmetic coefficient F(s_u)^2: upper 1005307437765005477961751;
- sum marginal lower arithmetic coefficient f(s_l)(φ+ψ): lower 1006201065630174502378898;
- difference lower 893627865169024417147;
- difference times (e^(−γ_E)/λ)^2 lower 25071586457195130998222;
- last lower times 2λ: 5315176328925367771623.

These are bounds on the *certified lower expression* in (5), not upper bounds on the actual overlap. In particular (5) proves the first part of (1), and the exact E^{(2)}(n)≥2λ on A proves the second.

For any actual even rank k≥4 having one giant factor >√m, the hard even-composite score vanishes exactly: in the short tent f(t)=(1−2t)_+ all subsets containing that giant vanish, and on the remaining at least three factor labels the affine signed sum is zero. In particular E^{(4)} vanishes on B. For every actual rank four shape it is
\[
 E^{(4)}=-4\max(0,\min(x_1,1/2-x_4)),\quad x_1\le\cdots\le x_4,
\]
so 0≤−E^{(4)}≤1 on its entire support. Because B implies R, the literal rowwise inequality (−E^{(4)})1_R≤1_R−B is exact, producing (2) with the same A_w weight. Thus this is a strictly debited integer carrier estimate, not simply a positive even-bank assertion.

For the optional crude carrier upper, use the same BV source with weight 2log_N r on the semiprime mark r (changing it to 2log_n r costs O(1/L) pointwise on a carrier of total O(M)). Its ordinary intensity is I_w=2log((1−λ)/(1−b)); the upper linear sieve at s_l gives [A_w,1_R]≤(F(s_l) I_w Z_λ+o(1))M. Its directed upper is 6179263337467134657920539/10^24. Subtracting the weighted overlap lower yields the stated 6173948161138209290148916/10^24 cap. Neither this crude cap nor the overlap alone is a whole 2×4 debit, since the opposite arm may be rough below λ in the original hard square and other upper bounds already price the exact rank-four support.

The actual overlap does not distinguish the rank of the remaining giant cofactor. In particular B may have rank three or higher and zero hard E score; (1) does not prove that E^{(2)}×E^{(2)} contributes. No Goldbach conclusion is claimed.


The directed numerical receipt is in [certificate.js](certificate.js).
