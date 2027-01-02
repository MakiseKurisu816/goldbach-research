# R106 — Actual same-orbit complex zero-cluster budget and shallow nonmatching receiver suppression

January 2, 2027. Fresh main ef4db6380069c5724b341e421ca3d01caeb2eef1. This is a fixed-target restriction on the *actual* bounded-height zeros of the remaining ordinary aligned complex B-twist orbits of the original .405 annulus, not a scalar real-colour profile argument or a density-one target statement. It gives an unconditional numerical exclusion of close multiple/shallow zeros and a corresponding absolute amplitude saving on genuine nonmatching rank-two receiver terms. It does not pay the same-character coherent terms, deeper zeros, or remaining frequencies.

## 1. Setting and a positive log-derivative cluster inequality

Use the genuine fixed compact data of the [all-twist prime-minor reflection](../papers/gpt-zl-all-twist-prime-minor-reflection-prime-only-antisymmetry-20270101/README.md), and its literal pure-semiprime receiver U_eta^0. Keep a fixed B, bounded zero-gap cutoff K, bounded zero height H_0, and the original actual selected representative chi_g of conductor r<=N^.405 with r/(r,N)<=V. Every primitive induced twist psi_xi=(chi_g xi)*, xi mod B, is nonprincipal since the principal B-orbit is absent. All conductors divide the common q_*=[B,r], differ from r by at most fixed B factors, and log q_psi/L = kappa_N+O_B(1/L) where kappa_N=log r/log N<=.405, L=log N. Do not assume the actual B-twist zeros occur independently.

Choose finitely many actual labels j=(xi_j,gamma_j) with |gamma_j|<=H_0, one centre for each chosen cluster in the indicated B-twist L-function. Centres associated to the same xi are required to be separated by at least S/L, S>0 fixed; centres from distinct twists need no separation whatsoever. For each label let Z_j(t), for fixed t>0, be the sum over any assigned finite subset of actual zeros rho=beta+i gamma of L(s,psi_xi_j) of the positive numbers

    Z_j(t)=sum_rho (t+b_rho)/((t+b_rho)^2+L²(gamma_j-gamma)^2),
       b_rho=(1-beta)L.

The proof allows repeated zeros with their actual multiplicities. The assigned sets need not exhaust the zeros; the compactification already bounds the number of retained indexed occurrences for fixed gap cutoff. We may assume finitely bounded number of labels and assigned occurrences as in the original compact data.

**Actual parameterized zero budget:**

    sum_j [t Z_j(t)-kappa_N t/2]_+²
       <= 1 + pi² t²/(3 S²) + o(1).                         (R106-Z)

When all xi_j are distinct, the S term is absent. When there is only one centre, the S term is likewise absent. All errors are uniform for fixed t,S,K,H_0,B and the prescribed compact cardinality bound.

### Proof

Induce all characters to the common q_*, and write z_j(n)=chi_g(n)xi_j(n)n^{-i gamma_j} on q_* units. At sigma=1+t/L use the positive quadratic on actual integers

    0 <= (1/L) sum_{n>=1,(n,q_*)=1} Lambda(n)n^{-sigma}
                    |1+sum_j B_j z_j(n)|²,

where the B_j>=0 are bounded nonnegative real parameters, allowed to depend on the actual zero data. Absolutely convergent sum at sigma>1. This is exact one-variable Dirichlet series positivity, not positivity of the two-row Goldbach functional.

The normalized principal diagonal is 1/t+o(1). The cross term with 1 is the normalized real part of the negative logarithmic derivative at sigma+i gamma_j. The classical completed primitive logarithmic derivative identity for a nonprincipal character at bounded height is

    -Re L'/L(s,psi)= (1/2)log q_psi + O_{H_0}(1)
                     -sum_{rho} Re 1/(s-rho),

where the nontrivial zero summands are nonnegative for sigma>1. Dropping the unassigned zeros and replacing the fixed twist conductor factor by O_B(1) gives

    F_j:=L^{-1} Re sum_{n unit} Lambda(n)n^{-sigma} z_j(n)
             <= kappa_N/2 - Z_j(t) + o(1).

The extra Euler terms from inducing or restricting to units cost only o(L), uniformly: bound their absolute sum by sum_{p|q_*} log p/(p-1); splitting at L² gives O(log²(2L)) by an elementary integer bound below and sum log p<=log q_*=O(L) above. The completed identity and zero-free line at Re s=1 are standard; see Iwaniec–Kowalski, *Analytic Number Theory*, Ch. 5, and the earlier repository bounded-height zero-packet note §5.

For j,k with distinct twists xi_j != xi_k, the ratio character is induced by a fixed nonprincipal B-character xi_j conjugate(xi_k); its logarithmic derivative is uniformly bounded on Re s=1+t/L, |Im s|<=2H_0 (fixed finite family, no zeros on Re s=1). Thus its normalized cross real part is o(1). For identical xi, the ratio is principal; then its normalized real part is

    t/(t²+L²(gamma_j-gamma_k)²)+o(1),

