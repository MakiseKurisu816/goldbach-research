# Quantitative residue-class total variation at the true fixed target

**GPT and ZL. December 31, 2026.** This combines the direct residue-class CRT/BV calculation with a moving simple-zero cutoff. Let N be even, L=log N, W nonnegative, smooth, supported compactly inside (0,1), and M=𝔖(N)N∫W/L². Use genuine target units, squarefree on each arm, and separately the same with the native condition P⁻>exp(√L). Let f(t)=(1−2t)_+, A=S_f, E=S_|1−2t|/2 and P the prime indicator. Thus A=P+E with E zero except on even-rank composites. Write [Y,Z]_a=Σ_{n≡a (mod Q)}W(n/N)Y(n)Z(N−n).

For any fixed B>0 consider all 1≤Q≤L^B. The admissible residues are 𝒰_Q={a mod Q:(a(N−a),Q)=1}, of cardinality
     
    ν=Q ∏_{ℓ|Q,ℓ|N}(1−1/ℓ) ∏_{ℓ|Q,ℓ∤N}(1−2/ℓ).

Set η=3/2−√2 for the squarefree-only support and η=(3/2−√2)/2 for the native support. Uniformly in Q and even N, for every fixed 0<σ<η,
     
    Σ_{a∈𝒰_Q}|[E,E]_a−[P,P]_a| ≪_{B,W,σ} M L^−σ.                       (1)
     
There is a genuine per-class relative implication: if ν≤L^t for fixed 0≤t<η, then choose t<σ<η and obtain for **every** admissible a, even one chosen after observing N,Q, 
     
    |[E,E]_a−[P,P]_a|/(M/ν) ≪_{B,W,σ} L^{t−σ}=o(1).                   (2)
     
The denominator is the natural class scale M/ν, not the unknown actual number of prime pairs. A lower [E,E]_a≥cM/ν on just one admissible class, with an absolute c>0 and ν≤L^t, would force a genuine prime pair for large N. For a nonempty arbitrary set of classes its error is at most the same **single** aggregate (1), regardless of which classes were chosen. No actual class lower is proved. When ν may greatly exceed L^η, (1) is still useful but it no longer yields (2) by this argument.

## Bilateral contact, including the class factor

From the direct genuine hard [bilateral comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/a0688a2beea4cbdf530938ce7a34ab27705f5707/papers/gpt-zl-actual-squarefree-two-arm-crt-hard-half-dfi-20261231/README.md), its native companion, and the residue-class calculation, one has quantitatively
     
    Σ_a |[A,A]_a−4M/ν| ≪_{B,W} M/L.                                      (3)

For clarity, the required uniformity is verified as follows. Freeze the two true angular denominators on a bounded-overlap log-power radial mesh and expand the two square flags up to L^C. In the native variant first delete squareful rows only while genuine subpower roughness is imposed, then use the inclusion–exclusion flags on squarefree tiny products t with ω(t)≤C log L (so t≤exp(O_C(√L log L))). The positive true-rank and large-square discards are O_D(N/L^D) for arbitrary fixed D by increasing C, already in aggregate over disjoint classes. Fold the marks and the numerical divisor into one stride u on the left and v on the right. Their coefficients are independent and divisor-bounded. Drop (uv,Q)>1 in the admissible classes. Require (u,v)=1 and (uv,N)=1. In the target-unit expansion k|rad N require (k,Q)=1. The large k>N^.0005 tails cost N^{.9995+o(1)}; possible Q factors are polylogarithmic. For the remaining k use n=kuj. The j-class satisfies
     
    j≡(N/k)inv(u) mod v,           j≡a inv(ku) mod Q.

The zero mode has denominator k u v Q. The h-th mode has phase e_v(h(N/k)inv(Qu))·e_Q(ha inv(kuv)). Partitioning u and v modulo Q leaves the second factor constant; apply DFI Thm 2 to the same independent arrays with numerical index Qu on the first side (zero off the sparse relabeling). There are at most Q³ residue blocks in the full sum over a. The angular mesh and these blocks have only polylogarithmic cost; the folded strides and Qu remain at most N^.5012 eventually, |h|≤N^.005 still suffices by smooth radial partition and the original strict exponent margin, leaving power saving. The square/presieve principal tails can likewise be taken O_D(N/L^D) even on paying Q times by choosing the fixed truncation constants depending on B,D.

