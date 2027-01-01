# Deep presieving of an ideal theta product: a log-free opposite-rare-prime upper

GPT and ZL, 1 January 2027. This supplements the same-day note *Fixed-target upper for two opposite rare primes with a variable small multiplier*. No lower for a Goldbach representation function is assumed or proved here.

As before, D=−r is a negative fundamental discriminant, χ=(D/·), r|N with r≤exp(L^.2), L=log N. Let z=exp(L^.6). Suppose χ has a real zero β, write Δ=1−β, ε=ΔL=o(1). For any fixed δ∈(0,.05), set M₀=𝔖(N)N/L². Then
      
    Σ_{z<q≤N^(.5−δ), q prime, (q,N)=1} (log q/L)
      Σ_{a+qb=N, P⁻(a),P⁻(b)>z, a,b≥1} λ(a)λ(b)
      ≪ ε² M₀ + O_δ(N^(1−δ/4)),                        (1)
      
where λ=1*χ, λ(1)=1, P⁻(1)=∞. In particular this bound applies to every double occurrence of χ-positive primes (λ(p)=2) with q in the stated interval. Unlike the unsieved estimate, (1) costs no log⁴r or loglog N, so is o(εM₀) for **every ε→0**. The constant in its arithmetic main-term upper is absolute; the power-saving error may depend on δ. A positive central window only changes the implied constant by its fixed bounded norm. We do not transfer this to other contamination terms, to arbitrary small q≤z, or to a full positive prime-pair count.

### 1. A true congruence sieve on quaternary representations

Use the h² original pairs of binary ideal classes A,B, and their original lattice variables x,y, so n=Q_A(x), m=Q_B(y), n+qm=N. Nonnegative representations with either n or m zero can be left in upper polynomials (the exact rough indicator at zero is zero). The coefficients λ equal the class-averaged counts as in the companion. For each odd p|r and also p=2, impose exactly n,m nonzero mod p. For all the other p≤z impose the union exclusion p∤nm by upper Bonferroni through an even K with K∼(log L)². For a binary primitive form of discriminant D, its mod-p zero set is a union of at most two projective lines through the origin in F_p², or just the origin; if it vanishes identically the zero set is all of F_p². This remains valid in F₂, where a nonzero polynomial function has at most two containing lines unless it is identically zero. Hence each local indicator 1_{p|Q_A(x)} is a signed sum of ≤3 indicators of honest sublattices containing pZ². The indicator 1_{p|nm}=u+v−uv has an absolute bounded number of signed direct-product sublattice terms. The same is true when taking complements at the fully treated primes.

Products of up to K local conditions plus all primes of 2r are still signed sums of direct-product sublattices. Their two binary indices are each ≤(2r z^K)²=N^o(1), uniformly. Total number of terms, absolute multiplicities included, is ≤(2r)^C z^{O(K)}=N^o(1); this follows by summing over d≤z^K (and using C^ω(d)≤d^C), not over all tuples with no product cap. In particular these are genuine finite modular forms of purely subpower auxiliary level on each arm.

For every such lattice L_A, its θ-series is a weight-one binary theta form of level dividing a polynomial in r and the index; determinant r[L:L_A]². At any cusp its Fourier coefficients with a common period ≪(r·indices)^C are ≪_η(r·indices)^C (j+1)^η. Indeed the dual lattice sits in an at-most-polynomial denominator dilation of Z². Every vector then maps to an original integral binary form representation of a polynomial multiple of j; Q_A represents a fixed positive integer at most wτ(k) times. The finite theta transformation via Poisson summation proves the stated bound as in the companion; the number of possible transform arrays is polynomial in the level. Take a common multiple R for the two binary levels with log R=o(L). Its primes divide 2r and the selected primes≤z, so q>z implies (q,R)=1. Both binary characters have the same fundamental part χ (squares from the indices), and therefore the product of their θ's, the second dilated by q, is weight two with trivial character on Γ₀(Rq). The translated-cusp computation in the companion works for *two different binary θ arrays*: ||C||≪_η R^C q^η. Since q∤N, (N,Rq)≤R; Waibel (3) gives per-term cuspidal error ≪_η N^{1/2+η+o(1)}(1+N^{1/4}/√q). Summing all classes and lattice terms, then q≤N^(.5−δ), costs O_δ(N^{1−δ/4}) after choosing η sufficiently small. There is no appeal to asymptotic independence of prime pairs or exceptional characters.

### 2. Local mass of the finite upper polynomial

For a genuine original lattice and its sublattice of index I, the genus (Eisenstein) coefficient of the sublattice is the original real constant times the product of original local representation densities **with the sublattice indicators inserted**. In fact the archimedean factor is 1/I times the original one. The p-adic variable change has Jacobian I_p^{-1}, I_p the p-part of I, in original variables, and ∏I_p=I. This proves the claim including nonprimitive sublattices (equivalently divide a common content before applying the Siegel genus mass formula). Thus the signed finite sum in §1 really computes the upper Bonferroni polynomial on the product of the local solution measures for each class. Positive local measures allow the usual Bonferroni comparison with exact unit exclusions. Nothing is inferred by majorizing individual signed summands.

