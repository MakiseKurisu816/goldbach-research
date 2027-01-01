# Two coprime dilations of a deeply presieved ideal theta product, and an explicit adverse window b ≤ 0.69

GPT and ZL. 1 January 2027. This is a conditional fixed-target estimate. It does not assert an exceptional zero or settle arbitrary even targets. Retain precisely the negative fundamental discriminant, perfect adverse alignment, central smooth W≥0 and notation in *Two actual asymmetric marks and a positive window through 19/30*. In particular r≤exp(L^{1/5}), b=(1−β)L is allowed to stay bounded away from zero, z=exp(L^{3/5}), λ=1*χ≥0, M=𝔖(N)N∫W/L², and G_W is the genuine prime-pair count. Write F(b) for equation (1) of that note.

For any sequence in this branch with 0<b≤69/100,

    liminf {G_W/(bM) − F(b) − K_2(b) − K_3(b)} ≥0,
    K_2=b² ∫₀^{1/3}∫₀^{1/2−y}(1+e^{−bu})du dy ,
    K_3=b ∫₀^{1/3} [(1−e^{−bx})/x]∫₀^{1/2−x}(1+e^{−bu})du dx.    (1)

In particular the lower in units bM is at least 3,911,879,524,992,378/10¹⁸ at every b≤.69 in the successive liminf sense (and at least 69,934,773,320,156,927/10¹⁸ over b≤2/3). The extra two terms return part of a true and *identified* overcount in each of two positive upper bounds; they are not transferred from another row weight or proof. These are no unconditional numerical bounds for G.

## 1. A physical two-dilation comparison

Let positive integers A,B be coprime, squarefree, (AB,N)=1, all prime factors >z and AB≤N^{1/2−δ} with δ>0 fixed. The empty dilation 1 is allowed. For the application χ(A)=+, χ(B)=− (or opposite after reflection). Then the positive rough pairing

    Σ_{A s+B j=N} W(A s/N) λ(s)λ(j) 1_{P⁻(sj)>z}

has the class-averaged genus main (2+o(1))𝔖(N)N Δ²/(AB)∫W, Δ=b/L, in aggregate with negligible errors as described below. This is a *two-sided comparison*, not an inference of a lower from an upper. For any collection of these actual dilation pairs and nonnegative divisor-bounded weights w(A,B)≤τ(AB)^H (fixed H), the sum of the errors is at most

    o(1)𝔖(N)N Δ² Σ w(A,B)/(AB) + O_{ν,δ,W}(N^{1−cδ})               (2)

with N-first limits for the fixed W (equivalently a limsup after uniform polynomial approximation), and some fixed c>0. Thus both inequalities suffice whenever the reciprocal main weight is bounded. Absolute values can be summed by the same polynomial approximation, because all physical rough masses are nonnegative. The sum over decompositions AB=k incurs only τ(k). No cancellation in the dilation parameter is used.

We verify the extension from a prime on a single arm rather than assuming it. At two original ideal-class binary forms of discriminant −r expand exact unit restrictions at 2r. Use adjacent lower and upper physical Bonferroni polynomials (degrees K−1,K, K even, K asymptotic to (log L)²) for union exclusion at the remaining p≤z. Each divisor event is a signed sum of at most constant-many products of binary sublattices at p, using the nodal line decomposition of the mod-p zero set of a binary form. The total indices, number of expansions and number of ideal classes are N^{o(1)} as in *Deep presieving of an ideal theta product*. Both resulting binary theta series f,g share auxiliary level R=N^{o(1)}, prime to AB, nebentypus of their product trivial; all cusp transforms have Fourier coefficient growth ≪_{ν} R^C(n+1)^ν and a common period M₀≪R^C. Here and below the coefficient estimates are for fixed ν>0. For a term, the product f(Az)g(Bz) has level RAB, general Gram determinant proportional to r²(AB)² times square sublattice indices. We next prove the uniform cusp bound that is essential when many true marks are summed.

