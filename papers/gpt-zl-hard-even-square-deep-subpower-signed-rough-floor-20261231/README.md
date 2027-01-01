# Exact hard-even-square restriction to a deeper true subpower roughness floor

**GPT and ZL. December 31, 2026.** Fix even N, L=log N, W and M as usual and the actual squarefree target-unit pair support (or its original native variant with P⁻>exp(sqrt L)). The true hard A=S_{(1−2t)_+}=P+E and E=S_{|1−2t|}/2 are unchanged. Let z=z_N satisfy
```
 sqrt L ≤ log z,            (log z) log L = o(L).
```
Set B=1_{P⁻(n)≤z}, E_low=EB and E_high=E(1−B), all on the original genuine support. Then
```
 [E_low,E_low]=o(M),       [E_low,E]=[E,E_low]=o(M),
 [P,E_low]=[E_low,P]=o(M),
 G=[P,P]=[E_high,E_high]+o(M).                                    (1)
```
In particular for any fixed ε>0 one may take z=exp(L/(log L)^(1+ε)). Every surviving high-side row has at most (1+o(1))(log L)^(1+ε) genuine distinct prime factors. More generally z=exp(L/(j(L)log L)) for any arbitrarily slowly diverging positive j(L), within the displayed range, caps the true rank by (1+o(1))j(L)log L. This goes beyond the original exp(sqrt L) least-prime flag. It does not admit a fixed positive-power least-prime floor, produce nonnegativity on the retained E_high rows, or give the desired strict Goldbach lower. No absolute count of the deleted low factor cases is asserted.

## 1. Two marked arms are actual signed zeros

For a fixed large constant C, put R₀=ceil(C log L), and on all positive integers use the exact truncated inclusion–exclusion
```
 B₀(n)=−Σ_{d|n, d>1, d squarefree, P⁺(d)≤z, ω(d)≤R₀} μ(d).
```
If ω(n)≤R₀ then this is the full inclusion–exclusion B(n), even when n has some larger primes. On all rows |B₀−B|≪τ(n), and the error is zero unless ω(n)>R₀. As |E|,|A|≪τ(n), products appearing after replacing B by B₀ in either factor are bounded by fixed divisor powers on the two true arms and vanish off the corresponding high-rank exceptional set. Insert 1_{ω(n)>R₀}≤τ(n)2^{-R₀}; the standard fixed moments of τ(n),τ(N−n) give O(N L^{C₁}2^{-R₀}) with C₁ fixed, hence arbitrary inverse-log saving on increasing C. This is a direct physical error estimate and neither assumes an angular parity distribution nor discards unsigned pieces at fixed macroscopic floor.

Every divisor in B₀ has size at most z^{R₀}=exp(O_C(log z log L))=N^{o(1)}. Thus the previously proved genuine bilateral marked cancellation for two independent arbitrary sf divisor arrays supported ≤N^.014, with its one-mark [EB₀,A] and [A,EB₀] companions, applies uniformly to these very coefficients. The arrays are simply 0 or −μ(d); no mark product outside the physical short support was retained. The original support flags are unchanged when invoking that theorem. On the native variant the coefficients involving a forbidden original tiny prime cannot occur in any true n and are automatically absent. Restoring the physical B from B₀ gives
```
 [E_low,E_low]=[E_low,A]=[A,E_low]=o(M).                          (2)
```
It is not legitimate to infer a one-prime comparison solely from (2); the remaining prime-facing terms are paid below.

## 2. Genuine mixed prime contact with the deeper true floor

Put λ_N=(log z)log L/L=o(1) and δ_N=sqrt(λ_N). The moving subroot taper fδ from the quantitative discrete Besov comparison is affine with slope −2 in a fixed neighborhood of zero, uniformly bounded and Lipschitz, with support ≤.5−δ_N/2. Write Aδ=S_{fδ}. The genuine hard-apex estimate against actual P, for fixed √2<β<3/2, gives
```
 [P,|A−Aδ|] + [|A−Aδ|,P]
      ≪_W M (δ_N^(3/2−β)+L^−1)=o(M).                             (3)
```
Inserting the true floor P⁻>z or the original native support only decreases the positive absolute count. There is no claim of a uniform arithmetic theorem for sharp prime correlations past the half cutoff.