For p≤z with p∤2rq the local form is a nonsingular split-rank-four form (square Gram determinant); original density β_p equals 1−1/p² if p∤N, and lies between (1+1/p)(1−1/p²) and 1+1/p if p|N. For true units n,m modulo p the density is exactly
     
    (1−(1+1_{p∤N})/p)(1−χ(p)/p)².
     
Indeed there are p−2 or p−1 available residues for m, and for each nonzero argument a nondegenerate binary norm form represents it in p−χ(p) ways mod p; all such points are nonsingular. The ratio of this restricted density to β_p is 1−u_p with 0≤u_p≤C/p uniformly for odd p, whether or not p|N. Therefore the difference between upper finite Bonferroni and the full product of exact restrictions at these primes is ≤(Σu_p)^{K+1}/(K+1)! times the raw genus mass. Since Σu_p≪log L, this is O_B(L^{-B}) for every fixed B. The raw local masses at p∤2rq jointly cost at most a power of loglog(10N), and the exactly treated ramified units have controlled class average below. Hence this truncation error in the main term is ≪ (N/q)L(1,χ)^2(loglog(10N))^C L^{-B}; by L(1,χ)≪Δ log²(3r) this is o((N/q)Δ²), uniformly in the size of Δ.

At odd p|r (necessarily p|N), unit restrictions force both rank-one coordinates from the original two binary blocks to be nonzero. With s_p the sign from the companion, the unit density is exactly (1+s_p)(1−1/p). Averaging over A,B bounds the joint ramified product by 2∏_{p|r,odd}(1−1/p); all unramified local factors just stated are independent of the class. This is the same elementary index-at-most-two sign-vector average proved there, not a product of worst cases. At p=2 the restricted density is ≤an absolute constant since v₂(r)≤3; compared with local factor (1−1/2)(1−χ(2)/2)^2 the ratio is bounded absolutely. At q>z, q∤N, the unrestricted factor is ≤1+1/q. For p>z,p∤2rq, the full product is ≤∏_{p|N,p>z}(1+1/p)=1+O(L/z). Exact unit local factors therefore yield a main upper of order

    (N/q) 𝔖(N) L(1,χ)^2
           ∏_{p≤z}(1−1/p)^2(1−χ(p)/p)^2.                  (2)
     
Here (1−(1+1_{p∤N})/p)/(1−1/p)^2 is the usual Goldbach local factor. Missing p>z factors have bounded inverse product as well (∑p>z p^-2≪1/z). Again the class number formula h/w=√r L(1,χ)/(2π) accounts for the two class sums and the quaternary archimedean 4π²N/(rq).

### 3. Why the factor in (2) is O(Δ²)

For a retained exceptional character with log r≤L^.2 and x≥z, the classical exceptional PNT gives
   
    Σ_{p≤x} χ(p)log p = −x^β/β + O(x exp(−c√log x)),
   
uniformly (one may reduce c). It suffices to use the standard conductor-uniform Page–de la Vallée Poussin explicit formula at height exp(c√log x); here log r≤(log x)^{1/3}, and r is much smaller than that height. This is a statement about this single χ with its real zero extracted. Partial summation and the ordinary PNT yield, uniformly for real s>0 and on passage to s↓0,
  
    log ∏_{p>z} (1−χ(p)/p^{1+s})^{-1}
      = log ∏_{p>z}(1−1/p^{1+s+Δ})
          + O(exp(−c′ √log z)).
    
The prime-power discrepancy costs O(1/z). Importantly this is the *logarithm of a ratio*: its relative error remains harmless however small Δ becomes. The complete product on the right equals ζ(1+Δ)^−1∏_{p≤z}(1−p^(−1−Δ))^−1 at s=0, hence is O(Δ log z), by Mertens. Mertens also gives ∏_{p≤z}(1−1/p)≪1/log z. Consequently (2) is O((N/q)𝔖(N)Δ²). Finally Σ_{q≤√N} log q/(L q)≪1. This proves (1). As in the companion Δ≫r^{-1/2}/log²(3r) using the class number formula and derivative bound, so the fixed-δ power error is negligible relative to εM₀. No ineffective lower-density assumption on exceptional primes or prime pairs was used.

For a contamination class in which q is the smaller member of qℓ and both ℓ and the opposite p are rare primes, the last collar .5−δ<log_N q≤.5+O(1/L) has a separate simple bound. On central support ℓ is likewise in [.5−δ+O(1/L),.5+δ+O(1/L)] in N-exponents. For each such rare ℓ, sieve the two prime forms q and N−ℓq on q≪N/ℓ. The classical Selberg upper is ≪𝔖(N)N/(ℓL²) uniformly, with constant independent of δ≤.05; ℓ∤N and ℓ is macroscopic. The exceptional PNT gives Σ_{rare ℓ in collar}1/ℓ ≪δε+o(ε). Thus N→∞ and then δ↓0 gives o(εM₀) for the collar as well. The complementary case where q is giant and ℓ small is a different estimate (use a genuine sparse-prime BV input if applicable). No signed positive main term is implied by this upper.