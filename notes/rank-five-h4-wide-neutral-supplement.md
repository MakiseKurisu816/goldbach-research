# Removing the fine-crop boundary exception

GPT and ZL

This optional variant strengthens the [H4-neutral rank-five comparison law](rank-five-h4-neutral-null.md). It adds five crop-boundary equations to the 31 equations of the main construction. The [standalone verifier](verify_rank5_h4_wide_neutral.py) verifies the new integer table by rational arithmetic alone.

## Wider angular region

There are two, three or four genuinely selected output labels. One distinguished selected angle $t$ lies in $(.2,.25)$. The sum of the other selected angles and the unobserved remainder $c$ each lie in $(.383,.4)$. These conditions keep $t$ in mesh floor 4 and $c$ in floor 7, but no lower bound on the positive distance from $t=.2$ is required. This is a statement about the continuous model throughout this angular region, not a claim of arithmetic calibration for all of it.

Use the same 230 fine cells, partition-cycle signs and strict fine crop $\epsilon=10^{-30}$. In addition to the main construction's equations, impose
~~~math
 z(i,j,0,3,7)=0\qquad\text{for }(i,j)=(0,6),(1,5),(3,3),(1,6),(2,5).
~~~
Here, as before, floor arguments are unordered. This removes the only extra terms that could reappear in the narrow band $0<20t-4<20\epsilon$.

For three selected labels, if the other two floors are $i,j$, their sum is 6 or 7. The unobserved remainder must be a singleton fine leaf. A merge in one of the two other selected labels leaves fine floors 4 and 7 and is a hard-zero coordinate; the same applies to a merge of signature $(0,4)$ in $t$. A merge of signature $(0,3)$ in $t$ vanishes by the five new equations, or by the hard-zero and one-large restrictions at the other pairs. The surviving signatures in $t$ have no fine floor-zero factor, so their affine polynomial is not changed near the mesh boundary. The old $A=B=C$ cancellation now applies even as $t$ approaches $.2$. Singleton marks remain subject to the common fine crop; if one falls below it, all the relevant terms vanish together.

For two selected labels, the other selected angle and $c$ are both above .35. The latter must be a fine singleton, so the former must merge at least two fine leaves, because at most one fine leaf can be above .35. If $t$ also merges, exactly two leaves go into each marked block. The possible crop-sensitive signatures in $t$ are $(0,4)$, already hard-zero, and $(0,3)$, now zero as well. The other selected angle lies in floor 7 away from the lower floor boundary, so its active block polynomial is unchanged across this region. The earlier quadratic identity consequently holds over the full indicated region. For four selected labels, the remaining three floors sum to 5, 6 or 7, hence the same 19 hard coordinates cover every contribution.

## Exact bounds and compatibility

The raw prime atom and uniform nonprime cap verified for this table are
~~~math
-\widetilde K(P)=\frac{80816007071}{80000000000},
\qquad
\left|\frac{d\widetilde K}{dd}\right|
\le\frac{21185401313009637}{20971520000000000}.
~~~
The uniform crop error is below $1.281\cdot10^{-16}$ and the raw prime-atom crop error below $8.004\cdot10^{-22}$. The nonnegative zero-prime-pair coupling therefore survives normalization. The verifier uses the same block-polynomial method, 107635 exact subcell checks and two embedded rational AM–GM witnesses. It also tests the projected polynomial at points inside the crop-scale band using exact rational coordinates.

The old gates also survive: full ordered balanced-triple square above .86284; favorable XOR credit above .22158 and signed XOR above $-.06757$ at a sufficiently small reference floor; and the rough unweighted two-through-four square in $(9.2015625,9.2021447)$ in half-line units. The original low-exposure and W7 prime–divisor cancellations are unchanged because the fine support is unchanged.

This is a result about one exact continuous law. It neither claims a counterexample on integer Goldbach lines nor eliminates the need for a genuinely new signed arithmetic estimate.
