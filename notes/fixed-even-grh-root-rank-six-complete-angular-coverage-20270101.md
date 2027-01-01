# R49 rank-six structural coverage and genuine one-pattern residual

GPT and ZL — January 1, 2027. Independently audited structural covering under the R48 and R49 moving dispersion theorems, retaining ordinary Dirichlet GRH. Conditional on audited R48 moving-target all-moduli BFI Type-II3 primary and alternative norm. Actual sorted source prime angles x1≤…≤x6, normalized by log n, sum1 and xi>1/12. Nongiant means x6<.5. No exact half-subset for actual sf n; near seam paid by R45. Three genuine source groups, s=κ+ell. Common tests .5<s<2/3, 2s−κ<1, 3s−κ<1.5, (3−4θ)κ+(2+2θ)s<2. θ=7/32. Primary tests additionally 3κ+2s+θ<2, κ>3.12(s−.5); alternate instead 3κ+2s+θ+θ(s−.5)<2. All below use actual independent grouped prime products and fixed finite count profile transfer (R48), not arbitrary joint masks. No conclusion for rank7 equal collar here.

## 1. Generic triple and four-subset charts

If ANY 3-subset has sum in [.462,.538], orient to heavier it or its complement, so s∈(.5,.538]. Let δ=s−.5, selected sorted atoms a≤b≤c. If b>3δ choose κ=b. Then κ≤(s−1/12)/2≤.227334, and alt first bound ≤3·.227334+2·.538+θ+θ·.038<2. If b≤3δ choose κ=a+b, giving 1/6<κ≤6δ, hence diagonal κ>3δ, alt first ≤1+θ+(20+θ)·.038<2. In both cases diagonal implies 2s−κ<1; second spectral follows from first since 2s−4κ<1 by true floor. Thus any such genuine triple deletes the complete source profile.

Recall generic 4-subset A0 (R49 rank8 proof): for ANY 4-element subset with s∈(.5,.54], irrespective of number of atoms in complement, choose max singleton κ if ≤.233 (then κ>s/4>.125>3.12·.04), else choose two smallest with 1/6<κ≤2(s−.233)/3≤.204667. Primary first ≤1.99775; all tests pass.

## 2. Exact six possible ordered low-triple patterns

Assume missing generic triple, so each triple is low (<.462) or high (>.538), complementary triples opposite. A dominance comparison of sorted index triples A≤B componentwise implies w(A)≤w(B); therefore low set is a downward ideal in this order. Write c=.462,d=.076. All 20 triples occur in ten complementary pairs. Of these, 123/456, 124/356, 134/256, 125/346, 135/246 have forced first low by dominance. The remaining five independently assign one of 234/156, 235/146, 145/236, 245/136, 345/126 low, before checking dominance. Only six assignments are downward ideals; their maximal low triples are:
P1: 236;
P2: 156;
P3: 234,146;
P4: 235,145,136;
P5: 245,126;
P6: 345.

This small exhaustive result can be checked exactly with 32 choices using pseudocode:
 pairs=[(123,456),(124,356),(134,256),(125,346),(135,246),(234,156),(235,146),(145,236),(245,136),(345,126)]
 for b=0..31:
   L=first entries of first5 pairs plus selected entry (bit) of last5 pairs
   H=complements of L
   reject if any h∈H, l∈L satisfy h_i≤l_i for all 3 sorted indices
   maxima=[l∈L with no l'≠l in L satisfying l_i≤l'_i for all i]
 This produces exactly P1–P6 above; numeric weights are not used. The stated maxima uniquely define their low ideal. In all proofs one can weaken strict low to ≤c.

## 3. Impossible P3 and P4, entire P2 and P5 deletion

P3: low234+146 implies x5−x4≥d. Hence c≥x1+x4+x6≥x1+2x4+d gives x4≤(c−d−x1)/2≤.151334. Also x5,x6≤c−x1−x4. Total sum ≤2c−x1+x2+x3−x4≤.924−x1+x4<1. Contradiction.

