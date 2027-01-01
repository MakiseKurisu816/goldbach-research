# A genuine purely moderate-prime block in the moving-target cubic AP disparity

GPT and ZL · January 1, 2027 · Round 33 supplement.

This is another actual signed long-modulus deletion, disjoint from the preceding [subset-gap small-part bank](fixed-even-localized-cubic-long-modulus-subset-gap-allocation-20270101.md) and the [whole-smooth and moderate-prime addendum](../papers/gpt-zl-moderate-prime-long-modulus-deletion-addendum-20270101/README.md) at sigma=.05: it contains **no** prime factor at or below N^.05. Unlike those sufficient conditions, this allocation uses the integer number of literal prime slots and a common conservative upper exponent. It is an unconditional arithmetic comparison on the stated fully specified raw modulus class, not a claim that an arbitrary composite modulus admits a useful factorization.

## 1. Fixed block criterion

Let k>=2 be a fixed integer number of prime factors, and 0<g_lo<g<1 be fixed with k g_lo>.5 and k g<2/3. Consider the genuine squarefree moduli d with exactly k prime factors, each of angle in [g_lo,g] (angles are log_N p), retaining (d,N)=1 and the original range D_N<d<=N^D with D>=kg (or D=kg up to endpoint convention). As in the original proof theta=7/32 and X≈N denotes a central prime source dyad.

Let
```
jmax = floor((1/3)/g),
r = floor(2k+2−1/g)+1.
```
For simplicity take (1/3)/g not an integer (or increase jmax by one), choose a fixed sufficiently small positive epsilon, and suppose
```
jmax+r<=k,
theta+(2k+1+3r)g<2,
(2+2theta)kg+(1+2theta)g+(3−4theta)r g<2.
```
Then the complete actual prime-progression discrepancy (2) of the [original whole-smooth long-modulus theorem](../papers/gpt-zl-whole-smooth-long-modulus-moving-residue-deletion-20270101/README.md), but restricted to this k-prime block, has arbitrary-log cancellation at the literal signed mu(d) weight and moving target N. No small-part assumption is needed. The conditions only certify this supported block, not the whole range of smooth or moderately factored moduli at its upper endpoint.

## 2. Three-group allocation for every HB source length

Use a common upper cap g+o(1) on each original literal prime slot (one can take g plus a sufficiently small fixed margin to handle X≈N and dyadic endpoints, then choose epsilon within the remaining reserves). The common total cap is h'=kg+o(1). For any genuine HB short source angle a0∈[4epsilon,1/3+4epsilon], allocate to group one the largest number j of initial literal slots whose common cap b1 does not exceed a0−2epsilon. Since a0<kg, j<k. The unfilled source gap u=a0−b1 is between 2epsilon and g+2epsilon+o(1), and j<=jmax for sufficiently small epsilon. Allocate exactly r further literal slots to group two (if r=0 the empty group uses the usual singleton at 1); the remaining k−j−r slots are group three. The first condition guarantees availability. Actual group products are bounded by X^b1, X^b2, X^b3 with b2=r g+o(1), b3=h'−b1−b2.

The choice r>2k+2−1/g leaves fixed positive slack in
```
b2 > 2 h'−1+2u+16epsilon
```
for sufficiently small epsilon. Hence the first two original Lichtman Proposition 5.2 inequalities hold: b1<=a0−2epsilon and 2a0+b2+2b3=2h'+2u−b2<1−8epsilon. For the third one, using literal |N|<X^(1+epsilon),
```
(1+epsilon)theta+a0+b1+5b2+2b3
=(1+epsilon)theta+2h'+u+3b2
<=theta+(2k+1+3r)g+O(epsilon)+o(1)<2−15epsilon.
```
The fourth exponent equals (2+2theta)h'+(1+2theta)u+(3−4theta)b2, and the third displayed condition likewise leaves strict margin. These estimates are cap estimates, so all positive coefficients in the original exponent expressions permit smaller actual group dyadic products. No requirement that actual group-two products themselves meet the cap threshold is needed: the actual group-three product also has its own independent cap, and all original inequalities are monotone in these caps.

The exact coefficients are even simpler than the preceding moderate-prime addendum: order the k literal distinct primes increasingly in their original slots; divide into the above consecutive groups, reconstruct each group's sorted prime list from its squarefree product, and require the original per-slot ranges and dyadic boxes, with target-unit and exact Möbius sign. Each group coefficient is one-bounded. Across groups enforce strict largest/least order using the same cyclic Fourier interval detectors as in the original proof; no multiple representations or repeated-prime collisions are added. Separate the ordinary modulus cutoff and smooth angular profile by the same Perron/Fourier factors. The fixed number of slots and dyadic boxes cost only a fixed power of log N.

Thus every actual HB3 Type II source length is covered by the exact moving-residue [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522), and its remaining long-free-source or two-large-source cases are those already proved via the uniform rough-integer and Selberg–Hooley divisor comparisons in the cited original proof. Their complementary modulus bound D<2/3 has fixed slack here. Preserve the precise central prime prefixes, independent source coprimality blocker, rough-integer unit correction, original radial weight, and prime-power deletion from the earlier notes. In particular the full argument is against the actual `dR_{d,N}` prime discrepancy, not a product of independent prime factors.

## 3. Two explicit new raw blocks, on the hard-.048 comparison floor

* k=7, g_lo=.0715, g=.073. Then h=log_N d∈[.5005,.511], jmax=4, r=3, jmax+r=7. Third exponent at most .21875+24*.073=1.97075. Fourth exponent at most 2.4375*.511+1.4375*.073+2.125*.219=1.815875. The r inequality has strict positive gap (3*.073−(16*.073−1)=.051). Choose epsilon sufficiently small.
* k=8, g_lo=.0626, g=.0665. Then h∈[.5008,.532], jmax=5, r=3, jmax+r=8. Third exponent at most .21875+26*.0665=1.94775. Fourth exponent at most 2.4375*.532+1.4375*.0665+2.125*.1995=1.81859375. The r inequality has a narrower but strict positive gap (.1995−(18*.0665−1)=.0025). Choose epsilon smaller than the resulting fixed reserve.

All prime factors in both examples exceed .05; the actual small part at sigma=.05 is 1. These are disjoint from prior smooth/one-moderate/substantial-small-part/positive-subset-gap criteria at that sigma (the latter cannot hold with S=0). They are nonempty fixed-power factorization classes on the actual hard-.048 floor, not a family of microscopic factors only. No full modulus interval beyond .511 or .532 is implied.

The retained complement outside these two explicitly supported blocks and the earlier deletion families remains signed and includes actual long moduli with other prime profiles and larger total angles. Angular reciprocal mass alone does not produce an absolute Goldbach-scale error estimate there. The original localized cubic progression residual and the true prime-pair lower remain unproved.
