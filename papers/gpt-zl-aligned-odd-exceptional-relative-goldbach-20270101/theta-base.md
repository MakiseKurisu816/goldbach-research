# Fixed-target upper for two opposite rare primes with a variable small multiplier

GPT and ZL, 1 January 2027. This is an upper for a well-defined contamination term, not a full Goldbach lower or an assertion that exceptional characters exist.

Let D=-r be a negative fundamental discriminant, χ its primitive quadratic character, N even and divisible by r, L=log N, r≤exp(L^(.2)). Put λ=1*χ. Let q be an odd prime coprime to N. For any fixed δ>0 and q≤N^(1/2−δ) the following bounds hold (all r dependence in the error is a fixed polynomial):
    
    S(q)=Σ_{a,b≥1:a+qb=N} λ(a)λ(b)
       ≪ (N/q) L(1,χ)^2 (loglog(10N))^C
          + O_ν(r^C N^(1/2+ν)(1+N^(1/4)/√q))
    
for every fixed ν>0, allowing the absolute fixed power of r or the constant in the error to depend on ν. In fact the single-q estimate holds also beyond the indicated power range. If χ has a real zero β with ε=1−N^(β−1)=o(1), then for all q in the indicated range

    Σ_q (log q/L) #{p+qℓ=N: p,ℓ primes, χ(p)=χ(ℓ)=+1}
      ≪ M ε² (log(3r))^4 (loglog(10N))^C + O_δ(N^(1−δ/4)),

where M is at the fixed-target N/log²N scale times a singular series bounded below. The bound even drops primality of a,b in the upper. No averaging in N; angles log(q)/log(N−p) are comparable on a fixed central support. For ε≪L^-A with A sufficiently large, the right side is o(εM), N first at fixed δ. It prices in particular a genuine good small q, rare giant ℓ and opposite rare p, excluding a collar of width δ around 1/2. The collar is NOT included. Both orientations follow because either of the two primes can be in the coefficient-one slot after reflecting the original Goldbach pair.

## 1. The quaternary theta product

For each proper ideal class A take its primitive positive binary integral form Q_A of discriminant −r; it can equally be obtained as norm divided by the ideal norm on its ideal lattice. Let w be the number of units of the imaginary quadratic field. The holomorphic weight-one form
     
    θ(z)=(1/w)Σ_A Σ_{x∈Z²} e(Q_A(x)z) = h/w + Σ_{k≥1} λ(k)e(kz)
    
has level r and nebentypus χ. Indeed each integral ideal in the inverse class is obtained from a generator of an appropriate principal multiple in exactly w ways. This gives the coefficients by the elementary split/inert/ramified Euler factors, with no prime-distribution assumption. Write F=θ(z)θ(qz) on Γ0(rq), with trivial character and weight two. The coefficient of F at N majors S(q), since the constants and coefficients are nonnegative. Decompose F=E+C into the Eisenstein (genus) part and a holomorphic cusp form. The Siegel genus formula and Petersson coefficient bound we use are (1)–(3) of Fabian Waibel, *Uniform bounds for norms of theta series and arithmetic applications*, https://arxiv.org/html/2012.04311 ; the Petersson norm is the unnormalized integral in his (3). We do NOT assert that an arbitrary reduced quaternary form is diagonal or quote the stronger diagonal norm theorem for our nondiagonal forms.

## 2. Uniform Petersson norm from both original binary factors

We show ||C||² ≪_ν r^C q^ν. The following elementary cusp estimate is useful. Write θ_γ=θ|_1 γ for γ∈SL₂(Z). It has a period dividing a fixed multiple A=O(r) and a Fourier expansion

    θ_γ(z)=a_γ + Σ_{j≥1} a_γ(j)e(jz/A),   |a_γ|≪r^C,   |a_γ(j)|≪_ν r^C(j+1)^ν.

