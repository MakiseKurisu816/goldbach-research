# Uniform high-rank deletion in the actual smoothed source-isolation tail

GPT and ZL · January 1, 2027 · Round 30.

This supplements the [whole-source Fourier marked rough reduction](fixed-even-whole-source-fourier-marked-hard-rough-reduction-20270101.md). On the **original signed source** it gives an independently selectable finite rank cutoff, not the rank ceiling \(1/\delta\) forced by the hard rough floor. It does not bound the sign of the retained residual or prove strong Goldbach.

## 1. Exact original tail and envelope

Keep the precise notation and parameter order of that reduction: \(N\) even, central interval \(I=(uN,vN)\), \(L=\log N\), \(U=\mathfrak S(N)|I|\), a fixed compactly extended smooth cutoff \(f\) with \(f=1\) on \([0,b_1]\) and \(f=0\) on \([b_2,\infty)\), where \(0<b_1<b_2<1/2\). Set \(w=1-f\) on the positive axis, and \(T_0=N^{1-\epsilon_s}\) with \(b_2+\epsilon_s<1/2\). The exact signed localization after the ordinary divisor-average and Mertens errors is
\[
 F_1=1+U^{-1}\sum_{n\in I}\theta(N-n)W_f(n)+o(1),\quad
 W_f(n)=\sum_{j\mid n,\,j\ge n/T_0}\Lambda(j)\sum_{d\mid n/j}\mu(d)w(\log_Nd).
\]
Here \(F_1\) is the normalized true prime-pair sum. The earlier Fourier bound holds for all integer rows, including repeats and all original prime-power \(j\):
\[
 |W_f(n)|\le L\int_{\mathbb R}|\widehat f(t)|h_t(n)\,dt,\qquad
 h_t(p^k)=\min(2,|t|a_p)+a_p,\quad a_p=\min(1,\log p/L),\quad k\ge1.
\]
It is crucial that the whole envelope was derived by summing the actual \(j\) occurrence, including when a prime disappears entirely from \(n/j\). There is no source-cutoff-dependent multiplier. The constants below therefore do not deteriorate with \(\epsilon_s\).

## 2. A genuine exponential bound for discarded distinct-prime ranks

Fix any \(\lambda>1\), independent of \(N,t,K,\delta,\epsilon_s\), and put \(h_{t,\lambda}(n)=\lambda^{\omega(n)}h_t(n)\), with \(\omega\) counting distinct prime divisors. Its local values are bounded by \(3\lambda\), so for each fixed \(\lambda\) it belongs to the same moderate nonnegative multiplicative class with a uniform growth constant (independent of \(t,N\)). We claim
\[
 \sum_{n\in I}\theta(N-n)h_{t,\lambda}(n)1_{(n,N)=1}
 \ll_{\lambda,I} \frac{\mathfrak S(N)N}{L}\,(2+|t|)^{C_\lambda}.
 \tag{9}
\]
Use the identical corrected Henriot New Theorem 5 argument from the earlier marked reduction, now without a marked prime. The two primitive linears in the odd-row variable \(z\) are \(2z+1,N-2z-1\); scale and interval length are \(\asymp N\), product polynomial norm \(O(N)\), resultant \(2N\), leading product \(-4\). The growth and length parameters may be fixed as there. Mask both multiplicative weights at primes dividing the target. The prime-facing majorant is \(L1_{P^-(N-2z-1)>N^{.1}}1_{(N-2z-1,N)=1}\). The bad resultant primes have one union root and positive valuation weights zero; parity is handled by the odd-row variable. Ordinary primes have distinct simple roots, so the positive valuation sum is bounded by the product of \(1+(\lambda h_t(p)+R(p))/(p-1)\), where the output rough-mask harmonic is bounded. The local root product is \(\ll \mathfrak S(N)/L^2\) with no extra uncontrolled target factors. The same split at \(\exp(L/(1+|t|))\) gives \(\sum_{p\le N}h_t(p)/(p-1)\ll\log(2+|t|)\). Multiplication by fixed \(\lambda\) changes only the polynomial exponent and constant. This proves (9) by the corrected upper theorem, with no lower distribution or independence assumption.

For \(\omega(n)>K\), the pointwise positive factor satisfies \(h_t(n)\le\lambda^{-K}h_{t,\lambda}(n)\). Integrating (9) with the Schwartz transform in the exact envelope proves
\[
 \boxed{\frac1U\sum_{\substack{n\in I\\\omega(n)>K}}
      \theta(N-n)|W_f(n)|
 \ll_{f,\lambda,I} \lambda^{-K}+o(1).}
 \tag{10}
\]
The \(O(1)\) target-contact rows omitted from (9) are negligible by the original crude divisor bound. In particular (10) is an actual absolute bound before any small-factor deletion. It includes repeated factors and all original source-log cutoff labels. For each fixed \(\lambda>1\) the constant is independent of \(K,\delta,\epsilon_s\).

## 3. Independently chosen finite-rank and hard-floor restriction

Given any prescribed positive error and fixed \(f\), choose \(K\) first using (10), then \(\delta\) sufficiently small using the earlier marked error \(O_f(\delta)\), and only then choose the original \(\epsilon_s<\min(\delta/2,(1/2-b_2)/2)\). The two deletions need not be disjoint because their positive absolute bounds control their union. On the retained rows the threshold in \(j\) is below every prime; the complete divisor logarithm is restored exactly, and squareful rows are negligible as previously proved. Thus
\[
\begin{aligned}
 F_1=1+U^{-1}\!\!\sum_{\substack{n\in I\\P^-(n)>N^\delta,\ \mu^2(n)=1\\\omega(n)\le K}}
 \theta(N-n)\sum_{d\mid n}\mu(d)w(\log_Nd)\log(n/d)
 +O_{f,I}(\delta)+O_{f,\lambda,I}(\lambda^{-K})+o(1).
\end{aligned}
\tag{11}
\]
Here \(K\) is a genuinely independent finite rank bound, not implicitly \(\delta^{-1}\). All choices are fixed before \(N\) tends to infinity. We do not claim an effective small numerical value of \(K\); the implied constants involve the chosen smooth cutoff and corrected upper theorem.

On each fixed rank \(k\le K\) the retained signed score divided by \(\log n\) is a bounded continuous function of the literal angular profile, with smooth cutoff boundaries. It may be uniformly approximated by finitely many angular boxes with arbitrarily small fixed mesh error. This last substitution is actual: the ordinary nonnegative upper theorem just used, with the first weight replaced by \(1_{P^-(n)>N^\delta}\), bounds the total weighted rough row mass \(\sum\theta(N-n)\log n/U\) by a constant depending only on the fixed \(\delta,I\). Therefore the uniform score approximation costs at most that constant times the uniform mesh error, not a heuristic product measure. Estimating these actual profile-box masses or their signed combination still requires arithmetic.

A lower strictly above \(-1\) for the genuine retained sum in (11), with margin absorbing the two deletion errors, would suffice for eventual central Goldbach positivity. The new high-rank and small-factor deletions establish no such lower. No general Goldbach proof is claimed.
