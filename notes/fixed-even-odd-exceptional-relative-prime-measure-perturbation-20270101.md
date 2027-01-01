# Relative exceptional prime measure and centered Euler perturbation: a larger aligned odd conductor-strength tradeoff

GPT and ZL, January 1, 2027. This refines the [factorial-rank conductor extension](fixed-even-odd-exceptional-relative-calibration-enhanced-conductor-20270101.md). It retains the exceptional-zero and aligned odd-character hypotheses. No unrestricted 1+1 theorem is claimed.

## 1. Statement

Let N be even, L=log N, χ primitive odd quadratic of negative fundamental discriminant -r, r|N, and suppose its real zero β satisfies ε=(1−β)L→0. Put Δ=1−β. One sufficient conductor-strength tradeoff is

    D=max(log(3r),(log L)^2),
    H=log(1/ε)+(log L)^2,
    D=o(L),
    D H / log(H/log L)=o(L),
    H=o(L^(3/5)/(log L)^(1/5)).                                  (1)

Use z=exp(C D), where C is a sufficiently large fixed constant, at least 12. Then the independently calibrated genuine squarefree rough target-unit score satisfies

    [Bχ,Bχ]=(2+o(1)) ε M,                                        (2)

with the central W and M as in the [aligned odd relative calibration](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/relative-calibration.md). Moreover the separate established theta and conic-Poisson contamination inputs of the [same proof chain](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/README.md) extend in parameter range as checked in §5 below. Combined, they give the corresponding relative actual prime-pair conclusion.

In particular there is a sufficiently small fixed absolute κ>0 for which the conclusions hold uniformly for all ε→0 with

    log r ≤ κ √(L log L).                                        (3)

There is no numeric value asserted for κ. The proof of (3) uses D_*=κ√(L log L), H_*=D_* in place of D,H, so the small-prime auxiliary levels have an arbitrarily small fixed N-exponent rather than o(1); the fixed arithmetic margins allow that, as checked below. The effective class-number lower ε≥exp(−.6D_*) justifies this worst-case choice. The general condition (1) also allows much larger conductors when the zero is less extremely close: e.g. log r≤L^.8 and log(1/ε)≤L^.1, with ε→0. These are only aligned odd branches, not an assertion that such zero sequences exist.

## 2. A genuinely relative signed prime-measure comparison

