# R49 complete rank8 actual source angular coverage
GPT and ZL — January 1, 2027. Independently cross-audited exact combinatorial covering of genuine rank-eight source profiles. The analytic input is the [R48 all-root-moduli moving-target BFI derivation](fixed-even-grh-root-moving-BFI-typeII3-all-moduli-20270101.md), conditional on ordinary Dirichlet GRH for the source and receiver transfer. Uses R48 original moving-target BFI Type-II3 all-moduli chart, not merely the alternative norm. Actual sorted prime angles normalized by log n: x1≤…≤x8, ∑xi=1, xi>1/12 from true floor and central n<a. A source subset/group has angle s, one internal subset angle κ. Required deterministic inequalities (θ=7/32):
1/2<s<2/3, 2s−κ<1, 3s−κ<3/2, 3κ+2s+θ<2,
(3−4θ)κ+(2+2θ)s<2, κ>(78/25)(s−1/2).
The norm inequality implies diagonal because 78/25>3; diagonal and s>1/2 imply 2s−κ<1. The second spectral bound weaker than first whenever 2s−4κ<1, true in all charts below (s≤5/9 and κ≥1/8). Thus sufficient tests are s in range, first spectral and norm.

## 1. Basic charts
(A0) Any 4-element subset with total in [.46,.54] gives itself or complement s∈(.5,.54] (actual squarefree n means no exact half; R45 half seam priced uniformly). Select largest singleton κ if κ≤.233, so κ≥s/4>1/8 and κ>3.12*.04=.1248; first ≤3*.233+2*.54+.21875=1.99775<2. If max singleton>.233, take two smallest of that subset, 1/6<κ≤2(s−.233)/3≤.204667, all strict.
(A1) Any 5-element subset s∈(.5,.55] with κ the two smallest inside, 1/6<κ≤2s/5≤.22, first≤.66+1.1+.21875=1.97875, norm 1/6>.156, all strict. Same if κ merely satisfies 1/6<κ≤2/9 and s≤.55: first≤2/3+1.1+.21875=1.985417.
(A2) Any 6-element subset s∈(.5,.55] with two smallest inside, 1/6<κ≤s/3≤.183334, also follows A1's numerical tests even though cardinality6.

## 2. Reduce missing A0 to two structural cases
If every adjacent-pair gap δ_j=x_{2j}−x_{2j−1}≤.08, choose one from each pair via greedy signs (choose next sign opposing previous signed sum). Final discrepancy ≤max δ_j≤.08, hence 4-subset s∈[.46,.54], A0. Therefore if A0 unavailable there is an odd-index consecutive gap>.08.
Large consecutive gaps g_i=x_{i+1}−x_i>.08 satisfy ∑(8−i)g_i≤1/3 (total slack). Thus i∈{4,5,6,7}; only possible multiple-large sets are {5,7},{6,7}. If no odd-index large gap, adjacent-pair greedy already solved. Hence possible layouts are single gap5, single gap7, {5,7}, {6,7}.
In any fixed count class across clusters formed by gaps>.08, 4-subsets linked by adjacent swaps inside clusters, each changing sum ≤.08. Since no 4-subset in [.46,.54], all same count class must be low ≤.46 or high ≥.54. Complement flips signs. Increasing high count by swapping a low for high increases sum.
- Gap5: low5/high3. j high count ranges0..3. j0 low by minimum, j3 high by complement, and j1 low (j2 dominates and is complement class), so every 4-subset with at most1 high is low. In particular X_A=x3+x4+x5+x8≤.46.
- Gap7: low7/top1. Every 4-subset not using top is low, so X_B=x4+x5+x6+x7≤.46.
- Gaps5,7: low5, middle2, top1. Count classes (j,k) where j middle, k top, complement (2−j,1−k). (0,0) low, (2,1) high, (1,0) low by swap to top and complement (1,1) high. Remaining (2,0) and (0,1) complementary. If (2,0) low, all k=0 low, X_B≤.46; if (0,1) low, all j+k≤1 low, X_A≤.46.
- Gaps6,7: low6, middle1, top1. (0,0) low, (1,1) high; (1,0) low by swap middle→top, complement (0,1) high. Again X_B≤.46.
Thus missing A0 forces either structural A: gap5>.08 and X_A≤.46; or B: gap7>.08 and X_B≤.46.

## 3. Structural A (gap 5)
Let H=x6+x7+x8. Since x3+x4+x5≥3(1−H)/5 and x8≥H/3, X_A≤.46 forces (3/5)(1−H)+H/3≤.46 ⇒ H≥.525. Each of three high atoms >1/12+.08=.163333 and x8<.46−3/12=.21.
If H≤.55 use s=H, κ=x6. First≤3*.21+2*.55+.21875=1.94875, norm κ>.16333>.156. Strict.
If H>.55 set t=x7+x8+x5. Lower t≥2H/3+x5>.45; upper t≤.46+x7−x3−x4<.46+.21−1/6=.503334. If t>.5 use s=t, κ=x8∈(.16333,.21), clearly strict. If t<.5 take complement of this 3-subset, total s=1−t∈(.5,.55), five atoms, A1. Equality t=.5 is actual half seam; not squarefree equality for true n.

