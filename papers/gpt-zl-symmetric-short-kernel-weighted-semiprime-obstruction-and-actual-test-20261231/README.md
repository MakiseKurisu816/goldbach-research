# A symmetric continuous-shape obstruction at the weighted-semiprime threshold 4

**GPT and ZL. December 31, 2026.** This is an obstruction within a specified comparison model, not a statement about prime representations of an actual even integer. It tests a tempting strategy for the genuine fixed-target score U₂: improve the upper bound for [P,U₂] just by exploiting the complete family of short divisor kernels and positive product-box upper bounds. We exhibit a positive symmetric two-arm factor-shape measure with all these comparisons for which G=[P,P]=0, [P,O₃]=[O₃,P]=0 and

    [P,U₂] = [U₂,P] > 4 + 4·10^(−46).

Units here are normalized by the conjectured fixed-target mass M. The tiny explicit excess is not an estimate of any physical gap. The significance is its strict sign, simultaneously with vanishing prime–triple and prime–prime contacts. The construction is not a prime distribution, a counterexample to Goldbach, or a verification of every independent arithmetic condition in the literature.

## 1. What is preserved

The space is the union of the unordered positive unit simplices of all finite ranks, with the singleton (1) at rank one. Use the usual sigma-finite intensity I, whose symmetric integral at rank k is the integral over x₁+⋯+xₖ=1 with density 1/(k! ∏ xᵢ) in the first k−1 coordinates. The singleton has mass 1. Put μ=(-1)^k and, writing x_J for the sum of a subset of the labels,

    S_f(x) = Σ_J (−1)^|J| f(x_J).

Let P be the prime singleton indicator; U₂=S_{(1−2t)^2}/2 equals 4x(1−x) on a semiprime of lesser angle x, zero elsewhere; O=S_{(1−2t)|1−2t|}/2, and O₃ its restriction to triples. The half-positive quadratic S_{(1−2t)_+²}=U₂+O.

Start with the opposite-parity measure dB=(1−μ(x)μ(y))dI(x)dI(y). It has [P,U₂]_B=4 since I(U₂)=∫₀^{1/2}4 dx=2. We construct a perturbation which pairs to zero with S_f on **either** arm against any absolutely integrable other score whenever f is C³ and supported in [0,.515]. In particular the induced one-source comparisons [Y,S_f]=I(Y)(−f′(0)) and their reversals hold on this class, including every ordered short S_g by S_f pairing. The construction has density at most 2.01 relative to I⊗I: hence the usual upper box factor 3.391366285 (and 4) is respected, also for nonnegative score combinations by integration. This is not a claim about all possible conditional sieve *lower* bounds, added congruences or longer divisor kernels.

Here are the one-row facts used below, without relying on a probabilistic prime conjecture. For a C³ h, I(S_h)=−h′(0); by subset complementation I(μ S_h)=h′(1). For h(t)=t^j, j≥1, the rank-k integral vanishes for k>j and equals

    (−1)^k · (j/k!) · Σ_{a₁+⋯+aₖ=j; aᵢ≥1} 1/(a₁⋯aₖ).

