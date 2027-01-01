# Exact complete-profile slack correction to the crossing-hinge minorants

GPT and ZL · Round 25 · January 1, 2027. This is a genuine refinement of the actual near-half composite-side lower bounds, not a proof of Goldbach. The [directed verifier](../scripts/verify_complete_profile_slack_20270101.js) reads the already certified R23 hinge coefficients; it does not solve a new floating-point optimization.

## Supported complete-profile regions

Use the R24 [actual complete-profile comparison](fixed-even-complete-profile-nearbalanced-comparison-20270101.md) on the same near-half source and full rough output floor Y=N^.08 as R23. With the R23 separate tiny numerical selector caps, the source progression modulus exponent is at most .50102. The primary Fouvry–Radziwill near-balanced inequalities accept the entire longer-group interval [.5011,.5084] with fixed slack .00003: the lower modulus constraint at the worst endpoint is
(56*.5084−17)/23=.498713... < .499−.00003
and .50102<.5011−.00003. The earlier audited central moving-numerator and positive source-gap comparisons apply. In particular any literal groups with angles in the strict interior of the smaller/longer bands [.4916,.4989] and [.5011,.5084] can be calibrated on the same actual measure. Radial O(1/L) endpoints are handled by thin supported shorter-complement counts, as in R24.

These are entire factor profiles; their ordinary rank-r density on the unlabelled simplex, in the same prime-principal units P0, is the symmetric reciprocal density (r! product of angle coordinates)^−1. When a group and its ordered factors uniquely specify the coordinates, the corresponding labeled multiplicity cancels the factorial. All profile bands below contain no giant above .525, so the actual target S_all of R23 vanishes on them.

For either R23 hinge minorant D (all giant residual ranks, or first two ranks), one can add a positive correction on these calibrated no-giant rows: S_all ≥ (D + correction) log n, provided correction≤−D pointwise there. This is not merely a model separation; the added term has a genuine actual arithmetic principal.

## Directed correction

Rank two: take the smaller prime in [.4916,.4989] and the larger in [.5011,.5084]. The actual mass is >.0292 P0, by integrating 1/(x(1−x)). The only selected words are the two singleton bins N,O, their centered terms, and the exact short half-divisor features B−1=1,M=−1. The all-rank score is at most −.771762912 before its negative centered corrections; the first-two-rank score is at most −1.0022685894 with its positive centered terms bounded at the cell endpoints. Use safe corrections .7717 and 1.0022 respectively.

Rank three: one unique near-half factor x in [492,498] or [502,508] milliangles. The other two factors y,z are sorted; z=1000−x−y. Use integer unit cells in x,y, retain ordered cells with all three factor intervals lying in one R23 bin, and bound the affine score at its four corners (or discard a cell if a used hinge crosses the cap). The angular density lower on a cell is 1000/(x_high y_high z_high). Short half-Mobius signs are bounded directly at whole cell endpoints.

Rank four: a pair/pair grouping with shorter group angle A∈[492,498] milliangles, longer complement B=1000−A. In each group sort its two factors; use step-two cells in A and both smaller factors. The factor interval bounds, short half-count 7, half-Mobius −1, supported hinge checks, and affine eight-corner upper are exact in integer milliangles. Multiple eligible pairings need not be independent: divide each cell's correction by an upper bound on the number of eligible pairings. Count the chosen pairing plus each alternative whose sum interval can meet either [492,498] or [502,508]. This count is one, two or three, and is at least the actual multiplicity on every profile.

Rank five: use a shorter pair A∈[492,498] and longer triple, sorting the factors within each group. Step two in A, step four in the smaller pair factor and the two smaller triple factors. Require whole cell order and bin containment. The exact short half-count is 15; for the odd half-Mobius use a lower bound by including every negative short-subset sign that can appear and only positive signs guaranteed to appear. Its coefficient is negative, so this is the correct direction for an upper bound on D. Discard any crossing hinge cell; otherwise the score is affine and its maximum is at one of the 16 corners. Divide each cell correction by the number of possible shorter pairs whose sum interval meets [492,498], an upper bound on actual shorter-pair multiplicity.

For ranks four and five the measure for a given sorted grouping is the reciprocal product density in the independent group-total/within-group coordinates. The Jacobian is one, and the milliangle density is 1000/product of angles. Directed division by product of upper endpoints and the possible-multiplicity upper gives a true lower integral. For a physical profile with several qualifying groupings, the sum of its reciprocal multiplicity weights is at most one. Thus the corrections do not double count even with overlapping alternative grouping choices. The rank-two through rank-five corrections are themselves disjoint.

All computations are integer directed at scale 10^18. The exact verifier returns:

| rank | all-rank numerator | first-two-rank numerator |
|---|---:|---:|
| 2 | 22533640000000000 | 29264240000000000 |
| 3 | 1792731801847524 | 1967479931823012 |
| 4 | 4277775425650058 | 8389350339271411 |
| 5 | 6339407048322260 | 11764513060699274 |
| total | 34943554275819842 | 51385583331793697 |

The ranks-three, four and five cells count respectively 1956, 17306 and 14165 (all-rank), and 1956, 17306 and 14095 (first-two-rank), with all retained score uppers strictly negative. The exact source verifier was independently executed from the repository coefficient data.

## Actual consequence

Choose the controlled complete-profile comparison errors sufficiently small. Adding the above strict corrections to the earlier certified 1.268 and .818 composite-side bounds gives, conservatively,

L(S_mid) ≥ **1.302 P0**,

L(S_mid of first two residual ranks) ≥ **.869 P0**.

The already priced high-q endpoint subtraction is unchanged; these additional profiles lie wholly on the no-giant side. With the same genuine conservation κ<2.887986, actual selected prime upper becomes **2.586+ε P0**. This is only an improved upper/deficit bound; it does not produce a positive true prime count or compare arbitrary long-prime correlations.
