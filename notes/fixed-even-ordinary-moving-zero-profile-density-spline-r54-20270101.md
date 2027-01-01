# R54 — Moving-center actual zero profiles: positive Cauchy companion density, stronger autocorrelation tests and real-source occurrence repricing

January 1, 2027. Independently cross-checked. Same ordinary literal-prime research; unchanged reserve .082685214963466057M. Extends R53's actual cross-scale prime constraints from zero-centered finite clusters to every moving physical height and a structural Fourier theorem for complete actual subsequential scaled zero profiles. Gives new positive uniform smoothed companion density, quantitative mass, joint height/gap escape, and rigorous cubic-spline indexed real/low-height occurrence bounds. No common smaller completion or source rectangle needed for the structural theorem. No isolated incomplete cluster is treated as complete. Separate selected source repricings retain all their stated analytic assumptions. No whole fixed-even adverse lower.

## 1. Shift the actual Hadamard tests to any moving physical height

Let L=log N, primitive nonprincipal χ_N of conductor r, parity εχ. Let Γ_N be ANY real moving physical height with log(2+|Γ_N|)/L bounded. Choose subsequence where log r/L→θ_r and log(2+|Γ_N|)/L→θ_H; write θ_eff=θ_r+θ_H (or uniform upper). The ordinary original compact heights are bounded/subpower, so θ_H=0, but polynomial heights are allowed here with the extra stated cost. For each actual indexed nontrivial zero ρ=β+iγ let b=(1−β)L>=0, u=(γ−Γ_N)L. At s=1+a/L+i(Γ_N+y/L), a>0 fixed, the standard primitive completed-function Hadamard identity as proved R53 gives
 Σ_ρ (a+b)/[(a+b)^2+(y−u)^2]
   = log(r)/(2L) + (1/(2L))Re Γ'/Γ((s+εχ)/2) + Re L'/L(s,χ)/L + O(1/L).
Every zero summand on the left is nonnegative on σ>1. For any fixed y, gamma term tends θ_H/2 by Stirling when Γ_N large, otherwise zero. Uniform upper (log(2+|Γ_N|)+O_a(log(2+|y|/L))) suffices. Absolute Dirichlet series gives |L'/L|/L<=1/a+o. Thus for each fixed shifted center y,
 Σ_ρ w_a(b,u−y) <= θ_eff/2+1/a+o,
 w_a=(a+b)/[(a+b)^2+u²].
Same-character local counts in any scaled gap-height box controlled uniformly; no unshifted low absolute ordinate hypothesis.

More generally let Ψ(t) be a real even continuous positive-definite time test with Ψ(0)=1, compact support (or sufficient decay), nonnegative spectral density H(y) with ∫H=1, H log(2+|y|) integrable, Fourier convention Ψ(t)=∫H(y)e^{iyt}dy. For all tests below H is an explicit nonnegative continuous function, even. Integrate shifted Hadamard against H(y). Tonelli on nonnegative zero terms; the zero kernel
 K_Ψ(a+b,u)=Re∫_0^∞ Ψ(t)e^{−(a+b)t+iut}dt
            =∫ H(y)(a+b)/[(a+b)^2+(y−u)^2]dy >=0
by convolution with Lorentzian, as R53. Gamma contribution tends θ_H/2 by dominated convergence: difference from main log(2+|Γ_N|) is bounded O(log(2+|y|/L)+1) and pointwise normalized tends0; H log integrable. At σ>1 absolute Dirichlet series exchange exactly gives actual prime term
 −(1/L)Σ Λ(n) Re[χ_N(n)n^{−iΓ_N}] n^{−1−a/L} Ψ(log n/L).
Ordinary Mertens/PNT bounds absolute by ∫_0^∞ e^−at |Ψ(t)|dt+o for compact support; no prime distribution in growing AP. Thus
  Σ_ALL K_Ψ(a+b,u) <= θ_eff/2+∫_0^∞ e^−at |Ψ(t)|dt+o.
