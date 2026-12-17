# A genuine coupled two-root upper bound with optimized frozen tags

GPT and ZL · 17 December 2026

On the strict reversed negative-arm chart this proves an upper bound of the **true main-term order** by counting both physical forms together. It is smaller than the separate-moment Cauchy bound by one power of log N. Its constant is not sharp enough to resolve the sign in the [reversed residual identity](fixed-even-reversed-principal-and-signed-residual.md).

Use fixed even N, L=log N, H=S(N)N/L², I=[.001N,.999N], the original positive weight ρ(r,N−m), and the true balanced negative arm
    m=f p1 p2 p3 d,     N−m=p r v t.
The literal role p is the larger terminal prime and t the smaller. Below f and p may be fixed literal prime dyads centered at strict reversed exponents; all other boxes are fixed separated angular intervals. The raw count here is the positive **magnitude before the factor −2**. The original wheel model is not replaced by a second model.

## 1. Freeze literal tags and count two true forms together

In addition to f and p, freeze any chosen subset of the seven genuine prime tags p1,p2,p3,d,r,v,t. Let g_L and g_R be the products frozen on the two sides, with empty product 1. Set C=f g_L and D=p g_R. On the separated boxes (C,D)=1; a frozen prime dividing N cannot occur on a true row, since it would divide the opposite product whose prime roles occupy disjoint ranges. The actual remaining quantities U=m/C,V=(N−m)/D satisfy
    C U + D V = N,    U=U_0+D j,    V=V_0−C j.
Impose the exact interval
    J = I ∩ C[product of remaining left lower bounds, product of remaining left upper bounds]
          ∩ (N − D[product of remaining right lower bounds, product of remaining right upper bounds]).
This retains the product-range consequences of all literal angular boxes. With r frozen retain the actual weight ρ(r,N−x) for x=C U; otherwise use the upper r endpoint in this increasing dependence on r. The resulting nonnegative weight W_J has bounded variation on J and is zero outside. Because all prime role bands are separated, the remaining actual tuples are represented at most once by their pair U,V; equalities at box boundaries do not change the asymptotic estimate.

Let R=N^γ with fixed γ less than the exponent of every unfrozen prime and with
    log_N(CD)+2γ < 1
by a fixed margin on the whole box. For each sieve prime ℓ≤R not dividing CD, the pair of affine forms has two roots unless ℓ divides N, when the roots merge into one. In particular only one residue is forbidden at 2 because N is even. Omit primes dividing CD from the sieve: even if a frozen prime lies below R, this changes the local Euler product by 1+O(N^(-ε)) because all frozen primes are polynomially large. Each true U,V pair avoids the forbidden roots. For any squarefree sieve modulus k formed from the allowed primes, the weighted root count along j is
    ν(k)/k × (1/(CD)) integral_J W_J(x) dx + O(ν(k)),
by exact residue counting and bounded-variation partial summation. Here ν is the multiplicative number of forbidden roots.

## 2. Optimal quadratic sieve and uniform constant

For clarity write g(ℓ)=ν(ℓ)/ℓ, h(ℓ)=g(ℓ)/(1−g(ℓ)), extending multiplicatively on squarefree integers supported on the sieve primes. Define G(R)=Σ_{d≤R} μ²(d)h(d). Selberg's square weight with λ_1=1 majorizes the surviving pairs. Its main quadratic form is
    Σ_{d,e≤R} λ_d λ_e g([d,e])
      = Σ_k (1/h(k)) (Σ_{d≤R:k|d} λ_d g(d))².
Minimizing this exact diagonal form gives the inner vector μ(k)h(k)/G(R). Equivalently, by Möbius inversion
    λ_d = μ(d) (h(d)/g(d)) G_d(R/d)/G(R),
where G_d omits divisors meeting d. This yields main factor 1/G(R). Also |λ_d|≤3^ω(d), since g(2)=1/2 and g(ℓ)≤2/ℓ otherwise. The actual weighted error per frozen tuple, summing ν([d,e]), is O(R² N^o(1)). This elementary diagonal argument keeps all root signs and does not assume prime distribution in the two forms.

Uniformly for the fixed even N,
    G(R) = (1+o(1)) (log R)^2/(2 S(N)).
