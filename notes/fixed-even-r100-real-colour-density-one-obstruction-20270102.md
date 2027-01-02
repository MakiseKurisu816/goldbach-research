# R100 — Actual arithmetic obstruction to uniform positive finite real-colour profile

January 2, 2027. This concerns the genuine R56/R59 prime-only auxiliary finite real-colour Gram and its R85–R97 debit bounds, not the raw selected interval or the physical signed Goldbach correlation. Fresh main 9c85b16201368d36a551cc394b094fc7aede0729. There is an unconditional density-one obstruction to a positive limiting real-colour profile, even inside the genuinely completed cubefree target chart. A subexponential-conductor fixed-target reduction identifies the only possible bias as one exceptional-character orbit.

## 1. Actual target-divisor mean-square theorem

Fix B (the original finite B=lcm(1,...,V_0), held fixed in the N limit), and write X≤N≤2X, L=log(2X). Let R(N) be the primitive real Dirichlet characters whose conductors q divide N and which are not induced by B (in particular exclude the principal character). Regard the primitive character as a character class; a character induced by B means its primitive conductor divides B. For each ordinary Dirichlet character xi mod B define

    M(chi,xi;X) = max_{0≤y≤2X} | sum_{3≤p≤y, p prime} (log p) chi(p) xi(p) |.

The omission of p=2 is harmless and makes the coefficients odd-squarefree for Heath-Brown's sieve. For every fixed D>0 we prove

    (1/X³) sum_{X≤N≤2X} sum_{chi∈R(N)} sum_{xi mod B} M(chi,xi;X)²
        <<_{B,D} L^{-D}.                                  (R100-A)

This is an arithmetic mean over actual conductors q|N, not an independent model of prime values, and the maximum is over actual full prime prefixes. It also bounds the sum over even N by positivity.

### 1a. Small q

Choose a fixed cutoff L^A, A large depending on D (for example A>D+10). For q≤L^A and xi mod B, the product chi xi is induced by a primitive character of conductor ≤B q. That primitive character is nonprincipal: otherwise chi=xi^{-1} as a primitive character class, contrary to the definition of R(N). Siegel–Walfisz gives a uniform M(chi,xi;X)<<_{A,B} X exp(-c_{A,B} sqrt(L)), with the usual ineffective positive constant. For y≥sqrt(X), use (log y)^{2A+O_B(1)} as the permissible SW modulus bound, sum over residue classes if desired (a polylogarithmic factor absorbed into the exponent), and remove prime powers. For smaller y use the elementary bound O(sqrt(X)L). The omitted primes dividing the imprimitive modulus contribute at most log(Bq) in the prime sum. Thus the stated estimate is valid uniformly for the entire maximum. There are only O(L^{2A}) primitive characters of conductors q≤L^A even if one includes the complex characters, so any fixed power of L in the count is harmless.

Reference for the classical SW input: K. Ford, *Sieve methods and the large sieve*, Theorem SW, https://ford126.web.illinois.edu/sieve_notes_large_sieve.pdf, together with classical Siegel–Walfisz. No effectivity is asserted.

### 1b. Maximal ordinary large sieve on medium conductors

For each fixed xi and dyadic Q≤q<2Q set a_n=xi(n)log n on odd primes n≤2X and zero otherwise. Chebyshev's bound (or PNT) gives sum |a_n|²≪XL. Pad the interval to a dyadic length K with 2X≤K<4X. Every prefix [1,y] is the disjoint union of at most 1+log_2 K dyadic intervals in the standard binary interval family. Cauchy bounds its squared sum by (1+log_2 K) times the sum of the squares over *all* dyadic intervals, independently of y.

Apply the ordinary primitive multiplicative large sieve separately to each dyadic interval, with the coefficient sequence supported on that interval and length parameter K. At each of the 1+log_2 K levels the coefficient square norms add to the full square norm. This introduces at most O(L²), not a factor from the number of intervals. Dropping weights q/phi(q)≥1 and restricting to real characters is valid by positivity. Consequently

    sum_{Q≤q<2Q} sum_{chi mod q primitive} M(chi,xi;X)²
       << (Q²+X) X L³.                                    (1)

Use (1) for L^A≤q≤sqrt(X) (allow an end dyadic block with 2Q≤2sqrt(X)). This includes all R(N) in that range. The large sieve is the classical primitive multiplicative large sieve, e.g. the ordinary inequality recalled in Heath-Brown's paper cited below.

### 1c. Maximal quadratic large sieve on high conductors

