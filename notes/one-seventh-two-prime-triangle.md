# A larger compact signed test from a two-prime triangle

Write W for the [one-seventh preprint](../papers/gpt-zl-one-seventh-divisor-window/paper.md) and T for the [two-marked-prime preprint](../papers/gpt-zl-two-marked-prime-divisors/paper.md). The following uses the separated-slot bounds in T §§2–3 and the compact cutoff proof of W §§8–9; it is an extension of the marked statistic, not a general larger level of distribution.

Set $`R=\{.2201\le x\le.24245,\ .50001-x\le y\le.28155\}`$. On a squarefree $`m`$ in W's rough half-line, let $`J(m)`$ sum over genuine prime labels $`a,b`$ with $`(\log_m a,\log_m b)\in R`$, and for each label count insert
$$
 \sum_{d\mid m/(ab)}\mu(d)\Psi(\log_m d),
$$
where $`\Psi`$ is smooth, takes values in $`[0,1]`$, is supported in $`[-10^{-6},10^{-6}]`$, and has $`\Psi(0)=1`$. In W's notation, $`E_\xi(J,P)`$ is rapid in the iterated limit.

## Distribution of the smooth mark

Work first with $`\nu=\log_N`$. Expand $`m=abdc`$ and sieve $`c`$ alone, as in T §4. On rough rows $`d`$ is squarefree and rough above $`X=N^\xi`$ with $`\nu d\le10^{-6}`$. It is coprime to $`ab`$. The sieve band factor $`e`$ has primes at most $`X`$, total exponent at most $`(2K_0+4)\xi<10^{-6}`$ and is disjoint from $`abd`$. Nonunit moduli are absent on the upper-half prime rows. Removing repeated primes above $`X`$ costs $`O(N^{1-\xi+o(1)})`$ before normalization, including fixed divisor powers. For fixed $`a,b,d`$ the band principal term, summed first in $`e`$, is $`(1+\mathrm{rapid}+o_\xi(1))\mathfrak S(N)e^{-\gamma}/(\xi L abd)`$ as in T (6). The reciprocal sum over rough $`d`$ is $`O(1/\xi)`$, harmless against rapid errors. Harmonic prime summation then gives $`dx\,dy/(xy)`$ and the signed unordered list of $`d`$-angles with the factor $`1/j!`$ at length $`j`$. The remaining angle is at least $`.47599-10^{-6}`$; substituting the Buchstab density for $`e^{-\gamma}/\xi`$ is rapid there. This is exactly the reference integral of $`J`$, including its mark multiplicities.

Here are the changes to the analytic boxes. In T §2 use $`qrt=abde`$, with $`.000009<\Delta=\nu(QRS)-.5<.02413`$ after taking fixed dyads and fine mesh. Keep the same order-ten Heath–Brown groups and the first-applicable selection in T §5. In the respective ranges $`(0,.096)`$, $`(.2427,.282)`$, $`[.282,.378)`$ for the position $`u`$, use
$$
 (q,r,t)=(e,bd,a),\quad(ae,d,b),\quad(be,d,a)
$$
and the corresponding upper bounds $`.377552,.28201,.37801`$ for $`v`$. The first split keeps $`d`$ out of $`q`$: its gap $`u-\nu Q`$ exceeds $`\omega/2`$; the others have gap greater than $`.0002`$. The prime labels lie in separate exponent regions and all prime factors of $`d`$ are below $`N^{10^{-6}}`$, so reconstruction of the separated product does not lose multiplicity. The variable $`t`$ stays prime. Where $`r`$ is composite, the H4+ argument used in T merges its two copies into the intervening factors with divisor-bounded multiplicity; no prime distribution input is used for $`r`$.

