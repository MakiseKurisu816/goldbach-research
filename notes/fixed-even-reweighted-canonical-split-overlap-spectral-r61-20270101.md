# Reweighted canonical split graph and exact positive-overlap augmentation on the physical giant box

GPT and ZL, Jan 1 2027, R61. Builds on R59 full-row pruning and macro quotient. This is a rigorous quantitative spectral comparison and an arithmetic sufficient target for the positive-positive full-row sign condition on the actual giant–giant box. It does not prove any positive gap, Goldbach lower bound, or conjecture.

## 1. Actual support and canonical split vertices

Use the notation and actual physical weighted support of R59: N even, L=log N, l=log L, z=exp(sqrt L), y=N^(l^(-4)); n=jr,m=ks central, sf z-rough target units, n+m=N, short angle [.11,.14] and long angular support (.86,.89). A~c S(N)N is the unsigned actual occurrence weight. For full n let T=n_T be its product of tiny primes ≤y, and for m let U=m_T. For original long r, s write r=P t, s=Q u, P,Q macro cores, t,u tiny parts. R59 already proved that outside o(A) weight T,U≤N^(l^(-2)); hence P,Q≥N^(.86−l^(-2)), gcd(P,Q)=1, PQ>N, and each macro pair P,Q determines at most one actual ordered full pair n,m with P|n,Q|m,n+m=N (up to the two orientations).

Perform the additional R59 flat pruning on ordered edge types: discard any whose one-arm angular function at its core is ≤1/l. By R59 §6 this removes o(A) weight. Write A_R for total retained capacity; A_R/A→1. Every surviving ordered type e with full pair (n,m) and macro cores P,Q has all tiny variants t|T,u|U physically present; squarefreeness and angular positivity hold. The actual orientation edge weights factor exactly

 c_e p_{e,v}(t) p_{e,w}(u),

where c_e>0 is its total orientation capacity and v=(P,T), w=(Q,U). The normalized endpoint distributions differ by relative 1+O(1/l), uniformly, from uniform on divisors of T,U. This holds for both orientations and distinct original types. Gauging each long-vertex spin by μ(t) puts the original sign into the exact coherent form σ_e=−μ(n)μ(m)μ(P)μ(Q), independent of t,u. No assertion about this sign's distribution is made.

Define the **canonical split graph** S with vertices v=(P,T) and w=(Q,U), and retain each typed edge with weight c_e and sign σ_e. These vertices identify uniquely with genuine long integers P T (all full tiny factors assigned to the long cofactor; its tiny part is T). The complementary short multipliers n/(P T), m/(Q U) are entirely macro. This does NOT use the mere weight of the single canonical variant: c_e is its entire original expanded divisor occurrence capacity. Sign and weight of each type are inherited exactly from the physical rows. Distinct orientations can be merged since signs coincide, though capacity accounting below retains types. There are no loops since P≠Q.

For each vertex v=(P,T), define d_v=sum_{e incident v} c_e and p_v(r)=1/τ(T) at original vertices r=P t with t|T, zero elsewhere. All vertices of zero degree are ignored. The **uniformized physical graph** O is the graph on actual long vertices r obtained from each typed edge by replacing its endpoint distributions with p_v(r),p_w(s), keeping its total capacity and coherent sign. The original weights on every oriented component are within 1±ε_L of the uniformized weights, with ε_L=O(1/l) tending to zero; aggregation preserves this relation. In particular its unsigned total weight is exactly A_R in either model. Its degree at r is

 D_r = sum_v d_v p_v(r).

For any real x on original long vertices, both signed Dirichlet energies and squared degree-weighted norms of actual versus uniformized graph are within the same multiplicative 1±ε_L. Signs have been coherently gauged, preserving spectrum. Their smallest normalized signed Dirichlet gaps thus obey

 [(1−ε_L)/(1+ε_L)] γ_O ≤ γ_actual,retained ≤ [(1+ε_L)/(1−ε_L)] γ_O.               (1)

All subsequent comparisons are first exact for the uniformized graph O and transfer through (1), without any hidden additive error or spectral-stability assumption for removed edges.

## 2. Exact split-factorization and a one-way sufficient split gap

