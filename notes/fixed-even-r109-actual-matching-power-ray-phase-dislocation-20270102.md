# R109 — Toeplitz positivity forces an actual phase-dislocated power ray for an isolated shallow matching zero

January 2, 2027. Latest requested main 3484396. This is an additional necessary condition on the actual ordinary .405 compact character packet, specifically its still-unpaid same-matching adverse zero. It is not an estimate of the mass of this branch or a new Goldbach reserve. No publication requested here.

## 1. Actual one-row moments

Use the selected primitive nonprincipal character chi of conductor r <= N^.405, with r/(r,N) <= V fixed, from the original all-twist annulus. Here chi may itself be any one of the selected twists; the following claim is for the actual primitive character, not a generic arbitrary complex profile. Set L=log N. For k=0,...,m consider the actual measures on a fixed central compact interval I contained in (0,1),

  d mu_{k,N}(x) = (L/N) sum_{p prime} chi(p)^k delta_{p/N}(x).

Only primes with p/N in I are used. At large N all these p exceed r, so chi(p) is a unit phase; chi^k and its primitive inducing character agree on these primes. The original conductor bound r_k = cond(chi^k)* divides r, hence r_k <= N^.405, r_k/(r_k,N) <= V. In a B-refined unit class a use instead phi(B)L/N and restrict p=a mod B. On the central interval the unweighted k=0 measure tends to dx, by fixed-modulus PNT. For any finite m, simultaneous subsequential weak limits therefore have densities p_k(x) with |p_k|<=1, p_0=1 and p_{-k}=conjugate(p_k). No variable-modulus PNT is assumed.

For each v=(v_0,...,v_m) in C^(m+1), and each smooth f>=0 supported in I, positivity of the literal prime measure gives

  0 <= (L/N) sum_p f(p/N) |sum_{j=0}^m v_j chi(p)^j|².

Passing to the weak limits gives the integrated Toeplitz quadratic inequality. Using a countable dense set of coefficients and tests, localization implies for a.e. x that the matrix [p_{j-l}(x)]_{0<=j,l<=m} is positive semidefinite. The same proof in every fixed unit class gives the classwise version, with no loss of phi(B). This permits a choice of test vector depending on the limit profile x, after the pointwise positivity has been established. It does not involve products of discrete prime measures or positivity of the two-arm Goldbach functional.

## 2. Exact integer certificate for the first four harmonics

Set m=4 and take the real vector w=(3,5,6,5,3). Its diagonal sum S and consecutive overlap coefficients C_k=sum_{j=0}^{4-k} w_j w_{j+k} are

  S=104,  C_1=90, C_2=61, C_3=30, C_4=9.

At a point where p_1(x)=r_1(x)e^{i theta(x)}, apply Toeplitz positivity with v_j=w_j(-e^{-i theta(x)})^j. Expanding the exact squared magnitude yields

  180 r_1(x) <= 104
      + 122 Re[e^{-2i theta(x)} p_2(x)]
      - 60 Re[e^{-3i theta(x)} p_3(x)]
      + 18 Re[e^{-4i theta(x)} p_4(x)].                  (R109-T)

Consequently

  180 |p_1| <= 104 + 122|p_2|+60|p_3|+18|p_4|.

All coefficients are integer, and the first inequality retains the crucial phase information. If each of p_2,p_3,p_4 vanishes, |p_1|<=26/45. More generally, at any point |p_1|>=97/160,

  max_{k=2,3,4} (-1)^k Re[e^{-ik theta} p_k] >= 41/1600 > 1/40.

Indeed 180*(97/160)-104=41/8, and the sum of the three coefficients is 200. The exact inequalities hold at arbitrary x in I a.e. No scalar nonzero profile is asserted, only a restriction if the specified first profile is large.

## 3. Actual isolated shallow matching mode and required harmonic coherence

The hypothesis below is deliberately an isolation hypothesis on the whole limiting literal **one-row** prime density, after the compact packet's summable tails and weak vanishing of diverging anchor heights have been handled. Merely displaying a single zero in one finite rectangle is not sufficient to establish it.

Suppose the retained chi has an actual zero rho_N=1-b_N/L+i gamma_N with b_N <=1/2 and gamma_N bounded, and along a subsequence all other prime zero terms contribute zero to the limiting weak prime profile. After extraction take b_N -> b, gamma_N -> gamma, and N^{i gamma_N} -> h of modulus one. By the rank-one zero-kernel transfer already used in the original all-twist annulus, this means

  p_1(x) = -e^{-b} h x^{i gamma}.                         (R109-I)

(The factor x^{-b_N/L} tends uniformly to one on I; the use of log-prime measure rather than literal L-prime measure is asymptotically identical centrally. The minus is the explicit-formula zero sign.) Thus theta(x)=arg(-h)+gamma log x and r_1=e^{-b}>= e^{-1/2}>97/160. One elementary exact check: Taylor through degree 4 plus the first omitted term times 12/11 gives exp(1/2)<=11607/7040, and 97*11607=1125879 <1126400=160*7040.

Now choose any fixed smooth radial W>=0 supported in I and normalized by int W=1. Integrating (R109-T) gives at least one k in {2,3,4} for which the *signed coherent* higher moment satisfies

  (-1)^k Re int W(x) e^{-ik theta(x)} p_k(x) dx
          >= 41/1600.                                     (R109-H)

This is stronger than the unsigned amplitude. In particular a retained isolated shallow same-matching zero cannot exist if all three actual higher-power prime profiles vanish. If the latter vanish but the first profile is isolated with general b, the bound |p_1|<=26/45 implies

  b >= log(45/26) = .5485659517... .

