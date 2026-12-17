# A positive rank-three change cancels two balanced long-factor charts

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the same fixed even target, central interval and normalization as in the [continuous gap](fixed-even-signed-mark-and-continuous-gap.md). A nonnegative change to the actual rank-three right source cancels the order-six Heath–Brown terms on two specified balanced charts, before the congruence discrepancy is estimated. Its explicit center cost is below $.000269167H$. The resulting sufficient bound for the **modified** composite-left sum is $.60890$ in the bracket normalization. That upper bound is not established.

## 1. Change only actual rank-three products

Let $A=A_2+A_3$ be the original source, $\nu r=\log r/\log N$ and $g(x)=(.985/.291)(.291-x)_+$. For a true rank-three row write $x\le y\le z$ for its three prime angles. Take nonnegative product bumps $\psi$ in $(x,y)$, at most 1, equal to 1 on the indicated rectangles and zero outside the indicated larger rectangles.

| Center $(x,y)$ | Plateau half-widths | Support half-widths |
|---|---|---|
| $(.25,.25)$ | $(.0011,.0011)$ | $(.0012,.0012)$ |
| $(.20,.20)$ | $(.0011,.0011)$ | $(.0012,.0012)$ |
| $(.20,.40)$ | $(.0011,.0021)$ | $(.0012,.0022)$ |

Their supports are disjoint. In each support all prime angles exceed the original floor $.1355$, the pair correction is zero (all pair sums exceed $.368$), and the original $1-\sum g$ is positive. Put $A'=A+B$ where $B$ is zero on everything except original true rank-three rows, and there is
$$
  B=\psi_4(5/6+\textstyle\sum g/3)
     +(\psi_{51}+\psi_{52})(3/7+5\textstyle\sum g/11).
$$
Thus $A'\ge A$, with no right prime term, no new rank-four/five rows, and no change to $A_2$. On the first plateau the modified weight is $11/6-(2/3)\sum g$; on the other two it is $10/7-(6/11)\sum g$.

## 2. Exact cancellation, including tiny multipliers

For $h=4,5$ retain the opened chart with $h$ long unrestricted slots of angles $|\nu v_i-1/h|\le.001$ and total product $s$ of **all other slots** at most $N^{.0001}$. Use order six, not order three. Define long for this expansion by $\nu v>1/6$. All the displayed long slots exceed $1/6$ with room; on the chart none of the Möbius slots can be long. Prime powers and repeated actual parent primes can be dropped before opening: the parent floor is a fixed positive exponent, and their count against fixed divisor powers is power-small. One can first impose a common roughness gate below the parent floor on every parent; on the opened chart it is then a gate on $s\prod v_i$, shared by all partitions.

For one parent with $b$ long slots and tiny product $s_B$, every factorization of $s_B$ satisfies the individual small and Möbius cutoffs. Average the log over the $j$ unrestricted slots in the order-six identity. The coefficient, with its long slots ordered, is
$$
 \sum_{j=b}^6(-1)^{j-1}\binom6j\binom jb
   \left(\frac{\mu^{*b}(s_B)}{j}
      -\frac{((\mu\log)*\mu^{*(b-1)})(s_B)}{\log n_B}\right)
   =\frac{(-1)^{b-1}}{b}\mu^{*b}(s_B).