## 4. Structural B (gap 7)
Put a=x8, S=1−a (total seven low), p=x1+x2, s0=a+x1+x2+x3≥.54 (complement X_B).
If a≤2/9 choose κ=a, s=s0. Since three smallest low sum≤3S/7, s≤(4a+3)/7≤5/9. First≤(29/7)a+6/7+θ≤16/9+7/32=1.996528<2. Norm a−(78/25)(s−.5)≥(39−137a)/175>0. Second weaker and domain. Done.
Assume a≥2/9 so S≤7/9. If m=x1+…+x5>.5 choose s=m, κ=p. s≤5S/7≤5/9, κ≤2S/7≤2/9, hence first≤16/9+θ<2. Also next three ≤3/5(S−p), so s≤(2p+3S)/5≤.4p+7/15. Norm p−3.12(s−.5)≥.104−.248p>0. Done.

Now assume m≤.5. Let q=x3+…+x7=S−p (largest five low). If .5<q≤.55 use A1 for that five subset. If q≤.5 use t=1−q=a+p≥.5. For t∈(.5,.55] choose s=t and κ=p≤2/9, hence A1 numerical test (cardinality irrelevant). If t>.55 then p≤2(1−a)/7 implies a>(.55*7−2)/5=.37. Six smallest s6=1−a−x7≤6(1−a)/7<.54. By floor s6>.5, use A2. Exact q=.5 is half seam. Done.

Remaining m≤.5, q>.55. If any five-element subset of low7 has s∈(.5,.55], A1. Otherwise all five subsets either low ≤.5 or high ≥.55, both signs present. A large consecutive gap>.05 among first7 is required because adjacent-swap path from five smallest to five largest would cross. Available low slack S−7/12≤7/36. For gap i within first7, weighted contribution (7−i)g_i, so g_i>.05 only possible i≥4. B rules out gap4 since x4+x5+x6+x7≥4/12+.15>.46; B also rules out simultaneous gaps5,6 since top4≥4/12+.15. Thus exactly one low gap, at5 or6.
- Low gap5: low5/high2, count h of high in five subset ranges0..2. h0 low, h2 high. Each count class linked by adjacent swaps ≤.05, hence uniform sign. Use x1+x2+x3+x4≤4x4 and x6≤(.46−x4−x5)/2. Since x4≤x5, x4+x5+x6+x7≥2x4+2(x5+.05)≥4x4+.10 ⇒ x4≤.09. Thus minimal h1 x1+x2+x3+x4+x6≤.36+(.46−2/12)/2=.506667<.55, so h1 low. Minimum h2 x1+x2+x3+x6+x7≥.55 ⇒ a+x4+x5≤.45. Then s0=a+x1+x2+x3≤.45+x3≤.54 because x3≤x4≤.09. Since s0≥.54 by B, use s=s0 and κ=p (A1 numerical test, or A0 directly at boundary). 
- Low gap6: low6/high1, h0 low and h1 high. Maximum h0 x2+x3+x4+x5+x6≤.5 ⇒ x1≤.1. Minimum h1 x1+x2+x3+x4+x7≥.55 ⇒ a+x5+x6≤.45. Then s0=a+x1+x2+x3≤.45+x1≤.55. Since s0≥.54 and p≤2/9, use A1 numerical test.
All cases covered. In fact structural B proof works regardless of any additional higher gaps because B alone implies top4 constraints used. The gap4 and simultaneous gap5,6 layouts are excluded by the exact inequalities above. Exact elementary inequalities above constitute proof, no numeric LP relied upon.

## 5. Transfer
For actual rank8 source choose true group count allocations via fixed angular bins (R48 full-source three-group theorem) and fixed multinomial normalization. Group total inequalities strict uniformly except s→1/2 proper-divisor seam; first spectral/norm margins bounded by explicit constants in each case (e.g. generic four max singleton case first margin ≥.00225). Refine finite charts on compact angular subdomains, handle actual floor and half seam by R45 bounds, then restore original receiver sf detector and blocked Möbius principal as R48. Hence entire rank8 true source G correlation o(M_normalization) for ALL receiver shapes, conditional on ordinary Dirichlet GRH. R48 already removed ranks 9–11; see the [rank-nine proof](fixed-even-grh-root-rank-nine-complete-three-group-coverage-20270101.md). Thus only ranks4–7 remain in conditional nongiant high-rank source bank. No proof of strong Goldbach, no generic joint sign or unconditional reserve change.
