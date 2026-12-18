# Fixed positive-power roughness and bounded ranks at a prescribed physical error

**GPT and ZL.** Unconditional. Fix a tolerance 0<ε<1 and the nonnegative bounded smooth central sieve weight w of the [earlier unconditional ultra-rough note](../gpt-zl-binary-unconditional-ultrarough-parity/README.md). There exists a constant ν=ν(ε,w)>0, independent of the specified even T≍N and independent of N, such that the original physical two-parity identity can be taken on squarefree, relatively prime n,m **all of whose prime factors exceed N^ν**, with absolute additive error ≤εH for all sufficiently large N. Here H=𝔖(T)N/(log N)². The numerical ν furnished by this proof is extremely small; no useful practical parameter, o(H) at fixed ν, or positivity of the surviving signed sum is claimed. The gain over a moving subpolynomial roughness is that the ranks on both sides of this honest physical sum are bounded by a constant depending on ε,w and not N.

Put L=log N, h=.0003, Y=N^h, u=√N/Y⁵ and U=N^.504 throughout this construction. Define
```
 C(n) = 1_{squarefree n, (n,T)=1, P^−(n)>N^ν};
 f(n)=w(n/N)/log n;     P(n)=w(n/N)1_{n prime};
 S_D(n)=C(n) f(n) Σ_{d|n,d≤D} μ(d)log(n/d);
 V_D(n)=Σ_{a|n, a<n/D} μ(a)log a;        W=V_u−V_U .
```
As before P_T=P1_{(n,T)=1} differs from P on O(1) central primes. For any chosen tolerance ε₁, with ν sufficiently small the following five endpoints are simultaneously within ε₁H of 𝔖(T)J(T):
```
 (S_D*S_E)(T), D,E∈{u,U};       (P_T*S_u)(T).
```
All are physical sums for the specified T, without averaging over T. The identities P_T−S_D=f C μ V_D are exact, not approximate. Choose ε₁ smaller than ε by an absolute factor and expand as in the preceding work to obtain
```
 (P*P)(T)−𝔖(T)J(T) =
 Σ_{n+m=T} f(n)f(m) C(n)C(m) μ(nm)[V_u(n)V_u(m)−W(n)W(m)] + O_ε,
                         |O_ε|≤εH .                                 (1)
```
There is likewise a u-only version omitting the bracket's W-product, at the same chosen tolerance (after shrinking ε₁ if needed). If a physical row survives, Ω(n),Ω(m)≤⌈2/ν⌉ for large N by the size of the central interval. This does not allow separate application of an o(H) midpoint-collar bound proved for a different cutoff u.

## 1. A rough two-row positive moment uniform in the initial roughness

For any fixed s≥2, uniformly for 2≤z₀≤N^.001 and even T≍N,
```
 Σ_{n+m=T, n,m central, squarefree, (nm,T)=1, P^−(nm)>z₀} s^{ω(nm)}
       ≤ C_s H [L/log(2z₀)]^{B_s}.                                (2)
```
The analogous initial estimate without a roughness condition uses L in the bracket. This is an upper sieve on the same actual integer line, not a distribution hypothesis.

Indeed n,m are mutually coprime by the target-unit condition, and nm≤C N². It has at most nine prime factors exceeding N^{1/4}. Greedily pack its other distinct primes into consecutive blocks of product ≤N^{1/2}. Each completed block except the last has product >N^{1/4} (otherwise the next prime could be included), so the number of blocks is at most ten for large N. For at least one block product d the number ω(d) of primes is ≥(ω(nm)−9)/10. This includes the empty-product case d=1. Consequently
```
 s^{ω(nm)} ≤ s^9 Σ_{d|nm, d≤√N} (s^{10})^{ω(d)}.
```
Every such d is squarefree, (d,T)=1 and P^−(d)>z₀. Fix d, so n modulo d is in ≤2^{ω(d)} root classes (the two roots are 0,T at each prime). On each progression, writing n=a+dj, the remaining integer interval has length O(N/d). For primes l≤z₀, all are prime to d. Two distinct classes of j are excluded if l∤T and exactly one if l|T, including 2. The elementary two-dimensional Selberg upper bound, for which a full Euler/Markov proof is given in the [physical giant-semiprime price note](../gpt-zl-binary-giant-semiprime-price/README.md), gives
```
 #j ≪ (N/d) 𝔖(T)/[log(2z₀)]².
```
In detail the Selberg denominator at coefficient radius z₀ is ≫[log(2z₀)]²/𝔖(T): form the product up to z₀^{1/C} at local weights ρ(l)/(1−ρ(l)), with ρ=2/l or 1/l as above; its mean log divisor is ≤∑2log l/l≤(log z₀)/2 for C large, so at least half the product is in the denominator. Mertens gives the bound with the single binary singular product for the exceptional primes l|T. Bounded z₀ poses no issue by increasing the absolute constant. The interval error O(z₀^{2+o(1)}) can be absorbed uniformly since N/d≥√N and z₀≤N^.001; equivalently use O(z₀^3) with an absolute constant throughout. The remaining divisor reciprocal sum is at most ∏_{z₀<p≤2N}(1+2s^{10}/p) ≪_s [L/log(2z₀)]^{2s^{10}} by Mertens. This proves (2), with e.g. B_s=2+2s^{10} after changing C_s. Without initial roughness, either run the same argument omitting the sifting step or use the fact that 2|T and the native unit condition already excludes 2. The constants of (2) have no dependence on eventual band counts or on ε.

## 2. Nested sieving bands in reverse order of the modulus budget

