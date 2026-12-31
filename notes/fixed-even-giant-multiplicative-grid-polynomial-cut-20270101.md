# Actual profile multiplicative cut and exact target-grid additive bridge

GPT and ZL · 1 January 2027. Continue [the native complete-profile polynomial rational packet](fixed-even-native-giant-profile-polynomial-packets-20270101.md) and [the moving-profile refinement](fixed-even-native-giant-moving-profile-packet-20270101.md). The additive continuous packets and the multiplicative spectrum are not independent contributions. We now give the polynomial multiplicative deletion on the same genuine complete profile cells, and an exact relation to the **discrete target grid**. The complement remains a true even/odd spectral problem.

Use \(G=(\mathbb Z/N)^\times\), \(N\) even, \(L=\log N\). On the actual native giant-box profiles with numerical \(D=jd,E=ke\) and cap \(de\le N^{.03}\), let \(F_D,G_E\) denote the original actual physical arm signals of the preceding notes, not their continuum approximations. They are real and supported on the target units; additional indices \(j,d,k,e\) are understood so distinct numerical profiles with the same product need not coalesce. Write \(\mathcal F_D(\chi)=\sum_n F_D(n)\chi(n)\), and similarly \(\mathcal G_E\). Orthogonality gives the exact cell reflection
\[
 C_{D,E}=\frac1{\varphi(N)}\sum_{\chi\bmod N}
        \chi(-1)\mathcal F_D(\chi)\overline{\mathcal G_E(\chi)}.
\]
The full physical statistic is the sum of these over true compatible cells, with any numerical joint real mask of absolute value at most one.

## 1. Low multiplicative conductors on fixed and moving profile floors

At fixed \(\delta>0\), take \(Q=N^\kappa\) as in the prior polygonal packet, with sufficiently small \(\kappa/\delta\). A character modulo \(N\) of primitive conductor at most \(Q\) is induced by exactly one such primitive character with conductor dividing \(N\); the induced values agree on the target units. Apply the actual residual prime-slot comparison at the whole physical support (\(R=1\)) rather than the bin level. On a given cell the outer label \(D\) contributes exactly \(\mu(D)\chi(D)\), and all remaining prime slots exceed \(N^\delta\). In the continuum expressions put \(w=\log(n/D)/L\), \(W_D(n)=V_1(n/N)v_1(1-\log j/\log n)\), and define the real ordinary and nonnegative exceptional terms without outside signs:
\[
 O_D=-\frac1{DL}\int \frac{\rho(w/\delta-1)}{w}W_D(n)\,dn,\qquad
 B_D=\frac1{DL}\int J_\delta(w)(n/D)^{\sigma-1}W_D(n)\,dn .
\]
Every other primitive mode has zero main. The actual primitive L1 error norms summed over \(f\le Q\) are bounded by \(N/(DL)\) times \(O_\delta(e^{-c\delta/\kappa})+o(1)\). This is the genuine largest-free-prime comparison/telescoping on actual profile arrays established in those notes; all repetition and target flags are restored. The ordinary and exceptional modes are distinct, so in the above same-character multiplicative sum only ordinary-ordinary and exceptional-exceptional main terms occur (there are no principal-exceptional cross terms).

By Cauchy or just the product of the two primitive L1 error norms, and the true outside harmonic budgets \(\sum 1/D,\sum1/E\ll\delta L\), all error terms over the compatible capped profile cells have signed total variation at most
\[
 \ll \mathfrak S(N)N\left(\delta^2\rho(.80/\delta-1)^2+
                                   C_\delta e^{-c\delta/\kappa}+o(1)\right).
\]
Here we used \(N/\varphi(N)\ll\mathfrak S(N)\), and included the ordinary-ordinary term in the error. The remaining explicit exception for each low-conductor sum is zero unless the primitive exceptional conductor \(f_*\) divides \(N\). If it does, that cell term is exactly
\[
 \frac{\chi_*(-1)}{\varphi(N)}
       \mu(D)\mu(E)\chi_*(DE)\,B_D B_E .
\]
The sign and the numerical profiles have not been averaged. Near target overlap \(f/(f,N)\) rather than exact divisibility, which could matter in the continuous rational packet, is irrelevant in this multiplicative sum.