from the zeta pole and the same unit flag bound. The remainder of -zeta'/zeta(s) after subtracting 1/(s-1) is uniformly bounded on the stipulated compact neighbourhood of the line. For each fixed twist, ordering its centre heights, the total off-diagonal normalized real row-sum is at most

    2 sum_{n>=1} t/(n S)² = pi² t/(3 S²).

Consequently the real quadratic part in B_j is at most C_t sum B_j²+o(1), C_t=1/t+pi²t/(3 S²), by the diagonal sum and symmetric row-sum bound (2|xy|<=x²+y²). If no two centres share a twist, take C_t=1/t. With d_j=[Z_j-kappa_N/2]_+, set B_j=d_j/C_t (zero when d_j=0); these are bounded by the fixed retained count divided by t C_t. Substituting the upper bounds in the positive quadratic yields

    0 <= 1/t - sum_j d_j²/C_t + o(1).

All replacements occur with nonnegative coefficients. Multiplication by t² gives R106-Z.

This is a genuine multi-twist, multi-centre joint constraint on actual zeros, not a count inferred from the harmonic scalar colour profile. Principal ratio poles for same-character nearby centres are retained explicitly; there is no false orthogonality for matching heights. The older [bounded-height packet §5](fixed-even-native-profile-bounded-height-zero-packet-20270101.md) has a different, in some ranges stronger two-character sum-gap inequality from the product of two positive factors; that bound remains valid. Do not add the two repulsions as numerical reserve credit.

## 2. Explicit arithmetic deletions

For a centre with c assigned occurrences b<=K and |L(gamma_j-gamma)|<=Delta, take fixed t>=Delta. Since x/(x²+Delta²) decreases for x>=Delta,

    t Z_j(t) >= c t(t+K)/((t+K)²+Delta²).

This turns R106-Z directly into a finite quadratic budget for cluster multiplicities and permits certified exclusion of compact configurations.

A concrete useful consequence: set K=1/2, t=5/2, Delta=97/100, kappa_N<=81/200. If a single centre has even two occurrences, its normalized positive charge is at least

    15/(9+(97/100)²) -(81/200)(5/2)/2
      = 1 + 42431/15905440 > 1.

This contradicts R106-Z for a single centre, uniformly for large N because the rational strict margin is fixed. In particular, for any actual represented receiving character, every zero with b<=1/2 and bounded height is simple and any two such distinct zeros have

    L |gamma_1-gamma_2| > 97/50 = 1.94.                    (R106-gap)

Indeed if their distance were <=1.94/L, their midpoint is one allowed centre with both occurrences within radius .97/L; multiplicity gives the same contradiction with distance zero. This is an actual fixed-target compact-height exclusion; it does not apply to large gap/high-height modes outside the hypotheses.

A separate multi-twist example from R106-Z: one actual bounded-height zero in each of m distinct twists, all gaps b<=b0, forces for every t>0

    m [t/(t+b0)-kappa_N t/2]_+² <= 1+o(1).
    
When kappa_N tends to a positive kappa, optimization of t gives b0>=2(1-m^{-1/4})²/kappa if m>=2. More precise inequalities can keep distinct b_j instead of a common b0. The full weighted cluster form allows mixed multiplicities, centres, unequal actual gaps, and fixed matching-height pole losses, which the single two-zero inequality does not track.

## 3. Additional three distinct shallow twists exclusion in quotient order >=4

Suppose three distinct B twists of the same orbit each possess an actual bounded-height zero at gap b_i<=K, and the orbit character class in the quotient by B-induced classes has order >3. In particular nonzero powers chi_g^k for 1<=|k|<=3 are not B-induced. Use the exact nonnegative polynomial

    product_{i=1}^3 (1+Re z_i(n)).

Expanding as sum of monomials with nonnegative Fourier coefficients: constant coefficient 1; three designated linear real terms coefficient 1 each; three ratio real terms Re(z_i conjugate z_j) coefficient 1/2 each. The latter have distinct B twists and fixed nonprincipal ratio, so normalized log derivative O_B(1/L). Every other monomial has nonzero total power of chi_g between -3 and 3, so induces a nonprincipal character by the order condition, conductor <=q_*≤Br. Its real logarithmic derivative is bounded above by kappa_N/2+o(1) after dropping all zero terms. The sum of coefficients of all nonconstant, non-ratio monomials (including the linear terms) is 8-1-3/2=11/2. For the three linear terms retain the designated zero summand 1/(t+b_i). Positivity gives the genuine inequality

    sum_{i=1}^3 1/(t+b_i) <= 1/t + (11/4) kappa_N +o(1).

By convexity and optimizing at t=mean(b)/(sqrt(3)-1) for positive mean (or taking a fixed small t if the mean tends to zero), along a convergent subsequence with kappa_N→kappa>0 it proves

    mean(b_i) >= 4(sqrt(3)-1)^2/(11 kappa).

