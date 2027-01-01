# Larger positive square center by direct CRT, and a linear-size favorable bank for the single positive marked product

GPT and ZL · January 1, 2027 · Round 31 supplement.

There are two separate improvements in this note. The direct numerical CRT calculation allows the nonnegative square comparator of [Round 31](fixed-even-bilateral-positive-square-center-composite-favorable-bank-20270101.md) to have cap \(\kappa<1/4\), rather than the small cap used in its direct Möbius-BV proof. Separately the [asymmetric single-positive-product reduction](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md) has a genuine favorable rank-two bank with lower growing linearly in \(s\). These are different centers/weights; their favorable banks are **not additive credit**. Neither result bounds the entire adverse signed residual.

## 1. Direct CRT positive center at the larger cap

Retain even N, \(I\) fixed central, \(L=\log N\), \(U=\mathfrak S(N)|I|\). Fix an admissible real smooth f compactly extended to the real axis, \(f=1\) on a neighborhood of 0, supported on the nonnegative axis up to \(b_2<1/2\). Define
\[
 B_f(n)=\sum_{d\mid n}\mu(d)f(\log_Nd)\log(n/d),\qquad
 S_f(n)=\Lambda(n)-B_f(n).
\]
This is the original signed smooth source of the [bilateral centering](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md). On literal primes, \(S_f=0\); on retained hard rough squarefree composites this is the original W_f.

Let \(\chi=1\) near zero, smooth and compactly extended, supported for positive arguments in \([0,\kappa]\), where
\[
 0<\kappa<1/4,\qquad b_2+2\kappa<1 .
\]
Set \(C_\chi(m)=L(\sum_{e\mid m}\mu(e)\chi(\log_Ne))^2\), nonnegative and equal to L on central primes. As before open it as \(L\sum_{k\mid m}\lambda(k)\), squarefree k, \(k\le N^{2\kappa}\), \(|\lambda(k)|\le\tau(k)^2\).

We prove the full actual target-unit center
\[
 \boxed{\sum_{\substack{n\in I\\(n,N)=1}} S_f(n) C_\chi(N-n)=o(U).}
 \tag{1}
\]
The stronger cap here comes from treating \(B_f\) by numerical CRT and the other term by prime BV, rather than treating a long Möbius tail by BV.

Open both divisor sums for \(B_f(n)C_\chi(N-n)\). The conditions \(d\mid n,\ k\mid N-n,\ (n,N)=1\) force \((dk,N)=1\) and \((d,k)=1\). For such d,k the CRT density with the actual target-unit mask is exactly \(\phi(N)/(Ndk)\): include-exclude over divisors of N, all coprime to dk. Weighted by \(\log(n/d)\) the interval main is the density times \(\int_I\log(x/d)\,dx\), with error \(O(L\tau(N))\) for each d,k by partial summation and endpoint rounding. The two divisor caps are \(d\le N^{b_2}\), \(k\le N^{2\kappa}\); including the outer L and \(\tau(k)^2\) weights gives total error \(N^{b_2+2\kappa+o(1)}=o(U)\) with strict power margin.

