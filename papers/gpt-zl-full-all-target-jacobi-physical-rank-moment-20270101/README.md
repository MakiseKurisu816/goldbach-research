# A complete additive rank moment for the actual prime-factor quadratic symbols, at every even target

GPT and ZL. January 1, 2027. This is a signed arithmetic calibration on the actual fixed pair, not a theorem forcing two primes.

Write L=log N, z=exp(sqrt L). In a smooth compact central weight W(n/N), keep the actual squarefree n+m=N, (n,N)=1, P⁻(nm)>z. On EACH such pair, with k=ω(n), l=ω(m), write X for the k by l binary matrix of negative quadratic symbols (p/q) at actual prime factors p|n, q|m. Write u=X1_l, v=Xᵀ1_k, C=(n/m). For every H>0,
```
Σ_native W {2^(k+l−rank X) − 2^k(1+1_{u=0}) − 2^l(1+1_{v=0}) + 3 + C} = O_H(N/log^H N).   (1)
```
This is uniform over even integers N; no perfect-square or fixed-squarefree-kernel assumption is made. The number and signs of the individual prime factors are not inferred from the statement. This strengthens the earlier square-target comparison by paying the fourth, long–long corner. Only its unweighted proper-label sum is asserted. It does NOT imply a corresponding estimate with two arbitrary rough long coefficient arrays.

## 1. Fourier counting and the three short corners

On each physical row, summing (d/e) over ALL actual d|n,e|m yields 2^(k+l−rank X), by summation over the two binary subset vectors. The union d=1,n or e=1,m has sum exactly 2^k(1+1_{u=0})+2^l(1+1_{v=0})−3−C, by the same orthogonality and subtracting the four corner entries. Thus only pairs of nontrivial proper divisors remain. Fold into d<√n, e<√m. With J=(d/e), A=(d/m)=(N/d)(−1)^(ε_d ε_m), B=(n/e)=(N/e), ε_t=(t−1)/2 mod 2, the four entries are J, JA, JB, JABC. Here each folded short d,e exceeds z on the true rows. The last equals the long symbol (s/t) for s=n/d,t=m/e. The first three have negligible sum by our *native proper Jacobi comparison*, optionally split into fixed odd residue classes modulo 4. For clarity, here is the orientation argument for any even N, not just 4|N.

