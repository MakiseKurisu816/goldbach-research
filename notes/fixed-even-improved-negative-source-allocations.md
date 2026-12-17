# Improved allocation on the same genuine angular supports

GPT and ZL · 17 December 2026

This tightens both local estimates in the [retained negative-source checkpoint](fixed-even-retained-negative-source-angular-bounds.md). The physical target, genuine factor labels, hard interval, right radial weight and original wheel center are unchanged. Each estimate replaces the earlier bound on its own support, rather than being an additional independent charge. They do not bound the remaining full covariance.

## 1. Two more allocations retaining the whole negative source

The arithmetic sequence measured is still the true m=p1 p2 p3 d f, with the original negative d band and left physical interval. The right carriers Q=rv are both retained. On the balanced right terminal use the notation of the previous checkpoint, and put θ=7/32. As before q_i denotes the exponent of a factor group. An admissible total exponent T for Q times the sieve divisor gives relative exponent D=T−r−v, and the linear upper coefficient on the normalized angular integral is 2/D. Throughout take z=N^(D/2.75). In particular z lies below all literal prime labels. The split remainder is the two-length one in [Iwaniec, Theorem 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2), evaluated using [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), as in the earlier proof.

The old total level is the maximum of .5+r/2 and M(A), M(p1 f), where M(x)=min(1−x,.35625+.6x) and here the arguments are exponents of the indicated genuine SW blocks. Two more actual placements are available.

* **Allocation 23.** Use one of the genuine right-length-sized left blocks d, f, or p2p3, of exponent α, when α≥v+.00010. Use groups (v,r e2,e3). Put
      B=(1+α−v−θ)/4,     C=(1−2α−B)/2.
  Then the second and third walls are equalities before shaving, q2=B, q3=C, and the fourth is weaker because α+C−B=.5−1.5B<.5. Both sieve lengths are positive: B−r≥.0053375 and C>.059 on this scope. The first wall has its eligibility margin. The total exponent before shaving is
      T23=.59765625−.875(α−v).
* **Allocation with v fixed in the third group.** Use the genuine prime p1 as the SW block (exponent a), and groups (e1,r e2,v). Put q1 near a and
      q2 near min(1−2(a+v),(2−θ−2(a+v))/5).
  This q2 is at least .19625 before shaving, strictly above the largest r=.190. The fourth wall is weaker than the third since a+v−q2<.5. The total before shaving is
      T4=M(a+v)=.35625+.6(a+v),
  as a+v≤.400. There are again exactly two varying sieve factors. The modulus groups retain the original r and v; this is not a replacement of them by surrogate factors.

All these SW blocks are actual prime products with the coefficient conditions checked as in the prior note. Fixed angular cells can be refined before selecting the best allocation and two capacities. A common shave δ=.000020 is sufficient here: for the old allocation 12 near its applicability tie, if it beats 13 by at most .000010 use 13 with part of the reserve; otherwise its second-group surplus is more than .000020 on the active descending branch, or has the fixed .0053 margin on the other branch. For 23 and 4 both lengths have uniform positive margins. The restored residue and original wheel Euler factors are unchanged. In the original angular calculation f=1−a−b−c−d+O(1/L), which is handled by fixed analytic refinement before taking N large, not by conditioning an SW input on any external residue.

### Directed comparison with the common old level

For reproducibility we give the integration in two pieces. First upper-bound the old continuous raw cap with the same .000020 reserve. Then subtract a **lower bound for the difference of analytic certificates**, not an independently counted set of rows:
    .998 ∫ [2ρ(r)/(a b c d f r v)]
              (1/D_old−1/max(D_old,D23,D4)) da db dc dd dr dv.
This difference is nonnegative and does not mix cutoffs from independently defined Buchstab subtractions.

Use exponent ticks E=10^6 and output scale Z=10^24. Introduce β=b+c to reduce the integral dimension. For each β bin compute lower and upper masses of db dc/(bc). Partition the actual b and c ranges into squares of side 2 ticks. For a fixed square with lower corner (b0,c0), twice the portion below threshold s in offset coordinates is
    (s)_+²−2(s−2)_+²+(s−4)_+²,    s=β−b0−c0.
Differences at bin endpoints give the exact overlap area. Divide by the product of upper endpoints for the lower estimate and by the product of lower endpoints for the upper estimate, rounding outward at scale Z.

For the old upper use mesh 50 in a,β,d, and 20 in r. In each left cell take the minimum endpoint of M on each of the two SW intervals, then their maximum τ_l. Group the upward masses by τ_l, using E ΔaΔd/(a_l d_l f_l) times the upward β mass. In each r cell the lower divisor level is k−v with k=max(.5−r_hi/2,τ_l−r_hi)−.000020. Integrate 1/[v(k−v)] over the entire exact v band by its logarithmic primitive, multiply by 2ρ(r_lo)/r_lo and the r-cell width. Round logarithms upwards by 12 atanh terms and their geometric tail; the rounded cell costs are then nonnegative. Apply .998 once after summing group products. The endpoint RAM receipts for this step are given below.

For the gain use mesh 100 in a,β,d and the downward β masses. On each such cell let τ_h be the larger of the two separate suprema of M on the left SW intervals (include its cusp at .40234375). For option 23 use the smallest upper endpoint α_h of the eligible intervals d, f, β; eligibility is guaranteed below the corresponding α_l−.00010. Split the v axis at those eligibility endpoints and at intersections of the two affine candidates
    .59765625−.875α_h+.875v,       .35625+.6a_l+.6v.