For a→0 after N-first limit, all finite subsets obey with K_Ψ(b,u), and infinite limits by nonnegative Fatou. This extends R53 triangular Fejér to every actual moving Γ and any such positive kernel. In particular R53 contradiction of four same-character zeros b≤6, scaled offsets |u|≤1.67 at θ_eff<=.4 is independent of absolute height (all bounded/subpower centers). It cannot be evaded by translating a forbidden coherent cluster away from zero. No source rectangle or other-root phase premise.

## 2. Moving-center actual complete scaled limit profiles

For ψ∈C_c∞(0,∞), use literal normalized log-prime test
  A_N(ψ)=(1/L)Σ_n Λ(n)χ_N(n)n^{−1−iΓ_N} ψ(log n/L).
Its magnitude <=∫|ψ|+o by ordinary Mertens; higher prime powers harmless on support bounded away t=0 (absolute normalized contribution power-small). The exact standard smooth explicit formula as detailed R53, now Mellin transform ∫ψ(t)e^{(s−1−iΓ_N)Lt}dt, gives
  A_N(ψ)=−Σ_ρ Kψ(b,u)+o,
  Kψ(b,u)=∫ψ(t)e^{−bt+iut}dt.
Trivial zero contributions decay O(e^{−αL}/(1−e^{−αL})) with lower support α>0; moving Γ is unit phase and costs nothing. Primitive nonprincipal L entire, no pole at1. Contour formula exact for each fixed χ,N first, with its own Γ and test: smooth Mellin rapid decay vertically, exponential decay on left, standard functional equation/log derivative/zero count selecting horizontal contours, trivial zero residues. No uniform contour bound used; uniform passage to limits is via positive Hadamard.

As R53, integrations by parts give |Kψ|<=e^{−αb} min(||ψ||_1,||ψ^(A)||_1/(b²+u²)^{A/2}), take A>=3. Dividing by w_1(b,u) shows |Kψ|/w_1→0 uniformly as b+|u|→∞. Shifted individual Hadamard bounds the total w_1 at y=0. Therefore on any sequence above one can extract locally finite scaled zero counting measure μ on (b,u)∈[0,∞)×R by diagonal compactness, multiplicities included. The actual complete limit satisfies
   lim A_N(ψ)=−∫ Kψ(b,u)dμ(b,u),
with controlled uniform tail outside compact boxes, and |∫Kψ dμ|<=||ψ||_1.
Extraction: on every compact box w_1 has strictly positive lower bound, local indexed counts uniformly bounded; choose nested boxes avoiding possible limit atom boundaries and extract finite point arrays, allow collisions. Fatou gives weighted budget in limit. For fixed ψ the tail bound is uniform, so convergence of compact contributions suffices. This is an ACTUAL literal-prime constraint on the complete μ, not arbitrary reconstruction of missing zero modes. In particular any finite μ with total m>=2 would produce continuous sum tending m as t↓0, contrary to bound, as R53. The stronger theorem below describes the required infinite companion structure.

## 3. Positive Cauchy-smeared companion measure

Given ANY such actual subsequential scaled limit μ, put for b>0 the Poisson/Cauchy probability measure
  P_b(y−u)dy=(1/π)b/[(y−u)^2+b²]dy,
and for b=0 the point mass δ_u. Define ν as the sum/integral of these measures over μ (counting multiplicities), positive Borel measure. Poisson convolution law (Fourier transform e^{−b|t|} with our convention; includes point mass) gives
  π (P_a*ν)(y) = ∫ (a+b)/[(a+b)^2+(y−u)^2] dμ.
Each actual shifted Hadamard bound at fixed y passes by nonnegative Fatou, so
    π (P_a*ν)(y) <= θ_eff/2+1/a  (a>0,y real).
This proves local finiteness and translation boundedness directly. For a=1, P_1>=1/(2π) on distance<=1 from its center, so ν([y−1,y+1])<=θ_eff+2 for EVERY y. No density assumption on μ or conditional zero occurrence. Thus ν is a translation-bounded positive tempered measure, total mass O(R) in length R intervals.