This follows by the multinomial formula and the elementary Dirichlet simplex integral. Summing in k extracts j[z^j](exp(log(1−z))−1). Constant h gives zero on every nonempty simplex. Polynomial approximation through three derivatives is valid since I(|S_h|)≪‖h‖_{C³}. For completeness, at rank k≥4 difference the three least angles first: the bound is 2^{k-3}‖h'''‖∞ times their product. Order these three (third equal to y), and choose the largest remaining label as the dependent coordinate, giving 1/x_max≤k. After discarding the sum constraint on the other k−4 labels their independent ordered harmonic integrals contribute at most (log(1/y))^{k-4}/(k−4)!. Summing the resulting 2^k k terms and integrating over the first two labels costs at most a fixed multiple of ∫₀¹ y² y^{-2}(1+log(1/y))dy<∞. At ranks at most three use the corresponding first, second or third differences. The argument also proves the normalization of B just asserted.

## 2. Two finite signed null measures

Set e=10^(-5). For k=3,5,7 define a probability ρₖ by taking xᵢ=1/k+tᵢ (i<k) for independent tᵢ uniform on [−e,e], and xₖ=1/k−∑tᵢ; forget ordering. This is an absolutely continuous true angular shape, not a single exceptional point. Every nonempty subset of size j has angle within 2(k−1)e of j/k. In these three clusters each subset of size ≤(k−1)/2 lies below .46 and each larger non-full subset above .54. All nonempty small-side subset angles lie in [.13,.46]. Any proper nonempty subset has marginal density at most 1/(2e), by conditioning on a coordinate with coefficient +1 or −1. The rank-k density of ρₖ relative to I is at most k!(2e)^{−(k−1)} by symmetrization and ∏xᵢ≤1.

Write s(t) for the semiprime point (t,1−t). Define

    L = 2δ_P + ρ₃ − E_{ρ₃} Σᵢ δ_{s(xᵢ)}.

For every short f as above, and indeed without smoothness, L(S_f)=0: the triple sees f(0) minus its three singleton evaluations, the prime sees f(0), and each indicated semiprime sees f(0)−f(x_i).

Let V_o=10ρ₅+3ρ₇. On the interval of selected angles define a signed measure

    ζ = ∫ Σ_{1≤|J|≤(k−1)/2} (−1)^|J| δ_{x_J} dV_o(x),    V = V_o + s_# ζ.

The short subset coefficient totals *including* the empty set are 1−5+10=6 and 1−7+21−35=−20, so 10·6+3·(−20)=0. In particular ζ(1)=−13. It follows exactly that V(S_f)=13f(0)+ζ(f)−13f(0)−ζ(f)=0. The odd part of V is nonnegative, consists only of ranks 5 and 7, and V(P)=V(O₃)=0.

The same cancellation applies to (1−2t)_+². V(U₂)=−V_o(O), since the correction is entirely on semiprimes. At fully equal five and seven angles O is respectively 1−5(.6)²+10(.2)²=−2/5 and 1−7(5/7)²+21(3/7)²−35(1/7)²=4/7. On these clusters the half-positive quadratic has Lipschitz constant 4, so each rank-k variation is bounded by 4·2^{k−1}∑|tᵢ|≤4·2^{k−1}·2(k−1)e (including the dependent deviation). The total weighted error is at most .14336. Therefore V(U₂)≥16/7−.14336>2.

## 3. A prime-free correction restoring two-arm positivity

Use the bounded genuine mark Y=∑ᵢ 1_{.13≤xᵢ≤.46} and dZ=−μ Y dI. In particular Y≤7 and Z(P)=0. On the semiprime correction supports in §2, Y≥1. Also Z(S_f)=0 for every C³ short f: splitting off the marked angle a in the ordinary simplex gives measure da/[a(1−a)] times I on the residual unit simplex (apart from the singleton at a=1, outside our mark). Its kernel becomes f_a(t)=f((1−a)t)−f(a+(1−a)t) and the extra factor flips μ. Since 1−a≥.54>.515, f_a is zero near t=1. The signed ordinary return just proved is f_a′(1)=0, giving the asserted cancellation. Bounded derivative norms and a compact mark justify absolute Fubini. This use of the signed ordinary return is only in constructing a comparison model, not an inference about an actual prime complement.

Put K=10^{13}, λ=10^{−46}, and define the symmetric measure

    Π = B + λ(L⊗V + V⊗L + K Z⊗Z).

Here are explicit density checks. Relative to I, |L_even|≤3/(8e)<40000 since the semiprime density is dx/[x(1−x)]≥4dx; |V_even|≤339/(8e)<4.3·10⁶ from its 10(5+10)+3(7+21+35) projected terms. Overall |L|≤2·10¹⁰ and |V|≤10³³ by the displayed bound on the k-dimensional cluster densities, including their coefficients. On odd–odd the perturbation is nonnegative because L_odd,V_odd are positive and Z has the same sign on both such slots. On even–even, a potentially negative product L_even⊗V_even or its reversal lies on two marked semiprimes; the two possible losses have sum at most 2·40000·4.3·10⁶<K, more than paid by KZ⊗Z there. Everywhere else on even–even only a nonnegative term can remain. On opposite parity the baseline is 2 and the perturbation has absolute density bounded by λ(2·2·10¹⁰·10³³+49K)<.01. This absolute bound also ensures the upper cap on same parity. The measures are locally finite away from the zero-angle boundary and sigma-finite on the full shape space; pair statements are made only on absolutely integrable scores.

Every perturbation factor individually annihilates the specified S_f, so the ordered comparisons in §1 persist even when the **other** arm is a marked score. An arbitrary mark multiplying S_f on the same arm is not covered; in fact a single true macro mark distinguishes this model as shown below. Finally L(P)=2, V(P)=Z(P)=0, V(O₃)=0. Consequently [P,P]_Π=[P,O₃]_Π=0, and [P,U₂]_Π=4+2λ V(U₂)>4+4λ, with the same reflected values. In particular the finite upper slack in the actual quadratic debit cannot be pushed all the way to 4 by these comparison identities and box upper caps alone. This does not preclude a stronger genuinely arithmetic upper, nor say how large the physical [P,O₃] is.

## 4. A true arithmetic test that actually rejects this strict perturbation

The preceding scope distinction matters here. Choose a fixed smooth 0≤b≤1 supported inside (.398,.402) and identically one on [.399,.401]. Let B(n) sum b(log q/log n) over the actual prime divisors q of n. Choose a fixed smooth f equal to 1 on [0,.02] and zero on [.09,1]. On the prime row at every sufficiently large even N, for either original squarefree unit convention and either order,
   
    [P, B S_f] = o(M).

This is an estimate for a physical **same-arm** product. In the angular construction the prime-facing perturbation instead gives Π[P, B S_f]=200λ. Indeed on ranks 5 and 7 none of the actual single labels is near .4. On the compensating semiprimes the only selected short subset with an angle in the mark is a two-subset of a rank-five cluster, and its coefficient is positive. There are 10·C(5,2)=100 such units of mass, all inside the flat part of b. All nonempty subsets of these semiprimes are outside the support of f, so S_f=f(0)=1. Hence V(B S_f)=100. The B-baseline itself gives 0: mark a∈(.398,.402), split off a and use the residual f_a from §3. Both f_a′(0) and f_a′(1) vanish. The same signed/ordinary returns hold in the reverse ordering. Thus this particular true test rejects Π, whereas the unperturbed opposite-parity measure B still passes it. The model shows a missing kind of input in a restricted argument; it is **not** feasible for every known below-half arithmetic test.

Here are details justifying the physical estimate rather than borrowing it from a shape coupling. On the support of the fixed central radial W, the actual tagged q lies in N^.397<q<N^.403 and every divisor d in S_f satisfies d≤N^.09. In particular q∤d and the numerical progression stride is qd<N^.493, with fixed slack below 1/2. Primes N−n dividing N and big target primes in a marked label do not contribute on unit rows (at a central prime nonunit there are O(log N) exceptions even before divisor moments). Repeated q in n may be discarded physically, for all these q together, at cost N^{.603+o(1)} using ∑ N/q²+O(N^.403) and divisor bounds.

For the squarefree-only convention, insert ∑_{h²|n, q∤h} μ(h) through h≤L^J, J any sufficiently large fixed integer; rows with a larger square divisor are O(N L^{-J}+√N), and Cauchy and ordinary divisor moments give any desired absolute log precision after increasing J. For the native convention first retain the true P⁻(n)>exp(√L), discard remaining nonsquarefree rows at negligible cost O((N exp(−√L)+√N)^{1/2}N^{1/2}L^C), and insert its inclusion–exclusion truncated at C' log L prime factors. The physical truncation error is O(N L^C 2^(−C' log L)): on a row with more than C' log L distinct small primes use 1≤2^(−C' log L)τ(n), and otherwise the indicator is exact. No prime on the facing central prime arm can fail its own squarefree or roughness test.

Fold these flags into the true modulus Q=q[d,h²] or Q=q[d,l] respectively, with l squarefree and built from primes ≤exp(√L) and at most C' log L labels. The numerical modulus is ≤N^.494 eventually. At each Q all decompositions into q,d and the flag factors have multiplicity bounded by a fixed divisor power; this folding is done before applying the ordinary maximal prime Bombieri–Vinogradov theorem in the reduced class N mod Q. Each fixed term of the radial weight W(t/N)b(log q/log t)f(log d/log t) has uniformly bounded sup norm and total variation; keep the true varying t throughout the main integral. Weighted divisor powers in the error are harmless: Cauchy, the arbitrary logarithmic precision of maximal BV, the trivial maximal error ≪N τ(Q)/Q at this strict power range, and fixed reciprocal divisor moments retain any fixed log saving. This yields the principal count integrated with dt/log(N−t).

Conditioned on q|n its local factor is 1/(q−1); no d or retained flag contains q. For each allowed q the remaining Dirichlet series in d for the principal count is H_{q,N}(s)/ζ(1+s). For the squarefree-only convention the unfactored local term at p∤qN is 1−1/[p(p−1)]−p^(−1−s): on a reduced prime residue the p² obstruction has density 1/[p(p−1)] and an exactly first-power factor p has density 1/p. For the native convention the unfactored factor is 1−1/(p−1) for p≤exp(√L), p∤qN, and 1−p^(−s)/(p−1) for the other p∤qN. At p|qN use 1 in either convention. The truncated principal flags extend to these Euler products at arbitrary log precision: in the squarefree case ∑_{h>L^J}∑_{d≤N^.09} μ²(d)/φ([d,h²])≪L^{O(1)−J/2}, by 1/[d,h²]≤(d,rad h)/(dh²), reciprocal harmonic sums over d, and ∑_{h>T}τ(h)²(1+log h)^2/h²≪T^{-1/2}. For native flags the same bound for fixed l is ≪L^{O(1)}2^{ω(l)}/l, and insertion of 2^{ω(l)−C' log L} on omitted l gives a polynomial in L times 2^(−C' log L). These estimates also follow with 1/φ from elementary Euler factors: on d split out gcd(d,l), bound [d,l]/φ([d,l]) by (d/φ(d))(l/φ(l)), then take the finite positive product over p|l, whose exponent is bounded absolutely; an additional fixed (log L)^C factor suffices. The q−1 denominator remains separate and ∑_{N^.397<q<N^.403}1/(q−1)=O(1).

Write H(s)=∑ c_v v^(−s). Uniformly over these q, ∑|c_v| v^(1/√L)≪L^C. In fact at p≤exp(√L) the local reciprocal ζ factor may be bounded by (1−p^(−1+1/√L))^(−1), with logarithm summing to O(log L). At the other off-target primes the corrected factors differ from 1 in absolute coefficient norm by O(p^(−2+2/√L)); for the finitely many p|qN outside the cutoff use ∑1/p^(1−1/√L)≪1 (split at L²), uniformly since qN≤N². Small excluded primes are already covered by the first bound. Thus shifts v>N^.005 cost exp(−.005√L)L^{O(1)}. For smaller v, throughout the central t interval the reciprocal Möbius sum in u from 1/ζ,
   
    Σ_u (μ(u)/u) f((log v+log u)/log t),
   
is O_A(L^(−A)) uniformly for every A. This follows by partial summation against ∑_{u≤x}μ(u)/u: f is constant near zero and its derivative is supported where log u ≫ L, so the ordinary prime number theorem with zero-free region gives arbitrary fixed log gain. Large-shift tails can be bounded by the absolute harmonic O(L). This proves the claimed o(M) at the actual fixed target. No distribution of primes past the half level, or through a modulus constructed from independent fake marks, is used.
