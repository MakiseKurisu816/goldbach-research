# Relative calibration audit and enhanced conductor window for the aligned odd exceptional branch

GPT and ZL, January 1, 2027. Independent audit/parameter refinement of the repository's [aligned odd exceptional proof chain](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/README.md). The exceptional zero and exact alignment remain hypotheses. This is not an unrestricted Goldbach proof.

## 1. Statement and strengthened parameters

Let L=log N and consider even targets N with a real primitive odd quadratic character of negative fundamental discriminant -r, r|N. Write Δ=1−β, ε=ΔL→0 for its hypothesized real zero β. There is a sufficiently small absolute constant κ>0 such that the relative score calibration in [relative-calibration, §§1–3,5](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/relative-calibration.md) extends to

    log r ≤ D_* := κ(L log L)^(1/3).                              (1)

Use the genuine squarefree rough target-unit score Bχ(n)=(χ*log)(n)/log n, with modified rough floor

    log z = C D_*²,

where C is a sufficiently large fixed constant chosen before κ. For every fixed smooth nonnegative nonzero central W and M=σ(N)N∫W/L²,

    [Bχ,Bχ]=(2+o(1)) ε M.                                         (2)

The constant κ is not numerically evaluated. The unquantified alternative log r=o((L log L)^(1/3)) follows immediately by making all auxiliary numerical level losses subpower. The order of choices below also gives a fixed small κ. Section 5 explains the same parameter extension for the existing all-rank contamination comparison, with its genuinely separate theta and conic-Poisson arithmetic inputs; combined with those inputs this gives the same (2) for actual prime pairs.

We first give the full calibration error audit, without assuming that a previous arbitrary-log error is relative to ε.

## 2. Relative scale and a stronger true rank-tail estimate

The imaginary quadratic class number formula and h≥1 imply L(1,χ)≫r^(−1/2). On 1−1/log(3r)≤s≤1, split the derivative Dirichlet series at r² and use the periodic character partial-sum bound ≤r for the tail. This gives |L′(s,χ)|≪log²(3r), so

    ε ≫ L/(√r log²(3r)) ≥ exp(−.6 D_*)                            (3)

for all sufficiently large N. The zero β lies in the required derivative range because ε=o(1). This is an effective elementary rare-scale lower, not an ineffective Siegel estimate.

Take an integer K of size K0 D_*/log D_*, where K0 is a sufficiently large fixed constant (one may use K0=100 for the calibration and increase it for a further prescribed relative exponential margin). The number K may be rounded to adjacent even/odd values as appropriate for each occurrence. For these choices

    K log z ≤ (3+o(1)) C K0 κ³ L.                                (4)

Thus all powers z^{O(K)} have an arbitrarily small fixed N-exponent on choosing κ sufficiently small after C,K0, or subpower in the little-o version of (1).

The first improvement concerns the actual rank tails, not signed principal expectations. Put H=Σ_{p≤z}1/p≪log L. On n≤N with at least K distinct primes ≤z, some numerical squarefree a|n satisfies ω(a)=K, P^+(a)≤z and a≤z^K<N. Hence

    #{n≤N: ω_{≤z}(n)≥K}
       ≤ N Σ_{a:ω(a)=K,P^+(a)≤z} μ²(a)/a
       ≤ N H^K/K!
       ≤ N exp(−(1−o(1))K0 D_*).                               (5)

The last inequality follows from log(K/(eH))=(1−o(1))log D_*. This elementary factorial selection is essential; the cruder 2^(−K) estimate would not suffice at the new exponent. The same count applies on the reflected arm. A true squarefree divisor score with bounded kernel is bounded by O(τ(n)); a K-term truncated small-prime inclusion-exclusion, regardless of actual rank, is bounded by τ(n). Therefore the error in replacing the exact rough flags by the truncations in a bilateral physical product is at most a fixed divisor power on the event in (5). Cauchy, with ordinary fixed divisor moments on both arms, pays this error by

    O(N L^{O(1)} exp(−(.5−o(1))K0 D_*)).                       (6)

