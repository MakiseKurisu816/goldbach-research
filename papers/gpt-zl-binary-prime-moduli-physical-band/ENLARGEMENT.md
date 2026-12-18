# A wider direct binary delta physical band by oscillatory GRH

**GPT and ZL** · 18 December 2026 · research addendum

Use all exact definitions and genuine prime weights of [the baseline proof](README.md), in particular b(v)=U(v)h(v,0), the original whole prime-q complete numerator fibers without clipping, the continuous density A(t), \(\gamma_N=(c_Q/Q^2)\sum_{q\ {\rm prime}}q\,b(q/Q)\), and the genuine physical cutoff \(W((p+p'-N)/(QK))\). This is an extension of that band's range, not an additional credit for the nested original band. Full primitive Dirichlet GRH is used.

* With \(Q=N^{.45+o(1)}\) (or any fixed larger exponent up to the root with sufficient uniform slack), the whole shifted test with dimension at most \(N^{.005+o(1)}\) is valid at \(K=N^{.085}\).
* At \(Q=\sqrt N/L^B\), the selected physical packet with the same shifted inputs is valid at \(K=N^{.095}\). This does not assert a full near-root shifted-matrix identity.
* In the unshifted scalar only, the respective valid examples are \(K=N^{.089}\) and \(K=N^{.099}\).

In the shifted cases the raw exact selected band and its exact high-common-conductor part both equal
\[
 \gamma_N [R_w(N)-\mathfrak S(N)A(0)] + \lambda_N A(0)
       +O(N^{.994+o(1)})
\]
entrywise; \(\lambda_N=O(N^{-c_0})\) is the same scalar for every entry and is separately small in the exact model's operator norm. The indicated generic entrywise error incurs only \(N^{.005+o(1)}\) in operator norm. In the scalar-only cases replace .994 by .9995. There is no bound of either sign for the complementary genuine physical band.

## 1. The short prime twist has a square-root additive displacement factor

Write \(\theta=\log_N Q\) and \(\kappa=\log_N K\). In the proof of the exact ternary model, for every \(0<|k|\le2K\) the short-prime weight
\[
 b(y/Q)(y/Q) W(ky/(QK))
\]
is uniformly smooth with fixed normalized derivatives and common compact support in \(y/Q\). At a reduced \(a/r\), \(r\le\sqrt Q\), \(\beta'=k\alpha-a/r\), the genuine short prime polynomial satisfies
\[
 T_k(\alpha)=\frac{\mu(r)}{\phi(r)}\Phi_k(\beta')
     +O\left(\sqrt{Qr}(1+Q|\beta'|)^{1/2}L^C\right).          \tag{1}
\]
This improves the displacement exponent 1 in the earlier statement. To check it, use \(-L'/L\) at \(1/2+1/L\) for each logarithmically normalized smooth twisted prime sum, taking the pole at 1 for the principal. On GRH the logarithmic derivative at this line is polynomially logarithmic at all needed polynomial heights, uniformly in \(r\). With \(s=Q\beta'\), the Mellin transform of \(w_k(x)e(-sx)/\log(Qx)\) has \(L^2\)-norm polylogarithmic by Mellin Plancherel; Cauchy on \(|t|\le C(1+|s|)\) costs only \((1+|s|)^{1/2}\). Outside this range the log-phase derivative has size \(\gg |t|\), and fixed repeated integration by parts gives arbitrary \((1+|t|)^{-A}\) decay without \(|s|^A\). All seminorms are uniform in \(|k|/K\le2\). Prime powers cost \(O(\sqrt Q L^C)\). Every actual short prime exceeds \(r\), so the induction mask imposes no correction; alternatively omit local Euler factors, incurring only log powers. The absolute sum of normalized additive Gauss coefficients is at most \(\sqrt r\) by multiplicative Parseval, proving (1). This is precisely the short-source version of the Mellin displacement argument in the native parabolic note, not an assertion on a shifted prime-product character.

Choose the Dirichlet cap \(R=\sqrt Q\). Then \(|\beta'|\le1/(rR)\) and the uniform error in (1) is bounded by
\[
 L^C\bigl(\sqrt{QR}+Q/\sqrt R\bigr)\ll Q^{3/4}L^C.
\]
The weight derivative constants do not depend on which rational approximation was chosen.

## 2. Independent pole caps, long-arm energy, and closed numerical reserves

Use pole caps **separately**:
\[
 r\le N^a,\qquad |\beta'|\le N^b/Q,\qquad b=.001.
\]
If outside this pulled-back union, the short prime pole is \(O(Q N^{-a+o(1)})\), either by \(1/\phi(r)\) or by choosing fixed decay order \(j>a/b\) in the smooth short-prime transform. In both applications \(a<\theta/4\), so the preceding short error is smaller. Within the union we may replace the short-prime polynomial directly by its prescribed pole using r and beta at that center: (1) gives \(O(\sqrt Q N^{(a+b)/2}L^C)\) there, also smaller than \(QN^{-a}\) in the parameter choices below. The centers for \(\alpha\) have genuine reduced denominator \(s\le |k|N^a\), and all their radii are \(B_k=N^b/(|k|Q)\). For our choices \(B_k\) times the square of the maximum s is \(\ll N^{\kappa+2a+b-\theta}=o(1)\), so all reduced numerator arcs are disjoint and complete; no intersection ownership cost is being ignored.

The two long-prime GRH profile errors, even with the prescribed frequencies \(|t_i|,|t_j|\ll N^{.005}\), have summed squared norm
\[
 \ll (|k|N^a)^2 NB_k L^C = |k|N^{1-\theta+2a+b+o(1)}.
\]
Indeed on each true s use complete numerator orthogonality; the integrated per-character bound applies at length \(J=N B_k\) and with a displaced center of absolute displacement \(|t_i|\) or \(|t_j|\). Here \(J\ge N^{.4+o(1)}\), so the latter move costs only a fixed factor. Long pole square norm and original long prime square norm are both \(O(NL^C)\). Multiplying by the short-prime bound \(O(Q L^C)\), Cauchy gives per k cost \(Q N^{1-\theta/2+a+b/2+o(1)}\sqrt{|k|}\). Restoring the outside \(1/Q\) that converts the short \(q/Q\)-weight to the exact delta q-weight, and summing \(\sqrt{|k|}\) through \(K\), gives the exponent
\[
       1-\theta/2+(3/2)\kappa+a+b/2.                          \tag{2}
\]
The short error on the exterior and extension of the true ternary singular coefficient (missing \(r>N^a\)) give exponent \(1+\kappa-a\). The long and short real pole integral extensions retain the two actual principal weights and rapidly decay, since \(J\ge N^{.4+o(1)}\).

The following choices check both exponents strictly:

| scope | \(\theta\) | \(\kappa\) | \(a\) | exponent (2) | \(1+\kappa-a\) |
|---|---:|---:|---:|---:|---:|
| shifted | .45 | .085 | .091 | .994 | .994 |
| shifted | .50 | .095 | .101 | .994 | .994 |
| scalar | .45 | .089 | .0895 | .9985 | .9995 |
| scalar | .50 | .099 | .0995 | .9985 | .9995 |

A \(Q\) value differing by fixed log factors from the listed power changes only \(o(1)\) in the exponents. In particular the net shifted exponent is .999 before \(o(1)\) and no borderline inequality is used. In general this choice of independent caps can approach \(\kappa<\theta/5-.8\delta_{\rm op}\) for operator exponent \(\delta_{\rm op}\), subject to the same other checks below. We claim only the explicit fixed choices in the table.

## 3. All remaining prior costs at the larger K

The exact complete-numerator physical identity, its \(k=0\) term, and the local Euler model \(\sum_s\mu(s)^2c_s(N)c_s(k)/\phi(s)^3\) are not changed. The oscillatory profile changes only how its errors are bounded. The two slow model replacements continue to be made in the correct order: first \(A(ky)\) to the same \(A(0)\) on all shifted entries, then the off-diagonal local singular-series average, including its **negative missing \(k=0\)** binary singular term.

Here are conservative normalized exponents for each other generic error, with any fixed log factors in \(o(1)\):

* Physical \(\eta=1+O((K/Q)^2)\) replacement: \(1+3\kappa-2\theta\); scales still have \(K/Q=o(1)\), so \(h(x,y)=h(x,0)\) exactly on support. The finitely many \(q\mid N\) removals are \(1+\kappa-\theta\).
* Density variation \(A(ky)-A(0)\): \(\theta+2\kappa+.005\) in the shifted case (omit .005 in the scalar case).
* The unrestricted shift profile: use the same periodized \(Y\widehat W\) kernel and cutoff \(N^{.01}/Y\). GRH pole mean square gives normalized cross error \(N^{1.005}K/\sqrt Y\), exponent \(1.005+\kappa/2-\theta/2\). Here \(Y=QK\) and \(N/Y\gg N^{.4+o(1)}\), so the shift range is valid. This computation still includes the true zero shift on the unrestricted side; the \(k=0\) term on the prime-q divisibility side is retained separately.
* PNT replacement of the smooth prime-q unweighted and q-weighted totals: \(1+\kappa-\theta/2\) and \(1-\theta/2\), respectively.
* Actual centered one-principal and product-principal modes have total \(O(N/Q\,L^C)\), as their Gauss fibers have the same per-q norm and the modified bandwidth still obeys \((K/Q)(N/(QK))=N/Q^2\). The pole crosses retain their prior \(K\sqrt N N^{.005}L^C\) cost (by the genuine p=N mod q progression error and shifted pole integrals). The double pole is \(O(NK/Q^2 L^C)\).

Every listed generic exponent sits strictly below both relevant main table bounds. The only separately slower log-free arithmetic error is the **same scalar** \(\lambda_N A(0)\), from averaging literal nonzero k in the local Euler model; at \(s\le K^{.75}\) Poisson and at \(s>K^{.75}\) the divisor tail give \(O(N^{o(1)}K^{-1/2})\). For the shifted operator use the exact \(A(0)\) model norm rather than multiplying this scalar term by the dimension. This re-verifies that the genuine raw band equals its high-conductor reduction up to the listed small losses. It does not remove an arbitrary subset of the numerators, add a saving beyond the nested original band, or determine the sign of the remaining physical region.
## 4. Weighted long-arm Cauchy: the larger checked bands

This replaces the numerical examples above with larger ones. In this refinement, due to the independent insight of the signed lane, **first** replace the small-prime polynomial on the major union by its actual pole \(\mu(r)\Phi_k(\beta')/\phi(r)\). Its own \(O(\sqrt Q\,N^{(a+b)/2}L^C)\) error is multiplied by the ordinary full-circle \(\int|P_iP_j|\ll N\), so this step retains the previous power margin. Do not divide the error term by \(\phi(r)\). The \(\phi(r)^{-1}\) belongs only to the genuine remaining pole.

Now carry this pole factor through Cauchy for each long-prime error. The relevant weighted square norm is
\[
 \begin{aligned}
 \sum_{\substack{s,\ r=s/(s,k)\le N^a}}
 \frac1{\phi(r)}
 \sum_{a_s\bmod s}^{*}
 \int_{|\beta|\le B_k}|P_i(a_s/s+\beta)-{\rm pole}|^2\,d\beta
 &\ll J L^C \sum_{\substack{s,\ r=s/(s,k)\le N^a}}\frac{s}{\phi(r)}\\
 &\ll N^{1-\theta+a+b+o(1)},\qquad
 J=NB_k=\frac{N^{1-\theta+b}}{|k|}.
 \end{aligned}
\]
Indeed \(d=(s,k)\mid |k|\), \(s=d r\), and \(r/\phi(r)\ll N^{o(1)}\), giving the elementary bound \(N^{a+o(1)}\sum_{d\mid |k|}d\ll |k|N^{a+o(1)}\) for the denominator sum. The opposite full-prime or principal-pole weighted norm is at most its ordinary \(O(NL^C)\) squared norm because \(1/\phi(r)\le1\) and the pulled-back arcs are disjoint. The bound holds equally for both signed k branches, and makes no assumption of cancellation between q values or char periods. Since \(|\Phi_k|\ll Q\), after the outer \(1/Q\) and \(O(K)\) indices the long-prime cross exponent is now
\[
      1-\theta/2+(a+b)/2+\kappa.                             \tag{3}
\]
The small-prime-pole deletion off the major union and the authentic Euler coefficient tail cost \(1+\kappa-a\); the uniform short GRH error costs \(1+\kappa-\theta/4\). The short-local replacement costs \(1+\kappa-\theta/2+(a+b)/2\), numerically also (3). Pole integral extensions again decay rapidly, since the minimum \(J\) remains polynomial and much larger than \(N^{.005}\).

Take \(b=.005\). Conservative explicit shifted examples and resulting entrywise exponents are
\[
\begin{array}{c|c|c|c|c|c}
\theta&\kappa&a&\text{weighted long/local (3)}&
             1+\kappa-a&1+\kappa-\theta/4\\ \hline
.45&.104&.111&.937&.993&.9915\\
.50&.117&.123&.931&.994&.992
\end{array}
\]
Thus the actual shifted bands \(K=N^{.104}\) uniformly down to \(Q=N^{.45+o(1)}\), and \(K=N^{.117}\) at \(Q=\sqrt N/L^B\), have generic operator errors \(N^{.998+o(1)}\) and \(N^{.999+o(1)}\), respectively, after the dimension \(N^{.005+o(1)}\). The slow common model scalar is still treated separately. Equally valid with smaller reserve are \((\kappa,a)=(.107,.113)\) at \(\theta=.45\) and \((.1195,.1255)\) at \(\theta=.50\); their global GRH exponent is .9945, giving .9995 after dimension. For the scalar-only variants \((\kappa,a)=(.112,.1125)\) and \((.124,.125)\) give .9995 and .999 respectively, without adding operator dimension. These numbers all satisfy \(\kappa+2a+b<\theta\), so the complete rational centers stay separated.

All generic costs listed in Section 3 stay smaller at the enlarged exponents. For instance at the sharper .1195 root case the density-reweight error has exponent .744 including the shift, the physical \(\eta\)-replacement exponent is .3585, the unrestricted-profile error exponent is .81475, and the prime-q calibration error is at most .8695 (unweighted) and .75 (weighted). At .107 and \(\theta=.45\), the first two exponents are .669 and .421, and the last two are at most .882 and .775. In every case the weighted calibration yielding \(\lambda_N A(0)\) is *not* included in the generic entrywise claim; it uses the exact shared continuous matrix model and its known operator norm. The physical diagonal multiplier \(\gamma_N\) is kept exactly as before. The proof pays the larger genuine fixed-target short band but no other physical shifts, and an older nested band is not a separate saving.