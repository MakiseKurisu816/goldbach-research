# Switching a divisor-closed square on the true single-giant branch

This is an alternative to raising the level of an **arbitrary** outer modulus estimate. We restrict the Selberg support so every large least common multiple has a usable split and its coefficient can be separated. The high part is estimated on the reverse progression with the same integer target after an exact gcd removal. Its main term agrees with the low part, before using positivity. We use the two-Poisson / direct merged spectral calculation of [P58 §§2–3](single-giant-level-058.md) at new scales checked below. We do **not** use the Fricke extension, the composite subtraction, or the forward prime-times-smooth conclusion of P58. We retain a simpler example and a stronger one.

This note only concerns the single prime b branch of the genuine **prime** columns of [SG](primitive-single-giant.md). It is not a sign estimate for the full sum, nor a bound in absolute norm on all labels.

## 1. Object and bounds

As in SG and P58 let N be even, \(L=\log N,\ \nu x=\log_N x,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\), with the full binary series. Fix either strict half \(\mathcal I\) of \([N/L^8,N-N/L^8]\). Set
\[
 \delta=\eta^{.999},\quad \rho=\eta^{.9988},\quad Z=N^\rho,\quad
 D=\sqrt N/(L^A N^\delta),\quad A\ge10^6\ \text{fixed},
 \quad R=\log^2(1/\eta),\quad K_0=2\lceil R\rceil .
\]
First N tends to infinity at fixed sufficiently small \(\eta\), then \(\eta\downarrow0\). Below we can take
\(\delta+\rho R,\ (2K_0+4)\rho<10^{-9}\).
On a fixed positive-length bin \(I\subset[0,R)\) take actual primes \(b\nmid N,\ t_b=\log_Z(D/b)\in I\); in particular \(b>N^{.49}\) eventually. Define
\[
 X_P(b)=H^{-1}\sum_{\substack{r\in\mathcal I\ {\rm prime}\\ b\mid N-r}}
                     \mu^2(N-r)\,1_{P^-(N-r)>Z},\quad
 M_I=\frac1{E\rho}\sum_b\frac1{\varphi(b)},\qquad
 A_P=\sum_{0\le t_b<R}\varrho(t_b) X_P(b).
\]
Here \(\varrho\) is Dickman's function, equal to 1 on \([0,1]\), and the last sum ranges over the full b support. The primary claim is
\[
             \limsup_{N\to\infty}\frac{\sum_{t_b\in I} X_P(b)}{M_I}
                      \le \begin{cases}
                         3.146 & \text{(example A)},\\
                         2.986 & \text{(example B)}
                         \end{cases}                                \tag{1}
\]
for all sufficiently small \(\eta\). The eventual N may depend on \(\eta,I\). Use only one of these bounds at a time. In particular, as shown in §8,
\[
 \boxed{\displaystyle
  \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P
       \le \frac2E\int_0^\infty\varrho(t)
               \min\left(2.986,\frac{2E}{\min(t,3)}\right)dt
       <5.392.}                                                      \tag{2}
\]
The centered scalar of SG (1) therefore has upper limsup less than 3.392 for the prime column on either half. The minimum at zero uses the constant cap. The estimate is not extended to a triple column.

## 2. Two supports and their Selberg denominators