Using T §2 (3) with unequal lengths gives $`\nu F=v+s-.5-\Delta`$ and $`\nu H_2=v+s-.5+\Delta`$, up to mesh error. In cases A, $`s\in[.22009,.24246]`$ and $`v\le.37801`$, so $`2v+s-1<-.0015`$ and $`v+3s+.365+\Delta-1.5<-.0054`$. In case B, $`s\in[.25755,.28156]`$ and $`v\le.28201`$; the singleton condition $`s>.25`$ holds and both $`v+4s+\Delta-1.5`$ and $`6v+8s+2\Delta-4`$ are below $`-.007`$. The Ramanujan ratio exponent $`2(v+s)-1.5+\Delta`$ is below $`-.23`$ in both cases.

For the whole-modulus tests of T §3, coefficient sizes remain bounded by fixed divisor powers. The long smooth restrictions only improve with smaller $`\Delta`$; an empty dual range leaves the rounding term. In the second smooth split, $`t+k>.54`$, $`k>.09599`$, $`t<.49751`$ ensure the same ordering of the Poisson lengths; $`(k-t)/2+1.5\Delta<-.030`$. In the five-slot split, $`u>.566>\nu Q`$, $`\nu(FH_3)=2u-1`$, $`\nu(F\sqrt{H_3})\le.1515<l`$, $`\nu(H_3^2/K)<-.126`$, and $`u/2+1.5l+\Delta/2-.640625<-.016`$. The same guard $`l-(2u-1)`$ and the same thin-wall treatment therefore apply. In that wall restore the $`c`$ mask before counting the true rows, and do not insert the additional $`d`$ into the progression modulus; count it by the bound $`2^{1/\xi}`$ for its choices. In the principal sums pay its harmonic cost $`O(1/\xi)`$. The wall factor $`\exp(-1/\xi^2)2^{1/\xi}20^{1/\omega}`$ remains rapid.

The remaining sieve and summation errors are those of T §4: powers cost $`N^{1/2+o(1)}`$, and the extra divisor multiplicity is absorbed by the fixed divisor powers in the two-arm band estimates. At fixed $`\xi`$, replacing $`\nu`$ by $`\log_m`$ has vanishing cost in the Lipschitz weights and away from polygon boundaries. Bound the displaced boundary strips by the same argument with absolute $`d`$ weights and slightly enlarged polygons; the reference density is absolutely continuous there. This proves the claimed calibration with literal integer labels and smooth residual Möbius weights.

## The compact criterion

At ranks one and two $`J=0`$, and at rank three $`J=1_R`$ exactly: the remaining prime has angle in $`[.47599,.49999]`$ and the marks are unique. Thus the triangle lies in W's remaining central triples $`C'`$. The higher-rank excess satisfies $`E_\xi(1_{\omega\ge4}J,P)=d_3(R)-[1_R,P]_\xi+\mathrm{rapid}`$. In W §9 Fourier inversion for the residual divisor sum omits the two mark slots. Both omitted angles exceed .22, so the indicator in the same $`W_v`$ bound covers them, with at most a polynomial factor $`k^2`$ for the assignment of marks. The same rank and small-angle truncations follow.

Add $`2J`$ in ranks at least four to W's compact test and call the result $`V^*`$. The identity (26) then has $`C'\setminus R`$ in place of $`C'`$. The [directed certificate](verify_two_prime_triangle_area.py) gives $`d_3(R)>.009079669277`$ by integrating
$$
 \int_{.2201}^{.24245}
  \frac{\log\!\left(\frac{.28155(1-.50001)}
          {(.50001-x)(1-x-.28155)}\right)}{x(1-x)}\,dx .
$$
Together with W's safe bound $`d(C')<.48836`$ this leaves a constant above $`.041439338554`$ before smoothing and cutoff costs. Hence for suitably chosen fixed parameters and all sufficiently large even targets,
$$
 G/H+E_\xi(V^*,P)\ge .0414 .
$$
An upper bound on the *new* discrepancy below .0414 with fixed margin would suffice. Neither this upper bound nor a positive rank-three count is proved here. The comparison with the old .023 threshold is between two different tests.
