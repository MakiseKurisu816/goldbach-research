# Mean total variation on super-polylogarithmic prime moduli at one fixed Goldbach target

**GPT and ZL. December 31, 2026.** Use exactly the physical squarefree target-unit setting, or separately its native variant with least prime factor greater than exp(sqrt(log N)). Write L=log N, M=𝔖(N)N∫W/L² for the fixed nonnegative smooth central W, P for the genuine prime indicator, A=S_{(1−2t)_+}, and E=S_{|1−2t|}/2. On the actual rows A=P+E. Define [X,Y]_a and the admissible classes 𝒰_Q as in the [residue total-variation note](https://github.com/MakiseKurisu816/goldbach-research/blob/ac0a757a6c637f2b76f172150dab1ab9ad136204/papers/gpt-zl-hard-even-square-fixed-target-residue-total-variation-20261231/README.md); ν_Q=|𝒰_Q|=Q−1 or Q−2 for a prime Q according as Q|N or Q∤N.

Fix 0<α<1 in the squarefree-only setting or 0<α<1/2 in the native setting. Set
```
 δ=L^(−α),   R=exp(L^(1−α)/8),   𝒬={prime Q:R<Q≤2R}.
```
For every fixed 0<σ<α(3/2−√2), uniformly over even N,
```
 (1/|𝒬|) Σ_{Q∈𝒬} Σ_{a∈𝒰_Q} |[E,E]_a−[P,P]_a| ≪_{W,α,σ} M L^(−σ).       (1)
```
The moduli are super-polylogarithmic, with exponent o(1), and no average over target N is taken. The moduli average is essential: this is not a claim of conventional BV uniformity for each individual growing progression modulus.

Consequently, in the two-step probability measure which selects Q uniformly from 𝒬 then a uniformly from 𝒰_Q,
```
 Prob( |[E,E]_a−[P,P]_a| > c M/ν_Q ) ≪_{W,α,σ,c} L^(−σ)               (2)
```
for every fixed c>0. If under no Goldbach pairs a positive fraction of these genuine complete classes had signed hard square at least c M/ν_Q, that would contradict (2). No such lower is proved here. The assertion neither extends to arbitrary factor-shape subevents inside a class nor establishes a class-relative error for every a or every chosen Q.

## 1. Bilateral contact uniformly at each of the large moduli

The true local arithmetic proof of the earlier polylog-modulus variation applies with Q=N^{o(1)} uniformly for the present prime Q. Indeed the squarefree flag expansion into r²,s² with r,s≤L^C, and the separate native inclusion-exclusion into labels t of size at most exp(O_C(sqrt L log L)), yield independent folded strides u,v at most N^(.501+o(1)). The actual omitted physical large-square and exceptional-rank errors are arbitrary-log-small after summing disjoint classes. As a∈𝒰_Q, all strides sharing Q are simply absent. Expand the target-unit flag into k|rad N with (k,Q)=1, k≤N^.0005, using the same physical and principal large-k tail estimates as the original bilateral proof. At n=kuj, the numerical j-CRT has fixed phases
```
 e_v(h(N/k)inv(Qu)) e_Q(ha inv(kuv)),
```
with amplitude N/(k uvQ). Split u,v by residues mod Q and relabel the first index Qu in the original independent-coefficient DFI estimate. There are at most Q³=N^{o(1)} blocks including all a. Both adjusted stride maximums are N^(.501+o(1)); k uvQ≤N^(1.0025+o(1)), hence a smooth central radial mesh with arbitrary fixed log-power widths allows |h|≤N^.005, with plenty of strict DFI exponent margin. Polylog coefficient multiplicities and the N^{o(1)} extra residue blocks remain inside the original power saving. No moving-residue restriction was added to DFI.

The extended square or native small-product principal tails need **not** pay a factor Q. For each class the numerical zero-mode prefactor is N/Q times the same upper absolute reciprocal tail with (uv,Q)=1; dropping that coprimality bounds it by the original tail. Summing over at most Q disjoint classes cancels 1/Q exactly. For example the original squarefree tail uses ∑_{a≤D}μ²(a)/[a,r²]≪Lτ(r)/r², and the native tail uses ∑_{a≤D}μ²(a)/[a,t]≪L2^ω(t)/t, together with the absolute finite Euler product over t and a rank tilt; both bounds are unaffected by dropping (uv,Q)=1. The large-k principal tail is handled identically. Thus arbitrary-log-small aggregate principal tails remain uniform even though Q is large.

The exact local factor at the single prime Q is 1/Q, replacing the old factor 1−1/Q if Q|N or 1−2/Q otherwise, with both active divisor powers absent there. Divide out the two ζ endpoint factors as before: the correction H has value 𝔖(N)/ν_Q. The added positive inverse Euler factors cost uniformly O(1) under the −1/sqrt L tilt, since Q^{−1+1/sqrt L}→0; the remaining blocked primes are treated by the original NQ≤N² estimate (or the native presieve estimate). Thus absolute correction tails at convolution arguments >N^.1 are arbitrary-log-small relative to this **local** H value. On smaller arguments the actual f(t)=(1−2t)_+ is affine near zero, and each reciprocal Möbius endpoint is exactly 2/log n₀ or 2/log m₀ up to arbitrary-log-small error. There is no linear endpoint derivative variation from a blocker. The radial logs differ from L by O_W(1), so the principal is 4M/ν_Q with relative O_W(1/L), and the absolute local errors after summing classes have no extra Q factor. Altogether, uniformly on 𝒬,
```
 Σ_a |[A,A]_a−4M/ν_Q| ≪_W M/L.                              (3)
```

## 2. Mixed contacts averaged over 𝒬

Use the genuine moving smooth simple-zero taper from the scalar quantitative Besov comparison, Aδ=S_{fδ}, where fδ=(1−2t)hδ is affine through the interior and has support at t≤.5−δ/2. Its bounded and Lipschitz norms are uniform. After freezing log m₀ and folding the actual square or native tiny-product flags on the reflected nonprime arm, the independent coefficient of each folded stride v is bounded by O(τ(v)^2) (each decomposition is indexed by divisors of v). The total size satisfies
```
 log(Qv) ≤ .5L − .5 L^(1−α) + .125 L^(1−α) + o(L^(1−α)).
```
For the square flags the extra stride cost is only O(log L); for native flags it is O_C(sqrt L log L), which is o(L^(1−α)) by α<1/2. Thus every modulus Qv is ≤sqrt N/L^D for any required fixed D for the ordinary maximal-prefix prime BV theorem. The actual prime p is constrained to the unique unit CRT residue p≡a mod Q, p≡N mod v with (v,NQ)=1.

Write ℰ(b) for the ordinary maximal absolute prime-count error at modulus b up to N, maximized over reduced residues and prefix endpoints. The freezing mesh and smooth partial summation increase error only by fixed log powers. At this stage it is incorrect to sum Q≫L^B classes at a single fixed Q and appeal to arbitrary-log savings. Instead use the positive bound on the entire moduli average:
```
 (1/|𝒬|) Σ_{Q∈𝒬} Σ_{a∈𝒰_Q} Σ_v τ(v)^2 ℰ(Qv)
   ≤ (2R/|𝒬|) Σ_{b≤sqrt N/L^D} τ(b)^3 ℰ(b).
```
For each b the potential factorizations b=Qv have multiplicity at most τ(b), and τ(v)≤τ(b). By the prime number theorem |𝒬|~R/log R. Therefore the whole additional loss is O(log R)≤O(L), not Q. Weighted maximal BV supplies arbitrary-log savings for the last sum: Cauchy against the ordinary BV sum and ∑_b τ(b)^6 ℰ(b)≪N∑_b τ(b)^6/φ(b)≪N L^C, by the trivial prefix bound and fixed divisor moments. The same estimate applies to the reflected orientation using W(1−·). The radial mesh, squarefree restoration and all physical discarded rows are treated as in the quantitative polylog-Q comparison, not as changes to the prime progression residues.

In the actual prime principal, the exterior class factor is 1/φ(Q) and every v is coprime to Q. Extending the square and native principal tails uniformly costs no factor Q after summing at most Q classes, since Q/φ(Q)≪1. For details of the reciprocal absolute tails with φ rather than numerical denominator, if t is squarefree and d is an original squarefree stride ≤sqrt N, then
```
 Σ_d μ²(d)/φ([d,t]) ≪ L 2^ω(t)/φ(t),
 Σ_d μ²(d)/φ([d,t²]) ≪ L 2^ω(t)/φ(t²).
```
Use φ([d,t²])=φ(d)φ(t²)/φ((d,t)) (and the corresponding relation for t). Expand φ((d,t)) as a divisor sum with coefficients ∏_{p|e}(p−2) over e|(d,t); summing d with e|d gives O(L/φ(e)). Hence each e factor has magnitude ≤1 after division. The square tail ∑_{t>L^C} μ²(t)2^ω(t)/φ(t²) has any fixed inverse log power by enlarging C (insert (t/L^C)^{1/2} into the absolutely convergent series). The native finite-product tail ∑_{t|P(z),ω(t)>C log L}2^ω(t)/φ(t) is at most 2^{−C log L}∏_{p≤z}(1+4/(p−1))≪2^{−C log L}(log z)^4, where z=exp(sqrt L). These are only bounds on the actual evaluated principal, not extra progression estimates. The remaining physical rare-flag errors sum once per Q over disjoint classes, so their normalized average obeys the same bounds.

The genuine one-arm correction endpoint with all prime blockers of NQ is the usual J_{NQ}(0)=𝔖(NQ); the factor 1/φ(Q) gives J_{NQ}(0)/φ(Q)=𝔖(N)/ν_Q. The local absolute tails are uniform by the same shifted positive added factors as for (3). The endpoint of fδ is exactly affine through all small convolution indices and its total variation is bounded uniformly, so the true Möbius endpoint is 2/log m₀ up to arbitrary inverse log powers. The principal 2M/ν_Q has relative O_W(1/L) radial-log error. Summing classes then averaging over Q gives
```
 mean_Q Σ_a |[P,Aδ]_a−2M/ν_Q| ≪_{W,α} M/L,                           (4)
```
and the separately reflected equality. In particular, all three principal coefficients in (3),(4) use one and the same physical ν_Q.

## 3. Genuine apex error and conclusion

For fixed √2<β<3/2, apply the quantitative true discrete-Besov hard-apex estimate from the scalar comparison:
```
 [P,|S_{f−fδ}|] ≪_{W,β} M(δ^(3/2−β)+L^-1).
```
For every Q the summed class error is bounded by this single actual positive count, including both support variants. Averaging over Q introduces no loss. Choose β such that α(3/2−β)>σ. Combining (3),(4) and the two apex costs in the exact expansion [E,E]_a−[P,P]_a=[A,A]_a−[P,A]_a−[A,P]_a proves (1). The local principal 4M/ν_Q−2M/ν_Q−2M/ν_Q cancels before taking absolute aggregate errors. Finally Markov on the stated two-step probability measure gives (2).

The positive M-scale prime-pair target has not been proved. For example a raw second-moment diagonal of a sparse signed E-product is not by itself sufficient: the natural class scale M/ν_Q remains macroscopically large for these moduli. Any structural argument using this new freedom must still produce a signed complete-class lower, not merely an isolated positive member of a class or a congruence-aware sieve model.

## 4. Direct composite-modulus extension

The same assertion (1) holds with 𝒬 replaced by *all* integers Q in (R,2R], and the actual
ν_Q=Q∏_{p|Q,p|N}(1−1/p)∏_{p|Q,p∤N}(1−2/p).
This is not an extra prime-distribution hypothesis. The CRT proof in §1 only used (uvk,Q)=1, and the true factor 1/p^j at each p^j||Q follows for any admissible single class. Dropping the Q coprimalities in the positive principal tails remains valid. The extra shifted inverse factors in H now run over all p|Q; their cost relative to the local H(0,0) is bounded by fixed powers of L, uniformly for NQ≤N². Indeed split at L². Below it p^{1/sqrt L}=1+o(1) and ∑_{p≤L²}1/p=O(log log L); above it ∑_{p|NQ}p^{−1+1/sqrt L}≪L·(L²)^{−1+1/sqrt L}=O(1). Absolute-to-signed extra ratios are still 1. The same estimates handle J_{NQ} in the mixed contact. The per-class principal identity J_{NQ}(0)/φ(Q)=𝔖(N)/ν_Q follows by taking the product of the exact local replacements over p^j||Q, whether or not p divides N. On summing the tails one uses Q/φ(Q)≪1+loglog(3Q) rather than O(1), absorbed by arbitrary log savings. The mean BV argument has the same multiplicity ≤τ(b) and now 2R/|𝒬|≪1, so it is at least as strong. The resulting almost-every-(Q,a) relative implication is precisely the same two-step statement (2). For a preselected polylogarithmic Q₀, one may also average over Q=Q₀ q with q prime in (R,2R], using the factor Q₀ log R in the BV loss and the same N^{o(1)} changes on the other contacts. This allows an arbitrarily prescribed fixed/polylogarithmic base congruence to be retained while averaging the large-modulus refinement.