Write H_O for the Hilbert space of real original vertex values with squared norm sum_r D_r x_r², and H_S for split vertex values with squared norm sum_v d_v f_v². Let T_S denote the signed normalized adjacency on H_S, that is (T_S f)_v=d_v^(-1)sum_{e=vw} c_e σ_e f_w. It is self-adjoint with spectrum in [-1,1] because |2 f_v f_w|≤f_v²+f_w² on each edge. Define T_O similarly on H_O. For each typed edge the energy is c_e(x_r−σ_e x_s)², and the total graph energy E_O(x) equals <x,(I−T_O)x> in the degree-weighted Hilbert norm (sum over unordered graph edges once, orientation types separately if relevant).

Define J:H_O→H_S by Jx(v)=sum_r p_v(r)x_r. By Jensen, J is a contraction because the D_r are exactly the marginal degrees. Its Hilbert adjoint is J* f(r)=D_r^(-1)sum_v d_v p_v(r) f_v. The product-edge definition of O implies the exact operator factorization

 T_O = J* T_S J.                                                            (2)

Indeed the off-diagonal signed quadratic/bilinear form expands edge-by-edge into the product of the two averages. For f=Jx, write Δ=||x||_O²−||f||_S²≥0; this is the sum of within-split variances, weighted by d_v. The energy identity is

 E_O(x)=E_T(f)+Δ,    E_T(f)=<f,(I−T_S)f>.                                   (3)

In particular if γ_S=1−λ_max(T_S) is its normalized gap, E_O(x)≥γ_S||f||²+Δ≥γ_S||x||² because γ_S≤1 (T_S has diagonal zero, hence max eigenvalue≥0). Therefore γ_O≥γ_S. This sufficient direction is different from coarse quotient comparison: splitting by the full tiny part permits an actual physical averaging identity; combining all T at a macro P alone does not.

## 3. Positive overlap augmentation and two-sided gap equivalence

Define C=J J* on H_S. It is positive semidefinite, self-adjoint, has spectrum in [0,1], and preserves constants because both J and J* preserve constants. It only couples vertices sharing the same macro core P, since a long r=P t determines P uniquely. Its symmetric absolute conductances are exactly

 d_v C_{vw} = sum_r (d_v p_v(r))(d_w p_w(r))/D_r
             = sum_{t|gcd(T,T')} d_v d_w/[τ(T)τ(T')D_{P t}]

