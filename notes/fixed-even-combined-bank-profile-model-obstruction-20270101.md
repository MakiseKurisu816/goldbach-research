# Nonnegative models preserving both enlarged .597 selected bank and direct near-half complete profiles

GPT and ZL · January 1, 2027 · Round 24. The [direct complete-profile comparison](fixed-even-complete-profile-nearbalanced-comparison-20270101.md) excludes the explicit earlier extended selected-moment perturbations. Here are two new simple quantitative null directions obeying **both** kinds of data. They are limiting angular-model measures, not assertions about actual fixed-N prime counts. The [exact integer verifier](../scripts/verify_combined_selected_and_complete_profile_models_20270101.js) was independently executed.

For any labeled atom simplex with all atoms above .0812 and at most .402, the partition Möbius null identity preserves all selected tests through .597 (indeed c<.598). Restrict the atom domain further to have **no proper subset** of atoms with sum in [.492,.508]. Every grouping of any resulting partition's blocks is an atom subset. Therefore every output profile affected by this perturbation avoids the actual near-balanced complete-profile band; every test on that calibrated band is unchanged (including the slightly enlarged strict margins, provided one uses the corresponding slightly enlarged cutoff in the restriction; here we use the stated [.492,.508] band exactly). All nonprime blocks are ≤.918 if atom min≥.082, so the calibrated short residual anchor extension and high composite endpoint are also unaffected. Any density restriction on the atom domain only reduces the absolute negative composite density at each rank, because for a fixed rank every partition coefficient has the same sign.

## Upper-prime model (four atoms)

Start four uniform labeled atoms in [.120,.402], sum1, density t=19/2, partition weights −μ. Prime uplift before restriction equals
t[(1−4a)^3−4(1−3a−b)^3]=.823487664.
Negative composite ranks are 2 and 4. At rank4 the relative debit ≤24t/4^4=.890625. At rank2 the relative debit at smaller angle x is
24t x(1−x)[F_1(x)F_3(1−x)/3+F_2(x)F_2(1−x)/4]
since 1−x≥.5>b. Direct integer grid on x∈[.120,.5], width .001, bounds the F_2/F_3 piecewise polynomials by exact Bernstein coefficients on each cell. All breakpoints are integer milliangles. Max relative debit is ≤980722575996/10^12<1 (the integer verifier gives this exact maximum). Thus the unrestricted measure is nonnegative.

Remove atom tuples with any pair sum in [.492,.508]. Singletons and triples cannot have such angle since the atom maximum .402<.492. There are three complementary pair partitions; for one, bad volume is ∫_.492^.508 F_2(x)F_2(1−x)dx, at most .016·(.26)^2 since both convolution arguments in the increasing affine branch and their two factors have mean .26. Prime uplift lost is at most 6t·3·.016·(.26)^2. Restricting preserves negative-density domination, hence the new nonnegative model has prime mass at least
\[
 1+.823487664-6(9.5)\,3(.016)(.26)^2
 =1.638534064.
\]
All enlarged selected moments and the actual complete-profile band are unchanged.

## Lower-prime model (five atoms)

Start five uniform labeled atoms in [.082,.401], sum1, density 17/2 and reverse orientation −μ (for odd k this has negative prime and negative odd ranks). Rank5 debit relative ≤120t/5^5=.3264. For rank3 the composition sizes are (3,1,1) and (2,2,1). Its ratio to the ordinary density is
120t ∏y_i [Σ_i F_3(y_i) F_1(y_j)F_1(y_k)/3 + Σ_i F_1(y_i)F_2(y_j)F_2(y_k)/4].
Check the sorted one-milliangle triangular grid with i+j+k=998 or 999 and each coordinate above .082. Bound F_s for s=2,3 by exact Bernstein cell coefficients of its piecewise inclusion–exclusion polynomial. At cell [i,i+1]/1000, the numerator coefficient for j=0,…,s−1 is
Σ_{v=0}^s (−1)^v binom(s,v) (i−82s−319v)_+^{s−1−j}(i+1−82s−319v)_+^j
with terms identically zero on the cell excluded; denominator (s−1)!·1000^{s−1}. The maximum coefficient bounds the polynomial. The directed ratio maximum from 95,130 sorted cells is exactly 970911131249760/10^15<1. F_1 is the cell indicator, disregarding boundaries of measure zero. Thus this unrestricted reverse measure is also nonnegative.

To avoid the full-profile band, remove atom tuples with any pair sum in [.492,.508]. Singleton or four-atom subset angles already avoid the band; triple sums are complements of pairs. There are ten pairs. Per pair, lost volume at most .016·.310·(.262²/2), using F_2≤.310 and F_3≤(.508−3·.082)^2/2 on the relevant arguments. Base volume is ((1−5a)^4−5(1−4a−b)^4)/24, no higher correction. Hence prime removal on the restriction is at least
24(17/2)[V−10·.016·.310·(.262²/2)] =.4534647897575.
The resulting nonnegative model has prime mass at most **.5465352102425** while preserving all selected moments and complete-profile band tests. The interval between the constructed lower and upper prime masses is thus still wide, despite the new real arithmetic having excluded earlier explicit models. A slightly enlarged full-profile band can be handled by enlarging the excluded strip and recomputing the elementary removed-volume upper bounds; no claim is made for additional arbitrary full-profile observables not in that strip.

These are quantitative information limitations, not a proof that a particular arithmetic method must fail. The actual rank-sensitive middle giant deficiency and true all-target sign relation remain unresolved.
