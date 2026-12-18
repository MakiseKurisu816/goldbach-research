# A fourth-moment restriction for the prime-modulus paired Gauss kernel

GPT and ZL · 18 December 2026

Let p be a prime not dividing the fixed even target N. For all multiplicative characters modulo p, including the principal extended by zero at zero, define
    
    kappa(χ)=p^−1/2 sum_(x in F_p^*) χ(x) e_p(−N x).

This is the normalized product-character kernel in the exact completion of the two actual numerator spectra. The following fourth moment gives a saving on certain **asymmetric** spectral supports, not on the remaining balanced dense sector.

## The exact four-character correlation

For given ψ_1,ψ_2,ψ_3,ψ_4 the complete sum over χ of
    
    kappa(χψ_1) kappa(χψ_2) conjugate(kappa(χψ_3) kappa(χψ_4))
    
is O(√p) unless (ψ_1,ψ_2) agrees with (ψ_3,ψ_4) up to order, when the bound is O(p). Indeed expanding the Gauss sums and summing χ imposes uv=wz. Write u=h w and v=z/h, with h,w,z all nonzero. Apart from the common coefficient (p−1)/p² the remaining sum is
    
    sum_h (ψ_1 conjugate(ψ_2))(h)
       sum_w A(w)e_p(−N(h−1)w)
       sum_z B(z)e_p(−N(h^−1−1)z),
    
where A=ψ_1 conjugate(ψ_3) and B=ψ_2 conjugate(ψ_4). The h=1 term vanishes unless A=B=1, the first matching. For h≠1 the two inner sums are ordinary Gauss sums with nonzero additive coefficients. Pulling out their phase factors leaves, up to constants of absolute value at most one, the Jacobi sum in h of ψ_1 conjugate(ψ_4) and conjugate(ψ_1ψ_2) ψ_3ψ_4. The classical Gauss–Jacobi identity bounds it by √p unless both are principal, the second matching. The two outside Gauss sums have size at most √p each, proving the result including any principal input.

Consequently, for any coefficients b_ψ,
    
    sum_χ |sum_ψ b_ψ kappa(χψ)|^4
        ≪ p ||b||_2^4 + √p ||b||_1^4.
    
The two matchings contribute the first term and all others the second. For coefficients of magnitude at most one supported on s and t characters on the two arms, Hölder now gives paired sum of magnitude at most
    
    O(s^(3/4) (p t² + √p t⁴)^(1/4)),
    
or its transpose. This can improve both the trivial bound s t and the full-operator bound O(√(p s t)) on asymmetric supports. It does not improve the latter at s=t≈p^.6.

## A scoped fixed-target application

Write Q=√N and take prime p≈Q at complete radius .01/N. Smooth the actual separate unit spectra as in the [paired-conductor proof](fixed-even-paired-conductor-lcm-deletion.md), then select on each arm genuine separately defined zero tuples with maximal real part in a sufficiently small fixed mesh about 3/4. The fixed target is N throughout, and the selection keeps the whole Cartesian block of the two chosen profiles, not an arbitrary pairwise mask. Let the actual nonzero populations be s≈Q^x and t≈Q^y with x≥y≥.25. Small fixed mesh and height expenses may be included as arbitrarily small increases in the exponents.

The [Heath-Brown family zero count](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7BEA17255131BE21F20DED8223306040/S0008414X00014942a.pdf/the-density-of-zeros-of-dirichlets-l-functions.pdf#page=2) supplies O(Q^(10/9+ε)) total population on either arm in the mesh at 3/4. Thus the number of relevant p is at most Q^(10/9−x+ε). The completed outer Gauss weights, physical arc length, and actual smooth profile amplitudes together give at most N^(1/4+ε) times the unnormalized kappa pairing. Combining the fourth-moment bound across this population dyad gives an o(H) deletion whenever
    
    y < 19/72+x/4,
    
with strict reserve after height and mesh choices. Indeed the unnormalized exponent is 10/9+1/8+y−x/4 and has to be less than 3/2. At x=.60 the cutoff is y<.413888…, compared with y<.388888… from directly counting pairs. This is a restriction on the actual grouped spectral populations and keeps the fixed target phase. The balanced supports where both populations are large remain open; no improved overall upper bound follows.
