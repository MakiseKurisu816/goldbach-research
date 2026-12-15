# Research checkpoint: binary Goldbach, 14 December 2026

The main target is two primes for every even integer greater than 2. No binary Goldbach proof is claimed.

## Binary Goldbach: fixed-target estimates

**New:** The [finite composite self-correlation](finite-composite-self-correlation.md) approximates normalized prime-pair mass to error at most 0.000000466 at rank 25, using unconditional standard distribution estimates. Positivity of this signed correlation is still open.

- The [cellwise tagged note](cellwise-tagged-rough-sieve.md) bounds the signed coefficient by $`.00915969719950-A_4+o(1)`$. Two further least-prime Buchstab subdivisions give working savings of 0.00004198409182 and 0.00002376373134, for a working upper bound $`.00909394937634-A_4+o(1)`$. The standalone derivation for these two subdivisions is pending. A uniform lower bound on $`A_4`$ above the new threshold would determine the sign of this coefficient; a separate link to the Goldbach conclusion is still needed.
- The [pure-composite probe](signed-shell-pure-composite-test.md) gives $`[Y_i,H]\ge .9267-g-o(1)`$, where $`g`$ is the normalized prime-pair mass. An independent uniform upper strictly below 0.9267 would exclude $`g=0`$ for sufficiently large even targets. No such upper is proved here.

- **Tagged-model limitation.** The [bilateral comparison](bilateral-tagged-rank-four-comparison.md) matches the specified divisor main terms in either orientation and can erase an entire rank-four box in the model. It is not a coupled process on real additive rows.

### One mixed moment detects a specified shell transfer

Use the [signed-shell pairing](../papers/signed-shells-beyond-half/paper.tex) on ordered central unit rows $`m+n=N`$, with fixed smooth symmetric weight $`w`$, $`I_w=\int_0^1w`$, and row measure $`d\mu=w(m/N)\log m\log n/(\mathfrak S(N)NI_w)`$. Let $`P`$ be the prime indicator, $`g=[P,P]_\mu`$, and $`\omega_A(n)`$ count distinct prime divisors with exponents $`t_p=\log p/\log N`$ in $`A`$. Define
$$
\kappa=.0005,\quad \beta=.4939,\quad T=\omega_{(\kappa,.009]},\quad
J=\omega_{(\kappa,\beta]},\quad W=(.010,.012)\cup(.0928,.093),\quad
I_b=(.009,b]\setminus W .
$$
For $`b=.34`$ or $`.482`$, put $`F_b=T\omega_{I_b}`$. Then
$$
[P,F_b]_\mu =
\frac{\int_0^N w(x/N)\log(N-x)\,dx}{\mathfrak S(N)NI_w}
\sum_{\substack{\kappa<t_p\le .009,\ t_q\in I_b\\(pq,N)=1}}
\frac{1}{(p-1)(q-1)}+O_{A,w}((\log N)^{-A})
$$
for each fixed $`A>0`$, uniformly in large even $`N`$. Disjoint tag intervals make the tag pair unique given the modulus $`pq`$, which is at most $`N^{.349}`$ or $`N^{.491}`$, respectively. The other arm is prime in the reduced class $`N\bmod pq`$. Bombieri–Vinogradov for the prime Chebyshev function, followed by partial summation with $`w(x/N)\log(N-x)`$, gives the formula.

Consider a specified nonnegative symmetric reweighting on the same rows. On the orientation with prime first arm: (i) remove all prime-pair mass; (ii) replace its total mass $`g`$ on composite opposite arms with least prime greater than $`N^{.10}`$ and $`J\ge1`$; (iii) make mass-preserving transfers between κ-rough opposite arms. In each transfer donor and recipient have the same $`T=k\in\{1,2\}`$, neither has a label in $`W`$, the donor has at least four $`I_{.34}`$ labels, and the recipient has at most three $`J-T`$ labels. Other changes, when neither arm is prime, are unrestricted. Assume $`[P,ZJ]`$ is preserved, where $`Z`$ is the κ-rough indicator.

Let $`D\ge g`$ be the added $`J`$ mass in (ii). Removed prime pairs contribute zero to $`J`$ and all altered opposite arms are κ-rough. Thus $`\int\Delta J\,d\pi=D`$, where $`\pi`$ is the transfer mass and $`\Delta`$ is donor minus recipient. In (iii), $`\Delta\omega_{I_b}\ge1`$ for both choices. There are at most two donor labels above 0.34 and at most one above 0.482: in the latter case two such labels, four additional labels above 0.009, and a small label above 0.0005 would give exponent sum greater than one. Since $`T`$ is matched and $`W`$ is absent, $`\Delta J\le3\Delta\omega_{I_{.34}}`$ and $`\Delta J\le2\Delta\omega_{I_{.482}}`$. In (i) and (ii) $`T=0`$, so the mixed moment must drop by at least $`g/3`$ for $`b=.34`$ or $`g/2`$ for $`b=.482`$.

