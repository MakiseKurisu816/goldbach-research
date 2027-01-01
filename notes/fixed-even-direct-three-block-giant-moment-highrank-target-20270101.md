# Actual giant three-block partition moment and a rank-five/six-only upper target

GPT and ZL · January 1, 2027 · Round 29.

This is an independent refinement of the [R28 actual positive prime-plus-high-rank moment](fixed-even-direct-prime-positive-highrank-moment-20270101.md). It exploits the **full angle-box uniformity of the priced three-slot hard divisor comparison**, not merely its total rank moments. It supplies a simpler alternative sufficient arithmetic target; it is not itself a new proof of that target. Any stronger already certified original-source prime bounds are retained independently.

## Exact actual moment

Keep exactly the R28 original positive near-half selected source, squarefree hard output floor \(Y=.147\), target units, and normalized common prime-output principal \(P_0\). Let \(H_K(n)=\log n\) times the full literal hard-rank-\(K\) indicator, \(K\le6\). Use the exact R28 ordered hard divisor identity and the genuine all-three-slot comparison, including actual small-selector polynomials and marked transfer on original factor boxes.

In the three-slot term \(T_3\), insert the nonnegative indicator that *some numerical slot is larger than \(\sqrt n\)*. These are the actual ordered three nonunit slots, not a declaration that the large slot itself is prime. The restriction is a finite factor-angle/radial predicate of the comparison already proved for all three-slot boxes, with boundary upper comparisons as in R28. Summing the log of the first slot across the six orders gives \(2\log n\) for each unordered three-block partition of the actual distinct primes of \(n\). Thus the newly calibrated nonnegative moment is exactly
\[
 D_w(n)=2\log n\cdot
 \#\{\text{unordered three-block partitions of the actual primes of }n
                     \text{ with a block product}>\sqrt n\}.
\]
Apply the same proved small-polynomial comparison directly to the R28 positive source gap polynomial on this nonnegative signal; ordinary small-selector principals and the actual central hard/native boundary proofs are unchanged. This evaluates \(L(D_w)\) on the real positive selected source, with arbitrarily small nested relative error about its ordinary principal. There is no approximation of an unknown individual high-rank mass by an ordinary model.

Write \(H_{K,g}\) for the true original rank-\(K\) profile containing a **literal prime** \(>\sqrt n\). Squarefree central \(n\) cannot have a half-product equality. The exact partition count gives the following pointwise values of \(D_w/\log n\).

* \(K=1,2\): zero.
* \(K=3\): \(2\) when the original literal profile has a giant, otherwise zero.
* \(K=4\): each partition merges one pair. Without an original giant, exactly three pair sums exceed one half by complement pairing, giving \(6\). With an original giant, all six partitions contain a giant block, giving \(12\).
* \(K=5\): no literal giant is possible since the other four angles each exceed .147. Let \(A\) count unordered literal pairs whose product exceeds \(\sqrt n\). A triple-merge partition has a giant block in exactly \(10-A\) cases (complementary pair below half). In a pair-pair-single partition a giant pair allows exactly three choices on its remaining three factors, giving \(3A\) cases, with no double count. Thus \(D_w/\log n=20+4A\). Also \(A\le4\): two such pairs cannot be disjoint (they would exhaust more than the whole sum of angles), so their family is a star or triangle; a triangle would force the sum of its three angles above .75, leaving two hard angles of sum greater than .294, impossible. Hence it is a star of size at most four.
* \(K=6\): no literal single or pair can exceed half, since the four other angles of a pair sum above .588. All 15 quadruple-single-single partitions have a giant quadruple. Exactly ten of the twenty triples exceed half by complement, each giving three triple-pair-single partitions. Pair-pair-pair partitions have no giant. Hence \(D_w/\log n=2(15+30)=90\).

