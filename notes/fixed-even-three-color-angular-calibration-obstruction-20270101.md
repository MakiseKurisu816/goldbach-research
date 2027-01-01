# An exact limitation of up-to-three-color angular split identities

GPT and ZL — January 1, 2027, Round 46.

This is an algebraic obstruction for a specified linear calibration family, not an arithmetic counterexample to Goldbach, and not an impossibility theorem for other methods. Work with an idealized actual squarefree source prime-angle list α_i> .08 of total 1 (limiting central angular scale). Each true ordered split into j nonempty groups corresponds to a partition of the source's distinct prime labels. The R45 two-color and R46 three-color distribution identities allow independently specified numeric group-angle regions; no arbitrary rank profile may be inserted.

Suppose one tries to obtain the literal prime weight (1 for rank one, 0 for every composite rank) by a linear combination of one-, two-, and three-group angular kernels, together with single genuine prime occurrence kernels supported at angles <1/3. Kernels may vary arbitrarily with the listed group angles within their allowed domains. In the following pointwise calibration argument we allow *all* symmetric kernels on these domains, which is at least as flexible as any finite linear combination of independent dyadic-box identities. We also later note why the smaller actual multi-mark identities do not help at the balanced rank-four test profile.

Symmetrize each ordered kernel by averaging over permutations of its group slots. Since every label assignment is counted, this changes no total weight. Absorb the constant number of orderings into the resulting unordered nonempty partition weights. The proposed total weight becomes

  W(α)=A + sum_{unordered proper 2-partitions} f(x,y)
           + sum_{unordered proper 3-partitions} h(x,y,z)
           + sum_i g(α_i),

where x,y,z are the sums of angles of their groups, f and h are symmetric, g vanishes for α≥1/3, and A is a constant because the nonempty one-group sum is 1. Empty groups in an ordered split yield the corresponding lower-color term. The outer physical radial may be fixed at a common same-N coordinate; this argument treats a pointwise angular calibration at that coordinate, not a sign-dependent source mask. Assume W=1 for rank1 and W=0 on every admissible rank2 and rank3 profile.

Rank1: the other sums vanish, so A=1.

Rank2 (x,1−x) with both >.08: exactly one proper unordered two-partition and no three-partition. Therefore all accessible edge weights are fixed:

  f(x,1−x)=−1−g(x)−g(1−x).

For rank3 (x,y,z), all >.08 with x+y+z=1, exactly three proper two-partitions, each atom versus its complement, and one proper three-partition. Substitute the edge formula into W=0 to obtain

  h(x,y,z)=2+g(1−x)+g(1−y)+g(1−z).

These identities are forced on every accessible triple of group angles by the calibration at rank3 itself. If no complementary angle 1−x,1−y,1−z is <1/3 (equivalently no group exceeds 2/3), the triple weight is exactly 2 regardless of g.

Now take an open balanced rank4 region in which each actual α_i lies, for example, between .24 and .26, with sum 1. No two-factor sum is <1/3 and no group in a three-partition exceeds .52. The seven two-partitions consist of four singleton-vs-complement partitions (f=−1−g(α_i), since complement>.74) and three pair-vs-pair partitions (f=−1, since both>.48). The six three-partitions each merge one pair and keep the other two atoms separate; h=2 in each since all complements≥.48. Thus

  W = 1 − 7 − sum_i g(α_i) + 12 + sum_i g(α_i) = 6,

not zero. This obstruction occurs on a genuine positive-dimensional angular cell, not merely at the equal-angle seam. The actual extra ordered two-mark prime identities in smaller fixed bands <.16 and other identities whose support requires a nonempty source marked product <.25−fixed margin cannot change this conclusion on the entire balanced test cell; to exclude all such extra support use a sufficiently small collar of equal .25, or simply note the two-small-prime identities below .16 are identically zero there. At the exact equal .25 angular point a fixed-product cutoff below .25 is absent, but for a fixed positive cutoff margin the collar can be chosen nonempty. No claim is made if one possesses more general multi-marker identities on that balanced cell, or a nonlinear signed comparison.

In the special case g=0, every edge weight is −1 and every triple weight is 2, so for every rank k the pointwise total is

  1 − (2^k−2)/2 + (3^k−3·2^k+3)/3
   = 3 − 1.5·2^k + 3^{k−1}.

This is exactly the R46 three-moment calibration, not merely one arbitrary selection of coefficients. Adding any single-prime-<1/3 kernel cannot remove its residual weight 6 on the balanced rank-four cell. The next genuine task is therefore a fourth-color or high-rank/source-receiver coupled signed estimate, or a fundamentally different exact weight mechanism. This does not prove that strong Goldbach cannot be addressed by some other present or future mathematical technique.

## Stronger obstruction even with arbitrary actual short-divisor labels

Round 46's elementary one-free-coordinate Type I theorem extends true signed marker identities to any bounded weight g of a genuine short divisor a<sqrt n (including its entire internal prime-factor profile). Even granting the enlarged set of all such kernels, a universal linear calibration through balanced rank4 using only 1/2/3-color kernels is still impossible.

For a pointwise angular formulation let g(C) be an arbitrary symmetric function of the actual prime-angle list of a selected small subset C, depending only on that subset, not on omitted source labels. Absorb its empty-subset constant into A and take g(empty)=0. Write g_1(x) for one-prime subset and g_2(x,y) for two-prime subset. Use the same W formula, replacing last sum by sum over all genuinely small C (sum α_i<1/2). Assume W(rank1)=1, W=0 on all rank2 and rank3. Then rank2 forces

  f(x,1−x)=−1−g_1(min(x,1−x)).

If rank3 has no giant group (all <1/2), its only proper nonempty small subsets are singletons, so calibration again forces h=2. If rank3 has giant z=1−x−y>1/2, x,y<1/2, its small subsets are x, y and {x,y}. Its three f contributions total −3−g_1(x)−g_1(y)−g_1(x+y); short-divisor contributions are g_1(x)+g_1(y)+g_2(x,y). Therefore the forced triple value is

  h(x,y,z)=2+g_1(x+y)−g_2(x,y), when z>1/2.

Take four true prime angles near 1/4 (e.g. .24<α_i<.26), avoiding exact complementary half seams. All four singleton subsets are small; from each complementary pair of pair subsets exactly one is small. No proper triple subset is small. Its seven edge kernels total
  −7 − sum_single g_1(α_i) − sum_small pair C g_1(sum C).
Of its six triple partitions, three merge a small pair and hence have no giant; three merge the complementary large pair and hence have giant (the other two prime labels form small C). Their triple kernels total
  12 + sum_small pair C [g_1(sum C)−g_2(C)].
The actual short-divisor kernels total
  sum_single g_1(α_i) + sum_small pair C g_2(C).
All arbitrary divisor-label functions cancel EXACTLY, leaving W=1−7+12=6.

This stronger statement accommodates every actual short-divisor-only labeled weight g, not just rank h(r) or single-prime occurrence weights. It does not constrain additional kernels that depend jointly on an independently selected source subset and nontrivial factorization of its complement (the new small-A/Kloosterman moments), or receiver shapes, or truly nonlinear signed estimates. Such kernels need new proofs, not a universal impossibility claim. In particular, marked-pair product cut <.25−fixed margin contributes zero on this balanced open rank4 region. The algebra explains why the R46 giant-source pruning is useful, while the balanced rank4 correction 6 cannot be made identically zero by this elementary class of calibrations. 