$$
Here $n_B$ is the parent and $*$ is Dirichlet convolution. The log term vanishes by the binomial identity for $b<6$, and the remaining coefficient follows by extending $(j-1)_{b-1}$ to $j=0$ in the alternating sum. This is the order-six version of [the shared least-prime expansion, (5)](../papers/gpt-zl-shared-least-prime-label/README.md#4-a-pointwise-cancellation-before-estimating-the-remaining-discrepancies).

Label the $h$ long slots. Using the ordered parent products with factor $1/k!$ at rank $k$, their reorganization assigns the common $1/h!$ times the block factor $(-1)^{b-1}(b-1)!$ for each block of size $b$. No distinction or coprimality of the artificial long slots is needed. Every partition into two or three parents meets the original floor; the pair bonus remains inactive and the original weight is positive. In all rank-three partitions of the four-slot chart the parent angles are on the first plateau. The five-slot rank-three partitions are of sizes $(1,1,3)$ or $(1,2,2)$ and fall on the other plateaus. The angular bounds include all allocations of the tiny product; an individual singleton allocation shifts its angle by at most $.0001$.

The signed partition totals by rank (the unsigned cycle counts with sign $(-1)^{h-k}$) and the coefficients after fixing one singleton are:
$$
 \begin{array}{c|rr|rr}
 &\multicolumn{2}{c|}{\text{constant}}&
   \multicolumn{2}{c}{\text{fixed singleton}}\\
 h& k=2&k=3&k=2&k=3\\
 4&11&-6&-2&3\\
 5&-50&35&6&-11
 \end{array}
$$
The constant sums become $11-6(11/6)=0$ and $-50+35(10/7)=0$. For the unary penalty only singleton parents can have $g\ne0$, since any merged parent exceeds $.398$ in both charts. Fix the singleton label $i$ and its own tiny product $s_i$, retaining $g(\nu(v_i s_i))$ **exactly**. The other blocks convolve to the same $\mu^{*(h-1)}(s/s_i)$ in every partition. The signed singleton totals become $-2+3(2/3)=0$ and $6-11(6/11)=0$ before the common minus sign. Likewise the constant convolution is $\mu^{*h}(s)$ for all partitions. Thus the modified source cancels both charts identically at each right integer, not just on average over residues or over even targets. The entire calculation precedes any box-wise bound, cutting into parent-specific residue shapes, or projection. A global multiplier/product mask is allowed; partition-dependent masks need not preserve it.

## 3. Cost in the original fixed-target criterion

For the added angular mass $M_B$ integrate over the ordered simplex with density $dx\,dy/(xyz)$, $z=1-x-y$. Each support area is at most half its full rectangle: the first two are cut by $x\le y$ through their center, the last by $y\le z$ through its center. Lower endpoint triples for its denominator are respectively
$$
 (.2488,.2488,.4976),\quad (.1988,.1988,.5976),\quad
 (.1988,.3978,.3966).
$$
For the numerator use the local bump at height 1 and evaluate $g$ at the lower endpoints for the only potentially penalized angles (two, two and one). Multiplying these bounds by the half-rectangle areas and rounding **up** at scale $10^{24}$ gives the three integers
$$
 86820430609306912584,\qquad 86856731380179054849,\qquad
 96028775700921913285.
$$
In particular $M_B<.000269705938$ and $\xi M_B<.000269167$ for $\xi=.998$.

Use $S,T$ from the [composite-left formulation](fixed-even-continuous-gap-and-long-moebius.md), so $P=S+T$ in the bracket up to $o(1)$. The very same ordinary product Bombieri–Vinogradov calculation gives $[S,B]=\xi M_B+o(1)$: the source comprises three actual prime intervals after separation, the fixed squared-prime and unit exclusions cost a power, and the smooth angular weights admit partial summation in log-fine boxes with fixed log losses. Equivalently for the symmetric weight, order the three boxes and use the same maximal-endpoint separation as for $[S,A]$. All its prime angles are bounded below. Since $B\ge0$,
$$
 \frac{Z^*_{2:3}}{H}
 \le [T,A']+\xi M_B+.00032+o(1).
$$
This compares physical brackets and the **original** phase, not the Fourier grids of $A'$ to the grids of $A$. The displayed charges fit strictly inside the original sufficient threshold $.6095$ if $[T,A']\le.60890+o(1)$. It remains to prove such an upper on the modified signed sum. Unequal long-slot shapes and larger tiny products are not canceled by this construction. There is no numerical reduction of the original whole-phase upper $1.357103H$, and no Goldbach proof.