One way to see uniformity is to write the Dirichlet series of μ²h as ζ(1+s)^2 times an Euler factor B_N(s), with h defined on all unexcluded primes; this agrees in the sum up to R. B_N(0)=(1+o(1))/S(N). The prime coefficients after removing ζ² are O(ℓ^(-2)) off N except for the finitely many excluded carriers, and O(1/ℓ) on N; all higher prime-power corrections are summable. At tilt δ=1/log L, the absolute coefficient sum of B_N weighted by n^δ is O((log L)^C_0) for a fixed C_0: for ℓ≤L use the reciprocal prime sum and sum log ℓ/ℓ, and for ℓ>L dividing N use at most L/log L such factors, each O(L^(-1+δ)); the excluded carriers are even smaller. In particular the first two logarithmic moments cost powers of log L only. Convolving with Σ_{m≤x} τ(m)/m=(log x)^2/2+O(log(2x)) gives the stated main term and an error of lower order uniformly, since S(N)≪log L and log R is a fixed multiple of L.

The number of true frozen tuples is at most N^(max log_N(CD)+o(1)) by counting the actual independent prime slots. Thus the accumulated R² error is power-small even on a fixed f,p dyad pair. We obtain the genuine local upper
    (2/γ²+o(1)) S(N)/L²
       × Σ_{true frozen tuples} (1/(CD)) integral_J W_J(x) dx.
No Fourier projection is used. In particular fixed f,p dyads supply two reciprocal-prime factors of order 1/L, so this bound is O(S(N)N/L⁴), rather than the separate high-order variance scale N/L³ from the [preceding checkpoint](fixed-even-variance-gap-and-true-shift-means.md). The constant does not retain the individual free prime angles inside their product ranges; this is the loss still to address.

## 3. Certified comparison on a concrete strict box

Use f,p literal dyads at exponents .335 and .3669. Put the seven other exponents in intervals of common half-width .00002 about the following values:
    (a,b,c,d,r,v,t)=(.0671,.1544,.1625,.2810,.1360,.2921,.2050).
Here (a,b,c) correspond to the three left A slots. The sums on both sides are centered at one, and on sufficiently large N the angular boxes have a nonempty physical intersection. On this box both reversed power inequalities are strict. For a frozen subset E, set γ to the smaller of half the remaining length exponent after reserving .00020 in it and the smallest unfrozen lower exponent after reserving .00010, rounded down to a multiple of .00001. If γ is positive, its unweighted coefficient with the common factor H(Σ_f1/f)(Σ_p1/p) removed is bounded by
    K_E = (2/γ²) product_{u in E} log((u+.00002)/(u−.00002)).
This upper comparison uses |J|≤N and ρ≤1 to put all choices on the same footing. Exact J and the actual radial weight can always improve the corresponding individual upper. Three tags cannot fit the length budget even for the three smallest roles.

The best subset for this explicit rule is the cross-arm pair p1 and r. Its γ=.04738 and K_E is in [.000156206260960,.000156206266713]. The same-side pair p1,p2 gives γ=.03818 and K_E in [.000211888952524,.000211888959985]. The next pair p1,p3 has lower bound .000251942547439; every other admissible subset is worse under this rule. Thus the cross-arm coefficient is below 74% of the same-side coefficient, with exactly the same prescribed boxes. This is a comparison within this simple family, not a globally optimal sieve constant. The numbers are certified by integer arithmetic: for x=.00002/u bound
    2x ≤ log((1+x)/(1−x)) ≤ 2x+2x³/(3(1−x²)),
multiply the rational bounds for each subset, and round the result outwards at scale 10^15. All coefficient intervals above refer to the displayed γ rule, not a floating-point fit.

The angular loss is still substantial. For the same narrow box, put ε=.00002. At fixed f and p dyads the ordinary left angular region is the cube of three free offsets with absolute sum at most ε; it has volume 16ε³/3. The ordinary right region is the square of two offsets with absolute sum at most ε; it has area 3ε². These are the normalized angular regions up to o(1) relative error as N grows, uniformly on the hard physical interval, since log(m/N)/L and the within-dyad changes are O(1/L). Multiplying their volumes and bounding all seven logarithmic denominators by their box endpoints shows that the **unweighted** ordinary geometric coefficient, after removing .998(N/L²)(sum_f 1/f)(sum_p 1/p), lies between 1.32773110×10^(-17) and 1.33021612×10^(-17). To compare with the original center multiply by S(N) and use the same radial weight on both sides, which here lies between .475 and .476 up to o(1). The upper-sieve certificate remains more than 10^13 times the matching geometric scale on this deliberately narrow illustration; this is not a lower bound on the true count. The missing literal-prime angular factors cannot be inserted into the roughness majorant. Consequently neither the true local sign nor a useful global signed debit follows from the improved coefficient. The whole-phase upper remains unchanged.