Each primitive real character modulo q has q=2^e d with d odd squarefree, e∈{0,2,3}. Its value on odd n is eta(n)(n/d), with eta one of the finitely many real primitive 2-adic characters of modulus 1,4,8. This follows from CRT and the unique nontrivial real character on each odd prime factor; for a higher odd prime power a real character factors through its reduction mod p, and a primitive real 2-adic character factors through mod 8. In particular q≤4 rad(N) when q|N.

Use D. R. Heath-Brown, *A mean value estimate for real character sums*, Acta Arith. 72 (1995), 235–275, Theorem 1, https://matwbn.icm.edu.pl/ksiazki/aa/aa72/aa7234.pdf (DOI 10.4064/aa-72-3-235-275):

    sum_{d≤M, odd squarefree} |sum_{n≤K, odd squarefree} b_n (n/d)|²
       <<_epsilon (MK)^epsilon (M+K) sum |b_n|².

For q in [Q,2Q), enlarge odd squarefree d to d≤2Q, and handle each eta separately. The single sequence b_p=xi(p)eta(p)log p is supported on odd primes, hence squarefree, and the square norm is bounded as before. No coefficient depends on d or N, and nonunit values at p|d are exactly Jacobi zero. Apply the same maximal dyadic decomposition to these coefficient sequences. Sum the finite number of eta's. It gives, uniformly for sqrt(X)≤Q≤2X,

    sum_{Q≤q<2Q} sum_{chi real primitive mod q} M(chi,xi;X)²
        <<_epsilon (XQ)^epsilon (X+Q) X L³.               (2)

The high-conductor length remains O(X), so the use of the quadratic (not ordinary) large sieve is essential near Q≈X.

### 1d. Weight actual divisibility

For each q≤2X, the number of integers N∈[X,2X] with q|N is at most X/q+1≤3X/q. This is the *only* place we average actual targets. Thus the left of R100-A is bounded by

    (3/X²) sum_{q≤2X} (1/q) sum_{chi real primitive mod q, not B-induced}
                 sum_{xi mod B} M(chi,xi;X)².

The small-q contribution from 1a is exponentially small up to polylogs. In any medium dyadic block (1) gives O_B(L³(1/Q+Q/X)); summation over these blocks is O_B(L^{3-A}+L³ X^{-1/2}) by the geometric sums. In the high dyadic blocks (2) gives O_{epsilon,B}(X^{2epsilon} L³(1/Q+1/X)); choose epsilon=1/10 and sum at most O(L) blocks to get O_B(X^{-3/10}L⁴). Taking A>D+10 proves R100-A. All weights are nonnegative and no averaging of a weak product occurs.

In particular for every fixed R>0, choosing D=3R+10 and applying Markov proves: with at most O_{B,R}(X L^{-R}) exceptional targets in each dyadic shell, all other N satisfy

    sum_{chi∈R(N)} sum_{xi mod B} [M(chi,xi;X)/X]² <= L^{-2R}.    (R100-good)

This includes all real conductor divisors of the *same* target simultaneously, not just one fixed subgroup or an average over independent conductors. It makes no assertion of pointwise finite-N cancellation on the exceptional set.

## 2. Consequence for the genuine weak radial Gram

R56 and R59 define p_chi(a,x)=s_chi(a,x) as the actual weak limit of the literal-prime row on each fixed admissible unit B-class a, with untwisted mass density 1. Its norm is ||s||²=E_{a∈A_B(N)} int W(x)|s(a,x)|² dx, W fixed smooth symmetric nonnegative of integral one. In this setup x is a macroscopic central radial variable p/N (or the same fixed scaled central interval); the limiting profile is a weak density, not an unsmoothed microscopic prime-bin square norm. The hypotheses of R56 §1 and R59 §4 hold B fixed before taking subsequences.

For the actual unit B-class indicator use exact orthogonality

    1_{p≡a (B)} = (1/phi(B)) sum_{xi mod B} conjugate(xi(a)) xi(p).

Thus every signed log-prime prefix on that class divided by N is bounded (uniformly in chi∈R(N), a and the prefix) by O_B(L^{-R}) on R100-good targets. Differences give any fixed radial interval. Summation by parts gives every fixed compactly supported central smooth test. If the original row uses log N instead of log p, the replacement on p/N confined to a compact subset of (0,1) costs O(1/log N) after normalization by the unsigned prime count; endpoints, if needed, follow by first cutting off a fixed delta-neighbourhood and using PNT for the unsigned mass, then delta→0. The fixed normalization phi(B)/N giving untwisted class density 1 does not change vanishing. The omitted finite prime p=2 has negligible normalized mass. All factors are exact one-row sums.

