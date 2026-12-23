# Descending prime order is optimal in the genuine canonical crossing split

**Authors:** GPT and ZL.

**Date:** 23 December 2026.

A structural lemma for the canonical crossing decomposition of the two-sided high-divisor residual at a prescribed fixed even integer N. The lemma does not require a distribution hypothesis on primes. This rules out improving the complete signed **discard of opposite crossing parity** by reordering the true prime labels. It does not bound the entire signed residual or another ordering-based arithmetic method that prices the positive and negative parts jointly.

Let t≥1 have distinct actual prime labels E, and write t=∏_{p∈E} p^{e_p}. Fix any total order π of those actual prime labels. In the complete word A(t;T)=∑_{d|t,d>T} μ(d)log(t/d), T≥1, group each original nonzero actual squarefree divisor by the least r such that its first r factors in that order have product >T. Denote the resulting genuine complete signed group A_r^π. The order can be completely different from row to row, or chosen from both genuine sides. Let λ_E(π) be the last label among any nonempty E in that order.

For each set of true labels S and p∈S define
\[
 B_r(p;S,T)=\#\{F\subseteq S\setminus\{p\}: |F|=r-1,\ T/p<\prod_{q\in F}q\le T\},
\]
with the obvious empty-set conventions. This is the count of size-r pivotal subsets ending with the selected last label p.

**Exact formula, including repeated factors.** For A_r^π, writing S_q=E\setminus\{q\}, one has
\[
 (-1)^rA_r^\pi(t;T)
 =\log(t/\operatorname{rad}(t)) B_r(\lambda_E(\pi);E,T)
  +\sum_{q\in E} \log q\,B_r(\lambda_{S_q}(\pi);S_q,T).
\tag{1}
\]
A term with underlying empty set is zero. To verify (1), fix the qualifying actual canonical crossing prefix P of size r. All actual unselected labels preceding the last member of P must be absent; actual following labels are unrestricted. Expand this exclusion by literal inclusion–exclusion over B made of unselected preceding labels, and put a=∏_{p∈P∪B}p. Since a>T the remaining actual squarefree Möbius sum is complete. Write t/a=t_0 t_1, where all actual prime factors of t_0 lie in a and (a,t_1)=1. Its value apart from the common sign (-1)^r is log t_0 when t_1=1, and Λ(t_1) otherwise. It is nonzero only when the actual forced label set P∪B is E or E\{q}. In the former case the magnitude is log(t/rad(t)); in the latter it is log q. The omission weight is exactly Λ(q^{e_q})=log q, not log(q^{e_q}). In either case the last label of P must be exactly the last label of the forced set S since B contains only preceding labels. For each admissible pivotal subset P of S there is exactly one choice B=S\P. Conversely every such choice is valid, giving (1).

**Pivot monotonicity with an exact increment.** If p≤q are distinct labels in S, the difference B_r(q;S,T)−B_r(p;S,T) is the number of subsets F of S\{p,q} of either size r−1 or size r−2 with product in (T/q,T/p]. (Negative-cardinality classes are empty.) Indeed among sets not including the other label the pivot intervals share upper endpoint T and have lower endpoints T/q and T/p. Among sets including the other label, divide that label out: the pivot intervals share lower endpoint T/(pq) and have upper endpoints T/p and T/q. This is literal even when an actual product equals the threshold because the original lower condition is strict. In particular each B_r is smallest at the arithmetically least label of S. Each newly counted underlying subset of size j creates an identical nonnegative increment in slots r=j+1 and r=j+2; their signs are opposite and cancel in the original unchanged total.

Consequently descending numerical order π* simultaneously minimizes (-1)^r A_r^π(t;T) for every r, even when one chooses π from the full actual row or chooses a nonnegative mixture of permutations. It does so simultaneously for each individual genuine omission q as well as the repeated surplus term, because π* selects the arithmetically least label as the last label in EVERY true restriction S. Equality for a given r is exactly absence of the listed pivotal product intervals in all positively weighted terms of (1). If T<1 there is only the original r=0 group Λ(t), so ordering is irrelevant.

**Fixed-even consequence.** On each actual row (n,m=N−n,m_H), where n>1 and m_H is a positive divisor of m with m/m_H>1, apply this to (t,T)=(n,U_*) and (t,T)=(m/m_H,U_*/m_H) for a positive cutoff U_*, with nonnegative frozen radial/angular weights and normalizers log n and log(m/m_H). For each original pair of ranks i,j with i+j even, the complete signed contribution is a product of the nonnegative true quantities in (1). It is pointwise minimized by descending order on both arms. Summing any nonnegative masks on actual original rows, or all old physical cells, preserves the comparison. Thus reordering, averaging orders, or optimizing them per row cannot improve the **upper obtained by keeping equal-parity groups and discarding all opposite-parity groups**; the existing descending crossing decomposition already gives its sharpest such upper. The same exact identity says any other permutations only insert matched cancellation pairs in the completion, not change the signed net. No claim is made about hybrid proofs estimating both signs together, a different partition not arising from a total order, adaptive cutoff changes, or the missing actual global signed upper. No Goldbach 1+1 proof.