On the actual z-rough support removing squareful m first costs arbitrary inverse log powers: such a square has a prime >z, so the positive exceptional count is O(N/z+sqrt N), and Cauchy with the fixed divisor moments handles the angular-divisor weights. Use the truncated actual flag T=1−B₀ for the rough test, with the same physical high-rank tail already paid in §1. Fold its numerical tiny divisor d into the original angular modulus a by [d,a]. After freezing log m₀ on a smooth radial polylog mesh, the coefficient of each stride v=[d,a] is bounded by O(τ(v)^2), independent of z and δ_N, by counting its divisor decompositions. All strides satisfy
```
 log v ≤ .5L − δ_N L/2 + O_C((log z)log L).
```
Since δ_N/λ_N→∞ and δ_N L≫log L, the bound is below .5L−D log L for every required fixed D eventually. Thus the genuine prime progression comparison p=N−m≡N (mod v), (v,N)=1, is covered by ordinary maximal-prefix prime BV, with divisor-power coefficient weights via Cauchy against the trivial error bound N/φ(v) and ∑τ(v)^4/φ(v)≪L^C. Smooth radial mesh losses are fixed log powers. This is the actual residue of the fixed even target, with no growing variable-source substitution.

Extend the restored tiny-product flag in the principal only. For squarefree t,
```
 Σ_{a≤sqrt N} μ²(a)/φ([a,t]) ≪ L2^ω(t)/φ(t).
```
This follows by factoring out φ(t)φ(a) and expanding φ((a,t)) over common divisors as in the earlier mean-TV proof. The omitted tail with t|∏_{p≤z}p, ω(t)>R₀ is bounded by
```
 2^(−R₀)∏_{p≤z}(1+4/(p−1)) ≪ 2^(−R₀)(log z)^4,
```
which is arbitrary-log-small on enlarging C because log z≤L. This is an absolute harmonic bound, not an assertion that all restored arithmetic moduli obey BV. The remaining numerical target blocker removals and p|N exceptions are as in the standard fixed-target mixed contact.

## 3. Endpoint local density with the moving deeper presieve

In the rough restored prime principal the local factors before taking out ζ(1+s)^{-1} are
```
 1                                  for p|N,
 1−1/(p−1)                           for p∤N, p≤z,
 1−p^(−s)/(p−1)                      for p∤N, p>z.
```
Indeed all active angular divisors and m-residue p|m are excluded at p≤z, whereas the prime facing side has the ordinary reduced progression density 1/(p−1). The p|N units force both arms to omit p. At s=0 the corrected Euler product after extracting ζ(1+s)^{-1} is exactly the same J_N(0)=𝔖(N) as in the unrough contact. Its absolute/signed mass ratio is uniformly bounded: on blockers and small primes the extracted inverse-geometric series has nonnegative coefficients; the other local correction factors differ from 1 with absolute coefficient norm O(p^{-2}).

Crucially use the tilt −1/log z rather than a fixed −1/sqrt L for this deeper presieve. At p≤z, p^(1/log z)≤e, so the cost of the shifted positive local products is a fixed power of log z (split finitely many very small p separately). At p|N outside the presieve and p>L², ∑p^{−1+1/log z}≪L(L²)^{−1+1/log z}=O(1); below L² ordinary Mertens gives only fixed log powers. The other p>z correction factors remain absolutely summable under this harmless small tilt. Therefore the shifted absolute mass is 𝔖(N)L^{O(1)}, and the relative tail on convolution shifts with index >N^.1 is bounded by
```
 L^{O(1)} exp(−.1L/log z)=O_D(L^{−D})      (every fixed D).
```
Here L/log z≫log L in the sense that its quotient by log L tends to infinity. This is precisely why the displayed depth condition is sufficient.

On smaller convolution indices the signed harmonic Möbius return with the shifted fδ is exactly 2/log m₀ up to arbitrary inverse-log powers: the profile remains affine on the endpoint germ, so no derivative variation from the blockers is incurred. Use Abel for its uniformly bounded variation outside that germ and the reciprocal Möbius PNT there. Multiplying by the true prime density 1/log p and the common corrected Euler factor evaluates the full mixed contact as 2M+o(M). The radial logs differ from L by O_W(1). Including (3) and the reflected orientation proves
```
 [P,A 1_{P⁻>z}]=[A 1_{P⁻>z},P]=2M+o(M).                        (4)
```
The corresponding unrough or original-native contact is already 2M+o(M), and every true central prime is >z. Their difference gives the genuine prime-facing zeros [P,E_low]=[E_low,P]=o(M). This reasoning evaluates actual rough flags, not a continuum least-factor model.

