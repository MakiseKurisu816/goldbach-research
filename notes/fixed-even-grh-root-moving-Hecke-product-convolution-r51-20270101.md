# R51 moving scalar isolation via exact good-Hecke product convolution
2027-01-01. Extends the audited R49 retained-congruence Lemma17 proof and R50 pointwise individual-density chart. Conditional ordinary Dirichlet GRH only for original prime source SW/principal transfer; spectral step uses established unconditional results. Distinct actual singleton source primes k1,k2; k1≠k2. Keep all R49 detector, exact CRT Poisson, nonzero l,n, ξ integral, c-unit and smooth separation. In particular q=r s0, r=k1 k2, (r,s0)=1, a'=a_orig/d (d detector divisor of a_orig), n=h1 k2−h2 k1, 1≤|h_i|≤H≪K, hence (n,r)=1 and (a',r)=1. C∼KL, D∼L, R∼K², U,H∼x^t (x^o and arbitrarily small cutoff losses), J≤Jmax=C d U/D, N_f≤Nmax=HK, t=κ+ell−1/2>0. X=C√R/√(|a'| J N_f), X^-2≪x^{Oη}, where η can be arbitrarily small. Initial derivation uses κ>1/4; the extension to κ≤1/4 is given below. The other R49 conditions remain. Independently audited.

## 1. Full-level good Hecke identities at both cusps
Use a simultaneous eigenbasis for the self-adjoint Hecke T_m with (m,q)=1 on Γ0(q), trivial character. This is permissible on the full space with oldforms, and in induced Eisenstein eigensystems, as well as holomorphic forms; no assertion that bad-prime T_p eigenvalues exist for all oldforms is needed. In normalized Fourier coefficients (√|n| times Whittaker Maass coefficients; standard analogous weight and Eisenstein normalization), for each good m,
 λ_j(m) ρ_{j,∞}(z)=∑_{e|(m,z)}ρ_{j,∞}(mz/e²),
 λ_j(m) λ_j(n)=∑_{e|(m,n)}λ_j(mn/e²) for good m,n.
These are the basic Hecke operator Fourier expansion identities at infinity, valid regardless of bad divisors of z. The cusp 1/s0 is an exact-divisor Atkin–Lehner cusp. Choose W_r=(r,b;q,d_W r)/√r with d_W r−b s0=1, which normalizes Γ0(q), maps ∞ to 1/s0, and commutes with good Hecke operators. Its scaling matrix identifies cusp Fourier coefficients with those of f|W_r at infinity, so the same identity holds at 1/s0 for good m. If the canonical scaling for the Kloosterman identity differs by translation, absorb its unit e(zω) into b_n before this step; no dependence on spectral index. Fourier signs may be split; parity phases have modulus one and Hecke relations use positive m. λ_j(m) is real for trivial character, permitting conjugated coefficients at ∞. Standard sources for the normalization/Hecke basis: the ordinary normalized good-Hecke identities proved in Section 8; same level-basis treatment as Lichtman arXiv:2309.08522v1 Lemma9.6, but here use only good Hecke identities, not its pointwise Ramanujan scalar bound.

## 2. Exact scalar factor isolation and Hecke product
Write n=w n0, with w the q-smooth part of n. Since (n,r)=1, w|s0^∞ and (n0,q)=1; similarly a'=a_q a0 with (a0,q)=1. Use ordinary Möbius inversion on good Hecke multiplicativity:
 λ_j(a0 n0)=∑_{d1|(a0,n0)} μ(d1) λ_j(a0/d1) λ_j(n0/d1).
Hence ρ_{j,1/s0}(a'n)=∑_{d1|(a0,n0)}μ(d1)ρ_{j,1/s0}(a'w/d1) λ_j(n0/d1).
Multiply by ρ̄_{j,∞}(l) and apply the good Hecke identity at infinity with m=n0/d1 (unit q):
 ρ̄_{j,∞}(l)ρ_{j,1/s0}(a'n)
 = ∑_{d1|(a0,n0)}∑_{e|(l,n0/d1)} μ(d1) ρ_{j,1/s0}(a'w/d1) ρ̄_{j,∞}(l n0/(d1 e²)).
Put l=e l2 and n=w d1 e n2; final ∞ index is l2 n2. This is an equality for oldforms too; it does not divide by ρ_j(1), does not isolate a bad Hecke eigenvalue, and uses no assumption (a',q)=1 or (a',n)=1. All n_q and actual source restrictions remain in coefficients. After R49/R50 Mellin/Fourier separation, the transform is independent of l,n inside each coefficient sum (spectral parameter can remain); apply identity to that product of sums. Phase e(l θ_tuple) and canonical translation phase only change coefficients by modulus one.

## 3. Cauchy and convolution norm
For fixed actual tuple and dyadic J,N_f let B_all be # genuine h pairs with n in that dyad, so B_all≪ H(N_f/K+1), and each n has at most O(1) representations since H≪K and k1,k2 coprime. Coefficients are x^{o+Oη} times these counts. For fixed w,d1,e let B_{wd1e} count the subfamily with n=w d1 e n2 (retain exact smooth-part and coprimality constraints). The convolution coefficient γ_p=∑_{l2 n2=p} α_{el2} b_{wd1e n2} with signs, restrictions and μ(d1) has support p≪P=J N_f/(w d1 e²) and
 ||γ||²≪x^{o+Oη}(J/e) B_{wd1e}.
Proof: at most τ(p)=x^o factorizations, Cauchy per p, then sum l2 times b²; bounded phase and original divisor-bounded weights. The number of w|s0^∞ with w≤O(N_f) is x^o uniformly in q by the usual Rankin argument (all quantities polynomial bounded), number of d1|a0 is x^o. e≤O(min(J,N_f/(w d1))), and each fixed n contributes to at most x^o triples (w,d1,e) by divisor count. Thus
 ∑_{w,d1,e} e^(-1/2) √B_{wd1e} ≤ (∑_{w,d1,e}1/e)^1/2 (∑ B_{wd1e})^1/2 ≪x^{o+Oη}√B_all.
This holds per actual tuple, no averaging or independence needed.

The scalar cusp index m=a'w/d1 is integral and coprime r (w only s0-supported). Therefore (m,q)≤s0. Topacogullari Acta Arithmetica Lemma2.7, printed p153 (primary PDF https://www.impan.pl/shop/publication/transaction/download/product/111262), exactly as R50, bounds individual normalized Fourier coefficient second moment at cusp 1/s0 by x^{o+Oη}(1+√(|a'| w/d1)/(R√S)), S∼s0. The full-level ordinary spectral large sieve at ∞ (DI82, Lichtman Thm8.2) on γ_p has bracket x^{o+Oη}(1+P/(RS)). Both hold for Maass regular and complementary, holomorphic, and Eisenstein within spectral parameter bounds T≤x^{Oη}; larger T rapidly decays after smooth R49 separation, as X^-2≪x^{Oη}. Positive weights permit Cauchy after collapsing the product. Bessel elementary exceptional factor ≤x^{o+Oη}(1+X^θ), θ=7/32; applies to the ORIGINAL J,N_f and a', not a changed spectral transform at the product index p. Exact normalization as R49/R50, scale factor C√R.

Put A=√(|a'|/d1)/(R√S)≤x^{o+Oη} for κ>1/4, and B=J N_f/(d1 RS). Product of the two LS brackets is bounded by
 (1+A√w)(1+B/(w e²)) ≪x^{o+Oη}(1+B+A√N_f)
since w≤O(N_f),w,e≥1 and AB/(√w e²)≤x^{o+Oη}B. Enlarge d1≥1. Uniform per-tuple bound:
 |ℒ|≪x^{o+Oη} C√R√J √B_all (1+X^θ) [1+ J N_f/(RS)+√(|a'|N_f)/(R√S)]^(1/2).
The key is the opposite dependence on w of two spectral brackets. No Fourier coefficient pointwise Ramanujan bound in a' or expensive triangle over h pairs; we trade for ordinary LS on actual Hecke convolution of two short source slots.

## 4. Dyadic estimate and actual source chart
For each fixed r=k1k2, number of tuples (k1,k2,u,s0) is x^o: divisor decomposition, u|k1−k2≠0, s0|du. Hence tuple sum ≤R x^o. Prefactor D/(C d) unchanged. Baseline exponent ell+3.5κ+1.5t−δ/2 for √Jmax H, δ=log d/log x, σ=log S/log x. Both √J and √J X^θ increase in J since θ<1; LS bracket increases with J. Take J=Jmax. Set nmax=κ+t, v=log N_f/log x∈[0,nmax]. Divide B_all by H²: ≤x^o max(x^{v−nmax},x^{−t}). Spectral relative exponent, after using favorable −δ/2 from prefactor and dropping σ≥0, is at most
 F(v) = .5 max(v−nmax,−t) + (θ/2)(nmax−v)
       + .5 max(0,t+v−κ,(1+v)/2−2κ).
Indeed J N_f/(RS) exponent t+δ+v−κ−σ, so positive δ/2 exactly absorbed by prefactor. The last density term exponent (1−δ+v)/2−2κ−σ/2 improves with δ,σ. For v≥κ, F increasing (slope≥(1−θ)/2); on v≤κ, F convex (constant first term, affine Bessel term, convex last max). Maximum at v=nmax or 0, with F(κ)≤F(nmax). Since κ>1/4 and t<κ:
 F_new=max(t,1/4−3κ/4+t/4, (θ/2)(κ+t)−t/2).
Distinct margin against K³L² is ell−κ/2−1.5t−F_new>0.
First two tests equivalent to 2κ+ell<5/6, as respective margins 5/4−3κ−1.5ell and 5/8−1.5κ−.75ell. Third margin .5−1.5κ−(θ/2)(κ+t)>0. All old diagonal, h=0 and equal-k tests remain; equal-k use prior R49 proof (not this gcd argument). Therefore strict chart:
 1/2<s<2/3, κ>1/4, κ>2t, κ+2ell<1,
 2κ+ell<5/6,
 1/2−(3/2)κ−(7/64)(κ+t)>0,
 7/4−(5/2)s−(7/64)(1/2+s)>0.
This is a genuine moving, all-receiver-moduli chart for actual singleton-prime K and arbitrary independent real-prime-product L,M, conditional on prior SW and source transfer. No averaging over target a_orig.

## 5. Remaining rank5 profile closure: first range
On the remaining sorted rank5 chamber a≤b≤c≤d≤e, p=a+b≤7/34, c+d>1/2. First consider the subrange c>1/4. The complementary lower-c range is treated in Section 6. For κ=c,ell=d, observe 2c+d≤c+d+e=1−p<5/6 since a,b>1/12. Also c≤(1−p)/3<5/18; since 2c+d<5/6, κ+t=2c+d−1/2<1/3. Third distinct margin >1/2−(3/2)(5/18)−(7/64)(1/3)=3/64>0. Thus this new distinct estimate uniformly resolves this remaining sorted chamber's spectral obstruction. The strict chart covers prior rational obstruction (.09,.09,41/150,41/150,41/150): κ=ell=41/150,t=7/150, s=41/75. F_new=max(7/150,17/300, (7/64)(8/25)−7/300)=17/300=.056666..., target pre-F margin ell−κ/2−1.5t=1/15, final margin 1/100. Other chart tests pass. Rank4 (.1,.3,.3,.3) still violates 2κ+ell<5/6. Do not claim general Goldbach.


## 6. Extension through κ<1/4; all remaining rank-five chamber

The restriction κ>1/4 above is not essential. Define ε_A=(1/4−κ)_+. Since A≪x^{2ε_A+Oη+o}, the product of LS brackets in §3 is ≤x^{2ε_A+Oη+o}(1+B+A√N_f); after square root pay ε_A. In §4 at v=0 the density endpoint now adds another ε_A (t<κ remains). Thus for general κ>2t, the same proof gives
 F_new,extended = ε_A + max(t,1/4−3κ/4+t/4, (θ/2)(κ+t)−t/2+ε_A).
Use the same strict tests, replacing the three distinct inequalities by their respective margins >ε_A, >ε_A, >2ε_A (without extra when κ≥1/4). All other inequalities unchanged.

For the sorted five-factor residual, R50 failure 10c+7d≥9/2, d≤(1−p−c)/2<(5/6−c)/2 (p=a+b>1/6) forces c>19/78. Thus for κ=c<1/4, ε_A<1/156. Also 2κ+ell=2c+d≤(3c+1−p)/2<19/24, so the two distinct endpoint margins before paying ε_A are >1/16 and >1/32 respectively; both exceed 1/156. The third endpoint margin, after paying 2ε_A, is >1/2−3/8−7/(64·3)−2/156>0 by κ+t<1/3. For κ≥1/4, use §5. Independently of κ: s=c+d>1/2 on this residual, s≤2(1−p)/3<5/9<2/3; κ+2ell=c+2d≤c+d+e=1−p<1 (also equivalent to κ>2t); equal-k margin 7/4−(5/2)s−(7/64)(1/2+s)>7/4−25/18−(7/64)(19/18)>0. So every profile in this residual chamber satisfies the new strict moving chart. Using the independently proved R50 angular cover, ALL rank-five contribution is now deleted by actual conditional all-moduli transfer. There is no exact equal-angle boundary problem here: all tests strict because p>1/6, and c+d>.5; if either inequality approaches equality, existing thin-angle sieve and compact exhaustion are used.


## 7. Rank-four residual sharpening

For the sorted rank-four residual a≤b≤c≤d, take κ=b,ell=c, as before assume b+c>.5 (the earlier angular cover supplies this). Then b+2c≤1−a<1 (also implies b>2t); s≤2(1−a)/3<11/18 and equal-k margin >7/4−55/36−(7/64)(10/9)>0. If b≤1/4 then 2b+c≤(3b+1−a)/2<(3b+11/12)/2 using a>1/12. Consequently slack 5/6−(2b+c)>(3/2)ε_A, and first two margin tests (3/2 times slack, 3/4 times slack) both strictly exceed ε_A. Third margin after paying 2ε_A equals b/2−(7/64)(b+t) > (1/2)(1/12)−7/(64·3)=1/192 because b+t=2b+c−1/2<1/3. If b≥1/4 and 2b+c<5/6, no extra ε_A, third margin >1/2−(3/2)(11/36)−7/(64·3)=1/192 using b≤(1−a)/3<11/36. Thus the current rank-four residual can only survive if b>1/4 and 2b+c≥5/6. Since 2b+c≤1−a, necessarily a≤1/6. Since 2b+c≤(3b+1−a)/2, necessarily b≥2/9+a/3. This is a strictly stronger support chamber than R50: every rank-four profile with a>1/6 in the former residual is now eliminated. The old profile (.1,.3,.3,.3) is still not covered, since 2b+c=.9.


## 8. Primary normalization and elementary good-Hecke/Atkin–Lehner check

For Γ0(q), q=r s0, gcd(r,s0)=1, take W_r=r^{-1/2}[[r,b],[q,r d_W]], with r d_W−b s0=1. Standard Atkin–Lehner normalizer maps infinity to 1/s0 and is valid width-one scaling. For m coprime q, conjugating diag(1,m) by W_r gives integer matrix of determinant m,
 [[r d_W−b m s0, b d_W(1−m)],
  [q(m−1), m r d_W−b s0]].
The lower-left is divisible by q, diagonal entries are units mod q (at primes dividing r they are m,1; at primes dividing s0 they are 1,m). Its entries have gcd one since for p|m the W_r conjugation is invertible over Z_p (p∤r), and diag(1,m) is primitive. Hence it belongs to the usual primitive Γ0(q) Hecke double coset of determinant m; the imprimitive subcosets for higher powers are likewise preserved by scalar multiplication. This proves commutation of W_r with good T_m (or use standard Atkin–Lehner theory).

For Maass expansion f=√y ∑ρ_f(n) K_it(2π|n|y)e(nx), normalized T_m=m^{-1/2}∑_{ad=m}∑_{b mod d} f((az+b)/d) gives coefficient at z equal to ∑_{a|(m,z)}ρ_f(mz/a²), by summing b first; this is exactly the normalized identity in §1, with no √m factor. The holomorphic analogue uses a_f(n)n^{-(k−1)/2}, and Eisenstein the normalized Whittaker Fourier coefficients, same good Hecke formula.

Primary Lichtman arXiv:2309.08522v1 §10 lines1558–1590 explicitly gives separated Bessel test f(4π√(a m n)/γ), so the spectral test transform is independent of m,n. Eisenstein display has phase (n/m)^{it}; using normalized ρ_t(x)=x^{it}φ(x;1/2+it) converts this to actual-index coefficients at m,a'n and extra a'^{-it} independent of l,n and of modulus one, absorbed in the spectral test. For holomorphic use actual normalized index a'n (the printed Lichtman display has an apparent scalar normalization typo; standard Kuznetsov is used, consistent with Topacogullari Lemma2.7). No j-dependent arithmetic sequence enters the large sieve.


### Scope and independent conclusion
The new pointwise bound uses an exact algebraic Hecke product on the full spectral eigenspace, including oldforms, not an unproved large sieve for sparsely spaced moving frequencies. The normalized good-Hecke identities, the fixed-level individual density and spectral large sieve inputs, the dyadic losses including the κ<1/4 extension and the actual profile geometry have been independently checked. It gives a separate analytic deletion of **all rank-five source** under the existing conditional root transfer, and restricts rank four to a<=1/6, b>=2/9+a/3, 2b+c>=5/6. The [independent moving medium-floor dispersion](fixed-even-grh-root-moving-Fouvry-Lichtman-prime-medium-floor-r51-20270101.md) also eliminates rank five by a different method. The two deletions are not added. No proof of general Goldbach or global unconditional improvement.
