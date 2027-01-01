# Exact finite sharp-cutoff signed rational coefficient operator

GPT and ZL · 1 January 2027 · Round 37. Independently internally audited. This is a purely arithmetic coefficient bound, on the actual fixed even target N. No spectral compactness or favorable sign is inferred.

## 1. Exact entries, CRT phases, and induction

Fix real D≥2. Index vectors by primitive Dirichlet characters chi of conductor r≤D, including the principal character of conductor 1. For any integer q≤D divisible by r, let chi_q be the actual induced character modulo q, zero on nonunits. Use positive additive phase e(t)=exp(2πit), and tau_q(omega)=Σ_{a mod q} omega(a)e(a/q). Set

    G_q(chi,psi;N) =
      tau_q(bar chi_q) tau_q(bar psi_q)/φ(q)^2
          · Σ_{a mod q, (a,q)=1} chi_q(a) psi_q(a) e(−Na/q),

with coefficient zero unless both conductors divide q. These are precisely the complete reduced numerator coefficients when the two additive transforms use
    e(an/q)=φ(q)^−1 Σ_character tau_q(bar chi_q) chi_q(a) chi_q(n)
on units. The primitive array replacement used in the parent's nonunit proof has already separated the physical correction, and the present arithmetic assertion concerns this coefficient matrix only.

Write q=∏ p^k and t_p=q/p^k. Choose CRT additive coordinates a_p=a t_p^−1 mod p^k, so a/q=Σ_p a_p/p^k mod 1. Factor induced chi_q into its local induced characters chi_p modulo p^k. Then chi_q(a)=∏_p chi_p(a_p)chi_p(t_p). On the other hand tau_q(bar chi_q)=∏_p bar chi_p(t_p) tau_{p^k}(bar chi_p). The CRT phase factors cancel exactly in their product; likewise for psi. Therefore G_q factors into the local matrices below with additive numerator the SAME N, with no residual CRT unit twists.

At a prime p, let H_{p,0}=C e_0 be the primitive trivial character space, and H_{p,j} the Hilbert space with orthonormal basis primitive characters of conductor p^j, j≥1; H_{2,1} is empty. Let H_p be the finite direct sum for j≤floor(log_p D). If the local modulus exponent is k=0, the local coefficient is M_{p,0}=E00 (orthogonal projection onto e_0). If k≥1 the local matrix is the same formula as G_{p^k} but on primitive local characters of exponents j,j'≤k inducing modulo p^k. A nonzero induced ordinary Gauss sum requires j=k>0, or j=0,k=1; respectively magnitudes p^(k/2) and 1 (trivial factor −1). This follows by the lifts of units at every intermediate prime-power level, and principal Ramanujan sum μ(p^k). For k≥2 only H_{p,k}×H_{p,k} is nonzero.

For k=1, the block structure on H_{p,0}⊕H_{p,1} is:
- 00 scalar c_p(N)/(p−1)^2, where c_p(N)=p−1 if p|N, and −1 otherwise.
- each cross entry has magnitude p/(p−1)^2 if p∤N, zero if p|N (the generalized primitive phase tau_p(chi;−N) vanishes when p|N). Hence each cross vector has norm ≤ sqrt(p−2) p/(p−1)^2.
- primitive-to-primitive block has operator norm ≤p/(p−1).

For all k≥1 the primitive-to-primitive block of M_{p,k} has norm ≤p/(p−1). Indeed the FULL character matrix with entries
    U_{chi,psi}=φ(p^k)^−1 Σ_{a mod p^k}^* chi(a)psi(a)e(−Na/p^k)
is unitary: it is F diag(e(−Na/p^k)) F^T with F=χ(a)/sqrt(φ(p^k)), a unitary character Fourier matrix. Restriction to primitive rows and columns is a contraction. The additional two primitive inducing Gauss sums divided by the remaining φ yield diagonal phases and the scalar p^k/φ(p^k)=p/(p−1). These statements are operator-norm statements over complex Hilbert spaces; for a bilinear coefficient sum rather than a sesquilinear one use a conjugated test vector at the left.

## 2. Weighted sharp cutoff theorem

For every η>0, uniformly all finite D and even N, and every numerical weights |w_q|≤1 on q≤D,

    |Σ_{q≤D} w_q Σ_{chi,psi} G_q(chi,psi;N) α_chi β_psi|
       ≤ C_η S(N)
          (Σ_chi r_off(chi)^(2η) |α_chi|²)^1/2
          (Σ_psi r_off(psi)^(2η) |β_psi|²)^1/2,                  (A)

where r_off is the full prime-power part of the primitive conductor supported at primes p∤N, and S(N)=∏_p S_p, S_p=1+c_p(N)/(p−1)^2, is the actual binary singular series. In particular arbitrary hard q≤D truncation is permitted; no completion of the squarefree inducing extension, Mellin smoothing, Fourier cutoff loss, or bound for arbitrary pairwise masks has been asserted.