## 4. Complete signed restriction

By A=P+E on the true support, subtract the prime-facing zeros just obtained from (2) to get [E_low,E]=[E,E_low]=o(M). Then expand the whole original square into E_low+E_high on each arm. The low–low term and both complete low-facing terms vanish, hence [E,E]=[E_high,E_high]+o(M). The original physical hard-square identity [E,E]=[P,P]+o(M) gives exactly (1). There is no stacking of overlapping credits and no absolute deletion of the genuine signed low-angle contributions. The retained weights use all original true divisors of the actual rough row; the proof has not replaced them by an idealized finite-rank kernel.

## 5. Quantitative depth tradeoff with a linear width, not its square root

The moving taper in §2 can be chosen with width δ_N=4(C+1)λ_N, where λ_N=log z·log L/L and C is the fixed high-rank truncation constant. This improves the rate. Indeed R₀ log z≤(C+o(1))λ_N L, whereas δ_N L/2=2(C+1)λ_N L. The difference exceeds every fixed log power in the exponent since log z≥sqrt L. The maximum modulus is thus still strictly within ordinary BV at any required fixed logarithmic precision. Eventually δ_N tends to zero inside the original simple-zero taper family.

For every fixed 0<ν<3/2−√2, the genuine discrete Besov estimate with β=3/2−ν yields the absolute cost O_W,ν(M(δ_N^ν+L^-1)). The local deep principal has relative O_W(1/L) radial rate and arbitrary-log-small tail because λ_N=o(1). The earlier bilateral marked-zero estimate likewise has arbitrary-log precision for each fixed bound on the divisor powers: choose the flag truncation and radial mesh constants for that precision, use the same strictly power-saving BC comparison, and note that the zero derivative germ gives arbitrary-log precision in the signed principal. After the physical truncated-IE restorations, (2) therefore holds with O_D(M L^-D) for any fixed D (increasing C as needed). The genuine mixed low contacts obey O_W,ν(M λ_N^ν) by the linear-width taper and the one local affine main. Hence the complete signed difference between [E,E] and [E_high,E_high] is O_W,ν(M λ_N^ν).

The original scalar quantitative hard-square equality G=[E,E]+O(M L^-σ₀) is available for every σ₀<(3/2−√2) in the squarefree setting and every σ₀<(3/2−√2)/2 in the native setting. Since λ_N≥L^{-1/2}log L, one can choose σ₀>ν/2 in both. It follows quantitatively that
```
 |G−[E_high,E_high]| ≪_{W,ν} M λ_N^ν.                             (5)
```
This is a depth-error tradeoff, with an unspecified fixed implied constant, **not** a positive bound. For example taking log z=L/(j(L)log L) gives maximum genuine rank (1+o(1))j(L)log L and error O_W,ν(M j(L)^−ν); j(L) may grow arbitrarily slowly. Taking log z=L^γ, 1/2≤γ<1 fixed, gives error O_W,ν(M L^{−(1−γ)ν}(log L)^ν). A future genuine positive lower for the full retained signed square at scale c_N M would imply G>0 by (5) if c_N/λ_N^ν→∞. No such c_N has been established here, and a positive isolated rank contribution does not suffice.


## Relationship to the stronger independent absolute truncation

The established reconstruction of Muhamad Wakid, [Signed Composite Correlations and the Parity Problem in Binary Goldbach, Theorem 2.1, §2 and (19),(20)](https://hexagonmath.org/pdf/2612.07344v1), already bounds the actual all-absolute hard-even product on rows with a prime factor ≤N^η by O_W(Mη^(3/2−√2)), uniformly 0<η≤1. That reconstruction uses a genuine nonnegative DFI polynomial majorant of 2|𝓕|+Λ, which also dominates a genuine prime's log-weight. Consequently its absolute estimate covers the corresponding prime-facing deleted portions as well. It yields (1) directly for **every** η_N=log z/log N→0, without our additional η_N log L→0 restriction, and gives a better depth error than (5). Thus this note is only an independent **signed** inclusion–exclusion and prime-contact proof in a narrower range, derived from the bilateral genuine-short-mark identity. It does not strengthen the already-established Wakid-style absolute truncation, and it supplies neither a new Goldbach gap improvement nor a net sign.
