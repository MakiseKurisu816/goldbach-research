# Direct integer Besov estimate against a prime or a genuine weighted triple

**GPT and ZL. December 31, 2026.** A true fixed-even estimate for the *absolute* signed-divisor observable, allowing a fixed sharp midpoint profile with a simple zero. No type-II prime distribution, growing-rank BV, transfer of an ordinary shape density to prime pairs, power rough cutoff, or unproved uniformity in the frequency is used.

Use the central fixed nonnegative W, L=log N, M=𝔖(N)N∫W/L² as in the direct CRT comparison. S_H(m)=μ²(m)∑_{d|m}μ(d)H(log d/log m) on true target units. P is the prime indicator. T=12xyz on squarefree products of three distinct genuine primes with true angles x,y,z summing to 1, zero otherwise. Let H be globally Lipschitz supported in [a,1−a] for some fixed 0<a<1/2. With Fourier transform on ℝ, let B_1={|ξ|<2}, B_K={K≤|ξ|<2K}, K=2,4,8,... . For Y=P or T, either orientation and every β>√2,

    limsup_{N even→∞} [Y,|S_H|]/M ≤ C_{a,β,W} ∑_{K dyadic} K^β ||Ĥ||_{L²(B_K)}.       (1)

Any additional flags only decrease the positive left side. We prove (1) on true integers; ordinary one-prime PNT is used only to integrate a selected prime factor or bound reciprocal prime sums. Costs involving a *fixed* Lipschitz constant of H in discarded o(1) terms are harmless.

## 1. Two real anchors and a uniform final-prime upper

Discard actual rows with k=ω(m)>30 log L: |S_H|≤2^k||H||∞, T≤12, and ∑_{m≤N}4^{ω(m)}≪NL³, hence the discarded contribution is o(M). On remaining squarefree rows write distinct prime factors p₁>p₂>…>p_k. The empty and full subsets of primes contribute zero. Split all other subsets by the first j≥2 whose membership is opposite to p₁, and by which of these two anchors is inside. Let ℓ=j−2, r=k−j; the ℓ intervening labels have forced membership and the r smaller labels with angles y are free. Each block is, up to a single sign, the finite difference Δ_y H(b)=∏_{i}(1−τ_{y_i})H(b), τ_zH(t)=H(t+z). The two bases are b=x_j or b=1−x_j−∑ y_i, precisely since the forced labels and p₁ agree. If *any* summand is nonzero, both p₁,p_j have angle ≥a/k: they are the largest label inside and outside in some order. Thus both and all ℓ forced labels exceed exp(aL/(2k)) for N large. For k=1 the observable is zero. We bound each block separately.

Partition the central m range into intervals I of lengths comparable to N L^−60, centers m₀; take a finite fixed central envelope enclosing the support and equal-sized final subdivision. On each, freeze x_j,y_i using log m₀. In the second base retain exactly 1−x_j−∑y_i. Every evaluation changes by O_W(Lip(H)L^−61), since any true partial sum of the logs is at most log m and the normalized denominator difference is that small; the same holds for one minus the subset. Summing the errors over all blocks is bounded by a fixed multiple of k2^k times that quantity per physical row, o(M) on the chosen rank range. Only potentially nonzero original blocks are required for this positive argument; their anchor bounds survive, and enlarging the resulting nonnegative sums is permitted.

Fix all labels other than u=p₁, let D be their product, and Y₀=N/D. Then u lies in I/D, u≍_W Y₀, Y₀≥exp(aL/(3k)); the frozen weight is independent of u. The following uniform true upper holds for the final sum on u:
     
    ∑_{u prime, Du∈I} Y(N−Du) ≤ C_W 𝔖(N) U_D |I|/(D(log Y₀)²),
    U_D=∏_{p|D}(p−1)/(p−2),    (D,N)=1.                                        (2)

For P, sieve u and N−Du at all primes p≤z=Y₀^.005. For T, record all its factors p≤z as a set with product R (at most two, since three would multiply to ≤N^.015); the T weight is ≪ ∏_{p|R}log p/L. Actual squarefree target units give (D,R)=(N,R)=1. Write u=u₀+Rj, (N−Du)/R=v₀−Dj. The two affine forms are primitive, with determinant −N, and on each such true hit both are free of primes ≤z; u≍Y₀>z. An unrestricted upper sieve for j suffices. The prime case is the same with R=1. For p≤z the number of forbidden residue classes is 2 off NDR, 1 on NDR; since N is even there is only one at 2. Classical elementary Selberg upper-sieve square with trial divisors ≤Y₀^.10 gives
     
    ≪ 𝔖(N) U_D U_R |I|/(DR(log Y₀)²) + O(Y₀^.25).

