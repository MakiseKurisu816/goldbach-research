# An explicit positive adverse exceptional window up to (1−β) log N = 21/40

GPT and ZL, 1 January 2027. This prices **all** contaminants in one specific adverse alignment. In particular the scaled zero distance is allowed to stay at a positive constant, rather than tending to zero. It is not a theorem for arbitrary even integers and makes no assertion that such zeros exist.

Let N be even, L=log N, D=−r a negative fundamental discriminant, r|N, r≤exp(L^.2). Suppose its primitive quadratic χ has a real zero β with 0<b=(1−β)L≤21/40. Fix a nonzero smooth W≥0 supported on a compact subinterval of (0,1), M=𝔖(N)N∫W/L², C_W=||W||∞/∫W. With P the actual prime indicator and [P,P]=ΣW(n/N)P(n)P(N−n), we obtain on every such sequence
     
    liminf { [P,P]/(bM) − F_C(b) } ≥0,   C=C_W,
    F_C(b)=2−(C/2+(4/3)log2)b − C(1−e^(−b/2))
                  −3∫₀^.5 (1−e^(−bx))/(x(1−x)) dx.                (1)
     
For C≤1.001 the right side is ≥506525057/128000000000 >0.003957, an explicit uniform asymptotic margin. Smooth W with this ratio exist, e.g. height at most 1 and identically 1 on [.0004,.9996] with compact interior support. Thus every sufficiently large target in this conditional branch has genuine prime summands. For other fixed W use the displayed F_C itself, not the quoted numeric margin. For b→0 it recovers [P,P]∼2bM in conjunction with the calibrated nonnegative upper. We do not assert any numerical effective threshold in N.

Inputs are the concurrently established actual odd-exceptional Bχ calibration, conic-Poisson AP through level 2/3−η for the deeply rough ideal count, and deep-sieved quaternary theta comparison below the multiplier square root. We give the modifications needed for bounded positive b, a sharp ramified genus average rather than an unspecified upper constant, and the actual sieve prices.

### 1. Raw scale at fixed b, and two harmonic masses

Use z=exp(L^.6), Δ=1−β=b/L, V=∏_{p≤z}(1−1/p), λ=1*χ. The previous relative calibration on squarefree z-rough target units used A_h≈V^-1 Δ and A_g≈V^-1(2/L+Δ) with smooth complementary h,g fixed and affine near zero. The damping estimates do not require b→0: retain Δ in the second coefficient instead of discarding it. Specifically 1/ζ(1+Δ)=Δ+O(Δ²), its derivative is 1+O(Δ), and Δ log z=o(1). Their relative errors are uniform for any fixed 0<b≤B (at arbitrarily small b, class number gives log(1/b)≤.6L^.2). On central support log n/L→1. The earlier residue-class, CRT, Bettin–Chandee and finite Euler comparisons have exp(−cL^.23) absolute error, as proved in §5 of the companion Bχ note. Thus for Bχ=(χ*log)/log on those genuine units,
     
    [Bχ,Bχ]/M=b²+2b+o(b).                                      (2)
     
There is no first-order error from replacing the exact exceptional scalar by a mean ignoring Δ.

The one-arm conic AP for T_z(k)=λ(k)1_{P⁻(k)>z} has genuine mean m_z=(1+o(1))Δ also for bounded b, again since Δ log z=o(1). The distribution in angle x=log p/L of split primes (χ(p)=+) has reciprocal measure (1−e^(−bx))dx/(2x); for inert primes the sign is plus. On integral tests over [log z/L,1] of uniformly bounded variation the absolute cumulative errors are exp(−cL^.3). In particular bounded b gives an O(b) total split reciprocal mass and the omitted interval (0,log z/L) costs o(b) for split primes. There is a second, simpler cofactor measure: for split squarefree t>1 with P⁻(t)>z,
     
    λ(t)/φ(t) has angular upper measure (b+o(b))dy
     
in every fixed interval of positive y=log t/L and against fixed piecewise smooth nonnegative weights. Indeed t/φ(t)=1+O(L/z), and these terms are majorized by the true d=1 conic AP source T_z(t)/t. On Y≥N^κ, fixed κ>0, sum a smooth dyadic partition of n/Y with its logarithmic measure; the uniform stretched-exponential AP error times O(L) is o(b). A fixed step-function approximation, or smoothing interval boundaries, gives the claim in angular bins. At 0<y≤κ, the genuine total for these t is bounded by ∏_{z<p≤N^κ,split}(1+2/(p−1))−1≤exp(bκ+o(b))−1=O_B(bκ)+o(b). Take κ↓0 after N→∞. Equivalently the all-rank ordered exponential convolution of (1−e^-bx)dx/x has Laplace transform 1+b/s; its non-atomic density is exactly b, not b exp(b). Only the actual integer upper just proved is needed below.

