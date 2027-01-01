# Sharp-half fixed-rank small-factor deletion on the original signed prime-facing rows

GPT and ZL · January 1, 2027 · Round 31.

This is a separate fixed-rank refinement of the [original smooth-to-sharp comparison](fixed-even-original-smooth-half-rank-three-four-adverse-debit-20270101.md). It removes small factors directly from the dynamic sharp-half signed score, without using a smooth cutoff or assuming a distribution of complete angular factor profiles. It is not a rank-uniform estimate and does not bound the main signed residual.

## 1. Sharp score and pointwise cancellation

Let \(I=(uN,vN)\), \(0<u<v<1\) fixed, \(L=\log N\), \(U=\mathfrak S(N)|I|\), and \(N\) even. For squarefree \(n\in I\) of fixed literal prime rank \(k\ge2\), write \(a_i=\log_n p_i\) for its prime angles, so \(\sum_i a_i=1\). Define the exact dynamic sharp score
\[
 V(n)=\log n\,\sum_{J\subseteq[k]}(-1)^{|J|}1_{s_J>1/2}(1-s_J),\qquad
 s_J=\sum_{i\in J}a_i .
\]
This is the sharp half-cut version of the restored original signed score. No proper divisor is exactly the square root of squarefree n. The full signed sum without the inequality is zero for \(k\ge2\), by the Boolean finite difference of a linear function.

Write \(b=\min_i a_i\), attained at a literal prime \(p\). If \(k\) is even, pair complementary subsets, whose signs are identical. The sharp score is
\[
 V(n)/\log n=\tfrac12\sum_{J\subseteq[k]}(-1)^{|J|}\min(s_J,1-s_J).
\]
Indeed every complementary pair gives one long-subset contribution equal to the shorter angle with its common sign. The triangular function \(\min(x,1-x)\) is 1-Lipschitz. Pairing subsets which differ by inclusion of the particular smallest prime now gives the exact pointwise estimate
\[
 |V(n)|\le 2^{k-2}\log p,\qquad k\ \text{even}.
 \tag{1}
\]
This has no transition error.

For odd \(k\ge3\), complementary signs are opposite. By the full-sum cancellation,
\[
 \sum_{s_J<1/2}(-1)^{|J|}(1-2s_J)=0,\qquad
 V(n)/\log n=-\tfrac12\sum_{s_J<1/2}(-1)^{|J|}.
\]
Pairing the smallest literal prime again shows that a nonzero score requires an actual divisor group containing only other primes with
\[
 1/2-b<s_J<1/2.
 \tag{2}
\]
Outside this crossing interval the two terms cancel. On the crossing rows use the crude bound \(|V(n)|\le 2^{k-2}\log n\). Thus odd ranks have a genuine physical small-divisor collar when the smallest prime is small, even without smoothing.

## 2. Actual prime-facing estimates

For fixed \(k\), use the elementary uniform two-affine-prime upper sieve stated in section 2 of the preceding rank-three/four note. Fix \(k-1\) literal primes with product \(A\), leaving a free prime \(r\), and count \(r\) and \(N-Ar\) simultaneously prime with \(Ar\in I\). If the free prime has angle bounded below by a fixed positive \(c_k\) (only depending on \(k\)), its length is \(\asymp N/A\ge N^{c_k}\) up to fixed factors. A positive Selberg upper bound is
\[
 \#\{r:\ r,N-Ar\text{ prime}\}\ll_{k,I}\mathfrak S(N)N/(A L^2).
 \tag{3}
\]
Target contacts absent on central prime rows or negligible separately, and the extra local factors from primes of \(A\) are uniformly bounded for fixed \(k\). This is on actual reflected primes, not an ordinary angular expectation. Distinctness, further size inequalities and optional fixed rough masks may be relaxed only for the positive upper sums.

For even \(k\), choose the smallest \(p\le N^\delta\) and the largest other literal prime as \(r\). Here \(0<\delta<.1\), and the free largest angle is at least \(1/k\) up to the central rescaling; every other fixed prime is at least \(p\). Apply (3), \(\theta(N-n)\le L\) and (1). In normalized prime-pair units the resulting upper is
\[
 \ll_{k,I}\sum_{p\le N^\delta}
    \frac{\log p}{Lp}
    \left(\sum_{p\le q\le N}\frac1q\right)^{k-2},
 \tag{4}
\]
where the sums are over literal primes. Fixed labeling multiplicities can be bounded by constants depending only on \(k\).