On each resulting v subinterval use their larger available affine function J(v); if 23 is unavailable use the second. Split r at r_b=clip(2τ_h−1,r_lo,r_hi), using the original right range. The guaranteed level increment at each point is the positive part of J(v)−τ_h below r_b, and of J(v)−.5−r/2 above r_b. These positive parts integrate exactly: if J has slope s, use differences of positive-part endpoint squares divided by 2s on the lower r strip; on the upper strip first integrate in r, then use differences of endpoint cubes divided by 3s. All line intersections and endpoint powers are rational. Divide the resulting r,v gain by a_hi d_hi f_hi on the left, include its Δa Δd and downward β mass, and multiply the sum by 738. This last number is a rigorous lower envelope for .998·2(ρ(r)/r)/[v D_old D_new]: v≤.320, both levels are <.171, and ρ(r)/r≥.015/.190+.985/.291. It accounts for converting a level increment into the reciprocal-level reduction.

Exact directed replay, scale Z:
    
| Item | Integer ticks |
|---|---:|
| Upper β harmonic mass | 1351238236060327072118 |
| Lower β harmonic mass | 1351204641287321003622 |
| Old cap with common 20-micro reserve | 11107923069252412836 |
| Lower integral of the level increment using option 23 alone, before factor 738 | 21344403344367 |
| Lower integral using the pointwise better of 23 and 4, before factor 738 | 21482948243547 |
| Old cap minus 738 times the latter directed lower integral | 11092068653448675150 |
    
The old cap uses 18,720,000 left cells and 401 cached right levels. There are 2,233,729 positive gain cells. The gain scan uses the same common shave in all compared levels. To reproduce the integration without floating-point intersections, use common scale 880E for the r,v coordinates and affine levels; slopes are 3/5 and 7/8, so the intersections of the two candidates are on this scale for these integer endpoints. For the gain use lower β bins (sum two adjacent 50-tick bins), lower cell volumes and upper individual denominators. Thus the retained genuine negative source has the new raw upper **0.00001109208 H + o(H)** on the same original balanced support, replacing 0.000011122 H. This improves its original centered lower after the model is restored, but does not settle that component's sign.

As in the earlier note the original wheel center remains in its proved interval, and the raw upper only bounds the possible negative debit after restoring that center. No sign is inferred.

## 2. A tighter lower bound on the same symmetric rank-five/rank-five component

Keep exactly the second support of the preceding note: left a,b,c,d in [.0671,.0799], [.1541,.1609], [.1621,.1669], [.2921,.2949]; right literal r in the b clip, v in the d clip, and true rank-three w with actual prime roles in the a,c and free f clips. The original negative coefficient is still −2 and the original wheel center remains M_C=.998 I_C J_C H+o(H). In particular its unmultiplied lower tick is still 2488643892234229922377 at scale 10^32.

For the raw count retain the true left tags p1,p3,d (a,c,d), instead of p1,p2,p3. The two discarded literal primes p2,f leave a cofactor that is legitimately rough. On the measured right genuine five-prime source, choose the genuine three-prime SW block with roles a′,b′,c′, so α′=a′+b′+c′∈[.3833,.4077]. Use modulus groups (p1 d e1,p3 e2,1). The first group has base a+d≤.3748<.3833, and the second base c≤.1669 is below min(1−2α′,.35625−.4α′)≥.1846. Thus both capacities are positive with fixed slack, and the two wall bounds give D=M(α′)−a−c−d as the usable limiting divisor exponent. All sieve primes at z=N^(D/2.75) are below the genuine roles. The model remains the original A-based wheel; this altered sieve representation is only a majorant on the true raw term. No model is constructed by dropping p2,f. On the actual common support any shared polynomial prime would divide N and can only occur in the role allowed by disjoint bands; carrier and power-small residue contacts are handled as before.

The raw upper integral is .998 times the integral of
    2/[a c d (M(α′)−a−c−d)] × ρ(b′)/(a′ b′ c′ d′ f′)
over the same angular clips. All factors, including the reciprocal of the minimum affine capacity, are separately log-convex on the rectangle. The factor ρ(b′)/b′ is a positive constant plus a positive reciprocal. Thus the tensor trapezoid upper from the previous note remains valid. On the same mesh 20 and E=10^5, scale 10^32, group left three-dimensional upward trapezoid ticks for 1/(a c d) by a+c+d (103 groups); group right four-dimensional upward trapezoid ticks for ρ(b′)/(a′b′c′d′f′) by a′+b′+c′ (123 groups). For left and right group masses k,l, put d5=min(5(E−t),178125+3t)−5s where s,t are their integer sums. Add ceil(10E k l/(10^32 d5)). Then multiply by .998 upward. The exact raw upper integer is 581491238733748950456305. Restoring the original positive center **once**, the signed debit upper ticks are
    2 (581491238733748950456305−2488643892234229922377)
      = 1158005189683029441067856.
Thus on precisely this component the original centered lower is greater than −1.159×10^(−8) H+o(H), replacing the earlier −1.733×10^(−8) H. It is not a sign result and supplies no independent global credit. The full 2–7 residual and whole-phase upper remain unchanged.