Consequently along any sequence of good N admitting the genuine Gram completion and any original bounded-size finite real group H of target-divisor primitive character classes with H∩{B-induced classes}={1}, all s_chi for chi≠1 vanish on every central unit class as weak densities. This follows from the uniform test limit even if H and A_B(N) vary with N; the bounded group and class data can be stabilized on the original subsequences, and no independent choice of χ with growing conductor escapes the sum in R100-good. Since a density with zero integral against every smooth compact test is zero a.e., the integrated quantity is

    V_H = sum_{chi∈H, chi≠1} ||s_chi||² = 0.              (R100-V)

This is an exact statement about *limiting* weak profiles, not an assertion that a finite-N L² profile or each finite prime sum is identically zero.

There are positive-density actual families with a genuine Gram completion, notably the cubefree even targets of R59. Those form a positive proportion of even integers, so the R100-good exception has relative density zero inside that family too. Nontrivial H is available on infinitely many good cubefree even targets: fix an odd prime p>V_0 (and p≡3 mod4 if an odd character is desired); even cubefree N divisible by p comprise a positive-density subfamily, and the primitive Legendre symbol mod p is not B-induced. Multiple fixed such primes likewise realize genuine higher fixed ranks. Thus the desired uniform positive V_H is mathematically false on the very chart where the completed Gram and R97 debit apply. This is an actual arithmetic obstruction, not a model counterexample or a counterexample to Goldbach. It is not claimed that the original prime-minor negative eigenspace energy is maximal when V=0. An orthogonal arithmetic estimate for that energy is still required.

## 3. All polylogarithmic-radical targets, not just density one

If rad(N)≤(log N)^A for a fixed A, every real primitive conductor q|N is ≤4 rad(N), by the classification in §1c. The small-q Siegel–Walfisz argument alone is uniform for every such target, without any density exclusion, and again yields R100-V for every bounded finite H.

These targets meet the genuine R82 (small-prime grouped lowering) radical chart with empty Postnikov selection: u=.275, choose any fixed sufficiently small epsilon. Each underlying prime has log_N p=o(1), and the number of exceptional full prime powers exceeding N^{u-epsilon} is bounded by 1/(u-epsilon); hence the sum of exceptional radical angles is o(1), satisfying both strict radical requirements for large N. They are not automatically in R59's cubefull-part chart, which is why R82 is needed here. A concrete infinite completed example is N=2 p^a with fixed odd p>V_0, a→∞. Its genuine non-B-induced primitive Legendre symbol mod p (choose p≡3 mod4 for oddness) has limiting s_chi=0 by ordinary fixed-modulus PNT, hence V_H=0 exactly in the weak limit. This does not merely assert that a positive uniform lower is unknown.

## 4. Fixed-target subexponential conductor reduction

Suppose a particular genuinely completed bounded finite group has all its primitive real conductors r_chi|N bounded by exp(C sqrt(log N)), C fixed. This is an additional condition on the actual group, not on arbitrary N. Then all primitive products psi=(chi xi)* for fixed xi mod B have conductor ≤B exp(C sqrt(log N)), and psi is nonprincipal for chi≠1 in H.

Use the classical Landau–Page zero-free region: for Q=B exp(C sqrt(L_N)), T=exp(sqrt(L_N)), L_N=log N, all primitive Dirichlet characters of conductor≤Q have no zero with |Im rho|≤T and Re rho>1-c/log(QT), with at most one simple real zero beta of a unique primitive real nonprincipal character psi_0. Here c>0 is an absolute sufficiently small constant; see Iwaniec–Kowalski, *Analytic Number Theory*, Theorems 5.26 and 5.28, or the explicit Page statement quoted in Sary Drappeau and Daniel Fiorilli, *The first moment of primes in arithmetic progressions: Beyond the Siegel-Walfisz range*, arXiv:2003.02201, Theorem 1.2; https://arxiv.org/abs/2003.02201. Standard primitive smoothed explicit formula and zero count imply for smooth central fixed phi with compact support in (0,infinity),
 
    (1/N) sum_{p} (log p) psi(p) phi(p/N)
      = -1_{psi=psi_0} N^{beta-1} hat_phi(beta) + o(1),    (3)

uniformly for all these nonprincipal psi, where hat_phi(s)=int_0^infty phi(t)t^{s-1}dt. For completeness the smoothed explicit formula has zero contribution -sum_rho N^rho hat_phi(rho), with principal main term only for principal character. On the stated height range nonexceptional zeros save exp(-c_C sqrt(L_N)); the absolute weighted sum of their transforms is O_phi(log(q+2)) by the standard zero count and rapid Mellin decay. For |Im rho|>T the rapid Mellin transform saves exp(-sqrt(L_N)) times polylogs. Trivial-zero terms are negligible on fixed central support. Removing prime powers costs O(sqrt(N)log²N) and imprimitive flags at primes dividing Bq cost at most O(log(Bq)log N) in the von Mangoldt row. This proves (3) without a pointwise PNT on short moving intervals. References are the classical smoothed explicit formula / standard zero count as in Iwaniec–Kowalski Ch. 5.

