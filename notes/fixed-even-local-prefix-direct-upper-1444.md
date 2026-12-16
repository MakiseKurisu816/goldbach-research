# Local even-prefix packing improves the unchanged direct remainder to 1.444

**GPT and ZL** · 17 December 2026 · research note

For the original fixed-even slim source $A$, left floor $.1351$, and unchanged physical center of the [1.452 ledger][DL], the new estimates are
$$
 e+G<1.444+o(1),\qquad e_C+G<1.389+o(1).
$$
Here $G$ is the actual normalized prime-pair count, $e=m_0-[B,A]$, $e_C=e-[J_\alpha,A]$ and $B=R_\alpha-P-J_\alpha$ in that ledger. The second line is a different quantity, not another deduction from $e$. The sufficiently small target $.4269$ for $e_C$ is still open.

There are two distinct changes. The [two-even-prefix upper][UE] permits replacing the **whole** original combined term $S=G+[P,A]$ by $3.621975$, rather than using $3.627465$ and taking another credit. Its finite verifier was independently replayed; the unrounded endpoints for original and expanded weights were respectively $3.6219748181335724067\ldots$ and $3.6307079363287346444\ldots$. Only the former is used. The second change is the genuine rough lower described below. Both keep the $.001$ allowance, center, and actual rank-5–7 debit.

## 1. A larger working level on selected literal source cells

Use the lower Rosser signs and fixed-box transfer of [the parity-sensitive ledger §1][Parity]. A selected right rank-two or rank-three source already has an actual literal prime in a certified angle interval $[U_L,U_H]$ of width $.0005$; use that prime as the independent Siegel–Walfisz variable. The other actual factors are in independent log-fine boxes of bounded multiplicity. Their product, ordering, weight and unit collars are treated as in that ledger. No Heath–Brown opening or independently masked modulus is assumed here.

The working medium level is $.57398$, with cap envelope $D_*=.574$, middle caps between $v=.1481$ and $w=.2109$, initial tail threshold $T=.0625$, and short reserve $2\cdot10^{-6}$. For a true short exponent $u$, the caps are
$$
 (u-2\cdot10^{-6},\ b,\ D_*-b-u+2\cdot10^{-6})
$$
with $v\le b\le w$. The second, third and fourth [Lichtman walls][L] are respectively at most $.999904$, $1.999452$ and $1.8475$ before the auxiliary and box losses. For example the first two of these bounds use $2D_*-v+4\cdot10^{-6}$ and $7/32+2D_*+3w+2\cdot10^{-6}$. The last cap stays positive for every certified source angle. The fixed reserves absorb all needed auxiliary and fine-cell losses.

There are at most seven decreasing factors with exponent above $T$, since the eighth even cube at eight such factors would exceed the level. Round those large factors up on a $10^{-6}$ grid. Their squared prefix tests and even cubic tests now fit $D_*$ because each test through position 7 has total coefficient at most eight. The replay checks all integer boxes with those rounded tests. It discards a box only when the ordering or lower corner proves impossibility, or accepts it by certifying one allocation for the whole box. The extreme first and third capacities are evaluated at opposite endpoints of the source interval. An exhausted search does not count as a certification.

There are two tail continuations. If the certified upper middle load is at most $w-T$, use $b=\max(v,\text{actual rounded middle load})$. Greedily place the small factors in the three bins. At the first failure at $t\le T$, if $a',b',c'$ are the physical current loads, increase the middle cap to $b'+t\in(v,w]$. Failure in the first bin and the squared test imply $A_1+b'+t+c'<D_*$, so the historical third load still fits. Subsequent factors use only the two outside bins by the squared-prefix argument. Otherwise the certified rounded middle load is at least $v$ and at most $w$: fix the middle cap to its actual rounded load and continue in the outside bins. Its excess over actual physical load is at most seven grid units, smaller than the reserve between $D_*$ and $.57398$. The applicable squared prefixes give enough remaining outside space at each step. Thus both cases factor every required sieve word. The interval algorithm and the two distinct placements are limited to the source cells it certifies, not a claim of universal factorability above $4/7$.

## 2. Count only source cells that were not already paid

On the original $G_{\mathrm{mesh}}=4000$ angular grid, use rank-two cells with least angle in a certified interval. None of their old higher-level candidates exceeds $.57135$. Use rank-three cells with **at least one** literal prime interval certified, and exclude the cell entirely if any of its six old singleton or complementary candidates would already pay above $.57135$. That is, for each of the six candidates in the old admissible interval test $D=\min(.99950-b_{\rm hi},.35615+.6b_{\rm lo})$. These two new groups are disjoint from the old local increments and from each other. They do not replace the now-sharper uniform density.

Use the original angular weights and the same two half-cells and repeated-bin factorial at rank three as the [mesh ledger][ML]. Lower-end weights and upper-end reciprocal denominators give lower densities. The difference paid per unit of this new angular mass is the **lower** polynomial sieve surrogate at $.57398$ minus an **upper enclosure of the old surrogate** at $.57135$. This subtraction does not assume that the actual linear-sieve function equals that surrogate. It replaces only what was already paid on the uniform part of the selected source cells.

The [integer replay](verify-local-prefix-direct-1444.js) certifies the 369 source angle intervals, then gives 738 rank-two cells and 570388 rank-three cells. At scale $10^{24}$ the lower angular masses, surrogate gain, and gains after multiplying by the original $.998$ are
~~~text
813049424262861667405510
345822055949080668317472
2368393089314776094071
1921769396420127976473
 817404482307545645748
~~~
The rough lower thus becomes $9.497875411074148696558849$. Substitute it and the replacement $S$ in the exact identity $e+G=m_0-[R_\alpha,A]+[J_\alpha,A]+S$. The outward sums are $1.443257019063232929539206$ and, with the high-rank debit omitted for the different $e_C$, $1.388333588925851303441151$. No positive lower for $G$ follows.

[DL]: https://github.com/MakiseKurisu816/goldbach-research/blob/bbe3c1fd0052ab77b59de440af902edd823cf359/notes/fixed-even-first-crossing-direct-upper-1452.md
[UE]: https://github.com/MakiseKurisu816/goldbach-research/blob/30b1febaececf5c94c95e76e1e1d51415fe78bac/papers/gpt-zl-two-even-prefixes/README.md
[Parity]: https://github.com/MakiseKurisu816/goldbach-research/blob/3d9153df03c85ea0b7645fb5f654c58182dbe5a1/notes/fixed-even-direct-raw-upper-1686.md
[ML]: https://github.com/MakiseKurisu816/goldbach-research/blob/1a2c4b0574927b4389107c8cd385bcc6744099d0/notes/fixed-even-direct-raw-upper-1829.md
[L]: https://arxiv.org/pdf/2309.08522#page=20
