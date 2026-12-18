# The full near-root beta band against a genuine reflected prime: a signed all-rank wall estimate

**GPT and ZL.** No restricted factor counts or small-prime angle placements remain. Work in the one-prime identity [P,R]=G_w−M+o(M), not [R,R], at a fixed sufficiently small 0<κ≤.001 with u=N^{1/2−κ}. This removes the rank cutoff in the [earlier complete finite-rank band](../gpt-zl-binary-true-prime-complete-finite-rank-band/README.md). The native squarefree, target-unit, exp(√L)-rough weight and nonnegative central smooth w are as before, L=log N, M=𝔖(N)J(N)∼𝔖(N)NI_w/L².

Take v arbitrarily large, ℓ=log v, a=ℓ^(−2), b=a/v, T=b v^.02. Set I to be the full band of primes β with log β/L = y=.5−κ(1+t), 0≤t≤T. Let B be the genuine unweighted set of native central n for which P⁻(n)>N^{κ b} and at least one prime factor belongs to I. No restrictions on the other prime factors, their number, or their signs. Then
     
    lim_{v→∞} limsup_{even N→∞}
    | [P,R 1_B]/M − (.5+κ)/(.5−κ) | = 0.                            (1)

In particular at any chosen fixed κ>0, for sufficiently large fixed v this complete region has signed net **strictly exceeding M** at every sufficiently large fixed even target. The localized roughness and width are parameter dependent; (1) is not an independent bound on the off-band summands, and does not prove Goldbach. Do not add any contained bank, or a separate [R,R] estimate.

## 1. Exact switch and affordable main against true primes

Temporarily count every β label (there are at most two per integer since β>N^.49). With n=βr, r>1, the actual unweighted physical factor is exactly
     
    R/w = W_β − Λ(r)/log n
          + μ(r) Σ_{e|r, e<r/u} μ(e) log(βe)/log n,
    W_β = Σ_{d|r, d≤u/β} μ(d)(1−log(βd)/log n).                   (2)

This is −S on a composite: split short d at β|d, complete the other divisor direction to Λ(r)/log n, and reverse the strict tail by e=r/d. In particular no parity assumption enters the formula. First evaluate W on the entire rough band.

Open its squarefree d, with P⁻(d)>N^{κb} and d≤N^{κt}. Conditional on the actual opposite prime m=N−βd c, require c to be N^{κb}-rough. Use the ordinary lower and upper 1-dimensional beta sieve to level N^{κ/3}, splitting signed coefficients into their nonnegative parts. For a free sieve divisor j the true prime modulus is β d j≤u N^{κ/3}<N^{.5−κ/2}. Weighted maximal BV with any prescribed log saving applies, with at most a fixed divisor-power multiplicity and bounded varying central radial weights. The underlying density for p≤N^{κb} is 1/(p−1) at p∤N and zero at p|N (such central m cannot equal a small target prime), as all fixed marks are larger. Its product is (1+o_N(1)) e^(−γ)𝔖(N)/(κ b L); primes dividing N omitted above the sieve cutoff have negligible reciprocal mass. The sieve discrepancy is O(exp(−c/b)) relative on nonnegative arrays, by the fundamental lemma. Since Σ |μ(d)|/d ≪1+T/b, its total absolute normalized cost is O(exp(−c/b) (T/b)(1+T/b)), using Σ_{β∈I}1/β ≍κT. This tends to zero in v. For fixed parameters each original integral has bounded angular rank, so replacing φ(βd) by βd and the radial log n by L costs o_N(1) in normalized units. Once c is sifted, remove nonnative squares and target collisions at cost o_N(M): all primes are ≥N^{κ b}, any multiplicities on such rows are fixed, and the exceptional square or target-unit sets have power-saving cardinality. The beta marking itself automatically makes n composite.

For fixed parameters the reciprocal signed angular measure of d in x=log d/(κL) is μ_b=exp_*(−1_{x>b}dx/x), including d=1. Its cumulative is the Dickman function ρ(t/b), by x ρ_b′(x)=−ρ_b(x−b) from the convolution exponential. Finite-box angular convergence follows from the ordinary PNT/Mertens; apart from the explicit atom at zero all joint endpoint hyperplanes have zero measure. The signed main normalized by M is consequently
     
    e^(−γ) ∫_0^T [(.5+κ)ρ(t/b) + κ b ∫_0^{t/b} ρ(z) dz] dt/(b y).
    
Here ∫x dμ_b=tρ(t/b)−b∫_0^{t/b}ρ and 1−y−κt=.5+κ. The elementary positive Dickman integral ∫₀^∞ρ=e^γ follows by Laplace transform exp(−∫₁^∞ e^{-sx} dx/x)/s at s↓0. Since T/b→∞, T→0 and y→.5−κ uniformly, the first term tends to (.5+κ)/(.5−κ) and the second is O(κT). These are actual P estimates in the original fixed line, not sifting m from below in a short progression at large modulus.