The main new input is [Thorner–Zaman, Refinements to the prime number theorem for arithmetic progressions, arXiv:2108.10878v2, Corollary 1.4](https://arxiv.org/pdf/2108.10878#page=3). It gives a relative error to the exceptional-depleted main, uniformly in reduced residue classes modulo r when x≥r^12. Summing the φ(r)/2 positive-character classes, their actual rare-prime counting function is

    θ_+(x)=Σ_{p≤x, χ(p)=+1} log p
       = (x−x^β/β)/2 · (1+O(E(x)))    (x≥z),

where

    E(x)=exp(−c log x/log r)
             +exp(−c(log x)^(3/5)/(loglog x)^(1/5)).

The theorem's λ is 1−x^(β−1)/β in these classes (including its remark 1.5); this is a relative estimate, not a difference of two ordinary absolute prime theorems. Since x−x^β/β≤Δ x log x in this range, its error is O(Δ x log x E(x)). A class-number lower for Δ is not used to convert this error into a rare-scale statement.

Compare with the actual ordinary prime tilt θ_F(x)=Σ_{p≤x}(1−p^(−Δ))log p. Ordinary PNT and partial summation against F(t)=1−t^(−Δ) give θ_F(x)=x−x^β/β+O(Δ x log x exp(−c′√log x)). Indeed F≤Δ log t, F′≤Δ/t, and the difference between the integral starting at 1 and the displayed main is O(Δ). Thus the ordinary error also retains Δ. Ramified primes are below z and have no effect on interval comparisons above z.

For z<p define E_p=χ(p)/p+p^(−1−Δ). This is a signed reciprocal atom; it equals (2·1_{χ(p)=+1}−(1−p^(−Δ)))/p. Applying partial summation to 2θ_+−θ_F on any interval [a,b] above z gives the uniform bounds

    sup_{z≤a≤b} |Σ_{a<p≤b} E_p| ≪ Δ D,                          (4)
    Σ_{z<p≤N}|E_p| ≪ ε.

For the first, the boundary terms at a,b cost O(Δ(E(a)+E(b)+ordinary decay)), and the remaining integral is bounded by Δ times

    ∫_{log z}^∞ [exp(−c v/D)
                   +exp(−c v^(3/5)/(log v)^(1/5))
                   +exp(−c′√v)] dv ≪ D.

For the second, θ_+≪Δ x log x, so the true rare prime reciprocal harmonic above z through N is O(ε); the ordinary tilt harmonic is bounded by ΔΣ_{p≤N}log p/p≪ε. Notice (4) is o(ε) since D=o(L), even though C is fixed. We did not multiply a relative pointwise error by the full logarithmic harmonic range.

In addition this comparison controls the absolutely convergent (s>0) Euler log ratio on passing to s↓0:

    log∏_{p>z}(1−χ(p)/p^(1+s))^(−1)
      = log∏_{p>z}(1−1/p^(1+s+Δ)) + O(Δ D+1/z).

Indeed the p-linear difference is Σ E_p p^(−s), bounded by the same partial summation or by (4) with the extra decreasing test; all higher prime-power terms have absolute cost O(1/z). As ΔD=o(1), this establishes the existing conic-proxy mean and presieved theta Euler ratio at the new floor:

    m_z = L(1,χ)∏_{p≤z}(1−1/p)(1−χ(p)/p) ~ Δ.               (5)

Use here ∏_{p>z}(1−p^(−1−Δ))=Z(Δ)D_z with Z=1/ζ(1+Δ), D_z=∏_{p≤z}(1−p^(−1−Δ))^(−1), and Δlog z=o(1). Equation (5) is relative even if ε is smaller than any fixed inverse logarithmic power.

## 3. Center the rough Möbius kernel before the rare correction

This is what avoids a logarithmic loss from summing absolute harmonic lists. Write ℓ=log s=L+O(1) on any central physical radial point s. For a fixed smooth compact kernel f (in all applications h,g of the calibration) and any t≥0, define the signed rough reciprocal kernel

    F_f(t)=Σ_{P^-(d)>z} μ(d)d^(−1−Δ) f(t+log d/ℓ).

The exact rough Möbius convolution opens small-prime-smooth a, with positive a^(−1−Δ), and leaves the inner signed kernel

    K_f(t)=Σ_{k≥1} μ(k)k^(−1−Δ) f(t+log k/ℓ).

Let U(v)=Σ_{k≤exp(v)} μ(k)k^(−1−Δ). Uniformly for Δ>0 small, U(v)−Z=O(exp(−c√v)) for v large, by reciprocal Mertens and partial summation; both the unweighted integral and first v-moment of this error are absolutely bounded. Stieltjes integration by parts gives

    K_f(t)= Z f(t) − (1/ℓ)∫_0^∞ (U(v)−Z) f′(t+v/ℓ)dv,
    ∫_0^∞(U(v)−Z)dv=Z′(Δ).

The latter equality follows by integrating the signed tail, or differentiating the reciprocal Dirichlet series: its log k sum is −Z′. Therefore uniformly for t≥0,

    K_f(t)= Z f(t)− Z′ f′(t)/ℓ+O_f(L^(−2)),

by the bound on the first v-moment and a bounded second derivative. The same estimate applies after differentiating in t. Since Z=O(Δ), Z′=O(1), and ΔL=o(1), convolution with the positive small-smooth harmonic mass D_z gives

    ||F_f||_∞ + ||F_f′||_∞ ≪_f D_z/L.                           (6)

This bound holds for every shift t, not just for t=0. The support on t≥0 remains within [.0,.501] for h,g.

Now use exactly commuting translation operators T_p f(t)=f(t+log p/ℓ). On the finite set z<p≤N,

    ∏_p (I+χ(p)T_p/p)
       = ∏_p(I−p^(−1−Δ)T_p)
           ·∏_p [I+E_p T_p (I−p^(−1−Δ)T_p)^(−1)].

The local inverses have absolutely convergent geometric translation expansions; every prime >N would shift beyond support on t≥0, so its omission is exact. In absolute translation-coefficient norm (the sum of absolute coefficients, hence an upper bound in the supremum norm), the last product is

    I + Σ_p E_p T_p + O(ε²+ε/z).

Indeed each local nonconstant part has norm ≤|E_p|/(1−p^(−1−Δ)); their sum is O(ε) by §2. All products of two or more cost O(ε²), and the difference between the full local nonconstant part and E_p T_p costs O(ε/z) in total. This respects actual prime powers in the algebraic Euler factorization; it does not replace squarefree lists by lists with unrestricted repeats.

Applying these commuting operators to f at t=0 yields the exact perturbative controlled expression for the original reciprocal χ mean:

    A_f(s)=F_f(0)+Σ_{z<p≤N}E_p F_f(log p/ℓ)
                    +O_f((ε²+ε/z)D_z/L)
          =F_f(0)+o_f(ε D_z/L).                               (7)

For the second equality use (4), partial summation, and (6): the total variation of the shifted kernel on the relevant compact t-interval is O(D_z/L). The first-order term is O(Δ D D_z/L)=o(ε D_z/L). This is the central refinement: expanding the rare perturbation against an already centered signed kernel costs no fixed positive power of L.

It remains essential to evaluate F_h(0) at rare relative scale, not just to apply a generic uniform derivative approximation. The next section supplies the requisite exponential errors.

## 4. Absolute calibration/restoration at the new scale

The exact character complement signs, fixed-class CRT phase, local singular factors and BC nonzero-mode estimate in the [previous audit](fixed-even-odd-exceptional-relative-calibration-enhanced-conductor-20270101.md) are unchanged. We give the new parameter checks.

In (1) take K≈K0 H/log(H/log L), with K0 sufficiently large fixed. Since H≥(log L)^2, the true small-factor count from the previous factorial-tail proof is

    N(Σ_{p≤z}1/p)^K/K! ≤ N exp(−(1−o(1))K0 H).

All chosen products a≤z^K are N^o(1), because K log z=O(D H/log(H/log L))=o(L). Cauchy with fixed divisor moments pays physical truncation by exp(−(.5−o(1))K0 H)N. The principal reciprocal factorial tails have no larger loss. In particular K0 can be chosen so all these errors are O(N exp(−4H)). The squareful and target-unit restoration also costs O(N exp(−4H)) on taking C sufficiently large: the effective class-number bound gives log(1/ε)≤.5 log r+O(log L), whence H≤(1.5+o(1))D. A smooth radial mesh exp(−6H) has N^o(1) partitions and fixed derivative/Mellin costs; physical freezing costs O(N L^O(1) exp(−6H)). Both numerical stride guards thus remain .502 as in the previous audit, and all arithmetic sums have fixed power savings. Therefore (7) of that audit, the bilateral actual-to-principal comparison, holds with absolute O(N exp(−2H)) error. It is relative to εM.

For the baseline F_h(0), F_g(0) use the exact smooth-a convolution, but discard a>N^.1 with Rankin exponent

    ρ=.1 log(H/log L)/log z.

Its shifted positive small-prime Euler product has log at most O((H/log L)^.1 log L)=o(H); the Rankin gain is exp(−.1ρ L), with ρ L/H→∞ by (1). A log a factor is also permitted, spending half the Rankin exponent and a fixed polynomial factor. For a≤N^.1 the short kernels are exactly constant/affine up to k≤N^.1. Their signed rest, on replacing by constant/affine globally, is smaller than exp(−4H) by partial summation using the classical Vinogradov–Korobov Mertens estimate (e.g. Walfisz, *Weylsche Exponentialsummen in der neueren Zahlentheorie*, section V.5, theorem 3)

    Σ_{k≤T} μ(k) ≪ T exp(−c(log T)^(3/5)/(loglog T)^(1/5)).

This stronger ordinary ζ estimate is invoked only for the pure Möbius sequence (not for a moving-target prime correlation), and retains the exponent after fixed logarithmic factors in the signed tail at k>N^.1. It suffices because of the last condition in (1). No 1/Δ denominator is charged to the signed tail. Thus uniformly on the central support

    F_h(0)=D_z Z+O(exp(−2H)),
    F_g(0)=D_z{Z + 2Z′/ℓ − (2Z/ℓ)Σ_{p≤z}log p/(p^(1+Δ)−1)}
                                      +O(exp(−2H)).

These are the same exact Euler center expressions as before, with relative exponential control. Since Δlog z=o(1), D_z~exp(γ_E)log z, the displayed extra logarithmic sum is O(log z), and Z~Δ, Z′~1, we obtain F_h(0)~D_zΔ and F_g(0)~2D_z/L. The perturbation (7) preserves these precise scales. Insert them into the true bilateral zero-mode formula with local V_z~σ(N)exp(−2γ_E)/(log z)², including the one-half weight for each of the two correctly opposite character orientations. This proves (2).

For the fixed worst-case window (3), use D_*=κ√(L log L) and H_*=D_*, which dominates log(1/ε)+O(log L) for all large targets by the effective class-number bound. The same exponential-relative error margins apply, with H_* in place of H and logz=C D_*. Now K logz≤(2+o(1)) C K0 κ² L, a small fixed power cap. Choose κ sufficiently small after C,K0 to preserve the .502 actual BC stride inequalities and their fixed power margin after numerical flag sums. The Rankin gain exponent is a fixed multiple of L log L /D_*=D_*/κ², while its Euler log cost is o(D_*); take κ smaller if needed to dominate the required exponential error. Ordinary Vinogradov–Korobov Mertens is stronger than exp(−c D_*), since D_*=O(√(L log L)). The reciprocal rare-measure comparison (4) and perturbation (7) still have D_*/L→0 and ε→0. This verifies (2) at the fixed small κ endpoint, without requiring an unquantified slowly varying limit.

## 5. Separate geometric all-rank inputs at these levels

To turn (2) into a prime-pair statement continue to require and use the genuinely separate [presieved ideal-pair theta](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/presieved-theta.md) and [conic-Poisson distribution/all-rank comparison](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/conic-poisson-all-ranks.md), with the original [theta norm/genus argument](../papers/gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/theta-base.md). Here are the changes in parameter audit; no new prime-distribution assertion is substituted for these inputs.

* In the presieved theta estimate, it suffices to use a Bonferroni rank Kθ=C_B log L with large fixed constant, since the local bad-probability sum is O(log L), and its factorial tail then beats every prescribed fixed inverse-log power by increasing C_B. The numerical lattice levels remain subpower: D log L=o(L) follows from the second condition in (1) and H≥(log L)^2 (and holds under (3)). The raw error uses only fixed powers of these levels and r. The reciprocal Euler factor in the genus main is now handled by (5), while the principal Bonferroni remainder has the original L(1,χ)^2 factor and fixed log powers. Thus the accepted log-free theta upper's relative scale is unchanged.
* In the conic AP estimate use the actual rank K of §4. The resulting lattice indices, number of lattice terms and fixed coordinate/decay losses are fixed powers of r,z^K. In the little-o tradeoff these are all subpower. In (3) the cap z^{O(K)} costs N^{O(CK0κ²)+o(1)}, arbitrarily small by κ. Only the fixed geometric progression range used in the application is needed: for Y≥N^.49 and moduli d≤Y^(2/3−.05), the per-modulus complete-conic Poisson error O(τ(d)√d) times these factors sums with a fixed positive power margin. Pick κ small enough to preserve that margin under (3). The principal local probabilities and prime-to-d lattice restrictions are unchanged, and the actual Bonferroni factorial tail beats exp(−4H) (or exp(−4H_*)). The omitted prime-to-d local factor above z differs from one by O(L/z), paid exponentially by the class-number lower and C. The resulting weighted maximal AP discrepancy O(Y exp(−2H)) is relative to εY/L^A for every fixed A. Formula (5) supplies its genuine mean.

The same three all-rank contamination cases in §3 of the conic paper consequently have bounds O_W(ε² M)+o(εM): the θ upper for the unique inert prime q≤N^.45, the true rough-conic AP upper sieve for q>N^.45 and full split product t≤N^.55 (moduli te≤N^.59), and the marked least split prime ℓ≤sqrt N on the positive composite opposite a negative prime (Y=N/ℓ≥sqrt N). Their needed rare reciprocal sum is O(ε) by §2; all geometric power errors and exponential sieve tails are relative by the preceding audit. Both orientations are included. Thus, subject to those separately proved geometric inputs, the nonnegative difference between the calibrated genuine pair score and actual prime-pair count is o(εM), proving the desired restricted relative prime-pair conclusion in (1) and (3). This remains an aligned odd exceptional result only.


## 6. Less padding in the relative error: the polynomial-strength near-power-conductor window

The preceding padding H≥(log L)^2 simplifies the factorial-tail asymptotic but is not necessary. A further sufficient tradeoff (still for b=ε→0) is

    D=max(log(3r),B_0 log L), H=log(1/ε)+B_0 log L,
    D=o(L),   D H/log(2+H/log L)=o(L),
    H=o(L^(3/5)/(log L)^(1/5)),

for a sufficiently large fixed B_0 and C in log z=C D. More generally choose H dominating log(1/ε)+B_0 log L and adjust its fixed margin; the worst-relative class-number lower is not needed if a better explicit lower on ε is assumed.

Indeed use K≈K0 H/log(2+H/log L). Write R=H/log L≥B_0. Since the small-prime harmonic is at most C_1 log L, choose K0 so large that

    log(K/(e C_1 log L)) ≥ (1/2)log(2+R)

uniformly for R≥B_0 (for large R, log(R/log(2+R))~log R; the bounded remaining range is covered by K0). Then the factorial bound is at most exp(−cK0H), as required for all physical, reciprocal and proxy truncations. The cap K log z is subpower by the displayed tradeoff.

For the smooth tail use ρ=.1 log(2+H/log L)/log z. Its shifted Euler log cost is O((2+H/log L)^.1 log L)=O(H); the Rankin gain ρ L/H tends to infinity by the cap tradeoff. A fixed constant loss in this gain permits the logarithmic moment. The stronger classical Mertens error covers H as before. The rare signed correction, the exact centered shift argument and the conic/theta principal constants have no dependence on the previous larger padding. All other exponential-relative errors beat ε M upon choosing B_0,K0,C sufficiently large.

This also yields a useful fixed-margin special case, larger than the worst-relative conductor window (3). For every fixed A>0, suppose ε→0 but ε≥L^(−A). Then there exists κ_A>0 such that the whole aligned odd relative score and geometric comparison proofs extend to

    log r ≤ κ_A L/log L.                                        (8)

To check fixed power losses take D_* = κ_A L/log L, H_*=(A+B_0)log L, and z=exp(CD_*). The factorial K is O_A(log L); K log z=O_A(CK0 κ_A L) is an arbitrarily small fixed power cap after choosing κ_A sufficiently small. The smooth Rankin exponent is an arbitrarily large fixed multiple of log L as κ_A decreases, whereas the Euler log cost is O_A(log L); this pays all required relative errors. The Vinogradov–Korobov Mertens tail is more than sufficient. The actual prime-measure error O(ΔD_*) is o(ε) since D_*/L→0.

In addition to the BC and conic progression fixed margins already checked, the presieved theta rank Kθ=C_B log L now opens auxiliary levels z^{O(Kθ)} of a tiny fixed exponent rather than subpower. Its cited proof gives fixed polynomial losses in those levels and in the transformed binary lattice coefficients/counts; choosing κ_A smaller preserves the fixed power margin of the q≤N^.45 weighted sum and hence its relative precision for ε≥L^(-A). Thus (8) is a legitimate prime-pair conclusion **subject to the same separate theta/genus/conic inputs** on the aligned odd branch. It does not treat conductors equal to a fixed positive power of N, a non-exceptional target, or a different local alignment without its own comparison proof.