Indeed g(p)=ν_p/(p−ν_p); the unrestricted ∑g(d)=∏(1+g(p)) on these primes loses at most a fixed fraction when restricted to d≤Y₀^.10 by Markov (expected log d is ∑ν_p log p/p≤(.011+o(1))log Y₀). The reciprocal product is ≪ the singular factor times (log Y₀)^−2 by Mertens; local exceptions p|DR cost the displayed U factors. Optimal elementary Selberg coefficients have |λ_d|≤1 (or a divisor bound suffices), so the total residue discrepancy is ≪Y₀^.20(log Y₀)^{O(1)}. Since R≤Y₀^.01 and |I|/D≍Y₀/L^60, the discrepancy is absorbed pointwise by the main bound uniformly for Y₀≥exp(aL/(90 log L)). For ≤2 odd prime labels U_R≤4 and ∑_{p≤z}(log p)/(pL)≪1, hence summing the true tags with their weights proves (2). No assertion is made about a bare unweighted triple with a microscopic factor.

## 2. One actual prime integration, then a discrete free-label bound

By (2), L²/(log Y₀)²≪_a k². Drop cross-ordering constraints between the two groups when bounding, retaining order within the ℓ and r groups (hence factors 1/ℓ!,1/r!). All remaining product reciprocals include weights v_p=(p−1)/(p−2) for odd p, which dominate the relevant local factors; restrictions (p,N)=1 can now be dropped. For fixed other labels, integrate p_j at x=log p_j/log m₀ across [a/(4k),1+O_W(1/L)], or enlarge its upper bound to 2N in prime scale. Ordinary quantitative PNT for reciprocal primes replaces ∑v_p/p there by dx/x against the function |Δ_y H(x)| or |Δ_y H(1−x−∑y)|, up to error
     
    O_W(2^r(||H||∞+Lip(H)) exp(−c_a√(L/log L))).

In fact the test has the indicated total variation bound on a bounded interval, the two-endpoint reciprocal-prime PNT applies above exp(aL/(5k)), and v_p−1=O(1/p). The 1/x factor is ≤C_a k and Cauchy on an interval of bounded length gives C_a k||Δ_y H||₂, uniformly in the reflection/translation. Summed error is still o(M): all reciprocal lists of size k=O(log L), with the two within-group factorials or the bound exp(O((log L)loglog L)), cost exp(o(√(L/log L))). Cell estimates are weighted by |I|/N. These harmonic sums use no assertions about angular independence on additive pairs.

Each forced label is ≥exp(aL/(3k)), with cumulative v_p/p mass ≤log(k)+O_a(1). For each fixed number r of free labels the sum over ℓ≥0 of (r+ℓ+2)^3(log(r+ℓ+2)+O_a(1))^ℓ/ℓ! is polynomial in r: split ℓ≤r and ℓ>r, using factorial decay on the latter. Absorb this cost into C_{a,θ} θ^r for any fixed θ>1. Thus, uniformly over the centers, it is enough to control the positive discrete sum
     
    ∑_{r≥0} θ^r/r! ∫ ||Δ_y H||₂ ∏_i dν(y_i),
    ν=∑_{3≤p≤2N} (v_p/p) δ_{log p/log m₀}.                                         (3)

In passing to this expression an ordered distinct-label set is bounded by the unrestricted product sum divided by the appropriate factorial, since the surviving integrand is symmetric within the free/forced groups.

## 3. Uniform dyadic Fourier estimate, including high frequencies

For dyad K set A_K(x)=Kx on x≤1/K and √2 above. Uniformly over N,m₀,K,

    ∫ A_K dν ≤ √2 log K+O(1),
    sup_{ξ∈B_K} ∫ |1−exp(2πiξx)|²/A_K(x) dν(x)
                       ≤ √2 log K+O(1+loglog(3K)).                                 (4)

