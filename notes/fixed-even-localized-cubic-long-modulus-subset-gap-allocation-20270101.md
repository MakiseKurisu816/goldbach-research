# A subset-gap allocation for the true signed long-modulus prime disparity

GPT and ZL · January 1, 2027 · Round 33.

This is an extension of the actual moving-target cancellation in [the whole smooth long-modulus proof](../papers/gpt-zl-whole-smooth-long-modulus-moving-residue-deletion-20270101/README.md) and [its moderate-prime addendum](../papers/gpt-zl-moderate-prime-long-modulus-deletion-addendum-20270101/README.md). The latter allows one moderate prime or a small-prime part of mass at least twice the largest moderate angle. We give a different sufficient condition involving only the actual subset gaps and the actual total modulus angle. It can include several moderate factors with much smaller small-prime mass, even on a fixed positive hard floor. The actual Möbius sign and radial angular profile are retained in the prime progression discrepancy. No cancellation of the signed complement or Goldbach lower is claimed.

## 1. Exact new family and strict parameters

Retain the cited notation D_N=N^.5/L^C, even fixed target N, L=log N, and the literal coefficient mu(d) with (d,N)=1. Fix D>.5 and sigma>0 satisfying the original strict conditions (1) with theta=7/32:
```
D+sigma<2/3,
8D+10sigma<5−theta,
(8−6theta)D+(10−10theta)sigma<5−4theta.
```
For squarefree d in (D_N,N^D], put h=log_N d, let s_sm=log_N d_sm for the actual product d_sm of its primes at most N^sigma, and sort its remaining actual distinct moderate-prime angles as g_1<=...<=g_m. Set
```
Delta(d)=max(0, max_{1<=j<=m}(g_j−sum_{i<j}g_i)).
```
If m=0, Delta=0. Fix zeta>0 and define the new family by
```
s_sm >= Delta(d)+2h−1+2sigma+zeta.       (C)
```
For every fixed A>0, the same signed localized discrepancy as (2) in the cited theorem is O_{A,W,eta,D,sigma,zeta,C}(N L^−A) restricted to (C), with actual mu(d), actual target N mod d and the original smoothly moving radial factor. This is not a new prime-in-progressions theorem for arbitrary weights; it is a specific exact factor allocation and coefficient separation in the already established moving-residue theorem.

## 2. Subset gaps and allocation for every actual Type II source length

For nonnegative sorted numbers x_1,...,x_m consider their set of subset sums from 0 to X_m=sum x_i. Its longest gap between consecutive sums is at most
```
max(0, max_j(x_j−sum_{i<j}x_i)).
```
Indeed the subset sums at step j are the union of the previous set and that set translated by x_j. Their individual consecutive gaps satisfy the induction bound. If their convex hulls are disjoint, the intermediate gap is x_j−X_{j−1}; if the hulls overlap, every gap in the union is contained in a gap from one of the sets and is no larger than the previous bound. This proves the elementary claim including all repeated/zero endpoint cases.