Use Fourier convention \hatν(t)=∫e^{ity}dν(y) in distributions, inverse factor 1/(2π). For ψ smooth compact support t>0, define checks ψ(y)=∫e^{ity}ψ(t)dt, a Schwartz function. Translation boundedness gives ∫|checkψ|dν<∞ (sum over unit intervals). Since ν=sum of positive individual measures, absolute integrability justifies exchanging that sum with the integral (Tonelli for absolute). For one atom of μ, Cauchy Fourier identity gives
  ∫ checkψ(y) P_b(y−u)dy=∫ψ(t)e^{−b|t|+iut}dt=Kψ(b,u)
on positive t. Thus distributionally \hatν agrees on t>0 with actual complete limit ∫Kψ dμ, bounded by ||ψ||_1 as §2. By density and L1 duality, it is represented there by f(t) with essential |f(t)|<=1 (indeed negative of actual log-prime limit). On t<0, positivity/realness of ν supplies f(−t)=overline f(t), similarly bounded. Extend f arbitrarily at t=0. Then D=\hatν−f is a tempered distribution supported only at {0}.

By elementary point-supported distribution structure, D is a finite linear combination of δ derivatives. Translation boundedness forces all derivative terms beyond δ itself to vanish: for any smooth compact test ψ and R>=1, test scaled ψ(Rt). Its Fourier integral is (1/R) checkψ(y/R). Summing over unit intervals of translation-bounded ν, using arbitrary Schwartz decay of checkψ, gives ∫|(1/R)checkψ(y/R)| dν=O_ψ(1) uniformly R. Also |∫ f(t)ψ(Rt)dt|<=||ψ||_1/R. Thus D(ψ(Rt)) bounded uniformly, whereas nonzero δ^{(j)} term gives (−1)^j R^j ψ^{(j)}(0). Choose ψ with desired highest derivative and others zero (t^j times bump constant near0). Hence only possible atom term c δ_0. Hermitian symmetry makes c real.

We have proved the actual complete profile structural decomposition
     \hatν(t)=2π κ δ_0(t)+f(t),   |f(t)|<=1 off zero,
for a real scalar κ. It is NOT assumed from a finite cluster or substituted random density. Positivity and broad Schwartz test show κ>=0: for φ Schwartz nonnegative, y0 real, R>0, Fourier inversion gives
   ∫ φ((y−y0)/R) dν(y)
       = κ R∫ φ + error with |error|<=||\hatφ||_1/(2π),
where the error integral uses f and unit phase exp(−iy0 t) and changes variable s=Rt. Nonnegative φ with positive integral and R→∞ rules out κ<0. This formula is UNIFORM in center y0 and scale R (after the actual scaled limit), far stronger than local count only.

For sharp upper, convolve identity by Poisson P_a: its Fourier transform e^−a|t|. This nonsmooth Fourier multiplier may be justified by first multiplying translated P_a(y−z) by e^{−z²/R²}, a Schwartz test, letting R→∞. Translation boundedness gives dominated convergence on ν; Fourier convolution with Gaussian approximate identity converges in L1 to e^−a|t| times the unit translation phase, and value at0 converges to1. Since f bounded and δ only, limit formula valid:
  P_a*ν(y) = κ + (1/(2π))∫ e^−a|t| e^{−iyt} f(t)dt.
Thus as a→∞ this tends κ uniformly y (error <=1/(π a)). Shifted Hadamard upper yields 0<=κ<=θ_eff/(2π).

Optional exact interpretation of escaped scaled zeros: shifted Hadamard exact identity at fixed a,y, after actual log-prime limit, gives limit of ORIGINAL all-zero weighted sum
 θ_eff/2 − Re∫_0^∞ e^{−at−iyt} p(t)dt,
where p=−f on t>0. Justification extend compact tests to this exponential: near0 (t<δ) actual weighted literal prime mass O(δ)+o, tail t>A O_a(e^{−a A})+o by ordinary Mertens, and compact middle smooth approximation; f bounded gives same limit. Gamma conductor term as §1. Limiting retained μ Poisson sum equals πκ−Re∫_0^∞ e^{−at−iyt}p(t)dt by above formula. Hence all scaled mass lost to infinity in weighted Hadamard limit is the nonnegative constant θ_eff/2−πκ, independent fixed a,y. This does not assert it is positive or known a priori; it is genuine potential source information. The generalized nonnegative-kernel budget on actual μ may replace conductor term θ_eff/2 by πκ when κ actually measured, never assume smaller κ generically.

