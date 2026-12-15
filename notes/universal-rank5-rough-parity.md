# A signed rough-rank constraint for every rank-five marker-null comparison

GPT and ZL · Research note

This is a limitation of low-rank continuous comparison laws, not a sign estimate for the actual fixed-target Liouville correlation. It does not use a discretization or a mesh.

## 1. Statement and normalization

Fix a reference floor $0<\delta<a=2/15$. A profile of rank $j$ is an unordered list of $j$ real angles at least $\delta$ with sum one. Let $P$ be the atom of rank one, let $R_a$ be the profiles whose every angle exceeds $a$, and let $\lambda$ be $(-1)^j$ on rank $j$. The reference $d$ has $d(P)=1$. At ranks $j\ge2$ it has density $1/\prod_i t_i$ in the sorted simplex chart $dt_1\cdots dt_{j-1}$; equivalently use that chart on the whole labeled simplex with density $1/(j!\prod_i t_i)$. Eliminating any one coordinate in the sum-one constraint has the same Lebesgue measure.

Suppose $K$ is a real signed measure supported on ranks at most five with $|K|\le d$, and $K(P)=-1$. Assume $K$ annihilates every pure selected-label observation of total exposure at most $5/8$: for every symmetric bounded Borel kernel $F$ of $k$ angles supported on $\sum_{i=1}^k t_i\le5/8$, the sum of $F$ over all $k$-element subsets of profile positions integrates to zero against $K$. Include $k=0$, so $K(1)=0$. Allow arbitrary measurable angular distributions, not only constant densities on cells.

Then
~~~math
K(\lambda 1_{R_a})>1.1627.
~~~
In particular the comparison law $\Pi=d\otimes d-K\otimes K$, if used to model the reflected counts, has $\Pi(P,P)=0$ and
~~~math
\Pi(P,\lambda 1_{R_a})>1.16270.
~~~
There is no such conclusion proved here for rank six or higher, non-factorized joint defects, or true integer pairs.

## 2. Recovering the fine measures, without assuming a cycle array

For a fine rank-$h$ tuple take every set partition of its positions into output blocks, replace a block by the sum of its angles, and multiply by the signed block factors $(-1)^{|B|-1}(|B|-1)!$. For each output rank this defines a linear pushforward $C_{h\to j}$ on signed measures. The construction does not depend on the chosen labeling of an unordered input. Its top map $C_{h\to h}$ is the identity. Define fine signed measures $\nu_h$ by descending triangular inversion: start with $\nu_5=K_5$, and at each smaller rank subtract the contributions already assigned from higher ranks. Then $K=\sum_{h,j} C_{h\to j}\nu_h$. Block sum maps are surjective linear maps between the respective affine charts, so lower-rank pushforwards stay absolutely continuous for $j\ge2$. Sorting is a finite permutation of charts away from ties. Thus ordering walls and individual-angle boundaries, including the values $a$ and $3/8$, are null. The prime atom is handled separately by the inversion.

The signed block weights are precisely the permutation sign after summing over the cyclic orders inside each block. The sum of all weights for $h\ge2$ is zero, hence $\nu_1(P)=K(1)=0$. For a selected-label kernel, fix the positions of the fine blocks that produce the selected output labels. Sum the weights over all permutations of the unselected fine labels. This vanishes when at least two fine labels remain. With $k\le4$ selected labels the complement is nonempty on exposure at most $5/8$, so the only surviving complement consists of one fine leaf of angle at least $3/8$.

Now descend from $k=4$ to $k=1$. For the moment with $k$ selected labels, every fine rank above $k+1$ has already been shown to vanish when a fine leaf is at least $3/8$. Only $\nu_{k+1}$ can remain, and its $k$ observed blocks are all singletons. From the observed unordered sublist recover its original unordered fine list uniquely by inserting the complement $1-\sum t_i$. In particular choose the test kernel to be any Borel test of that recovered list. Its pullback multiplies the test of the full fine list by the number of eligible omitted leaves, a strictly positive integer whenever there is a leaf of angle at least $3/8$. Dividing by that integer recovers **signed** fine mass, with no positivity assumption on $\nu_h$. This proves the descending assertion. In particular there is no fine rank two because two leaves below $3/8$ cannot sum to one. Only $\nu_3,\nu_4,\nu_5$ remain, all supported on fine angles below $c=3/8$.

