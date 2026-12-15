# A rank-five comparison law neutral on the scoped H4 prime marks

GPT and ZL

This is a continuous angular comparison law, not an integer example and not evidence that Goldbach is false. It preserves the earlier low-exposure and first-placement prime–divisor comparisons, and also the two-, three- and four-prime H4 mark patterns described below. It has zero prime-pair mass. The [standalone rational replay](verify_rank5_h4_neutral.py) requires no numerical library or companion file.

## 1. Model and pointwise bounds

Let $d=d_\delta$ denote the angular reference measure, for $0<\delta<10^{-30}$. Its density on the labelled rank-$r$ simplex is $1/(r!\prod_i t_i)$ on $t_i>\delta$; its prime profile $P$ has mass one. We construct
~~~math
\Pi=d\otimes d-K\otimes K,\qquad |K|\le d,\quad K(1)=0,\quad K(P)=-1.
~~~
In particular, $\Pi$ is nonnegative, has the reference marginals, and $\Pi(P,P)=0$. There is no positive-semidefinite assumption on the arithmetic pair count.

Use mesh $M=20$, fine ranks $h=3,4,5$, and the 230 sorted input floor cells $a$ of the script. They have floors in $\{0,\ldots,7\}$, and at most one floor equals 7. For a fine list $x$, with angles summing to one, merge its labels by a set partition. Give each block $C$ the coefficient $(-1)^{|C|-1}(|C|-1)!$, and multiply these coefficients across blocks. Integrate the resulting signed measure over each fine cell with constant density $M^{h-1}z_a/h!$ in labelled coordinates. The integer data $z_a$ share a single denominator in the replay. First form the raw untrimmed measure $\widetilde K$.

For an output cell $Mt_i=b_i+u_i$, the script computes the polynomial $W_b(u)$ from the unit-interval convolution in each block. The cycle factorial cancels the convolution denominator. On a sorted cell the relative density is $W_b(u)\prod_i(b_i+u_i)/M$; $W_b$ has degree at most $5-r$. The exact values certified are
~~~math
-\widetilde K(P)=\frac{24308743607}{24000000000},\qquad
\left|\frac{d\widetilde K}{dd}\right|
\le\frac{1659475160438697}{1638400000000000}
\quad\text{on all nonprime profiles.}
~~~
For the continuum bound the replay subdivides cells into smaller sliced cubes. On each one it bounds the polynomial by the cubic or quadratic Bernstein coefficients, or the affine vertex values, and computes the maximum coordinate product by filling the smallest tied coordinate floors first. This covers all angles in each cell, not just evaluation nodes. In the single affine cell $b=(0,5,7,7)$ it instead applies weighted AM–GM to the five nonnegative affine factors $\pm W_b,b_1+u_1,\ldots,b_4+u_4$ on each sign region. For any fixed positive rational vector $a$,
~~~math
 \prod_{i=0}^4 y_i\le \left(\prod_{i=0}^4 a_i\right)
           \left(\frac{1}{5}\sum_{i=0}^4 y_i/a_i\right)^5.
~~~
The sum is affine and its maximum over the full cell is at a binary vertex. The replay embeds the rational vectors and checks the estimate exactly.

Now restrict the fine angles to $x_i>\epsilon=10^{-30}$ before merging, and renormalize the resulting prime atom to $-1$. The discarded portion of a fine unit interval has scaled length at most $M\epsilon$. For a deleted coordinate in a merged block, its convolution changes by at most this amount; the other unit-interval convolutions have supremum at most one. If the coordinate is a singleton, its factor in the relative density product is at most $M\epsilon$. Summing over input cells, block maps, coordinates and cycle factors bounds the raw uniform density change by
~~~math
 230\max_a |z_a|\,5^5\cdot5\cdot4!\,M^5\epsilon<1.368\cdot10^{-16}.
~~~
For the raw total-variation change the same argument on the fine simplex replaces $M^5$ by $M$, giving a bound below $8.547\cdot10^{-22}$. This also bounds the change of the prime atom. The strict pointwise gap survives trimming.

## 2. Which observations survive

When specified output blocks have total angle at most .6, the unobserved fine labels have total at least .4. Each fine angle is strictly below .4, so at least two labels remain. The sum of the signs of their permutations, represented by cycle partitions, vanishes. Thus $K$ annihilates every such subset observation, including the empty observation.

For the earlier prime–divisor test, mark one output label of angle $x$ and a disjoint subset of angle $y$. In the partition sum, both the $y$-set and its complement independently cancel unless each consists of exactly one fine leaf. The first-placement region $x<.25,\ x+y>.6,\ x+2y<1$ would then require two fine angles above .35. No input cell allows that. This is a model identity for that first-placement form, not a claim about all W7 placements or about arbitrary weights on the factors of the integer divisor.

