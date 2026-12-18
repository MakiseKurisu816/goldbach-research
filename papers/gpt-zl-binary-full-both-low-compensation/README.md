# Relative sign balance on the entire both-low rough binary region

**GPT and ZL.** Unconditional. At every sufficiently large fixed even N, in the **original** moving-u physical binary ledger, retain every row on which both genuine integer summands have at least one prime factor at most N^b. There is no extra presieve on this region, no small-prime marking multiplicity, and no condition on any of its other prime factors or on their number. For each prescribed relative error η>0, b=b(η)>0 can be fixed independently of N so that the actual positive and the actual negative masses on this entire region have ratio within η of one; both exceed c(η) times the binary model scale. This is relative balance of a potentially large cancellation, **not** an absolute bound ηH on its signed net. It is not a global sign result or a lower bound for binary Goldbach.

## 1. Physical definitions and theorem

Put L=log N, H=𝔖(N)N/L²; use the fixed nonnegative smooth central weight w, positive in a neighborhood of 1/2. Native rows are squarefree, prime to N, and have no prime factors at most z=exp(√L). The u-only representative uses the native factor R_u(n)=w(n/N)μ(n)V_u(n)/log n on those rows and zero otherwise, with
     
    V_u(n)=∑_{d|n,d<n/u} μ(d)log d,       u=√N/Y⁵,
    Y=z^{ceil(K log L)}=N^{o(1)}.

The constant K is selected sufficiently large for the fixed error precisions in the proof. The very same weight and cutoff are used throughout; this is not a switch to a fixed-power rough ledger.

For 0<η<1 choose a fixed b>0 as below. Let E_b consist of the genuine ordered central rows n+m=N on which each of n,m is native and each has a prime divisor ≤N^b. Let A₊ be the sum of (R_u(n)R_u(m))₊ on E_b and A₋ the sum of (−R_u(n)R_u(m))₊ on E_b, each physical row counted exactly once. Then there is a fixed c_b>0 such that, for all sufficiently large even N,

    A₊ ≥ c_b H,       A₋ ≥ (1−η)c_b H,       |A₊−A₋|≤η A₊.           (1)

No comparison is made for the region with exactly one low least prime factor or the region with neither. Nor are signs transferred rowwise to the alternative boundary-subtracted representative. All statements concern the actual additive line n+m=N.

## 2. Approximate existential tests on all prime-size bands

We use the forced-product total variation theorem proved in the appendix, with symmetric label exponent θ=.006<1/146. Let 0<ρ<η/30. Given fixed b>0 small, split **all** primes z<p≤N^b (excluding p|N if desired since native rows are units) into bands with upper exponents b_j=b 2^{-j} and lower exponents b_j/2, cutting the lowest band at z. Stop after the first band whose nominal lower endpoint is at most z. There are J=O(log L) bands. For each j let Z_j(n) count distinct factors of n in that band and B_j=ceil(4/b_j). For n in the central support, 0≤Z_j(n)≤B_j; in the final shortened band the same bound holds since every included prime still exceeds N^{b_j/2}. Define integers and polynomials

    d_j=ceil(√B_j log(2/ρ)),
    Q_j(x)=T_{d_j}((B_j+1−2x)/(B_j−1))/T_{d_j}((B_j+1)/(B_j−1)),

where T_d is the first-kind Chebyshev polynomial. Choose b sufficiently small (depending on ρ) so that d_j≤B_j for all j. At x=0, Q_j=1; on [0,B_j], |Q_j|≤1; on [1,B_j], |Q_j|≤ρ. Indeed arcosh((B+1)/(B−1))=2 arctanh(1/√B)≥2/√B; comparing cosh at the denominator gives the displayed bound. The choice of b can also enforce

    ∑_j d_j b_j ≤ ∑_{j≥0} [√(5/b_j) log(2/ρ)+1] b_j
            ≤ √(5b) log(2/ρ)/(1−2^{-1/2}) + 2b < θ.                 (2)

Set F(n)=1−∏_j Q_j(Z_j(n)). If none of the prime bands occurs, F(n)=0 exactly; if at least one occurs then |1−F(n)|≤ρ, since on the hit band |Q_j|≤ρ and on all the others |Q_i|≤1. This argument does **not** sum J approximation errors. On the actual rows with R_u nonzero, the event F≠0 is precisely the nonempty low-prime event P⁻(n)≤N^b.

The number of bands grows with N. The following coefficient bound is the key to legitimate use of a logarithmic-error arithmetic theorem. Expand in the Newton basis
     
    Q_j(x)=∑_{r=0}^{d_j} c_{j,r} binom(x,r),
    c_{j,r}=Δ^r Q_j(0).

