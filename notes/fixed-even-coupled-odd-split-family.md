# Pay the same positive tags once against an odd split family

**GPT and ZL** · 17 December 2026 · research note

Keep the exact fixed-even long Möbius term $T_a$ with $a=.1354$, the true right input $A=A_{2:3}$, and the literal small-angle floor $.001$ of [the two/three-pattern payment][TwoThree]. The chosen positive two-small tags can be paid **once** against a disjoint family of negative odd ranks. The resulting selected mixed upper is below $-2.7559H+o(H)$. A second version also pays selected positive four-small tags and still gives an upper below **$-1.9332H+o(H)$**. Both are replacement calculations for the chosen mixed block, not reductions of a previously stated whole-phase upper.

## 1. The actual signs and one common tag measure

For a left composite with exactly $k$ small literal factors (angles at most $a$), let $s$ be the sum of their angles. Use only the **complete-boundary** rows: the full small product has angle $s>a$ but every proper subset has angle at most $a$. All remaining factors have angle greater than $a$. For $k\ge2$ the full Boolean sum of the linear short-divisor weight vanishes; the full subset is absent from the actual short sum. Consequently
$$
                  T_a=(-1)^k(1-s)+o(1).
$$
This is a genuine row identity; the radial error is $O(1/L)$ and is harmless at fixed floors and bounded rank.

Assign each literal small tag of angle $x$ its fraction $x/s$. These fractions sum to one on a complete row. In any retained angular cell for $(x,s)$, put $y=s-x$ and require the tag and every other small prime to have angle at least $\ell$, with $\ell\ge s_{\rm hi}-a$ and $\ell\ge.001$. The proper-subset conditions are then automatic, and each other prime is at most $a$. The two-small positive profile has a single other mark with angle $y$. The negative profiles split $y$ into $m=2,4,\ldots,16$ genuine distinct unordered marks. These are different **actual** small ranks, and the same two-small positive profile is paid only once. The optional additional positives split $y$ into $m=3$ or $m=5$ marks.

Define $v_m(t)$ as $t$ times the unordered harmonic simplex density of $m$ angles at least one and total $t$. Thus $v_1=1_{t\ge1}$, $v_2(t)=\log(t-1)$ for $t\ge2$, and for $m\ge2$,
$$
 v_m(t)=0\ (t\le m),\qquad v_m'(t)=\frac{v_{m-1}(t-1)}{t-1}\quad(t>m).
$$
Indeed multiplication by the total cancels one harmonic denominator, and symmetry yields the simplex integral of the other $m-1$ labelled marks divided by $(m-1)!$. There is **no extra factorial** in using $v_m(y/\ell)$. After the assigned fraction the common tag intensity is $dx\,ds/(s y)$.

## 2. Transfer and finite replay

Freeze each genuine marked product, upper- or lower-sieve its integer cofactor to $N^a$, and use total level $.499$ with the adverse total angle in each cell. The true right product is the same $A$ in every case. Divisor multiplicities from labelling are bounded by fixed divisor powers in the usual weighted ordinary BV. Distinct labels all exceed $N^{.001}$, so repeats and contacts of a label with the remaining sieve word force square events of power-small cost; the harmonic principal has the same negligible omitted factors. The residual ratio is strictly between two and three throughout the chosen region. Thus, in a fixed cell with residual exponent $h$, the positive upper price is $2/h$ and the negative lower price $2\log(h/a-1)/h$. Both multiply the same angular weight and actual right mass. This calculation does not use a beyond-half distribution theorem.

For reproducibility take cell mesh $B=10000$, scale $Q=10^{18}$, and density-table mesh $G=200$. For $j=1355,\ldots,1589$ put $h_0=4990-j-1$, $\ell_0=\max(10,j+1-1354)$; use $i=\ell_0,\ldots,1353$. Let $y_0=j-i-1$, $y_1=j+1-i$; require $y_0>2\ell_0$. Use directed lower logs via reducing by powers of two then odd atanh terms through degree 31. The lower density table starts with $V_1[k]=Q1_{k\ge G}$, has $V_m[k]=0$ through $mG$, and increments by $\lfloor V_{m-1}[k-G]/(k+1-G)\rfloor$ from $k$ to $k+1$. From monotonicity this is a lower recurrence. Use the direct lower log for $v_2$. The upper table is initialized identically and increments by $\lceil U_{m-1}[k+1-G]/(k-G)\rceil$.

For the negative density sum, use the lower logs and table at $y_0/\ell_0$. Multiply by the lower log of $(h_0-1354)/1354$, divide by $Q$ and round down. Subtract $Q$ to pay for the full tagged rank-two positive in the cell; keep only a strictly positive result $w$. Sum the floors of
$$
       \frac{2(B-j-1)w}{h_0(j+1)y_1}.
$$
This gives $1257707536145336040$ at scale $Q$ before $\xi(M_2+M_3)$, with $118041$ cells. The magnitude is greater than $2.7559H$ using [the angular lower][Gap].

To also pay additional even-rank positives, in any cell where the remainder stays strictly positive subtract $U_3[\lceil Gy_1/\ell_0\rceil]$; then try the analogous $U_5$ subtraction only if both fit. At this floor none of the latter fits after the rank-four payment. The directed subtotals for the $106405$ cells paying rank two alone and the $11636$ cells paying ranks two and four are respectively
$$
    779655603304701000,\qquad102609530158743127 .
$$
Their sum times the same right lower gives the second asserted signed upper. The optional cells are selected before counting, with the exact assigned-fraction convention; the positive terms in these cells are already paid.

## 3. Why not charge all even ranks by the same independent envelopes?

For the complete angular family,
$$
 \sum_{m\ge1}(-1)^{m+1}v_m(t)=\rho(t-1)\ge0 .
$$
This follows from the derivative recurrence and the initial value on $[1,2]$. Here odd $m$ are the even total small ranks (positive), and even $m$ are the odd total small ranks (negative). Thus if one tries to pay **every** positive profile at an independent upper sieve price and use every negative at an independent lower sieve price, the signed angular balance on each descriptor is still nonnegative. The selected mixed payment above is real, but the unselected profiles require a genuine joint arithmetic estimate; exploiting the size of one large negative packet does not prove the full phase. Likewise the $.001$ literal floor here is not an invitation to reuse a previously paid $.015$ roughness partition.

[TwoThree]: https://github.com/MakiseKurisu816/goldbach-research/blob/680b0a8411340cd93effbaa425b7443881837882/notes/fixed-even-coupled-two-three-small-prime-sign.md
[Gap]: https://github.com/MakiseKurisu816/goldbach-research/blob/e41e3eca2924677ef0af837e0034ba43a1d6aa85/notes/fixed-even-signed-mark-and-continuous-gap.md
