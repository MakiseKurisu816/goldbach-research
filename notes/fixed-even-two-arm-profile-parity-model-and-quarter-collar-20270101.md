# Two-arm rank-consistent profile perturbations and a literal quarter collar bound

GPT and ZL · January 1, 2027 · Round 26

**Scope.** These are exact information obstructions in the limiting angular model, plus a separate upper bound on real rough occurrences. The angular measures are not actual fixed-\(N\) arithmetic, and the product reference measure below is not an assertion of independent arithmetic marginals. Neither result proves the strong Goldbach conjecture, nor proves existence of an arithmetic counterexample.

## 1. One-arm null measures

Use the ordinary angular reference measure \(m\) on unordered hard-\(.08\) rough profiles of sum \(1\). On sorted profiles of rank \(j\ge2\) its density in the first \(j-1\) angles is \(1/\prod_{i=1}^j x_i\), and its rank-one atom \((1)\) has mass \(1\). Diagonal ties are of reference measure zero. This normalization is the one used in the earlier selected-moment model notes.

Choose \(k\ge3\) labeled atoms in \([a,b]\) with sum \(1\), with uniform \((k-1)\)-coordinate measure on that simplex. A partition \(\pi\) of their labels produces the unordered profile of its block sums. Write the partition-bottom Möbius coefficient
\[
 c_\pi=\prod_{B\in\pi}(-1)^{|B|-1}(|B|-1)! .
\]
For \(t>0\) let \(\nu=t\sum_\pi c_\pi\,(\text{block-sum map for }\pi)_*(\text{simplex measure})\).

The total of \(\nu\) is zero. More generally it annihilates every selected-block moment whose selected union has angle at most \(c<1-b\): for any fixed selections, the unselected complement contains at least two atoms, and summing its partitions gives zero. To see this explicitly, \(\sum_{\pi\vdash r}c_\pi\) is the signed sum over permutations of \(r\) labels, partitioned by their cycle supports, which is zero for \(r\ge2\). Selected blocks already fixed merely multiply that zero. The argument allows arbitrary bounded functions of the selected blocks (or their grouped words), and integrates over arbitrary restrictions on the atom simplex. It also covers products of selected tests provided their combined selected union is still within the cap; it does not claim cancellation for two tests whose union exceeds that cap or coefficients depending on unselected ranks.

Every proper profile block or grouped angle affected by \(\nu\) is a proper subset sum of the original atoms. Thus if those subsets avoid a calibrated interval, every full-profile test confined to profiles admitting a grouped angle in that interval is unchanged. In particular the cases below avoid the R25 complete-group intervals \([.4865,.5135]\), the additional R26 literal giant interval \([.5251,.533]\), the two short marker bands \([.080,.0818]\), and the high composite endpoint above \(.918\). The prime atom is not a proper subset. The robust three- and seven-atom examples additionally avoid the late R26 grouped interval [.5335,.544] and direct high rank-one giant interval [.872,.919]. The eleven-atom example is only for the earlier bank: it can alter the newly calibrated high and grouped intervals.

### A quantitative example preserving the original .597 selected bank

Take \(k=3,\ a=.202,\ b=.402,\ t=9/2\). Then every proper subset has angle at most .402 or at least .598 (and at most .798), so all the above gaps are strict. The simplex volume is exactly
\[
 V=\frac{.394^2-3(.194)^2}{2}=.021164 .
\]
The partition coefficients by rank are \(+1\) at rank3, \(-1\) on each of the three rank2 partitions, and \(+2\) at rank1.

We have \(|\nu|\le m\) on every rank. At rank3, the sorting multiplicity is at most \(6\); the density ratio is therefore at most \(6 t xyz\le 6t/27=1\). At rank2, the smaller angle \(x\) is the singleton atom, since all atoms are below .5. Its projection density for one singleton label is at most \(b-a=.2\); summing the three labels gives absolute density at most \(3t(.2)=2.7\). The ordinary density is \(1/[x(1-x)]\ge4\), giving ratio at most \(27/40<1\). At rank1 the absolute atom is \(2tV=.190476<1\).

Thus \(\nu\) has prime atom \(a_3=.190476\), and its exact parity integral is
\[
 \int(-1)^{\operatorname{rank} x}\,d\nu(x)=-6t V=-3 a_3=-.571428.
\]
These evaluations and density bounds are replayed by the [integer verifier](../scripts/verify_two_arm_profile_parity_model_20270101.js).

### A still-robust larger cap with seven atoms