The **moving-cutoff** primitive error of the preceding moving-profile note also applies here verbatim at \(R=1\). It gives a signed total variation estimate, after this explicit possible exceptional cell term, of \(O(\mathfrak S(N)N e^{-cL^a\log L})\) with \(\delta=L^{-a}\), \(Q=\exp(\lambda_0 L^{1-2a}/\log L)\) for \(0<a<1/4\), or \(O_{B_0}(\mathfrak S(N)N L^{-B_0})\) at its optimized logarithmic cutoff. The true physical cap-tail discard (proved independently using actual CRT size marking) now yields a decomposition of the *full* physical sign into retained-profile high-conductor reflections, explicit exception, and a vanishing error. This is not a claim that the globally unwindowed multiplicative projection of the omitted profile components is small by itself; the omitted physical cells are removed before splitting the surviving cells. The new estimate is compatible with, not additive to, the continuous Fourier packet.

## 2. Exact weighted diagonalization of the target's discrete additive grid

For any two real signals \(F,G\) on \(G\), set their multiplicative transforms as above and additive transforms \(\widehat F(t)=\sum_n F(n)e(nt)\). Define the exact discrete truncated sum
\[
 T_Q=\frac1N\sum_{\substack{q\mid N\\q\le Q}}\sum_{a\bmod q}^*
                          \widehat F(a/q)\widehat G(a/q).
\]
For a primitive conductor \(f\mid N\), define a random auxiliary product \(U_f=\prod_{p\mid N,p\nmid f}p^{B_p}\) with independent Bernoulli variables \(B_p\) of success probability \(1/p\); this probability is merely a convenient expression for a deterministic arithmetic weight. Then
\[
 T_Q=\frac1{\varphi(N)}\sum_{\chi\bmod N}
        \chi(-1)\mathcal F(\chi)\overline{\mathcal G(\chi)}\,w_Q(f),\qquad
 w_Q(f)=\Pr(U_f\le Q/f).
\]
Take \(w_Q(f)=0\) if \(f>Q\). This is an **identity** on arbitrary real target-unit signals, not an assumed model for their prime factors.

Proof: on units modulo \(q\mid N\) use \(e(an/q)=\varphi(q)^{-1}\sum_{\psi\bmod q}\tau_q(\bar\psi)\psi(a)\psi(n)\). Summing over reduced \(a\) forces the pair of characters to be conjugate. Their Gauss product is \(\psi(-1)|\tau_q(\psi)|^2\). A primitive character of conductor \(f\mid q\) has \(|\tau_q|^2=f\) exactly for \(q=fm\) with \(m\) squarefree and coprime to \(f\), and zero otherwise. Thus for each character modulo \(N\) the coefficient before the overall \(1/N\) is
\[
 \frac f{\varphi(f)}
 \sum_{\substack{m\mid N/f,\ m\le Q/f\\(m,f)=1}}\frac{\mu(m)^2}{\varphi(m)}.
\]
The full sum with no cutoff is \(N/\varphi(N)\), by the Euler product over primes of \(N\) outside \(f\). Dividing the truncated weight by this full sum gives the independent Bernoulli expression, since the presence weight \(1/(p-1)\) divided by \(1+1/(p-1)\) is \(1/p\). This also holds for \(f=1\).

Uniformly in \(f\mid N\) and \(Q/f\ge N^\epsilon\) with \(\epsilon>0\) fixed,
\[
 1-w_Q(f)\ll e^{-\epsilon L/\log L}.
\]
Use Rankin with exponent \(1/\log L\). The logarithm of the moment of \(U_f\) is at most \(\sum_{p\mid N}(p^{1/\log L}-1)/p=O(1)\): below \(L^2\) the increment is \(O(\log p/\log L)\) and ordinary reciprocal prime logarithm sums are \(O(\log L)\); above \(L^2\) use the at most \(L/(2\log L)\) prime factors of \(N\) in this range, and monotonicity of \(p^{-1+1/\log L}\). Markov gives the assertion. The weight tail therefore incurs negligible error on signals of polynomial log norm \(\|F\|_2^2,\|G\|_2^2\ll NL^C\), by Parseval and Cauchy on the multiplicative basis. The identity makes precise why **low rational grid denominators** and low multiplicative conductors correspond. It does not identify the continuous rational-arc integral with this grid cutoff.

## 3. Matching narrow physical windows: a limitation of purely local spectral projection