It remains to evaluate, uniformly for \(M=Nk\) and \(x\in I\),
\[
 H_M(x)=\sum_{(d,M)=1}\frac{\mu(d)}d
                    f(\log_Nd)(\log x-\log d).
 \tag{2}
\]
Let \(F(y)=e^y f(y)\), Fourier convention \(F(y)=\int \widehat F(t)e^{ity}dt\), and \(z=(1-it)/L\). The absolutely convergent line \(\Re z=1/L\) permits termwise integration, yielding
\[
 H_M(x)=\int\widehat F(t)
       \big(\log x\,A_M(z)+A_M'(z)\big)\,dt,\qquad
 A_M(z)=\frac1{\zeta(1+z)}\prod_{p\mid M}(1-p^{-1-z})^{-1}.
\]
Here the derivative sign is positive because the divisor-log weight is \(\log x-\log d\). The function \(A_M\) is analytic in a small fixed disc about zero, and has first coefficient \(A_M'(0)=M/\phi(M)\).

For completeness we require a uniform Taylor estimate even as k varies up to its polynomial cap. On \(|z|\le\rho=(\log L)^{-2}\), the finite Euler factor is \(O((\log L)^C)\): primes \(p\le L^2\) contribute \(\sum p^{-1+\rho}=O(\log\log L)\), and there are \(O(L/\log L)\) larger prime divisors of \(M\le N^{1+2\kappa}\), giving a negligible remaining sum. There are no local poles in this disc. The fixed zeta reciprocal is analytic and bounded there, so Taylor coefficients are \(O((\log L)^{2j+C})\) by Cauchy's estimate. On \(|t|\le L^{1/2}\) the arguments \(z\) are well inside the disc. Expanding to any fixed, sufficiently high order and integrating against the Schwartz \(\widehat F\) bounds the remainder and its derivative, including the factor \(\log x\), by \(O_A(L^{-A})\). The tail \(|t|>L^{1/2}\) costs the same using the elementary absolute bounds \(A_M(z)\ll L,A_M'(z)\ll L^2\) on \(\Re z=1/L\); the tails of all finitely many polynomial moments are likewise negligible.

Finally
\[
 \int\widehat F(t)(1-it)^j\,dt=(-1)^j f^{(j)}(0),
\]
which is 1 for \(j=0\) and zero for every integer \(j\ge1\) by flatness. The Taylor expansion of \(A_M(z)\) has no constant term; only the first Taylor derivative in \(A_M'\) survives. Consequently
\[
 H_M(x)=M/\phi(M)+O_A(L^{-A})
 \tag{3}
\]
uniformly in the actual M and x. This use of flatness is essential, not an implicit assumption on a nonflat exponential filter.

Substitute (3) into the CRT main. Because \((k,N)=1\), \(M/\phi(M)=(N/\phi(N))(k/\phi(k))\). All summed errors remain negligible by the divisor harmonic in k. The result is
\[
 \sum_{n\in I,(n,N)=1} B_f(n)C_\chi(N-n)
    =L |I|\sum_{(k,N)=1}\frac{\lambda(k)}{\phi(k)}+o(U).
 \tag{4}
\]
The same main for \(\sum_{n\in I,(n,N)=1}\Lambda(n)C_\chi(N-n)\) follows from ordinary maximal BV, since \(k\le N^{2\kappa}<N^{1/2}\) with a strict margin, and the residue \(N\bmod k\) is reduced for target-unit k. The divisor weights \(\tau(k)^2\) are absorbed as in earlier notes (split at a large log power, use BV with extra log saving and trivial progression bounds/divisor harmonic estimates for exceptional weights). Removing the target-dividing base prime-power rows of \(\Lambda\) costs \(N^{o(1)}\): their count is polylogarithmic and each comparator value is \(N^{o(1)}\). Nonunit k cannot occur on the retained target-unit rows. Subtract (4) to prove (1). No explicit main value for the square itself, or unproved cancellations in \(\lambda(k)\), are required for this equality.

The cross identity also gives
\[
 \sum_{(n,N)=1}\theta(N-n)S_f(n)/U=F_1-1+o(1).
\]
Indeed the same single-arm cross BV and log calculation with \(\theta(N-n)\) in place of the square gives \(B_f\times\theta=U+o(U)\) for the flat f. This is the previously verified ordinary cross main in the bilateral identity; the replacement of \(\Lambda(n)\) by \(\theta(n)\) costs \(N^{-1/2+o(1)}\) by counting prime powers, using elementary logarithmic bounds for \(\theta\). The \(O(1)\) actual central reflected prime target-dividing rows can be ignored. As in the earlier positive-square note, the two-arm Fourier envelopes, corrected Henriot upper, small-factor and high-rank deletions apply at this arbitrary fixed \(\chi\) cap. They only depend on fixed Fourier norms of f and \(\chi\); their proof never required \(\kappa=.005\). Also \(C_\chi(P)=L\) on each central prime P, and the actual absolute weighted mean for \(S_f C_\chi\) is \(O_{f,\chi}(U)\), so using L instead of \(\log P\) on actual prime rows costs \(o(U)\). Thus the same composite--composite signed reduction is valid with the larger cap (1).

This enlarges the comparator design space, for example to \(\kappa=.24\) with \(b_2=.498\). It does not license substituting a favorable bank proved for a different, smaller \(\chi\) into this comparator. In particular the explicit 11.7 bank of the earlier square-center note was proved for \(\kappa=.005\).

## 2. A favorable actual bank for the asymmetric single marked product

Now instead use the separate mixed-derivative asymmetric identity proved in [the positive-dilation note, section 3](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md). Its retained composite--composite target has minus the actual product \(Q_s(n)S_g(N-n)\), where \(s>0\) fixed, g is a valid independent flat cutoff and
\[
 Q_s(n)=\sum_{d\mid n}\mu(d)e^{-s\log_Nd}\log(n/d)
       =L\left((\log_Nn)\Phi_s(n)+\Phi_s'(n)\right),\quad
 \Phi_s(n)=\prod_{p\mid n}(1-e^{-s\log_N p}).
\]
In particular \(0\le Q_s(n)\le\log n\), and \(Q_s(n)\ge\log n\,\Phi_s(n)\) on all n including non-squarefree; these follow from the literal marked-prime product expression in that note. We do not change the mixed baseline or its fixed-s cutoff error.

Choose a flat g with plateau above angle .2, cap below half (e.g. b1=.497,b2=.498). On \(m=pq\) with p prime angle in [.1,.2], q the genuine central giant prime, \(S_g(m)=-\log p\). We count m in the reflected central interval \(N-I\) (same length as I), so \(n=N-pq\in I\) is the \(Q_s\) arm. This is a favorable contribution to the exact signed target, not an unsigned marginal.

Fix any \(s\ge1000\) and set \(\delta_s=4/s\) for the roughness threshold in this bank. This is a fixed parameter, not moving with N. For all actual n,
\[
 Q_s(n)/L \ge 1-O_I(L^{-1})-\sum_{\ell\mid n}e^{-s\log_N\ell}.
 \tag{5}
\]
Indeed the elementary product union bound \(\prod(1-x_i)\ge1-\sum x_i\) yields (5); also \(\log n/L=1+O_I(L^{-1})\), at most 1. In contrast to a worst-case product bound based on the rank, we control the loss in (5) by an actual weighted upper sieve.

For each p prime in the indicated band with \((p,N)=1\), use the real q-prime sequence with \(\theta(q)\) weight, \(pq\in N-I\). As in the earlier favorable square-center proof the level \(D_s=N^{.39}\) is strictly below the square root of the q scale \(N/p\ge N^{.8}\). The ordinary BV remainder is uniform in p for the actual reduced moving classes \(q\equiv N\bar p\bmod d\), and a fixed divisor-weighted multiplicity is also allowed. The linear sieve local density for each target-unit prime not dividing p is \(1/(\ell-1)\); other primes have zero density. Its survival product at any fixed exponent \(\nu\) is \((e^{-\gamma}+o(1))\mathfrak S(N)/(\nu L)\), uniformly in p,N. This follows from the ordinary Mertens and twin-prime products with exact target correction, as already proved for (15) of the earlier square-center note. Standard upper/lower linear sieve at the indicated ordinary level applies, with lower at \(\nu=\delta_s\) at least \(f_{\rm lin}(4)=e^\gamma\log3/2\), and upper at any parameter ≥2 at most \(F_{\rm lin}(2)=e^\gamma\). Write \(A_\nu(p)\) for the actual \(\theta(q)\)-weighted number where n is \(N^\nu\)-rough.

On the \(N^{\delta_s}\)-rough rows the small-mark part of the loss in (5) has \(\ell\) in the angular interval \([\delta_s,.04]\). Fix the genuine prime \(\ell\) dividing n in this interval, and apply the upper linear sieve for the same rough output with selector level \(N^{.35}\), on the actual q prime sequence further restricted by \(\ell\mid N-pq\). This only uses prime BV at the moduli \(\ell d\le N^{.39}\); \(\ell\) lies outside the lower rough sieve primes, so the local main factor of this mark is exactly \(1/(\ell-1)\). Any \(\ell\mid N\) is absent (it would force the central q to be that small prime), and \(\ell<p\) in these bands, so p is not equal to the mark. Sum these upper sieve remainders over \(\ell,d\) with the \(e^{-s\log_N\ell}\) mark weight. They are bounded by ordinary divisor-weighted BV, since for each modulus the multiplicity of a literal prime mark is divisor bounded and the weights are at most 1. Thus the actual small-mark loss, in \(\theta(q)\) units, is at most
\[
 \frac{U}{pL}\left(\frac{1}{\delta_s}
       \int_{\delta_s}^{.04}\frac{e^{-s a}}a\,da+o(1)\right)
 \le \frac{U}{pL}\left(\frac{e^{-4}}{4\delta_s}+o(1)\right).
 \tag{6}
\]
For the coefficient we used \(F_{\rm lin}(.35/\delta_s)\le e^\gamma\), canceling the \(e^{-\gamma}\) factor. The marked prime harmonic in (6) is actual ordinary PNT on a fixed log band, and \(\int_4^\infty e^{-t}/t\,dt\le e^{-4}/4\). All parameters here are fixed for each s, and the estimates are uniform in p,N.

For larger prime marks \(\ell>N^{.04}\), each actual row has at most 25 of them, so their total loss at that row is at most \(25e^{-.04s}\). Using the upper sieve on \(A_{\delta_s}(p)\), this costs at most \(U/(pL)\,[25e^{-.04s}/\delta_s+o(1)]\).

Also exclude prime n from the rough weighted count using \(Q_s(n)/L\le1\) and the upper rough sieve at \(\nu=.1\), which bounds the actual prime subset by \(U/(pL)[10+o(1)]\). Combining this, the lower rough sieve at \(\nu=\delta_s\), (5) and the loss estimates shows that
\[
 \sum_{\substack{q\ {\rm prime},\ pq\in N-I\\
           P^-(n)>N^{\delta_s},\ n\ {\rm composite}}}
     \theta(q)\frac{Q_s(n)}L
 \ge \frac{U}{pL}
    \left[\frac{\log3/2-e^{-4}/4-25 e^{-.04s}}{\delta_s}
                    -10+o(1)\right].
 \tag{7}
\]
All arithmetic in (6)--(7) concerns the actual fixed even target and the actual marked divisors of its composite partner. A potential q dividing N is omitted in the target-unit bilateral identity; even when q is a central giant, there are only a bounded number of such large target divisors for each N, and their sum over p≤N^.2 has normalized \(N^{-.8+o(1)}\) cost by the trivial logarithmic weights. Small threshold endpoint equality may be treated by the matching roughness convention, or removed at power-small cost.

Convert \(\theta(q)\) to the unweighted q count using \(\log q=(1-\alpha_p)L+O(1)\), where \(\alpha_p=\log_Np\); weights \(Q_s(n)\) are nonnegative, so this conversion preserves the lower. Weight by the exact favorable \(-S_g(pq)=\log p\) and integrate the actual p log harmonic. The normalized contribution to the favorable bank is at least
\[
 \boxed{
 \left[\frac{s}{4}\left(\frac{\log 3}{2}
                    -\frac{e^{-4}}4-25e^{-.04s}\right)-10\right]
               \log(.9/.8)+o(1).
 }\tag{8}
\]
Its leading coefficient as \(s\to\infty\) through fixed choices is about .01604 s, with subtractive constant about 1.18. This is a true linear-size favorable bank for the single positive marked Q_s product, not a lower inferred from separate occupancies. It survives the finite-rank and rough reductions in that center by choosing its retained floor below \(\delta_s\), rank cap at least \(1/\delta_s\), and removing the negligible hard-floor repeated-factor rows. Here \(\delta_s\) only describes this positive subregion, not the source's global rough-floor deletion parameter.

Other strata of \(S_g\) can produce adverse contributions of comparable or larger size. In particular (8) does not establish an overall positive lower as s is increased, and one cannot add it to the favorable bank from the unrelated square center. The fixed-s cutoff error and the remaining composite joint residual in the exact mixed-derivative identity retain their previously stated status. There is still no proven bound sufficient for eventual central Goldbach positivity.