Use the rates from P58 §6
\[
 g(p)=\begin{cases}
 0 & p\mid N,\\
 1/(p-1)& p\le Z,\ p\nmid N,\\
 1/p& p>Z,\ p\nmid N ,
 \end{cases}
 \qquad h(p)=g(p)/(1-g(p)).
\]
Extend \(g,h\) multiplicatively on squarefrees, with h zero elsewhere. Throughout \(2\mid N\). Let \({\cal D}\) be a set of squarefree integers prime to N, with the following further restrictions, using \(P^+1=1\):
\[
\begin{array}{c|cc|l}
 &\nu d\le D_0 & \nu P^+d\le P_0&\text{extra condition}\\ \hline
 {\rm A}& .320&.285&\text{none}\\
 {\rm B}& .345&.269&\#\{p\mid d:\nu p>.1545\}\le1 .
\end{array}
\]
Each condition is preserved under taking divisors, including in example B, so the usual square optimizer on the shortened set is exact. Write
\[
 J_{\cal D}=\sum_{j\in{\cal D}} h(j),\qquad
 B_0(d)=\prod_{p\mid d}(1-g(p))^{-1},\qquad
 \lambda_d=\frac{\mu(d) B_0(d)}{J_{\cal D}}\sum_{j:\,dj\in{\cal D}}h(j)
                                                   \quad(d\in{\cal D})
\]
and zero otherwise. Then \(\lambda_1=1,\ |\lambda_d|\ll L^2\). The reciprocal product bound follows from Mertens with \(2\) omitted. Under independent local hit probabilities g, the square
\(S(r)^2=(\sum_{d\mid r}\lambda_d)^2\)
has expectation \(1/J_{\cal D}\). Indeed
\(\sum_{d\in{\cal D}:q\mid d}\lambda_d g(d)=\mu(q)h(q)/J_{\cal D}\)
for \(q\in{\cal D}\), by summing over \(dj\) and using the complete divisor interval between q and \(dj\). As in SG §5 the expectation is the sum over q of these inner sums squared divided by \(h(q)\), since \(1/g((d,e))=\sum_{q\mid(d,e)}1/h(q)\) on the support.

Here are explicit lower bounds for the denominators:
\[
        \liminf_{N\to\infty}\mathfrak S(N) J_{\cal D}/L
          \ \ge\ \begin{cases}
              .31793&({\rm A}),\\
              .33498&({\rm B}).
          \end{cases}                                                \tag{3}
\]
The full sum up to \(N^u\), uniformly for \(0\le u\le D_0\), is
\[
       \sum_{d\le N^u}h(d)=
              (u+o_\eta(1))\,L/\mathfrak S(N).
\]
For clarity, write \(h=(1/n)*a\). Its only nonzero local correction coefficients away from 1 are \(a(p)=h(p)-1/p,\ a(p^2)=-h(p)/p\); both are \(O(p^{-2})\) except for \(a(p)=-1/p\) at primes of N. Thus \(\sum |a(d)|(1+\log d)\ll(\log L)^{O(1)}\), by splitting prime divisors of N at L and using \(\sum_{p\mid N}\log p\le L\). The full product \(\sum a(d)=(1+o_\eta(1))/\mathfrak S(N)\), since the missing local factors above Z differ from one by \(O(p^{-2})\). Harmonic summation, using the first log moment for the truncation tail and \(\mathfrak S(N)\ll\log L\), proves the estimate even as u approaches zero.

At most one prime factor can exceed \(N^{P_0}\). The normalized loss from that restriction is at most
\[
        \int_{P_0}^{D_0} \frac{D_0-u}{u}\,du
               =D_0\log(D_0/P_0)-(D_0-P_0),                          \tag{4}
\]
by the full sum just proved, allowing all remaining factors and using \(h(p)=1/(p-1)\) for the permitted primes here. Primes of N may be included at this upper rate. In B the other exclusion requires at least two primes above \(N^\lambda,\ \lambda=.1545\). Three are impossible, and a pair cannot contain a prime above \(N^{.269}\) since \(.269+.1545>.345\). Thus the exclusions are disjoint; even a union bound suffices. Each unordered pair is counted once by half the ordered sum on distinct primes. Its normalized price is at most
\[
   \frac12\iint_{\substack{u,v\ge\lambda\\u+v\le D_0}}
                   \frac{D_0-u-v}{uv}\,du\,dv
        \le\frac{(D_0-2\lambda)^3}{12\lambda^2}.                     \tag{5}
\]
These limits follow by the prime reciprocal theorem on compact exponent ranges away from zero, using the uniform full-sum estimate; the diagonal has vanishing cost. For reproducible numerical bounds, set \(x=(D_0-P_0)/(D_0+P_0)\) and upper-bound \(\log(D_0/P_0)\) by
\[
              2\sum_{j=0}^{8}\frac{x^{2j+1}}{2j+1}
                         +\frac{2x^{19}}{19(1-x^2)}.
\]
In A the remainder \(D_0\) minus (4) is \(>.3179338\); in B it is \(>.3351526\), and (5) is \(<.0001629\). This proves (3) with room.

## 3. The same main term on the two progressions

