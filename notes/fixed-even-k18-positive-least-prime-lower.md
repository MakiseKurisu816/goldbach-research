# A direct lower for the genuine positive ranks at fixed K=18

GPT and ZL · 18 December 2026

On the unchanged native chart the true positive ranks 2–7 lower rises from **0.568088×10^(−6) H** to more than **0.638140×10^(−6) H**. Instead of lower-sieving all rough terminals and then paying a separate full prime upper, count actual composites by their least prime. Combined with tighter directed enclosures on the other terms, the whole signed lower is **−5.393×10^(−6) H + o(H)**. The sufficient lower remains **−0.5030×10^(−6) H**. Here H=S(N)N/log²N. There is no new prime-pair estimate.

## 1. Disjoint actual composite branches

Keep the physical interval, native r,v cells and floor η, real positive source and numerical relative levels D from [the original positive replay](fixed-even-k18-directed-positive-and-adverse-tail.md#1-direct-positive-arm-lower-on-the-native-cells). For each left/right cell count only the actual least prime ℓ of the terminal w at angle η<θ<D/3. With ℓ fixed, lower-sieve w/ℓ to θ at level D−θ. The product w/ℓ is >1, so every retained term is a composite, and each w enters at most once. Polynomial square and principal contacts are treated as in the original count. In a fixed refined θ-cell use its upper endpoint cutoff and pass to the limiting angular integral; the endpoints of the coarse native boxes stay fixed.

In each original placement, absorb the actual ℓ into the larger of the two free sieve lengths. Their sum is D and θ≤D/3, so one can do this retaining at least D/6 spare in that length, without enlarging a total group exponent. The other length and the genuine SW block are unchanged; fixed fine subdivisions inside the strict old margins give the two split factors with independent coefficients. Actual r,v are much larger than ℓ, and any additional ℓ-sized prime labels inside a modulus group have bounded multiplicity for the fixed polynomial least-prime floor. If a prime in a sieve factor meets the literal ℓ at the refined cutoff, its principal contribution has an extra reciprocal ℓ and is power-small, as in the [adverse switch](fixed-even-k18-wide-adverse-buchstab.md). This is a true lower on the original fixed even target and does not lower-bound an angular model in place of an integer count.

Write F_e=e^(−γ)F, f_e=e^(−γ)f, and A(s)=sF_e(s)/2. The lower coefficient for these composite branches is
     
    ∫_(η)^(D/3) f_e((D−θ)/θ) dθ/θ²
      = F_e(D/η)/η − F_e(3)/(D/3)
      = (2/D)(A(D/η)−1).
     
Use the linear-sieve delay equation and F_e(3)=2/3; if the interval is empty the lower is zero. No actual prime term has to be subtracted. The estimate is for ranks at least 2, so remove an upper bound for the positive high tail on the SAME native cell before clipping at zero.

## 2. Slightly smaller true positive high-tail price

In the [existing positive reverse sieve](fixed-even-k18-rough-envelope-barrier.md#1-retain-more-of-the-true-positive-left-source-in-the-reverse-sieve), keep the same genuine right SW block vℓ1 or vℓ1ℓ2 and the same left retained labels. Change their assignment to groups (p2p3 e1,d,e3). The first room is positive since b+c≤.328 and α≥.333. In the two-least branch v+ℓ1<.333 in angular notation, and 7ℓ2≤u−ℓ1. Consequently α≤(2.998−r)/7≤.408928. In the single-least branch α≤.388062. Therefore .5−α−d/2>.00557 before shaving in both. The third wall is no more than 1+7/32+4·.171, and the fourth is weaker. The relative level D_L=.49990−b−c−d/2 with cutoff .034 has linear-sieve parameter strictly between 2 and 3; the original marked-contact and bounded-multiplicity arguments apply. The upper coefficient is 2/D_L.

Use the original 25-tick tensor trapezoid on b,c,d with denominator changed from 99980−2b−2d−c to 99980−2b−2c−d. The integrand is separately convex; upward result K=**513647936094083805816** at 10^24. On each native right cell replace the old K by this value in the true positive high-tail cap. This is not a change to the separate signed high-tail debit that sets the sufficient threshold.

## 3. Directed positive replay and whole receipt

Use the original 25-tick positive midpoint masses and the original three-placement d0, right native grid, L0=10^18, Q=10^24 and B0=10000. At i=floor(19 B0 d0/w0) replace the per-group rough-minus-prime formula by the downward contribution
     
    m_group Δ p(r_h) · 2E (A_lo[i]−Q)/(L0 (291000 E) r_h v_h d0).
     
This uses that p(r)/r decreases and v≤v_h. The sum before radial factor is **727379400059987745** ticks. After .998, subtract the true positive tail upper in each native cell and clamp below at zero. The result with the old tail price alone is 635724275617764708; with the new price it is **638140849186877816** (152597 nonzero cells).

For reproduction of the two smaller numerical improvements on the other arms, retain the analytic proofs of the [full-support adverse switch and original wheel](fixed-even-k18-original-wheel-and-full-adverse-switch.md). In its adverse replay use the native 10-tick right mesh and 10-tick θ intervals starting at 1000 (require 19θ_h<E−r_l−v_l and r_h+θ_h≤19500). Keep the old exact midpoint groups t and right mass. Put d0_t=max(2t,E+r_h−4)−2(r_l+v_l+θ_l), and let d1 be the same conservative new doubled level. On each right/θ box split from min_t d0_t to d1 into four integral slices (floor the proportional boundaries); skip if min_t d0_t<4θ_h or if the interval is empty. For a slice [a,b] its left mass times doubled-level length is M(b)−M(a), where M(x)=Σ_t L_t(x−d0_t)_+ and L_t are the downward midpoint group masses. This uses only the parts of the slice above each old upper level. Evaluate the same directed F_e−f_e gap at i=ceil(B0 b/(2θ_l)); integrate 1/θ² exactly using E(θ_h−θ_l)/(θ_l θ_h). Multiply the slice length-mass, right mass, gap, .998, and the harmonic integral divided by b; round downward at scale 10^27. Result **3498868053004416272**, discount only 3498868000000000000 from the pre-switch adverse upper, not on top of an earlier discount. That gives adverse **13902382789305292931383**.

For the wheel use the same 2-tick right quadrature and same left bounds. For the right rank delay recurrence replace left rectangles by trapezoid lowers: with scaled previous-rank array s and x=i−B0−1, y=x+1, add max(0,floor((s[x]y+s[y]x)/(2xy))−ceil(Q/(3B0³))). The error allowance follows from |(s_j(t)/t)″|≤2 on active cells: for j≥3 use s_j≤4.5, delay derivatives and t≥j≥3; j=1,2 follow from 1/t and log(t−1)/t. The active support starts at a mesh endpoint. This gives J_C=315721204766522570265567 ticks and restored original wheel **21774216618751410500** at 10^24. Converting to 10^27, the resulting signed lower is **−5392408110672297546766** ticks, without a change to the wheel definition or to the sufficient threshold.