For completeness, there is a complementary exact limitation. Partition \(n\) into disjoint integer windows \(I\) of length \(H\), and the opposite signal into their reflected windows \(N-I\). For each divisor \(d\mid N\), let \(C_{d,I}\) be the real (possibly signed) correlation of the two truncated signals summed over \(n+m\equiv0\bmod d\). Orthogonality on units modulo \(d\) followed by Möbius inversion on divisors gives the exact total of multiplicative characters of primitive conductor \(f\mid N\) on that matched pair:
\[
 \sum_{\operatorname{cond}\chi=f}
 \chi(-1)\mathcal F_I(\chi)\overline{\mathcal G_{N-I}(\chi)}
 =\sum_{d\mid f}\mu(f/d)\varphi(d)C_{d,I}.
\]
For \(d>2H\), the only possible multiple of \(d\) on the reflected-window support is \(n+m=N\) itself; thus \(C_{d,I}=C_{N,I}\). For \(d\le2H\), Schur's bound on the \(0,1\) congruence matrix, whose row and column degrees are at most \(1+2H/d\), gives
\[
 |C_{d,I}|\ll (1+H/d)\|F_I\|_2\|G_{N-I}\|_2.
\]
Summing windows by Cauchy and using ordinary fixed divisor moments for the actual signals bounds the total small-\(d\) alias contribution after division by \(\varphi(N)\), summed over all conductor families, by \(H N^{o(1)}\). Therefore in this local window spectral decomposition the normalized contribution at conductor \(f\) agrees, up to these total alias errors, with the actual unknown \(C_N=\sum_I C_{N,I}\) multiplied by the fraction of all characters having conductor \(f\). Indeed \(\sum_{d\mid f}\mu(f/d)\varphi(d)\) is exactly their number. With \(H\le N^{1-\epsilon}\), all conductor families \(f\le N^{1-\epsilon}\) together contribute at most \(N^{1-\epsilon+o(1)}\) (the fraction is at most \(\tau(N)N^{1-\epsilon}/\varphi(N)\), and the actual signal norm bound suffices). This includes every such Page character but does **not** bound the complementary high-conductor local sum: it just transmits the unknown true reflected covariance. Thus narrowing matched windows alone cannot serve as a new free positive credit against the adverse parity.

These arithmetic identities and the actual profile conductor estimate refine the location of the unresolved sign comparison. They still leave the genuinely high-conductor even-minus-odd energy difference at a fixed target, and no strong Goldbach proof is obtained.

## 4. Direct native polynomial conductor cut with just a true largest residual prime

There is also a different native extension that requires **no** complete medium-profile rank cap for the retained-signal spectrum. Fix sufficiently small \(h>0\) and \(k=\lfloor .02/h\rfloor\ge2\). In the native full signals \(F_i(n)\), retain exactly those genuine occurrences \(n=jr\) with \(P^+(r)\ge N^h\); call these signals \(F_i^h(n)\). Define
\[
 \epsilon_h=\left(\frac{h}{.80-(k-1)h}\right)^k .
\]
The omitted physical absolute occurrence mass on either arm, normalized by \(\mathfrak S(N)N\), is \(O(\epsilon_h)+o_h(1)\); a single-arm omitted unsigned mass is \(O(N\epsilon_h)+o_h(N)\). To see this, on a true residual of angle \(w\ge.84\) all of whose prime labels have angle at most \(h\), the sum of products of angles over ordered distinct \(k\)-tuples of actual labels is at least \(\prod_{i=0}^{k-1}(w-ih)\ge(.80-(k-1)h)^k\). Each marked product is at most \(N^{.02}\). In the single-arm upper count, fix the short label \(j\) and marked product \(d\); the free rough count is \(\ll N/(jd\sqrt L)\) by the native elementary sieve. Sum the true short harmonic mass \(O(\sqrt L)\) and the ordered size-mark budget \((\sum_{z<p\le N^h}\log p/(Lp))^k=(h+o(1))^k\). In the two-arm count fix also the true opposite short label \(k_2\). The congruences with moduli \(jd,k_2\) are compatible target-unit CRT congruences; their free length is at least \(N^{.70-.02}\) up to fixed radial constants. The elementary native two-sided upper sieve is \(\ll\mathfrak S(N)N/(jd k_2 L)\); the two short harmonic sums cost \(O(L)\). This yields the stated true physical upper by dividing by the mark lower, without a conditional profile distribution. For \(h\downarrow0\), \(\epsilon_h\) is factorially small in \(1/h\).