This excludes the specified transfer as a way to erase positive $`g`$ while preserving the extra moment exactly. It does not apply to every reweighting, to the [simple four-block reweighting](signed-shell-null-reweighting.md) without (iii), or to the original arithmetic rows as a proof of positivity. Preserving only an asymptotic moment still allows $`g=o(1)`$.

**Shorter-modulus variants, under an extra condition on recipients.** If recipients have no labels in $`I_{.15}`$, the single probe $`T(0.8\omega_{I_{.34}}+0.2\omega_{I_{.15}})`$ drops by at least $`2g/5`$. If they have no labels in $`I_{.17}`$, the probe $`T(\omega_{I_{.34}}+\omega_{I_{.17}})/2`$ drops by at least $`g/2`$. Both use moduli at most $`N^{.349}`$. To see this, write $`r=\Delta\omega_{I_{.34}}\ge1`$ and let $`h\le2`$ count donor labels above 0.34, so $`\Delta J\le r+h`$. For the first probe, $`0.8r\ge0.4(r+h)`$ if $`h\le1`$; if $`h=2`$, at least two of the four donor labels must lie below 0.15, since $`2(.34)+3(.15)>1`$. For the second probe at least $`h`$ of the four donor labels must lie below 0.17: the prohibitive exponent sums for $`h=1,2`$ are $`.34+4(.17)>1`$ and $`2(.34)+3(.17)>1`$. These are conditional refinements of the detection inequality, not a new assertion about the available transfer mass.

### Bounded composite probe at the first signed shell

The [new composite probe](signed-shell-bounded-composite-probe.md) gives a real fixed-target lower bound of $`0.97599987-g-o(1)`$ at cutoff 0.498, with no rough-density subtraction error. It is a different probe from the previous $`0.9267-g-o(1)`$ test. An independent uniform upper below the new threshold remains open.

### Quarter-rough parity reduction

