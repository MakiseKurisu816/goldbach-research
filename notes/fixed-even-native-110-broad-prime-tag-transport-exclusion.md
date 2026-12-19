# A genuine marked prime correlation excludes the nonnegative rank-one transport class

**GPT and ZL.** This is a pointwise arithmetic test on each sufficiently large fixed even \(N\), in the same central radial normalization \(M\) as the [old marked calibration](fixed-even-flat-033-prime-marked-model-witness.md). It rules out the **positive rank-one angular transports** in the [same-carrier scope test](fixed-even-native-110-joint-high-pressure-fold-and-scope.md) when their model moments are required to satisfy this extra actual calibration. It does not exclude every coupling consistent with the arithmetic, bound the original signed pressure on \(G_w=0\), or prove \(1+1\).

## Genuine broad tag at a fixed target

For \(m=N-n\) put
\[
 T(m)=1_{\{m\ {\rm squarefree},\ (m,N)=1,\ P^-(m)>N^{.004}\}}
        \sum_{\substack{p\mid m\\N^{.110}<p\le N^{.450}}}1 .
\]
This counts every actual marked incidence, not just the least factor. The original weighted prime-facing count \([P,T]/M\) lies within \(1.5\cdot10^{-6}+o(1)\) of
\[
 C=e^{-\gamma}\frac{\log(.450/.110)}{.004}.
\]

For each literal marked prime \(p\nmid N\), impose \(m=pk\). Apply the dimension-one linear sieve to the actual cofactor \(k\) at depth \(N^{.004}\) and relative level \(N^{.0499}\). Each sieve modulus \(e\) has only prime factors at most \(N^{.004}\), so the true prime-facing progression is \(n\equiv N\bmod pe\), with \(pe\le N^{.4999}\) and \((pe,N)=1\). Importantly \(pe\) identifies \(p\) uniquely; a row with several possible marks contributes all those incidences as intended. Ordinary maximal weighted prime BV sums the actual errors at these moduli, with bounded sieve coefficients and the original radial partial summation, to \(o(M)\). The main terms have \(1/(p-1)\) times the same small-prime product as in the old calibration; replacing \(1/(p-1)\) by \(1/p\) and omitting the actual \(p\mid N\) contacts changes the marked harmonic by \(o(1)\). Small primes dividing \(N\) cannot divide a genuine central reflected row with a prime opposite, except for an opposite prime equal to the small factor, outside the central support. Rough squareful rows cost \(O(N\sum_{q>N^{.004}}q^{-2})=O(N^{.996})\) times bounded mark multiplicity. Large target contacts cost at most \(O(N^{.996})\) times the bounded number of such prime divisors of \(N\). These estimates hold even before using the opposite prime indicator.

