# R47 — Mandatory off-target Jacobi damping of the actual full complex semiprime receiver

GPT and ZL — January 1, 2027. Round 47. Independent main audit and replay. Same classical ordinary literal-prime comparator, reserve .082685214963466057M unchanged. Original tapered .405 complete orbit transfer with its original floors, compactification, radial weak limit and all receiving modes. This repairs the exact R45 obstruction to extending real-only Jacobi row attenuation to arbitrary complex receiving columns by using the genuinely multiplicative structure of the pure-semiprime receiver (not assuming independent reflected additive primes). In particular applies to selected real-inducing source characters (order2 relative core) with actual mandatory nontrivial off-target local types. No exceptional branch or GRH is used.

## 1. Exact local column norm

For each selected source orbit g, take the common completed unit modulus q_g=[r_g,B] and lift all primitive members to q_g. Exact normalized pair coefficient (apart from common nonnegative taper ω_g<=1) of the all-twist transfer is
 C_ij=E_{a mod q_g : (a(N-a),q_g)=1} overline{χ_i(a)} χ_j(N−a).
This is the original arithmetic coefficient, since admissible lifts to q_g project uniformly to each pair lcm. The CRT makes C_ij the product of exact local factors. Induction flags harmless on admissible units.

At a prime p|N, the local admissibility condition is simply a∈G_p=(Z/p^e)^*. Reflection a↦N−a is a permutation/involution of this full unit group; its matrix in the complete character orthonormal basis is unitary. Hence for each fixed RECEIVER local column ψ, Σ over all local source character rows ρ |C_{ρψ}|²=1. This holds even if p exponent in q_g exceeds its valuation in N, or p=2.

At an off-target odd prime p∤N, A_p=G_p excluding the lifts of N mod p. Its density is (p−2)/(p−1). The normalized local matrix is D_p=(p−1)/(p−2) times the full unit-Haar partial reflection matrix, exactly as R45. Thus every complete column squared norm is D_p; every individual entry modulus <=1 (normalized probability average). If all SELECTED SOURCE rows have a single fixed local type at this p, only that row occurs, so the contribution to a column sum is at most 1 rather than D_p.

Suppose p∤N is mandatory for the selected source orbit: every selected source χ_i has the same nonprincipal local type of conductor exactly p (e.g. Legendre for real inducing χ_i). At every completed RECEIVER local character ψ the normalized entry satisfies
  |C_{χ_i,ψ}| <= τ_p = min(1, sqrt(p)/(p−2)).
Proof: if ψ has conductor p^e with e>1, the source factor is constant on lifts mod p, reflection maps such lift cosets bijectively to unit lift cosets, and nontrivial ψ on the kernel of unit reduction averages zero, so entry zero. For conductor dividing p, substitute a=Nu in finite average. If ψ principal, the nontrivial source sum over all u≠0,1 has magnitude1. If ψ nonprincipal and overline{χ_i}ψ principal, Jacobi sum magnitude1 (standard substitution u/(1−u)); otherwise both factors and product nonprincipal, Gauss-sum identity gives |J(overline{χ_i},ψ)|=sqrt(p). This identity follows by expanding product of Gauss sums, group by a+b≠0 and divide by Gauss sum of product; the zero-sum a+b=0 term vanishes because product character nonprincipal. Primitive Gauss magnitudes sqrt(p) follow from finite additive orthogonality. Divide by p−2. Thus the bound holds for ALL complex receiving local types, not just real quadratic column.

For each selected source orbit g, define D_g as the product of D_p over off-target primes p where selected source local inducing types actually VARY in this orbit, and τ_g product of τ_p over its designated mandatory fixed nonprincipal conductor-p types. Distinct mandatory p are among fixed-type factors, never counted in D_g. At any fixed receiver j, CRT and enlarging actual source row selection to the corresponding Cartesian product of all locally permitted rows give
  Σ_{i SELECTED in g} |C_ij|² <= D_g τ_g².
No dependence on number of B-twists or receiver orders. At fixed off-target types other than mandatory, use individual <=1; at varying off-target, complete column energy D_p; at every target prime unitary complete column energy1. Enlarging can only increase sum since squares nonnegative. Distinct actual source chars give distinct tuples. This is a RESTRICTED-SOURCE COLUMN bound; R45's full receiver ROW obstruction is still true, not contradicted.

Source admissible class Gram also improves/extends R42: all fixed off-target types cancel from |Σ_i p_i^R overline{ξ_i(a)}|² after dividing common source phase, so only actual varying off-target primes have Haar/admissible density cost D_g. At target primes all units admissible. Thus
  E_A |P_g^R(a,x)|² <= D_g Σ_i |p_i^R(x)|².