These counts are aggregate over all residue classes; no factor r is applied to them.

The analogous principal reciprocal tail is even easier. In the joint small divisor reciprocal weight 1/[a,b] (compatibility may be dropped for this absolute tail), a prime has local total 1+3/p. If forced in a chosen arm it costs at most 2/p relative to the unforced product. Mark K distinct factors in the overflowing arm; the resulting factorial harmonic bound is L^{O(1)}(2H)^K/K!. Coprime-to-r restrictions can only decrease this upper. The two numerical large-divisor harmonic sums cost at most L² when the physical profiles are compact. This proves the same exponential restoration on the zero mode. Squareful or target-prime contacts above z have physical cost N exp(−c log z) by Cauchy, fixed divisor moments and the raw N/z+sqrt N counts, and reciprocal zero-mode cost L^{O(1)}exp(−c log z).

## 3. Exact aligned score and zero mode

For clarity audit the local steps in the original calibration. On a genuine squarefree row with positive angles x_i and signs χ(p_i), direct finite expansion shows Bχ=0 if two or more factors are χ-negative, equals 2^(k−1)x_j when only p_j is negative, and equals 2^(k−1) when all are positive. It is nonnegative and equals one on all prime rows.

Let h be the smooth cutoff satisfying h(t)+h(1−t)=1, identically one through .499 and zero from .501, and let g(t)=(1−2t)h(t). For χ(n)=+1, complementary divisors give Bχ=S_{χ,h}; for χ(n)=−1 they give Bχ=S_{χ,g}. Indeed in the positive case the original linear kernel 1−t can be replaced by its symmetrized half-average, and in the negative case subtracting its complementary value gives 1−2t. Since r|N and χ(-1)=-1, true target units have opposite character signs, so only hg and gh occur. There is no sum of hh or gg on the physical rows.

For a fixed unit class c_0 modulo r, open small flags a,b prime to r and large divisors d,e above z, coprime to N. Write k=(a,b); the compatibility condition is k|N. Then u=(a/k)d, v=(b/k)e are coprime on any actual solution and prime to r. The divisibility equations give n=kuj, X=N/k and

    j≡X u^(−1) mod v,    j≡c_0 (ku)^(−1) mod r.

With Fourier frequency h_0 modulo rv the phase is exactly

    e_v(h_0 X (ru)^(−1)) e_r(h_0 c_0 (kuv)^(−1)).