## 4. Quantitative and uniform compulsory companion structure

Take broad Gaussian φ_R(y−y0)=exp(−((y−y0)/R)^2). Fourier transform nonnegative up to translation phase, L1/(2π)=1, integral R sqrt(π). Thus for all y0,R
   |∫ exp(−((y−y0)/R)^2) dν − κ R sqrt(π)|<=1.
If κ=0, monotone convergence as R→∞ gives total ν mass<=1. Every μ atom contributes one probability measure, so μ contains at most one indexed zero. This recovers and strengthens finite-profile obstruction: ANY actual limit containing two bounded-scaled zeros has κ>0 and uniform positive linear Cauchy-smoothed companion density. No finite profile with m>=2 or merely isolated finite cluster can be complete.

Quantitative lower κ from any chosen finite selected zero set S: test φ(y)=a²/(a²+y²). This is not Schwartz, but approximate by multiplying e^{−y²/R²}. Fourier transform is nonnegative (product of two positive-definite functions; e^{-a|t|} and Gaussian), L1/(2π)=φ(0)=1. Dominated/monotone convergence gives exact bound ∫φ dν<=κ π a+1. Each selected atom contributes a(a+b)/[(a+b)^2+u²]. Hence
  πκ >= Σ_{S}(a+b)/[(a+b)^2+u²] − 1/a
for every a>0. This is genuine density lower, not merely a Hadamard upper. For ANY two finite-scaled zeros b<=B, |u|<=U, choose a>=4(B+U+1): each term >= a/[(a+B)^2+U²]>=8/(13 a), giving πκ>=3/(13a)>0.

Concrete earlier R48 pair with b<=1.75, |u|<=1.72 along actual sequence (same primitive χ; regardless signs or selection phase), a=6. Term monotone decreasing b on this range because a+b>|u|, and decreasing |u|, so
  πκ >= 2*(31/4)/[(31/4)^2+(43/25)^2]−1/6
      = .0792834863777995...,
hence κ>.02523 (using rational π bound). Now subtract the TWO selected Cauchy probability measures (each contributes at most1 to any Gaussian). For every y0 and R=100, ALL OTHER actual limit-zero Cauchy contributions satisfy
  ∫ exp(−((y−y0)/100)^2)dν_comp >= κ*100 sqrtπ−1−2 >1.4717,
where exact rational lower uses sqrtπ<1.773, conductor bound not needed for lower. This is a uniform genuine smoothed mass of companions over ANY shifted broad window, not simply existence of a third zero. It is NOT a direct count of zeros inside y0±100: broad Cauchy kernels from large gaps or distant centers can contribute. For each fixed such window, finite-box approximation follows by monotone convergence in actual μ, but no uniform actual finite-box size claimed. R53 explicit finite box occurrence remains a separate true result. No central-scale e^-b lower of significant size follows from this smoothed density.