This is a conditional arithmetic restriction on a matching term. On the same actual pure-semiprime receiver the identical-zero pair has angular magnitude e^{-b} after the normalized angular integral (the rank-two 2a(1-a) factor cancels the reciprocal-log-product density). Thus the individual matching contribution of such an isolated mode to the normalized orbit contact has absolute magnitude at most omega_g (26/45)^2, if the three actual higher-power profiles all vanish: the source and receiver matching amplitudes have modulus e^{-b}, and the original factor 1/2 multiplies p*(p-u), a difference of two such modes. This caps only that component, not its interaction with any other modes or twists. It is not a numerical reserve improvement over the already established annulus bill.

## 4. Required actual phase dislocation, not merely another zero

Take chi of order >4, so chi^k is nonprincipal for k=2,3,4. If one needs higher rays genuinely distinct from the conjugate original B orbit as well, assume the quotient order modulo B-induced characters >5; then none of these powers is B-induced, same-orbit, or conjugate-orbit. The following moment argument itself needs only nonprincipal powers.

All the power conductors divide r, and the same one-row literal prime transfer and summable bounded-gap tail of the original .405 packet applies to each of the three actual powers. The primitive inducing evaluations agree centrally. In particular along a further subsequence, the higher profiles are represented weakly by the actual compact zero modes with individual signs

  p_k(x) = -sum_j e^{-b_{k,j}} h_{k,j} x^{i gamma_{k,j}},

where b_{k,j}, gamma_{k,j} are extracted bounded-gap and bounded-height limits, h_{k,j}=lim N^{i gamma_{k,j,N}}, with actual multiplicities. Interpret the sum in the previously established ordered compactification, taking each finite box first and paying its arbitrary small tail on a fixed smooth radial test. For clarity, the claim can also be stated using only the exact finite approximations to the Mellin integrals below and their bounded errors. Nothing about occurrence or independence of any zeros is imposed.

Put delta_{k,j,N}=gamma_{k,j,N}-k gamma_N. By the minus sign in (R109-I), each zero term contributes to the signed real integral in (R109-H) the number

  -e^{-b_{k,j}} Re[ (lim e^{i L delta_{k,j,N}})
                   int W(x) x^{i (gamma_{k,j}-k gamma)} dx ].

The phase -1 in p_1 disappears against (-1)^k in R109-H; the remaining minus is the genuine explicit-formula sign of the power zero. This computation is exact and the signs alternate correctly in R109-T.

In particular, if EVERY surviving compact higher-power zero along the extracted sequence has

  |L delta_{k,j,N}| <= pi/2 + o(1),

then after extraction its height difference tends to zero, the Mellin integral tends to 1, and the indicated real part is nonnegative before the leading minus. Every such zero's signed contribution is therefore nonpositive. Because the original literal one-row test admits arbitrary small compactification error, their sum cannot yield the strictly positive R109-H. Thus the simultaneous shallow isolated matching branch with all surviving higher-power zeros so phase-aligned is excluded. Exact matching delta=o(1/L) is a special case and in fact gives a strictly negative term for each nonzero amplitude.

Quantifiers for an actual necessary condition: under (R109-I), pick W and use the inherited one-row compactification on the three smooth Mellin tests, with approximation error <1/1000 (and extract theta's limiting phase first). Then on this subsequence, for sufficiently large N, some actual zero in one of these three fixed bounded-gap, bounded-height boxes must satisfy |L(delta_{k,j,N})|>pi/2-o(1). Otherwise all finite terms have signed contribution <=o(1), and the tail plus transfer errors cannot meet 41/1600. This is a *phase-dislocated* power ray required by positive literal primes. A stronger assertion about how large the height offset is, or whether such a configuration actually occurs on a specified target, does not follow.

For a classwise variant start with chi_g and the B-class moments, and keep the actual twist phases in the rank-one prime formula. If only one twist mode contributes, its factor bar xi(a) has modulus one and (R109-T,H) still hold per class. The clean phase-dislocation assertion above is deliberately in the unconditioned actual-character convention, avoiding a false identification of different B-twist phases.

## 5. General finite-power comparison

If p_k=0 for k=2,...,m, the Toeplitz matrix is tridiagonal, with p_0=1 and p_1 modulus r. Diagonal phase gauge turns the off-diagonals to r. Its eigenvectors sin((j+1)l pi/(m+2)) give minimum eigenvalue 1-2r cos(pi/(m+2)), hence

  |p_1| <= 1/[2 cos(pi/(m+2))].

If all actual nonprincipal higher-power profiles through arbitrary fixed m vanish (and the orders permit this), the isolated matching gap satisfies b>=log 2. This would bound its same-mode magnitude by omega_g/4. This asymptotic corollary is conditional and cannot hold automatically for characters of bounded order: a principal power has moment one, not zero. No such vanishing hypothesis or arbitrary order is established for all targets.

## Scope and open blocker

This proves a concrete genuine additional restriction on the matching coherent negative-energy ray, where R106 only charged close same-character clusters and nonmatching receiver assignments. The positivity is a one-row actual prime property and links the power-ray phases, including precise zero signs; it is not a speculative generic model. It neither predicts the actual power zero configuration nor supplies a sign for the sum of phase-dislocated powers, mixed twists, other non-isolated original modes, deeper zeros, or the ordinary complementary frequencies. The whole signed fixed-even remainder is still unproved. No unconditional reserve or strong Goldbach proof.