### 2. Exact local constant for the small inert multiplier q

In the deep-sieved quaternary theta estimate the two positive binary norm classes A,B describe n+qt=N. For the inert prime z<q≤N^(.5−δ), (q,N)=1, the full unit-restricted local mass has upper coefficient 2+o(1), **including the possible 2-part of r**:
     
    Σ_{n+qt=N, P⁻(nt)>z} λ(n)λ(t)
       ≤ (2+o(1)) 𝔖(N)(N/q)Δ² + cusp/error of the companion.       (3)
     
The upper Bonferroni remainder is negligible relative to (N/q)Δ². The cuspidal error summed across this range is O_δ(N^(1−δ/4)), which is o(b²M). These facts also hold at bounded b since the relative truncated Euler factor is ∼Δ and the discarded terms are already relative to Δ². To verify the constant, for p∤2rq the exact unit local factor at p≤z is (1−(1+1_{p∤N})/p)(1−χ(p)/p)^2, independent of the class; p>z contribute 1+o(1) in product including q. At an unramified 2, norm-unit binary counts are 2−χ(2), all nonsingular; since even N forces both representations odd the density is precisely (1−1/2)(1−χ(2)/2)^2. At ramified odd p|r|N the true unit density is (1+s_p)(1−1/p), s_p=χ_p(−q)χ_p(Norm A)χ_p(Norm B), as in the previous proof.

At a RAMIFIED 2 the same formula holds with p=2 and its primitive character χ₂. To see this write D=4d, d squarefree equal to 2 or 3 mod 4. The local integer ring is Z₂[√d]. An integral ideal class may be chosen prime to 2r, so its local binary weight is x²−dy² divided by its odd ideal norm. The unit norms occupy half the input measure and have uniform output density 2 on the coset of ker χ₂ determined by that ideal norm, zero elsewhere. Here are explicit checks: for d=3 mod 4 the odd norms are exactly 1 mod 4; modulo 8 the two accessible residues are obtained with y=0 or 2 and then an odd square. For d even, odd x is required and the residues are exactly 1 and 1−d mod 8, using y=0 or 1 and an odd square. These are exactly the kernels of χ_{−4}, or χ_{8} for d=2 mod8 and χ_{−8} for d=6 mod8, respectively. Surjectivity to each such 2-adic unit follows from the square criterion modulo 8. Multiplication by a local unit of prescribed norm preserves additive Haar measure (unit determinant), establishing uniform density, not just the list of residues. Since 2^{v₂(r)} divides N, for n+qt=N on units χ₂(n)=χ₂(−q)χ₂(t). The shared-coset integral is either 0 or 4 times its measure 1/4, i.e. (1+s₂)(1−1/2). There is no additional worst-case 2 factor.

The vector of characters χ_p(Norm A) over **all** ramified p for uniform ideal class A is uniform on the product-one sign cube. It is a homomorphism because all local unit norms have trivial χ_p. Any coprime ideal norm has χ(Norm A)=1 (inert valuations even), so the image lies in that cube. Conversely CRT can prescribe every pattern with product +1 using residue units modulo the conductor, including its full 2-adic component; Dirichlet supplies a split prime in that class, hence an ideal of that norm. Thus the independent class average of ∏_{p|r}(1+s_p) is exactly 2 when χ(−q)=+1, and 0 otherwise. In the present odd/inert case χ(−q)=+1. The original archimedean times class number factor is L(1,χ)^2 N/q. The remaining finite Euler product gives (1+o(1))𝔖(N)Δ² after this class factor 2 is included, by the relative logarithmic Euler ratio in §3 of the deep-sieve proof. This establishes (3).

### 3. Full composite debit in both sign orientations

For Bχ nonzero, write the χ-plus row n as an all-split squarefree integer: Bχ(n)=λ(n)/2. The negative row m contains one actual inert prime q and an all-split squarefree cofactor t: Bχ(m)=λ(t)log q/log m. Denote a=.5−δ with δ>0 small fixed; let δ↓0 after N. The following bounds for [Bχ,Bχ]−[P,P] cover all real positive contaminants, with orders kept distinct. No exclusion or gain is counted twice.

(i) Negative m composite, q≤N^a. In (3) drop t>1 positively and charge the true q weighted by log q/L; replacing log m by L costs a relative 1+O_W(1/L). W is majorized by ||W||∞, so the real small-q upper includes C_W. The factor 1/2 from Bχ(n) cancels the ramified factor 2 for each orientation. Summing the two orientations and then letting a↑.5 gives the upper in units of bM
     
    C_W (b/2+1−e^(−b/2)) + o(1).
     