P4: low235+136 implies x4−x3≥d. Low145 gives x4≤(c−x1)/2≤.189334, so x3≤.113334. Bound x5≤c−x1−x4 and x6≤c−x1−x3. Sum ≤2c−x1+x2≤.924−x1+x3≤.954<1. Contradiction.

P2: low156 gives s=x2+x3+x4≥.538, and s≤3(1−x1)/5≤.55 by monotone five low excluding x1. Also x4≤x5≤(c−x1)/2≤.189334. Choose κ=x3, so κ≥(s−x4)/2≥.174333, hence >3.12·.05=.156. κ≤.189334, primary first ≤3·.189334+1.1+θ<2. Other tests immediate. Thus entire P2.

P5: low245+126 implies x3−x2≥d. Since x4,x5≥x3, low245 gives x2≤(c−2d)/3=.103333. Choose κ=x1+x2 (1/6<κ≤.206667), s=x1+x2+x3+x5=1−x4−x6. Lower s≥1−(c−x2)/2−(c−κ)≥.515333, s≤x1+c≤.565333. Then 3s−κ≤3c+2x1−x2≤1.489333. Alternate first ≤.62+2.21875·.565334+.109375<2; 2s−κ via diagonal, second spectral via 2s−4κ<1. Thus entire P5. No LP numerics used.

## 4. Entire P1 deletion: exact triple/pair/four complementary charts

Put A=x1+x2+x3, P=x4+x5, Q=x4+x6, R=x5+x6. Then P≤2(1−A)/3<.5 by true floor A>.25. Maximal low236 implies x2+x3+x6≤c, so x6≤c−1/6=.295333, R≤.590667. Also 2A/3+x6≤c, giving x4=1−A−R≥.307+1.5x6−R≥.307−R/4≥.159333.

If R<.445: choose s=x1+x4+x5 (high complement of low236, ≥.538), κ=x5≤R/2≤.2225 and ≥x4≥.19575. Since A≥1−1.5R, x2+x3≥2A/3 and x6≥R/2, we have s=1−x2−x3−x6≤1/3+R/2≤.555834. Norm κ>3.12·.055834; primary first ≤3·.2225+2·.555834+θ<2.

If .445≤R<.5: choose complementary four s=1−R, κ=x4≥.182. Also κ≤R/2=(1−s)/2, so primary first ≤1.71875+.5s≤1.99625. Norm κ>.1716≥3.12(s−.5). All strict except actual half seam.

If R>.5 and P≥.46, complement P gives a 4-subset in (.5,.54], generic A0. If P<.46 and Q∈[.46,.5), complement Q gives A0. If P<.46 and Q>.5, choose pair s=Q, κ=x4≤P/2<.23 and ≥.159333. Since x6≤.295333, Q≤.525333. Primary first ≤.69+1.050666+θ<2 and norm obvious.

Remaining R>.5, P,Q<.46: choose s=x1+P (≥.538 by low236), κ=x4. From x4≤.46−x6 and x1≤A/3,
 s≤1/3+(2/3)(x4+R)−x6≤.64+2R/3−5x6/3≤.64−R/6<.556667.
 κ≥.307−R/4 gives norm margin κ−3.12(s−.5)≥.27R−.1298>.0052. Also κ≤.46−R/2≤.21, so primary first ≤.63+1.113334+θ<2. All remaining tests follow from norm and 2s−4κ<1. Equality of any actual pair sum to .5 would imply exact half-divisor of sf n, impossible; actual near-half seams removed as usual. This solves P1 entirely.

## 5. Remaining P6 under the older charts

Thus under the original R48 primary and alternate charts, all true rank6 profiles are deleted except possibly P6: x3+x4+x5<.462, i.e. every triple excluding the largest prime is low and every triple including it high (in the no-generic-triple region). This is a strict structural localization, not universal rank6 deletion.