Let W be a nonnegative smooth majorant of \(1_{\mathcal I}(r)\) in the variable \(r/N\), between 0 and 1, with transitions of width \(O(L^{-20})\). Its support lies in \([L^{-9},1-L^{-9}]\), all fixed derivatives cost log powers, and \(\int W=1/2+o(1)\). In the original sum set \(N-r=bv\). Drop \(\mu^2(bv)\) for the upper bound, retaining the true b and the true half by this majorant. On v take the even upper Bonferroni product \(B^+(v)\) through Z on **all** primes there, of orders \(K_0+2i\) on
\((Z^{2^{-i-1}},Z^{2^{-i}}]\), \(i\ge0\). It is nonnegative and equal to 1 on the required v. Write
\[
       B^+(v)=\sum_{c\mid v}\lambda'_c,\qquad
          |\lambda'_c|\le1,\quad c\le N^{(2K_0+4)\rho}
                                       <N^{10^{-9}} .
\]
Here c is squarefree and can share primes with N. Since \(r\ge N/L^8\) on the actual prime support, \(S(r)=1\) there. Hence
\[
 H\sum_{t_b\in I}X_P(b)
   \le {\cal Q}:=\sum_b\sum_{v\ge1} W((N-bv)/N) B^+(v) S(N-bv)^2 .
\]
Let
\(\Lambda_q=\sum_{[d_1,d_2]=q}\lambda_{d_1}\lambda_{d_2}\);
then \(|\Lambda_q|\ll L^4\tau(q)^2,\ q\le N^{2D_0},\ (q,N)=1\).
All prime factors of q are \(\le N^{P_0}<b\). We prove
\[
         {\cal Q}= N\int W \sum_b\frac1b
            \sum_{c,q}\lambda'_c\Lambda_q
                       \frac{1_{(c,q)=1}}{cq} +o(H).                \tag{6}
\]
The main part is not estimated by taking absolute values of \(\lambda'_c,\Lambda_q\).

For \(q\le N^{.49}\) sum directly in v. The conditions
\(c\mid v,\ q\mid N-bv\) are incompatible unless \((q,c)=1\), because \((q,Nb)=1\). If compatible they specify one class modulo cq. Thus the smooth count equals \(N\int W/(bcq)+O(1)\), uniformly using bounded total variation. This holds for exactly the given b, **without** requiring \((bc,N)=1\), and after dropping the original squarefree condition only as specified above. The total rounding error is \(O(N^{.99001})\) by the b, c and q support and divisor bounds.

For \(q>N^{.49}\) write \(c=c_N c_0,\ c_N=(c,N)\), so \(c_N\mid N\) and \((c_0,N)=1\) by squarefreeness. Put \(X=N/c_N,\ P=b c_0\). We have \((P,X)=1\), and \(q\mid r,\ bc\mid N-r\) is equivalent to
\[
                 r=q c_N t,\quad qt\equiv X\pmod P .                \tag{7}
\]
Indeed \((q,c_N)=1\); divide the exact congruence by \(c_N\). The smooth weight becomes \(W(qt/X)\). The weight on P at fixed \(c_N\) is bounded by one: the unique prime above Z in P is exactly the prescribed b, leaving \(c_0\), and this recovers the full c. There are at most \(\tau(N)=N^{o(1)}\) values of \(c_N\).

Replacing the indicator in (7) by \(1_{(qt,P)=1}/\varphi(P)\) gives zero when \((q,c)>1\) and otherwise
\[
   \frac1{\varphi(P)}\sum_{(t,P)=1} W(qt/X)
             =\frac{X\int W}{qP}
                 +O\left(\frac{\tau(P)}{\varphi(P)}\right)
             =\frac{N\int W}{bcq}
                 +O\left(\frac{\tau(P)}{\varphi(P)}\right).
\]
The total error here is \(N^{2D_0+o(1)}\), by the reciprocal P sum. Thus it remains to justify that replacement after summation. Notice that q in this high part is the **product being tested**, while the new progression modulus is P. For subsequent use put
\[
           \Delta_P(u)=1_{u\equiv X\bmod P}
                                  -1_{(u,P)=1}/\varphi(P).
\]

## 4. Deterministic split of every high least common multiple

Write
\[
       g_0=(d_1,d_2),\qquad v_2=d_2,\qquad
       u=d_1/g_0,\quad q=u v_2,\quad (u,v_2)=1,\quad g_0\mid v_2 .
\]
Conversely these conditions give the original ordered pair once, with \(d_1=g_0u\). In particular \(u\in{\cal D}\) by divisor closure,
\[
                .49-D_0<\nu u\le D_0 .
\]
Choose a product \(x\mid u\), leaving \(y=u/x\). The new two nonsmooth variables are \(x\) and \(m=yv_2\). We need both a lower bound on \(\nu x\) and a bound on \(\nu m\), not just the former. We use strict inequalities to fix endpoint choices.

**A.** If u has a prime at least \(N^{.141}\), let x be the largest prime of u. Then \(.141\le\nu x\le.285\). Otherwise take x to be the shortest prefix of the increasing prime list of u whose product is at least \(N^{.141}\). It exists since \(\nu u>.17\); the last step has exponent \(<.141\), so \(\nu x<.282\). In either case \(\nu m\le .640-.141=.499\). The first case is recognized by primality of x, \(x\ge N^{.141}\) and \(P^+y<x\). The second uses \(P^+u<N^{.141},\ x/P^+x<N^{.141}\le x,\ P^+x<P^-y\), taking \(P^-1=\infty\).

**B.** Here \(\nu u>.145\). Use the following exhaustive disjoint cases.
1. If \(\nu u\le .269\), take \(x=u,\ y=1\).
2. For \(\nu u>.269\), if a prime of u has exponent in the **closed** interval \([.076,.1545]\), take y to be the largest such prime. This is recognized by the single prime y and by excluding any larger such prime in x. We have \(.1145<\nu x\le.345-.076=.269\).
3. Otherwise, still with \(\nu u>.269\), multiply the primes of u in increasing order until their prefix y first leaves \(x=u/y\le N^{.269}\). There is at most one prime above \(N^{.1545}\), and it has exponent at most .269. Removing all the primes of exponent \(<.076\) therefore suffices, so the crossing prime **has exponent below .076**, including when the sole large prime has exponent exactly .269. Before that step the prefix has exponent \(<\nu u-.269\le .076\); hence \(\nu y<.152\), and \(\nu x>.117\). The exact tests are exclusion of the closed intermediate interval, \(y>1,\ P^+y<P^-x,\ x\le N^{.269}<xP^+y\), besides the support conditions. This specifies the first crossing uniquely.

Consequently in B,
\[
        .1145<\nu x\le .269,\qquad \nu m\le .345+.1545=.4995 .
\]
There is no division by an unspecified number of eligible splittings. In particular each ordered pair in the square, including the diagonal when relevant, has its own deterministic coefficient.

## 5. Separation of the full square coefficient

We give details because an arbitrary phase on the product \(xm\) would invalidate the spectral step. At each fixed \(c_N\), put the actual b and c-bin weight on P. In the remaining high sum separate
\[
       \lambda_{v_2}\lambda_{g_0xy},\qquad
       \lambda_{g_0xy}=
        \sum_{j\in{\cal D}}\frac{h(j)}{J_{\cal D}}
           \mu(x) B_0(x)\ \mu(g_0 y)B_0(g_0 y)
                          \,1_{j g_0 x y\in{\cal D}} .               \tag{8}
\]
This is exact while all indicated factors of \(g_0xy\) are pairwise coprime. The j weights are nonnegative of total mass 1. At fixed j the second sequence, indexed by m, carries \(v_2\mid m,\ y=m/v_2,\ g_0\mid v_2\), with the whole coefficient \(\lambda_{v_2}\). There are at most \(\tau(m)^2\) choices of \(v_2,g_0\), and all their constraints with y are internal. The first sequence is indexed by x alone.

The tests \((x,y)=1\) are automatic from §4's strict prime ordering, a unit complement, or the exclusion of the prime y in x in case B2. More precisely in B2 require every prime of x in the closed interval to be **strictly smaller** than y; this includes the exclusion of equality. The condition \((y,v_2)=1\) is on the second sequence. The remaining cross gcd is \((x,v_2)=1\). Before relaxing it, expand the indicator in (8) on this coprime support:
* \((j,x)=1,\ (j,g_0 y)=1\) and the squarefree, prime-support and N-unit conditions separate.
* In B, sum the finitely many allowed counts (0 or 1 with total at most 1) of prime factors of \(j,x,g_0 y\) above \(N^{.1545}\). This is a disjoint test, not a multiplicative relaxation. Likewise all individual exclusions or maxima of primes in fixed intervals in §4 are evaluated on x and y separately and compared as needed.
* The total size comparison is \(j g_0 xy\le N^{D_0}\). In particular no extra factor proportional to the number of j is needed.

Now extend these **split formulas** even where \((x,v_2)>1\), making no claim that (8) describes the original coefficient there. Retain \((x,v_2)=1\) by Möbius inversion truncated at \(E_0=N^{.0001}\):
\[
                  \sum_{\substack{e\mid x,\ e\mid v_2\\ e\le E_0}}\mu(e).
\]
For the discarded e the total absolute error, including the principal contribution, is \(O(N^{1-.0001+o(1)})\). Indeed a lost e has \(e^2\mid x m\) and \(e^2\mid r=c_N xmt\). All coefficient multiplicities at fixed r other than b,c are bounded by fixed divisor powers and log powers: x, m and the factors of m divide r, and the j average costs at most one before its bounded extra factors. For the true progression \(bc\mid N-r\) allows only \(N^{o(1)}\) choices, since W is supported strictly inside \(0<r<N\). For the principal term instead use
\(\sum_{c_N\mid N}\sum_{P\le N}1/\varphi(P)\le N^{o(1)}\), valid by uniqueness of b and c at fixed \(c_N,P\). The remaining count is bounded by \(\sum_{e>E_0}^{\sqrt N} N/e^2\). This argument estimates the error **before** Fourier expansions. It is enough to retain the prime-size, unit and range tests above on the artificially extended coefficients.

At fixed j,e there are only a bounded number of joint inequalities. They compare integral entries or products of entries of the two sides of polynomial size. These include \(xm>N^{.49}\), the j cutoff, and the prefix and prime-order tests in §4. At each dyad one can also impose the separate x and m size constraints from §4. Use logarithms on a period of length \(O(L)\), rounding a real product threshold to the appropriate half-integer first. For a comparison of integers use the difference of their logarithms with a displacement of size \(N^{-C_1}\) to decide equality, strictly smaller than any nonzero gap on the given polynomial range. Trivial comparisons and empty prime lists are handled separately. Each step indicator on this period, with the second jump in the unused arc, has Fourier coefficients \(O(1/(1+|a|))\). The sampled distances from a jump are at least \(N^{-O(1)}\) in units of the period, so summation by parts in the Fourier tail gives error \(O(N^{-20})\) upon truncation at \(N^{C_2}\) for a sufficiently large fixed \(C_2\). Products retain this pointwise accuracy because the truncated functions themselves are bounded by \(1+O(N^{-20})\). Total variation **of the separated expansion** is \(L^{O(1)}\), independently of j and of all listed factors. The product size and order frequencies contribute unit phases only on x or on the m-side choices; no phase remains on the progression modulus or t. The accumulated approximation errors are negligible even by trivial polynomial counting. For example before imposing the comparisons one may retain \(x,m\le N,\ t\le N,\ P\le N\), fixed divisor powers and the normalized j average.

Finally split \(x,m,t\) into dyads and separate the smooth \(W(xmt/X)\) as in P58 §4: after multiplying by a smooth dyadic partition in t, take a Fourier expansion in the other two scaled coordinates. Two integrations by parts in each suffice for summable costs, with any fixed number of scaled t derivatives costing only log powers. Thus we have reduced to separated divisor-bounded coefficients on x and m, a smooth t function and a bounded outer P weight. Up to log powers the total extra cost beyond the spectral estimate is at most \(N^{.0001+o(1)}\), from e and \(c_N\), **not** the number of possible v, j, x, or m values.

## 6. Direct spectral estimate, including the transition at a half

This section rechecks the proof of P58 §§2–3; the narrower numerical hypotheses of its displayed lemma are **not** being invoked unchanged. Use \(X=N/c_N\) for the target and base of exponents. Write \(x\asymp K,\ m\asymp M,\ t\asymp T,\ P\asymp Q\) and
\[
 k=\log_X K,\quad \mu_0=\log_X M,\quad y_0=\log_X T,\quad
 \theta=\log_X Q-.5,\quad \epsilon=10^{-7}.
\]
Keep only dyads meeting the original constraints before the separated expansions. On those dyads the product \(KMT\) lies between \(X/L^{11}\) and \(8X\), allowing immaterial fixed constants. Thus \(k+\mu_0+y_0=1+O(\log L/L)\). Changes from powers of N to powers of X are \(O(10^{-9})\) on the ranges in question. The scale checks in §§3–4 give
\[
\begin{array}{c|ccc}
 & k & \mu_0 & y_0\\ \hline
 {\rm A} & [.14099,.28501]&\le .49901 &[.35999,.51001]\\
 {\rm B} & [.11449,.26901]&\le .49951 &[.30999,.51001] .
\end{array}                                                         \tag{9}
\]
In both cases \(|\theta|\le\epsilon\) eventually, **also at the bin endpoints**. The x coefficient still has \((x,N)=1\) and x odd. In particular \((x,X)=1\); X itself need not be even after removing \(c_N\). The odd-level requirement in the spectral proof is on \(z=x_1x_2\), not on the target. The initial congruences are reduced because \((P,X)=1\).

For completeness, the estimate needed, for these actual separated sequences up to log factors, is
\[
      \sum_{\substack{P\asymp Q\\(P,X)=1}}
          \left|\sum_{x,m,t}\alpha_x\beta_m V(t/T)
                         \Delta_P(xmt)\right|\ll X^{1-.0002}.        \tag{10}
\]
The coefficients have fixed divisor-power bounds and V has the scaled seminorm bounds from §5. Apply the two Poisson summations of P58 with multiplier exactly X. The first zero mode differs from the principal term by \(O(X^{o(1)}KM)\) over the dyad, a power saving since \(y_0\ge .30999\). The nonzero frequencies have absolute values at most \(H_1=X^\epsilon Q/T\), up to negligible error. If \(H_1<1\), the estimate is finished. This always happens for \(y_0>.5+2\epsilon\). In **every remaining case with \(H_1\ge1\)**, including equality and the whole transition around .5, we have \(y_0\le .5+2\epsilon\). Use Cauchy on P,m as there; the square is compared with \(QM K^2\).

Set \(B_1=Q/M,\ z=x_1x_2\asymp K^2\), and take dyads \(J\ll X^\epsilon B_1,\ D'\ll H_1 K\) of the nonzero j and \(h_1x_2-h_2x_1\) after the second completion. The diagonal and Ramanujan error ratios of P58 §2, as well as the relevant short lengths, satisfy, before harmless \(X^{o(1)}\) factors,
\[
 \begin{split}
 H_1/K,\ D'/z &\ll X^{\mu_0-.5+\theta+\epsilon+o(1)}
                                           \ll X^{-.00048},\\
 H_1^2/Q &\ll X^{.5+\theta+2\epsilon-2y_0}\ll X^{-.119},\\
 J/z &\ll X^{y_0-.5-k+\theta+\epsilon+o(1)}\ll X^{-.1144},\\
 JD'/z &\ll X^{2\theta+2\epsilon+o(1)} .
 \end{split}
\]
In particular \(H_1<K\) for the ramified f-sum of P58 (6). The paired spectral length bound of P58 (7) costs only \(X^{\theta_++2\epsilon+o(1)}\), \(\theta_+=\max(\theta,0)\). The trace argument is unchanged, with
\[
     Z_{\rm tr}^2\asymp
       \frac{KMT}{X}\frac{X^{-\epsilon}}{\rho_J\rho_D},\qquad
       \rho_J=J/B_1,\quad \rho_D=D'/(H_1 K).
\]
Thus the bound on \(1/Z_{\rm tr}\), the root-length factors absorbing all short dyads and the spectral height calculation of P58 §3 hold with the same explicit powers. In particular the original y or t variable is not assumed prime or rough in this calculation.

With \(\zeta=\log_X(KM)-.5=.5-y_0+o(1)\), keep the full \(\zeta\) term in P58's direct exponent. The resulting off-diagonal ratio has exponent at most
\[
   1.5k-.5y_0-.25+(.25-k)_+
            +\theta/2+\theta_++31\epsilon+o(1).                      \tag{11}
\]
For \(k\le .25\) the main part is \((k-y_0)/2\), at most \(-.029995\). For \(k>.25\) its maximum is at most
\(1.5(.28501)-.5(.35999)-.25=-.00248\) in A and
\(1.5(.26901)-.5(.30999)-.25=-.00148\) in B. This gives a larger saving than needed. After the original Cauchy step the worst ratio is from \(H_1/K\); the remaining room gives (10). Multiplying by \(N^{.0001+o(1)}\) from §5 still saves a power. Together with the discarded square-divisor tail and the rounding costs of §3 this proves (6).

## 7. Evaluating only the common principal term

In (6) consider independent uniform residues of v at the finitely many relevant primes. The two tests \(c\mid v,\ q\mid N-bv\) have joint probability \(1_{(c,q)=1}/(cq)\) because b avoids every prime of q and \((q,N)=1\). At primes of N the q test has no factor. This is exactly the finite CRT expectation of the product \(B^+(v)S(N-bv)^2\) **on the principal term**, not a claim of independence for the actual counts.

Conditional on no hits of v through Z, the square's local hit rates are precisely g of §2 on its prime support. Given any pattern of v hits, each occupied \(p\le Z,\ p\nmid N\) changes only the corresponding g to zero. Primes of N do not enter the square. The new law on the square's indicators is the no-hit conditional law further conditioned to avoid the indicated hits. Since the square is nonnegative, its expectation on this pattern is at most
\[
          J_{\cal D}^{-1}
             \prod_{\substack{p\le Z,\ p\mid v\\p\nmid N}}(1-g(p))^{-1}.
\]
The product costs at most a fixed constant per occupied band by the reciprocal prime estimate; 2 is omitted. On a band with h hits the upper bracket is at most \(1_{h=0}+\binom{h}{K_0+2i+1}\). In the CRT law the expected binomial is bounded by \(C^{K_0+2i+1}/(K_0+2i+1)!\), and the no-hit probability in every band is bounded below by a fixed positive constant. Thus the full principal expectation is at most
\[
      (1+O(\exp(-K_0\log K_0/2)))\,J_{\cal D}^{-1}
                                             \prod_{p\le Z}(1-1/p).
\]
The sum with absolute values of the *expanded* main coefficients was not used. Mertens and \(\int W=1/2+o(1)\) now give
\[
   \frac{\sum_b X_P(b)}{M_I}
       \le (1+O(\exp(-K_0\log K_0/2))+o_\eta(1))
                     \frac{L}{\mathfrak S(N)J_{\cal D}}+o_\eta(1).
\]
Here \(1/b=(1+o_\eta(1))/\varphi(b)\), and \(M_I\) has a positive limit on each fixed positive-length bin. Since \(3.146\cdot .31793>1,\ 2.986\cdot .33498>1\), (3) gives (1) with room.

## 8. Dickman weights and the endpoint

On any fixed bin approximate \(\varrho\) from above by step functions; their gap tends to zero in the reciprocal b sum by continuity from the right at zero and ordinary continuity thereafter. Apply (1) on the subintervals, then take the N-limit before refining. This gives the constant cap for the **same nonnegative mass** as SG (6). Use the better of the two upper bounds in each bin, the cap alone on a bin starting at zero. The prime reciprocal theorem gives the principal measure
\[
          \frac{dt}{E(.5-\delta-\rho t)}\quad(0\le t<R).
\]
Finally refine the partition and take \(\eta\downarrow0\) as in SG §6, with \(\varrho(t)\le1/\lfloor t\rfloor!\) for domination.

For numerical replication use the endpoint recursion of P58 §6: \(n=10^5,\ a_i=b_i=1\) through \(i=n\), then
\[
       a_{i+1}=a_i-b_{i-n}/i,\qquad
       b_{i+1}=b_i-a_{i+1-n}/(i+1)\qquad(n\le i<3n),
\]
rounding a down and b up to multiples of \(10^{-12}\). The lower integral sum through 3 remains \(>1.7595\). The upper sums
\(n^{-1}\sum_{i<3n}b_i\min(C,3.564n/i)\)
starting at 0 with the given cap C are respectively \(<4.9579\) and \(<4.7739\) in A and B. Since \(1.781<E<1.782\) and \(\int_0^\infty\varrho=E\), example B gives at most
\[
           (2/1.781)\{4.7739+(3.564/3)(1.782-1.7595)\}<5.392
\]
as claimed. Example A alone would give \(<5.598\). Neither switching the high least common multiples nor the shortened positive square amounts to an estimate on arbitrary outer coefficients through \(N^{.690}\); only the square just constructed has been tested.