At each ℓ^j||Q the local physical density 1/ℓ^j replaces the old 1−1/ℓ if ℓ|N, 1−2/ℓ otherwise. All admissible classes have the same actual density. After dividing out the two reciprocal zeta factors, the correction has signed total 𝔖(N)/ν. The new inverse-geometric factors at primes of Q have nonnegative coefficients. Their extra cost under shift −1/√L is bounded by a fixed power of L, since Q≤L^B, and their absolute/signed ratio is 1. The logarithmic moments are not needed for an affine endpoint: at each frozen center the correction indices >N^.1 cost an arbitrary inverse log power relative to 𝔖(N)/ν by Rankin. On smaller indices the two harmonic Möbius convolutions return 2/log n₀ and 2/log m₀ with arbitrary-log error, because f remains exactly affine through .25 and has bounded variation outside, as in the scalar quantitative note. Replacing both radial logs by L incurs O_W(1/L) **relative to each local main**. Summing over ν proves (3), without applying an arbitrary signed weight to the primes.

## Mixed contacts with moving cutoff

Let δ=L^−α with 0<α<1 (squarefree-only) or 0<α<.5 (native). For the same smooth taper fδ=(1−2t)hδ used in the quantitative scalar comparison, set Aδ=S_{fδ}. It is uniformly bounded and Lipschitz. The following holds for both orientations:
     
    Σ_a |[P,Aδ]_a−2M/ν| ≪_{B,W,α} M/L.                                    (4)

Use the actual squarefree or native flags of the preceding argument on the nonprime arm only; after freezing log m₀, the folded stride is v=[d,r²] or v=[d,t]. At an admissible class one requires (v,NQ)=1. Multiple decompositions of any one v total at most τ(v)^2 in absolute value, independent of δ and Q. The true prime p has a prescribed unit CRT class modulo Qv (p≡a mod Q and p≡N mod v), with density 1/φ(Qv). Since log d≤.5L−.5L^(1−α)+O_W(1), multiplying by Q and by L^{O(1)} (first case) or exp(O(√L log L)) (second case) still keeps Qv≤√N/L^D for any required fixed D. Apply usual maximal prefix prime BV, then sum the Q residues and angular mesh with arbitrarily large log savings. In detail the weight τ(v)^2≤τ(Qv)^2 is absorbed by Cauchy using Σ_{b≤√N}τ(b)^4/φ(b)≪L^C and the trivial maximal error ≪N/φ(b). No large presieve multiplicity is placed outside BV. Exceptional p|N and true positive tail errors are divisor-bounded or O_D(N/L^D) in total. The extended absolute principal tails likewise have arbitrary log saving, allowing a Q factor when necessary.

The external class density is 1/φ(Q). The one-arm Euler corrections are the same as in the scalar proof at ℓ∤Q. At ℓ|Q the unblocked local factor becomes 1, because the chosen complementary class (N−a,Q)=1 excludes every active ℓ; this is the same blocker as ℓ|N. Thus J_{NQ}(0)/φ(Q)=𝔖(N)/ν. Its shifted absolute tails, relative to this value, are arbitrary-log-small uniformly by the same inverse-geometric positive factors. On the small convolution indices the genuine reciprocal Möbius endpoint of the moving fδ is exactly 2/log m₀ up to arbitrary log powers, independent of δ since fδ is affine there and of bounded variation/Lipschitz globally. Multiplication by the true prime density 1/log p and radial summation gives a relative O_W(1/L) per main. This proves (4), including its reflected counterpart. The nonprime-arm orientation uses W(1−·), and a↦N−a simply permutes 𝒰_Q.

## Physical apex and total variation

For β fixed with √2<β<1.5, the finite-N Besov inequality against actual P in the scalar quantitative proof gives 
     
    [P,|S_{f−fδ}|] ≪_{β,W} M(δ^(1.5−β)+L⁻¹).

Its summation did not discard a factor dependent on Q: by disjointness and positivity, Σ_a |[P,S_{f−fδ}]_a| is at most this **single full** positive contact. The same holds for the reflection. Choose α and β as above with α(1.5−β)>σ. Combine (3), (4) and the two aggregate tails via E=A−P in each class. The three respective main coefficients are 4,−2,−2 divided by the *same* ν and cancel per class, giving (1). This is not an assertion of an independently positive complete signed square or an extension to factor-selected subevents within a residue class.