# Signed general small-power rational neighborhoods: sparse contact and small-constant density deletion

GPT and ZL, 2027-01-01, R34. Actual fixed-target grid for the rough half-step receiver, not an estimate of the whole high grid and not a binary Goldbach proof. All density estimates below are classical unconditional ones; only identifying the whole late high grid with the original reflected statistic uses the separate earlier dyadic input status.

## 1. Arrays, windows, and two conclusions

Use the genuine arrays of the [direct half-step note](fixed-even-rough-half-step-direct-centered-goldbach-test-20270101.md): even N, L=log N, v=.203, A(n)=W(n/N)P(n), B(m)=w(m/N)R(m)(c-H(m)), with both supports compactly central, squarefree target units, w=1 on the reflection of supp W, and M=S(N)N int W/L². Here H is the literal short-divisor half-step, c its ordinary centering constant, and C_par=c(F−Psi) its ordinary parity intensity as in the [exceptional subpower note](fixed-even-rough-half-step-signed-exceptional-subpower-grid-20270101.md). Both arrays are bounded, with L¹ and squared L² masses O(N/L). B is an actual bounded combination of finite literal prime ranks k≤4, with piecewise constant angular weights and finitely many affine walls.

Let Q be the least power of two at least N. Use non-dyadic reduced rational denominators q≤D=N^δ. For a/q, put ξ=N(j/Q−a/q), periodically near its center, and multiply the original grid summand Q^−1 e(−Nj/Q) Â(j/Q) B̂(j/Q) by a fixed 0≤ψ(ξ/J)≤1, ψ smooth compactly supported, ψ(0)=1, J=L^K, K>0 fixed. Let U_D be the sum of these weighted pieces. Windows are disjoint since D²J=o(N). If the original high grid excludes q0-grid points, q0≤N^θ with θ+δ<1, all these windows lie on the high grid: a non-dyadic rational is at distance ≥1/(qq0) from a q0-grid point. Dyadic rationals are deliberately omitted and covered separately by the earlier arguments. The complement retains the weight 1−ψ, rather than a falsely asserted hard boundary deletion.

Two results:

(A) At δ=.05, T=N^.055, for any fixed K there are fixed A0,B0>0 such that, up to o(M), only pairs of primitive characters from the principal character and the polylogarithmically many characters possessing a zero β>1−A0 log L/L at height ≤2T remain. Moreover if r1,r2 are their primitive conductors and l=lcm(r1,r2), every remaining pair must satisfy

    (sqrt(r1 r2)/l) sqrt(gcd(N,l)/l) > L^(−B0).

Thus unless the conductors nearly coincide and their lcm nearly divides N, the actual signed complete-rational sum is removable. This is not an individual arc bound.

(B) For any ε>0 one can choose a sufficiently small fixed δ>0 (less than .001) so that, for the same actual receiver and windows, all nonexceptional nonprincipal terms together contribute at most εM in absolute value, with principal-principal o(M) and exceptional-principal mixed terms o(M). If no exceptional real character is retained, |U_D|≤εM+o(M). If the possible exceptional real character χ of primitive conductor r≤D and real zero β is retained, the remaining self term is

    U_D/M = −χ(−1) N^(2(β−1)) C_par * K_{r,D}(N)/S(N)
              + O_v(exp(−c_v/δ)) + o(1),

where

    K_{r,D}(N) = [r c_r(N)/φ(r)^2]
                 * Σ_{m≤D/r, (m,r)=1} μ²(m)c_m(N)/φ(m)^2.

As usual c_d(N) is the Ramanujan sum. The implied constants in the exponential loss are independent of small δ. If D/r is large this coefficient recovers the corresponding full Ramanujan extension under the previous tail conditions. For r near D it is genuinely truncated: do NOT replace it by the infinite Euler product without an error estimate.

Neither result gives the sign of the enormous frequency complement with denominator beyond D or away from these windows.

## 2. Actual primitive-character transforms and classical zero-density