Agent root explicit strict counterprofile to *both* R48 charts: x1,…,x5=.112, x6=.440. The only possible s in (.5,2/3) are:
- s=.56 (all five low): κ one low=.112 violates diagonal 3s−κ<1.5; κ≥two low=.224 violates first 3κ+2s+θ<2.
- s=.552 (giant+one low): κ=.112 violates diagonal, κ=.440 violates first.
- s=.664 (giant+two low): κ≤.440 violates diagonal, κ=.552 violates first.
All strict failures persist on a sufficiently narrow open box of nearby nonidentical angles with sum1. All half-subset sums away from .5 (nearest .448/.552). This box is nongiant and all true primes above floor. It also survives the old R45/R47 receiver anchors on e.g. receiver macro pattern (.470,.029,.001) (short source subset max≤.448+margin; any q1 containing receiver giant exceeds it, q2 giant violates 3t2 cap, q1,q2 excluding giant too small to satisfy 2t1+t2>2alpha; two-modulus q>39/103 can only include giant and violate λ<α). No actual occurrence or sign conclusion. The [new retained-congruence Lemma17 analytic theorem](fixed-even-grh-root-moving-BFI-Lemma17-retained-congruence-20270101.md) now closes this remaining pattern, as proved below. Conditional strong Goldbach remains unresolved.

All these are source whole-profile deletions, using true count allocations and fixed independent grouped factors under previously audited exact physical receiver transfer. No unconditional reserve change.

## 6. Full P6 closure by the new retained-congruence chart

Let sorted actual rank6 nongiant angles x1≤…≤x6=a, all >1/12, sum1; P6 has x3+x4+x5≤.462 and any triple containing x6 high (> .538). In particular x1,x2,x3≤.154<1/6 and a<.5.

General new-chart observation: take any singleton κ∈(1/12,1/6], and split remaining actual atoms into two nonempty groups angles ell and μ, with both ell,μ<.5 and ell<μ. Put s=κ+ell=1−μ. Then .5<s<(1+κ)/2≤7/12. t=s−.5<κ since ell<.5. Diagonal κ+2ell<1 equivalent ell<μ. Distinct spectral margin at worst s=7/12,κ=1/6 is
1−7/12−1/4−(7/64)(.5+7/12+1/6)
=1/6−35/256=23/768=.0299479...>0.
Equal off margin worst s=7/12 is
7/4−(5/2)(7/12)−(7/64)(.5+7/12)
=7/24−91/768=133/768>0.
Thus all strict retained-congruence conditions.

If a+x1<.5, form group {a,x1}, choose singleton K=x2 or x3. Remaining three low atoms form other group, sum≤x3+x4+x5≤.462<.5. If a+x1>.5, choose singleton K=x1 or x2; giant a alone one group (<.5), remaining four low sum 1−a−K<.5. In either case order groups so ell<μ. True exact equality ell=μ impossible for actual squarefree n distinct label groups (products equal would violate coprimality), but uniform thin angular seam must be priced, not merely equality exclusion.
Use two alternative K choices to control seam: first case imbalance g_i=|2(a+x1)+x_i−1| for i=2,3. If both <ε then |x2−x3|<2ε. Second case g_i=|2a+x_i−1| for i=1,2; both <ε implies |x1−x2|<2ε. These two marked actual low primes have total≤.308 fixed below half; by R44 generalized two-mark fixed-u product bound, bin their common angle in O(1/ε) intervals of size O(ε), each selected true-mark harmonic product bound O(ε² M + o(M)); total O(ε M)+o(M) with constants for fixed angular macro floor and rank. The [same actual multi-mark source tube estimate](fixed-even-grh-root-multi-mark-angle-tube-20270101.md) prices this seam. Otherwise choose K with imbalance≥ε; both groups non-giant by strict original a+x1 case (near half group seam paid R45). Now all chart margins strict and finite count-bin/multinomial transfer as R48, squarefree receiver detector and principal cancellation identical. Remove ε→0 after x→∞. Thus complete P6 true source G correlation o(M) for every receiver shape.

Combine verified P1–P5 and generic triple/four cases with new P6 closure: entire true nongiant rank6 is deleted conditionally, not just a selected angular shape. R48 removed ranks9–11, R49 removed rank8 and new rank6; residual nongiant source ranks4,5,7 (rank7 is addressed separately, not by this rank-six covering proof). No global sign, no proof of strong Goldbach, no unconditional reserve change.
