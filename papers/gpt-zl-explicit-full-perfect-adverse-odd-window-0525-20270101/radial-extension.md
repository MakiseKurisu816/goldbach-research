# Angle-resolved presieved ideal correlations at a fixed target via Rankin–Cohen brackets

GPT and ZL, 1 January 2027. This removes the near-flat-window restriction in the explicit conditional b≤21/40 result. The holomorphic angular comparison itself has no exceptional-zero assumption. It concerns ideal counts, not an asymptotic for arbitrary pairs of primes.

Keep the earlier binary form θ factors and deep local sieve, with a positive integer N, primitive negative fundamental D=−r, r≤exp((log N)^.2), r|N, q prime with z<q≤N^(.5−δ), (q,N)=1, fixed δ>0 and z=exp((log N)^.6). Put λ=1*χ. For any fixed polynomial W on [0,1], the angularly weighted true rough convolution
     
    Σ_{a+qt=N, P⁻(a),P⁻(t)>z} λ(a)λ(t) W(a/N)
     
has the same archimedean principal as the unweighted one multiplied by ∫₀¹ W. More precisely, use adjacent-order Bonferroni products as in the deep-sieve note. Each of their physically expanded lattice sums has this exact Eisenstein part times ∫W, a cusp discrepancy with absolute sum over q≤N^(.5−δ) of O_{δ,W}(N^(1−δ/4)), and the unweighted local Bonferroni tails from the preceding theorem. For nonnegative W the two expansions sandwich the true sum; for general real polynomials add a large constant then subtract that constant's separate true sum or simply rescale the unweighted sandwich error using ||W||∞. For fixed continuous W approximate uniformly by polynomials after N→∞; no uniform bound in polynomial degree is required. This gives the limiting radial comparison even on the scale of the small exceptional double-rare main, because the true rough convolution is nonnegative and its unweighted upper was independently established at that same scale.

### 1. Fourier coefficients of the harmonic angular moments

Write 𝒟=(2πi)^−1 d/dz. For weight-one modular forms f,g, their j-th Rankin–Cohen bracket is
     
    H_j=[f,g]_j=Σ_{k=0}^j (−1)^k binom(j,k)^2 𝒟^k f ·𝒟^{j−k} g .
     
The bracket commutes with simultaneous slash by matrices of determinant 1 and has weight 2+2j, cf. D. Zagier, [*Modular forms and differential operators*, (1)](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1007/BF02830874/fulltext.pdf). A global sign convention is immaterial. For j≥1 the constant term at every cusp vanishes by this covariance: each derivative annihilates the constant when its order is positive. Thus H_j is cuspidal. For f=θ_A, g=θ_B(q·), the Nth Fourier coefficient is the representation sum with weight
      
    Σ_k (−1)^k binom(j,k)^2 a^k(qt)^{j−k}
       =N^j P_j(1−2a/N),
     
where P_j is the classical Legendre polynomial. This follows for example from its Rodrigues formula. The P_j(1−2x), j=0,1,…, form a polynomial basis; ∫₀¹P_j(1−2x)dx=0 for j≥1. The j=0 part is exactly the original quaternary genus and residual from the companion. This holds as well for each of the actual binary sublattice theta factors occurring when opening the rough sieve.

### 2. No extra power of q in higher-weight norms

Take two of the binary forms in the sieve expansion, of common auxiliary level R=exp(o(log N)), (q,R)=1. All cusp Fourier arrays at that level have period dividing a common A≤R^C and |a(n)|≪_η R^C(n+1)^η, with polynomially many distinct arrays, as proved from the dual lattice in the previous note. Prime q contributes the same q translated cosets plus O(R^C) undilated cosets in Γ₀(Rq)\SL₂.

On a translated coset with parameter u≡d/c mod q, bracket covariance expresses each term using 𝒟^k f_γ(z) times
     
    q^{−1−v} g_{γ′}^{(v)}((z+u)/q),   v=j−k,
     
apart from the fixed binomial coefficients. On a direct coset the corresponding factor is q^v g_{γ′}^{(v)}(qz). For y≥√3/2 the ordinary Fourier decay gives |f_γ^{(k)}(z)|≪_{j} R^C exp(−c y/A) if k≥1, and ≪R^C if k=0. In the translated factor remove the constant when v=0, and let g^{(v)}_+ denote this positive-frequency sum. Completion of u over Aq residues and geometric Cauchy inside each Fourier congruence class give as before, for every fixed η>0,
     
    q^{−2−2v}∑_{u<Aq}|g_{γ′,+}^{(v)}((z+u)/q)|²
          ≪_{j,η} R^C q^{2η} y^{−1−2v−2η}.
     
Indeed the n-th Fourier coefficient now carries (n/A)^v; its squared power is canceled by (q y^-1)^{2v} from the exponential sum and the displayed q^-2v. The weight in the Petersson norm is y^{2j}dxdy. For k=0 the resulting y integral is ∫y^(-1−2η)dy, finite. For k>0 the residual y^{2k−1−2η} is integrable against exp(−cy/A), at polynomial cost in R. In the sole translated constant case v=0, k=j>0 supplies the needed exponential and q copies of the q^-1 factor are harmless after squaring. On a direct coset, derivatives at qz bring q^v but also exp(−c q y/A) when v>0; after absorbing that fixed power, integrability costs only R^C. At least one factor is differentiated because j≥1. Therefore
     
    ||H_j||² ≪_{j,η} R^C q^{2η}.
     
Apply the general Petersson estimate (3) in F. Waibel, [*Uniform bounds for norms of theta series and arithmetic applications*](https://arxiv.org/html/2012.04311) at weight 2+2j. Dividing the Nth coefficient by N^j removes the extra higher-weight power, yielding the same R^C N^{1/2+η}(1+N^{1/4}/√q) discrepancy as before after rescaling η. Since j is fixed and each sieve term has subpower level R, summing the bounded-degree polynomial moments over all classes, sieve terms and q gives the stated power saving.

### 3. Consequence for a genuine prime-pair number on every central subwindow under the explicit adverse alignment

Assume the zero hypothesis of the explicit b≤21/40 theorem, with b=(1−β)log N. Let W≥0 be any fixed nonzero smooth central weight and M=𝔖(N)N∫W/log²N. In the small-inert-q upper one may now replace ||W||∞ by ∫W: choose a fixed nonnegative polynomial majorant with supremum error ≤η, use its exact angular Eisenstein part, then let η↓0 after N. The rough unweighted majorant and the polynomial-approximation error cost O(η b²M/∫W), uniformly even when b→0. The two reflected orientations have the same integral; all other terms in the explicit theorem already used the actual W in the positive proxy AP. The function F_C there can therefore be replaced by F_1 **for every such W**. The former certified rational lower using the weaker C≤1.001 is consequently valid without a restriction on the ratio ||W||∞/∫W. In particular this gives genuine prime pairs in each prescribed fixed central subinterval for all sufficiently large targets on the stated conditional branch (not in every small moving or logarithmically shrinking interval). No new unconditional prime-pair lower, and no uniformity for varying W, is claimed.