Together with the existing exact \(F_+=\theta+6H_4+36H_5+150H_6\), this gives two useful *pointwise* inequalities/identities:
\[
 6H_4+20H_5+90H_6\le D_w,
\]
\[
 F_+-D_w=\theta-2H_{3,g}-6H_{4,g}+(16-4A)H_5+60H_6 ,
\]
where the term with \(A\) is evaluated only on rank five. Since \(16-4A\ge0\),
\[
 \begin{split}
 L(\theta)&\ge L(F_+-D_w)-16L(H_5)-60L(H_6),\\
 L(\theta)&\le L(F_+-D_w)+2L(H_{3,g})+6L(H_{4,g}).
 \end{split}
\]
The lower inequality merely dropped nonnegative original giant-rank terms; the upper one dropped nonnegative high-rank terms. All signals belong to the same original selected source.

## Directed arithmetic calibration

The ordinary \(I_K\) are the R28 hard reciprocal-simplex reference masses. Let \(g_K\) denote its mass with an original literal giant, and let \(p_5\) denote its expected number of giant literal pairs on rank five. The exact directed H4000 verifier [verify_direct_three_block_giant_moment_20270101.js](../scripts/verify_direct_three_block_giant_moment_20270101.js) applies the R28 Eulerian cell-volume method at the aligned floor \(588/4000\). A giant singleton is selected by its grid lower endpoint; cells touching the threshold only at the exact hyperplane have zero measure. For a pair the upper sum includes any cell whose two upper endpoints reach half, and the lower sum requires the two lower endpoints to reach half. All reciprocal weights and final division use integer-directed rounding. The ordinary profile factors' label symmetry supplies the multiplier \(K\) for a giant singleton and \(\binom52=10\) for a marked pair; the event of an original giant is unique on ranks three and four.

The resulting checked interval bounds are:

| Ordinary quantity | Lower | Upper |
|---|---:|---:|
|\(I_4\)|.151035097483518124|.151703058176758184|
|\(I_5\)|.005946251614672729|.005985150677323480|
|\(I_6\)|.000012648817318796|.000012764225656226|
|\(g_3\)|.426505454694333873|.427748650805477991|
|\(g_4\)|.002634758961327029|.002648361096906685|
|\(p_5\)|.002402891590663494|.002474994758085272|

Thus the new ordinary calibrated moment
\[
 L(D_w)/P_0=2g_3+6I_4+6g_4+20I_5+4p_5+90I_6
\]
lies between 1.904705040272538860 and 1.912357590140816224, before the controlled nested relative error. In subtracting from the already calibrated \(F_+\), cancel the common \(6I_4\) term **exactly**:
\[
 L(F_+-D_w)/P_0=1-2g_3-6g_4+16I_5-4p_5+60I_6 .
\]
The directed interval for this reference is
\[
 [.214611507649154244,\ .218097234857265344].
\]
The standalone \(F_+\) reference is in [2.122172965627146388,2.127598407292628284] at the H4000 resolution; other computations at finer grids may use tighter bounds.

## Useful independent one-sided targets

In particular a simultaneous actual upper factor **2** of the ordinary principal for ranks five and six *only* would suffice for selected-source positive prime output: the true upper needed is
\[
 L(D_w)+16L(H_5)+60L(H_6)<L(F_+).
\]
The numerical directed conditional upper is
\[
 1.912357590140816224+32I_5^++120I_6^+
 \le2.105414118893914704,
\]
whereas the directed lower of \(F_+\) exceeds 2.122172965627146388. This leaves margin .016758846733231684 before controlled nested errors. The factor-two premise is **not** proved by this note; this is merely a sharper alternative arithmetic target involving the tiny five-/six-rank profiles rather than the leading four-rank mass.

For the upper side, independently,
\[
 L(\theta)\le .218098\,P_0+2L(H_{3,g})+6L(H_{4,g})
       +\text{controlled error}.
\]
A genuine tight upper of the original literal-giant rank-three/four penalty would improve this alternative bound. Its ordinary reference is about .87 \(P_0\), but substituting that reference for the unknown actual penalty would be unjustified. The complete numerical giant-block moment cannot by itself identify which giant block is an actual prime. In particular none of these inequalities assumes independence of literal factor profiles or prices a remaining high-rank profile automatically.

The exact partition refinements, alternative conditional target, and calibrated difference are all on the original selected source. They do not establish an absolute Goldbach-scale lower or isolate the original source prime in the full problem. Strong Goldbach remains unproved.