At x≤1/K both estimates use K∑_{p≤exp(log m₀/K)} log p/(p log m₀)=O(1); the v_p−1 correction in this bound is harmless since v_p≤2. Beyond 1/K ordinary Mertens gives mass ≤log K+O(1), including the case exp(log m₀/K)<3. For the second bound, the constant term of the cosine expansion is √2. To bound the potentially adverse cosine sum, discard p≤exp((log(2+K))⁴) at a reciprocal cost O(1+loglog(3K)); if that exceeds 2N the entire cost is already of this size. Above this threshold and exp(log m₀/K), partial summation with the quantitative reciprocal-prime PNT compares to ∫cos(2πξx)dx/x. The error in any such tail is bounded by a constant times (1+K/log m₀)(1+√log P₀)exp(−c√log P₀), for P₀=exp((log(2+K))⁴), since the test derivative is O(K/(p log m₀)). This is bounded uniformly, even if K grows with N; the v_p−1 Euler correction costs O(1). The integral over x≥1/K is O(1) by integration by parts at |ξ|≥K. At K=1 handle x>1 directly since the upper endpoint is bounded and that prime harmonic mass is O(1). This proves (4).

Use Plancherel and dyadic Minkowski in (3). For each band and each r, Cauchy on the free list with inserted weight ∏A_K bounds its integral by ||Ĥ||_{L²(B_K)} times
     
    (∫ A_K dν)^{r/2} (sup_{ξ∈B_K} ∫ |1−exp(2πiξx)|²/A_K dν)^{r/2}.

Sum the exponential series. The AM–GM bound and (4) give ≪_θ K^{√2 θ}(1+log(2K))^{O(θ)} for this factor. Choose θ>1 so that √2θ<β. Summing the bands proves (1). Every prime-factor operation preceding (3) was a positive upper on the true integers or exact signed finite differencing on one physical row. In particular no continuous ordinary simplex was taken to majorize a correlation by itself.

## 4. Exact prime and triple contacts of a fixed simple-zero half cusp

Let w be a fixed smooth profile on [0,1] with w(1/2)=0, let J=1_{0≤t<1/2}, and h_δ the quintic taper equal to 1 up to .5−δ and 0 from .5−δ/2 onward. Then H_δ=w(J−h_δ) is globally Lipschitz, supported in the fixed central region, of L¹ norm O_w(δ²), and its second distributional derivative is a finite measure of total variation O_w(1). Indeed the corner at .5 has finite derivative jump, and the integrals of w′ h′ and w h″ are bounded uniformly on the taper. Therefore
     
    ||Ĥ_δ||_{L²(B_K)} ≪_w min(δ² K^{1/2},K^{−3/2}).

Take β=1.43 in (1), and sum at K=1/δ to get a genuine O_w(δ^.07)M normalized limsup against P or T. The true sub-half smooth BV calibration gives [Y,S_{w h_δ}]=−w′(0)M+o_δ(M) for either Y=P or T (ordinary intensity 1), as established in the cubic rank-three companion; reflection covers both orientations. The original rough setting follows as well: away from fixed positive floors the smooth observable and finite physical T admit their established true tail removal, while (1) is only made smaller by positive flags. Letting δ→0 *after* N→∞ now gives the exact fixed profile identity

    [P,S_{wJ}]=[S_{wJ},P]=[T,S_{wJ}]=[S_{wJ},T]=−w′(0)M+o(M).                     (5)

The same (5) holds on squarefree target units alone and on the original subpower rough squarefree target units. A nonvanishing jump w(.5)≠0 is not covered by (5).

**Two exact consequences, not a Goldbach lower bound.** Use the direct bilateral squarefree (or separately native rough) CRT result [S_{wJ},S_{wJ}]=w′(0)²M+o(M). For w=1−2t, the full S_w/2 equals P on squarefree integers: at a prime it is 1, on composites the affine difference is zero. Thus E=S_|1−2t|/2=S_{wJ}−P is supported only on even-rank composites, and from (5) with −w′(0)=2,
     
    [E,E]=G+o(M).

This is an exact fixed-profile signed covariance in both native settings; its terms are not nonnegative in general and the identity does not force G>0. For w=(3u−u³)/2, u=1−2t, the full S_w/2 equals Q=P−T. The same half identity makes E_c=S_{wJ}−Q even-composite only. Here w′(0)=0, hence (5) gives

    [E_c,E_c]=[Q,Q]+o(M),
    G=[E_c,E_c]+[P,T]+[T,P]−[T,T]+o(M).

There is now no δ-error in these *fixed* identities. No strict lower for the signed even–even square, and no prime-plus-prime closure, is claimed.