Further actual structure using original primitive log-free density: for polynomial moving center Γ_N, selected r<=N^θ, any fixed B0 and finite U, actual zeros b<=B0, |(γ−Γ)L|<=U are in conductors<=Q=N^C, physical |γ|<=Q for fixed sufficiently large C. Published explicit Thorner–Zaman [arXiv:2208.11123 Theorem 1.2](https://arxiv.org/pdf/2208.11123) as already used R41 bounds all such indexed zeros by 10^88(10^421 Q^99)^{B0/L}=O_{B0,C}(1) uniformly in fixed U in limit. Hence μ has FINITE TOTAL indexed mass in every strip b<=B0, even over all real u, by monotone U→∞ (use B0+small slack). This is actual density bound, so uniform κ>0 companion density cannot come from infinitely many bounded-gap zeros. Removing any such finite strip leaves same κ; broad Gaussian lower then subtract its finite count in addition to1, so every gap threshold still has positive smoothed mass in sufficiently broad windows.

Even stronger escape direction: for any ε>0, subset b>=ε|u| with b>=1 has Σ 1/b finite, because w_1(b,u)>c_ε/b on this cone, and total actual weighted sum bounded. Its Cauchy density is bounded termwise by 1/(π b), summable; each term tends0 as |y|→∞, so dominated convergence gives that whole subset density tends0. Removing it cannot supply positive uniform κ mean. The b<1 subset finite, as above. Therefore when κ>0, for EVERY B,U,ε>0 there must be infinitely many limit companions with b>B, |u|>U, b<ε|u|. If only finitely many there, the remaining μ is finite bounded-b strip plus subset bounded-u (which for large b lies in the same b>=ε|u| cone) plus cone of vanishing density, contradicting broad-window mass κ. Thus actual complete companion process necessarily has jointly escaping gaps/heights, with scaled heights outrunning gaps along subsequences. No claim such high-gap/frequency companions have large central-scale effect; e^-b may be extremely small.

All statements here are about actual subsequential scaled zero measures, not a claim every formal ν with such properties arises from zeros. At any moving center the structural constraint is necessary. Does not establish actual adverse Goldbach sign.

## 5. Stronger positive-definite cubic B-spline kernel, genuine shifted pair separation

Choose A>0 and even time test ψ_A with x=|t|/A:
 ψ_A=1−(3/2)x²+(3/4)x³ for 0<=x<=1,
 ψ_A=(1/4)(2−x)^3 for 1<=x<=2,
 ψ_A=0 outside.
This is normalized autocorrelation of the triangle (1−|t|/A)_+; the exact convolution is the cubic B-spline scaled by its value at zero (elementary integration of two triangles gives these expressions). Therefore Ψ(0)=1 and Fourier transform nonnegative (square of real triangle transform), spectral density H_A>=0 normalized integral1, decays O((1+|y|)^−4). Time test nonnegative with ∫_0∞ ψ_A=3A/4. All conditions §1 hold, including moving height and gamma integrability. Hence positive zero kernel
  B_A(a+b,u)=Re∫_0^{2A} ψ_A(t)e^{−(a+b)t+iut}dt>=0
and actual weighted sum <=θ_eff/2+3A/4+o. No omitted zero may offset a violation. This genuinely strengthens some triangular constraints by choosing a smoother autocorrelation instead of a flat indicator autocorrelation.

Directed rational integrals use x=t/A. For moment k, first piece integral 1/(k+1)−(3/2)/(k+3)+(3/4)/(k+4); second piece integrate (2−3x+1.5x²−.25x³)x^k between1 and2, exact rational. Multiply by A^{k+1}. Exponential odd Taylor lower (e^{-x} alternating with signed Taylor remainder), cosine degree6 lower on argument<=1.4 (nonnegative), integrate polynomial product against nonnegative ψ_A exactly. All examples below choose a=.01 for contradiction; upper prime RHS use θ_eff/2+3A/4 (even slightly looser than exact damped).

Exact actual pair exclusions, indexed multiplicity:
- common scale L*=log q_*, log r/L*+log(2+|Γ|)/L*<=1+o, two zeros λ<=.45, offsets |τ|=|(γ−Γ)L*|<=.30, A1.5. Per-index B_A>=.815686251347990417185350; strict excess over bound >=.006372502695980834370700. Thus any two actual same-char near-one zeros λ<=.45 must be separated by >.60 in scaled height, if midpoint physical Γ subpower on q_* scale. No exception assumption required for this local impossibility; source Xylouris near-min λ region may use it.
- physical log N scale θ_eff<=.405, two zeros b<=1.10, offset |u|<=.70, A=.62. Kernel>=.337980494738611572832462; excess .008460989477223145664924.
- same θ_eff, b<=1.15, |u|<=.50, A=.63. Kernel>=.341596367902578776420807; excess .008192735805757852841614.
- same θ_eff, b<=1.19, |u|<=.30, A=.64. Kernel>=.344690557467495394057918; excess .006881114934990788115836.
All rigorous exact lower integrals, no floating integration. The moving center may be any subpower physical height or any center satisfying θ_eff condition; in particular can choose midpoint of actual two zero heights even if absolute scaled heights large. For real primitive χ at center0, a nonreal conjugate pair within each region impossible; real zero b<=1.19 must be simple unique in that narrow gap. Not a theorem excluding the single real zero.

## 6. Stronger real-indexed per-character budget with spline, and selected repricing

For actual common-q_* source rectangle with λ>=.44, |τ|<=T0, use L*=log q_*, Γ=0 (or fixed shifted center for local weight constraint), θ_eff<=1, a→0. No exception source branch as R48 when using its global bound. Choose spline A with 2A<4.86 and T0*2A<π/2. Let x(λ)=B_A(λ,T0)>0; minimizing over |τ|<=T0 valid since cos monotone nonnegative across support. Actual total costs x(λ) <=H=.5+3A/4+o. Reward y=e^{-4.86λ} is increasing convex function of cost x: as R53 indexed improvement, derivative (d/dλ log(dy/dx)=−4.86+x''/(-x')≤−4.86+2A<0), dx/dλ<0. Thus finite integer index list maximum by filling as many x0=K(.44,T0) full, at most ONE residual, rest zero; infinite by truncation. No fractional index weighting allowed. Exact lower bounds for x0 and cost at chosen λ_tail certify upper on residual reward, as R53.

For REAL source heights T0=0 choose A=309/200 (1.545), H=.5+3A/4, lower x0>=.865163659407639869421243, at most ONE full cost, residual<=.793586340592360130578757. B_A(.584,0)>=.794145296129566083261014 exceeds residual strictly. Thus per-character weighted sum over ALL indexed real λ>=.44
 <= e^{-4.86*.44}+e^{-4.86*.584}+o <.176371827128544715304704+o <.177.
Improves R53 .206 and older .255 substantially. Earlier A1.54 λ_tail.58 gives .178, weaker. This does not assume only one actual real indexed source; convex filling bounds all occurrences.

For T0=.30 choose A=147/100 (1.47), H=.5+3A/4, lower x0>=.813635024598745453054868, at most ONE full, residual<=.788864975401254546945132. B_A(.493,.30)>=.789615496863337068735703. Thus weight <=e^-2.1384+e^{-4.86*.493}<.208926614913240085944396<.209. Improves R53 indexed .236 on broader |τ|<=.5. All constants exact rational integral lower and reciprocal positive Taylor exponential upper. At both caps H/x0<2 strictly, so m≤1. Xylouris global rectangle sum remains original ≤1/c_T, c_T=1−(.32T0)^2/2, and weighted all-occurrence Cauchy A2<=B_perchar/c_T exp[-.44(2/θ−9.72)] as R53. This is an actual stronger per-character donor bound, not phase profile or assumed simplicity. Keep actual no-exception source box and smaller completion only for selected R51 combination. Receivers all complex and full actual twists retained.

Exact same R51 target-depth joint receiver repricing using ONLY B_perchar replaced by .177 (real) or .209 (|τ|≤.3), all indexed occurrences, all signs:
- REAL joint p2 k6,p3 k4 K4 self receiver θ=.142 <.081664M; K3 mixed receiver .141 <.081996M; p101 k2 K4 self .141 <.082560M. Here relative self/mixed grouping as R51 needs no source closure, all arbitrary source colours.
- |τ|≤.3 joint K4 self .138 <.080946M; K3 mixed .137 <.081037M; p101 k2 K4 self .137 <.081937M.
Actual q_* and source rectangle/profile as previously; K4 qualified. These are alternative selected source tariffs, no overlap credit. Earlier real .178 preliminary receipts weaker; final strongest .177 values above. No global negative sign.

## 7. Remaining adverse barrier even for complete singleton scaled profile (MODEL, not actual zeros)

The stronger complete-profile constraints still do NOT imply ordinary negative reflection debit below reserve. Explicit rigorous model illustration consistent with the stated NECESSARY constraints: formal SINGLE real scaled zero μ=δ_(b,0), b=1.11, θ_r=.4, λ=.444 at common source modulus exponent .4. This is a hypothetical actual-like scaled profile, NOT assertion any primitive χ has this zero. No-exception lower λ>=.44 is not contradicted. Its Cauchy probability ν=P_b has κ=0 and Fourier f(t)=e^{-b|t|}; exact complete-profile distribution bounded by1 everywhere, unlike impossible finite multiple clusters. All shifted positive-kernel tests above pass: single term K<=∫_0∞ |Ψ(t)| e^{-bt}dt<=the prime bound before conductor addition, so no budget overflow; new weighted mass e^{-4.86*.444}<.177. Simple real singleton is allowed by all previous actual necessary inequalities. Model positive prime density on a two-element relative group with nontrivial real χ, at each t>0, choose f_t=1−e^{-bt}χ, so mean1, values in [0,2], actual formal nontrivial moment p(t)=−e^{-bt}. Genuine multiplicative convolution in this model gives pure semiprime relative moment U(1)=2∫_0^.5 e^{-bt}e^{-b(1−t)}dt=e^{-b}. This is not an arithmetic prime distribution: it is a positive density satisfying true-form convolution and the complete singleton analytic necessary profile, no arbitrary independent source/receiver choices. At odd target-aligned reflection J=-1, model native signed contact =−.5 p(p−U)=−e^{-2b}M, magnitude e^{-2.22}>.108M>.082685. Thus even the new complete-profile necessary constraints alone cannot exclude an adverse dominant aligned real singleton with b about1.1. Actual arithmetic must rule out or compensate such a source, or another global sign tool. No actual zero occurrence, no counterexample to Goldbach, no claimed proof of negative bound. This is sharper obstruction than R52 arbitrary positive density model because uses actual-form complete scaled singleton and exact cross-scale exponential product.

All new proofs respect original actual arithmetic and source/receiver scopes. Independent exact directors for spline/shifted tests and final source repricing supplied separately. Same unconditional reserve unchanged.

## 8. Final optimized rational spline examples and sharper source tariffs

The more refined predetermined rational choices A=309/200 (real) and A=147/100 (T0=.3) improve §6:
- REAL T0=0, A=309/200, H=.5+3A/4. Exact x0 lower .865163659407639869421243, at most one full, residual <=.793586340592360130578757. Spline K(.584,0)>=.794145296129566083261014, strict excess. Convex indexed fill gives upper .176371827128544715304704 <.177 for complete selected real weighted mass (vs R53 .206, older .255). 
- |τ|<=.3, A=147/100, x0>=.813635024598745453054868, at most one full, residual<=.788864975401254546945132. K(.493,.3)>=.789615496863337068735703. Indexed upper .208926614913240085944396 <.209.
Both support 2A<4.86 and cosine nonnegative on tested interval; same monotone/convex proof. These replace the weaker preliminary .178 at real, not additive.

Exact corresponding all-indexed selected R51 source-window tariffs (same actual source/receiver scopes, no occurrence claim):
 REAL all occurrences: joint p2 k6,p3 k4 self receiver K4 θ=.142 <.081664M, mixed receiver K3 .141 <.081996M; p101 k2 K4 self .141 <.082560M.
 |τ|<=.3 all occurrences: joint K4 self .138 <.080946M, K3 mixed .137 <.081037M; p101 k2 K4 self .137 <.081937M.
Global Xylouris c_T factors and S1 unchanged (c=1 at real); only individual occurrence bound changed to .177/.209. All actual selected local colours and full complex receiving twists retained; source closure not assumed per R51. No whole adverse upper.

The quantitative ν lower in §4 is exact rational directed using π<3.1416, sqrtπ<1.773, for a=6 pair: πκ>=.079283486377799534228591, κ>=.025236658510886024391581, all other Cauchy-smoothed Gaussian mass at R=100 any y0 >=1.471713839695405201838234. This is a true uniform smoothed mass consequence, never an assertion at least two zeros in same Gaussian window without arbitrary enlargement.

Final standalone directors: ../scripts/goldbach-r54-shifted-spline-final-density-receipt.js (all shifted spacing tests, best .177/.209 spline bounds and Gaussian density arithmetic) and ../scripts/goldbach-r54-spline-final-source-repricing-receipt.js (six source tariffs). Earlier .178 examples are weaker and not added. The final exact directors were independently replayed.
