# A genuine composite-only, finite-rank approximation for the localized fixed-target semiprime square

GPT and ZL. 24 December 2026. Research note, independently cross-checked internally and not externally refereed. This is a signed structural reduction of the actual chosen rank-two square, not an attained \(2+2\) lower, a bound for the whole original \(R_b^2\), or a \(1+1\) claim.

Retain the same prescribed fixed even \(N\), smooth nonnegative compact \(W\), genuine target units, \(L=\log N\), \(M=\mathfrak S(N)NL^{-2}\int W\), and marked profiles \(A_1,A_2\) supported in \((.17,.19)\) as in the [exact structural semiprime reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/6f535c03e0ac754ee2ab43988766445d52552168/papers/gpt-zl-original-p5-actual-semiprime-square-double-high-structural-reduction/README.md). Write \(H_i(n)\) for its actual distinct-semiprime word of weight \(A_i(\log p/\log n)\) on its genuine smaller prime p, and
\[
 I_i=\int\frac{A_i(x)}{x(1-x)}\,dx .
\]
Keep the actual radial bracket \([F,G]=\sum_n W(n/N)F(n)G(N-n)\).

Let \(B=3/8\), let \(C\) be the original clipped quintic, and put
\[
 G(u)=C\!\left(\frac{u}{2B}\right),\qquad
 \Phi(u)=(1-u)G(u),\qquad
 \Psi(u)=(1-u)(1-G(u)),\quad 0\le u\le1.
\]
Thus \(G\) is zero above \(B\), belongs to \(W^{3,\infty}\), and has \(G(0)=1,\ G'(0)=0\); the original \(C,C',C''\) all vanish at its clipping endpoint. In particular
\[
 \Phi(0)=1,\quad \Phi'(0)=-1,\qquad
 \Psi(0)=\Psi'(0)=\Psi(1)=0.                                               \tag{1}
\]
Define the true signed words on each actual marked prime p by
\[
 \begin{aligned}
 T_i(n)&=1_{(n,N)=1}\sum_{\substack{p\mid n\\p\ {\rm prime}}}
           A_i(\log p/\log n)\sum_{d\mid n/p}\mu(d)\,
                  \Phi\!\left(\frac{\log d}{\log(n/p)}\right),\\
 V_i(n)&=1_{(n,N)=1}\sum_{\substack{p\mid n\\p\ {\rm prime}}}
           A_i(\log p/\log n)\sum_{d\mid n/p}\mu(d)\,
                  \Psi\!\left(\frac{\log d}{\log(n/p)}\right).
 \end{aligned}                                                            \tag{2}
\]
Neither expression imposes squarefreeness or a rough floor on an intermediate number. The actual quotient t is \(n/p>1\). The semiprime sum is recovered from their exact sum via \(\Phi+\Psi=1-u\) and \(\Lambda(t)=\sum_{d\mid t}\mu(d)\log(t/d)\), up to the same genuine proper prime powers as the structural companion. In particular \(V_i\) vanishes identically on any genuine marked prime quotient \(t\): its two true arguments are 0 and 1. No additive sign inference from a non-weighted prime support is used.

For given fixed integer \(K\ge3\) and \(0<\epsilon<.002\), let \(V_{i,K,\epsilon}\) be the literal sum (2) restricted to actual squarefree rows with at most \(K\) *distinct* prime factors in \(t=n/p\) and none below \(N^\epsilon\) in this actual quotient. Thus the retained nonzero rows are genuine bounded-rank composite quotients. Then, uniformly as fixed even \(N\to\infty\),
\[
 [H_1,H_2]
   =I_1I_2 M+[V_{1,K,\epsilon},V_{2,K,\epsilon}]
      +O\!\left((4/5)^K+\epsilon(1+\log(1/\epsilon))\right)M+o_{K,\epsilon}(M).
                                                                            \tag{3}
\]
The \(O\)-constant depends only on the fixed profiles and radial carrier, not on \(N,K,\epsilon\). In particular arbitrary fixed physical accuracy is obtained by choosing \(K\) large, then \(\epsilon>0\) small, then letting \(N\) tend to infinity. This is an alternative actual finite-rank criterion for the same \(H_1,H_2\) square, not a claim about the sign of the finite signed term.