There are at most polynomially many possible arrays up to a scalar of modulus one. For clarity this follows directly from the vector-valued binary theta transformation under T and S (Poisson summation): components are sums over translates of the dual lattice modulo the original lattice, mixed by the finite unitary Weil representation; on the principal congruence group of level a fixed multiple of r the scalar theta is unchanged (equivalently weight one on Γ0(r) with nebentypus χ; taking right cosets for slash transforms gives ≤[SL₂:Γ₁(r)] arrays, and scalar roots of unity can be ignored). Every such lattice vector belongs to (1/r)Z², since the integral Gram determinant is r. Thus a transformed coefficient is bounded by the sum of the numbers of representations by the original Q_A of r²j/A (zero if nonintegral). Ignoring the coset restrictions and using every original class bounds their sum by w λ(r²j/A)≪_ν r^C(j+1)^ν, or coarsely a polynomial multiple. This verifies the coefficient estimate independently of the level q. One can take A=r, or a common multiple ≤8r chosen once for all transforms.

Use cosets Γ0(rq)\SL₂ and each primitive matrix γ=(a,b;c,d). If q|c, the dilated factor satisfies (θ(q·)|₁γ)(z)=θ_{γ′}(qz), with γ′=(a,qb;c/q,d). If q∤c, put t in [0,q) congruent d/c mod q; then it equals q^-1 θ_{γ′}((z+t)/q), with γ′=(qa,b−at;c,(d−ct)/q). Multiplicities per value of t or the infinity case are O(r^C) by reduction Γ0(rq)\SL₂→Γ0(q)\SL₂. All possible undilated arrays and transformed arrays at level r form only polynomially many pairs.

Take the standard SL₂ fundamental domain, y≥√3/2; it has width one for y≥1. On the compact part y≤1 use the raw transforms of F. Above 1 remove from F|γ its constant at that cusp. This modification, in the integral against C, changes nothing: the coset translations γT^j over a complete cusp width group at fixed y, their F constants are identical and the cusp-form average is zero. The genus Eisenstein part is Petersson orthogonal to cusp forms (the standard convergent cusp pairing or unfolding the Eisenstein series by continuation at weight two). Hence ⟨F,C⟩=||C||²; Cauchy bounds ||C|| by the square-integral norm of this modified F summed over all cosets. This avoids using a diagonal estimate for arbitrary representatives in a genus.

The θ_γ are ≪r^C for y≥√3/2, with θ_γ−a_γ≪r^C e^(−cy/A). The q|c contributions are O(r^C) even after integration, using this decay and the analogous q-dilated decay. When q∤c the subtracted transform splits into
     
    q^-1 θ_γ(z)(θ_{γ′}((z+t)/q)−a_{γ′})
     + q^-1 a_{γ′}(θ_γ(z)−a_γ).

The second term squares and sums to O(r^C), integrated on all y. For the first, fix a possible pair of arrays and majorize the actual sum over t by the complete nonnegative sum for t=0,…,Aq−1. Orthogonality groups positive Fourier indices j modulo Aq. In each such progression a geometric Cauchy bound on the residual exponential weights costs O(1+1/y)=O(1). Uniformly for all real x and y≥√3/2 we obtain

    q^-2 Σ_{t<Aq}|θ_{γ′}((x+iy+t)/q)−a_{γ′}|²
     ≪_ν r^C (Aq/q²) Σ_{j≥1} j^(2ν) exp(−c j y/(Aq))
     ≪_ν r^C q^(2ν) y^(−1−2ν).

This is integrable up to infinity for ν>0. Restoring constants only in the compact region costs O(r^C), since the q translated constants carry 1/q. This proves the claimed norm, on replacing ν by a smaller fixed value. Waibel (3) with rank four now gives the stated cusp coefficient, since (N,rq)=r. All polynomial losses in r are retained in this power-saving error only.

## 3. No conductor-power loss in the **main** term

E is the sum, with weights 1/w², of the Eisenstein series of the quaternary forms Q_A⊕q Q_B. Their Gram determinants are r²q². The archimedean factor is 4π²N/(rq). We next bound the A,B average of the genuine local-density product by O((loglog(10N))^C), not by r^C.