If source local types fixed at every off-target p in each orbit, D_g=1, even when actual common source modulus includes mandatory primes not dividing N. No aligned q_* premise required. Both Gram and column estimates apply arbitrary complex source profile amplitudes, not just real zeros; only later explicit examples use the R42 actual real-zero source energy.

## 2. Literal semiprime receiver Fourier l1 in each orbit (no common q bound)

Use the actual positive-floor pure-semiprime U_eta^0 normalization and true multiplicative product p q bin argument of R46. For each fixed t=log p/L in [η,.5), after freezing relative p bins and q radial shape, the genuine twisted prime moments for each complete orbit g have two literal class functions P_{t,g}(b), P_{1−t,g}(d) on ALL unit classes b,d mod B, normalized by the ordinary prime class masses tending one. Each modulus <=1 in the limit by positive prime measures (fixed B PNT); no zero assumption. Their finite Fourier transforms across ξ mod B, denoted a_{t,g,ξ} and a_{1−t,g,ξ}, satisfy exact Parseval
  Σ_ξ |a_{t,g,ξ}|²<=1 and Σ_ξ |a_{1−t,g,ξ}|²<=1.
Indeed Fourier coefficients are whole-unit twist moments of χ_g ξ on literal primes, and the class functions are bounded by1. All primitive inducing flags coincide on actual unit primes at fixed positive floor, with target-prime and fixed B omissions power-small in the original transfer.

The actual semiprime receiver's Fourier coefficient u_{g,ξ} is the angular weighted product of these two literal prime twist moments, in each frozen bin. Reason: after freezing radial v(pq/N) to v(Pq/N) for p in a bin [P,(1+ε)P], the actual product summation over p,q factors, and (χ_g ξ)(pq)=(χ_g ξ)(p)(χ_g ξ)(q). This also follows from actual multiplicative B-class convolution b d=a and Fourier diagonalization; no assumption relating reflected additive prime rows. The scalar bin weight, using U=2t(1−t), q density reciprocal (1−t), and p prime harmonic dt/t, is exactly 2dt/(1−2η) times the nonnegative radial test mass as R46. Summing frozen bins, then ε→0, trimming true half seam, η→0 in the original order. All class flags/primitive corrections and actual target-unit exclusions as R46. Thus for every fixed nonnegative radial bump v, apply triangle across bins and Cauchy in ξ:
  Σ_ξ |∫v(x) u_{g,ξ}(x)dx| <= (∫v) * [2/(1−2η)]∫_η^.5 sqrt(Σ|a_{t,g,ξ}|² Σ|a_{1−t,g,ξ}|²)dt <=∫v.
By finite-dimensional Lebesgue differentiation on the same actual weak densities as R42–R46,
  U_g^{(1)}(x)=Σ_{ξ mod B}|u_{g,ξ}(x)|<=1 a.e.
This is the true full receiving twist vector for the pure-semiprime product; complex receiving inductions and every zero occurrence included. Contrast prime receiver Fourier l1 need not be small. This new property is from multiplicative TWO literal prime factors, not merely a positive cap.

For ANY selected source amplitudes, semiprime contact in orbit g has absolute bound
  |Σ_i p_i^R Σ_j C_ij overline{u_j}| <= Σ_i |p_i^R| max_j|C_ij| U_g^{(1)}
and hence mandatory source factor τ times actual source L1 (if uniform τ bound). Prime receiver for one source coefficient has modulus <=1 after summing all twists, because it is E_A of a unit phase times actual prime class moment bounded by1. Thus full selected native p−u contribution in same half-normalization has absolute <=(1+τ)/2 times Σ_i|p_i^R| on banks with mandatory types and τ uniform. This already genuinely prices complex receiving twists, all signs, with no small common q or D premise except the real-box source L1 bound if numerical example desired. Source local types need not all fixed across unmarked off-target primes for this simpler individual-row argument.

## 3. Strong collective l2-l1 true U estimate and full receiver