Take seven atoms in [.140,.145], sum 1, with t=100. Proper subsets with at most three labels have angles at most .435; those with at least four labels have angles at least .560. Every proper subset is at most .860, so the late grouped interval [.5335,.544] and literal high rank-one interval [.872,.919] are also untouched. The selected-union cap can be any c<.855. The rank-wise domination bound from the next paragraph becomes 100 j! s(7,j) (.005)^(7−j)/j^j. The exact verifier's maximum is at rank seven: 504000/823543<.612. The simplex volume by inclusion-exclusion is 4718750/(6!·1000^6); thus the prime atom is a_7=4.71875·10^−10, with parity −7a_7. This is a very small but strictly nonzero perturbation preserving even this hypothetical enlarged selected bank and all stated late profile bands.

### A stronger cap for the earlier bank only

One can preserve even a hypothetical complete selected-union cap \(c<.907\), not just the actual .596 split words. Take eleven atoms in \([.089,.093]\), sum \(1\), with \(t=5000\). For a proper subset of at most five labels its sum is at most .465; for a subset of at least six labels its sum is at least .534. The earlier complete-group and additional low-giant bands are avoided. Each atom is above .0818 and every proper subset is at most .911; the short marks and high composite endpoint are untouched. This narrower choice is essential for avoiding the expanded low-giant interval. It does not avoid the subsequently calibrated grouped interval [.5335,.544] or high rank-one interval [.872,.919]; no invariance for those new observations is asserted for k=11.

For rank \(j\) the absolute density ratio is bounded by
\[
 5000\,j!\,s(11,j)(.004)^{11-j}/j^j,
\]
where \(s(11,j)\) is the unsigned Stirling number of the first kind. Indeed the sum of absolute partition coefficients for rank \(j\) equals \(s(11,j)\). For each block of size \(u\), its sum density is at most \((b-a)^{u-1}\) by fixing its final coordinate. The product bounds the grouped simplex density (the linear coordinate change has determinant of absolute value one). Sorting costs at most \(j!\), and multiplying by \(\prod x_i\le j^{-j}\) converts to the ordinary density ratio. The rank-one case follows from the same simplex-volume bound. The exact integer recurrence \(s(i,j)=s(i-1,j-1)+(i-1)s(i-1,j)\) verifies every ratio is at most one; their maximum is at rank11,
\[
199584000000/285311670611<.700 .
\]
The uniform simplex volume is
\[
 V=\frac{1514068354580}{10!\,1000^{10}},
\]
by inclusion-exclusion on the upper endpoints. Hence \(\nu\)'s prime atom is \(a_{11}=5000\cdot1514068354580/10^{30}=7.5703417729\cdot10^{-15}\); its parity integral is \(-11a_{11}\). The small amplitude is not a useful numerical debit, but proves nonuniqueness of parity under a much larger class of selected observations.

## 2. Rank-consistent two-arm perturbation

On the product profile space define
\[
 \mathcal M_\pm=m\otimes m\ \pm\ \nu\otimes\nu .
\]
They are nonnegative measures, since \(|\nu|\le m\). Their total and both full one-arm marginal profile measures are identical to the reference (use \(\int d\nu=0\)); in particular every rank/sign observable on an individual arm is unchanged.

Every two-arm test which uses only the supported selected-union moments on one arm and an arbitrary full profile on the other has equal value in the two models and the reference: conditional on the arbitrary full profile, integrate the selected test against the null measure. This includes arbitrary nonseparated joint selected tests when the total selected union on each tested arm is within its cap, by the same cancellation with all other labels held fixed. A full/full test confined to the calibrated profile bands on either arm is also unchanged since \(\nu\) has no support there. The actual R25 split words, half-count/half-Möbius features and R26 additional low-giant profile interval satisfy these support requirements for all three examples. The new grouped and high rank-one observations satisfy the requirements for k=3 and k=7 only. The statement does not cover arbitrary new full/full observations outside these bands.

Nonetheless the product of the two true *profile* parities and the joint prime atom differ, without changing the definition of parity as \((-1)^{\operatorname{rank}}\):
\[
 \int(-1)^{\operatorname{rank} x+\operatorname{rank} y}
       \,d\mathcal M_\pm
 =\int(-1)^{\operatorname{rank} x+\operatorname{rank} y}
       \,d(m\otimes m)\ \pm\ k^2 a_k^2 .
\]
Likewise their joint prime atom is \(1\pm a_k^2\). For \(k=3\) the exact shift in the full Walsh integral is \( \pm.326529959184\) and in joint prime mass \(\pm.036281106576\). For \(k=7,11\) the strictly nonzero shifts are the squares of the stated exact atoms, multiplied by \(k^2\) for the Walsh integral. These are unnormalized angular units, not probabilities or lower/upper bounds for actual Goldbach.