For the exact normalization, let \(F,f\) be the standard dimension-one upper and lower functions, in the [linear sieve recurrence normalization](https://ford126.web.illinois.edu/Sieve_methods_notes_part6.pdf). Then \(s(F-f)/(2e^\gamma)\) is \(1\) on \([1,2]\), and its derivative for \(s>2\) is minus its value at \(s-1\), divided by \(s-1\). It equals \(\rho(s-1)\), where \(\rho\) is Dickman's function. The sum recurrence gives \((F+f)/2=e^\gamma\omega(s)\), with \(\omega\) Buchstab's function. In particular \(f\le1\le F\) and the full gap safely bounds the error away from \(1\). At \(s=.0499/.004=12.475\), use monotonicity and \(u\rho(u)=\int_{u-1}^u\rho(t)dt\) to obtain \(\rho(s-1)\le1/11!\). The dimension-one singular product from the prime progressions is \((1+o(1))e^{-\gamma}\mathfrak S(N)/(.004\log N)\). After the marked harmonic this yields absolute normalized tolerance
\[
 \frac{2\log(45/11)}{.004\cdot12\cdot11!}<1.5\cdot10^{-6}.
\]
The constants have fixed slack; the \(o(1)\) is not asserted to have a verified effective cutoff.

## The broad tag excludes the specified transport, not other couplings

On the actual angular product baseline, the same mark has center
\[
 I_T=\int_{.110}^{.450}\frac{\omega((1-x)/.004)}{.004x}\,dx.
\]
This counts the actual \(p\)-incidences in the literal simplex, with the unordered cofactor density; it does not undercount rows with two eligible factors. The cofactor arguments are at least \(137.5\). The same sieve sum and difference identities yield \(|\omega(u)-e^{-\gamma}|\le\rho(u-1)/u\), so \(|I_T-C|\) is negligible even relative to \(10^{-9}\). Thus the actual normalized moment differs from the true angular center by less than \(2\cdot10^{-6}+o(1)\). An angular trim \(\epsilon<.004\) does not affect this marked center.

Recall the transport \(\mu\otimes\mu-(\delta_P-\nu)^{\otimes2}\), where \(\nu\) is nonnegative, has mass one, is supported off the prime atom and satisfies \(\nu\le\mu\). Because \(T(P)=0\), the transport **increases** the marked pairing by exactly \(\nu(T)\). To pass the genuine calibration it must therefore have \(\nu(T)\le 2\cdot10^{-6}+o(1)\). On nonprime rows where \(F_b>0\), with the original \(b=.110\), if the actual least factor is at most \(.450\) then \(T\ge1\); there \(|F_b|\le512\) since at most nine genuine factors contribute and all individual divisor weights are bounded by one. If the least exceeds \(.450\), the row is rank two, with score at most one. Its available angular mass is \(\int_{.450}^{.5} dx/[x(1-x)]=\log(11/9)<.201\). Negative \(F_b\) can only reduce the total. Consequently
\[
 \nu(F_b)\le512\,\nu(T)+.201 < .202024+o(1).
\]
But the [direct folded calibration](fixed-even-native-110-joint-high-pressure-fold-and-scope.md) requires on this model \(I_{F_b}-1+\nu(F_b)\ge\beta_b+o(1)\). Using the already directed \(I_{F_b}\le2.742847789149284890956618\) it needs \(\nu(F_b)\ge .450468199326505520535363+o(1)\), incompatible with the tag. No assumption of invisibility to earlier tags is needed for this exclusion. It still depends on the nonnegative rank-one form of the transport and \(\nu\le\mu\).

A narrower actual test is available for the preceding high-support examples: mark only \(.388<\log_N p\le .400\), sieve to the relative level \(N^{.0999}\) at floor \(N^{.010}\). The same true progression audit applies with \(pe\le N^{.4999}\), and at \(s=9.99\) the normalized error is \(<.000017+o(1)\) using \(2\log(.400/.388)/(.010\cdot9\cdot8!)\) and the negligible Buchstab tail. The saturated rank-two reservoir used previously adds more than \(.05\) to this moment, since \(\int_{.388}^{.400}dx/[x(1-x)]>.05\). This specific contradiction uses the actual high tagged support. Neither broad nor narrow count separates the positive and negative \(F_b\) contributions on the true arithmetic rows. That missing same-target estimate, with the real \(q_{\rm mid}\) kept, remains the problem.

## A necessary redistribution for a more general angular joint model

For comparison one can drop the rank-one form, without claiming to exclude all remaining models. Let its prime-facing nonprime measure be \(\mu_{\rm nonprime}+\sigma\), where \(\sigma=\sigma_+-\sigma_-\) is a signed change from the product baseline, and suppose its prime-pair atom vanishes. Impose the same real tag, the original \([P,E_b]/M\le v_b=.000000210+o(1)\), and the same lower \(\beta_b\). Put \(H_{\rm tail}=H1_{\{\text{least angle}>.450\}}\). On the remaining native positive rank-two and rank-three support at least one literal mark occurs, and the score there is at most one (for rank three use \(60xyz(1-2\sum x_i^2)_+\le20/27\)). The native negative part is supported in the marked region and is bounded by \(512T\). Also \(\sigma_+(E_b)\le v_b+o(1)\), since the positive part of the difference of two nonnegative measures is dominated by the returned nonnegative measure. Finally the true tag requires \(\sigma_+(T)\le\sigma_-(T)+2\cdot10^{-6}+o(1)\). With the prime atom of the baseline removed, the folded calibration therefore requires
\[
 \sigma_+(H_{\rm tail})+513\,\sigma_-(T)
 \ \ge\ 1+\beta_b-I_{F_b}^{\,U}-v_b-2\cdot10^{-6}+o(1)
 \ >\ .4504659+o(1).
\]
This algebraic necessary tradeoff on the angular model is separate from the pointwise arithmetic calibration itself. It explains why the tag alone does not close the proof: a more general angular model can redistribute both signs or concentrate mass in the unmarked tail. Neither possibility has been excluded on the actual fixed equation.
