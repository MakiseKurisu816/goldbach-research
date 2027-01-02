# R103 — Actual all-complex prime-orbit deletion and conductor-ray reduction

January 2, 2027. Fresh main 5f201413a798961d26b2365fe0832f44df3bbed7. The target is the actual ordinary prime-only antisymmetry and signed tapered .405 annulus of the [all-twist reflection paper](../papers/gpt-zl-all-twist-prime-minor-reflection-prime-only-antisymmetry-20270101/README.md), not scalar finite real-colour V. No statement about the complementary frequencies, no proof of 1+1, and no unconditional reserve increase.

Two distinct estimates replace the hypothetical positive V: (i) direct fixed-target elimination of literal-prime profiles on small-radical conductor orbits, (ii) a quantitative global exceptional **conductor ray** set for all complex aligned orbits, not just real characters.

## 1. Actual fixed target small-radical theorem

Fix original finite V_0, B=lcm(1,...,floor V_0), D=N^.405 and L=log N, with the ordering of the all-twist paper. Let chi_g be any actual selected representative, conductor r_g≤D with r_g/(r_g,N)≤V_0. Then r_g divides BN: at every prime p the excess exponent max(v_p(r_g)-v_p(N),0) is at most v_p(B). Every primitive B twist psi=(chi_g xi)*, xi mod B, therefore divides B N_D, where

    N_D = product_{p^a || N, p<=D} p^a.

In fact q_psi≤B D, with rad(q_psi)≤rad(B) rad(r_g). For each represented nonprincipal orbit psi is nonprincipal, since otherwise chi_g would be induced by B and lie in the principal orbit, excluded from the original .405 nonprincipal family.

The following is an actual one-row estimate: for any fixed a>0 and fixed positive exponent delta<1, if

    log rad(r_g) <= L^{1-delta},

then every nonreal primitive psi=(chi_g xi)* has, for every fixed smooth central compactly supported test F,

    N^{-1} sum_{p prime} (log p) psi(p) F(p/N)
          <<_{delta,B,F} exp(-c_{delta,B} L^u),              (R103-smooth)

for some u>0. The same estimate holds for real psi after excluding a potential exceptional real zero term. In particular under rad(r_g)≤L^A (A fixed), **every** B twist, real or complex, has vanishing signed one-row profile, since real primitive conductors are themselves ≤4 rad(q_psi)≤O_B(L^A) and Siegel–Walfisz applies.

### Proof of the uniform zero-free input