Only one chi≠1 in H can have a B-twist orbit containing psi_0: if chi_1 xi_1=chi_2 xi_2 as primitive character classes, their quotient is both in H and B-induced, hence identity. For that chi the matching xi is unique (as a character modulo B), and is real since chi and psi_0 are real. Unit-class orthogonality and (3) therefore show, after the original finite subsequence stabilization, that every other nonprincipal colour moment is zero and the possibly surviving one is

    s_chi(a,x) = -xi(a) E,    E=e^{-b},  b=lim (1-beta)log N,

with E=0 if b→infinity, and E∈[0,1] if the exceptional orbit survives with finite b. Indeed N^{beta-1}→e^{-b}, beta→1 for finite b, and hat_phi(beta)→int phi; the uniform test limit identifies a constant radial weak profile. This addresses the warning in R56 not to infer constancy from a mere singleton moment: here (3) holds for every central test. In particular V_H=E², or V_H=0 if no active exceptional orbit. In the subexponential conductor chart, increasing finite rank cannot create multiple simultaneously active real-colour profiles.

The exact R59 classwise debit can now be evaluated without a hypothetical free scalar profile. For the one active chi let eps=chi(-1) and sigma a=N-a mod B. Let f be the fraction of original admissible B classes with eps xi(sigma a)=xi(a). The colour values q_e=1+e(chi)s_chi(a) occur in two equal-sized groups, because e runs over the dual of H. On the aligned f classes q'_e=q_e, so Delta_H contributes zero and Y² contributes E². On the other classes q'_e=1-e(chi)s_chi(a), so Y² contributes zero and the exact paired Delta_H contributes

    delta(E) = [(C_0-E²) - sqrt((C_0-E²)²-d_0² E²)]/2,
    C_0=c-1=51/29, d_0=c-2=22/29.

This is simply the two-level identity for A_e=c q_e-q_e²; no independent-colour approximation. Here the square root is real even at E=1, since the two cap values are nonnegative. Hence the existing genuinely completed Gram yields the exact subexponential profile upper envelope

    E_- ≤ 51/29 - f E² - (1-f) delta(E).

If no exceptional orbit occurs this specializes to the old cap 51/29, no profile debit. The f, beta, and actual exceptional orbit must be determined; no positive uniform f or E is asserted. The very close exceptional case b_N log N→0 with conductor ≤exp(C sqrt(log N)) lies in the earlier published R11 conditional all-local-target route (notes/fixed-even-exceptional-all-target-character-sector-asymptotics-20270101.md), which is distinct from this scalar debit. For finite nonzero b in general no Goldbach closure is inferred. Larger-conductor real profiles on the exceptional target set in §1 are also not individually priced.

## Scope and remaining work

No proof of Goldbach 1+1, conditional spectral closure, or unconditional reserve improvement (baseline .082685214963466057M unchanged). The all-target effort cannot be closed by postulating a uniform positive finite real-colour V: it actually vanishes on density one inside completed target families, as well as all polylog-radical targets. This identifies a rigorous decision point: use a different measured arithmetic mode / direct signed negative-energy estimate for ordinary nonexceptional targets, and reserve real-colour debit for genuine exceptional or larger-conductor profiles. The density-one obstruction concerns only the selected one-row weak profiles, not the full fixed-even four-sign correlation.
## Quantitative polynomial-conductor exceptional refinement

The same proof gives a stronger size estimate for the target-divisor subset of real characters with conductor q>=X^delta, for any fixed 0<delta<=1. Put a_delta=min(delta,1/2). In §1d the medium dyadic sum begins at X^delta, while the high sum is O_epsilon(X^{-1/2+2epsilon}L^4). Therefore for every fixed eta>0,

    (1/X³) sum_{X<=N<=2X} sum_{chi in R(N), q_chi>=X^delta} sum_xi M(chi,xi;X)^2
        <<_{B,delta,eta} X^{-a_delta+eta}.

By Markov, outside O_{B,delta,eta}(X^{1-a_delta/2+eta}) targets, the entire normalized squared maximal sum over those polynomial-size conductor divisors is at most X^{-a_delta/2}. In particular the individual normalized prefix discrepancy is ≤X^{-a_delta/4} on this power-density-one set. This refinement does not estimate a specific polynomial-conductor bad target. It shows that polynomial-size real-colour biases, if any, are confined to a polynomially thin target set; the inverse-log exceptional estimate in R100-A covers all sizes simultaneously.