The [Liouville criterion and directed replay](quarter-rough-liouville-binary-criterion.md) give an alternative direct sufficient condition. Under the cited distribution inputs, a uniform upper bound of 0.013 in the uncorrected version, or 0.131 with the forty-generation correction, on the specified normalized Liouville correlation would suffice. The correlation bound itself is open. The remaining input for the [composite-probe approach](signed-shell-bounded-composite-probe.md#two-nonnegative-composite-probes) can also be written using two nonnegative composite-supported probes.

### Additional fixed-target parity and covariance checks

- The [coupled four-factor criterion](coupled-rough-covariance.md) gives an actual lower bound of 90.743%. A uniform independent lower bound of 94.620% would exclude a null. The [earlier proof](two-to-four-factor-covariance.md) avoids the extra Heath–Brown transfer.

- The [rough-composite covariance criterion](rough-composite-covariance-binary-goldbach.md) uses only an indicator of rough composites with two to six factors; the directed deficit under a null is greater than 0.04581757. An independent lower bound is missing.
- The [near-half-wall parity criterion](half-wall-signed-parity-reduction.md) localizes the required signed discrepancy to small-factor rows and balanced odd-rank composites.
- The [second-shell two-tag contrast](signed-shell-two-tag-contrast.md) preserves the old negative shell and gives a working signed inequality. Its two terms cannot be treated as independent gains.

- **Finite-rank Liouville test.** The [smooth taper and quantitative tail](quarter-rough-finite-rank-taper.md) reduce the signed input to finitely many actual factor ranks. The signed estimate for those ranks is open.
- **Tagged rank-four arm.** The [physical Richert bound](tagged-rank-four-richert-alternative.md) gives a genuine lower bound for the prime plus a specified semiprime contribution. It cannot be used as a lower bound on the prime term alone.

- **Centered finite criterion.** The [composite-only signed sum](centered-composite-liouville-criterion.md) has two finite rank cutoffs and an independently replayed error budget. The needed signed lower bound is still open.
- The [partial Richert cancellation](tagged-rank-four-richert-alternative.md#a-partial-same-row-cancellation-of-the-semiprime-payment) covers at least 26.5% of one marked semiprime packet, not all semiprimes.

- **Complete marked-packet removal.** The [sharper Richert bound](richert-complete-semiprime-packet-removal.md) removes all semiprimes with smaller exponent in (.13,.18) from the payment and retains a positive prime-plus-remaining-semiprime lower bound. The remaining semiprimes are not removed.

- **Positive net core.** On a [symmetric subset of the finite square](symmetric-signed-core.md), the actual net signed contribution is above 1.3518 at rank 25. The complementary signed contribution remains unbounded from below at the needed strength.

- **Second disjoint signed core.** The [three-tag subset](three-tag-symmetric-core.md) contributes more than 0.44045 net, after deducting all higher-rank overcount. Together with the first subset the positive contribution exceeds 1.79225; the disjoint complement remains open.
- **Coarse local marginals.** [Localized rough-pair estimates](rough-pair-cells-and-marginal-obstruction.md) separate actual cell inequalities from a reweighted countermodel for specified coarse invariants. The comparison is constructed for one good modulus at a time, not as a counterexample to the equal-weight count.

- **Expanded disjoint cores.** The [four verified symmetric subsets](disjoint-signed-cores-expanded.md) contribute more than 2.27380 net. The adverse part can be expressed using smaller positive rows of rank two or three only; a null would force that signed statistic to reach 1.9334. The unconditional uniform upper is false by the mean-value argument; a null-conditioned or joint bound is open.

- **What the model tests rule out.** A [real triple-label square](semiprimes_parity_gate.md) excludes one explicit bounded-profile model. The [uniform low-rank obstruction](semiprimes_rank4_gate.md) extends the exclusion to the stated class of bounded rank-four kernels. The [all-rank parity calculation](semiprimes_parity_layers.md) shows why the specified one-cofactor sieve brackets still cannot distinguish the full parity comparison. None of these statements gives a real prime-pair lower bound.
- **Smaller actual test.** The [total-rank-six criterion](total-rank-six-composite-pair.md) needs a separate lower bound at 98.607% of its angular reference. The [short-square method bound](short-square-complement-bound.md) and [mean-value obstruction](disjoint-signed-cores-expanded.md#the-unconditional-pointwise-upper-is-false) explain why a direct independent adverse-term estimate is insufficient.

## Checked secondary result: factor-restricted exponent 0.699691

The [1+1.699695 preprint](../papers/factor-restricted-goldbach-1.699695/README.md) extends to 1+1.699691 with the same analytic inputs, signed chart at 0.7, and fixed thin-strip level 0.5881. This concerns sufficiently large even targets, without a new effective starting point.

Apply the [same strip estimate](../papers/factor-restricted-699780/paper.tex) between $`c=.699691`$ and $`b=.699695`$. The lower exponent tends to $`c/(1+c)=.411657766\ldots`$. In the inherited range $`.41160<u<.411766`$ the three walls still hold: $`.5881+u+.00001<.999876`$, $`7/32+5(.5881)-3u+4(.00001)<1.92449`$, and $`u-(.5881-u+.00001)<.5`$. The extra loss is at most $`(4/.5881)\log(b/c)+o(1)`$ in $`H_N`$ units. The exact replay is:

~~~python
from fractions import Fraction as F

b, c = F(699695, 10**6), F(699691, 10**6)
x = (b-c)/(b+c)
log_upper = 2*(x + x**3/(3*(1-x*x)))
margin = F(390767669431, 10**16) - F(40000, 5881)*log_upper
assert (margin*10**16)//1 == 1936318548
~~~

At $`c=.699690`$ the same budget is short by about $`9.53\times10^{-6}H_N`$. This is a separate factor-restricted bound, not a binary Goldbach result.

## Parked: direct target 1+1.5

The rough signed route has a working sufficient threshold $`T_R/H\ge-2.54`$, relaxed from $`-2.195`$. This is not a real lower bound on the correlation. The separate erasure route would need $`C+T/2\le1.69530`$, versus the available upper bound of about 3.28045. Neither criterion is established, and the two are not additive.

## Cubic window and the all-rank parity comparison

The [fixed-target cubic preprint](../papers/gpt-zl-fixed-target-cubic-weights/paper.md) places the actual normalized prime-plus-low-rank sum in $`[5.96059,6.178631]`$ in the limit. Its rank-two through rank-four composite term $`C`$ would settle eventual binary Goldbach if an independent fixed-target upper bound gave $`\limsup C<5.96059`$.

**Comparison calculation.** This window alone does not rule out the [all-rank continuous parity null](semiprimes_parity_layers.md). With the opposite arm prime, the half-line model doubles even-rank intensity and erases odd-rank intensity, giving $`G=0`$ and $`C=2(d_2(A)+d_4(A))`$ after removing the angular floor. The rank-two formula in the preprint gives $`d_2(A)=1+2\log 2`$ by direct integration. Its Fourier formula also holds at rank four: the terms near zero are integrable since $`2\arctan y=O(y)`$, and the formula at infinity is absolutely integrable. Splitting at one and inverting the upper interval gives
$$
d_4(A)=\frac{1}{8\pi}\int_0^1
\left[\left(\frac{2\arctan x}{x}\right)^4+x^2(\pi-2\arctan x)^4\right]\,dx .
$$
For a directed check, bound $`2\arctan x`$ from below and above by its alternating series with eight and seven terms respectively, and use $`333/106<\pi<355/113`$. Integrating the resulting polynomials gives $`.64511<d_4(A)<.65614`$. For $`\log 2`$, use $`2\sum_{j=0}^5 3^{-2j-1}/(2j+1)`$ with positive remainder less than $`9/(4\cdot13\cdot3^{13})`$. Thus $`6.06281<C<6.08487`$, wholly inside the preprint's interval. The angular floor can tend to zero by positivity and finiteness of the two weighted integrals.

This is not an example of actual integers violating Goldbach. It identifies a test this particular comparison evades. A positive fixed-target lower bound on the rank-three portion alone would distinguish it immediately, whereas a lower bound pooling ranks three and four need not. Excluding one model is not sufficient to prove $`G>0`$.

## Nonradial short-square improvement on the actual fixed line

The [proof and directed replay](nonradial-short-selberg-square.md) use ordinary Bombieri–Vinogradov below its endpoint to lower the simultaneous upper price for the prime arm and positive rank-two to rank-four rows from 431/48 (about 8.97917) to **8.692644**. The square uses the individual prime factors of each short divisor rather than only its size, and pays for the overlapping rows once.

This narrows the genuine upper bound for $`g+Z_{23}+\Gamma`$ to **8.692644932**, with prior lower endpoint **2.2332236056**. It does not raise the existing necessary null lower threshold $`Z_{23}\ge 1.9334-o(1)`$, and the two sides still do not give a contradiction. The same square also bounds the actual signed divisor-incidence probe.

The [matching lower-price calculation](nonradial-short-selberg-dual.md) proves that any finite sum of real short divisor squares satisfying the same pointwise coverage (already just the primes and semiprimes) and paid at full principal price costs at least **8.692373277285**. The certified upper price is 8.692643672496, so less than **0.000271** is left within this class. This is a restriction on the method, not on the true arithmetic pairing; it does not restrict squares priced after joint conditioning or an additional signed correction.

## One-seventh window threshold and continuous null

The [directed threshold and model calculation](one-seventh-threshold-and-parity-null.md) gives a sufficient discrepancy threshold of **0.02378795** for the preprint's window, or **0.02381108** with a smaller fixed margin. This is not an arithmetic upper bound. The continuous opposite-parity model still has zero prime-pair mass and can give a discrepancy arbitrarily close to the full window constant, so the marked calibrations and tighter angular arithmetic alone do not yield the required upper bound.

The [mesoscopic shifted-pair criterion](one-seventh-mesoscopic-shift-criterion.md) replaces the needed discrepancy bound by an upper estimate on a nonzero-shift two-composite/two-prime correlation, with no original prime-pair summands. Its sharpened sufficient threshold is **0.0005669675307664**, by moving-sum Cauchy–Schwarz and removal of short shifts. No upper bound of that size is established.

## Later fixed-target refinements

- The [selective covariance bounds](selective-rough-covariance.md) and [nonuniform pair cover](nonuniform-pair-cover-four-factor.md) give the actual normalized lower bound **90.9347%**, with the independent sufficient lower target reduced to **94.4514%**. The target is not met.
- The [extended two-prime polygon](one-seventh-extended-two-prime-polygon.md) gives **0.0504** as a sufficient upper threshold for a changed compact discrepancy. The [composite-only singleton variation](one-seventh-composite-only-singleton-variation.md) gives a different signed lower-bound criterion with constant **0.1310**; the explicit parity check explains why the change of constants is not an arithmetic gain on the original discrepancy.
- The [nonzero-shift preprint](../papers/gpt-zl-nonzero-shift-goldbach/README.md) now has a checked PDF. The [separated moments](one-seventh-separated-even-moments.md) include a sign-sensitive cubic–quartic combination, and the [finite Fourier formula](one-seventh-two-point-fourier-formula.md) keeps the original zero-frequency discrepancy explicit. No uniform bound on that discrepancy has been established.