Use Mei-Chu Chang, *Short character sums for composite moduli*, Theorem 10 (author's primary PDF https://math.ucr.edu/~mcc/paper/143%20Char060114.pdf). For primitive q, put q0=rad q, P=P^+(q), K_q=log q/log q0. Apart from possible Siegel zeros, there is a zero-free region for |Im z|<T of width

    theta = c min(1/log P,
                  log log q0 / ((log q0) log(2K_q)),
                  1/(log(qT))^{1-c_0}),  c_0=1/10 allowed.

Take T=exp(sqrt L), and for q0>=3 note a0=log q0≥log 3, so log a0≥log log 3>0. Since q≤BD, log q≤L for large N and a0≤L^{1-delta}+O_B(1). The first term is ≫L^{-1+delta}; the second is ≫L^{-1+delta}/log L; the third is ≫L^{-.9}. Thus for all these q the common width is at least c L^{-1+u0}, with u0=min(delta/2,1/10) (decrease c as needed). This supplies L theta≥c L^{u0} uniform, even when q is not comparable to N. The only exceptional zero of a primitive Dirichlet character in this usage is real, simple and carried by a real character.

The case q0=2 needs explicit treatment because log log 2 is negative in the displayed formula. If log q≤L^{3/5}, the classical zero-free region at T gives width ≫L^{-3/5}, apart from the usual real exception. Otherwise q=2^a with log q>L^{3/5}; use William Banks and Igor Shparlinski, *Bounds on short character sums and L-functions for characters with a smooth modulus*, arXiv:1605.07553, Theorem 3.2, https://arxiv.org/pdf/1605.07553. Their precise condition (2.1) min_{p|q}v_p(q)≥0.7 max_{p|q}v_p(q) and max exponent≥gamma_0 is automatic for powers of 2 as a→∞. Theorem 3.2 is for primitive characters of any modulus satisfying (2.1), not only the odd-prime Corollary 3.4. With C=1 the allowed |t|≤q covers our T for large L, and the width A/((log q)^{2/3}(log log q)^{1/3}) is ≫L^{-.7}. Its only possible exception is real simple. The fixed conductor small cases are already in the classical chart. The primitive principal q=1 is absent.

Use the standard smoothed explicit formula, as in R100 §4, with Mellin transform hat F(s)=int F(t)t^{s-1}dt. The nonexceptional zeros up to T contribute O_F(N exp(-c L^{u0}) log(q+2)), since the rapid Mellin transform and standard unit-height zero count give sum |hat F(z)|≪_F log(q+2) over zeros. Higher zeros have total O_F(N exp(-c sqrt L) polylog N) by Mellin decay. Trivial-zero terms and conversion from Lambda to literal primes (O(sqrt N log² N) on a fixed central support) are negligible. Removing the imprimitive flags costs at most O(log(B r_g) log N). After normalization and absorbing the polylogs in a smaller positive exponent u, this proves R103-smooth. For real psi with possible exception, the only additional term is -N^{beta-1}hat F(beta). In the special polylog-radical chart every real primitive q≤4 rad(q)≤O_B(L^A) by the standard quadratic conductor shape, and direct SW instead makes the entire normalized prime sum o(1) with arbitrary logarithmic savings. There is no assumption of nonexistence of Siegel zeros at polynomial conductors.

This quantitative one-row theorem uses only prime data, and does not replace the original Burgess Gram-completion conditions or enlarge physical annular support. It includes the fixed-prime-power edge case N=2^k, where one should not misuse the log log q0 formula.

## 2. Eliminate an actual orbit in the signed expression, not merely a scalar coefficient

On each actual admissible unit B-class a, exact finite character orthogonality resolves the prime twist against each xi mod B. The original p_g(a,x) is the weak limit of the genuine literal-prime measure normalized by phi(B)L/N. For central support p/N in a compact subinterval of (0,1), replacing log p by L costs O(1/L) after normalization by the unsigned prime count. Therefore if every B twist of the representative has the vanishing moments in §1, p_g(a,x)=0 a.e. for every class. This applies to all fixed smooth central tests and their fixed translates. The class averages and reflection are exactly those of the original paper; there is no assumption about prime distributions on shrinking bins or products of weak measures.

The transferred continuous kernel of each represented orbit is exactly the all-twist paper (4):

    (omega_g/2) Re E_{a∈A_B(N)} int W(x) p_g(a,x)
                   conjugate([J_g(p_g-u_g)](a,1-x)) dx.

It is zero when p_g=0, irrespective of the true semiprime profile u_g and the reflection phases. In particular its prime-only antisymmetric norm (6) vanishes in the original ordered limits. For fixed smoothing width delta_bump and fixed central W, the normalized p-profile vanishes uniformly in translated bump tests on the compact by equicontinuity and bounded total variation, so no issue with exchanging weak limits and the smoothing norm. This is an actual removed signed channel on the original formula (4), not a lower bound on all untransferred frequencies or a positive scalar debit.

Consequently for any fixed A>0 such that

    rad(N_D) <= L^A,                                      (R103-target)

the entire finite represented orbit family has p_g=0 uniformly for all its genuine compactified data. D, B and the test bumps follow the all-twist paper's original ordering, and the number of represented orbits is bounded for every fixed tolerance. At every prescribed tolerance its chosen signed tapered .405 window therefore has absolute limiting contribution bounded by that tolerance (plus the already prescribed compactification errors); the retained limit is zero, rather than the generic negative estimate -0.191403 - E_-. We do not claim one arbitrary fixed W controls all choices of the cutoffs if the original transfer chooses W after the tolerance. On the actual compactified part (4) the deletion is exact in the limiting profiles.

The target condition is about rad(N_D), not rad(N): arbitrary primes bigger than D may be present in N without entering a represented conductor. It contains all R100 polylog-radical target examples, but also mixed targets such as N=2^a P with a giant prime P>D and more generally fixed-prime powerful core times giant prime factors above D. R38 had already reduced the smooth compact small-target-prime channel to one possible real coherent zero and evaluated its sign; the present new calculation supplies direct uniform literal-prime weak-profile cancellation, including all complex B-twists, and eliminates all such compatible orbits outright when the relevant radical is polylogarithmic. It should not be credited twice against that earlier smooth-channel deletion. For rad(r_g)≤exp(L^{1-delta}) but not polylog, the only possible surviving weak profile is a real exceptional primitive B-twist; if all B twists are nonreal or zero-free, the orbit is deleted. A real exceptional conductor can be subpolynomial and still too large for SW, so no blanket exception-free assertion on this wider chart.

## 3. Global finite-shell bad-conductor rays: all complex primitive characters

This is a separate uniform positive-sieve argument extending the R100-A medium-conductor proof from real chi|N to *all* primitive complex aligned characters. Fix B and a shell X≤N≤2X. Let Q_X=B(2X)^.405; this harmless fixed-factor enlargement permits all auxiliary twists. For each primitive non-B-induced chi of conductor q≤Q_X and each xi mod B use the actual maximal prefix sum M(chi,xi;X) from R100-A (sum odd literal primes p≤y, log p coefficient, maximum y≤2X). Define the global bad pair list

    B_X(R) = {(chi,xi): M(chi,xi;X)>X L_X^{-R}},
    L_X=log(2X), R>0 fixed.

Crucially chi now ranges over *all primitive complex characters*, not just real colours. The maximal multiplicative large sieve on the fixed sequence a_p=xi(p)log p, odd primes, gives

    sum_{q≤Q_X} sum_{chi primitive mod q} M(chi,xi;X)^2
        <<_B (Q_X²+X) X L_X³ <<_B X² L_X³.

For the maximum, pad to a dyadic endpoint ≤4X; each prefix is a union of O(L_X) disjoint dyadic intervals, Cauchy introduces one O(L_X), and sum over the O(L_X) interval levels introduces the other. The prime coefficient square sum is ≪X L_X by Chebyshev. Character weights q/phi(q) in the ordinary multiplicative large sieve are ≥1 and can be dropped. Since Q_X²≪_B X^.81, the strict density slack is ample. Summing the fixed number phi(B) of xi and comparing the threshold gives

    |B_X(R)| <<_{B,R} L_X^{2R+3}.                           (R103-list)

Thus the *global* bad list of primitive character/twist pairs (even before looking at any one target) has polylog cardinality. By SW exactly as in R100, for any preassigned A, for all sufficiently large X each bad pair's conductor q exceeds L_X^A (because chi xi is nonprincipal). Also for any bad pair compatible with a represented orbit on the actual target, r_g|BN and hence

    d_q=q/gcd(q,B) divides N.

This equivalence uses prime power exponents, not rad q: q|BN iff v_p(N)≥max(v_p(q)-v_p(B),0), i.e. d_q|N. Thus a known global bad list specifies a union of literal arithmetic rays N≡0 mod d_q. Outside that union **every** represented base orbit has genuinely small signed prime prefixes for every B-twist, on this shell. This is a fixed-target membership criterion, even though the construction of the global list is an analytic average and provides no individual estimate inside the listed rays. If a base orbit has no bad pair (even if another orbit of the same N does), its prime profile vanishes in the shell limit by the same class/test argument of §2; the list cannot force any nonzero bias.

Each ray hits at most X/d_q+1 ≤ B X/q+1 targets. For any fixed R,D_1>0, select A>2R+3+D_1+2 in SW. Summing the polylog list sizes and the ray count gives O_{B,R,D_1}(X L_X^{-D_1}) possible bad targets. Therefore along a density-one sequence of actual targets all represented complex prime profiles and the whole measured E_- vanish (for any fixed B in the original limit). It also follows directly from (4) that the retained signed annular limit vanishes on those good sequences in the original tolerance ordering. This is not the claim that Goldbach holds density one by this argument: other frequency channels remain.

Quantitatively, the same theorem isolates polynomial-sized bad rays much more strongly. If q≥X^d for fixed 0<d≤.405, each bad ray has ≤O_B(X^{1-d}+1) targets, so on deleting just those compatible polynomial conductors the exceptional count is O_B(X^{1-d} L_X^{2R+3}). This strengthens the R100 real-character-only exponent on this strict .405 range, because all complex bad character instances are globally polylog many. The unresolved low/subexponential conductor bad-ray set is already covered by SW at polylog q and the Page exceptional-profile result of R100 as applicable. No statement is made that every bad-list member produces a represented orbit or negative energy.

## 4. Remaining fixed-target obstruction

The original annular compactification itself already gave boundedly many selected orbits with fixed gap cutoff; R103-list is a distinct one-row mean-square reduction, does not use zero multiplicity assumptions, and covers all signed test moments of all primitive complex aligned characters in the numerical conductor range. R103-smooth gives an arithmetic fixed-target radical criterion for *eliminating the actual one-row source* of an orbit, rather than hoping for real-colour large V. For a target lying on a genuine bad conductor ray with large nonsmooth radical and arbitrary nonreal compact zeros, no unconditional antisymmetric energy deficit is proved. In that branch a new argument must control actual signed complex prime twists or the actual mixed row contact. Even for the deleted orbit/target charts the high-frequency complement outside the specified .405 annulus is untouched. No change to the classical physical reserve .082685214963466057M and no proof of strong Goldbach.