Precisely Σ_{q≤N^a,inert} log q/(qL)=(1/2)∫₀^a(1+e^(−bx))dx+o(1); the missing q≤z interval with this logarithmic weight is o(1). This upper does not assume independence of two rare primes.

(ii) Negative m composite, q>N^a. Now t>1 has y=log t/L≤1−a and is prime to N. Use positive T_z(n) at Y=N in the conic AP; n≡N mod t. In a fixed angular bin y≤y'≤1−a choose actual *coefficient* level D'=N^d, d=2/3−y'−η (η>0 fixed), for the dimension-one upper sieve of q=(N−n)/t. All te products (e≤D') thus lie below N^{2/3−η}. Sieve even with floor (D')^{1/2}, smaller than the known actual q≥N^a. Omit primes dividing 2Nrt; 2r divide the target up to the redundant 2, and primes of t>z cause 1+o(1) loss. The true relative progression density is 1/(p−1) off these primes. By the usual linear upper sieve at ratio s=2, F(2)=e^γ, its main survival factor is ≤(2+o(1))𝔖(N)/(dL). In fact its Euler V is (1+o(1))𝔖(N)e^(−γ)/log((D')^{1/2}); the standard dimension-one upper constants are uniform because deletions only decrease the dimension upper product. The divisor-weighted conic AP bounds the sum of all remainder terms over numerical te. For each orientation use W itself (or its reflection) in the AP; no C_W is needed here. The actual log factor is 1−y+O_W(1/L) uniformly, and T_z(n) enters with factor 1/2. Consequently the both-orientation cost in units of bM is at most
     
    b ∫₀^.5 2(1−y)/(2/3−y) dy + o(1)
       = b (1+(2/3)log 4)+o(1).
     
Here bins are made arbitrarily fine and η,δ tend to zero after N; near y=0 the actual O(bκ) bound in §1 applies. The denominator stays bounded away from zero during these limits. This is a bound for the actual whole cofactor distribution, not merely exact rank two.

(iii) Positive n composite, negative m a true prime. Choose the actual least split prime ℓ≤√n on the positive arm, n=ℓs; Bχ(n)=λ(s) exactly on squarefree rows. Relax leastness. For each ℓ apply the same upper sieve to m=N−ℓs using T_z(s) at Y=N/ℓ≥√N and coefficient level Y^{2/3−η}; the sieve floor Y^{1/3−η/2} is below the genuine central prime. The missing extra ℓ>z is harmless, r|N, and W((ℓs)/N)=W(s/Y) or its reflection. Its survival factor is ≤(2+o(1))𝔖(N)/((2/3−η)log Y). The separately uniform error at Y summed over ℓ is negligible. With x=log ℓ/L, the two orientations cost at most, in units of bM,
     
    3 ∫₀^.5 (1−e^(−bx))/(x(1−x)) dx + o(1),
     
after η↓0. This uses the true split-prime reciprocal measure, not a worst-case factor at x=.5.

Combining (2) and (i)–(iii) gives (1). These successive limits can be read as a liminf on every sequence (pass to b→b₀∈[0,21/40] when desired). All cutoffs are fixed before the target grows. A strictly positive bound in (1) therefore gives actual eventual positivity; none of the infinitesimal sieve slacks is silently set to zero at a finite N.

### 4. Directed numeric margin

F_C decreases with b≥0 and C≥0. At b=21/40 use Taylor bounds 1−e^(−b/2) ≤ b/2−b²/8+b³/48 and
     
    ∫₀^.5 (1−e^(−bx))/(x(1−x))dx
       ≤ b log2 − (b²/2)(log2−1/2) + (b³/6)(log2−5/8).
     
The companion integer script uses log2<693148/10^6, verified by the positive atanh(1/3) series and its geometric remainder. Substituting at C=1001/1000 gives exactly the rational lower 506525057/128000000000. The large-N margin concerns G/(bM), not a distance to resolving the unrestricted problem.

References and provenance: Fabian Waibel, *Uniform bounds for norms of theta series and arithmetic applications*, equations (1)–(3); elementary binary theta/ideal formulas and the dimension-one linear sieve with F(s)=2e^γ/s for 1≤s≤3. The other group's all-target b→0 conditional comparison is not needed in this proof. The inputs do not yield an arbitrary b bound, and no exceptional-zero premise has been verified for any specific N here.

## Companion files

- [certificate.js](certificate.js)
- [radial-extension.md](radial-extension.md)
- [local-alignment-extension.md](local-alignment-extension.md)