At p∤2rq the form is unimodular of rank four and square determinant. For p∤N the density is 1−1/p². For p|N the nonsingular primitive mod-p zeros contribute ≤1+1/p, and including the nonprimitive p-divisible vectors costs a recursion with factor p^-2. Explicitly the primitive contribution when p|N equals (1+1/p)(1−1/p²); iterating gives ≤1+1/p, as does the unit case. These assertions follow either by counting zeros of a nondegenerate four-dimensional finite-field form or by the elementary quadratic Gauss sum. At p=q the coefficient-one binary block represents a unit modulo q, hence the local count is nonsingular and density ≤1+1/q, regardless of the other block. At p=2 the density is O(1) uniformly in the classes and N: the 2-adic valuation of the determinant is ≤6, so on any primitive vector one entry of the integral gradient has valuation ≤6. Partition modulo 2^13 and fix the remaining three variables; Hensel lifting in the selected coordinate bounds the normalized primitive solution count by an absolute constant. The nonprimitive recursion has factor 1/4.

For p|r odd (hence p|N), diagonalize the primitive binary Q_A over Z_p as (u,p u′) with u,u′ units; similarly Q_B=(v,pv′). Let s_p=(−q/p)(u/p)(v/p)∈{±1}. The nonsingular unit-pair solutions contribute exactly (1+s_p)(1−1/p) since the two unit coordinates satisfy ux²+qvz²=0 modulo p, not both zero. When both vanish, rescaling and dividing the form and N by p costs factor 1/p and swaps the two pairs of weights. At any subsequent stage, unit-target or zero-target nonsingular contribution is ≤2, so the full possible residual density is ≤2/(1−1/p). This proves
     
    β_p ≤ 1+s_p+3/p.
     
The *joint* ramified product can be bounded on class average without 2^ω(r). To see this without an independence assumption, the vector of (u/p) is a homomorphism on ideal classes for odd p|r: represent each class by an integral ideal coprime to 2r and identify its form as a norm divided by its ideal norm. The field norm of a local unit reduces to a square mod each ramified odd p, so the sign is (Norm A/p), unchanged by principal multiplication. This vector's image has index at most two in the full sign cube. Indeed for every pattern with product +1 choose by CRT a unit residue class t modulo 8r with t≡1 mod 8 and prescribed (t/p); quadratic reciprocity implies χ(t)=+1. Dirichlet's theorem supplies a split prime in that class, hence an ideal of that prime norm. Only qualitative existence for each r is needed, with no size bound. Fibers of the homomorphism all have equal size. The vector s_p for independent uniformly averaged classes A,B is therefore uniform on a coset of index ≤2. By nonnegativity,
     
    average_{A,B} ∏_{odd p|r}(1+s_p+3/p)
       ≤2 ∏_{odd p|r}(1+3/p).
     
Together with the other local factors this is poly(loglog(10N)), by Mertens and the usual primorial bound for Euler products over divisors of an integer. Finally the class number formula h/w=√r L(1,χ)/(2π) cancels exactly the archimedean conductor denominator. This proves the stated exponent-free-in-r **main** term.

## 4. Rare-pair consequence and its limits

For a real primitive character with β as above, |L(1,χ)|≪(1−β)log²(3r)≪ε log²(3r)/L. The first estimate follows by bounding |L′(s,χ)| on 1−1/log(3r)≤s≤1, splitting the Dirichlet series at r² and using bounded periodic partial sums for its remainder. The relation between ε and (1−β)L uses ε=o(1). Since λ(p)=2 on rare primes, one quarter of S(q) majors the desired count. Summing log q/(Lq) costs O(1) by Chebyshev. Summing the q-uniform cusp coefficient over all q≤N^(1/2−δ) costs O_δ(N^(1−δ/4)) by choosing ν sufficiently small after δ and absorbing r^C=N^o(1); the two unrounded exponents are 1−δ and 1−δ/2. Along these subpower conductors a Siegel lower for (1−β) (or the elementary class number lower L(1,χ)≫1/√r combined with the derivative upper) shows ε≫N^-o(1), so power errors are o(εM). The argument also permits any fixed bounded central W by positivity, at a fixed shape-dependent constant.

No result here settles the adverse branch on its own: the complementary near-half collar, other ranks, and the **positive lower at εM scale** of the proposed signed prime-replacing correlation need separate proofs. No unconditioned assertion about all even N follows. The subhalf condition is on the actual q multiplier, not on the rare giant prime.
