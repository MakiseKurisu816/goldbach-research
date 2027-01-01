# R54 audited: weighted sparse same-cusp cross trace and enlarged genuine target-divisor transfer for high giant

January 1, 2027. Independently cross-checked weighted trace, actual target divisor transfer, and repeated-label estimates. Actual conditional Dirichlet GRH root only. Builds on independently audited R53 sparse cross trace and R54 fixed-r setup of [R54 fixed-cofactor sparse fourth moment](fixed-even-grh-root-fixed-cofactor-sparse-fourth-r54-20270101.md). No arbitrary target factor assumption. This widens the target-selective sector, not a universal fixed-even estimate.

## 1. Positive weighted cross trace: exact exceptional test

Let K be full level, ρ at infinity or at an exact-divisor Atkin–Lehner cusp, standard harmonic normalization. Same-cusp positive trace at that cusp unitarily identified with infinity, possibly harmless translation phase in off-diagonal. For truncated real spectral |t|≤T_s=N^{Oη}, plus exceptional |Im t|≤θ/2 (θ=7/32), choose even analytic positive rational h(t) as in audited R53:
 h(t)=(t²+1/4)/(t²+1) (1+(t/T_s)^2)^{-M_0}.
Take T_s≥2, sufficiently large fixed M_0; h is bounded below by fixed positive on cutoff real and exceptional spectra, zeros ±i/2 remove poles in Kuznetsov integral, analytic in strip |Im t|≤.6. For Y≥1 polynomial in N put
 h_Y(t)=h(t)(2+cos(2t log Y)).
For real t, h≤h_Y≤3h, for exceptional t=iν, h_Y≥(1/2)h Y^{2ν}. Thus positive spectral measure dominates weights 1 on real cutoff and Y^{θ_j} on exceptional, θ_j=2ν. The same real bound keeps diagonal geometric integral O(T_s^C) independent of Y. For holomorphic part and any separate Eisenstein contribution use ordinary unweighted positive trace; Eisenstein t real, h_Y comparable. At infinity normalized Maass and Eisenstein cross trace from standard Kuznetsov with test h_Y, no primitive coefficient division. The geometric Bessel kernel |H^+(z)|≪T_s^C min(1,(Y z)^κ) with fixed κ>1/2: direct integral on real t, |2+cos|≤3, Bessel of imaginary order with usual sinh/cosh denominators yields bound polynomial T_s uniformly z>0; for Yz≤1 shift standard J_{2it} term to Im t=−.6 (order real 1.2), zeros at ±i/2 cancel crossed simple poles, test shift grows ≤Y^{1.2}, small-argument Bessel bound z^{1.2}, gamma denominators control large t and rational h gives convergence. Opposite J-term symmetric if using that convention. No derivative cost in Y for large z (real integral bounded absolutely). Thus choose κ=1.2 or slightly less. Holomorphic Petersson kernel separately with ordinary positive weight k≤poly T_s, bound min(1,z) independent Y. All polynomial T_s losses N^{Oη}.

Apply Weil, sum moduli c multiple K. For Z=√(mn), arbitrary positive indices m,n, sum c^{-1/2}gcd(m,n,c)^{1/2} min(1,(YZ/c)^κ) ≪N^o √(YZ) √gcd(m,n,K)/K. Indeed expand gcd upper by divisors d|gcd(m,n), c multiple lcm(d,K); sum c^{-1/2} min(1,(YZ/c)^κ)≪√(YZ)/lcm(d,K) because κ>1/2 (valid even when YZ below lcm). Then √d/lcm(d,K) ≤√gcd(d,K)/K. Divisor count absorbed. Hence positive cross kernel:
 |Σ_j w_{Y,j} ρ_j(m) overline{ρ_j(n)}| ≪N^{o+Oη} [1_{m=n}+√Y (mn)^{1/4} √gcd(m,n,K)/K].
Test positive and majorizes required exceptional norm; NOT claiming arbitrary spectral signs. Phases on coefficients harmless in squared norm. Negative same sign handled by symmetry. This is direct weighted variant of R53 unweighted proof, The contour/normalization and weighted positive trace were independently cross-checked. No use beyond these true cusp norms.

## 2. Fixed receiver cofactor and actual target divisor

All notation exactly density R54 §§1,5 and R52 fixed-r. Actual even N, B=N^u genuine short source prime, receiver cofactor r=N^ρ, P≈√N/r, H≈B/r, 0<ρ<u, actual v=N^(1/2−ρ) weak rough (high giant prime), actual target units. Four distinct p,z,p',z' after red-blue; level K=pp'zz'≈B⁴, unit N, W=h j p'z'−h' j' p z, j=(p−z)/r, j' similar, W unit K, true injective map (h,h') to W with support ≤H² and bounded coefficients b_W. T≈|W| dyad, T_max=B⁴/r². Completion in k pref B^-2, J dual length ≤B², canonical scale P B³, original Bessel X²=(B²/J)(Tmax/T). All same compact scales and exact moving factors. This argument only distinct branch; repeats separately §4.