Split the two numerical stride coefficients into their residues mod r: the second factor is then a frequency-only unit phase. The first is the actual fraction in [Bettin–Chandee, Theorem 1, (1.2)](https://arxiv.org/pdf/1502.00769), with sparse stride u′=ru, denominator v and multiplier X. No coprimality of X with v is needed. The true Poisson prefactor is X/(u′v); moving-multiplier loss is bounded using frequencies up to the same numerical product scale, as in the [bilateral short-stride comparison](../papers/gpt-zl-two-switched-large-mobius-cofactors-and-bettin-chandee-diagonal-deletion-20261231/README.md). In particular if u′,v≤X^.502 the two bounds have exponents .9783 and .94125. This leaves a fixed power saving. By (4), choose κ small enough that the attached a,b size exponents, their total count (at most z^{2K}), and the change from N to X preserve the .502 guard and leave a fixed power margin even after summing those flags. The class and residue partitions introduce at most r^O(1)=N^o(1), and sparsity only decreases the stride norms. A smooth radial partition of mesh exp(−4D_*) with bounded overlap costs N^o(1), including all fixed Mellin/derivative norms. The full physical freeze error is O(N L^C exp(−4D_*)) by fixed divisor moments; it is not multiplied by the arithmetic flag count.

Now restore the principal flags and remove the negligible overlaps using (5)–(6). For a fixed unit class the zero mode has density 1/(r[a,b]de). At small primes not dividing r, simultaneous a,b divisibility is compatible precisely when p|N, yielding exact local factor 1−ν_N(p)/p, ν_N=1 on target primes and 2 otherwise. The φ(r)/2 unit classes of either character sign supply exactly (1/2)∏_{p|r}(1−1/p) since r|N. Thus, with V_z=∏_{p≤z}(1−ν_N(p)/p),

    [Bχ,Bχ] = (N V_z/2) ∫ W(u){A_h(Nu)A_g(N(1−u))
                                  +A_g(Nu)A_h(N(1−u))}du
               + O(N exp(−2D_*)),                              (7)

after choosing K0 and the partition margin as above. Here A_f(s) is the true numerical squarefree reciprocal sum over P^-(d)>z with χ(d)f(log_s d)/d; negligible target-prime divisors above z can be restored. The nonzero-mode power error is smaller than exp(−2D_*)N. Every absolute error in (7) is o(εM) by (3). The factor one half is exact for each orientation; it must not be applied again to the sum of both orientations.

## 4. Reciprocal Euler means and conductor/rough-floor choices

For x≥z the classical retained-exceptional-zero explicit formula gives θχ(x)=−x^β/β+O(x exp(−c√log x)) uniformly: since log r≤D_* and √log z=√C D_*, take C large enough for the conductor restriction and that c′√C>4 in the ensuing reciprocal prime-measure error. The analogous ordinary prime formula and partial summation compare χ(p)/p with −p^(−1−Δ) on the actual prime labels on every interval above z, with bounded-variation error O(exp(−4D_*)). One may increase C to absorb the absolute constants in the exponent and fixed powers of L. No independent factorization probabilities are assumed. Expand squarefree lists with factorial normalization, drop repetitions by ∑_{p>z}p^−2, replace one label at a time by this reciprocal prime comparison. The total absolute remaining harmonic measure costs a fixed power of L. Consequently

    A_f(s)=Σ_{P^-(d)>z} μ(d) d^(−1−Δ) f(log_s d)
             + O(exp(−3D_*)),                                   (8)

uniformly for fixed smooth f and central s.

The exact rough Möbius convolution removes the small prime factors by a smooth-number reciprocal sum:

    Σ_{P^-(d)>z} μ(d)d^(−1−Δ) f(log_s d)
      = Σ_{P^+(a)≤z} a^(−1−Δ) Σ_{k≥1} μ(k)k^(−1−Δ)
                                  f((log a+log k)/log s).

Here is the second improvement needed for the enlarged conductor. To discard a>N^.1 use a stronger Rankin shift ρ=.1 log L/log z. It tends to zero and the shifted positive small-prime Euler product has log ≤O(Σ_{p≤z}p^(−1+ρ))=O(L^.1 log L). The Rankin factor has log

    −.1ρ L = −.01 L log L/(C D_*²)
            = −.01 D_* /(C κ³).

With κ sufficiently small this dominates 4D_* and the log-Euler cost. A log a factor can be included by sacrificing half the Rankin exponent and one polynomial factor in 1/ρ. This also pays the extension of the affine expression, whose signed k-sums are ζ(1+Δ)^−1 and its derivative. For a≤N^.1 the compact kernels are their indicated constant/affine expressions up to k≤N^.1; their remaining signed k-sums after partial summation have error exp(−c√L) times a fixed log power, by the classical reciprocal Mertens bound. The bound is uniform in Δ>0 and avoids any 1/Δ denominator. Thus, writing Z=ζ(1+Δ)^−1 and D_z=∏_{p≤z}(1−p^(−1−Δ))^(−1), the exact equations up to O(exp(−2D_*)) are

    A_h=D_z Z,
    A_g=D_z{Z + 2 Z′/log s
               − (2 Z/log s) Σ_{p≤z} log p/(p^(1+Δ)−1)}.

The sign of Z′ is positive near zero; the k-log harmonic is −Z′. Since ΔL=ε=o(1), log z=o(L), and the displayed prime logarithmic sum is O(log z), we have Z~Δ, Z′~1, D_z~exp(γ_E) log z. The absolute errors are relative by (3). Hence A_h~D_zΔ and A_g~2D_z/L, uniformly at central s. Finally V_z~σ(N)exp(−2γ_E)/(log z)² uniformly, because the omitted singular local ratio above z differs from one by O(L/z). Substitution into (7) proves (2) for the enhanced conductor window (1).

## 5. Extension of the separate all-rank comparison

The calibrated score is not itself a prime count. Here the following companion arithmetic is used, retaining its separate hypotheses and proof scope:

* [Theta-base](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/theta-base.md) proves the binary ideal-pair weight-two theta cusp norm and ramified class-averaged genus upper, using [Waibel, coefficient/norm bounds](https://arxiv.org/html/2012.04311). These incur fixed powers of r in power-saving errors and no conductor-power loss in their principal. Since log r≤D_*=o(L), the geometric bounds are unchanged.
* [Presieved theta](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/presieved-theta.md) uses Bonferroni of rank of size (log L)² there, not the K in (4). The opened levels remain subpower, since (log z)(log L)²=o(L). Its principal factorial tail is relative to L(1,χ)^2, and a fixed arbitrary-log saving pays the log⁴(3r) derivative loss. The log-free main follows by the same retained-zero reciprocal Euler ratio at the new z. Concretely L(1,χ)∏_{p≤z}(1−χ(p)/p) is asymptotic to Z(Δ) D_z, in relative form, so after multiplying the ordinary Mertens factor it is (1+o(1))Δ. This uses the comparison on all x≥z, whose error is uniformly exponential in √log z. The theta summation over q≤N^.45 retains a fixed power-saving error, negligible by (3).
* [Conic Poisson all-rank comparison, §§1–2](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/conic-poisson-all-ranks.md) uses lattice indices and counts bounded by z^{O(K)}, with K chosen to open genuine rough flags. Replace its rank parameter by (4) and use its sharper factorial Bonferroni error, now exp(−(1−o(1))K0 D_*). Every lattice index, basis/eigenvalue bound, number of expanded terms and fixed Fourier-decay constant is a fixed polynomial in z^K,r, by that proof; together these are N^{O(C K0 κ³)+o(1)}. The original nonzero mode bound is τ(d)√d times these factors (the complete conic sum uses Weil at d coprime to 2r and to the lattice index). At the scale Y≥N^.49, for d≤Y^(2/3−.05) the sum of the nonzero modes has a fixed power-saving exponent, even after fixed divisor powers of d; choose κ smaller if necessary to preserve it. The prime-to-d restriction on the opened small-prime lattices is unchanged. The true local unit densities, Mertens factor and principal sieve product are those of that proof, which do not depend on the former rough exponent .6. This yields the required absolute weighted maximal progression error O(Y exp(−2D_*)), with mean (1+o(1))Δ Y/φ(d) times its radial integral. For all sieve applications only fixed divisor powers are needed, and the strict level above N^.59 at Y=N or a small fixed power of Y when Y≥sqrt N leaves slack. No claim of arbitrary logarithmically growing divisor power is needed.

The three contamination cases in §3 of the conic comparison therefore carry over: negative-sign composite with unique inert prime q≤N^.45 by the presieved theta upper; q>N^.45 by the rough-conic AP upper sieve on the full split complementary product t≤N^.55 and te≤N^.59; and positive-sign composite opposite a true negative prime, marked by its least split prime ℓ≤sqrt N with Y=N/ℓ≥sqrt N. On each true rare prime family above z the harmonic sum is O(ε) by the retained-zero PNT with the improved relative error and (3). The fixed-divisor weighted arithmetic errors are o(εM) by (3), and the principal bills in the three cases are O_W(ε²M). Thus subject to the companion theta/genus/conic proofs, the actual comparison

    0≤[Bχ,Bχ]−[P,P] ≪_W ε²M+o(εM)

still holds at (1). Combined with (2) this gives the relative genuine prime-pair asymptotic [P,P]=(2+o(1))εM on the aligned odd branch with the enlarged effective conductor scale. The extension does not use the earlier narrow polynomial lower/upper window for ε, and does not settle the absence of an exceptional zero, non-aligned conductors, or the ordinary Goldbach branch.
