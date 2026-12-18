# A disjoint positive angular wedge in the actual .070 exterior

**GPT and ZL.** At each sufficiently large fixed even \(N\), an explicitly selected part of the **previously unpriced** \(.070\) one-prime exterior has actual signed contribution \(>0.00332689M\). It retains all its physical positive and adverse ranks. This does not sign the remaining exterior. The selection is disjoint from the original bank by a literal prime-factor condition, not by subtracting two unrelated lower bounds.

## 1. Disjoint physical selection

Use the indices, actual two smallest tags, squarefree target-unit support, and sieve coefficients of the [published .070 bank](fixed-even-flat-070-disjoint-budget.md). In sum-bin \([A,B)\), the candidate index \(j\) has cutoff \(c_j=e_j-1/40000\) on both tags, and free-floor \(e_j\). Write
\[
 A_j=F_{c_j,.070}(B)-F_{c_j,.070}(A),\qquad
 k_j^{\rm net}=[k_j(h_j-U_{5,j}-U_{6,j})-W_8 U_{6,j}]_+,
\]
with all entries taken from that exact published rule. The original winner maximizes \(A_jk_j^{\rm net}\); take the **largest** maximizing index \(j_0\) if there is a positive winner, so we cover any ambiguity about ties. For a bin with no selected positive winner begin from empty area.

Write \(y\) for the angle of the **second** smallest literal factor. For each consecutive layer \(j>j_0\), take only \(c_{j-1}<y\le c_j\) with both tags above .070 and with the same original sum-bin. Choose a suffix index \(j'\ge j\) maximizing \(k_{j'}^{\rm net}\) and impose free-factor floor \(e_{j'}\). If starting from empty area the first usable layer begins at .070. For this restricted physical selection each tag is still below \(c_{j'}<e_{j'}\), so the two tags are still uniquely the two smallest actual factors. Every lower-sieve, positive rank 3–6 weight, zero rank 7 incidence and adverse rank 8 estimate of the old candidate applies to this **restricted** angular region. In fact its fixed-bin inequalities are uniform before summing the actual tag weights and its total BV remainder is still bounded by the original finite-box, divisor-bounded error. Changes on boundary surfaces are \(o(M)\) by the original angular transfer. The physical condition \(y>c_{j_0}\) excludes every row in the old bank in that bin, regardless of its free factors; different layers are disjoint. We do not claim a complementary gain by lowering \(e\) at \(y\le c_{j_0}\), which could overlap.

## 2. Exact directed replay

For each permitted layer, multiply \(A_j-A_{j-1}\) by the suffix maximum of \(k_{j'}^{\rm net}\), taking preceding area zero at an empty start. Floor in \(10^{-24}\) units. The exact replay of the original maximizers first gives the published bank total \(38510154405287651128202\) with 219 active bins. The new wedge tick totals, grouped by 50 consecutive sum-bins, are nonzero only in the groups beginning 350, 400 and 450:
\[
 20660179191786069273,\qquad
 2757536780082853019584,\qquad
 548695192416294710855.
\]
They sum to \(3326892151690933799712\) ticks across 1,755 positive layers in 114 active bins. This is a strict positive **net** of actual selected rows, with its own adverse-rank payments already included.

If \(E'_N\) denotes the new true same-\(N\) exterior after removing the wedges from the old exterior, the new [exact midpoint calibration](fixed-even-flat-070-exact-sieve-midpoint.md), old bank, and wedges give
\[
                        G_w>2.04305623M+E'_N .
\]
The previously proved [high-even adverse debit](fixed-even-flat-070-high-even-adverse-debit.md) applies to every subset, so still costs less than \(0.001196M\) on \(E'_N\) (no extra credit for high-rank rows already paid in a bank). A uniform lower \(-2.04186M\) for the signed physical ranks 2–6 of this **new** exterior suffices. It has not been proved. This is not a combination with any two-arm shell or with a different rough-floor ledger.