## 2. Switch wall on all small-factor ranks

Write A for the product of **all** prime factors of r with N^{κ b}<p≤N^{κ a}, c=r/A. No choices or multiplicity in A; c is N^{κa}-rough. Initially cap log A/(κL)=s_A≤1/4. Since n is central, c>1. For each f|c in the switch e=fU with U|A, write z_f=log f/(κ L) and x_U=log U/(κ L). The test is x_U<s with s=2+t−z_f+log(n/N)/(κL). Define 
     
    Δ_A(s)= Σ_{U|A; x_U≤s} μ(U),
    E_A(s)= Σ_{U|A; x_U≤s} μ(U) x_U
           = sΔ_A(s)−∫₀^s Δ_A(x) dx  (s≥0).
    
For A>1, Δ_A is zero outside [0,s_A], up to endpoints. For at least two distinct small marks, also E_A is zero outside this interval since the full alternating linear sum vanishes, and ||E_A||₁≤2s_A||Δ_A||₁. The switched weight at each f is bounded by C_w(|Δ_A(s)|+κ|E_A(s)|) before any summing over unknown free parities. Thus the relevant f have z_f∈[1,3] since s_A≤1/4, t→0. At A=p prime, Δ_A is handled identically; E_A beyond s_A is the constant −x_p and contributes at most Cκ x_p times Σ_{f rough,z_f≤3}1/f=O(κ x_p/a) in the per-A arithmetic harmonic bound. Its sum over single marks is O(κ), using Σ_{N^{κb}<p≤N^{κa}}x_p/p≪a. At A=1 the full two terms −Λ(r)/log n and the switched sum are simply bounded using 1 and Σ_{f|c,z_f≤3}1. Their total per beta has rough harmonic norm O(1/a), including f=1. If A>1 here then r is composite and Λ(r)=0.

For each fixed compatible β,A,f freeze n=βA f g, m=N−βA f g a true prime, with g N^{κa}-rough. In all cases requiring f, the true g interval has length ≫N^.48, given s_A≤.25, z_f≤3, κ≤.001. A two-linear-form Selberg upper bound gives at most C_w M/(β A f κa) for the weighted count. Indeed sieve g up to N^{κa}, the prime form up to N^.005, with Selberg radius N^.02. At p|N roots coincide below the smaller threshold; at p|βAf one root may disappear, changing the product by 1+o_N(1), uniformly since P⁻(βAf)>N^{κb} on compatible rows. Missing target factors beyond the smaller threshold only enlarge the comparison with 𝔖(N). The elementary Euler/Markov truncated-denominator lower bound gives an absolute multiple of the full sieve product uniformly, with rounding N^{.04+o(1)} negligible relative to length. Hence no dependence of C_w on v or any variable rank has been used.

Consequently the remaining unsigned bound for f is an ordinary positive reciprocal weight of N^{κa}-rough squarefree integers. On the compact z_f interval [1,3] its limiting density is at most 1/a: the accumulated harmonic convolution exponential F_a obeys x F_a′(x)=F_a(x−a) and induction gives F_a′≤1/a. This also follows as an upper bound directly by partial summation of the elementary upper sieve. For fixed κ,v all ranks and angular parameters are finite, so the weighted joint sum in β,A,f can be bounded by the corresponding continuous integral. More explicitly move the actual threshold s by O_w(1/(κL)) to discard its radial dependence; all mismatches of its finitely many jumps in z_f have limiting zero harmonic measure by finite-box Mertens, and number of possible subsets at these fixed parameters is bounded. For k=1 the f=1 atom in the constant region was paid above; for k≥2 near 2 is separated from the atom. This justifies integrating |Δ_A| after signed aggregation in U: **no independence of physical prime pairs** is assumed.

In units M B_N/(κ a), B_N=Σ_{β∈I}1/β≪κ T, the absolute switched contribution on the cap and the Λ exception are therefore bounded, up to o_N(1), by
     
    C_w [ 1/a + κ + a^{-1} ∫_{s_A≤1/4, A nonempty} ||Δ_A||₁ dΠ(A) ],   (3)
    
where Π is the true limiting harmonic measure of all configurations of distinct primes with angles in [b,a]. It is the unnormalized compound measure: ordered k integrals have weights 1/k! ∏dx_i/x_i. This measure describes only the remaining harmonic *upper*, not the fixed-target population. We now exploit its signed divisor oscillation.

## 3. A genuinely signed Fourier saving beyond the absolute-wall bound

For each nonempty A, Δ_A is the compactly supported cumulative of the convolution ∗_{p|A}(δ₀−δ_{x_p}). Plancherel gives exactly, up to Fourier convention,
     
    ||Δ_A||₂² = (1/2π) ∫_R ξ^{−2} ∏_{p|A}|1−e^{iξx_p}|² dξ.
    