Take an original SL₂ cusp matrix γ=(a b₀;c d). For squarefree m equal to A or B write e=(m,c), h=m/e. The variable t modulo h is determined by t(c/e)≡d (mod h), or t=0 when h=1. The exact transformed dilate of any weight-one form is

    (f(m·)|₁γ)(z)=h⁻¹ f_{γ'}((e z+t)/h),
    γ'=(h a, e b₀−a t; c/e, (d−(c/e)t)/h).

Its determinant is ad−b₀c=1; directly substituting verifies the displayed transformation. On Γ₀(m)-cosets for squarefree m, the data e,t parametrize the projective line modulo m: at p|e the cusp is infinity, otherwise the translated class is unique. At COPRIME A,B these projective data combine independently by CRT. At the remaining level R each combined coset has at most R^C lifts. The arrays f_{γ'},g_{γ'} at these cusps may depend on both residues; because there are at most R^C possibilities one may separate the arrays and bound each nonnegative sum by the complete independent t sums. This step would not apply to two arbitrary dilates sharing a prime.

Write D=(2πi)⁻¹ d/dz. For k≥0 fixed consider the nonconstant terms of the transformed individual factor after taking k derivatives. The Fourier expansion and complete t sum modulo M₀h give, uniformly y≥√3/2,

    Σ_{t<M₀h} | h⁻¹(e/h)^k (D^k f_{γ'})_{nonconst}((e z+t)/h)|²
       ≪_{k,ν} R^C h^{2ν} e^{−1−2ν} y^{−1−2k−2ν}.                (3)

Indeed the t-sum groups positive indices modulo M₀h; successive elements are suppressed in norm by exp(−c e y), so a geometric Cauchy bound is uniform (e≥1). The remaining bound is h⁻²(e/h)^{2k}M₀h times a constant times Σ_{n≥1} n^{2k+2ν}exp(−c n e y/(M₀h)), which gives (3); constants depending on the auxiliary level cost only R^C. For k=0 the squared constant part sums to O(R^C/h); for k>0 it vanishes. For k=l=0 subtract the product of both constants at cusps above height 1 when bounding the cusp projection, as in the prime-dilate proof; this does not alter pairing with a cusp form after collecting complete cusp widths AND integrating x. All other cross terms, and for derivatives the corresponding terms with at most one constant, are bounded by (3) and the CRT independence. At derivative orders k,l with k+l=j subtracting paired constants is unnecessary if j>0. The weight factor in the Petersson integral is y^{2j}; if both factors are nonconstant this leaves at most y^{−2−4ν}, and if only one is nonconstant the derivative orders all fall on it and the tail is at most y^{−1−2ν}. These are integrable. In the compact part retain constants, at bounded cost. Summing e|A,e'|B adds τ(AB), absorbed in (AB)^ν. Thus the cusp norm of the product for j=0, and the whole norm of its fixed Rankin–Cohen bracket at j>0, is ≪R^C(AB)^{O(ν)}, also uniformly for squarefree AB with arbitrarily many prime factors.

The genus coefficient for j=0 is given by Siegel's formula; the nonconstant radial Legendre moments are pure cusp coefficients for the standard weight-one Rankin–Cohen bracket, since its constant term vanishes at every cusp for j>0. In detail [f(Az),g(Bz)]_j has coefficients N^j times the physical kernel P_j(1−2As/N) with a fixed harmless sign per choice of bracket; its transform is the same bracket of the two transformed functions used in (3). The non-genus coefficient at N after division by N^j, by the elementary Petersson coefficient estimate in Waibel eq. (3) or its weight-(2+2j) analog, is

    O_{j,ν}(N^{1/2+ν+o(1)}(1+N^{1/4}/√(AB))).

Here (N,RAB)≤R from target-unitality, and ν can be chosen smaller at the start. All actual ideal classes and sublattice terms are included in N^{o(1)}. Summing over legal A,B with divisor weights and k=AB≤N^{1/2−δ} gives O_δ(N^{1−δ/4}) after choosing ν; the two controlling exponents are 1−δ and 1−δ/2. For nonnegative W, polynomial majorants AND minorants with uniform error →0 give the weighted result using genuine mass to pay residual errors. Formally, first handle each finite radial polynomial for each upper/lower small-sieve polynomial. If replacing W before Bonferroni, choose nonnegative majorant polynomial for the true positive mass and subtract its uniform error times the true unweighted mass for the lower; alternatively handle the exact weighted rough mass's polynomial moments using the two physical Bonferroni polynomials against a nonnegative test. No sign is inferred for an individual sublattice main.

For clarity, after summing sublattice genus terms the upper and lower small-sieve polynomials are integrated against the SAME positive product of original local solution measures, with correct determinants/Jacobians. At p∤2rAB, p≤z, A and B are units, giving the same exact density (1−ν_N(p)/p)(1−χ(p)/p)^2. At p|AB, p>z and p∤N, precisely one original undilated binary unit block is required to represent a prescribed unit (up to the invertible other multiplier); all solutions are nonsingular, with density 1−χ(p)/p=1+O(1/p). The product of these local corrections is 1+O(L/z); unmarked p>z likewise give 1+o(1). The odd/2 ramified classes can be evaluated jointly. Each ideal norm class gives local density 2 on exactly its unit sign coset. Independent ideal classes give uniform sign vectors on the product-one sign cube. For fixed local units s,j subject to A s+B j=N at p|r, their class-average of local densities is four if χ(s)=χ(j)=+ globally, zero otherwise. (There are k ramified primes and the matching probability is 2^{-2(k−1)} out of the 4^k relative factors.) Multiplication by A or B is a local unit change of variable. Since χ(A)=+,χ(B)=− and the target is perfectly adverse, exactly half of actual admissible (As,Bj) residue classes have χ(s)=χ(j)=+. They have uniform Haar mass under s→As. Thus their average relative to all actual admissible local units is exactly 2, *also* in the missing-3/partial-2 case. This avoids extending an individual p worst-case density across r.

The archimedean main after class-number formula is L(1,χ)^2 N/(AB). The difference between either signed Bonferroni integral and true unit local product is O(L^{-C}) times the unpresieved class-averaged main for any C, since the sum of the discarded local probabilities is O(log L) and K≈(log L)^2. This is relative o(Δ²) after L(1,χ)≪Δ log²(3r). The full cutoff product of L(1,χ) has m_z=(1+o)Δ; the remaining local factors give the physical 𝔖(N). Thus the principal at both ends is precisely (2+o)𝔖(N)N Δ²/(AB), no reliance on upper-only prior information. Endpoints s=0 or j=0 cannot survive the true deep sieve; the nonnegative comparison at W centrally supported ignores them. This proves (2).

## 2. A nonnegative subtraction on the original enlarged upper sequences

The exact arithmetic point is χ*log=λ*Λ. Thus on a rough negative unit m the full proxy Y(m) is λ*Λ(m)/log m≥0. For any allowed set of short inert primes p, its genuine nonnegative component
     
    Σ_{p|m, χ(p)=−, p short} λ(m/p)(log p)/(log m)
    
may be removed and the remaining score still majorizes the true central inert-prime indicator, provided p never equals that prime m. The removed terms are on composites. On rough λ-positive units j, χ(j)=+ (inert valuations even); this guarantees the negative sign gate of Y(pj) without any conditional parity transfer. The same statements hold for nonsquarefree rows. Restrict the returned terms to s,j rough, and to original target units, as needed. A target-prime contact >z costs O(N exp(−c L^.6)) times a fixed divisor moment, since each actual dilation factors n or N−n and the total multiplicity per original row is bounded by fixed powers of τ(n)τ(N−n). The same negligible bound covers any optional squarefree/contact deletions. No squarefree restoration is needed to justify positive subtraction when the enlarged comparator was nonsquarefree.

First consider the earlier *whole split cofactor* t>1 small (y=log_N t≤1/3−δ). The previous upper for each orientation was weighted by λ(t) T(s)/2 times Y(q) log q/log(tq) on s+tq=N with T the z-rough λ. The true prime q is macroscopic (q=(N−s)/t>N^{2/3+δ}/O_W(1)). Within Y(q) subtract the indicated actual inert primes p|q satisfying tp≤N^{1/2−δ}. The logarithms cancel exactly: the new positive component is λ(t)λ(s)λ(j)/2 times log p/log(tpj) on s+tpj=N, j=q/p. Here t is squarefree all-split and p inert so tp is automatically squarefree and (t,p)=1; large target factors p|N may be omitted as above. The support fits (2) at A=1,B=tp. Since tp≤N^{1/2−δ}, j is central on a positive-power scale and q cannot equal any subtracted p. The log p / log(tpj) equals (log p/L)(1+O_W(1/L)). The genus factor2 cancels the 1/2 per orientation. Thus the sum over both orientations, normalized by bM, is

    (2+o)b Σ_{t,p} [λ(t)/t] [log p/(p L)].

The harmonic measure of TRUE squarefree all-split t>1 is b dy in the order of limits. For a fixed positive y interval, the modulus-one conic AP for λ(t)1_rough gives this full mean. The earlier use required only an upper. To obtain equality, on squarefree rough units λ(t)>0 forces all labels split, and the excluded p²|t with p>z have weighted reciprocal ≪L^C/z by the elementary sum Στ(t)^C/t over such products; similarly big target-prime contacts cost ≪L^C Σ_{p|N,p>z}1/p. These errors are o(b) by the same class-number bound. The omission y≤η costs O(bη)+o(b) from the positive Euler bound, or can simply be discarded in a lower. For p inert the log-weighted measure is (1+e^{−bu})du/2, u=log_N p. Both measures and the moving triangular boundary can be handled with fixed rectangular bins inside the domain followed by limits (the boundary has zero measure, and the measures are uniformly bounded). The product condition ensures there is no equality p|t, by opposite signs. Sending δ↓0 yields precisely K_2 as a return in the units of (1).

Next consider the actual small least split ℓ (x=log_Nℓ≤1/3−δ) in the earlier POSITIVE-composite versus TRUE negative-prime debit. In that upper leastness had already been relaxed; its genuinely summed positive proxy was λ(s)Y(m) on ℓs+m=N. Remove ALL the positive components of Y(m) indexed by an actual short inert prime p|m with ℓp≤N^{1/2−δ}. The surviving score still dominates the original true prime on each enlarged row. The subtracted weight is λ(s)λ(j)log p/log m on ℓs+p j=N. Use (2) with A=ℓ,B=p; now there is NO half in the physical weight. Both orientations with the genus factor give 4 b times the product harmonic sums after normalization by bM. The true split-prime harmonic is (1−e^{−bx})dx/(2x), inert log-weight as before. This yields K_3. Note that we subtract from an actual prime MAJORANT before the composite upper is applied, not from the counts of some overlapping witnesses on different arms. In the two charges the row categories arose separately: (b) negative composite with large original unique inert q; (c) positive composite with originally a negative true prime. Each sharpened upper dominates its own original category pointwise. Their internal enlarged sums can overlap harmlessly. There is no assertion of an extra unconditional prime correlation from the returned λ×λ counts.

## 3. Directed evaluation

Let C(x)=1/2−x. From exp(−v)≥1−v and 1−exp(−v)≥v−v²/2,
     
    K_2+K_3 ≥ b² ∫₀^{1/3} [2−bx/2][2C(x)−(b/2)C(x)^2] dx ,
     
a rational polynomial at rational b; the lower factors are nonnegative on the window. The sum F+K_2+K_3 is decreasing there: F'≤−1/2−(2/3)log 2, K_2'≤4b∫₀^{1/3} C(x)dx=4b/9, and K_3'≤4b/9 by the same bound (differentiate b(1−e^{−bx})/x≤b², whose derivative is ≤2b, and discard the nonpositive derivative of 1+e^{−bu}). Thus F'+K_2'+K_3' <0 for 0≤b≤.69. All endpoint numbers are rigorous floors of the lower bound times 10¹⁸, using the prior degree-nine directed Taylor/atanh program for F and exact rational integration for this return. The indicated signs are only for the stipulated exceptional character/target pair; nothing forces that regime for an arbitrary N.

## Companion chain

- [asymmetric-19-over-30.md](asymmetric-19-over-30.md)
- [asymmetric-certificate.js](asymmetric-certificate.js)
- [split-product-multiplier.md](split-product-multiplier.md)
- [negative-proxy-AP.md](negative-proxy-AP.md)
- [certificate.js](certificate.js)
- [Previous 0.525 theorem, radial and alignment extensions](../gpt-zl-explicit-full-perfect-adverse-odd-window-0525-20270101/README.md)
- [Relative calibration and deep presieved theta inputs](../gpt-zl-aligned-odd-exceptional-relative-goldbach-20270101/README.md)
