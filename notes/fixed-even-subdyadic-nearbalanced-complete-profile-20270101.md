# Subdyadic near-balanced dispersion and actual complete factor profiles

GPT and ZL · January 1, 2027 · Round 25. This is a conservative variant of the subdyadic partition argument in [Wright, arXiv:2608.27732](https://arxiv.org/abs/2608.27732), applied to the actual moving fixed-target sector with the classical Bettin–Chandee estimate already used in [Fouvry–Radziwiłł, arXiv:1812.00562, §4.5](https://arxiv.org/abs/1812.00562). No new trilinear theorem from Wright is needed for the exponents below. This is a new priced region of complete profiles, not a full Goldbach proof.

## Dispersion lemma

Write X for the binary product length, B=X^b for the larger factor, M=X/B, and Q=X^rho for the modulus scale. Keep the target-unit moving residue a with |a|≪X and the same separated SW/divisor-bounded coefficients, small common factors and positive-cut hypotheses of the R24 complete-profile comparison. Let Q≤BX^{−epsilon} and choose all small auxiliary exponent losses strictly inside the margins. The FR (37)–(39) notation has common factors d,d1≤X^epsilon and nonzero r with |r|≤2B/(dQ), Fourier truncation H≈Q/M·X^epsilon. Retain the localization in the smooth weight Ψ: |d1 nu1'−nu2|≍|r|Q. The standard FR error reduction has Werr1 bounded by X^{O(epsilon)}M W/Q.

For each r, partition the two actual long variable coordinates n1=dd1 nu1', n2=d nu2 into blocks of length C d |r|Q (C an absolute support constant). Each occupied first block interacts with O(1) neighboring second blocks. Keep the congruence d1 nu1'≡nu2 mod |r| **before** Abel separation; refine the residue class by the bounded small factors dd1 to retain the q=(d1 nu1'−nu2)/r coprimality masks. In detail each admissible first/second residue pair is among |r| X^{O(epsilon)} classes, since the congruence fixes the second residue from the first. For fixed refinements q mod dd1 is fixed, so the unit condition (q,dd1)=1 is either discarded or identically true. The remaining coupled coprimality is (nu1',nu2)=1, with the original r-unit masks kept in individual coefficient sequences. The gcd(q,nu1') condition follows from this coprimality. Each resulting AP block contains O(Q X^{O(epsilon)}) indices, rather than B indices. Thus the product of the two l² coefficient norms is ≪Q X^{O(epsilon)}. Partial summation on these blocks does not lose B/(|r|Q): this derivative factor in FR (39) is canceled by the relative block widths |r|Q/B, with d,d1 absorbed in X^{O(epsilon)}. The h-variable is treated in dyads.

Apply FR Lemma 2.5 (Bettin–Chandee) on each sparse pair of AP blocks (supported coefficient sequences on the original full dyads, not a changed inverse modulus). The retained (1+|a| |r| dd1 H/B²) factor is X^{O(epsilon)} by |a|≪X, r≪B/Q, H≪Q/M·X^epsilon and MB=X. With the two norms above the bound is
\[
X^{O(\epsilon)}\sqrt H Q\left(H^{7/20}B^{19/20}+H^{1/2}B^{7/8}\right).
\]
The total number of block/class pairs is at most
\[
X^{O(\epsilon)}\sum_{1\le |r|\le 2B/Q}|r|\left(1+B/(|r|Q)\right)\ll X^{O(\epsilon)}(B/Q)^2.
\]
Substituting H≈Q/M gives
\[
 W\ll X^{O(\epsilon)}\left(M^{-17/20}Q^{-3/20} B^{59/20}+M^{-1}B^{23/8}\right).
\]
After the outer FR Cauchy normalization the two terms of the relative squared error are
\[
 X^{O(\epsilon)}X^{-17/20} B^{9/5}Q^{-3/20},\qquad
 X^{O(\epsilon)}X^{-1}B^{15/8}.
\]
Thus the sufficient strict inequalities are
\[
 b<(17+3\rho)/36,\qquad b<8/15,\qquad \rho<b.
\]
The remaining FR §4.5 terms are the unchanged arbitrary-log-saving bank plus the X^{eta−epsilon/2} bank, for eta<epsilon/4. This yields arbitrary-log saving in a strict compact subset of the displayed region, with X^{O(epsilon)} losses taken sufficiently small. The improvement is that the coefficient norms price the genuinely short AP blocks; using full-dyad norms again would remove this gain.

## Actual hard-.08 complete profiles

In the existing fixed-even source band [.499,.501], with source-selector exponent cap .0005 and modulus exponent rho∈[.499,.5015], the larger free-variable angle band [.502,.5135] is safely inside the lemma (the minimum (17+3rho)/36 is .51380555...). Using the same actual prime-product coefficients, hard-floor .08, radial thin-shell approximations and SW hypotheses as R24, this compares the full angular profiles whenever the factors admit such a split into two blocks. This prices arbitrary bounded complete-profile tests on that split-supported set: first partition into finitely many literal prime boxes and factor assignments with deterministic tie-breaks; separate any continuous profile test uniformly on a fixed mesh; retain the full factorization in each coefficient. For bounded indicator tests used below, boundaries are finitely many hyperplanes of zero principal measure; squeeze through interior boxes with a fixed narrow margin and use the previous positive mass bound for omitted boundary bands.

Examples of genuinely priced regions, disjoint by rank:
- Rank 2: smaller angle in [.4865,.498], larger in [.502,.5135]. Its reciprocal-simplex mass exceeds 4·.0115=.046, using x(1−x)≤1/4.
- Rank 3: one angle x in either band and the other two summing to 1−x, above .08. The single selected-split angle is unique (two other angles cannot be in these bands with remaining angle≥.08). Integrate over the unordered pair: density dx dy/(2 x y (1−x−y)); since x(1−x)≤1/4 and (1−x−.08)/.08≥.4065/.08, each band contributes at least 4·.0115 log(5.08125). The total of rank 2 plus these rank 3 profiles is >.1954 in ordinary reciprocal-simplex units before the common principal normalizer. These are actual profile laws, not numerical moment assumptions. Any centered or complete-profile test on these profiles now has its full principal value, including rank-specific coefficients.

The bound does not apply to unsplittable arbitrary profiles; it does not assert a pointwise law on each fixed source prime or a signed prime-pair lower bound sufficient for Goldbach.