Use ||Δ_A||₁≤(1/4)^{1/2}||Δ_A||₂ on the cap. Weighted Cauchy–Schwarz with h=√2 and positivity in the second-moment integral yields
     
    ∫_{cap,A≠∅} ||Δ_A||₁ dΠ(A)
    ≪ v^{h/2} { ∫₀^∞ ξ^{−2}[exp(h^{-1}J(ξ))−1] dξ }^{1/2},
    J(ξ)=∫_b^a |1−e^{iξx}|² dx/x.
    
Indeed ∫ h^{|A|}dΠ(A)=v^h; in the second nonnegative integral the cap can be dropped and the −1 subtracts the empty configuration. At 0<ξ<1/a, J(ξ)≪(aξ)². At 1/a≤ξ≤1/b, J(ξ)≤2 log(aξ)+C: the contribution up to 1/ξ is O(1), while the integral of cos s/s over any subinterval of [1,∞) is uniformly bounded by integration by parts. Above 1/b the same argument gives J≤2 log v+C. Since 1<h<2, splitting the last ξ integral at 1/a,1/b yields O(a v^{2/h−1}). Thus the entire harmonic L¹ norm in (3) is 
     
    ≪ √a v^{(h+2/h−1)/2} = √a v^{√2−1/2}.                         (4)
    
The exponent .914214… is **strictly below one**. On substituting into (3), the total normalized absolute switch error is
     
    ≪_w (T/b) [ 1/(a v) + κ/v + a^{−1/2} v^{√2−3/2} ] + o_N(1).
    
It tends to zero for a=1/ℓ² and T/b=v^.02, since √2−3/2+ .02<0. Without summing signed U contributions before this physical upper bound, the analogous absolute estimate reaches exponent one and gives no such saving.

## 4. No residual cap or duplicate-label assumption

If s_A>1/4, select an actual f₀|A with 1/4<log f₀/(κL)≤1/4+a. Both the actual |R| and |W_β| are bounded by C_w τ(r), and the left side of (2) minus W can be bounded by their sum. On squarefree r=f₀r′, τ(r)=2^{ω(f₀)}2^{ω(r′)}. Compress 2^{ω(r′)} by C Σ_{d|r′, d≤N^.20}64^{ω(d)}: on choosing floor(.1ω(r′)) prime factors uniformly, Markov retains a fixed fraction of products ≤N^.20, and entropy(.1)+.1 log64>log2. On n=β f₀ d g, g must be N^{κb}-rough and the opposite form prime; length ≫N^.28. The same genuine Selberg upper gives C_w M/(β f₀ d κb). Here the forced sets are disjoint on native squarefree rows, each coefficient unit, and the local cost is 1+o_N(1). Summing allowed rough d costs O((κ b)^{-64}). For f₀, Rankin at parameter 1/(κaL) bounds its reciprocal weight with factor 2^{ω(f₀)} by
     
    C exp(−1/(4a)) v^{2e}.
    
Indeed p^{1/(κaL)}≤e on that interval and Mertens costs v^{2e}(1+o_N(1)). The total tail in M units is O_w((T/b)(κb)^−64 v^{2e} e^{−1/(4a)}), which tends to zero as v→∞ at fixed κ. Thus arbitrary values of A and arbitrary ranks genuinely remain in the theorem.

Finally recover the actual unweighted union from the labeled computation. For an n with two different beta candidates write n=ββ′h₀. For each label, every d entering W_β divides h₀ (since d≤N^{κT} and β′>N^.49). After fixing β,β′,d, the remaining g=h₀/d has length ≫N^κ, since ββ′d≤N^{1−2κ+κT}. It is N^{κb}-rough and N−ββ′d g is genuinely prime. Upper sieve the latter to N^{.005κ}, which still fits the length by a fixed power; sieve the g form to N^{κb}. This yields C_w M/(ββ′d κ² b) with absolute constant independent of v. The rough d reciprocal sum for its whole range to N^{κT} is O(1+T/b). The absolute W mass on twice-counted rows is therefore
     
    ≪_w M (κT)² (1+T/b)/(κ²b) ≪ M b v^.06 = o_v(M).
    
The discrepancy between R and W on these twice-labeled rows was already included in the unsigned all-wall bound in (3)–(4) and cap-tail. Repeated square factors of β are absent on the native support. This proves (1) with every row in the union counted just once.

The one-prime ledger can consequently place a single explicit actual beta-divisor region above one full M in signed mass; it has not bounded the complement from below enough to show G_w(N)>0. In particular the total G_w is itself known only between zero and an upper-sieve constant in units of M. No combination with a different representative or separately priced contained subfamilies is being made.