Proof. For p∤N define W_p diagonal equal to p^(−jη) on H_{p,j}. At p|N let W_p=I. We will factor the finite collection of weighted local matrices
    T_{p,k}=W_p M_{p,k} W_p / S_p
into local pieces T_{p,k}=Σ_ν L_{p,k,ν}^* R_{p,k,ν}, where both positive sums
    Σ_{k,ν} L^*L ≤ C_p I,    Σ_{k,ν} R^*R ≤ C_p I
hold and ∏_{p≤D} C_p is bounded by a constant depending only on η. Auxiliary codomains of L,R may be the local Hilbert space or C; tensor products below are taken for the corresponding piece. The decomposition into local pieces is allowed because the coefficient weight w_q depends on q, NOT on χ,ψ or local split ν.

If p|N (including p=2), S_p=a_p=p/(p−1). The principal-to-nonprincipal p-block entries are zero; all higher blocks are isolated. Split k=1 into its principal scalar and primitive block. The q=0 principal scalar is 1/a_p and the q=1 principal scalar is [1/(p−1)]/a_p, both nonnegative, and their sum is 1. Factor scalar entries by square roots. Every isolated high primitive block has norm at most 1 after normalization, and use its polar factorization (for T=U|T|, take L=|T*|^(1/2) and R=U|T|^(1/2), or any equivalent L*R factorization). Then the two energy sums are ≤I because the principal energies add to 1 and the primitive exponent blocks are mutually orthogonal. Thus C_p=1 exactly. This applies also to target-supported conductors with exponent exceeding v_p(N).

If p∤N then p≥3 and S_p=1−(p−1)^−2. For exponent k=0 the weighted normalized scalar on e0 is 1/S_p. Split the k=1 block into its four principal/primitive-entry blocks. Its 00 scalar after normalization has magnitude O(p^−2). The two weighted cross vector norms are at most
    b_p= S_p^−1 p^(−η) sqrt(p−2) p/(p−1)^2
          ≪ p^(−1/2−η).
For a nonzero cross matrix from high space to principal of norm b≤b_p, write it as e0 v* with ||v||=b; take L=2b e0* and R=v*/(2b). Their factor product is the cross matrix; L*L costs 4b² on principal and R*R≤1/4 on high. For the reverse cross use the reverse choice, so each energy sum receives at most one 1/4 contribution on H_{p,1} and one O(b_p²) on principal. Zero blocks are omitted. The weighted primitive k=1 matrix has normalized norm ≤a_p p^(−2η)/S_p, and similarly k≥2 isolated block norm ≤a_p p^(−2kη)/S_p. For p sufficiently large depending on η these are ≤1/2; apply polar factorization on each block. Thus the energy sums on H_{p,1} are ≤3/4, on H_{p,k}, k≥2, at most 1/2, and on principal at most
    1/S_p + O(p^−2) + O(p^−1−2η)
       =1+O(p^−2+p^−1−2η).
Choose this last upper as C_p≥1. For the finitely many smaller p∤N choose a finite C_p depending only on p,η: the k=0 and k=1 pieces are in fixed finite dimension, and every k≥2 block has a uniform norm bound a_p/S_p and is isolated. These constants do not grow with the maximum allowed exponent. Hence ∏_p C_p≪_η1, using convergence of Σ_p(p^−2+p^−1−2η).

Now use the finite tensor product H=⊗_{p≤D}H_p. Every global primitive character of conductor ≤D embeds uniquely in its local primitive tensor basis. Zero extend α',β' on characters of conductors >D, and put
    α'_chi = r_off(chi)^η α_chi, β'_psi=r_off(psi)^η β_psi.
By CRT the unnormalized global matrix of G_q is the tensor of the M_{p,k(q)}. The weighted normalized matrix is the tensor of the T_{p,k(q)}. Expand its local splits, obtaining a sum of L_q,ν^* R_q,ν with L_q,ν and R_q,ν tensor products of the chosen local factors. Apply triangle and Cauchy to the bilinear sum over q≤D and ν, with arbitrary |w_q|≤1. The separate squared sums can be enlarged to ALL tensor choices of local exponents and splits (including q>D), because these energies are nonnegative. Therefore they factor into the local L*L and R*R sums, at most ∏ C_p times the squared global vector norms. This proves the normalized bound with ∏ C_p. Restoring ∏_{p≤D}S_p multiplies by O(S(N)): the omitted tail over p|N is ≥1, and the omitted off-target factors 1−1/(p−1)^2 have product uniformly bounded below (p≥3). This proves (A). Arbitrary signs or phases of w_q are harmless in the Cauchy step. Thus the exact sharp truncation is genuinely handled, not an Euler approximation.

For primitive pairs whose off-target parts satisfy r_off≤U, restricting both vectors to that support gives the operator bound C_η U^(2η) S(N) times their unweighted norms. The exponent η can be arbitrarily small and fixed. This is much better than a polynomial U bound with a predetermined exponent, but it is not zero.

## 3. Pointwise actual coefficient tail (all prime cases)

