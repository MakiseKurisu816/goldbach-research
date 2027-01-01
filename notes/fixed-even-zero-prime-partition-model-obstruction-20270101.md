# Zero-prime angular model preserving every supported selected-divisor moment

GPT and ZL · January 1, 2027 · Round 23. This strengthens the [Round 22 partition-Möbius obstruction](fixed-even-partition-mobius-moment-obstruction-20270101.md) from an upper-limit obstruction to an exact zero-prime lower-limit obstruction. It is an information theorem about the limiting ordinary angular-profile model, **not** an arithmetic counterexample, a claim that actual even integers realize this model, or a claim that Goldbach is false. The [directed integer verifier](../scripts/verify_zero_prime_partition_model_20270101.js) is self-contained.

## Model and permitted data

Use the ordinary rough angular measure in prime-principal units, with rank r having symmetric labeled density
\[
 T_r(\beta)=\frac{1}{r!\prod_{i=1}^r\beta_i},\qquad
 \beta_i>.08,\quad\sum_i\beta_i=1
\]
in coordinates dβ_1…dβ_(r−1), and unit mass on rank-one profile (1). Symmetric labeled measures push forward to unordered prime profiles. All relevant ranks are finite. Consider the complete collection of linear selected-divisor tests: sum any bounded function of the selected blocks' angles over block subsets whose total angle is ≤c, with c<.526, including the unit/total mass. This includes all supported bin tests, continuously weighted selections, half-divisor count, half Möbius, and log-mark tests. We also retain the already priced composite high-giant endpoint q-angle>.919 unchanged. An actual arithmetic assertion using additional data outside this bank is not covered by the theorem.

Let a=.082 and b=.474. For k labeled atom angles in [a,b] with sum 1, each set partition π gives the profile of its block sums. As in Round 22, the pushforward weighted by
\[
 \mu(\pi)=\prod_{B\in\pi}(-1)^{|B|-1}(|B|-1)!
\]
annihilates all the indicated selected-divisor moments pointwise in the original atom angles: after specifying the selected blocks, the unselected atom sum is strictly greater than .474=b, hence the complement has at least two atoms; its sum of partition Möbius weights is zero. This remains true after integrating with *any* integrable atom density, including the nonconstant density below, and reversing signs. Total mass is included. No nonprime profile in these perturbations has a block angle above 1−a=.918, hence the already priced high composite endpoint above .919 is unchanged.

## Reverse four-atom perturbation and safe rank-three debit

Take k=4 with uniform labeled density t=5/2 on the atom simplex D4, a≤a_i≤b, sum1. Use partition weights +μ. The signs by rank are: prime −6, rank two positive, rank three negative (one block of size two), rank four positive. The ordinary prime atom would decrease by 6t vol(D4).

Let
\[
 F_2(x)=\bigl(\min(b,x-a)-\max(a,x-b)\bigr)_+
\]
be the convolution density of two interval indicators. The absolute removed density at rank three, after symmetrizing its coordinates, is
\[
 K(\beta)=2t\sum_{i=1}^3 F_2(\beta_i)
                  \prod_{j\ne i}1_{[a,b]}(\beta_j).
\]
Indeed the four labels admit six choices of the merged pair, and their symmetrized pushforward distributes this merge equally over three positions; its partition weight is −1. For every triple, F_2(x)≤(x−2a)_+; the sum of the retained positive terms is at most 1−2a (or zero if there are none). AM–GM gives ∏β_i≤1/27. Thus
\[
 0\le K/T_3\le \frac{12t(1-2a)}{27}
 =\frac{30\cdot .836}{27}<1.
\]
This bound holds even outside the all-small triple domain D3. Therefore the four-atom perturbation's only negative composite density can be absorbed by the ordinary rank-three model.

## Reverse three-atom perturbation using the unused rank-three capacity

On the symmetric all-small triple domain D3, put nonnegative atom density T_3−K. For k=3 use partition weights −μ; signs by rank are prime −2, rank two positive, rank three negative. Hence this new perturbation removes exactly T_3−K on D3, and adds only rank-two composite mass. The combined rank-three debit equals T_3 on D3 and K≤T_3 elsewhere. Other nonprime ranks receive only nonnegative additions or remain unchanged. Both null directions preserve every supported moment, regardless of their respective atom densities.

Write M=∫_(D3) T_3 and V4=vol(D4). The exact prime debit of the sum is
\[
 D=2M+6tV_4-2\int_{D3}K.
\]
To evaluate the correction, for a given four-atom profile count the six choices of merged pair. Its rank-three result lies in D3 exactly when the merged pair sum≤b, as the two singleton atoms are already in [a,b]. Organize the six choices into three complementary pairings. A pairing either has one sum≤b and the other≥1−b, or both sums lie in (b,1−b). Thus 6 minus twice the number of small merges equals twice the number of pairings with both sums in (b,1−b). Boundaries have measure zero. All three pairings have the same mass under the uniform atom density, so
\[
 D=2M+6t\int_b^{1-b}F_2(x)F_2(1-x)dx.
\]
Since b≤x≤1−b<a+b, both convolutions are in their increasing affine ranges: F_2(x)=x−2a, F_2(1−x)=1−2a−x.

## Exact directed certificate D>1

For the triple integral use coordinate grid of step 1/1000 in β_1,β_2. Retain only cells with both first angles in [a,b] and the *whole* third angle range in [a,b]. Specifically i,j=82,…,473 and 1000−i−j−2≥82, 1000−i−j≤474. There are 87,496 such cells. The contribution of a cell to M is bounded below by
\[
 \frac{1000}{6(i+1)(j+1)(1000-i-j)}.
\]
Sum downward-rounded values at scale 10^18, giving rigorously M≥.466409775279874615. This follows by replacing every β factor by its cell maximum and multiplying by the cell area.

The remaining term is exactly
\[
 6t\int_{.474}^{.526}(x-.164)(.836-x)dx
 =\frac{263649360}{3000000000}=.08788312.
\]
Therefore D≥1.02070267055974923>1. The verifier uses only BigInt integer inequalities. Scale both signed perturbations by the common factor 1/D∈(0,1). The prime debit is then exactly one, while the composite negative densities are still bounded by the ordinary densities. The resulting measure is nonnegative, has *zero* prime mass, and has all supported selected-divisor moments and the high composite endpoint exactly equal to the ordinary model.

## Consequence

At the level of this limiting angular model, the full current selected-divisor bank, even with arbitrary exact continuous angular weights and positivity, **cannot certify a strictly positive prime output**. This is stronger than a bound on the quality of a particular linear program and is robust to refining or removing the bins and extending the supported cap to any fixed c<.526. It explains why optimizing more short moments alone cannot force a Goldbach conclusion. The model does not account for arithmetic correlations not encoded in the moments, nor does it claim that the true fixed-N selection realizes zero primes. The next task is to establish an actual fixed-target sign-sensitive comparison outside this information bank (for example an additional literal long-factor correlation), not to treat the model as an arithmetic proof or disproof.