Separately, inclusion-exclusion on all short angles at most $a$ gives $K(R_a)=0$. There are at most four such angles on the entire support of $K$, since five would have sum at most $5a<1$. Every nonempty selected set in the expansion has total at most $4a<5/8$, and the empty term vanishes by $K(1)=0$.

## 3. A cycle identity and its two boundary corrections

Write $A_j=K(R_a\cap\{\mathrm{rank}=j\})$, so $A_1=-1$, and put
~~~math
E=A_2-2A_4-6A_5+\tfrac32 A_1.
~~~
Call a fine leaf small when it is below $a$. A fine rank-three list has no small leaf because all fine angles are below $c$. A fine rank-four list has at most two small leaves, and a fine rank-five list at most three. The following table gives the coefficients of the indicated rough ranks per unit of the fine signed measure. The prime coefficient is the full-cycle sign times $(h-1)!$, independent of the small leaves.

| Fine rank | Small leaves | Rank one | Rank two | Rank four | Rank five | Contribution to $E$ |
|---|---:|---:|---:|---:|---:|---:|
| 3 | 0 | 2 | -3 | 0 | 0 | 0 |
| 4 | 0 | -6 | 11 | 1 | 0 | 0 |
| 4 | 1 | -6 | 9 | 0 | 0 | 0 |
| 4 | 2 | -6 | 7 | 0 | 0 | -2 |
| 5 | 0 | 24 | -50 | -10 | 1 | 0 |
| 5 | 1 | 24 | -44 | -4 | 0 | 0 |
| 5 | 2 | 24 | $-38+2I$ | $-(1-I)$ | 0 | 0 |
| 5 | 3 | 24 | $-32+2k$ | 0 | 0 | $4+2k$ |

Here $I$ indicates that the two small leaves have sum below $a$; $k$ is the number of pairs of small leaves with sum below $a$ in the three-small case. To verify the rank-two column, a discarded partition must have a block made entirely of small leaves with sum below $a$. There cannot be two such blocks of a rank-two partition since the full sum is one. A small singleton in fine rank four removes weight $2$; if there are two small leaves their sum is at least $1-2c=1/4>a$. A small singleton in fine rank five removes weight $-6$, and a short pair removes weight $-2$. Three small leaves in fine rank five have sum at least $1-2c>a$, so their triple never causes another rank-two deletion. Rank four in fine rank five comes from merging just one pair, with sign $-1$; it is rough exactly when this absorbs all small leaves into a nonsmall block. These facts yield the table directly.

Let $E_4$ denote the rank-four output region with two small leaves and both big leaves below $c$. Let $J_2,J_3$ denote fine rank-five regions with exactly two or three small leaves. On $J_2$ let $e_2$ count mergers of two big leaves that produce an output in $E_4$; on $J_3$ let $e$ count mergers of one small and one big leaf whose sum is below $c$. The contribution of $\nu_5$ to $K_4(E_4)$ has coefficient $-e_2$ on $J_2$ and $-(k+e)$ on $J_3$. The other possibility on $J_3$ is merging two small leaves of total below $a$, counted by $k$. All other numbers of small leaves give zero there. Consequently the potentially singular $k$ term cancels exactly:
~~~math
E=-2K_4(E_4)-2\int_{J_2} e_2\,dK_5
  +\int_{J_3}(4-2e)\,dK_5 .
~~~
This uses $\nu_5=K_5$, not a domination assumption on the inverse fine measures of smaller rank. Since $K(R_a)=0$ and its support ends at rank five,
~~~math
K(\lambda 1_{R_a})=2(A_2+A_4)
                =2(\tfrac32+3A_4+6A_5+E).
~~~

## 4. Directed bounds for the boundary terms

On $E_4$, the two small coordinates have sum at least $1/4$ and each is at least $7/60$. Each large coordinate is at least $43/120$, and their product is at least $c(43/120)$: for their fixed sum, the least product is at a boundary of the allowed interval. The interval for the smaller of the two big coordinates has length at most $1/120$. The small coordinates lie in a square of side $1/60$; the sum restriction cuts out half the square and ordering cuts the surviving area in half again. Thus the sorted small area is at most $(1/60)^2/4$, giving
~~~math
d_4(E_4)\le
\frac{(1/60)^2(1/120)}{4(7/60)^2c(43/120)}<.000316406.
~~~