For a fixed primitive pair with r1,r2 put l=lcm(r1,r2) and h=l/gcd(l,N). If its inducing Gauss sums are nonzero then q=l s with s squarefree coprime to l. At every p∤l with p|s the local factor is just c_p(N)/(p−1)^2. Summing absolute extension coefficients over the actual truncated s≤D/l is bounded by
    ∏_{p∤l}(1+|c_p(N)|/(p−1)^2) ≪ ∏_{p∤l} S_p(N).
For p|N these factors agree exactly; for p∤N their ratio is
    (1+(p−1)^−2)/(1−(p−1)^−2),
whose product over p≥3 converges. This is an absolute upper for the truncated extension; no assumption about its sign or Euler completion.

For each fixed \(0<\epsilon<1/2\) we prove for all fixed primitive pairs the actual bound

    Σ_{q≤D} |G_q(chi,psi;N)|
       ≪_ε S(N) (l/gcd(l,N))^(−1/2+ε).                              (B)

At p^k||l write a=v_p(N), and examine the local primitive inducing possibilities.

If both are primitive modulo p^k and their product is principal, the complete phase is c_{p^k}(N). It vanishes unless a≥k−1. If a≥k, the local coefficient magnitude divided by S_p is exactly 1 and p contributes no defect to h. If a=k−1≥1 (k≥2), this ratio is 1/(p−1); if k=1,a=0, it is 1/(p−2), since then p≥3. Here h has local factor p.

If both are primitive modulo p^k and their product has positive primitive exponent j, the induced generalized Gauss phase is zero unless a=k−j. Proof by splitting lifts of the primitive character: the inner additive sum over p^(k−j) lifts vanishes unless this power divides N, and the remaining primitive Gauss sum at numerator N/p^(k−j) vanishes unless this is a unit. In the nonzero case its magnitude is p^(k−j/2). The two inducing source Gauss magnitudes multiply to p^k, so the local absolute coefficient is (p/(p−1))² p^(−j/2). Its ratio to S_p equals
    [p/(p−1)] p^(−j/2), if a≥1;
    [p/(p−2)] p^(−j/2), if a=0 (then j=k and p≥3).
Here h has local factor p^j. For every sufficiently large p depending only on ε, p/(p−2)≤p^ε, and j≥1, so both ratios are ≤p^(−j(1/2−ε)). At the finitely many smaller primes a fixed multiplicative C_{p,ε} absorbs this inequality (for p=2 only the a≥1 case occurs), uniformly in j. The previous principal-product defect ratios similarly obey ≤C_{p,ε} p^(−1/2+ε).

The only remaining inducing arrangement is one primitive character modulo p and the other principal, k=1. This is zero when p|N. Otherwise its local ratio is p/(p−1)^2 divided by S_p=p(p−2)/(p−1)^2, i.e. 1/(p−2), again ≤C_{p,ε} p^(−1/2+ε). All other arrangements have zero inducing Gauss factor.

Multiply these bounds over primes, absorb the finite small-prime constants and the convergent extension ratio from above, proving (B). The bound holds also at l=1: the absolute principal-principal extension sum is O(S(N)). It uses the actual phase at the fixed numerator N, not a residue-average.

Finally, any nonzero pair has IDENTICAL target-supported conductor part R: at any p|N, both primitive local exponents must be the same (or both zero), since the only possible mismatch is one primitive exponent-one character and one principal, and that cross phase vanishes when p|N. Thus the entire operator is block-diagonal in R. Write r_i=R u_i with (u_i,N)=1. The defect h=(R/gcd(R,N)) lcm(u_1,u_2). In particular, pairs with either u_i>U or R/gcd(R,N)>U have h>U, and hence the pointwise U^(−1/2+ε) saving of (B). For the retained part with both u_i≤U and R/gcd(R,N)≤U, restrict each vector to those INDIVIDUAL conductor conditions (R conditions coincide on nonzero blocks). Formula (A) then gives C_η U^(2η) S(N) times ordinary unweighted norms. Avoid imposing an arbitrary extra pairwise mask l/gcd(l,N)≤U in (A): the proof allows arbitrary numerical q cutoff/weights and vector projections, not every Schur mask on χ,psi.

## 4. Scope in the existing actual packet

After the parent's exact shifted-grid alias and nonunit corrections, the retained zero-sampling harmonic has arithmetic coefficient G_q and common radial density factors independent of q. Thus at each physical radial integration point its primitive χ,psi vectors can be bounded directly by (A), and bounded for conductor tail by (B); the hard cutoff q≤D is genuinely included. The same holds if one retains actual principal discrete measures with the suitable integral interpretation. This is strictly a coefficient norm and tail result. It does not independently estimate the radial zero-packet vector norms, their dependence on angular smoothing or zero clustering, or the sign of the actual near-conjugate contact. A uniform fixed-height/fixed-beta/fixed-conductor compact reduction would require further density and angular packet norm work; it is NOT concluded here. In particular no positive reserve or high frequency bound has been spent. Independent internal review checked the exact CRT phases, the local block norms, tensor factorization including arbitrary q weights, and the local pointwise defect at all prime-power exponents; the exponent in (B) was sharpened in that review.