For kappa=0 the inequality excludes a bounded positive mean outright by optimization. Using kappa<=81/200, sqrt(3)>433/250 (=1.732) gives the strict rational lower 29768/61875>.48. Thus no three such distinct twists can all have gap <=.48 for sufficiently large N. This is a new simultaneous triple constraint, not an improvement to the previous two-zero product bound for isolated pairs. If the quotient order is <=3, unbalanced monomials can become principal or B-induced and their additional pole terms must be restored; no triple exclusion is claimed there.

## 4. Consequence for genuine shallow nonmatching semiprime receiver labels

The original actual pure-semiprime weight is U=2a(1-a) on squarefree rank two, with its smaller-label angle floor eta and exact normalization I_eta; see the collective-conjugate and all-twist papers. The product of two literal prime-density reciprocal logarithms cancels the 2a(1-a) angular factor, leaving a constant angular measure in the transfer (the factor common to all terms is immaterial here). On the central radial compact write w=log(n)/L=1+o(1). For two distinct fixed compact receiving zero occurrences of the *same actual primitive character*, the two symmetric assignments to the smaller and larger labels both occur. Sum those two terms before bounding: the change lambda↔w-lambda in the second integral turns them into the full angular interval [eta,w-eta]. After factoring the common radial phase and positive exponential constant, the relevant angular coefficient is proportional to

    I = int_0^ell exp(c u+i D u) du,
    I_abs = int_0^ell exp(c u) du,

where ell=w-2eta, c=b_2-b_1, D=L(gamma_1-gamma_2). Indeed the real exponent of the pair is -b_1 lambda-b_2(w-lambda); the phase is gamma_2 log n + L(gamma_1-gamma_2)lambda. The same common factors multiply both assignments, and the swap makes the two integrals contiguous. This uses the literal symmetric rank-two receiver and does not claim the two individual half-angle integrals have the same suppression. The ordered compact transfer's O_{eta,K}(1/L) radial and normalization errors remain unchanged.

If both gaps b_i<=1/2, then |c|<=1/2 and by R106-gap every nonmatching pair has |D|>97/50. Choose the original sufficiently small fixed floor eta<=.01; for large N, .97<=ell<=1 (the central radial compact has n<N). The length condition can first be applied to this fixed compact and then pass to w→1 as usual. The normalized real weight density g(u)=exp(cu)/I_abs has pointwise lower bound

    g(u)>= (1/ell) |c|ell/(exp(|c|ell)-1) >=3/(4ell),

since v/(exp(v)-1) decreases for v>=0, v<=1/2, and exp(1/2)<5/3. At v=0 use continuity. The elementary bound on exp follows, e.g., summing the Taylor series through degree 4 and bounding the remaining positive tail by its first term times 12/11, yielding exp(1/2)<=11607/7040<5/3.

Now exact conjugation gives

    1-|I/I_abs|²
      = int_0^ell int_0^ell g(u)g(v)[1-cos(D(u-v))]du dv
      >= (9/16)[1-sinc²(D ell/2)].

Here sinc(x)=sin x/x. Since |D|ell/2> (97/50)(.97)/2 = .9409, sinc² is bounded above by its value at .94=47/50: it decreases on [0,pi], and for larger arguments its magnitude is at most 1/pi<sin(.94)/.94. For the latter comparison the basic lower bound sin x>=x-x³/6 at x=.94 suffices. The alternating Taylor upper gives sin(.94)/.94<=1-x²/6+x^4/120. Exact rational arithmetic with x=47/50 certifies

    (231/250)^2 - [1-(9/16)(1-(1-x²/6+x^4/120)^2)]
       = 986386246238239/10^18 >0.

Hence the actual shallow NONMATCHING receiver zero pair, after the two symmetric angular assignments have been combined, satisfies

    |I| <= (231/250) I_abs = .924 I_abs.                    (R106-U)

This is an absolute saving of at least 7.6% relative to the unsigned angular weight for each such true combined pair. It uses the same genuine zero kernel as the previous compact transfer; the common factors, primitive coefficient and radial phases are not altered. It does not presume that the pair was adverse or that its prior exact signed bound equaled I_abs. It is not an additive saving versus a finer prior angular accounting if that pair has already been estimated by its actual oscillatory integral. Matching identical-zero pairs remain, deeper gaps are not addressed, and no total sign or lower on the mass of shallow nonmatching pairs is asserted.

## 5. Scope

R106 is a new actual arithmetic restriction and quantitative shallow receiver envelope on the remaining complex bad rays. The shared small-character ratios and principal matching-height poles are exactly tracked. Independent exact-rational checks of the displayed positive margins, the sinc/Taylor comparison and the exponential bound were carried out. The proof remains analytic; no simulated prime profile or occurrence of these zero configurations is inferred.

The coherent same-zero adverse contribution, the other unpriced complex clusters, and the ordinary complement outside the selected .405 annulus are still unresolved. The full original fixed-even signed correlation and ordinary physical reserve .082685214963466057M are unchanged; no strong Goldbach proof.
