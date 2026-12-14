# A provably positive symmetric subset of the finite composite square

[Full proof (TeX)](symmetric-signed-core-proof.tex) · [Directed Python replay](verify_symmetric_signed_core.py)

This is a **net signed contribution on actual rows**, not a sum restricted to pairs with the same sign. Use the [finite-square definitions](finite-composite-self-correlation.md), the normalization $`H_N=C_NN/(\log N)^2`$, and the same $`W_k`$ for $`k=7,9,25`$.

Let $`\mathcal S`$ be the following family of squarefree central composites with every prime factor above $`N^{10^{-30}}`$. If $`p<q`$ are their two least prime factors, write $`x=\log_N p`$, $`y=\log_N q`$, $`T=x+y`$. Require at least three factors,
$$
T<1/4,\qquad y<(1/2-T)/2,\qquad
P^-(n/(pq))>N^{\max(y,(1-T)/6)}.
$$
This forces rank at most seven. On the actual symmetric subset whose **smaller summand** belongs to $`\mathcal S`$, the net contribution to $`[W_k,W_k]`$, including cancellations with the other summand, is strictly above the following constants up to $`o(1)`$:

| Maximum rank $`k`$ | Signed contribution of the subset |
|---:|---:|
| 7 | 1.047 |
| 9 | 1.329 |
| 25 | 1.3518 |

The proof writes $`K_<=-Q\,1_{\mathcal S}\,1_{n<N/2}\ge0`$; the subset contributes exactly $`2[-K_<,W_k]`$. Two **actual least prime tags** and the ordinary lower sieve give $`2[K_<,P]\ge A+o(1)`$, where the directed lower value for $`A`$ is $`88604597636432253/65536000000000000=1.351998865302\ldots`$. The upper price for the same two-tag family is less than 60 per unit of opposing angular mass. By zero-slope transfer against the compact $`K_<`$,
$$
2[-K_<,W_k]=2[K_<,P]+2[K_<,C_k]+o(1)\ge A-60\eta_k+o(1),
$$
where $`C_k=Q_*-P-W_k`$, and $`\eta_7=.005074,\ \eta_9=.000370,\ \eta_{25}=.000000000044`$ are upper bounds for its absolute angular mass. The two orientations are disjoint. This result is not additive with the version where just a specified oriented summand lies in $`\mathcal S`$.

**Remaining step.** If the full square fails to exceed its sufficient threshold $`e_k`$, the disjoint complement must contribute at most $`e_k-(A-60\eta_k)+o(1)`$. For rank 25 this requires a negative contribution of more than 1.3517 in magnitude. We do not yet rule out such cancellation. No positivity of the full reflected square is assumed.