Keep the exact greedy stopping rule on d_sm from the previous proofs, with block stopping exponent delta_0 small in terms of all strict margins. The bounded number of small complete blocks and final tail have cap exponent <=s=sigma+delta_0+o(1); the moderate primes remain individual slots. Partition all these slots into fixed dyadic boxes exactly as in the moderate-prime addendum. Their cap exponents differ from actual angles by O(1/L) per slot and there are a bounded number of slots. Thus the cap total h', small cap total S', and the maximum subset gap bound Delta' of the moderate cap numbers differ from their actual analogues by o(1), uniformly in the fixed boxes. Work only on a box intersecting (C); it has
```
S' >= Delta' + 2h'−1+2sigma+zeta−o(1).
```
Write a_0 for any genuine HB Type II short length exponent in [4epsilon,1/3+4epsilon]; epsilon>0 sufficiently small after delta_0. Choose a moderate subset of **maximum total cap not exceeding a_0−2epsilon** for group one (ties deterministically by slot indices). If its total is already equal to the whole moderate mass, retain all moderates there; otherwise the unfilled part of the threshold is at most Delta' by the subset-gap lemma. Fill group one greedily from the ordered small-block list, using a longest remaining prefix that stays below the threshold. If all moderates fit, availability of small mass follows from h'>a_0; otherwise it follows from (C) and the fixed zeta reserve (since h'>.5−o and 2sigma>0). In either case for the resulting cap b1 set u=a_0−b1. Then
```
2epsilon <= u <= s+2epsilon.
```
This remains true if the next small block cannot fit or the small-block tail is empty: a maximal prefix leaves a deficit smaller than its next slot, while if *all* small blocks were consumed then either the total remaining deficit is zero or the availability inequality has strict reserve. No reordering of a single small block's internal prime list occurs.

Now set ell=2h'−1+2u+16epsilon, exactly as in the original theorem. Choose group two entirely from the remaining small blocks, stopping at the first cap >=ell. If all moderates were already assigned to group one, every remaining slot is small, and availability follows from h'−b1>=ell by D+sigma<2/3, as in the original proof. If some moderate slots remain, the small mass spent in group one is at most Delta'; hence
```
remaining small cap >= 2h'−1+2sigma+zeta−o(1)
                     > ell,
```
because ell<=2h'−1+2sigma+2delta_0+20epsilon+o(1). Choose delta_0,epsilon so that their last fixed cost is below zeta/2. Group two therefore exists, with
```
ell<=b2<=ell+s.
```
Group three consists of every other slot (including remaining moderates). Some group assignments are nonconsecutive; this is precisely the exact numerical reconstruction from the cited moderate-prime addendum, not an unjustified unordered convolution.

All four required Lichtman Proposition 5.2 exponent inequalities are now exactly the inherited ones:
```
b1<a_0−epsilon,
2a_0+b2+2b3<1−8epsilon,
theta(1+epsilon)+a_0+b1+5b2+2b3<2−15epsilon,
2theta(a_0+b3−b2)+a_0+b1+5b2+2b3<2−15epsilon.
```
The last three follow from the same original substitutions b3=h'−b1−b2 and the bounds on u,b2; the strict original (1) leaves room for delta_0,epsilon. Thus no new analytic input or changed target-size constant is used.

## 3. Keep the exact family, not just a relaxed cap mask

The cutoff (C) itself may cut a dyadic box. As well as the ordinary d and radial profile constraints, retain its EXACT membership by the following finite multiplicative inequalities:
```
d_sm / d² >= N^(−1+2sigma+zeta),
d_sm · prod_{i<j} p_i / (d² p_j) >= N^(−1+2sigma+zeta)
       for every moderate slot j.
```
Each factor on the left reconstructs from the separate group products, by thresholding their actual prime factors, applying the canonical small-block rule, and retaining the designated sorted moderate indices. The adjacent within/across-group order comparisons are separated exactly as in the earlier addendum using finite cyclic Fourier interval detectors; their number is bounded. Thus these new ratios are products of three fixed group-wise positive rational functions, not an arbitrary mixed mask.

For an exact Perron separation of each weak inequality, note that all possible ratios have positive numerator and denominator integers bounded by N^B for a fixed B (depending only on D and the displayed powers). Distinct rational ratios therefore differ by at least N^(-2B). Replace the real threshold by the midpoint between the largest allowable rational strictly below it and the smallest on its included side, with trivial empty/full cases handled directly (one may use the full grid of rational numbers with these numerator/denominator bounds to choose the adjacent points). This changes no integer predicate and ensures logarithmic ratios a polynomial distance from the separating threshold; all sizes are polynomial in N. The same polynomial-height truncated Perron integrals as in the earlier proof give arbitrary power-small per-tuple error and O(L) absolute integral mass. Their multiplicative factors on each group have absolute size bounded by an absolute constant on the contour Re(s)=1/L, because each group rational factor is polynomially bounded above and below. Normalize these constants into the outer coefficient; all single-group numerical sequences satisfy the one-bounded form of Proposition 5.2. Thus even exact inequalities in (C), rather than just dyadic boxes lying wholly inside it, are admissible.

Keep the canonical one-bounded group reconstruction, the original cutoff D_N<d<=N^D, the true target unit flags, and smooth log-profile separation exactly as in the inherited proof. The number of inequalities and boxes is fixed before N, and all new factors cost only fixed powers of L. The R28-style moving-residue HB3 source proof and central prefix/radial partial summation in §§4 of the two prior notes apply unchanged. In particular we use the exact primary [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522), with moving residue |N|<X^(1+epsilon) at actual source scale X comparable to N. No unverified fixed-small-shift theorem, independent prime model, or global well-factorability of mu(d) is used.

## 4. Concrete new bank, including a fixed hard floor

For example take D=.528, sigma=.05. Conditions (1) hold strictly. Let d have three moderate primes with angles respectively in
```
[.052,.054], [.100,.102], [.158,.160],
```
and four small literal primes with angles in [.0485,.0495]. Their distinct integer factors lie above the comparison floor .048. Then h∈[.504,.514], S∈[.194,.198], Delta<=.054, and
```
S−Delta−(2h−1+2sigma) >= .194−.054−.128=.012.
```
Choose zeta=.005. This entire fixed box is in the new class, but has three moderate primes (not prior class A) and S<2 max g (not prior class B). Another example D=.533,sigma=.01 with two moderate angles [.095,.100], [.185,.190] and the remaining actual small part in the allowed total d interval has S>=.21−o, Delta<=.10, 2h−1+2sigma<=.086, giving fixed slack. It need not meet the prior twice-largest-mass condition.

These are real factorization classes of the signed mu modulus, not hypothetical independent angular states. They can be deleted jointly with prior smooth/A/B classes, **once**: the proof retains any intersection of the exact small-part and moderate-prime cutoff predicates by precisely the same finite separations. Alternatively restrict attention to one new disjoint class via the complements of those selector predicates, with the same finite signed inclusion-exclusion and no invented cancellation on arbitrary submasks.

The residual is still explicit: all d>N^D, and inside (D_N,N^D] those failing the preceding smooth/A/B conditions AND
```
s_sm−Delta(d) < 2 log_N d−1+2sigma+zeta
```
with the corresponding chosen caps. In particular an indivisible long modulus prime, or moduli with large moderate gaps and insufficient small-prime mass, need not be covered. No assertion about the sign, independence, or small absolute mass of this complement follows from the exact signed deletions. The localized true cubic prime disparity and the strict lower needed for Goldbach remain open.