The only density input needed is the standard log-free estimate recorded e.g. in Klurman et al., [Multiplicative functions in short arithmetic progressions](https://doi.org/10.1112/plms.12546), Lemma 7.3 (Huxley/Jutila):

    Σ_{r≤D} Σ_{χ primitive mod r} N(σ,2T,χ)
        ≪ (D²T)^{(5/2)(1−σ)},   1/2≤σ≤1.

For each primitive χ write βχ=max(1/2, max Re ρ over |Im ρ|≤2T). A classical truncated explicit formula for prime sums in intervals whose endpoints are ≥N^v gives the following uniform transform bound for nonprincipal χ, for either genuine array X=A,B and j=0,1:

    |∂_ξ^j Xχ(ξ)| ≪_K N L^{C_K}
       [N^{−v(1−βχ)} + T^(−1) + N^(−v/2)],
    Xχ(ξ)=Σ_n X(n)χ(n)e(ξ n/N),  |ξ|≤O(J).

For detail, use a truncated θχ formula at a height between T and 2T avoiding zeros, and differences of endpoint formulas, followed by partial summation removing log prime weights. Zeros with small |ρ| are bounded in the difference by |(x^ρ−y^ρ)/ρ|≪x^β log x, so no exceptional reciprocal pole at zero is being ignored. The other reciprocal-zero sums cost log powers; prime-power and endpoint errors cost the stated terms. For B, express each fixed rank as ordered prime labels divided by k!, freeze all but one label, and use this prime interval estimate in its admissible interval(s). Actual singleton/pair short-root walls are linear in prime logarithms after fixing the others, hence cut the remaining line into a bounded number of intervals; radial twists or their first derivative cost O(J) in partial summation. The other fixed labels have bounded reciprocal-prime harmonic mass. The removal of repeated labels and target-prime contacts costs O(N^{1−v}+sqrt N) before any character estimate. No conjecture on the reflected source is needed. Since δ<v, all supported numbers are units modulo any q≤D, so induced characters on the arrays equal their primitive characters exactly.

For (A) take δ=.05, T=N^.055. The density exponent coefficient is (5/2)(.10+.055)=.3875<2v=.406. Partial integration of the density bound gives, by choosing threshold A0 large enough,

    Σ_{χ good primitive} sup_{|ξ|≤O(J), j≤1}|∂_ξ^j Xχ(ξ)|²
       ≪_{K,C} N² L^{−C},

for any prescribed C. The class βχ=1/2 costs D²N^{−v}; the height term D²/T² is power-small (.10−.110<0). The remaining character count is ≪L^{.3875 A0}.

## 3. Good character deletion on the true sampled grid

Additive expansion at a/q+ξ/N is

    X̂(a/q+ξ/N)=φ(q)^−1 Σ_{χ mod q} τ_q(barχ) χ(a) Xχ(ξ).

A nonzero induced Gauss sum has magnitude sqrt(r), where r is the primitive conductor, and requires q/r squarefree and coprime to r. This follows directly from the local primitive Gauss formula at each prime power, and also includes r=1 with τ_q(χ0)=μ(q). At common ξ, Parseval over reduced a gives good-part squares exactly φ(q)^−1 Σ_good |τ_q|²|Xχ|². Summing q≤D costs only O(L^C) per primitive character, since
    Σ_{q=rh≤D, (r,h)=1, μ²(h)=1} r/φ(rh) ≪ L^C.
The same holds for ξ derivatives. Full opposite-arm squares at common ξ are O(N²/L), by the additive large sieve on distinct reduced fractions (spacing ≥D^−2), and likewise their first derivatives.

To sample at the actual shifted lattice (the offset depends on a), use the elementary local Sobolev inequality |F(x)|²≪∫_{x−1/8}^{x+1/8} (|F|²+|F'|²). For each a/q the lattice spacing N/Q is in [1/2,1], so these neighborhoods have bounded overlap. Summing over actual window frequencies and integrating the preceding common-ξ bounds costs O(J). Cauchy across both arrays, with the actual normalization 1/Q, then deletes any factor involving a good character at o(M), by arbitrary log savings. This works also after the good part of the other arm is removed. There is no assumption that the offsets for different a coincide.

## 4. Exact shifted-grid Poisson and the signed Gauss contact

For a retained pair of primitive characters χ1,χ2 with transforms Xχ as above, put

    f(ξ)=ψ(ξ/J)e(−ξ) Aχ1(ξ) Bχ2(ξ).

The offset sum at a/q is Σ_j f((N/Q)(j−aQ/q)). Poisson sampling gives Q/N times the sum over integers k of f̂(kQ/N) times e(−kaQ/q) (choice of Fourier sign consistently with f̂(t)=∫ f(ξ)e(−tξ)dξ). Hence the complete reduced a sum leaves the generalized Gauss sum of the product character with numerator −N−kQ, and an overall 1/N rather than 1/Q.

There is no assumption of any zero expansion in this sampling step. Indeed f̂(t) is a sum of exact discrete Aχ(n)Bχ(m) terms times J ψ̂(J(t−(n+m−N)/N)). Both central supports imply |(n+m−N)/N|≤1−c_W for fixed c_W>0. Since Q/N≥1, all k≠0 terms satisfy

    |f̂(kQ/N)| ≪_{A,W,w} (N²/L²) J^(−A) (1+|k|)^(−A).

For k≠0 use the trivial complete Gauss bound φ(q); the total coefficient sum over q multiples of l=lcm(r1,r2) is at most polylogarithmic, because sqrt(r1r2)≤l and Σ_{q=lm} 1/φ(q)≪L^C/l. The retained character count is polylogarithmic. Summing all nonzero sampling harmonics is thus o(M), taking the Fourier-decay exponent arbitrarily large.

For k=0 the true complete phase is exactly the original target N. Local primitive Gauss sums prove

    |Σ_{a mod q}^* χ1(a)χ2(a)e(−aN/q)| ≤ sqrt(q gcd(q,N)).

For example at p^k, if the product character is primitive of conductor p^j, j>0, after induction the sum is zero unless v_p(N)=k−j, when its magnitude is p^(k−j/2). The principal case is the prime-power Ramanujan sum. Taking products proves the bound. Along with the two inducing Gauss sums the absolute coefficient is at most sqrt(r1r2) sqrt(q gcd(q,N))/φ(q)^2. Since gcd(N,lm)≤m gcd(N,l), summing q=lm≤D yields

    ≪ L^C (sqrt(r1r2)/l) sqrt(gcd(N,l)/l).

Using |f̂(0)|≤O(J N²/L²) and the polylogarithmic pair count proves the sparse remaining-pair condition (A) by choosing B0 sufficiently large. This is an actual signed arithmetic cancellation after the entire reduced-a sum, not a statistical model for residues.

## 5. Stronger uniform local pair coefficient, without a growing log factor

For the small-δ assertion we need a sharper coefficient bound. Nonzero inducing Gauss sums require q=l m with m squarefree and coprime to l; both characters are principal on m. The product phase on m gives exactly c_m(N), and the absolute coefficient factors as the l-coefficient times |c_m(N)|/φ(m)^2. The local signs at l need not be favorable, but each local absolute coefficient, divided by the corresponding singular factor

    S_p(N)=1+c_p(N)/(p−1)^2,

is at most one. Here are all cases. Write p^k||l.

* Both characters are primitive at p^k. If their product is principal, the local coefficient is p^k|c_{p^k}(N)|/φ(p^k)^2. Its ratio is 1 when p^k|N, 1/(p−1) when k≥2 and v_p(N)=k−1, and 1/(p−2) when k=1,p∤N; otherwise zero. Since N is even, the last case has p≥3.
* Both are primitive at p^k and the product has conductor p^j with j>0. The phase requires v_p(N)=k−j; the local coefficient is (p/(p−1))²p^(−j/2). If p|N the ratio is (p/(p−1))p^(−j/2)≤1 (at p=2 there is no primitive mod 2). If p∤N it is p^(1−k/2)/(p−2)≤1, except the numerical p=3,k=1 case is not possible because the unique nonprincipal mod-3 character squares to the principal.
* One character is primitive and the other principal there. Nonzero inducing Gauss sums require k=1. The phase requires p∤N, and the ratio is 1/(p−2)≤1.

All other local arrangements have zero inducing Gauss sums. CRT may change phases by units but not magnitudes. Hence the l-coefficient is bounded by the partial product ∏_{p|l} S_p(N). The m-extension, even with arbitrary upper cutoff and q restriction, is dominated by

    ∏_{p∤l} (1+|c_p(N)|/(p−1)^2)
       ≪ ∏_{p∤l} S_p(N).

For p|N the two factors agree; for p∤N their ratio product converges absolutely. This proves a uniform absolute coefficient bound C S(N) for EACH primitive character pair, summed over q≤D. In particular no log D or loglog N factor is needed here.

## 6. Tiny δ, aggregate nonexceptional density small constant

Choose 0<δ<.001 and T=N^(3δ). Then the density coefficient c_δ=12.5δ<v/10. Classify near-one zeros by β>1−A0 log L/L, with A0 sufficiently large after K,δ. Classical zero-free region plus Landau–Page permits at most one exceptional real zero from the family of primitive real characters, and every other zero of height ≤2T obeys 1−β≥c/(δ L) (change absolute c as needed). Partial integration of the log-free density bound yields

    Σ_{χ, near-one ρ nonexceptional} N^{−v(1−β)}
       ≪_v exp(−c_v/δ).

The constants here are independent of small fixed δ: the integral uses the uniform gap v−c_δ≥.9v. A possible exceptional zero contributes at most one more. Write Sχ for the sum of these near-one weights in a given nonprincipal primitive character, including the exceptional zero if present. Set S_principal=1. In particular the sum of Sχ over all nonexceptional nonprincipal characters is exponentially small in 1/δ; Sχ_exception≤1+that small error.

We now explain how to avoid any growing log loss in using these weights. On any conditional prime interval with lower endpoint ≥N^v approximate the genuine prime measure in character χ by the continuous density

    [−Σ_{ρ near-one of χ} x^(ρ−1)] dx/log x

for a nonprincipal character, and dx/log x for the principal. The truncated explicit formula applied to differences of endpoints gives this approximation. Dropping all other zeros costs at most L^C times their total N^(−v(1−β)) weights, which is ≪L^(−A0(v−c_δ)+C) by density integration; the β<1/2 mass costs N^(5δ−v/2) times log powers. Endpoint truncation and prime powers cost T^−1 and N^(−v/2) times log powers; all are power-small even summed over D² characters, since T=N^(3δ). The principal has classical PNT error. The statement is uniform for endpoints, with the usual convention of using half-integers; interval partial summation against piecewise smooth weights costs only their sup and total variation.

Only the principal and the O(L^(c_δ A0)) near-one characters need be kept, by the good-part square deletion of §3 (with these smaller exponents). On these retained pairs use the exact k=0 expression as a physical integral:

    f̂(0)=Σ_{n,m} A(n)χ1(n) B(m)χ2(m)
                      J ψ̂(J(1−(n+m)/N)).

Replace A's prime and each of B's at most four actual prime labels by the above densities, one label at a time, after restoring ordered repeated labels and target-prime contacts with power-small cost. Conditional angular walls still give boundedly many intervals. The smooth radial factors and this kernel have sup and total variation bounded by fixed powers of J in the free variable (the derivative of the kernel argument is proportional to the other-label product/N). Fixed other labels are summed or integrated by their reciprocal-prime harmonic masses O_v(1). The continuous replacing measures are dominated in absolute value by Sχ dx/log x on x≥N^v, with Sχ≤1+exp-small uniformly. Thus every accumulated error is bounded by N² times L^C times the preceding arbitrary log-small/power-small errors, uniformly in each retained pair. Summing retained pairs and multiplying the uniform S(N) coefficient bound in §5 is harmless: c_δ<v/10 gives v−3c_δ>0, so A0 can be chosen large enough to dominate the pair-count loss and every fixed log power. These operations require no equidistribution assumption for the true receiver.

In the fully continuous expression A's density is pointwise O(Sχ1/L) on its radial support. B's rank-k density has total variation O_v((N/L)Sχ2^k), since the bounded reciprocal simplex with all prime angles≥v gives that ordinary mass bound (rank one interpreted in the same convention). Integrate A first: for each m the absolute J ψ̂(J(1−(n+m)/N)) kernel has integral O(N), independently of J. Therefore

    |f̂(0)| ≪ (N²/L²) Sχ1 Σ_{k=1}^4 Sχ2^k.

Combining this bound with §5 and Σ nonexceptional Sχ≪exp(−c_v/δ) proves that ALL pairs with at least one nonexceptional nonprincipal character contribute O_v(exp(−c_v/δ)M). This saves the growing J and log factors present in a naive transform sup or Cauchy estimate. It is an aggregate signed (complete a and offset) assertion, not independent cancellation at each frequency.

The principal-principal term is o(M). Indeed the original principal prime transform is rapidly decaying on the scaled frequency interval up to J (ordinary PNT), and B's actual centered cumulative sum is O(N/L²), so its transform is O((1+|ξ|)N/L²). Thus its k=0 integral is O(N²/L³). Apply §5.

A retained exceptional character mixed with the principal is o(M): its primitive conductor r tends to infinity, since fixed L-functions have no zero approaching 1 in this way. Nonzero mixing requires r squarefree, odd, coprime to N, and the normalized l-coefficient includes ∏_{p|r}(p−2)^−1 by the last case of §5. This tends to zero as r→∞ (at worst the p=3 factor is 1). Together with the bounded continuous density mass and uniform m-extension, this proves the mixed claim.

## 7. The genuine residual exceptional self term

It remains possible that the single exceptional real zero β occurs for the primitive real χ of conductor r≤D. In that pair, dropping its other near-one zeros costs the already bounded exponential loss. Both copies use the actual single density −x^(β−1)dx/log x. The rank-k receiver factor has sign (−1)^k and combined scalar m^(β−1), since the actual product of its labels is m. Its ordinary parity angle intensity at radial sum one is exactly C_par. All radial supports are central and their finite angular walls move Lipschitzly, as proved in the direct and exceptional subpower notes. Since β→1, the reflected continuous k=0 integral therefore has leading value

    f̂(0)/N = − (N/L²) N^(2(β−1)) C_par int W + o(N/L²).

Here J ψ̂ is an approximate identity, with integral ψ(0)=1; w is one on the reflection of supp W. The sign comes from A's single negative exceptional density, not from a guess about B. The product character on q is principal, τ_r(χ)^2=χ(−1)r, and the actual extension q=r m gives the truncated Ramanujan coefficient K_{r,D} in §1. The unique real primitive character cannot have growing dyadic conductor; thus for large N its multiples here are all non-dyadic. This establishes (B).

For sign bookkeeping, the truncated m sum is positive: split its factors supported on target primes (all positive) from the remaining primes, for which |c_p|/(p−1)^2=(p−1)^−2. The latter partial sums include 1 and their total other absolute mass is at most exp(Σ_{n≥2}(2n−2)^−2)−1<1. In particular the sign of K_{r,D} is that of c_r(N) unless zero. This does not allow a uniform claim that the exceptional self term is nonpositive; for example odd χ with r dividing N is the adverse case.

The only conclusions concern weighted windows around arbitrary general reduced rational denominators up to a small fixed power of N, plus sparse character-pair contact at the larger .05 power. They cannot be read as a signed upper on the generic surviving high-grid frequencies. No lower for G follows without controlling that complement.


## 8. Exact near-conjugacy of the surviving .05-power pairs

The nonzero k=0 Gauss phase at l forces a further structural condition. Let s be the primitive conductor of the product character chi1 chi2 modulo l. At p^k||l, if the product has conductor p^j with j>0, its phase requires v_p(N)=k−j. If j=0 it imposes no additional product conductor. Thus s divides l/gcd(l,N). Combined with the condition in (A), which implies l/gcd(l,N)<L^(2B0), every surviving product character has primitive conductor <L^(2B0). In particular when l divides N, the surviving pairs are exactly conjugate as characters modulo l, while in general they are conjugate up to a character of polylogarithmically small conductor. This is a true conductor restriction on the remaining signed arithmetic, not a favorable sign for those pairs.


## 9. Uniform truncated exceptional upper, including r near the cap

The truncation in (B) admits a useful uniform bound. Split the m extension into primes dividing N (positive local coefficient 1/(p−1)) and the other odd primes p not dividing N r (negative coefficient −a_p, a_p=(p−1)^−2). Their restricted squarefree partial sum A(Z) lies in (0,1] for every Z≥1. Indeed positivity follows from total absolute nonempty mass bounded by exp(π²/24)−1<1. For the upper, pair every nonempty positive even subset with the odd subset obtained by deleting its largest prime. The odd parent remains in the partial sum; the combined weights of all its eligible even children are at most the parent weight times Σ_p a_p≤π²/24<1. All other odd contributions are negative. The upper 1 follows.

Consequently the truncated m extension divided by its corresponding full singular product over primes outside r is bounded above by

    ∏_{p∤Nr}(1−(p−1)^−2)^−1
      ≤ ∏_{k≥1}(1−1/(4k²))^−1 = π/2,

by the elementary Wallis product. This is independent of D/r, including D/r close to one. Using the explicit local H_r bounds of the earlier half-step exceptional note, if a prime p≥5 dividing r is missing from N, then the absolute exceptional self term is at most

    (π/2) * .127142369588750184010 M
       < .199714784088523519131 M.

The displayed upper uses the rational π<355/113, rounded outward. On any sequence with no Goldbach pairs, the weighted grid complement must therefore supply at least .010175368561908987188 M minus the arbitrarily small exponential error in (B), relative to the classical .209890152650432506319 tariff. On exactly the same receiver, its conditional WZS tariff .279588700798961605692 yields corresponding requirement .079873916710438086561 M minus that error. This is not an upper bound on that complement. When the exceptional term is absent or nonpositive the whole small-power rational bank costs only the arbitrarily small prescribed error. The adverse r|N, odd-character case remains; the π/2 bound must not be read as a favorable sign there.


## 10. Exceptional distance from one also limits the tariff

Without any missing-prime condition, |H_r(N)|≤1 and the truncated factor is at most π/2. Thus the adverse self is bounded by (π/2)*.381427108766250552030*exp(−2b) M with b=(1−β)L. In particular b≥.53 gives an upper <.20758M, strictly below the classical tariff (choosing the prescribed error sufficiently small); b≥.39 is likewise strictly below the conditional WZS tariff. These elementary conservative comparisons can use π<355/113 and partial sums of the positive exponential Taylor series in the denominator. This further narrows the exceptional branch that could consume the entire tariff to sufficiently close real zeros with an adverse local sign. It makes no claim on the generic frequency complement.