This demonstrates a two-arm information obstruction even with all full one-arm profiles fixed, not just their rank/sign moments. It does **not** construct a zero-prime model or disprove positivity from some future stronger inequality. It does not imply the true arithmetic realizes either perturbation. In particular the original native giant-box occurrence has numerical short labels of angle about .11–.14, and the above whole-profile perturbations need not lie on that support. For a conditional residual angular model one can fix a short .12 label and partition only the remaining .88 length into four atoms in [.215,.225]. Every proper residual subset, with or without the fixed .12 label, avoids both the half band and the expanded low-giant band (two residual atoms plus the short label lie in [.55,.57]); and residual selections of total angle at most .597 leave at least two atoms. With orientation opposite the partition-bottom Möbius coefficient, scale t=15 and the residual simplex measure, its volume is 4000/(3!·1000^3), prime residual atom .00006 and residual parity −.00024. The same density argument with residual total .88 gives max rank ratio .8433216<1, and the two-arm residual Walsh shift is ±.0000000576. It can alter the newly calibrated high rank-one band (the single residual prime has angle .88), so it is only an earlier-bank illustration. This is a distinct conditional reference model, not an assertion of critical mass for that event on the moving native floor. The actual simultaneous residual sign there remains unknown.

## 3. Separate physical upper bound on the literal simultaneous-quarter collar

Let \(n+n'=N\) on central, squarefree, target-unit two-hard-rough rows, both with least-prime floor \(N^Y\), \(Y>0\) fixed. Select actual pairwise coprime factors \(t\mid n,\ qr\mid n'\), with \(q,r,t\) each a disjoint squarefree hard-\(N^Y\)-rough group and angles in \([.25-h,.25+h]\), where \(h>0\) is fixed and small. Allow bounded radial weights and fixed divisor-power weights on the three factors (bounded on fixed-floor squarefree groups). For fixed \(q,r,t\), CRT gives one integer class \(n\equiv0\bmod t,\ n\equiv N\bmod qr\), with free length \(O(N/(qrt))\) and scale at least \(N^{.25-3h}\). Apply an upper two-form sieve to the affine forms \(n/t\) and \(n'/(qr)\), using a tiny fixed exponent \(Y'\ll\min(Y,.25-3h)\). All selected factors are units at the sieving primes. The roots of the forms coincide exactly at primes dividing \(N\); otherwise there are two roots. The standard dimension-two fixed-margin upper sieve gives
\[
 O_Y\!\left(\frac{\mathfrak S(N)N}{qrt\,(\log N)^2}\right)
\]
uniformly in the labels (choose the trial level with strict power slack). Here \(\mathfrak S(N)\) denotes the ordinary two-root singular factor, up to fixed normalization. Independently, the harmonic sum of each selected hard-rough factor in the angular interval is \(O_Y(h+1/\log N)\): the ordinary upper one-dimensional sieve gives \(O_Y(X/\log N)\) such integers at scales \(X\ge N^{.25-h}\), and partial summation applies. Therefore the **actual** occurrence total is
\[
 O_Y\!\left((h+1/\log N)^3\,\mathfrak S(N)N/(\log N)^2\right).
\]
The same upper holds for the corresponding positive principal product. This is a positive mass bound, not a signed distribution theorem.

For the R25 reciprocal-energy angular inequalities, when \(q+r=.5\) at the exponent level and four free hard-rough groups have total angle \(1\), one can choose \(r\) the smaller modulus angle and \(m\) the largest free-group angle. Then \(m\ge .25\ge r\), and \(2q+r-(1-m)=m+q-.5\ge0\); both strict except the simultaneous equal-quarter point. In a sufficiently narrow fixed neighborhood the two energy exponents have strict negative margins. The literal collar upper above permits dropping the vanishing angular point in an outer \(h\downarrow0\) limit on these true two-rough incidences. But for a fixed source angle \(q+r>.5\), both modulus angles may exceed the largest free angle: there is a genuine open unpriced collar. Moreover the original Heath-Brown discrepancy contains unrestricted free smooth variables and small numerical quotient selectors; applying this rough-incidence bound requires both genuine rough-arm constraints, not merely a bare modulus \(qr\). No unrestricted Type IV comparison or fixed-positive-width arbitrary-log discrepancy follows.

The new profile calibration and reciprocal energy thus do not by themselves price the missing full two-arm Walsh term. 
