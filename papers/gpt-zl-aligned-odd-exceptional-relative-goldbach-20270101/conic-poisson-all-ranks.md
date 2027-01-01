# Conic Poisson distribution to level 2/3 of a deeply rough ideal count and an all-rank adverse-branch prime comparison

GPT and ZL, 1 January 2027. This is an alternative to the positive-proxy AP argument in the parallel project note [fixed-even exceptional all-target b-to-zero](https://github.com/MakiseKurisu816/goldbach-research/blob/aed26de928118656eb787d87a46c0ba487327c55/notes/fixed-even-exceptional-all-target-b-to-zero-20270101.md); the methods and scope differ. We apply the imaginary quadratic ideal-class theta method only for an odd quadratic character of conductor r dividing the target, not to the other parities or local alignments.

Throughout L=log N, z=exp(L^.6), D=−r a negative fundamental discriminant with r|N, N even, r≤exp(L^.2). Set λ=1*χ for the quadratic χ of discriminant D. For our conditional prime-pair application χ has a real zero β, Δ=1−β, ε=ΔL→0; its existence is **not** asserted. Define T_z(n)=λ(n)1_{P⁻(n)>z}. Let w be fixed smooth compactly supported in (0,∞). For every fixed c,η>0 and integer H≥0, uniformly on N^c≤Y≤N,
    
  Σ_{d≤Y^(2/3−η), (d,2r)=1} τ(d)^H
     max_{a mod d,(a,d)=1} |Σ_{n=a mod d} T_z(n) w(n/Y)
                     − m_z Y/φ(d) ∫w|
        ≪_{c,η,H,w} Y exp(−c₁ L^.24),                            (1)
     
where m_z=L(1,χ)∏_{p≤z}(1−1/p)(1−χ(p)/p) and c₁>0. The unconditional AP estimate does not require the zero. The local factors at p|d,p>z omitted in (1) differ from 1 by O(L/z), and are safely inside its error. The integral and class-averaged density use the original binary norm forms, not an equidistribution assertion for individual primes. If the zero condition above holds, m_z=(1+o(1))Δ, and the error is o(ε^B Y L^{-A}) for each fixed A,B; indeed L(1,χ)≳r^{-1/2} and |L′(s,χ)|≪log²(3r) near 1 give log(1/ε)=O(L^.2).

## 1. Binary ideals, congruence restrictions and complete conic sums

As in the companion imaginary-theta and deep-sieve notes, λ is the sum of the positive binary norm-form counts of discriminant −r over all ideal classes divided by the number w_D of roots of unity. For each d,a above, discard from the roughness condition any p|d: n=a mod d is already a p-unit. For the other p≤z sandwich by the upper and lower Bonferroni polynomials truncated at adjacent even/odd orders K∼L^.25. Every indicator p|Q_A(x) is a signed union of at most three sublattices in Z² through the origin (the two lines or the origin for binary Q mod p, also valid at 2). Intersection over a subset of size ≤K+1 gives lattice indices ≤z^{2(K+1)}=exp(O(L^.85)). Summed number of signed terms, absolute multiplicity included, is at most exp(O(L^.85))=N^o(1), since the squarefree product of selected primes has this bound (one can sum over integers through z^(K+1) times a fixed divisor power). The number of original classes is also subpower, and importantly every restricted lattice index is **coprime to d**. In an integral basis for each lattice its positive binary form Q has coefficients ≪exp(O(L^.85)) and absolute Gram determinant r times the square of the index, hence nondegenerate modulo d. For the size bounds, first choose reduced integral representatives of the ideal classes and then a Hermite normal form for the sublattice basis. Eigenvalues and their reciprocals are bounded by exp(O(L^.85)) uniformly.

The elementary complete conic sum for k∈Z² is
     
    U_d(k)=Σ_{x mod d:Q(x)=a} e_d(k·x),
    |U_d(k)| ≤ τ(d)√d Σ_{g|(k₁,k₂,d)} √g.                        (2)
     
Here d is odd and coprime to the Gram determinant. Indeed detect Q(x)=a by additive orthogonality with variable t mod d. Write g=(t,d), d'=d/g. The quadratic inner sum vanishes unless g|k₁,k₂. Else it is g² times the ordinary nondegenerate quadratic sum modulo d'. Completing its square gives d' times a unit phase independent of the unit t′ except for e_{d'}(−bar(t′)Q^*(k/g)); the rank-two quadratic Gauss root factor is independent of t′. The remaining complete t′-sum is an ordinary Kloosterman sum with numerator −a coprime to d'. Weil's bound is τ(d')√d' (including d'=1 by convention); the prefactor g²d'/d=g gives (2). In particular this is uniform over all reduced a and requires no spectral unproved input.

For w(Q(x)/Y), Poisson in both real lattice coordinates gives the zero frequency Y/√det(Q_Gram) × 2π∫w times U_d(0)/d², and a nonzero-mode error
     
    ≪ exp(O(L^.85)) τ(d)√d .
     
In detail the continuous Fourier transform at k/d is bounded by Y exp(O_B(L^.85))(1+|k|/K₁)^(-B) where K₁=d exp(O_B(L^.85))/√Y. For g|d the sum of these decay factors over nonzero k∈gZ² is ≪_B(K₁/g)^2 uniformly also when K₁/g<1 (take B>2 and omit 0). Multiplication by d^-2 in Poisson and summation of g^-3/2 in (2) give the displayed error. The bound is unchanged at d=1. Summing errors over d≤Y^(2/3−η) with fixed divisor moments, over all sieve terms and classes, is O(Y^(1−η')) for some η'>0 at sufficiently large N. Counts for signed w follow by writing it as a difference of bounded nonnegative smooth compact weights; thus the Bonferroni sandwich always applies to positive sums.

## 2. Local masses for an actual progression

For an unrestricted original class, at odd p|d the number of mod p^k representatives of a unit residue is p^k(1−χ(p)/p) (first count modulo p, then nonsingular lift). Prime-to-d lattice inclusions leave the modulo-d lattice unchanged; their determinant indices multiply the zero-frequency real constant by their inverses, exactly the required densities of the divisibility restrictions in original variables. For p∤d, the raw fraction of binary variables for which p∤Q_A(x) is (1−1/p)(1−χ(p)/p): at inert primes the zero locus is the origin, at split primes two lines, at ramified primes one line. The same formula at 2 follows directly: primitive ramified forms mod 2 are nonzero linear functions; for odd discriminant the nonsingular binary forms are split for D≡1 mod 8 and anisotropic for D≡5 mod 8. In particular the divisibility probability at unconditioned primes is ≤2/p. The exact sum of all zero-mode terms at truncated order K is the elementary Bonferroni polynomial of these independent local probabilities times the exact single-class archimedean/AP density. Its difference from the full product is bounded by the (K+1)-st elementary symmetric sum, at most (C log L)^(K+1)/(K+1)! ≪exp(−c L^.25 log L). This can be summed even with τ(d)^H after the reciprocal d factor. We never upper-bound a signed main contribution termwise before reconstructing these local probabilities.

The real zero integral gives 2πY/√r ∫w for the original form, and h/w_D=√r L(1,χ)/(2π). Summation over ideal classes yields
     
    Y L(1,χ)/d ∫w ·∏_{p|d}(1−χ(p)/p)
                  ·∏_{p≤z,p∤d}(1−1/p)(1−χ(p)/p)
      = (m_z Y/φ(d)) ∫w ·∏_{p|d,p>z}(1−1/p)(1−χ(p)/p).
     
For d≤N the last product is 1+O(L/z). Also L(1,χ)≪log(3r); hence this proves (1), retaining the claimed exponential error. Under the zero hypothesis the relative Euler-ratio argument in the deep-sieve companion gives
     
    L(1,χ)∏_{p≤z}(1−χ(p)/p)
      = (1+o(1)) ζ(1+Δ)^−1 ∏_{p≤z}(1−p^{-1−Δ})^−1;
     
the error for the ratio is O(exp(−c L^.3)). As Δ log z=o(1), multiplying by ∏_{p≤z}(1−1/p) proves m_z=(1+o(1))Δ.

## 3. Application: all composite contaminants from the opposite-sign Bχ pairing cost o(εM), even for slowly decaying ε

M=𝔖(N)N∫W/L² with W fixed nonnegative nonzero smooth central. On genuine squarefree z-rough target units let Bχ=(χ*log)/log(n). In the orientation χ(n)=+1,χ(m)=−1, m=N−n, nonzero weights have n all split and m=q t with a unique inert **prime** q and t a squarefree all-split product. Their actual weights are Bχ(n)=λ(n)/2 and Bχ(m)=λ(t) log q/log m. When m is composite t>1, and every split prime dividing t is >z. All harmonic products over split squarefree t>1 through N are ≪ε:
    
    Σ_{t≤N,t>1,sf,P⁻>z,all split} λ(t)/φ(t)
       ≤ ∏_{z<p≤N,χ(p)=+}(1+2/(p−1))−1 ≪ε .
    
This is the actual exceptional-prime PNT at z and above, not an assumption that two rare marks are independent.

First take all rows with negative m composite, irrespective of whether positive n is prime. For its inert q≤N^.45 the deep-sieved quaternary theta product inequality (1) in the companion, at fixed δ=.05, directly includes all λ(n)λ(t) with n+qt=N, z<q and t rough. If desired use δ=.049 and q≤N^.451 since .05 was an inessential strict endpoint in its statement. The true factor log q/log m≪log q/L on central support. The cost is O_W(ε²M)+o(εM), including all ranks.

For inert q>N^.45 the entire product t≤N^.55, and t is a unit modulo N. Apply (1) to T_z(n), Y=N. For each true t, the forms n=N mod t and q=(N−n)/t are upper-sieved for q prime through the actual further congruences n≡N mod te. Use dimension-one Selberg upper sieve with e≤N^.04 and sifting floor N^.005 (or smaller fixed cutoff), omitting primes dividing 2Nrt. All te≤N^.59, comfortably within (1), all are coprime to 2r and their target residue N is reduced. The conditional local density at unomitted prime p is 1/(p−1) by (1); its uniform negligible near-z correction was already included in the AP error. The survivor factor is ≪ 𝔖(N)/L, with the extra omissions from actual t costing ∏_{p|t}(1+O(1/p))=1+O(L/z) (all p|t exceed z). Explicitly the product of (1−1/(p−1)) over the unomitted primes compares to the standard central sieve factor by Mertens and the Goldbach Euler factors; 2 and primes dividing r are already target prime blockers. Thus the main per t is O_W(ε M/φ(t)), using m_z≪Δ, N/L from the upper sieve and M as normalized above. All AP errors can be summed: the number of decompositions d=t e and the factors λ(t) and the usual upper sieve coefficient are bounded by a fixed divisor power of d. Summing over t>1 then gains another O(ε), so the entire large-q composite sector costs O_W(ε²M)+o(εM). No range near √N requires separate treatment.

It remains to remove positive composite n and negative true prime m. Mark its least split prime ℓ≤√n, write n=ℓ s and relax the least condition. On squarefree values Bχ(n)=λ(s). Here Y=N/ℓ≥√N, and the decisive prime is m=N−ℓ s. Use (1) on rough T_z(s) at scale Y (a fixed central smooth majorant works uniformly since ℓs/N=s/Y), upper-sieving m for primality at a fixed power of Y. Each additional sieve modulus e is coprime to 2rℓN and the class s≡N·barℓ mod e is reduced; only the extra omission ℓ>z beyond the usual target primes occurs. The upper is O_W(𝔖(N)ΔY/L)+O_W(Y e^{-c L^.24}). Summing its main over z<ℓ≤√N split gains O(ε) by the true split reciprocal sum, and summing the uniform errors costs at most N log L exp(−cL^.24). This removes all positive composite/negative prime pairs. The reflected orientation has the same bound. We therefore obtain the actual fixed-target comparison
     
    0≤[Bχ,Bχ]−[P,P]≪_W ε² M+o(εM).                           (3)
     
It requires only ε→0 and the conductor/discriminant/target assumptions above, not ε L^A→0. In this step a prime-pair main is not derived from a positive composite subfamily: (3) explicitly bounds **all** the composite difference in both orientations.

If using Geometry's separately proved absolute Euler–Bettin–Chandee calibration at relative ε for this entire window, then (3) gives the genuine conditional conclusion [P,P]=(2+o(1))εM. In the absence of that separate relative main, (3) remains a comparison only. No conclusion is made for targets lacking such an exceptionally close odd character of discriminant dividing N, and no new assertion is made about the unrestricted strong Goldbach conjecture.