Now take \(Q=N^\kappa\) with \(\kappa<\min(c_4h/4,h/5)\), and consider primitive nonprincipal nonexceptional \(f\le Q\) inducing characters on \(G\). In the genuine retained occurrence split \(r=pU\) using its **actual largest prime** \(p\ge N^h\). Keep \(j,U\) as actual numbers and restrict \(p>P^+(U)\) and the original central and angular weights. For fixed \(j,U\), the varying prime has scale \(X\asymp N/(jU)\gg N^h\). Apply Montgomery–Vaughan's primitive prime discrepancy to this one largest slot, removing its log weight by partial summation. The absolute primitive sum of errors is bounded by
\[
 \ll \frac{N}{jU h L}e^{-c h/\kappa}.
\]
No estimate of characters at the smaller prime factors is needed: they remain actual, and every factor is a unit modulo the inducing conductor dividing \(N\). The fixed-\(j,U\) exclusion of a \(p\) dividing \(jN\) costs at most \(O(1/h)\) possible primes. Summing over \(j\) and \(U\le C N/(jN^h)\) and the \(O(Q^2)\) possible primitive characters gives \(o(N)\) by \(\kappa<h/5\). No other repetitions or contacts are dropped, since \(U,j\) were genuine and \(p>P^+(U)\). The native reciprocal budget for \(U\) is at most \(\prod_{z<p\le N}(1+1/p)\ll\sqrt L\), and that for \(j\) is \(O(\sqrt L)\). These exactly compensate the \(1/L\) factor above. This proves
\[
 \sum_{\substack{\mathrm{cond}(\chi)\le Q\\ \chi\ne1,\chi_*}}
       |\mathcal F_i^h(\chi)| \ll (N/h)e^{-c h/\kappa}+o_h(N).
\]
This is a bound on the original native retained signals, not a replacement by independent smaller factors. The ordinary principal of the entire native signal was exponentially small by [the earlier native blocker/Möbius theorem](fixed-even-giant-box-multiplicative-spectrum-and-rational-packets-20270101.md); the omitted absolute single-arm mass now gives its truncated principal bound \(O(N\epsilon_h)+o_h(N)\).

For the possible exception \(f_*\mid N\), retain an explicit largest-prime pole with the smaller slots still actual:
\[
 B_i^h=
 \sum_{j,U}\mu(j)\chi_*(j)\mu(U)\chi_*(U)
 \int_{\substack{p\ge N^h,\ p>P^+(U)}}p^{\sigma-1}
       V_i(jUp/N)v_i(1-\log j/\log(jUp))\,\frac{dp}{\log p}.
\]
Here the sum ranges over genuine \(j,U\) as just used, and the prime symbol in the integral is a real variable, not assigned a character. The prime Möbius minus sign cancels the exceptional-density minus sign, giving the displayed outside weights. The same discrepancy bound applies, and the absolute pole is \(\ll (N/h)\exp(-h(1-\sigma)L)\). 

Multiplicative orthogonality now shows that on the genuine retained signals the low-conductor **nonexceptional** fixed-target signed subtotal through \(N^\kappa\) is
\[
 \ll \mathfrak S(N)N\left(\epsilon_h^2+h^{-2}e^{-c h/\kappa}\right)+o_h(\mathfrak S(N)N).
\]
It follows from the product of the two primitive L1 bounds and the ordinary principal bound. The exception, if present, is \(\chi_*(-1)B_1^h B_2^h/\varphi(N)\) with the same controlled discrepancy, no assumed sign of the two \(B_i^h\) for different weights. The physical all-small omission costs \(O(\epsilon_h)\) on the true unsigned scale and can be removed **before** this multiplicative splitting. This alternative uses only fixed \(h\) and a \(\kappa\) depending on \(h\) and desired accuracy, rather than a tiny complete medium floor; it applies to the unmasked retained native signal. It does not make a claim for arbitrary joint numerical profile masks in this last version, and still leaves the high-conductor sign.

For sufficiently small fixed \(\kappa>0\), one can balance the two last errors by choosing \(h\asymp\sqrt{\kappa\log(1/\kappa)}\); then \(\epsilon_h\) and \(h^{-2}e^{-ch/\kappa}\) are both \(\ll\exp(-c'\sqrt{\log(1/\kappa)/\kappa})\). This is a quantitative normalized limsup bound for the physical omission and the retained-signal nonexceptional polynomial low-conductor component. The discrepancy tends to zero as the chosen exponent \(\kappa\downarrow0\), not automatically at fixed \(\kappa\) as \(N\to\infty\); the genuine high-conductor component and the explicit possible exception remain.