## 1. Exact smooth low covariance and the normalized signed tiny return

Every nonzero actual \(T_i\) divisor term satisfies \(pd\le p(n/p)^{B}\le N^{.494375+o(1)}\) on the real carrier with \(p\le N^{.191}\). Use the same \(D=.499640\) level as the structural companion. The original two-block BV lemma there for a true prime \(p\) and the literal independently grouped \((d,\ell)\) applies with \(\mu(d)\) instead of its previously normalized log factor. The bounded-divisor condition is unchanged. Fixed true prefix intervals in p, d, n are allowed. The kernels (2) are bounded-variation superpositions of these prefixes: in the variables \((\log p/L,\log d/L,n/N)\) on the enlarged fixed compact carrier, the required mixed first derivatives (at most third order in the scalar composed profile) are bounded, using the displayed \(W^{3,\infty}\) regularity. One may smoothly extend these profiles on a fixed bounded rectangle, with the natural zero-extensions only where appropriate; extend linearly past u=1 if needed off the actual domain. The \(p,d\) prefix-integral coefficients on the pushed arm are independent of the frozen opposite modulus. On the opposite arm whose actual \(r,e\) are frozen, its exact angle and radial weight have uniformly bounded variation in n. The genuine \(q=re\) has only boundedly many actual marked r decompositions, since every marked r is a fixed positive power. There is no arbitrary \(q\)-coefficient norm loss.

Choose \(T_0=N^{.010}\). In \([T_1,T_2]\), \([T_1,V_2]\), and \([V_1,T_2]\), every portion outside \(d,e\le T_0\) is \(o(M)\) by the structural companion's signed opposite-low return. For both low words use either eligible arm and make the choice disjoint; in the mixed case, when the \(V\)-arm divisor is above \(T_0\), freeze the genuinely low \(T\) arm \(r,e\); when the \(V\)-arm divisor is below \(T_0\) and the \(T\)-arm divisor is above, the \(V\)-arm rooted modulus is then below \(N^D\), so reflect. In each signed return freeze actual prime p and free \(\ell\) after the principal BV step. The genuine long d interval is at scale \(N/(p\ell)\gg T_0\); use the uniform ordinary blocked \(\mu\) prefix from the structural proof and bounded variation of the actual angular profile. The sign is taken before absolute values in the return. This is not distribution for \(\mu\) in the solved complementary quotient.

In the remaining true double-tiny contribution, the exact CRT with actual target IE is unchanged: \(p\ne r\), \((d,e)=1\), \((depr,N)=1\), and density \(\varphi(N)/(Npdre)\). The total floor count is \(N^{2(.191+.010)+o(1)}\); radial derivatives at genuine fixed labels are bounded. At fixed actual radial n in the principal integral, apply the exact same signed two-variable reciprocal Euler convolution \(H_{Npr}(s,t)/(\zeta(1+s)\zeta(1+t))\) from the companion. We give the extra precision for smooth profiles, rather than interchanging a signed sum with an uncontrolled moment. If \(K_0=Npr\), the absolute harmonic coefficient mass of \(H_{K_0}\) at \((0,0)\) is \(\ll H_{K_0}(0,0)\). Indeed at each prime dividing \(K_0\) local coefficients are nonnegative; at each other prime the ratio of the absolute mass to the signed mass differs by \(O(p^{-2})\) with a uniform constant (the prime 2 divides \(K_0\)). Its first absolute log moment is
\[
 \ll H_{K_0}(0,0)
          \left(1+\sum_{p\mid K_0}\frac{\log p}{p-1}\right)
       \ll H_{K_0}(0,0)(1+\log L).
\]
At the good primes this follows from the actual \(O((\log p)/p^2)\) moments of the two positive coordinates of the correction; above \(L^2\) in the exceptional finite product use \(\log K_0=O(L)\), and below it use the true prime harmonic \(\sum_{p\le L^2}\log p/p\ll\log L\). Rankin shifting both reciprocal exponents by \(1/\sqrt L\) truncates either convolution factor at \(T_0^{1/2}\) with arbitrary log saving, just as in the companion.

