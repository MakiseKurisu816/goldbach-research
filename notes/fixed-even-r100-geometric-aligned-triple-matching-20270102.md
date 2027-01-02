# R100 — geometric-aligned actual triple masks with full Weil gcd weight

January 2, 2027. Same conditional fixed-target compact rank-four D/O endpoint as R97. This improves the sufficient threshold for true triple matches *whose matching modulus divides the actual geometric auxiliary modulus*, rather than an independently selected modulus on a pair. It does not prove the geometric trace forces any such match. All-target gap 11/1536 and unconditional reserve remain unchanged.

## 1. Keep the genuine per-geometric-modulus positive bound

Fix literal top-scale all-unit core d_target=s0=w=e0=d_l=1, n-side Hecke common divisor k=1, exactly as R67/R70/R97. Distinct heavy source primes k1,k2~K, R=k1k2, n=h1k2−h2k1, |h_i|<=CH, H=N^t, T~KH, t>.06. Each signed product r=n1 n2, m=|r|, is unit R and of size O(T²). The actual four-h-slot representation of m has N^o bounded multiplicities and weights; norm pair weight total N^o H^8. Keep distinct m≠m' off-diagonal; genuine diagonal paid separately. For sign matching split signs and negate both slots of one second factor when necessary, as in R85.

In the R55 full-level positive n-side norm, same-cusp trace after Atkin–Lehner transfer to infinity and normalized positive test has geometric modulus R c, c≥1. The R53 independently audited cross-density proof gives the actual *per c* bound (before summing c), with ν>1/2,

    |kernel_c(m,m')| <= N^o (R c)^(-1/2)
      gcd(m,m',R c)^(1/2) min(1,(sqrt(mm')/(R c))^ν).