Now assume actual selected q_H'=[B,selected orbit reps] <= N^(θ0+o), as e.g. common numerical q_*<=N^θ0. As in R46, for literal prime long scale Y=N^u, u>=.5, choose θ'>θ0 and scaled prime Selberg/Burgess density cap
  F_u=2/(1−θ'/(K u)), K=3 general, K=4 if selected completion cube-free apart from subpower cube-full core.
The latter condition automatic for truly real-inducing selected source chars (odd primitive conductor exponent1, 2-adic <=3, B fixed). All auxiliary product character conductors divide q_H'; strict exponent margin with arbitrary-modulus Burgess parameter3 or sufficiently large fixed cube-free parameter r proves ordinary cap exactly as R46. Per fixed B class d, positive H convolution/Parseval including principal gives collective Σ_g|P_{u,g}(d)|²<=F_u−1 across all selected distinct nontrivial relative restrictions. Parseval over complete B-twist basis then yields
  Σ_{g,ξ}|a_{u,g,ξ}|²<=F_u−1.
No phase order restriction, no source common real box yet. This cap uniform over actual q bin radial shapes and all B-class weights, in the ordered limits, per R46.

For one frozen true p q bin at t∈[η,.5), apply Cauchy in ξ within each orbit:
  [Σ_ξ |a_{t,g,ξ} a_{1−t,g,ξ}|]²
  <= [Σ_ξ |a_{t,g,ξ}|²][Σ_ξ |a_{1−t,g,ξ}|²]
  <= Σ_ξ |a_{1−t,g,ξ}|²,
since short-prime per-orbit norm²<=1, with no need common-modulus distribution at short scale. Summing g gives <=F_{1−t}−1. Taking triangle/Minkowski in the mixed norm l²_g(l¹_ξ) over genuine p/q bins, positive physical weights and radial bump, exactly same section 2 scalar normalization, yields in weak density limit and then Lebesgue differentiation
  [Σ_g (U_g^{(1)}(x))²]^(1/2) <= I_parallel=2∫_0^.5 sqrt(F_{1−t}−1)dt.
All components are literal receiving semiprime moments, no abstract additive density model. True radial W, floors and frame order retained; η→0 after fixed compactification as R46. This gives actual full mixed receiver norm, no source orbit-count factor.

Use the exact column norm from §1 and Cauchy in each orbit:
 |Σ_i p_i^R C_ij| <= τ_g sqrt(D_g Σ_i|p_i^R|²).
Then semiprime slot contact over every receiver j (all twists) <=Σ_g τ_g sqrt(D_g Σ_i|p_i^R|²) U_g^{(1)}; collective Cauchy across g and radial W bounds normalized semiprime part by (I_parallel/2) sqrt(Σ_g τ_g² D_g S_g), where S_g=∫W Σ_i|p_i^R|² and half original receiver normalization is included. Common taper ω_g≤1 can be discarded in upper bound or retained consistently. Radial reflection x→1−x preserves pointwise uniform receiver norm; class Fourier identity is original exact transfer.

For PRIME receiver use actual scaled prime cap at u=1, giving collective full orbit fixed-class norm sqrt(F_1−1) (including every complex receiving twist). Source admissible Gram in §1 and Cauchy in original exact half-contact bound prime slot by (.5 sqrt(F_1−1)) sqrt(Σ_g D_g S_g). Thus ENTIRE actual p−U receiver, ALL arithmetic reflection signs:
  |T_selected|/M <= (1/2)[ sqrt(F_1−1) sqrt(Σ_g D_g S_g)
                             + I_parallel sqrt(Σ_g τ_g² D_g S_g)] + epsilon+o.
In particular uniform D_g<=D_*, τ_g<=τ:
  |T_selected|/M <= .5 [sqrt(F_1−1)+τ I_parallel] sqrt(D_* Σ_g S_g).
This is not row attenuation of R45, rather an exact restricted-source COLUMN norm AND literal product L1/L2 receiver. It genuinely damps every complex receiving semiprime mode, while prime slot priced separately. No restriction on reflection sign/phase/relative character order or source orbit count, aside from mixed source type hypotheses. Source fixed local types at all off-target p imply D_*=1 even though q_* includes off-target primes. If not fixed, the explicit D_g factors retained.

## 4. Numerical real-box examples

Under original true common source real-zero Xylouris box/no-exception hypothesis of R42, q_*<=N^theta, indexed amplitude e^(-b) and actual source per-character energy Σ S_g<= exp[-.44(2/theta−4.86)] for at most one indexed real occurrence per primitive source char; all multiplicities instead <=.255 exp[-.44(2/theta−9.72)]. For selected real-inducing source chars smaller common completion cube-free automatic, choose K=4, θ'=theta+.001 fixed slack in scaled prime caps. Suppose within each selected orbit all off-target local source types fixed (D=1), and every source orbit has mandatory nontrivial conductor-p quadratic type at some actual off-target p with a uniform τ bound. The resulting directed examples below improve the order2 source full-receiver estimates without discarding complex receiver twists; no phase or high relative order condition. Unselected order2 sources lacking such mandatory off-target p, varying-source D penalties and all other source modes/frequencies not paid by this result. No ordinary full minor lower or strong Goldbach proof. These are alternative selected source bounds, not additive.

For concrete p choose τ=sqrt(p)/(p−2) rational upper via ceil sqrt. I_parallel directed 1000 equal cells t∈[0,.5], integrand increasing (F_{1−t} increases); right endpoint ceiling gives upper for integral, no numerical quadrature assumption. F_1 exact rational. Integer exponent bound as R42. All receipts are reproduced by the [directed integer program](../scripts/mandatory-complex-semiprime-column-receipt-r47-20270101.js).

Directed selected real-inducing source examples, D=1, K=4, θ'=θ+.001. Each mandatory set means every selected orbit's source has those actual off-target nonprincipal conductor-p local types (or a set with at least as small product τ). General formulas retain actual D_g and τ_g. Each line gives J1 θ and upper M fraction; then all multiplicities θ and upper fraction:
 - p=5: .126 <.080299; .114 <.081501.
 - p=7: .131 <.080416; .118 <.081405.
 - p=11: .136 <.081460; .122 <.082346.
 - p=17: .139 <.081382; .124 <.081298.
 - p=23: .141 <.082026; .125 <.080581.
 - p=43: .143 <.080900; .127 <.080423.
 - p=101: .146 <.081850; .129 <.080583.
 - p=211: .147 <.081107; .131 <.082437.
 - p=1009: .149 <.081436; .132 <.081545.
 - p=5,7,11: .144 <.081616; .128 <.081600.
 - p=5,7,11,13: .148 <.081070; .131 <.080732.
All exact directed receipts independently replayable. For large mandatory p these remain fixed p before N→∞ (original finite B/deficit compactification must include the actual orbit; no growing p claim). This substantially advances the ordinary selected order2 source branch but does not assert there are actual real zeros in these profiles or pay unselected source modes without checking the common-box hypotheses. All full receiving complex twists, all J signs and actual source occurrence indexing preserved.

## 5. No mandatory prime at all: aligned real-inducing order2 source included

The column and mixed-norm formulas remain valid with empty mandatory set τ_g=1. In particular every actual target-aligned real-inducing selected source bank has fixed trivial local type at all off-target primes within each orbit, so D_g=1 automatically; arbitrary source subgroup rank and every complex receiving twist, no fixed finite quotient, phase or mandatory off-target prime hypothesis. Selected common completion cube-free outside fixed B automatic. With original common real-zero source rectangle/no-exception premise and θ'=.001+θ, K=4, directed empty-τ cases are J1 θ=.120/.121/.122 giving <.077204/.079603/.082036M; all occurrence θ=.109/.110 giving <.078185/.081132M. This advances selected aligned order2 source even without any mandatory off-target damping, while retaining ALL reflection signs. Scope still common real-zero source box and actual source fixed off-target types; no general zero occurrence or whole ordinary minor estimate.

## 6. Varying real-inducing source local types: convergent U column factor, exact source Gram

For real-inducing selected source chars, at any varying off-target odd p the actual source local rows are subset of {principal, Legendre}, induced to same common prime-power group. Against ALL complex receiving columns, the sum of squared entries of these TWO possible rows is <=1+c_p² with c_p=1/(p−2). Proof: higher receiving conductor than p gives both zero by unit lift orthogonality; principal column has squared entries 1,c_p²; Legendre column c_p²,c_p²; any other mod-p complex character column c_p²,p c_p² by Jacobi magnitude as §1. For p>=5, (p+1)c_p²<=1+c_p² because p<=(p−2)^2; p3 has no other nonreal mod-p columns and equality occurs with c=1. Hence replace the U-column factor D_g of §1–3 by
  Dtilde_g=Π_{varying off-target p}(1+(p−2)^−2),
with mandatory τ unchanged (mandatory primes fixed). This is uniform even across many varying source local primes; product converges. For varying primes p>=P>=5, odd P, k=P−2,
  Dtilde_g <= exp(Σ_{j>=0}(k+2j)^−2) <= exp(k^-2+(2k)^-1) <= 2k²/(2k²−2−k).
The first sum bound follows decreasing integral comparison; exp x<=1/(1−x) for x<1. No condition on N quadratic residues for this column theorem. The prime-slot source Gram still requires actual source amplitudes, not this U factor.

For an actual real-zero source bank in R42, each amplitude p_i^R=−A_i+o, A_i>=0 constant in central limit. For source chars in same orbit, the exact class Gram depends on their local type difference: at target primes with differing induced local types the average is zero; fixed off-target types cancel; each varying off-target p where types differ contributes E_A ψ_p(a)=−ψ_p(N)/(p−2). Thus if every actual varying off-target p>=P AND ψ_p(N)=+1, a nonzero offdiagonal term with an odd number of varying-type differences is nonpositive (actual A_i A_j>=0); positive nontrivial difference requires >=2 distinct varying primes, giving <=c², c=1/(P−2). Consequently without fixed-type or D=1 hypothesis,
   A_source<= (1−c²) A2+c² S1²,
A2=Σ_i A_i², S1=Σ_i A_i. Cross terms restricted to each orbit/target type only reduce the positive upper, so global S1² suffices. If residue condition not met but same varying-prime lower P, always have weaker A_source<=(1−c)A2+c S1², same proof by absolute nontrivial coefficient <=c. These are exact actual source Gram bounds, not a claim of random residue alignment.
Combine prime receiver sqrt(F1−1) times sqrt(A_source)/2 with pure-semiprime τ I_parallel sqrt(Dtilde A2)/2; ALL receiving complex twists and arithmetic J signs retained. R42 actual common no-exception real-zero box gives S1²<=exp[−.44(2/θ−9.72)] and A2 as before (single or all multiplicities). This replaces the previous fixed off-target-type restriction by the residue/Hamming Gram and convergent U column factors for a genuinely broader selected real source bank.

Directed examples for actual varying off-target p>=17 WITH ψ_p(N)=+1, fixed mandatory sets additional (may be empty), selected real-inducing cube-free common q_* θ'=θ+.001:
 - no mandatory p: J1 θ=.121 <.081034M; all multiplicities θ=.110 <.082186M;
 - mandatory p17: J1 θ=.138 <.080878M; all θ=.124 <.082054M;
 - mandatory p101: J1 θ=.145 <.081490M; all θ=.129 <.081202M.
These need not have D=1, and the source varying-prime set need not generate a small F2 subgroup. The fixed mandatory p never counted as varying. No assertion actual N has the stipulated residue/source support. Exact director uses rational Gram and convergent product bound, no numerical optimization assumptions. Still a selected source component theorem, no whole minor estimate.

## 7. Every relative order2 source induces a cube-free completion outside a FIXED local core, even complex χ

This strengthens the smaller-completion hypothesis specifically for the order2 question. Let B include 8 (one may take V>=8 in original fixed cutoff). If selected relative restriction h_g has order2, every orbit inducing χ_i has χ_i² factoring modulo B because χ_i² trivial on H. At odd p with v_p(B)=b>=1, the local kernel (Z/p^e)^*→(Z/p^b)^* is an odd p-group when e>b, so a character restriction of order at most2 is trivial. Thus χ_i's local type already descends modulo p^b. At odd p not dividing B the whole local unit group lies in H; hence χ_i local order<=2, inducing conductor exponent<=1 (the only nontrivial quadratic type is Legendre mod p). At 2 with b=v_2(B)>=3, the kernel 1+2^b is cyclic a 2-group; any character restriction of order<=2 kills its square subgroup, which is exactly kernel 1+2^{b+1}. Thus χ_i local conductor exponent<=b+1. These local assertions also follow directly from product CRT; no independence law. Consequently r_i divides 2B times a squarefree product outside B, and the lcm over any selected order2 orbit family has cube-full part dividing fixed 2B. This holds even if actual inducing χ_i complex. Hence K=4 scaled cube-free completion automatically qualifies for EVERY selected relative order2 source, not only real-inducing. Base mandatory-column theorem §§1–5 uses no real-local-type premise except when deriving numerical source real-gap bank (and fixed off-target type for D=1); mandatory conductor-p nonprincipal local type can be complex. So the numerical K4 examples, including empty mandatory p, extend to actual real zero indices of complex inducing chars with relative order2 and same stated source local-type/common-box hypotheses. Section 6 two-row real-source refinement still specifically requires real local rows.

Conceptually if one enlarges auxiliary B to 2B, every such inducing char is a bounded B-character twist of an actual real quadratic core outside B. Its outside-B primes must divide N fully as their defect would otherwise exceed the original fixed deficit condition r/(r,N)<=V and hence lie in B. Thus core aligned. This describes source arithmetic, not an asserted equality of old and enlarged orbit partitions (they can merge); all numerical estimates above use original orbit grouping and require no enlargement. If outside-B core trivial, inducing conductor fixed, no ordinary bounded-gap near-one packet survives for large N. No general sign or zero existence claim results.

[Empty mandatory factor receipt](../scripts/mandatory-complex-semiprime-empty-receipt-r47-20270101.js) and [varying source receipt](../scripts/varying-real-source-receipt-r47-20270101.js) independently replayed.
