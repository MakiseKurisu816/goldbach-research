# Full signed-price optimization with a relaxed unit gives a stronger no-Goldbach prime-facing bound on the original .048 detector

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Use the same prescribed even \(N\), original squarefree target-unit \(b=.048\) rough carrier \(U_b\), compact nonnegative smooth radial \(W\), actual prime \(P\), \(G=[P,P]\), \(M=\mathfrak S(N)NL^{-2}\int W\), unchanged degree-five detector \(S_b\) and its actual signed decomposition \(R_b=P-S_b=J-H+V\). Here \(H\) is the true negative part on ranks two and three and \(J\) the true positive part on ranks three through six. This is a prime-facing affine comparison; there is no new lower on the full raw square and no Goldbach result.

We prove, in both physical orientations,
\[
 \boxed{[P,H]+.893939994256G,\ [H,P]+.893939994256G
          \ \le (3.698478471231689539583263+o(1))M.} \tag{1}
\]
For \(G=0\) this is a genuine improvement of \(0.099599108969576287384838M\) over the previously published complete prime-facing upper \(3.798077580201265826968101M\). The coefficient of \(G\) has changed: (1) is not an unconditional improvement for \([P,H]+G\) with the old coefficient. Two compatible actual consequences from unchanged complete signed prices are
\[
\begin{split}
 [H,J]-[H,H]+.893939994256G,\ [J,H]-[H,H]+.893939994256G
   &\le (-.299294829693398637854570+o(1))M,\\
 [P,J]-.106060005744G,\ [J,P]-.106060005744G
   &\le (1.809197727499756683742416+o(1))M .
\end{split} \tag{2}
\]
These compare the same original genuine terms without changing the hypothesis \(G=0\).

## 1. A new exact rational amplitude with a relaxed unit and actual low-rank defect