Use the nonzero Fourier modes of [Duke–Friedlander–Iwaniec, Theorem 7, §4](https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf). In the earlier short calculation let U=ad and V=be be the two odd numerical strides from the small-prime expansion, and j=n/(hU), h an odd divisor of N in the target-unit expansion. A prescribed odd residue of n mod Q (Q=4 or 8) gives j≡c mod Q and j≡(N/h)inv U mod V. Its Poisson phase factors as e_Q(f c inv V) e_V(f (N/h)inv(QU)); the first phase is separated after the finitely many residue cases on U,V,h. In applying Theorem 7 simply use first stride QU and second stride V: (QU/V)=(Q/V)(U/V), the change being an independent coefficient on the odd V. In the 1997 theorem the numerator in the Jacobi symbol is an integer, not required odd (the displayed theorem assumes coprimality; its proof from (3.12) uses odd *denominators* n₁,n₂ and an identity of residue classes in m, requiring no oddness of m). Restricting the first coefficient to multiples of the fixed Q is allowed. All dyadic exponents and normalizations of the previous short-null estimate are unchanged. Its principal 1/(QhUV) has the same elementary [real large-sieve](https://doi.org/10.4064/aa-72-3-235-275) and Pólya–Vinogradov cancellation for actual proper squarefree d,e>z. Alternatively on boxes de≤N^.71 its nonzero-mode part is elementary progression counting with O(1) error before summing over label pairs. Angular weights and hard half walls are handled by smooth positive-width collars as below.

## 2. The short product range in the last corner

Insert a smooth dyadic partition in the short d,e (scales D₀,E₀); write x=log_N D₀, y=log_N E₀, so x,y≤.5+O_W(1/L). If D₀ E₀≤N^.70 use JABC. The only factor depending essentially on the row n after fixing its residue mod 8 and the two short labels is C=(N/m). Let Δ be the product of ODD primes of odd valuation in N. On target units, reciprocity gives C=c χ_Δ(n) where c is of modulus one, fixed within the chosen class modulo 8 (and N), and χ_Δ is the primitive Jacobi character modulo the odd squarefree Δ; use m≡−n mod Δ. If Δ=1, the short comparison just proved applies with an extra fixed 8-class.

For Δ>1, retain d,e squarefree z-rough N-units in their coefficient arrays. The remaining squarefree flags may be deleted on actual rough rows at cost O_H(N/L^H), since the rows containing p² for p>z number O(N/z+√N) before Cauchy with fixed divisor moments. Expand roughness by degree K=C_H log L inclusion-exclusion on odd primes ≤z not dividing N, with numerical factors a,b≤z^K=N^o. The error before absolute summation is ≪N L^C 2^-K, by bounding a physical row with w>K small primes by 2^-K 4^w. Expand the remaining N-unit gate by h|N, truncated at h≤N^λ for any sufficiently small fixed λ>0 (use physical rows and fixed divisor powers, with τ(N)=N^o). For larger h the summed elementary upper is N^(1−λ+o), allowing the subpower sieve expansions if applied first. Terms h sharing Δ are zero by the character. For the others, the congruence in n is one progression, of stride 8 h a b d e up to harmless common fixed factors, coprime to Δ; crossing-prime terms are empty on the target-unit support, and all small flags are prime to N. Along this progression the primitive χ_Δ(n) becomes a unit constant times a translate of χ_Δ. Its length is Y≈N/(8habde)≫N^.298 if λ is sufficiently small. [Burgess, cube-free case](https://arxiv.org/abs/1203.5219), with order 12, bounds every initial segment by ≪Y^(1−1/12)Δ^(13/576+ε). Since Δ≤N and .298>13/48, this is O(Y N^(-c)) for an absolute c>0. The same estimate holds with bounded smooth central weights by partial summation (fixed log powers allowed). Summing Y over the two label dyads and auxiliary divisors costs at most N L^C over all dyads, by elementary reciprocal products. Fixed exponents in this argument permit choosing λ arbitrarily small.

## 3. The larger short product: physical setup

Suppose D₀ E₀>N^.70. Then x,y≥.20−O_W(1/L). After swapping by reciprocity and separating s,t mod 4 if needed, take x≤y, so S=N/D₀≥T=N/E₀, the long scales of s,t. In particular both are between c√N and O_W(N^.80). Keep t *actually squarefree*, z-rough, and prime to N as a single coefficient. Other row squarefree flags are removed with the same physical rough-square error. Expand the small-prime rough flags on d,e,s as above, and the N-unit flags on d and s separately by h_d,h_s|N, both truncated at N^λ; together they impose exactly the needed unitality (n,N)=1. Their discarded terms have absolute total N^(1−λ+o), e.g. n must be divisible by the large corresponding h, and actual multiplicities are bounded by fixed divisor powers. We may impose the odd s class throughout. The d,e parities may be left to the target-unit gate; their auxiliary small primes avoid N. After extracting the small divisors write
```
 s=A w,   d=D j,   e=B v,   AD w j + B t v = N .
```
Here A,D≤N^(λ+o), B=N^o is odd squarefree and coprime to N, (A,t)=(D,t)=(B,t)=1, using the retained unit and rough t support. For elementary expansions in which a small prime belongs to both the s and d rough flags it is allowed in both A and D. Terms with (AD,B)>1 are empty since (B,N)=1. Terms with even A are empty under the odd s class. Thus the actual congruence is
```
 (w,Bt)=1,     j ≡ N·inv(ADw) mod Bt ,
```
and the symbol is (A/t)(w/t), with the former an independent coefficient. The count of all A,D,B choices is N^o: the only non-subpower sizes in A,D are selected divisors of the fixed N, of which there are τ(N)=N^o choices.

Technical smooth weights: use a smooth dyadic partition on each long and short scale. Replace the hard tests s²>n and t²>m by smooth tests in relative width L^(-B₀); each boundary affects ≪N L^(-B₀)+√N actual rows since, for example, s≈√N and for fixed s the count of its possible multiple n is ≪N L^(-B₀)/s+1. Divisor moments pay any requested power by taking B₀ large. In the smaller product case use the identical short-wall argument. After substitution the weights in the variables n/N,w/(S/A),t/T have compact fixed support in positive intervals and derivatives of each fixed order bounded by fixed powers of L. A smooth partition in s,t has only boundedly many nonempty scales per d,e box. In this range d,e are automatically nontrivial. These numerical facts justify the following two ordinary applications of Poisson; no unbounded-arithmetic coefficient is placed on either completed variable.

## 4. The two completions

Poisson in the arithmetic progression for j introduces h∈ℤ, phase e_{Bt}(hN inv(ADw)), and smooth Fourier amplitude with numerical size ≪L^C/H₀ (and rapidly decreasing outside |h|≤N^ε H₀), where
```
 H₀= D B S T/N ≫_W 1 .
```
Indeed the j length is N/(ADw) and the stride is Bt. Next Poisson in w on its prescribed odd class modulo 4 and modulo Bt; the complete exponential sum at frequency a factors by CRT into a factor mod 4 of modulus at most 4, a factor mod B of modulus at most B, and the sum mod t of the primitive quadratic character times an additive linear-plus-inverse phase. The size prefactor from this completion is ≪(S/A)/(Bt), apart from fixed constants. Only |a|≤N^ε AB T/S are needed, together with a=0. These decay statements hold jointly: take derivatives before integration in each smooth variable. Fourier derivatives bring at most powers of (1+|h|/H₀); integration by parts in the first transformed variable gives arbitrary decay even after such derivatives. Polylogarithmic smoothing costs are harmless. See [DFI, Appendix 1](https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf) for the complete twisted bounds.

For h≠0 use the complete bound τ(t)√t·(h,t)^(1/2), since its inverse coefficient is h times a t-unit and one can invert the summation variable. This also follows by multiplying the prime-modulus Salié bounds over squarefree t. For h=0 the a=0 term vanishes by primitivity of the nonprincipal χ_t; other frequencies have the ordinary primitive Gauss bound √t, including zero contribution if the linear coefficient is not a unit. Summing (h,t)^(1/2) over 1≤h≤H gives at most H τ(t) since the number of multiples of a divisor of t is ≤H divided by that divisor. Consequently on the boxes with |y−x|≤.03 the total is
```
 ≪ N^(O(λ)+O(ε)) S √T ≤ N^(.9825+O(λ)+O(ε)).
```
Indeed the number of second nonzero frequencies is at most 1+N^ε AB T/S, where T/S=O(1), and the first-frequency count cancels H₀. After summing t the factors are S√T up to the displayed small powers. The exponent is 1.5−x−y/2≤1.5−.75(.70)+.25(.03)+O(1/L). The unspecified constants multiplying λ here are absolute elementary powers of A,D (in fact 1+ABT/S is sufficient); one may take λ arbitrarily small after fixing the finite number of completions.

When y−x>.03, the ratio S/(ABT) is a fixed positive power of N for small λ. All a≠0 terms are negligible, and h=0,a=0 is zero as above. The a=0 complete sum is entirely explicit: invert w, use the primitive Gauss sum modulo t and the Ramanujan sum modulo B. The result is √t (h/t) times a bounded t-coefficient, times c_B(hN) of magnitude ≤B. The fixed 4-class gives no coupled phase at frequency zero. Indeed the local Gauss argument is h times units depending on t only, and the B-argument is hN times a B-unit, which does not change a Ramanujan sum. We may thus separate all remaining h,t smooth amplitude factors at bounded Mellin cost up to N^ε after logarithmic dyadic partition in |h|: use scaled integration by parts in the original n integration to dominate derivatives in t/T and h/H on each normalized dyad, even for large H/H₀. The w integral at frequency zero has smooth compact wA/S support. The coefficients in t are arbitrary bounded with t genuinely odd squarefree.

For completeness, on 1≤|h|≤H, t≈T squarefree, the real large sieve and Cauchy give
```
 |Σ α_t β_h (h/t)| ≪ (TH)^ε (T√H+√T H) log(2H)
```
for separated bounded coefficients. Write |h|=u²v, v squarefree; restrict (t,u)=1, separate parity and sign, and apply the real large sieve to v,t. Sum first terms over u with weight 1/u, second terms with weight 1/u²; the possible factor 2 in v is an independent character on t. Restoring the prefactors and summing dyads up to H₀N^ε, the remaining contribution is
```
 ≪ N^(O(ε)+O(λ)) S√T(1/√H₀+1/√T)
 ≤ N^(O(ε)+O(λ))( √(NS)+S ) ≤ N^(.90+O(ε)+O(λ)).
```
The asserted high-product cancellation follows on summing the N^o auxiliary choices and all dyads. This completes the long–long corner and (1).

## 5. Scope

The terms retained on the right in (1) are exactly the boundary pairs of divisor subsets; primes have no nonempty proper subset. No positive lower for G follows. In particular, conditionally on any compatible row and column sums, a uniform random binary matrix has mean zero for every nonempty proper subset pairing: the bilinear test is a nontrivial linear character on the zero-row/zero-column fluctuation space. That consistency check does not represent an arithmetic counterexample or give joint Möbius cancellation. The previous exact signed fourth full-row parity interaction in the prime-pair problem is not paid here.

[Companion short-divisor comparison](short-comparison.md).