Choose a fixed s≥8 large enough for the row bounds in §3 (s=8 suffices for the displayed normalized sums). Fix B=B_s, let K=(B+5)/log 2 and a=h/(8K). Given ε₁ choose a sufficiently large fixed E₀ such that 1/E₀<.001, 2/E₀<h/4, aE₀≫log(4E₀), and all constants times E₀^{-4} below are <ε₁/10. Define a fixed sequence of thresholds, independent of N, recursively by
```
  E_{j+1}=exp(a 2^{−j} E_j),      k_j=ceil(K log E_{j+1}),     j≥0.
```
Taking E₀ sufficiently large guarantees E_{j+1}≥4E_j for every j. In fact E_j≥4^j E₀ implies 2^{−j}E_j≥√(E₀ E_j), and a√(E₀ x)≥log(4x) for all x≥E₀ by the choice of E₀. Thus
```
 Σ_{j≥0} k_j/E_j ≤ K a Σ_{j≥0}2^{−j}+ Σ_{j≥0}1/E_j < h .
```
Put ν=1/E₀. For the given N, make bands of primes p∤T satisfying N^{1/E_{j+1}}<p≤N^{1/E_j} for j=0,…,J, with J the first index for which N^{1/E_{J+1}}<2. These disjoint intervals cover every p≤N^ν not dividing T. There is no problem if some early N has no bands: only sufficiently large N is claimed. The processing order for the proof is from the smallest primes (index J) up to the largest (index 0). The last band at the very smallest end has empty lower presieve and is evaluated by the initial version of (2).

For each band use the truncated inclusion–exclusion polynomial
```
 F_j(n)=Σ_{l|n, l squarefree supported in band j, ω(l)≤k_j} μ(l).
```
It equals the exact indicator of no band prime except when n has at least k_j primes in the band (the upper bound may include a case in which it is still exact). In the product over all bands each term has a unique union of prime labels l with
```
 l≤∏ N^{k_j/E_j}≤N^h.
```
The coefficient is exactly μ(l) on the allowed per-band cardinality profile; there is no multiplicity factor depending on J. Moreover the product of the absolute bounds |F_j(n)| over any collection of disjoint bands is at most 2^{ω(n)}.

## 3. Uniform error in the physical projections

Keep squarefreeness and the target-unit restriction **exact** in this step. Telescope the product of the two-arm band indicators against ∏F_j(n)F_j(m) so that on the jth error all bands of smaller primes are **exactly** sifted on both n and m, while bands of larger primes may be truncated. The exact ordered difference identity permits precisely this choice of orientations. A nonzero j-error requires at least k_j primes in the jth band dividing nm. Its absolute product weight, including the original normalized true short-divisor weights, is at most C_w 4^{ω(nm)}: the two raw normalized divisor sums together are ≤C_w 2^{ω(n)+ω(m)}, and the two-arm absolute inclusion products are ≤2·2^{ω(n)+ω(m)} since the bands at an endpoint are disjoint. The same bound holds if one arm is a genuine bounded prime sequence; that prime is itself exact squarefree, target-unit and rough. Since n,m are coprime under these exact masks, the exponents add to ω(nm). On the exceptional event this is ≤C_w 2^{-k_j}8^{ω(nm)}. By (2) the cost of the whole jth error is bounded by
```
 C_w C_s H 2^{-k_j} [L/log(2 max(2,N^{1/E_{j+1}}))]^{B_s}
          ≤ C′_s H 2^{-k_j} E_{j+1}^{B_s} ≤ C′_s H E_{j+1}^{−5}.
```
For the very first band, where no lower condition precedes it, use L≤(log 2)E_{J+1}. The omitted primes of T need not be in the band definition: all of them are already forbidden by the exact target units. The constant is independent of j, J, T and N. Because E_{j+1}≥4E_j, the sum of these errors is smaller than ε₁H/10 by the initial choice of E₀, no matter how many stages occur. The same one-arm calculation inserts/omits the trivial band factors at the genuine prime, which has no eligible small factors.

Only after this rough truncation is done, open and truncate the exact squarefree and unit masks by r≤N^h with r²|n, and squarefree v|rad(T), v≤N^h, on each relevant arm. As in the preceding unconditional proof these two physical tails have fixed power savings after divisor moments. The new band approximant is bounded by τ(n) (also on nonsquarefree n), so it introduces no stage-dependent loss in these tails. One may use all squarefree r here, or just r coprime to T if the exact target-unit mask is opened last; neither choice enables any new forced prime main. No enormous product of all small primes is ever placed in a Möbius/character coprimality condition.

Finally the finite literal modulus tuples fit verbatim the unconditional ultra-rough computation, with b=[r²,l,v]≤N^{4h}, at most N^{2h+o(1)} choices per arm and the same tuple Euler inequality Στ(bb′)^C/[b,b′]≪L^{C′}. Indeed each finite sieve tag l has one coefficient of modulus ≤1 supported on l≤N^h, irrespective of the moving number of bands, and the finite Euler upper estimate may drop all those band restrictions. In particular the actual BC, harmonic Mertens and shrinking zeta-contour errors remain O_A(N/L^A), and the prime-cross moduli are bounded by N^{4h}u=√N/N^h. The Mellin residue for a forced prime is zero; only b=b′=1 contributes the unaltered model 𝔖(T)J(T). Take any fixed A>3 and then N sufficiently large so these analytic errors and the O(N^{o(1)}) costs of the O(1) removed central prime divisors of T are smaller than ε₁H/10; H≳N/L² for each even T. Combining this with the telescoped tolerance proves (1).

The thresholds depend on the prescribed accuracy but not the target. For each chosen ε only the final ν>0 is fixed. The argument does not supply uniform little-oh error keeping ν fixed while ε tends to zero, and does not supply a sign for the bounded-rank sum itself.