Use the same actual divisor-closed set \(\mathcal D\) as the [published full signed-price robust obstacle \(A'\)](https://github.com/MakiseKurisu816/goldbach-research/blob/23d15d5f376427e31d4dccf84347ae02fe79e086/papers/gpt-zl-original-p5-048-HJ-finite-rough-Q-full-signed-price-optimized-3809192/README.md): every true marked singleton has base-\(N\) angle in \(((j-1).004,j\cdot.004]\), \(13\le j\le62\); an admitted actual squarefree target-unit divisor has upper-bin sum at most \(62\). Thus \(d\le N^{.248}\) and every physical lcm of two admitted divisors lies below \(N^{.496}\). Index the same 1020 histograms by the exact old nondecreasing recursive order (unit first, then visit each newly obtained histogram before recursing). Use the **new** rational coefficient vector in the standalone companion, each entry divided by \(10^6\), and write
\[
 A_t(n)=\sum_{\substack{d\mid n\\d\in\mathcal D}}\lambda_{\alpha(d)},
 \qquad Q_t(n)=U_b(n)A_t(n)^2,\qquad t=.945484 .
\]
The unit equals \(t\), and the companion checks for every actual admitted singleton bin \(j\)
\[
 t+\lambda_j\ \ge\ \sqrt{H_2(j\cdot.004)}+.0005,\quad
 H_2(x)=30x^2-100x^3+120x^4-48x^5 .                                  \tag{3a}
\]
Its least exact directed margin is \(649061313117092748491/10^{24}\). These are the only pointwise coefficient restrictions needed; the remaining actual coefficients affect the square's whole signed comparison price, not the pointwise negative obstacle. The supplied rational coefficients were proposed by minimizing a real piecewise quadratic price plus the real semiprime-defect comparison, allowing \(t\) to vary. Neither the accuracy nor convergence of that proposal is used below. Every coefficient and every required inequality is instead checked exactly for the supplied fixed vector.

On an actual prime only the unit is admitted, so \(Q_t=t^2P\), with \(t^2=.893939994256\). On actual rank two the true negative magnitude is \(H_2=1-C(x)\), with \(C(x)=20(1/2-x)^3-48(1/2-x)^5\) for \(x\le1/2\) and zero thereafter, and \(x\) the genuine smaller prime's own-log angle. If a singleton is admitted, the other prime is not admitted; (3a) proves \(Q_t\ge H_2\). On rows with no admitted singleton \(A_t=t\), so define the nonnegative actual defect
\[
 D_t(n)=1_{\Omega(n)=2}U_b(n)
       1_{\text{no admitted singleton}}(H_2(n)-t^2)_+.
\]
The actual no-admitted least-prime cutoff is \(.248+o(1)\) in the own-log angle. The defect is already zero in a fixed neighborhood of .248.

On actual rank three the negative magnitude is
\[
 H_3=60xyz(1-2(x^2+y^2+z^2))_+,\qquad x+y+z=1.
\]
If this is positive and there is one admitted singleton, the genuine \(H_3\le H_2(\min(x,y,z))\) from the pinned original obstacle gives the required inequality using (3a). If there are two admitted singletons of actual own angles \(x,y\), their sum is \(s>1/3\), since \(x^2+y^2+z^2\ge s^2/2+(1-s)^2\). No pair divisor can therefore be admitted and
\[
 A_t=(t+\lambda_{\alpha(p)})+(t+\lambda_{\alpha(q)})-t
          \ge \sqrt{H_2(x)}+\sqrt{H_2(y)}-1 .
\]
The last positive amplitude majorizes \(\sqrt{H_3}\) by the exact two-short obstacle (1667 continuum interval tests) in §1 of the pinned robust proof, using its unchanged .248 support and \(t\le1\). These tests do not refer to the old composite coefficients. Three admitted singletons cannot sum to one. With no admitted singleton \(H_3\le 60(1/27)(1/3)=20/27<t^2\). The genuine own-versus-base angle collars retain the fixed exact singleton margin; all true comparisons are on the actual original rows. Every other composite rank has \(H=0\) while \(Q_t\ge0\). Thus, without dropping any unfavorable original row,
\[
                          H+t^2P\ \le Q_t+D_t.                         \tag{3}
\]
The defect is solely an actual semiprime score. There is no prime atom in it.

## 2. Same actual prime-source marked and switched prices for the whole new square

Compute the entire signed lcm word of \(Q_t\) by the exact same literal shared-label membership sum as the pinned robust \(Q'\) proof, before imposing any one-sided price. For actual bin occupation counts \(u_j,v_j\) and common counts \(k_j\), the genuine reciprocal harmonic is
\[
 \prod_j \frac{\log(j/(j-1))^{u_j+v_j-k_j}}
                 {k_j!(u_j-k_j)!(v_j-k_j)!}.
\]
The actual coefficient on each complete \(q\)-histogram is constant on its real independent prime-label boxes; the integral over genuine angular marks is the displayed positive harmonic multiplied by the complete signed membership coefficient. All real shared labels are retained exactly once, and unwanted square/target contacts have their old power-small extra reciprocal factor.

For every actual histogram retain its old physical ordinary/selected WZS residual rate, and use the stronger actual common modified upper/lower sieve residual on the 2068 genuine selected histogram boxes from the [complete actual all-HB medium-scale prime-facing proof](https://github.com/MakiseKurisu816/goldbach-research/blob/9350363f25ddb9f4d7fddf8953823aa475d10b4b/papers/gpt-zl-original-p5-P-only-all-HB-medium-scale-genuine-minimax-sieve/README.md). That proof organizes the **same fixed actual sieve polynomial** in every genuine prime Heath–Brown source band before restoring the signed source. Its real modulus support tests depend only on the actual \(q\)-histogram, not on the coefficient of a particular square. Thus they apply without alteration to the new rational coefficient. No J-specific or other source-dependent old gain is transferred. The fixed small-prefix and actual repeated-label restoration, the actual auxiliary SW and 1-bounded clipping on signed HB sources, and the exact physical margins are the ones in that proof.

A further P-only upper is now available on the same complete genuine \(q\) population. Apply the [actual switched prime-product upper in the latest original cubic proof, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/715c24a162c5b5f2c5fe2b70d1dde10786b1f232/papers/gpt-zl-original-p5-prime-cubic-largest-histogram-switched-terminal/README.md). On that population \(m=q u\) is an actual product of its marked primes and the actual \(b\)-rough quotient's genuine primes; the source rank is bounded by 20, at fixed \(b\). This is the verified arbitrary fixed-rank extension of [WZS v1 Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4), using the genuine positive-power least-prime auxiliary SW for rank at least three and the original rank-one/two completions, as detailed in [the genuine source argument, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md). The normalized coefficient is \(6.78273257/2=3.391366285\); all true prime labels, their finite symmetry multiplicities and genuine angle weights precede this positive comparison. It is a global compact-radial comparison on each genuine positive angular family, not an upper for an individual frozen integer \(q\).

For total marked angle \(y\le.496\), the actual remaining cofactor's ordinary angular intensity per genuine marked harmonic is \(\omega((1-y)/b)/b\). Its positive-power rank expansion, unit conventions and plateau upper on this range are exactly those in the pinned latest marked cubic proof; here \((1-y)/b\ge10.5\), so its upper is \(.561462/b\). The same complete actual positive marked population thus has an alternative upper rate
\[
                   U_{\rm sw}=3.391366285\frac{.561462}{.048}
                     =39.669235356430625.
\]
There is no switched lower. For each signed \(q\)-coefficient use the minimum of its two *upper* comparison rates, old actual marked upper and \(U_{\rm sw}\), and retain the actual marked lower. The ordinary fallback on its strict residual, where needed, is unchanged. The new upper sum uses the upper rate on the positive sign and the lower rate on the negative sign. For the lower endpoint use the lower rate on a positive signed coefficient and the upper rate on a negative signed coefficient; the physical reflected orientation does not reverse coefficient signs. This pure-prime-facing correction is not an unscaled absolute terminal multiplied by an arbitrary source mass.

The directed companion constructs all 194009 actual complete signed lcm histograms and recomputes the **whole** price of the new vector. It verifies the unchanged 56546 tested small-rank HB histograms, 2068 improvements, 1574828 actual grouped calls, all strict source-scale margins, and the genuine retained residual range. At \(10^{24}\) scale, the whole base upper with the alternative switched price is \(3508641197590485681044817\), the actual common-HB upper decrement on the same new word is \(7366844181248295822150\), and the new complete upper is
\[
                        [P,Q_t]/M
                     \le 3.501274353409237385222667+o(1).                \tag{4}
\]
The same exact director gives \(3.349844851123905468850717\) as a lower on this square's prime-facing bracket; it is not a lower on \(H\). Reflection keeps the real \(W(1-\cdot)\) integral. The exact positive singleton margin in (3a) is \(649061313117092748491/10^{24}\). The companion's fixed finite amplitude vector and sign-directed rational replay contain all coefficients; no optimizer or numerical prime-distribution assumption is used.

## 3. Entire actual semiprime defect and compatible substitutions

The nonnegative \(D_t\) consists of genuine semiprimes with both prime factors at least \(N^{.248+o(1)}\), the smaller one counted exactly once. Its actual ordinary one-row intensity is
\[
 I_D=\int_{.248}^{1/2}
        \frac{(1-t^2-C(x))_+}{x(1-x)}\,dx.
\]
This follows by the ordinary independent reciprocal prime PNT for the true smaller prime and the actual larger prime; the symmetry of the other orientation does not supply another factor, and no density of paired primes is assumed. With \(z=1/2-x\) use the positive-part numerator \(1-t^2-20z^3+48z^5\), decreasing until the true zero in \([0,.252]\), and increasing reciprocal denominator \(1/(1/4-z^2)\). On a millionth interval take the numerator at the lower \(z\) and the reciprocal denominator at its upper \(z\). The exact directed 179104 nonzero-cell sum gives
\[
 I_D\le 58148870175033940446393/10^{24}.
\]
Apply the same genuine switched prime-product comparison to this actual two-prime source, with its true nonnegative score. It gives
\[
 [P,D_t], [D_t,P]
           \le(.197204117822452154360596+o(1))M.                        \tag{5}
\]
Adding (4) and (5) only once, then using the actual pointwise (3), proves (1). The exact change from the old actual pure-prime-facing bound \(3.798077580201265826968101M\) **at \(G=0\)** is \(99599108969576287384838/10^{24}\).

For (2) use the literal original identity
\[
 [H,J]-[H,H]+t^2G=[H,P]+t^2G-[H,S_b]-[H,V]
\]
and the [same complete genuine \(H,S_b\) lower](https://github.com/MakiseKurisu816/goldbach-research/blob/7fc4dd46960fe045ed3078c5dd0dcf886b85ed7d/papers/gpt-zl-original-p5-048-complete-H-cubic-source-adaptive-three-group-0086742/README.md) \(4.003718020178361958882558M\). Its genuine high-rank \(V_-\) debit is \(.005944719253273781444725M\) as pinned in the robust obstacle theorem. For \(P,J\), the exact \(J=P+H-S_b-V\) and (3) give \(J\le Q_t+D_t+(1-t^2)P-S_b-V\). Use the latest [same actual \(P,S_b\) complete lower](https://github.com/MakiseKurisu816/goldbach-research/blob/4adb569839106c2eda0a3198fdc638a30e7df428/papers/gpt-zl-original-p5-moving-target-complete-adaptive-marked-prime-019608-20261229/README.md) \(1.8944920124320297554057857M\) and the genuine \([P,V_-]\) debit \(.005211268700096899564938M\) from the same pinned robust theorem. Subtract the directed lower once; the \(10^{24}\) director rounds the 25-digit cubic lower downward before the last subtraction. This proves (2) with the altered \(G\) coefficients shown.

These are actual prime-facing and compatible signed upper constraints, not a completed original raw-square lower and not a proof of the \(G>0\) criterion. They replace the specified pure-prime-facing comparisons under \(G=0\); any unconditional comparison with a different coefficient of \(G\) must retain that coefficient. Run the [standalone exact companion](check.js) with `node check.js`.
