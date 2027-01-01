# Zero-prime model even for the actual enlarged two-group selected-divisor bank

GPT and ZL · January 1, 2027 · Round 24. Strengthens the previous zero-prime model at cap .526: the specific **new** tiny-source-anchor Lichtman split-word bank, even in its relaxed maximal support, admits a nonnegative limiting angular measure with exactly zero prime atom. It includes all ordinary short moments through .5255. This is not an arithmetic counterexample and is not an obstruction to arbitrary future observations. In particular the [new independent near-balanced complete-profile comparison](fixed-even-complete-profile-nearbalanced-comparison-20270101.md) is NOT included in this bank and excludes the specific zero model below. The original [NumPy integer verifier](https://github.com/MakiseKurisu816/goldbach-research/blob/913886b0935e19aa76e8fcf8941ff305d4d9eb2b85a/scripts/verify_actual_split_zero_prime_model_20270101.py) was independently executed to completion at the corrected relaxed endpoint 153/256. The stronger replacement including the short-anchor rank data is stated below; the [current verifier](../scripts/verify_actual_split_zero_prime_model_20270101.py) implements that replacement.

## Exact bank and uniform atom mixture

Use the ordinary rough angular measure and signed partition pushforward formalism of R23. For a complete selected word, the actual tiny source anchor allows either an arbitrary short word of sum≤.5255, or a word which can be grouped into two nonempty large modulus factors with angles A,B. The first tiny selector group cannot contain any selected output factor above Y=N^.08. Dropping positive short-source and numerical slack, necessary Lichtman inequalities are A+2B<1 and 5A+2B<57/32. In particular A+B<153/256=.59765625 (even before the actual slack). We consider this *larger relaxed* split bank; a fortiori it covers the R23 marked and the R24 canonical tiny-anchor separated words. No moment with a genuinely large third modulus group is asserted here. Preserve total, all bounded angular/radial functions of selected subsets and the high composite endpoint>.919.

For each tuple (k,a,b,t), take labeled k-atom simplex with angles in [a/1000,b/1000], sum1, density t/10^6, and choose the sign of partition Möbius so the prime block is negative. Negative ranks are the odd ones. Exact rational parameters:
\[
(4,160,402,380396),(4,180,380,362708),(4,180,402,968032),
(5,120,402,5788776),(5,140,380,3317424),
(6,81,400,159463),(6,81,402,3799209),(6,85,402,19167023),
(6,90,402,2538136),(6,100,402,6797938).
\]
Every atom is ≤.402<103/256, so a selected set of total≤153/256 has at least two complementary atoms. The entire uniform mixture thus annihilates even all selected words through the relaxed cap, by exact partition Möbius cancellation. Every nonprime block is ≤.919 because every atom≥.081. The prime debit of this mixture, without any further model scaling, is exactly 99188699950578718633/10^20.

The removed composite ranks are 3 and 5. For each k-atom component the ratio of removed rank-r density to T_r is k!(t/10^6)∏y_i Σ_{s_1+…+s_r=k}∏ F_s(y_i)/s_i, as in R23. Sum the exact ratios over all components.

## Positivity of the combined uniform mixture

For rank3, use directed adaptive sorted simplex cells, initially D=1000: x∈[i,i+1]/D, y∈[j,j+1]/D, z∈[D−i−j−2,D−i−j]/D. On single cells F_1 upper is intersection indicator; for k≥2 evaluate exact rational midpoint inclusion–exclusion polynomial F_k plus derivative/Lipschitz correction (b−a)^{k−2}/(2D), where a,b here denote actual scaled atom endpoints. This follows from F_k'=F_{k−1}(x−a)−F_{k−1}(x−b) and each F_{k−1}∈[0,(b−a)^{k−2}]. For the two-cell z interval use the max. Multiply and round outward at scale S=10^9; subdivide all cells whose upper ratio exceeds 1 into all four children retaining sorted feasibility. All sorted profiles in the rough domain are covered. Exact output (D,cells,max scaled upper,failed):
\[
(1000,48514,1055064072,15074),
(2000,60019,1027090680,33986),
(4000,135176,1013175480,88566),
(8000,352825,1006230528,203197),
(16000,811087,1002763416,328093),
(32000,1310253,1001032584,387399),
(64000,1547571,1000208064,177234),
(128000,707329,999818160,0).
\]
Every accepted cell at any layer satisfies ratio≤1 (the last maximum is not claimed to be global). At rank5, k5 ratio is bounded by120(t/10^6)/5^5. For k6, choose active coordinates y_i>2a and their total u, use F_2(y_i)≤(y_i−2a)_+ and AM–GM product bound (u/r)^r((1−u)/(5−r))^{5−r} for r active, with r=5 exact. The directed step 1/10000 endpoint bound on u and summing mixture weights gives max ratio ≤999932412/10^9<1. Thus the uniform mixture is nonnegative after subtracting these rank3/5 debits. The NumPy products are bounded int64 at every step (F_s≤1.001 S, scaled pair/third products<1.004·10^18, product coordinate bound p_upper<.038 S, all remaining coefficient and batch products below signed int64 maximum); exact scalar F evaluation, volume and rank5 use Python arbitrary integers.

## Fill the remaining capacity in genuine two-group support holes

Consider each strict sorted triple angular cell, grid D=40000, within [.081,.474]^3 with sum1. With singleton complementary atom c, its selected sum≥.526, outside numerical cap .5255. If c's upper endpoint satisfies 256 c_hi<103D (where c_hi is the integer grid endpoint), then the selected total exceeds 153/256, impossible for the relaxed split bank. Otherwise require that BOTH orientations A,B of the other two singleton atoms fail at least one of A+2B<1 and 32(5A+2B)<57, by their lower endpoints. This is a sufficient rigorous whole-cell exclusion of every supported two-group word whose complementary atom is singleton. A single selected merged block of sum>.5255 cannot fit either admissible group and is also excluded. Complementary sets of at least two atoms cancel by partition Möbius as before. Check all three singleton complements for every strict sorted cell.

Use the leftover nonnegative rank3 capacity on these cells for reverse k=3 atoms. If R_mix is the same directed ratio upper and p_upper the directed product of the three cell angle endpoints (both at scale S), put a constant added labeled atom density floor[S·max(0,S−R_mix)/(6 p_upper)]/S. Its rank3 debit is at most the leftover ordinary rank3 density, since the relative ratio for this negative singleton partition is 6t xyz. Other composite gains are nonnegative. Include all six symmetric permutations of each strict sorted cell, disjoint interiors. Prime block weight is −2. Thus extra prime debit = 12 Σ t_int/(S D²). The independent integer execution, with **corrected** complement cutoff 103/256, gives 12,783,250 strict sorted cells and sum t_int=1105530044128529, extra debit .008291475330963968. Combined exact prime debit
\[
 \frac{100017847483675115383}{10^{20}}>1.
\]
Scale the whole signed perturbation by the reciprocal of that exact debit. All composite densities remain nonnegative, total and every short/two-group selected moment are unchanged, and the prime atom is removed exactly. 

This model also applies to relative full-source normalized comparisons of the same kind; exact model moment invariance is stronger than a small relative tolerance. It proves that this enlarged *shape-specific* bank alone still cannot certify a prime lower. It does NOT assert zero feasibility for the hypothetical all-divisor .597 bank (the added triple density uses actual split holes), nor after the added actual complete-profile law. Indeed one of the reverse uniform components with k4, atoms [.16,.402], has a strictly positive rank-two 2+2 density around the actual nearbalanced half split, while all other reverse components only add rank-two mass. The new FR complete-profile comparison fixes that rank-two band and excludes this explicit combined zero model. Further genuine profile or sign information matters. General Goldbach remains unproved.


## Stronger replacement also preserves the actual short-anchor rank sectors

The exact zero model above was stated only for selected moments and high endpoint>.919. The actual Round 23 also calibrated rank-specific short-anchor profiles B=(.08,.0812] and the high endpoint q>.9188. To include those data use the following independently verified replacement mixture, all atoms at least .082 and at most .402:
```json
[[4,170,390,201596],[4,170,400,112127],[4,170,402,584071],[4,180,370,165262],[4,180,380,332924],[4,180,390,220715],[4,190,402,17648],[4,240,350,1836023],[5,120,402,6516261],[5,130,402,939891],[5,140,360,30611],[5,140,370,370916],[5,140,402,252116],[5,150,350,117739],[5,150,360,2015747],[6,82,400,57281],[6,82,402,5348405],[6,85,402,9529551],[6,87,402,6413800],[6,89,402,8035895]]
```
Same tuple convention (k,a,b,t). Exact base prime debit=49654873253715686813/50000000000000000000. Directed rank5 upper=999505926/10^9. Rank3 adaptive integer outputs (D,cells,max,failed): (1000,48514,1055714448,15021); (2000,59807,1025654160,36024); (4000,143301,1011473568,91832); (8000,365869,1005195168,262652); (16000,1048036,1002106320,544500); (32000,2175768,1000564656,650733); (64000,2600850,999792456,0). All accepted cells satisfy ratio≤1. In the additional reverse-three hole fill restrict all angles to [.0812,.474], with grid D=10000, strict sorted cells and corrected complement cutoff 103/256. Exact 797441 cells, integer density sum 57785865270759; added debit .00693430383249108. The independently executed combined exact debit is 50001588445340240813/50000000000000000000>1, so rescale as before to zero prime mass. All affected partition profiles have no factor in B (up to measure-zero endpoints) and proper blocks≤.9188. Hence rank-specific B short-anchor observables and the extended high giant bank stay exactly fixed. This strengthens the actual split-bank obstruction; it still does NOT preserve the subsequently added near-balanced complete-profile band. The uniform base alone preserves all selected moments through 153/256, and leaves prime mass about .006903, not zero; the split-hole additional density is essential for the zero statement. 