See fixed-even-grh-root-sparse-scalar-W4-r53-20270101.md §2, with its positive rational test and separate holomorphic/Petersson and continuous treatment. Subpower factors include divisor envelopes. Because m,m' unit R, the gcd is exactly gcd(m,m',c). Also sqrt(mm')/R <= C H². The kernel with this upper replacement uses no smoothness or positivity of the arithmetic input weights; triangle is valid on the geometric expansion. If chosen pair subsets depend on c, we estimate that portion of the absolute geometric sum, not a nonnegative spectral diagonal or a signed physical-row subset.

Let B(g)=sum_{c≥1:g|c} c^(-1/2) min(1,(C H²/c)^ν). Splitting at c=C H² shows B(g) <= C_ν H/g uniformly ALL g≥1: if g<=C H², sum j^-1/2 up to C H²/g and tail j^(-ν−1/2); if g>C H², the entire tail bound H^(2ν) g^(-ν−1/2) <=C H/g using ν>1/2. This handles the complete infinite geometric sum, with no artificial truncation at H² or uncontrolled high-gcd tail.

## 2. A divisor of the geometric modulus gains a uniform square-root factor even under Weil gcd

Suppose for one actual pair a positive integer d coprime to R is fixed, and we restrict to geometric c with d|c. The elementary inequality gcd(m,m',c)^(1/2)<=sum_{e|gcd(m,m'), e|c} sqrt(e) gives

    sum_{c:d|c} |kernel_c(m,m')|
      <= N^o H/sqrt(R) * sum_{e|gcd(m,m')} sqrt(e)/lcm(d,e).

For each e, sqrt(e)/lcm(d,e)=gcd(d,e)/(d sqrt(e)) <=d^(-1/2), because gcd(d,e)<=min(d,e) and hence <=sqrt(de). The genuine divisor count of the polynomial-size nonzero integer gcd(m,m') is N^o, independently of d and geometric c. Thus uniform bound

    sum_{c:d|c} |kernel_c(m,m')| <= N^o (T/R) d^(-1/2).       (R100-a)

This is a true per-pair common envelope, derived *inside* the positive geometric upper bound. In particular there is no double use of a previously summed pointwise kernel. No independence of d and e, nor unit condition modulo d, nor truncation of e is assumed. For any set of several qualifying divisors d the union is bounded by summation. If d divides c and is allowed to depend on both actual representations and on c, every included triple is included at least once in that sum. R100-a is only a bound for those included geometric terms; the remaining terms still must be estimated.

Subpower technicality: for c arbitrarily large, the Weil divisor factor tau(Rc) is bounded by tau(R) c^epsilon for fixed small epsilon; this makes the geometric harmonic test exponent ν−epsilon>1/2 and costs H^(2epsilon) and, on g>C H², no larger loss (split exponent as c^epsilon*(H²/c)^epsilon=H^(2epsilon)); on c≤H² trivially costs H^(2epsilon). Hence the infinite summation does preserve an arbitrarily small N^epsilon factor as asserted.

## 3. Actual triple-mask count with geometric alignment

A genuine match means r'=r, D'^2=D², UV'−VU'=0 modulo d, after the actual signed branch; d coprime to R. Here D=h1 h2'−h2 h1', U=k2²h1h1', V=k1²h2h2' refer to each product representation. All h slots bounded by CH, nonzero. No residue-unit condition modulo d imposed.

For every fixed d<=H, R97's all-residue odd prime-power count plus arbitrary 2-part two-flag count gives weighted number of actual pairs <=N^o H⁸/[d² rad_odd(d)]. Thus summing (R100-a) over these pairs and over d in [D0,H] yields

    <= N^o (T/R) H^8 sum_{d>=D0} d^(-5/2)/rad_odd(d)
    <= N^o (T/R) H^8 D0^(-5/2).

The final subpower bound follows for every sufficiently small fixed ε>0 from D0^(-5/2+ε) sum_{d>=1} d^(-ε)/rad_odd(d), converging by Euler product: factor at odd p is 1+p^(-1-ε)/(1−p^(-ε)); the 2-power factor is geometric. D0 polynomial-sized and strict margins throughout.

If a qualifying d>H is H-smooth, reduce to some divisor d'∈[sqrt(H),H] as R85. All three flags and the actual geometric alignment inherit d'|c. Hence that portion costs at most N^o (T/R) H^8 H^(-5/4). If d has a prime p>H, reduce to p|c. R85 two-flag (product and determinant-square) elimination gives at most N^o H^7 distinct ordered actual pairs across the union of all such p, even when p selected after both representations. Since m≠m', the signed product difference after sign alignment is nonzero, polynomial-sized, and every such p divides it. There are at most N^o qualifying p per pair. R100-a for each p>H then bounds this entire large-prime portion by N^o (T/R) H^7 H^(-1/2), stronger than H^8 H^(-5/4).

Collecting the genuine geometric-aligned support gives

    normalized off upper <= N^o (T/R) H^8 / min(D0,sqrt(H))^(5/2).    (R100-b)

The loss inside the R55 fourth-root off bracket is therefore removed if D0>N^(11/960+ε) (since (11/384)/(5/2)=11/960) and t>.06 (smooth-large branch gains 5t/4>.075). This improves R97's unrestricted arbitrary pair-selector threshold 11/768 **only on this genuinely aligned geometric split**, not on masks merely associated to an arithmetic pair independently of its actual geometric c. It does not enlarge unconditional source or ordinary reserve.

## 4. Non-forcing sanity check

No pointwise zero criterion for prime Kloosterman factors gives these three flags. For prime p, S(a,b;p) is nonzero for *all* a,b: write it as sum of p−1 powers of ζ_p, so if zero, irreducibility of Φ_p(X)=1+X+...+X^(p−1) would force the integral polynomial of degree <=p−1 whose coefficients count those exponents to be a constant multiple of Φ_p. Its coefficient sum p−1 is not divisible by p, impossible. Thus all squarefree geometric factors give nonzero Kloosterman values by CRT, including generic pairs failing every matching flag. This is exact, but does not exclude oscillatory cancellation of the full weighted geometric trace. In particular no claim the trace is supported on R100-b.

A second local obstruction: over F_p, scaled slot form r=(a−c)(b−d1) is uniform over nonzero r with exactly p²(p−1) tuples per such r; complete slot box unit-product average of |S(r,r';p)|²/p is (p²−p−1)/(p(p−1)) for nonzero r,r' (derive below). R97 triple matching uses O(p^5) pairs out of (p²(p−1)²)^2 = Θ(p^8) nonzero-product ordered pairs; normalized Weil bound <=2 per pair means triple-matched energy fraction O(p^-3), negligible. To derive the moment, use S(a,b)=S(1,ab) for a unit; summing over v=ab∈F_p, additive orthogonality gives sum_v |S(1,v)|²=p(p−1). At v=0, S(1,0)=−1. The average over nonzero v of normalized squared magnitude is [p(p−1)−1]/[p(p−1)] = 1−1/[p(p−1)]. (This exact last expression is the intended moment formula; the preceding inline fraction should equivalently read (p²−p−1)/(p(p−1)).) Hence generic complete local trace energy persists outside any matched flags. For actual intervals of width comparable H and any p=o(H), integer lifts of each residue are Θ(H/p) per coordinate independently, so the same order of energy remains for unweighted enclosing boxes; no lower for the actual weighted trace or heavy-prime restricted factors is inferred.

Scope: R100-b is a rigorously stronger geometric-aligned masked estimate and gives a concrete conditional deletion target. The generic all-unit top-scale off-norm contribution, where no large aligned divisor satisfies triple matching, is still open. Neither nonvanishing nor local energy rules out a successful generic cancellation estimate. No Goldbach proof.

## 5. Independent arithmetic and harmonic fixture audit

Checked the squared envelope e*d<=lcm(d,e)^2 with exact BigInt for all d,e=1..512 (262,144 cases, zero violations). Independently summed the harmonic series B(g) with ν=.6 and C=1 through 100,000 multiples and added the explicit integral upper bound H^(2ν) g^(-ν−1/2) 100000^(.5−ν)/(ν−.5). For H∈{4,16,64,256}, g∈{1,3,H−1,H,H²−1,H²,H²+1,5H²,100H²}, all 36 upper ratios B(g)*g/H were <12, maximum 11.9943002833. These calculations are sanity checks only; the proof uses the convergent positive series bound without finite truncation. Prime moment fixture p=3,5,7,11,13,17,19,23,29,31,37,41: for each v=0,...,p−1 group exponents of x+v/x as x ranges units; no equal coefficient vector occurred (exact integer check), hence cyclotomic nonvanishing. Numerical complex sums recover normalized nonzero-v average 1−1/[p(p−1)] to <10^-9 in all 12 cases. The maximum/minimum values are not used in any bound. Finite test does not represent actual heavy-prime weights. 

## 6. Two-flag and single-divisor variants

The same proof also gives a geometric-aligned **two-flag** sufficient bound, with no projective matching: R79/R85 fixed d<=H product plus determinant(-square) match count H⁸/d² (subpower weights) and R100-a sum d^-5/2 (without radical weight) yield H⁸ D0^-3/2. Smooth large d reduces to [√H,H], gives H^-3/4, and large-prime elimination as above is stronger. Thus threshold 11/576 (strict), improved from arbitrary pair-selected two flags 11/384. This is a genuine geometric term only, not arbitrary pair arithmetic.

There is also a no-extra-flag single-polynomial **aligned divisor** bound. For any polynomial-size nonzero integer I attached to each actual pair of representations (e.g. I=m−m', nonzero on off diagonal), there are N^o eligible d|I. On geometric terms for which some d|c and d|I with d>=D0, R100-a then directly gives per-pair N^o (T/R) D0^-1/2, no union count over unrestricted moduli. Thus the full amplitude H⁸ times this factor is paid at D0>N^(11/192+ε), below t>.06 and allowing d>H without any smoothness subdivision. For example one may delete geometric terms with gcd(c,|m−m'|) at this scale, after restricting to odd factors coprime to R if needed. This does not assert that stationary phase actually produces that gcd. If I=0, no divisor bound applies; it must be separately handled or excluded as explicitly in the example. 