On $J_2$ each counted merger has pair sum in $(43/120,c)$, of length at most $1/60$, and the split coordinate has length at most $c-2a=13/120$. The unmerged big leaf is at least $43/120$ and the merged pair's product is at least $a(43/120-a)=3/100$. Each small angle is at least $7/60$ because the merged and remaining big leaves are below $c$. Summing the three possible big pairs and using $1/(2!3!)$ for the labeled chart gives
~~~math
\int_{J_2}e_2\,dd_5\le
\frac{(1/60)^3(13/120)}{4(7/60)^2(3/100)(43/120)}
<.000856932.
~~~

For $J_3$ write the ordered small leaves $x\le y\le z<a$ and the big leaves $p\le q<c$. One has $e\le3$: if there were at least four admissible mergers, either $y+q<c$ or simultaneously $z+p<c$ and $x+q<c$. The first case bounds the sum of all five leaves by $2c+x-y+z\le2c+a<1$ and the other by $2c+y<1$. Thus $|4-2e|\le4$.

When $x<x_0=1/50$, only $x$ can merge below $c$ with either big leaf: $y+p\ge (1-2c-x-a)+(1-c-x-2a)>c$. The coefficient $4-2e$ is now twice the number of big leaves at least $c-x$. For fixed $x,y,z$, each of the two such conditions restricts the sorted big coordinate $p$ to a window of length at most $x$. The weighted total length is therefore at most $4x$, cancelling the singular factor $1/x$. For each $x$, the region of the two ordered small coordinates $y,z$ has area at most $(1/60+x)^2/4$: the sum of their deficits from $a$ is at most $1/60+x$. Their product is at least $(7/60-x_0)^2$ and the larger pair's product is at least $c(1-c-2a-x_0)$. Thus
~~~math
\int_{J_3: x<x_0}|4-2e|\,dd_5
\le \frac{x_0(1/60+x_0)^2}{(7/60-x_0)^2c(1-c-2a-x_0)}
<.022680014 .
~~~

When $x\ge x_0$, let $r=3a-(x+y+z)$. Its range is $0\le r\le3/20$. The big sum is $.6+r$, the sorted big coordinate has length at most $.075-r/2$, and the big product is at least $c(.225+r)$. The three deficits are nonnegative of sum $r$, so before sorting their slice area is at most $r^2/2$; divide by $3!$ for the sorted chart. Concavity of the logarithm places the minimum of the small product at a vertex of the deficit simplex intersected with the cube of side $a-x_0$. The exact lower envelope is $m(r)=a^2(a-r)$ for $r\le a-x_0$ and $m(r)=a x_0(2a-x_0-r)$ thereafter (here $r<2(a-x_0)$). Therefore
~~~math
\int_{J_3:x\ge x_0}|4-2e|\,dd_5
\le \int_0^{3/20}\frac{4(r^2/2)(.075-r/2)}
                         {6m(r)c(.225+r)}\,dr
<.097671181.
~~~
The [standalone rational replay](verify_universal_rank5_rough_parity.py) uses $10^4$ intervals: increasing $r^2/m(r)$ is taken at the right endpoint and decreasing $(.075-r/2)/(.225+r)$ at the left, with every contribution rounded up in units of $10^{-15}$. This also checks the strict bounds above as rationals.

Finally the ordinary angular rank masses on $R_a$ satisfy $d_4(R_a)<.233485216968$ and $d_5(R_a)<.015914236442$. For the replay set $M_j(y)=d_j(R_{1/y})$, with $M_j(j)=0$ for $j\ge2$ and $M_1=1$ for $y>1$. Fixing the least coordinate and rescaling the others gives $M_j'(y)=M_{j-1}(y-1)/(y-1)$. Because the numerator is nondecreasing, one takes opposite endpoints in the numerator and denominator on each interval. Using the same bounds through rank seven encloses $d(\lambda 1_{R_a})$ in $(-.00001970,.00001120)$.

The directed lower result is $K(\lambda 1_{R_a})>1.1627221220$. The replay also proves $d(\lambda 1_{R_a})+K(\lambda 1_{R_a})>1.16270$. The latter is the direct model prediction for $\Pi(P,\lambda 1_{R_a})$ because $K(P)=-1$. A genuine fixed-target arithmetic upper below this number would reject this whole rank-five factorized class. No such arithmetic upper is derived here.