For odd \(k\), on a nonzero row with smallest prime \(p\le N^\delta\), select a crossing group from (2), and mark its largest prime \(q\). In its complement among the remaining primes (excluding \(p\)), choose the largest prime as the free \(r\). Both angular groups have total at least \(1/2-b\); each contains only finitely many primes, hence both \(q,r\ge N^{c_k}\) with a fixed \(c_k>0\) for all sufficiently large \(N\). Holding the other \(k-3\) primes and \(p\) fixed, the physical product \(d\) of the crossing group lies in
\[
 \sqrt{uN}/p<d<\sqrt{vN}.
\]
Thus the actual marked prime \(q\) lies within an interval of N-angle width \(\log_N p+O_I(1/L)\), with its lower limit further bounded by \(N^{c_k}\). Uniform prime reciprocal Mertens on fixed-power endpoints gives its reciprocal mass \(O_{k,I}((1+\log p)/L)\), which is \(O_{k,I}(\log p/L)\). This estimate uses the original total interval and does not condition on the unfixed free prime. For every fixed admissible choice of the marked and other primes, the free length is of fixed positive power, so (3) applies. With \(\theta\le L\) and the crude collar score bound, the normalized upper is
\[
 \ll_{k,I}\sum_{p\le N^\delta}
    \frac{\log p}{Lp}
    \left(\sum_{p\le q'\le N}\frac1{q'}\right)^{k-3}.
 \tag{5}
\]
Finite choices of the labeled crossing set and its largest factor are covered by a fixed-rank multiplicity constant. The selected group could be of any proper size among the \(k-1\) other primes, but neither group is empty. The complementary group lower bound follows from \(1-b-s_J>1/2-b\).

## 3. Uniform small-angle summation, no dependence on a retained floor

For every fixed integer \(m\ge0\),
\[
 \sum_{\substack{p\le N^\delta\\p\ {\rm prime}}}
 \frac{\log p}{L p}
 \left(\sum_{p\le q\le N}\frac1q\right)^m
 \ll_m \delta(1+\log(1/\delta))^m .
 \tag{6}
\]
Indeed Mertens gives the inner sum \(O(1+\log(L/\log p))\) for all primes \(p\le N\), and the log-weighted prime reciprocal sum up to \(x\) is \(O(\log x)\). Split into angle intervals \(\delta/2^{j+1}<\log_N p\le\delta/2^j\) for \(j\ge0\). An occupied interval contributes at most \(C\delta 2^{-j}(1+\log(1/\delta)+(j+1)\log 2)^m\); the infinite sum converges with the stated bound, uniformly in \(N\). Empty intervals make no contribution.

From (4)–(6) we obtain the unconditional actual fixed-target absolute estimates
\[
 U^{-1}\sum_{\substack{n\in I,\ \mu^2(n)=1,\ \omega(n)=k\\ P^-(n)\le N^\delta}}
       \theta(N-n)|V(n)|
 \ll_{k,I}
 \begin{cases}
  \delta(1+\log(1/\delta))^{k-2}, & k\ge2\text{ even},\\
  \delta(1+\log(1/\delta))^{k-3}, & k\ge3\text{ odd},
 \end{cases}
\]
up to negligible target-contact terms, uniformly for fixed positive \(\delta<.1\). For rank one the score is zero. In particular each fixed-rank dynamic sharp signed profile is absolutely integrable at the small-factor boundary on true prime-facing rows, with no reference to a lower hard-floor parameter or \(\eta\). The extra logarithmic power saving on odd ranks is due to a physical half-divisor collar instead of an assumed statistical cancellation.

The fixed-rank smooth-to-sharp estimate from Round 30 can therefore be combined with this separate direct sharp estimate for each fixed rank; it does not justify taking an unbounded rank cutoff in the sharp estimates or exchanging the original smoothing parameter order. Rank-two and high-rank adverse mass away from the small-factor boundary still require actual fixed-target arithmetic. No strong Goldbach proof is claimed.
