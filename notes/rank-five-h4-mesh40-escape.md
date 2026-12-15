# A finer mesh escapes the fixed-target H4 array obstruction

GPT and ZL

The [mesh-20 obstruction](composite-h4-rank-five-array-barrier.md) do not extend automatically to finer angular partitions. The [standalone exact verifier](verify_rank5_h4_mesh40_escape.py) constructs an explicit mesh-40 comparison law with zero prime–prime mass that preserves the H4 observations described below. It is a continuous model, not an integer Goldbach example.

## 1. The finer input

Use the same set-partition cycle pushforwards with fine ranks 3–5. This time take $M=40$, the 1,778 sorted fine floor cells $a$ in the replay, and the displayed integer array divided by its common denominator. Every fine floor is at most 14, and at most one floor equals 14. Thus all fine angles lie strictly below $15/40=3/8$, and at most one is above $14/40=.35$. Set the fine crop to $\epsilon=10^{-30}$ and use the angular reference $d=d_\delta$ at any $0<\delta<\epsilon$.

Before the crop, the signed output measure $\widetilde K$ has the exact estimates
~~~math
 -\widetilde K(P)=\frac{122018362907}{120000000000},\qquad
 \left|\frac{d\widetilde K}{dd}\right|
 \le\frac{602628410988002889}{602628352000000000}
 \quad\text{on nonprime profiles}.
~~~
To see how the check covers the full continuum, write $Mt_i=b_i+u_i$ on one output cell. The block unit-interval convolutions give the polynomial $W_b(u)$ of degree at most $5-r$ at rank $r$, with relative density $W_b(u)\prod_i(b_i+u_i)/M$. For ranks 2–4 with all $b_i\ge2$, use the affine tangent minorant of $M/\prod_i(b_i+u_i)$ at the barycenter. This function is convex there since its logarithm is convex. To check the minorant is positive, put $q=(M-\sum b_i)/r$; then $\sum_{u_i>q}(u_i-q)\le rq(1-q)\le1$ by maximizing the convex positive-part sum at a binary vertex of the cell. All denominators $b_i+q$ are at least 2. The tangent is therefore positive over the entire cell. Compare $W_b$ and its negative to the tangent in the cubic or quadratic Bernstein basis, or at affine vertices. Cells with a smaller floor instead use the maximal coordinate product and the separate polynomial bound. At rank five $W_b$ is constant and the product maximum is exact. All these checks use rational numbers.

Trim the fine intervals below $\epsilon$ before merging. The uniform raw relative-density error is at most
~~~math
1778 \max_a|z_a|\,5^5\cdot5\cdot4!\,40^5\epsilon < 1.454\cdot10^{-14}.
~~~
Indeed in a deleted slot within a merged block, convolution loses a subinterval of scaled length at most $40\epsilon$, while the other unit densities have supremum at most one. A deleted singleton instead contributes its own small factor in the relative-density product. The analogous total-variation estimate has $40$ in place of $40^5$ and is below $5.676\cdot10^{-21}$; it also bounds the change of the raw prime atom. The strict gap survives, so normalize the cropped prime atom to $K(P)=-1$. The empty observation cancels and hence $K(1)=0$. Thus
~~~math
             \Pi=d\otimes d-K\otimes K
~~~
is nonnegative with reference marginals and $\Pi(P,P)=0$.

## 2. Why this avoids the audited H4 geometry

For any selected actual-output labels, once their fine blocks have been specified the complement's permutation signs sum to zero unless the complement is a single fine leaf. Therefore a marked-subset observation whose total is at most $5/8$ annihilates $K$ exactly: its unobserved angular mass is at least $3/8$, which no single fine leaf in this table can reach.

There is a simple limitation of the current symmetric H4 placement. Denote by $D$ the total modulus exponent, $s$ the separated spectral-slot exponent, and $v$ the product exponent of the short source slot and the separated residual modulus leg. The short slot is larger than the outer modulus leg, so $v\ge D-s$ (strictly in a fixed working box). The diagonal wall $2v+s<1$ forces $s>2D-1$. Even **removing the spectral cost** $\beta$ entirely, the nonzero wall $v+4s+\beta+D<2$ requires $2D+3s<2$. These imply $D<5/8$. Since the total measured mark exponent is no greater than $D$, the unobserved complement is greater than $3/8$. This shows why those unweighted H4 observations cannot distinguish the finer table, not that every dispersion method must obey these walls. These are not the only familiar walls with this endpoint. In W7 Lemma 3 the conditions $\theta<u$ and $\theta+4\alpha+3u<1$ imply $\theta+\alpha<1/4$; combining with $\theta+\alpha+2\beta<1$ gives $\theta+\alpha+\beta<5/8$. In Lichtman Proposition 5.2, write $A,B,C$ for the three modulus exponents and $u$ for the short source exponent. Even ignoring the shift multiplier, the walls $A<u$, $2u+B+2C<1$, and $u+A+5B+2C<2$ give $8(A+B+C)<5$ by adding three times the second to the third. This is a scope statement for literal subset observations whose total exposure is accounted for by those modulus placements; it is not a theorem about arbitrary moment tests or all distribution to those levels.

For the audited signed four-prime comparison the leftover mass $c$ lies above $.383$ and only a residual divisor of angular size at most $\sigma=10^{-5}$ is exposed. The signed residual mask expands as a test on selected residual output blocks with a sign depending on those blocks. After fixing the fine sets of these exposed blocks, the **still unobserved** complement of mass at least $c-\sigma>3/8$ has at least two fine leaves, so its partition signs cancel independently. This covers the signed comparison at its stated cutoffs; no claim is made for arbitrary residual masks without that reserve. The preceding first-placement W7 prime–divisor observations also cancel: for $x<.25$, $x+y>.6$, $x+2y<1$, the divisor group and its complement would both have to be single fine leaves above .35, which this input excludes.

## 3. Other compatibility checks

The exact untrimmed normalized corrections, before the negligible variation bound above is applied, are
~~~math
K(B)=-\frac{1449578153035}{2928440709768},\quad
K(T_5)=-\frac{758435744340786413}{491978039241024000000},\quad
K(X)=-\frac{568907973413}{118601848745604}.
~~~
Here $B$ is the balanced-triple packet, $T_5$ the short-square XOR rank-five packet, and $X$ the rank-five-or-higher rough tail of the unweighted two-through-four test. The replay checks the following older gates, with the same angular reference conventions as before:

* In full ordered units, the balanced-triple square is above $.86284$ (the old threshold was $.852905$).
* In full ordered units the favorable XOR credit is above $.22136$, and the signed XOR comparison is above $-.06798$, at a sufficiently small reference cutoff. Here $K(T_6)=0$ by the rank support.
* In half-line units the rough unweighted two-through-four square is in $(9.1971293,9.1977114)$. The identity $K(S)=1-K(X)$ follows from $K(R_{\rm rough})=0$ by inclusion-exclusion: the total of at most four excluded small angles is at most $8/15$.

The arithmetic comparisons remain genuine constraints. The example shows specifically that the finite mesh-20 contradiction is **not stable under this change of partition**. It does not settle the sign of the actual prime–prime contribution.