Choose any actual integer divisor L0|N, ℓ=log_N L0, so full unit K. Set N'=N/L0. Exact good-Hecke inverse before e cut:
 ρ_c(N W)=Σ_{e|(N',L0 W)} μ(e) λ(N'/e)ρ_c(L0 W/e).
For fixed e|N', map W→L0W/e injective on actual integral W and unit level. Number e=N^o; no assumption L0 and e coprime. Split l=d y with d maximal K-smooth, |d|≤J, y good unit. Let P_l=∑_{y} a_{dy}λ(y), Z_e=∑_{W:e|L0 W} b_W ρ_c(L0W/e) (sign dyad fixed). Original spectral tensor expression:
 Σ_f ̅ρ∞(d) ̅P_l λ(N'/e) Z_e × Bessel.
Apply (4,4,2) with *both scalar and l L4 measured |ρ∞(d)|²* (not mixed cusp measure); n Z_e L2. l L4≤N^o √(J/d) by exact good convolution with common divisor fixed, J²≤K. Assign Y=max(1,Tmax/T) to Z_e in exceptional squared norm (outside (B²/J)^{θ/2} paid by √J).

Weighted cross trace §1 for Z_e: all m,n=L0W/e unit K, size≤L0 T/e, coefficient support ≤H², norm square ≤N^o H². Offdiagonal factor ≤√Y sqrt(L0 T/e)/K≤sqrt(L0 Tmax)/K. Cauchy L1²≤support×L2²≤N^o H⁴. Hence
 ||Z_e||_{2,Y}² ≪N^o H²[1+H² sqrt(L0 Tmax)/K]
 =N^o H²(1+sqrt(L0)/r³).
Thus n cost H(1+sqrt(L0)/r³)^1/2, permitting L0≤r⁶ with no loss, versus old generic L0≤r². Also explicit cost for larger L0; do not impose unnecessary cutoff. All polynomial N^η absorbed in fixed strict margins.

Scalar on same ∞ measure: ordinary L2 sqrt≤N^o d^1/2 from exact density at (N'/e)d and K≥√N. Sup good Hecke |λ(N'/e)|²≤N^{o} N'^θ, gives scalar L4≤d^.25 N'^{θ/4}. Separate direct alternative:
 λ(A')² ρ∞(d)=Σ_{k|A'} ρ∞(d(A'/k)²), A'=N'/e,
 by exact good Hecke product and (A',K)=1. Triangle L2 over k, same-cusp individual Fourier density ≤N^o[1+A' d/K]≤N^o d(1+N'/K); divisor sum N^o. Scalar L4≤N^o d^.25(1+N'/K)^.25. Take best of these two genuine alternatives, do not interpolate unsupported. Product with l L4 leaves favorable d^-1/4. Sum e,d N^o.

## 3. Complete distinct ratio

As density §5, baseline distinct after summing tuples B⁴/r², scale P B³ and completion B^-2, l √J paid B, n H, equals P B⁷/r³ times scalar/new n factors. Target P² B⁴/r². Therefore ratio
 ≪N^o B³/Q * min(N'^θ/4, (1+N'/K)^.25) * (1+sqrt(L0)/r³)^.5,
 exponent sufficient strict
 3u + .25 min(θ(1−ℓ), (1−ℓ−4u)_+) + (ℓ/4−3ρ/2)_+ < .5.
If ℓ≤6ρ, sparse n cost no extra. Pointwise scalar condition u<19/128+(7/384)ℓ; direct scalar density gives 8u−ℓ<1 when ℓ<1−4u, and u<1/6 when ℓ≥1−4u. If 6ρ<ℓ<1−4u, direct scalar and sparse n costs cancel ℓ, strict u<1/8+3ρ/4 (or ρ>(4u−.5)/3). If ℓ≥1−4u and ℓ>6ρ, direct scalar criterion ℓ<2−12u+6ρ. These are target-selective genuine fixed divisor conditions, no ability to choose arbitrary L0 if N lacks divisors of required size. L0=N and L0=1 not automatically powerful.

Example u=a=.155,ρ=.05, actual target divisor exponent ℓ in (.24,.44) meets direct-density criterion (check thresholds ℓ=6ρ=.30 and 1−4u=.38). In particular ℓ=.30 yields 8*.155−.30=.94<1, prior fixed-r and density L0≤r² unable to delete. Source (.155,.280,.282,.283), high giant angle .45, cofactor .05, actual target divisibility condition only, genuine strict joint open sector. Old all-target floor 19/128 insufficient. This is significant target-selective widening; NOT universal high giant.

## 4. Repeats and transfer

Zero determinant and zero dual as R52. Repeated p=p' Weil exponent 1.5u−1.5ρ−.25<0 for u<1/6. Repeated z=z' Weil exponent 2u−1.5ρ−.25<0 requires ρ>(4u−.5)/3; this is satisfied in example and in the direct-density ℓ>6ρ regime above. At very small ρ where the earlier Weil condition fails, the independent spectral repair in §5 applies. The actual fixed-r rough/small-free source and receiver transfer exactly as density §4 and R52, not modified. v high giant prime, r entire genuine complementary divisor with square detector h² appended, remains ≤substantially below v and source prime scale; weak rough condition holds. Sum per-r discrepancy harmonic then exact fixed macro labels and free blocked RH principal, restore only actual small-free and seams. No inference on arbitrary N without actual divisor. 

## 5. Independently derived repeated-z spectral repair (removes optional old Weil restriction)

For z=z', p≠p', p,z,p' all distinct, the original determinant W has common factor z. Exactly cancel it in original inverse, yielding
 e(A W0 inv(z k)/(p p' v)),
 W0=h j p'−h' j' p, j=(p−z)/r,j'=(p'−z)/r.
All original inverse masks held, particularly z unit v and k unit pp'v. Split h≠h' and h=h'.

For h≠h', W0 unit full level K'=z p p'≈B³. Mod p and p' this follows nonzero h,j and units; mod z,
 W0 ≡ p p'(h−h')/r mod z,
nonzero because 0<|h−h'|≤2H<<B≈z. For fixed actual triple p,p',z, map h,h'→W0 injective: slopes j p',j'p with gcd dividing gcd(j,j'), primitive increments at least p,p'≫H, since 0<|j|,|j'|≪B/r and p,p' prime distinct/units. Thus coefficient norm≤H N^o, max T_max'=B³/r². Complete k against pp'v, pref B^-2, dual J≤B², exact cusp 1/(pp') level K', scale P B^(5/2), Bessel X²≈(B²/J)(Tmax'/T), no new high arch t. A and W0 unit K', good inverse Hecke as usual ρ_c(A W0)=Σ_{e|(A,W0)} μ(e) λ(A/e)ρ_c(W0/e), arbitrary e|A N^o. Split l=d y d K'-smooth. Use ordinary (4,4,2) exactly R52, but scalar density at (A/e)d now bounded by N^o d(1+√N/B³), so scalar L4 ≤N^o N^(θ/4)d^.25(1+√N/B³)^.25. l L4 common good divisor expansion: index ≤J²/(d k²), ordinary LS gives factor (1+J²/(d k² K'))^.25, bounded ≤N^o B^.25 uniformly. Thus l L4 ≤N^o sqrt(J/d) B^.25, after J-side Bessel factor ≤N^o B^(5/4)/sqrt(d). n weighted L2 ordinary DI9.1 ≤N^o H since Tmax'/K'≈1/r², actual IY/K'≤1, no weighted sparse test needed here. No target divisor splitting needed in this branch. Sum e,d N^o. Number actual label triples ≪B³/r² by the two genuine congruences p,p'≡z mod r (r<B). Aggregate completion gives
 F_rep,z,distinct-h ≪ N^o P B^(23/4)/r³ * N^(θ/4)(1+√N/B³)^.25.
Relative to target P² B⁴/r² this is B^(7/4)/Q times scalar, exponent (7/4)u−.5+θ/4+(.5−3u)_+/4. For u≤1/6, equals u−.375+θ/4<0 (θ/4=7/128), fixed margin. Thus strict for all intended u≤1/6, independently of ρ or L0.

For h=h', W0=h z(p−p')/r, cancel z once more from inverse, leaving ordinary e(A h(p−p') inv(k)/(r p p' v)) interpreted with integer (p−p')/r. Numerator nonzero, original z unit v mask retained. Ordinary incomplete Weil k against modulus pp'v and gcd(A h(p−p')/r,v) harmonic sum as R52. For fixed h and label triple, pp' unit numerator because (p,p') distinct, h≪B, difference quotient (p−p')/r unit p,p'. Sum over admissible v subset bounded by full nonnegative gcd harmonic. If any extra prime-unit k flag from normalization is left, remove by at most two Möbius terms (when dividing v automatic); ratio unaffected. Count h not H² and label triples B³/r², giving F≤N^o H B⁴P^(3/2)/r², ratio H/√P with exponent u−.25−.5ρ<0. Repeated p=p' branch from R52 already strict u<1/6, exponent 1.5u−1.5ρ−.25<0; h=h' handled cancellation and two Möbius terms as there. Fully repeated zero diagonal and nonzero quick Weil unchanged. Distinct W=0 impossible and zero dual unchanged. Therefore the optional old repeated-z Weil restriction in §4 can be removed with this explicit spectral branch. All other actual fixed-r preliminary hypotheses (0<ρ<u≤1/6, weak rough v, target unit etc.) stay unchanged. The repeated branch exponents and actual mask treatment were independently cross-checked. The resulting chart is target-selective, not an all-target claim.