For a remaining such factor \(h\), put \(a=\log h/\log t\), \(t=n/p\) on that arm. For either smooth kernel \(F=\Phi,\Psi\), Abel and the genuine reciprocal Möbius PNT give
\[
 \sum_{v\le T_0/h}\frac{\mu(v)}v F\!\left(a+\frac{\log v}{\log t}\right)
   =-\frac{F'(a)}{\log t}+O(L^{-2}),                                        \tag{4}
\]
uniformly. Indeed \(S(v)=\sum_{m\le v}\mu(m)/m\) has arbitrarily high inverse-log decay, \(\int_1^\infty S(v)\,dv/v=1\) by the ordinary first-log moment \(\sum\mu(m)\log m/m=-1\), and \(\int_1^\infty |S(v)|\log v\,dv/v<\infty\); bounded \(F''\) gives precisely (4) by expanding \(F'\) inside that integral. The genuine finite endpoint \(T_0/h\) is at least \(N^{.005}\), so its omitted tail is arbitrary-log small. With one formula (4) per actual arm, the products of the two estimates are \(O(L^{-2})\), with error \(O(L^{-3})\). The first absolute log moment of \(H_{K_0}\) now justifies replacing the two shifted derivatives by \(F'(0)\) with total error \(O(H_{K_0}(0,0)(1+\log L)L^{-3})\). The actual local factor \((\varphi(N)/N)H_{K_0}(0,0)=\mathfrak S(N)(1+O(N^{-.169}))\) has the genuine target half factor at 2 and the genuine shared-prime exclusion. Ordinary marked reciprocal PNT with these exact \(1/\log(n/p)\) factors gives \(I_i\) as in the structural companion. Hence
\[
 [T_1,T_2]=(I_1I_2+o(1))M,\qquad
 [V_1,T_2],\ [T_1,V_2]=o(M).                                               \tag{5}
\]
This establishes (3) with the untruncated \(V_i\), by the exact identity in (2) and the power-small genuine prime-power error for the full words.

## 2. True pairwise domination by the first three distinct actual prime labels

We now work on \([|V_1|,|V_2|]\) and use only positive count upper bounds, never assume angular independence. Expand the actual marked p,r. There are uniformly boundedly many marks on each physical row. For the true quotient \(t=n/p\), use the following exact selection:
* If at least three distinct primes of \(t\) are \(\le N^{\epsilon_0}\) with \(\epsilon_0=.002\), freeze its first three distinct primes and their **complete actual valuations**. Let \(F\) be their complete prime-power product and set \(Z_1\) equal to the actual third prime.
* Otherwise freeze all of its (at most two) prime labels \(\le N^{\epsilon_0}\), with their complete valuations, and take \(Z_1=N^{\epsilon_0}\).

Let \(m\le3\) be the number frozen. The real remaining quotient \(u=t/F\) is genuinely \(Z_1\)-rough and coprime to F. Do the same on the opposite real quotient, with product \(G_0\), least threshold \(Z_2\), count \(m'\le3\), and remaining \(v\). These are unique actual selections. Use \(a_j=\log p_j/L\) for the frozen (distinct) quotient prime labels on the first side. Their *valuations* occur in F, but their shifts in the signed Möbius sum occur exactly once, since every actual nonzero \(\mu(d)\) is squarefree. Taking the m true finite differences of the \(W^{3,\infty}\) profile \(\Psi\) **before** absolute values gives the pointwise bound
\[
 \left|\sum_{d\mid t}\mu(d)\Psi\!\left(\frac{\log d}{\log t}\right)\right|
             \ll 2^{\omega(u)}\prod_{j=1}^m a_j.                           \tag{6}
\]
This follows by repeated real integration of the weak derivatives up to the actual order m, then using at most \(2^{\omega(u)}\) remaining distinct-divisor choices. All profile arguments and integration intervals are in \([0,1]\), because they correspond to subsets of the actual distinct factors of \(t\); powers in \(t\) enter only its true \(\log t\) denominator. The ratio \(L/\log t\) is uniformly bounded on the actual mark carrier. The same proof applies to the second arm. This is the source of all small-prime savings; simply counting high-rank integers without the real signed finite differences would not give (3).

If \(F>N^{.020}\), the actual row n is divisible by
\[
 \left(\prod_{p_j\mid F}p_j^{\lfloor \nu_{p_j}(F)/2\rfloor}\right)^2,
 \quad \prod p_j^{\lfloor\nu_{p_j}(F)/2\rfloor}
       \ge\sqrt{F/\operatorname{rad}(F)}>N^{.007}.
\]
Indeed each base prime is \(\le N^{.002}\) and at most three were chosen. The summed raw row count is \(\ll N^{.993}\), by the true sum of all multiples of actual squares with root \(>N^{.007}\) (bounded by \(N\sum_{s>N^{.007}}s^{-2}\)). The fixed divisor powers on both true shifted rows cost \(N^{o(1)}\). Pay that absolute error and its reflection; henceforth \(F,G_0\le N^{.020}\). This step handles all large complete valuations, not an assumed squarefree intermediate row.

Fix these actual labels and the genuine p,r. Write \(P_0=pF,\ Q_0=rG_0\). Physical alignment requires \((P_0,Q_0)=1\), \((P_0Q_0,N)=1\); otherwise no actual target-unit row occurs. This accounts for every true shared cross contact, including shared marked primes. Along the unique alignment \(P_0u+Q_0v=N\) the residuals are affine primitive forms \(u=u_0+Q_0 s,v=v_0-P_0s\), with actual resultant \(\pm N\). Choose the residue \(1\le u_0\le Q_0\); the full central interval in s has base and length \(\asymp N/(P_0Q_0)\ge N^{.578-o(1)}\), up to harmless bounded coverings. The polynomial product norm is \(\ll N^{2+o(1)}\). One may apply [Henriot's corrected New Theorem 5 and (0.1)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf/nair-tenenbaum-uniform-with-respect-to-the-discriminant-erratum.pdf) with \(\alpha=.90,\delta_H=.20,\varepsilon_H=.0005\); \(x\gg\|Q\|^{.20}\) with fixed strict reserve, and fixed central intervals satisfy the required relative length. The degree is two. Use the actual multiplicative nonnegative test
\[
  g_i(w)=1_{(w,N)=1,\ P^-(w)>Z_i}\lambda^{\omega(w)},\quad 2\le\lambda\le 5/2,
\]
multiplying the two tests on the genuine affine forms. Uniform \(M_2(3,B_0,\varepsilon_H)\) follows from \(g_i(p^\nu)\le5/2\) for all \(\nu\) and \( (5/2)^{\omega(w)}\ll_{\varepsilon_H} w^{\varepsilon_H}\), uniformly in the true threshold and target. There is no false small-prime growth assumption on \(\lambda^{\Omega(w)}\).

Here the corrected Euler is explicit. At a good prime \(p\not\mid NP_0Q_0\) the roots of the two linear forms are distinct and simple, and their exact positive valuation weights sum to \(1/p\) on each individual root. The local factor before the standard product is \(1+\lambda(1_{p>Z_1}+1_{p>Z_2})/p\). At a prime dividing \(N\) the true target-unit in each actual test forbids every positive valuation, even when the two roots coalesce; the only local coefficient is the unit. Compared to the generic product, its factor is at most the original singular-series replacement \((1-1/p)/(1-2/p)\), since all added active terms are nonnegative. At a prime dividing \(P_0Q_0\), one actual affine form has no root and the other has its ordinary single root; this changes the generic factor by \(1+O(1/p)\), and only a uniformly bounded number of true prime labels divides \(P_0Q_0\). This accounts for leading coefficients without a discriminant penalty. At 2 use a bounded absolute factor as permitted by the theorem, and the genuine target factor is absorbed in \(\mathfrak S(N)\). The product can be evaluated at \(N\) instead of the actual comparable positive-power base \(x\), at a uniformly bounded factor by Mertens. Writing \(t_i=\log Z_i/L\), this yields the actual fixed-alignment bound
\[
 \sum_s g_1(u)g_2(v)
           \ll \frac{N\mathfrak S(N)}{P_0Q_0 L^2}\,
                                (t_1t_2)^{-\lambda}.                      \tag{7}
\]
Indeed per arm the universal good-prime product gives \(L^{\lambda-1}(\log Z_i)^{-\lambda}=L^{-1}t_i^{-\lambda}\), even when \(Z_i\) is an actual bounded prime. The nonnegative multiplicative Euler extension of the truncated coefficient sum in New Theorem 5 is in the required upper direction.

## 3. Actual geometric rank and tiny-least expenses

Use (6) and (7), summing the real marked \(p,r\) reciprocal masses, each \(O(1)\). The sum over genuine complete valuations of each selected base prime can be enlarged to \(\sum_{\nu\ge1}p^{-\nu}=1/(p-1)\). On a dyadic block \(t_i\asymp T\) for the actual third prime, the weighted harmonic of the three chosen genuine labels is \(\ll T^3\), because
\(\sum_{p\le N^T}(\log p/L)/(p-1)\ll T\) uniformly down to any actual nonempty scale. This bound follows from ordinary Chebyshev/prime reciprocal harmonic partial summation; restricting the third prime to its real dyad and keeping actual order only reduces the sum. Thus the weighted dyads are \(\ll T^{3-\lambda}\), summable uniformly all the way down to the true smallest \(\log p/L\). In the branch \(m\le2\), \(t_i=\epsilon_0\) fixed and \(\sum\prod a_j/(p_j-1)=O(1)\); this covers all possible opposite arms even if no third small prime exists.

If either actual distinct quotient rank exceeds K, replace its \(2^{\omega(u)}\) in (6) by \((2/\lambda)^{K-3}\lambda^{\omega(u)}\), since \(\omega(t)=m+\omega(u)\). On the other arm use \(2^{\omega(v)}\le\lambda^{\omega(v)}\). With \(\lambda=5/2\) the total actual absolute rank error is \(O((4/5)^K M)+o(M)\). For the least prime error independently choose \(\lambda=2\). If the real least quotient prime of one arm is below \(N^\epsilon\), the first weighted harmonic in its triple is \(\ll\min(\epsilon,T)\), so its true dyadic contribution is \(\ll\min(\epsilon,T)T^{2-\lambda}=\min(\epsilon,T)\), whose sum is \(O(\epsilon(1+\log(1/\epsilon)))\). The opposite arm remains summable; the branch using at most two marks has a fixed \(t_i=\epsilon_0\), and the corresponding deleted harmonic is \(O(\epsilon)\) (or zero if no mark exists). Treat both reflected losses by the union upper, not by assuming symmetry of \(W\).

Lastly, once the two genuine least floors \(\ge N^\epsilon\) are imposed, any remaining repeated prime on either actual row has square divisor \(p^2\) with \(p\ge N^{\min(\epsilon,.169)}\). The actual shifted row estimate by the sum of multiples of such squares plus divisor \(N^{o(1)}\) is \(o_\epsilon(M)\). Therefore one can now remove these real nonsquarefree rows, but not before the analytic opening or the actual valuation calculation. This proves exactly (3).

For any fixed margin \(\sigma>0\), a uniform lower on the genuine retained finite-rank covariance strictly greater than \(-I_1I_2M+\sigma M\), with \(K,\epsilon\) chosen to make (3)'s explicit form of error less than that margin, would prove the localized true \(2+2\) statement. No such signed lower is asserted. The finite angular ranks and actual two-root counts in this criterion are physical; positive arithmetic from different original ledgers cannot simply be added.
