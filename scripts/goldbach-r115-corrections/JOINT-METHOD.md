# Exact joint minimum and complementary-ANY partition

This is a new interval refinement of the historical native rank-six E≤6 chord price on fresh **same-support** rows. It does not make any assumption of statistical independence and is not a prime-pair positivity argument.

Let g<v be the actual illegal minimum-coordinate gap, a the minimum coordinate, m=floor((g+v)/2) an interior tick (v-g≥2), and E the admissible marked intervals. Divide E into the disjoint low/high interval unions E_L,E_H at their integer enclosing-midpoint cut. Write A(F) for the event that at least one residual mark lies in F, not a selected mark occurrence. The exact domain A(E) with g≤a<v is the disjoint union of four cells
$$
 D_{I,H}=\{a\in I\}\cap A(E_H),\qquad
 D_{I,L}=\{a\in I\}\cap (A(E)\setminus A(E_H)),
 \quad I=[g,m),[m,v).
$$
Crucially D_{I,L} is contained in A(E_L); it need not equal A(E_L) because the high component is excluded. Every point of each cell is therefore eligible for the native pointwise score and inverse-density bounds computed for its own minimum interval I and named mark union E_H or E_L. The exact signed score moment J and uniform volume V of the high cell come directly from the historical native exact moment engine on E_H and I. The low cell moments are exact differences of the cumulative engine on E and E_H with the same minimum interval. No independent-mark probabilities, inclusion-exclusion approximations or arbitrary signs are introduced.

For any such cell with pointwise score x_L≤X≤x_U and inverse density d_L≤d≤d_U, write J=∫X and V=∫1. In the mixed-sign case x_L<0<x_U, convex secants bound
$$
 P=\int X_+\le x_U\frac{J-x_L V}{x_U-x_L},\quad
 M=\int X_-\le (-x_L)\frac{x_U V-J}{x_U-x_L}.
$$
Therefore the signed density price lies in
$$
 [d_LJ-(d_U-d_L)M_{\max},\ d_LJ+(d_U-d_L)P_{\max}].
$$
The one-sign branches use the exact endpoint density times J. This is the existing audited native R82 signed chord price formula, unchanged. Empty exact-volume cells require J=0 and cost zero.

The four cells are disjoint, so their four directed interval prices can be summed. Let B be the previous full native chord price, M the separate marked-only two-layer price, S the separate minimum-only two-slice price, and C the new joint four-cell price. All describe exactly the same actual original domain. Thus
$$
 I_{sep}=B\cap M\cap S,\qquad I_{joint}=I_{sep}\cap C.
$$
A common directed harmonic coefficient interval for the actual row is multiplied only **after** these intersections. The exact lower/upper increments against the original booked B are the only numerical ledger credit; the isolated gain versus I_sep is reported separately as a methodological improvement and is never added twice.

The implementation retains the entire previously audited R82 native worker prefix byte-for-byte (including the price function and original reference). Each selected row must have one actual E≤6 gap with width at least two; actual mark intervals and midpoint are checked. Independent audit verifies exact old per-gap native price and aggregate replay, exact rational J,V additivity across both min intervals and high/low complements, directed price algebra and signed endpoint containment. Independent direct endpoint inclusion–exclusion computes sampled V of full/high cells for all three intervals, then checks the complementary low differences. Exact historical full booked support hashes and actual shard input hashes, previous row keys and new scope exclusions are all checked. No overlap with independent ordinary minimum/mark windows.
