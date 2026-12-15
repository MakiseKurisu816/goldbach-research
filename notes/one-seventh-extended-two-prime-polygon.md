# Enlarging the two-prime polygon in the compact Goldbach test

The [first two-prime extension](one-seventh-two-prime-triangle.md) gives a sufficient threshold .0414 for a compact signed statistic. With the same separated-slot inputs from the [two-marked-prime preprint](../papers/gpt-zl-two-marked-prime-divisors/paper.md), use the larger region
$$
 R_*=\{.2201\le x\le.2498,\quad .50001-x\le y\le
                  \min(.28155,.524-x,1.2595-4x)\}.
$$
Use the same smooth residual Möbius mask, supported within $`10^{-6}`$, and call its marked sum $`J_*`$. The polygon contains the earlier triangle; its gain **replaces** the earlier one. On ranks at most three $`J_*`$ is exactly its rank-three indicator, since its remaining angle is at least .476 and the marks are unambiguous.

## Changes to the analytic selection

The three separated-slot selections, before the giant-slot smooth case, are now $`0<u<.093`$, $`.2499<u<.282`$, $`.282\le u<.37505`$. Keep the respective modulus allocations $`(e,bd,a)`$, $`(ae,d,b)`$ and $`(be,d,a)`$. In the first case $`v\le.374552`$. In case B, $`v<.28201`$, $`s\in[.25020,.28156]`$, so the singleton condition $`s>.25`$ holds and the gap $`u-\nu Q`$ is greater than $`.00009`$. In case A use $`v<.37506`$, $`s\in[.22009,.24981]`$; the first wall is $`2v+s-1\le-.00007`$. The second wall $`v+3s+.365+\Delta-1.5`$ is at most $`-.00043`$, using $`4x+y\le1.2595`$ and $`\nu(de)<.000002`$. The Ramanujan exponent $`2(v+s)-1.5+\Delta<-.226`$. These are applications of the analytic bounds used in the earlier note, not an extension of the stated theorem of the two-marked paper without checking its slot choices.

Here is the new coverage. After those selections and the giant test, ordinary slots lie in $`[.093,.2499]`$, and high slots in $`[.37505,.4975)`$; the high slots are free. With at least three ordinary slots every ordinary pair sums to at least $`.37505`$. Otherwise the smallest two have sum at most $`.2499`$, so the smallest is at most $`.12495`$, and adding it to any other slot stays below $`.37505`$. Therefore every other slot is at most $`.2499-.093=.1569`$. All ordinary pairs then sum to at most $`.2499`$, and three slots have sum in $`[.279,.37485]`$, a range already excluded.

- With two high slots take $`t`$ the larger and $`k`$ the ordinary total; $`.093\le k\le.2499`$, and $`t+k\ge.5465`$.
- With one high there are exactly three ordinary slots, by the pair constraint and total. Take $`t`$ the high and $`k`$ the largest ordinary slot, at least $`.187525`$.
- With no high there are exactly five ordinary slots. The smallest three have sum $`u\in[.562575,.6]`$ with largest $`l\in[.187525,.208317]`$ and other-two sum at least $`.37505`$. This keeps the same thin-wall guard $`l>2u-1+\lambda`$ off the wall.

For the first two bullets the second smooth test uses $`.37504<t<.49751`$, $`.09299<k<.24991`$, $`t+k>.546`$. The exponents of $`H_1/K,H_1^2/Q,J/z,D'/z`$ are below $`-.0218,-.225,-.071,-.021`$ respectively, and the merged exponent $`(k-t)/2+1.5\Delta`$ is below $`-.026`$. For the five-slot case the corresponding bounds are $`\nu(F\sqrt{H_3})\le.1515<l`$, $`\nu(H_3^2/K)<-.124`$, and $`u/2+1.5l+\Delta/2-.640625<-.015`$. The thin wall and the auxiliary mask bounds are unchanged. This yields rapid calibration for $`J_*`$ with the same distribution inputs and limiting order as the first extension.

## Directed margin

The [integer area certificate](verify_extended_two_prime_polygon.py) gives $`d_3(R_*)>.013604832590`$. Inserting $`2J_*`$ on ranks at least four, followed by the same compact face and rank truncations, replaces $`C'`$ by $`C'\setminus R_*`$. Thus the available limiting coefficient before the smoothing and truncation losses exceeds $`1-2(.48836-.013604832590)=.05048966518`$. With suitable fixed cutoffs the new discrepancy $`E_*`$ satisfies $`G/H+E_*\ge.0504`$ for every sufficiently large even $`N`$.

A fixed-margin uniform upper bound $`E_*<.0504`$ would therefore suffice. No such upper bound, positive prime-pair estimate or positive count of rank-three rows on the polygon follows from the calibration alone.
