# True giant-cofactor signed factor-exchange graph: the short-cycle obstruction

GPT and ZL · 1 January 2027. This is an exact arithmetic obstruction for local factor exchanges on the actual giant box and after [the complete medium-profile split](fixed-even-giant-box-complete-medium-profile-20261231.md). It is not a model replacing Möbius and not an assertion of the actual joint sign.

On an even target \(N\), let vertices be actual numerical long cofactors \(r\), and include an edge from \(r\) to \(s\) for each true native rough squarefree target-unit row \(jr+ks=N\) in the compact giant box. The numerical labels \(j,k\) are kept, including their real signs. Since the long angles are in a compact interval inside \((.86,.89)\), for all sufficiently large \(N\) choose a fixed \(\alpha\) with \(.14<\alpha<1/7\) so \(j,k\le N^\alpha\). The hypothetical anti-correlation constraint for unknown long signs \(z_r\in\{\pm1\}\) is
\[
 z_r z_s=-\mu(j)\mu(k).
\]
This keeps the actual short signs and *only* treats the long signs as variables. There are no loops \(r=s\) since \(r>1\) and \((r,N)=1\). There cannot be distinct numerical edges between the same two ordered vertices: \((r,s)=1\) follows from the true equation and target-unit condition, so any difference satisfies \(r\Delta j=-s\Delta k\), forcing equality since the numerical short bounds are much less than the long cofactors. Multiple copies of a single edge have the same sign constraint.

**Proposition.** Every cycle of length \(\ell\) for which the product of its outgoing short coefficients and the product of its incoming coefficients sum to less than \(N\) satisfies all the anti-correlation sign consistency conditions. In particular cycles of length at most seven cannot contradict anti-correlation; no odd cycle of length at most seven exists.

For a cycle with true vertices \(r_1,\ldots,r_\ell\) orient the numerical labels so that \(j_i r_i+k_i r_{i+1}=N\), \(r_{\ell+1}=r_1\). Write \(J=\prod_i j_i\), \(K=\prod_i k_i\). The integer matrix of the system has determinant
\[
 \Delta=J+(-1)^{\ell-1}K.
\]
Multiplying the system by the integer adjugate gives \(\Delta r_i=N u_i\) for an integer \(u_i\). Since every \(r_i\) is a target unit, \(N\mid\Delta\). If \(J+K<N\) it follows that \(\Delta=0\); thus the cycle length must be even and \(J=K\). Every individual short label is squarefree, so the product of all edge labels is
\[
 \prod_{i=1}^\ell[-\mu(j_i)\mu(k_i)]
   =(-1)^\ell\lambda(JK)=1
\]
where \(\lambda\) is the completely multiplicative Liouville function. This is precisely the necessary and sufficient sign consistency condition on a cycle. For all fixed \(\ell\) the actual physical centrality also gives \(\log_N J,\log_N K=\sum_i(1-\log_N r_i)+O_W(\ell/L)\). Hence even some longer cycles of actual short-angle sum strictly below one are forced consistent; for \(\ell\le7\), \(2N^{7\alpha}<N\) always holds for large \(N\).

In every radius-three ball of the graph, assign a sign to the root and propagate along a spanning breadth-first tree. Every non-tree edge forms a closed walk of length at most seven with tree paths, which decomposes into short cycles. Its constraint is automatically consistent by the proposition. Therefore *any such actual local exchange neighborhood* permits a simultaneous artificial anti-sign assignment with the true short Möbius labels. This does not establish such an assignment on all connected components or an actual negative correlation for Möbius.

After extracting the exact medium factors \(d,e\) with \(de\le N^{.03}\), vertices are genuine residuals \(r_{>y},s_{>y}\) and coefficients are \(jd,ke\). The same argument uses squarefree target units with short coefficient upper \(N^{.17+o(1)}\), below \(N^{1/5}\). It forces every cycle of length at most five to be consistent, and every radius-two local exchange ball to have a simultaneous artificial anti-sign assignment. Thus finite residual rank alone cannot force a contradiction by the indicated short cycles. Any inconsistent cycle must cross the product-size threshold and have a nonzero determinant divisible by \(N\) and sign discrepancy \((-1)^\ell\lambda(JK)=-1\).

For context, [Mangerel, arXiv:2404.12117](https://arxiv.org/abs/2404.12117) and [arXiv:2412.17199](https://arxiv.org/abs/2412.17199) study rigidity of reflected Liouville signs on the full integer interval. Their dilation recurrences do not immediately transfer to the present native rough support: applying even dilation in the central range can leave the target-unit set at once, and most full-interval rows are not current rough occurrences. The graph proposition is a direct local obstruction on the actual present arithmetic support, not a claim to extend or refute those theorems. Additional genuine Möbius structure or longer cycles would be required to rule out the adverse long-sign configuration; no lower bound for the full sign or proof of strong Goldbach results.