For H4, the selected prime factors are instead **literal output labels**, not divisor groups. The scoped geometry has one distinguished prime mark $t$ near .2095, unobserved angular mass $c$ near .398, and other selected marks summing to near .3925. Use sufficiently small fixed neighborhoods, so $t$ has floor 4, $c$ has floor 7, $4<20t<5$ is bounded away from both endpoints, and the listed floor combinations do not change. Once the selected output blocks are fixed, the unobserved fine labels again cancel unless there is just one. Consequently:
 
* For **two prime marks**, the only output floor cell is $(4,7,7)$. Its projected quadratic polynomial is zero. The script verifies all six coefficients by unisolvent exact evaluations with trimming included.
* For **three prime marks**, write the other two marked floors as $i\le j$. The only pairs have $i+j\in\{6,7\}$. The unobserved last leaf stays singleton. On each of these eight output cells the projected affine polynomial is zero.
* For **four prime marks**, five nonempty blocks are required, so only a rank-five fine cell with all blocks singletons survives. Such a cell contains floors $4,7$, and its three other floors sum to 5, 6 or 7. All 19 corresponding coefficients have been set to zero.

The [symmetric marked arithmetic comparison](symmetric-h4-prime-mark-comparison.md) derives the necessity of the following 31 independent scalar constraints in this model class. Here is their local polynomial form. Apart from those 19 rank-five coordinates, the pairs $(2,4),(3,4)$ force $z_{\mathrm{sort}(i,j,4,7)}=0$: any rank-five merge still leaves a floor-4 leaf and a floor-7 leaf and is already one of the hard zeros. The pair $(0,7)$ is automatic by these hard zeros or the prohibition on two input floor-7 leaves. For $(i,j)$ in
~~~math
 (0,6),\ (1,5),\ (3,3),\ (1,6),\ (2,5),
~~~
put, with unordered floor arguments in $z$,
~~~math
 A=z(i,j,4,7),\qquad B=z(i,j,0,3,7)+z(i,j,1,2,7),\qquad
 C=z(i,j,1,3,7)+\tfrac12 z(i,j,2,2,7).
~~~
Any rank-five merge in a mark other than $t$ is a hard zero, leaving precisely the signatures above in the $t$-block. Their projected polynomial is
~~~math
 A+B(20t-5)+C(4-20t).
~~~
For the $(0,3)$ signature clipping its floor-zero interval does not change the indicated linear segment: its unit convolution at $T=20t$ has the combination $(T-3-\alpha)-(T-4)-(T-4-\alpha)=5-T$ for $\alpha=M\epsilon$, and $T-4>\alpha$. The $(0,4)$ signature is already a hard zero. If one of the other marked angles is below the fine cutoff, all surviving terms vanish together, since those slots are singleton. The ten equalities $A=B=C$, together with the two extra zero coordinates and 19 hard coordinates, give the 31 constraints. The replay independently evaluates the trimmed projected affine polynomials themselves.

The model therefore gives the product answer for the scoped H4 observations against any full opposite profile. This claim is about those marked families, not every test with total exposure above .6. It does not cover other windows, including windows where the distinguished mark approaches a shifted mesh breakpoint, and does not assert or require that an arbitrary H4-like arithmetic comparison is known.

## 3. Earlier comparison gates

Before the fine trim the exact normalized values are
~~~math
K(B)=-\frac{1443939370423}{2917049232840},\quad
K(T_5)=-\frac{353947411787763329}{245032135558560000000},\quad
K(X)=-\frac{686412493321}{236280987860040}.
~~~
Here $B$ denotes balanced triples, $T_5$ the short-square XOR rank-five packet, and $X$ the rough rank-five-or-higher tail of the unweighted two-through-four test. The trim variation bounds above preserve all strict margins.

* **Balanced triples, full ordered units:** $|K(B)|<.49500002$; using $d(B)\ge\pi^2/12-3\delta$ gives $2(d(B)^2-K(B)^2)>.86284>.852905$.
* **Short-square XOR, full ordered units:** $K(T_6)=0$ by rank, so the favorable credit is at least $2d(T_5)-2|K(T_5)|+2d(R)d(T_6)>.22155$ at a sufficiently small floor, above .185744. The signed comparison is above $-.06762$ by $d(T_3-T_5+T_6)\to0$, $|K(T_3)|\le1/60$, and $|K(R)|\le28/15$.
* **Unweighted two-through-four, half-line units:** for rough cutoff $a=2/15$, inclusion-exclusion over the small angles shows $K(R_{\rm rough})=0$, since at most four angles can fall below $a$ on the support and their total is at most $8/15$. Thus $K(S)=1-K(X)$. The established angular enclosure $10.2067459<d(S)^2<10.2073279$ gives $9.2009273<\Pi(S,S)<9.2015094$, inside the earlier necessary null interval.

These are compatibility statements for the given continuous law. They neither decide the sign of the actual prime–prime term nor certify any integer counterexample.