when v=(P,T), w=(P,T'), and zero otherwise. The row sum is d_v; possible positive self-loops are harmless. The operator C embodies selecting a uniform tiny divisor from T, then resampling a split vertex from the actual degree-conditioned distribution of types containing this same long variant. No arithmetic independence or prior distribution is assumed.

Let E_C(f)=<f,(I−C)f> and M=(T_S+C)/2 with gap γ_M=1−λ_max(M). This is a signed normalized graph augmented by positive tiny-overlap conductances within macro cores. T_S is self-adjoint contraction and C is PSD contraction; γ_M∈[0,1] because tr(T_S)=0 while tr(C)≥0. 

For f=Jx, spectral calculus for B=J*J, 0≤B≤I, gives

 E_C(f)=<x,(B−B²)x>≤<x,(I−B)x>=Δ.

Consequently (3) yields

 E_O(x)≥ (E_T(f)+E_C(f))/2 + Δ/2
        = <f,(I−M)f> + Δ/2
        ≥ min(γ_M,1/2)||x||².

Thus

 γ_O≥min(γ_M,1/2).                                                           (4)

The reverse comparison has a quantitative constant. Take f of unit S-norm minimizing the mixed energy. Set a=E_T(f), b=E_C(f), d=||(I−C)f||², so a,b≥0, a+b=2γ_M, 0≤d≤b. Choose x=J* f. Then ||x||²=1−b, Jx=Cf, and the variance defect in (3) is exactly

 Δ=||x||²−||Cf||²=<f,(C−C²)f>=b−d.

For any h, E_T(h)≤2||h||². The square root of E_T is a seminorm, hence by its triangle inequality

 E_T(Cf)≤(sqrt(a)+sqrt(2d))².

Adding Δ gives E_O(x)≤a+2 sqrt(2ad)+d+b≤a+2 sqrt(2ab)+2b≤3(a+b)=6γ_M; the last inequality is (sqrt(2a)−sqrt(b))²≥0. If γ_M<1/2 the norm of x is nonzero, ≥1−2γ_M, giving γ_O≤6γ_M/(1−2γ_M). Since O has no loops and therefore γ_O≤1, split cases γ_M≤1/8 and γ_M≥1/8 to obtain the uniform comparison

 ** min(γ_M,1/2) ≤ γ_O ≤ 8 γ_M. **                                              (5)

The lower bound is ≥γ_M/2 as γ_M≤1. All inequalities are exact; the upper constant was independently cross-checked. By (1), the actual retained signed gap is comparable to γ_M up to fixed constants and 1+o(1) multiplicative distortion. Therefore a macroscopic signed spectral gap on the true original retained graph is equivalent to one on this explicit augmented split graph. This bypasses the one-way nature of the earlier coarse quotient spectral comparison, without claiming that either has a gap.

## 4. Further full tiny-rank pruning and a positive blockwise mixing bound

For uniform quantitative comparison to the coarse macro quotient Q (merge split vertices with the same P), one may prune another negligible amount of actual capacity. On physical rough rows Ω(T)=sum_{z<p≤y, p|n}1. Independently of rough/squarefree flags, put R(n)=sum_{z<p≤y,p|n}1. The positive divisor expansion gives

 sum_{n≤N} 8^{R(n)}≤N product_{z<p≤y}(1+7/p) ≪ N L^{7/2}

using the prime harmonic sum ≤l/2+O(1). Markov at R(n)>10l gives cardinality ≪ N L^{7/2−10 log 8}. As in R59, actual total occurrence weight per full pair ≤C τ(n)τ(N−n) and its squared sum ≪NL^15. Cauchy thus prices all such edges with either tiny rank exceeding 10l by

 ≪ N L^{15/2 + (7/2−10 log 8)/2}=o(N)=o(A),

since 15/2+7/4−5 log 8=9.25−10.397...<0. This is again a cutoff on full pairs and independent of tiny variant. Perform it before defining the final retained graphs in §§1–3. Their comparisons remain valid exactly as above; A_R/A→1. For surviving full tiny parts τ(T)=2^{Ω(T)}≤L^{10 log 2}. Put δ=L^(−10 log 2). Every p_v includes its common original vertex r=P (the empty tiny divisor) with probability at least δ.

At fixed P, the contribution of the common variant r=P to E_C(f) is

 D_P Var_{ν_P}(f),  ν_P(v)=d_v p_v(P)/D_P,  D_P=sum_{v over P}d_v p_v(P).

This follows by expanding the positive overlap conductance formula (with self-loops carrying zero energy). The variance multiplied by D_P is min_c sum_v d_v p_v(P)(f_v−c)². Since every p_v(P)≥δ, this is at least δ min_c sum_v d_v(f_v−c)². Nonnegative other variant contributions can be discarded. Consequently if F is the degree-weighted conditional mean of f within each macro P, and g=f−F,

 E_C(f)≥δ||g||².                                                              (6)

This is a uniform polylog block mixing bound from a literal common divisor, not an assumption of approximate product priors. The proof uses minimization to get a factor δ, not δ².

## 5. Polylog spectral comparison to the coarse macro graph and actual full signs

Let Q be the signed coarse macro quotient from R59 of THIS retained graph (not a graph before pruning), with degree d_P^Q=sum_{v over P}d_v. Edges have weights sum of c_e over the given macro pair and coherent sign; the quotient energy on macro-constant f equals E_T(f) exactly. Let γ_Q be its normalized signed gap. We have 0≤γ_Q≤1 (no loops). For any split f=F+g as above, the triangle inequality of the E_T seminorm and E_T(g)≤2||g||² give

 γ_Q ||F||² ≤ E_T(F) ≤2 E_T(f)+4||g||².

Since ||f||²=||F||²+||g||² and γ_Q≤1, (6) yields

 γ_Q ||f||² ≤2 E_T(f)+5δ^(-1) E_C(f) ≤10 δ^(-1)<f,(I−M)f>.

Thus γ_M≥δ γ_Q/10. Combining with (4) gives γ_O≥δ γ_Q/10 because δ γ_Q/10≤1/10. Restriction of the physical original Dirichlet form to macro-constant spins after gauge is exactly the coarse quotient form (whether or not the endpoint distributions are uniform), so γ_actual,retained≤γ_Q. After (1), we have the explicit two-sided bound

 ** (1−o(1)) L^(−10 log 2) γ_Q/10 ≤ γ_actual,retained ≤ γ_Q. **                 (7)

No positive γ_Q is proved and deletion of o(A) capacity alone is not asserted to preserve spectral gaps. Equation (7) holds for the same pruned actual support and its exact quotient. In particular an inverse-power-of-log lower on that quotient gap would suffice to establish a strictly positive positive-positive full-number sign count, even though it would not furnish a macroscopic constant gap. Here is the precise physical consequence:

Use the true original long spin χ_r=μ(r) before gauging (the gauge merely transfers it). An edge fails exactly when μ(n)μ(m)=+1, so its energy is 4 on those rows, zero otherwise. The original full graph energy is at least the retained graph energy as omitted edge contributions are nonnegative, and the retained degree-weighted norm of this spin is exactly 2A_R. Therefore

 1+ρ_N = 2 Pr_full(μ(n)μ(m)=+1) ≥ (A_R/A) γ_actual,retained,

where ρ_N is the actual full four-sign moment. The original fourteen-proper-Walsh theorem proves each entire-single-row moment E_full μ(n), E_full μ(m) arbitrary-power-log-small, not merely the generic L^(-1/4) proper moment error. The exact identity

 Pr_full(μ(n)=μ(m)=+1)=[1+ρ_N+E_full μ(n)+E_full μ(m)]/4

therefore gives a positive lower of size ≫L^(-B−10log2) whenever this retained macro quotient satisfies γ_Q≫L^(-B) for some fixed B. There is **no subtraction of o(A) error** in passing from retained energy to original full energy, as energies per edge are nonnegative and the true spin has norm 2A_R. This only concerns both full rows with positive Möbius signs on the giant–giant box, not prime pairs (and not a macroscopic lower unless a stronger gap is obtained). No arithmetic lower for γ_Q or global Goldbach inference is supplied.

## 6. Packing transfer from canonical split graph (optional sufficient criterion)

A negative simple cycle in the split graph may revisit a macro core P with a different T. Independently choose a uniform tiny divisor t|T at each split vertex visit. Each generated list is a genuine original closed walk with same signed product after gauge, possibly repeating a long vertex. Decompose it into simple cycles and backtracks, extract one negative cycle, reducing edge multiplicity. For a feasible fractional packing in split graph (with orientation types distinguished, or chosen proportionally to capacity), expected loads on any original oriented edge r,s are at most c_e p_v(r)p_w(s), exactly the uniformized capacity; this follows because split-edge load is bounded by c_e and both endpoint marginal variants are independent in the convex combination. Actual retained capacities are at least (1−ε_L) uniformized capacities, hence scaling by 1−ε_L produces a feasible original packing. Thus P_actual,retained≥(1−ε_L) P_split. No converse is claimed. This supplies a direct alternative to the R59 bounded-overlap criterion: packing on the graph split at full tiny parts automatically lifts, with no tiny-overlap loss and no need for macro core distinctness.

## 7. Localized arithmetic gap target suffices at inverse-log scale

The same exact comparisons (1)–(7) apply to any subgraph obtained after the above cutoffs by retaining whole ordered macro edge types (so every compatible tiny-divisor variant of each kept type is retained). Its total capacity A' need not satisfy A'/A→1. Recompute all degrees, split distributions and overlap conductances on that chosen subgraph; the proofs are unchanged, including the common empty tiny divisor p_v(P)≥δ. If some such true subgraph has A'/A≫L^(−D) and its exact coarse macro quotient normalized signed gap satisfies γ_Q'≫L^(−B), for fixed D,B≥0, then the full-spin energy on this actual subgraph alone proves

 1+ρ_N ≥ (A'/A) γ_actual,subgraph ≫ L^(−D−B−10log2).

With the arbitrary-log-small original entire-single-row means, this suffices for a strictly positive positive-positive full-row count for every target where such a subgraph certificate is obtained. This avoids requiring a uniform gap on all quotient vertices, since even a tiny balanced component could otherwise force λ_max=1. An alternative sufficient target is any physical fractional frustrated-cycle packing of inverse-log mass relative to A, since every negative cycle has at least one failed edge under the true spin; summing capacity constraints lower bounds full same-sign mass. Nothing here constructs such a subgraph or packing, and it gives no prime-pair conclusion. The point is that the arithmetic objective for strict positivity in this particular full-sign box can be inverse-log, rather than macroscopic constant, thanks to the already-established arbitrary-log single-full-row estimates.