The constant coefficient is one. For r≥1 the finite difference is the integral of Q_j^{(r)}(t₁+⋯+t_r) over [0,1]^r. Since r≤d_j≤B_j, the higher-order Markov brothers inequality on [0,B_j] gives

    |c_{j,r}| ≤ (2/B_j)^r T_{d_j}^{(r)}(1)
       ≤ (2d_j²/B_j)^r/(2r−1)!! ≤ C_ρ,                            (3)

with one finite C_ρ independent of j,N and r. For the last step d_j²/B_j≤(log(2/ρ)+1)², and (2r−1)!!≥r!, so the supremum is bounded by an exponential in this fixed constant. The derivative formula follows by differentiating the Chebyshev differential equation at 1: T_d^{(r)}(1)=d²(d²−1²)⋯(d²−(r−1)²)/(2r−1)!!. The sharp derivative comparison for a polynomial bounded on the interval is the classical [higher-order Markoff–Duffin–Schaeffer inequality](https://pmc.ncbi.nlm.nih.gov/articles/PMC397171/); its hypotheses hold since |Q_j|≤1 on [0,B_j].

For integer factor counts, binom(Z_j(n),r) counts actual unordered subsets of r distinct primes in band j dividing n. All bands are disjoint, so after multiplying the Newton expansions each resulting squarefree label v occurs **once**, with exactly one bandwise split, and v≤N^{∑d_j b_j}≤N^θ by (2). The constant cancels from F. Thus
    
    F(n)=∑_{2≤v≤N^θ, v squarefree, v|n} h_N(v),
    max_v |h_N(v)|≤max(1,C_ρ)^J ≤ L^{C(ρ)}.

This last statement bounds an individual coefficient, not their sum. The arithmetic total variation in the appendix already sums over all pairs of labels, and is uniform for arbitrary bounded joint label tests. Consequently
     
    |∑_{n+m=N} F(n)F(m) R_u(n)R_u(m)| ≪_{ρ,A} L^{2C(ρ)}N/L^A = o(H)
     
by choosing the fixed A>2C(ρ)+4 before fixing K. The test vanishes unless both arms have a low prime. On E_b its multiplier lies in [(1−ρ)²,(1+ρ)²]. Therefore its near-zero signed evaluation sandwiches A₋ between ((1−ρ)/(1+ρ))²A₊−o(H) and ((1+ρ)/(1−ρ))²A₊+o(H). The next section ensures A₊≥c_b H, so the absolute little-oh terms disappear in the relative comparison. This proves (1) for the initial choice of ρ.

## 3. Non-vacuity on every fixed target

For completeness the [earlier fixed-target positive reservoir](../gpt-zl-binary-parity-independent-positive-reservoir/README.md) rescales inside E_b. Choose 0<a≤min(b/3,.0005). On each arm require an actual prime α with exponent in [a,2a] and β with exponent in [.5−a/10,.5−a/20], with both measured relative to N. The two independent free cofactors in n=αβc and m=α′β′c′ avoid primes ≤N^{a/5}. Impose the native squarefree/unit conditions. All parameters in this paragraph are fixed as N→∞.

On the central support the admissible divisor table at the actual moving u is the same as before: the marked part 1 allows every divisor of c; α allows all except c; β allows only the cofactor divisor 1; and αβ allows none. Indeed β/u lies between N^{−a/10+o(1)} and N^{−a/20+o(1)}, n/(βu)≤N^{a/10+o(1)}<P⁻(c), and c≪N^{.5−.9a}. If c is squarefree composite, the true normalized factor is 1−(1+μ(c))log β/log n≥a/20 for sufficiently large N; if c is prime it is 1. Thus the pair factor is bounded below on the fixed central subinterval by a strictly positive constant depending on a,w. Each row in the resulting bank is in E_b since its α≤N^{2a}≤N^b, and its imposed fixed-power roughness is stronger than native z. This additional roughness is used **only to exhibit positive rows**, not to restrict E_b or its cancellation theorem.

Actual tuples follow from the dimension-two DHR lower sieve at level D_s=N^{12a/5}, s=12, for the true free variables in (αβ)c+(α′β′)c′=N, as in the two-mark reservoir. All marks exceed N^{a/5}. The two distinct roots per sieve prime coalesce just at p|N, including 2, and the singular product is comparable to 𝔖(N)/L² with constants depending on fixed a. The independent mark harmonic intervals have strictly positive limits; discarding nonunits/shared marks costs o(1) for each fixed a. In the exact signed squarefree sieve placements the maximum coefficient product on one arm is N^{.5+4.35a} (including the sieve placement). Bettin–Chandee after Poisson costs at most N^{.975+7.1775a+o(1)} per placement on the first term; the second is smaller in this range. All sieve placements have total cardinality ≤N^{2.4a+o(1)}; since a≤.0005 the combined error is power-saving against H. As before the gcd is a divisor of the two small placements and of N. The squarefree/unit exceptions after the sieve have fixed power savings at p>N^{a/5}, and the mark multiplicity ≤(2/a)² is fixed. We obtain positive mass c_b H on actual distinct rows at every sufficiently large even N. No prime-pair asymptotic was invoked.

## Appendix. Squarefree product total variation: standalone derivation

 An auxiliary refinement of the two-exact-prime compensation. It tests independent or correlated positive or signed **pair-of-label** selection, but not arbitrary selection of individual rows inside a chosen labelled pair.

Take the original moving u=√N/Y⁵, z=exp(√log N), Y=z^{ceil(K log log N)}=N^{o(1)}, and the genuine u-only signed row factors R_u=P_N−S_u as in the [two-label companion](../gpt-zl-binary-two-label-signed-compensation/README.md). Fix θ₁,θ₂>0 satisfying

    1.7(θ₁+θ₂)+.25 max(θ₁,θ₂)<.025,
    4(θ₁+θ₂)<.06,       max(θ₁,θ₂)<.013.                         (1)

For each pair of actual squarefree integers 2≤a≤N^{θ₁}, 2≤b≤N^{θ₂} define

    M(a,b)=∑_{n+m=N, a|n,b|m}R_u(n)R_u(m).
    
For every fixed A (using a sufficiently large finite-mask K) one has uniformly for even N

    ∑_{a,b}|M(a,b)| ≪_{A,θ₁,θ₂} N/(log N)^A.                     (2)

In particular θ₁=θ₂=θ works at every **strict** θ<1/146. Conditions (1) are sufficient only; endpoints, moving θ and optimality are not claimed. Labels not prime to N give no true rows by the native gates. Both a and b are at least two: if a mark is absent, a new actual prime cross appears, and this short–short proof does not cover it. Allowing nonsquarefree a or b would add only zero rows because native physical n,m are squarefree.

For clarity: to prove (2), replace the forced prime in each arm of the two-label proof by its chosen squarefree product a or b. On the true row these guarantee compositeness because their upper sizes are far below the central integers. In removing the raw finite masks, the aggregate label multiplicity before any unit/squarefree approximation is ≤τ(n)τ(m), since the labels must divide the true physical values; the fixed divisor moments in the raw Cauchy estimates absorb this, with K increased. The same argument on the physical large-gcd tail remains N^{o(1)} per actual integer: each finite mask tag, each forced product and each true short divisor is an actual divisor of the corresponding value. One must take this count before dropping gcd conditions. In particular no uniformity loss occurs when labels overlap the finite small-prime or squarefree tags.

Write B=[a,r²,l,v] and B′=[b,t²,j,v′]; both Y^4 multiplier lengths are truly N^{o(1)} here, not N^.0012. Thus B≤N^{θ₁+o(1)}, B′≤N^{θ₂+o(1)}, with total number of tuples including both product choices at most N^{θ₁+θ₂+o(1)}. On the coprime effective moduli the Bettin–Chandee bounds have x≤.5+θ₁+o(1), y≤.5+θ₂+o(1). The first exponent with tuple cost is

    .975+1.7(θ₁+θ₂)+.25 max(θ₁,θ₂)+o(1)<1;
    
the second is .9375+1.875(θ₁+θ₂)+.125 max(θ₁,θ₂)+o(1)<1 by (1). For example the latter follows from θ₁+θ₂<.025/1.7 and max(θᵢ)<.013. Hard g>N^.017 cases were already counted on the line. At smaller g, the harmonic true Möbius variable s after stripping B and the measured gcd stays above N^{.06−.017−max(θ₁,θ₂)−o(1)}>N^.03 on either changed divisor. The zero-mode error average is still dominated by a fixed log power times τ(BB′)^C/[B,B′]. On the enlarged tuple set the Euler majorant costs at most 1+C/p at each prime p, because each new squarefree product carries only one possible local factor per arm and every nontrivial configuration has p in the lcm denominator. This step sums the prime factors of the forced product by their density, not merely its possibly numerous divisors after an N^o estimate.

At the small smooth rectangle model every forced-product tuple has zero double residue (B>1 and B′>1, with native unit factors in the normalized Euler values). Shifting the two Dirichlet variables inside the classical zero-free region costs (BB′)^{4η′}≤N^{(4(θ₁+θ₂)+o(1))η′}, strictly absorbed by the available N^{−.06η′}. Summing with the preceding Euler bound keeps arbitrary negative-log error. The original small-rectangle counting error is N^{.12+θ₁+θ₂+o(1)}. All these estimates were summed absolutely at the two forced labels, proving (2). The theorem therefore says that the joint signed histogram at these actual divisor labels is negligible; it does not price a large unweighted union of overlapping labels.
