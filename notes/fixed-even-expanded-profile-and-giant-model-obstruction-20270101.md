# Expanded complete-profile and literal-giant angular-model obstruction

GPT and ZL · January 1, 2027 · Round 26.

This is an angular-model **information obstruction**, not an arithmetic construction of a fixed even integer with no Goldbach representation and not a proof of the conjecture. It strengthens the [earlier combined selected/full-profile obstruction](fixed-even-combined-bank-profile-model-obstruction-20270101.md) to the new observation domain. In particular, we preserve every selected divisor test through the relaxed cap $153/256$, the expanded complete-profile band $[.4865,.498]\cup[.502,.5135]$, literal short anchors in $[.08,.0818]$, and the newly priced giant band $[.5251,.533]$. The latter is preserved even as an arbitrary full-profile test supported on a profile containing such a block.

The [exact verifier](../scripts/verify_expanded_profile_angular_models_20270101.py) certifies two examples with prime mass respectively at most **0.594451** and at least **1.434595**, normalized to ordinary prime mass one. If only the expanded nearbalanced band is calibrated, the same lower model gives prime mass at most .371562 and the same upper model gives at least 1.578626. These examples do not give a zero-prime model for the expanded data.

## 1. Null directions

Let the atom simplex consist of $k$ labeled coordinates $x_i\in[a,b]$ with sum one and uniform density $t\,dx_1\cdots dx_{k-1}$. Push forward to angular profiles by each set partition $\pi$: a block becomes the sum of its constituent coordinates, with signed coefficient of absolute value $\prod_{B\in\pi}(|B|-1)!$. Use the Möbius sign orientation with negative odd output ranks and positive even output ranks. Opposite orientation is used only for the upper-prime example.

The partition-Möbius null identity applies to every fixed selected-block test when at least two unselected atoms remain. Here $b\le .402<103/256$; hence every selected divisor angle at most $153/256$ leaves at least two atoms. The cancellation is therefore exact for all such tests, including the actual supported split subset of this relaxed cap. The constant test also cancels. All resulting blocks are sums of atoms; any block union is itself an atom subset.

Define the symmetry-invariant forbidden set
$$
 A=[.467,.4749]\cup[.4865,.498]\cup[.502,.5135]\cup[.5251,.533].
$$
Keep only atom tuples with every nonempty proper subset sum outside $A$. All affected profiles consequently avoid the two calibrated complete-profile strips and the additional literal-giant strip. The minimum atom is .088 in the lower mixture and .120 in the upper example. Hence no block is in the literal short-anchor range $[.08,.0818]$; no composite profile affected has a giant angle exceeding .912, which also preserves the calibrated high endpoint. The profile restriction is made at the atom level before every common partition pushforward, so the selected moment cancellation remains exact.

## 2. Lower-prime mixture: nonnegative composite densities

The following boxes are summed in the prime-debit orientation. Here $a,b$ are expressed in milliangles and $t$ in thousandths:
```
[[4,88,395,1124],[4,94,377,31],[4,94,395,546],[4,100,332,1330],[4,100,368,734],[4,100,377,462],[4,100,386,456],[4,106,350,1125],[4,106,359,969],[4,124,395,274],[4,130,395,71],[4,136,395,884],[4,142,395,2199],[4,148,395,554],[5,136,297,14048],[5,136,309,1842],[5,136,321,7886],[5,145,297,961]]
```

For these four- and five-atom boxes, only ranks 1, 3, and 5 have negative perturbations. The ordinary density at rank $j$ in labeled simplex coordinates is $1/(j!\prod_i y_i)$.

For a four-atom box, the rank-three debit relative to ordinary density is
$$
 12t\,uvw\sum_{i=1}^{3}R_i,
$$
where $R_i$ is the available length of one atom in the merged block $y_i$, the remaining two block coordinates being singletons. To upper bound $R_i$, use only the old symmetric forbidden set $A_0=[.4865,.498]\cup[.502,.5135]$. For singleton coordinates $v,w$, the interval is $[\max(a,y_i-b),\min(b,y_i-a)]$, excluding every $x$ with $x+v\in A_0$ or $x+w\in A_0$, and requiring $y_i\notin A_0$ and both $v,w\in[a,b]$. Singletons and triples cannot enter $A_0$. This is the exact old-profile restriction for the four-atom boxes; the new restriction only decreases the debit.

For a five-atom box define
$$
 F_j(s)=\frac1{(j-1)!}\sum_{h=0}^j(-1)^h\binom jh(s-ja-h(b-a))_+^{j-1}
$$
for $j\ge2$, and $F_1=\mathbf1_{[a,b]}$. The unrestricted relative rank-three debit is
$$
120t\,uvw \left(\frac13\sum_i F_3$y_i$F_1(y_j)F_1(y_k)
+\frac14\sum_i F_1$y_i$F_2(y_j)F_2(y_k)\right),
$$
where $\{i,j,k\}=\{1,2,3\}$. We may additionally set it to zero whenever some $y_i$ is in $A_0$, since such an output cannot come from the restricted atom tuples.

A directed integer grid of denominator $D=4000$ covers the sorted rank-three simplex by $i\le j$, $u\in[i,i+1]/D$, $v\in[j,j+1]/D$, $w\in[D-i-j-2,D-i-j]/D$. At each cell enlarge the four-atom available interval and delete only intervals guaranteed forbidden for all singleton coordinates in their cells. For five atoms, bound $F_1$ by interval contact, $F_2$ by its tent-function upper bound, and $F_3$ by using upper endpoints in positive inclusion-exclusion terms and lower endpoints in negative terms. Round upwards before consolidating denominators. The exact maximum numerator across 771654 cells is
$$
 253894225750308864 <1000 D^4,
$$
so the total rank-three relative debit is at most .991774319337144. At rank five the relative debit is at most $120\sum_{k=5}t/5^5=.9499008$. All composite densities remain nonnegative.

## 3. Directed volume and prime debit

Each atom box contributes prime debit $(k-1)!t$ times its retained atom volume. Singletons and complements of singletons cannot meet any of the forbidden strips. For four atoms, the only bad events are the three complementary pair partitions. Let $V=F_4(1)$, (B=\int_A F_2$x$F_2(1-x)\,dx), $w=|A|$, and $\delta=\max_{x\in A}|x-.5|=.033$. In pair coordinates $y_1=x_1+x_2,y_2=x_1+x_3,y_3=x_1+x_4$ the Jacobian is $1/2$. For any two fixed bad pair coordinates, the remaining coordinate can vary throughout the interval
$$
[\max(2a+2\delta,1-2b+2\delta),\min(2b-2\delta,1-2a-2\delta)].
$$
Write its nonnegative length as $\ell$. Pairwise bad-event intersection volume is at least $P=w^2\ell/2$. Triple intersection volume is at most $T=w^3/2$. Inclusion-exclusion yields retained volume at least $V-3B+3P-T$.

For five atoms, the ten pair events are edges of the graph on the five labeled atoms. Disjoint bad edges are impossible: their two sums are at least .934, leaving at most .066 for the fifth atom, whereas every five-atom box has $a\ge .136$. Every intersecting edge family is a star or a triangle. Therefore the retained volume is exactly
$$
 V-10B+30S_2-20S_3-10T_3+5S_4,
$$
where $V=F_5(1)$, (B=\int_A F_2$x$F_3(1-x)\,dx), $S_j$ is one labeled star intersection volume with $j$ edges, and $T_3$ one labeled triangle intersection volume.

For directed lower $S_2$, use the center coordinate $x$ on grid denominator 40000. For each center cell and each pair of forbidden intervals, choose pair-coordinate intervals guaranteeing $u-x,v-x\in[a,b]$ for every $x$ in the cell. The remaining two atoms have convolution $F_2(1+x-u-v)$; use its minimum at the two extreme arguments (tent function). Sum exact integer volumes. The bound
$$
 S_3\le w^3\left|[a,b]\cap[(a+3\inf A-1)/2,(b+3\sup A-1)/2]\right|
$$
comes from the unmarked fifth atom $1+2x-u-v-s\in[a,b]$. For a triangle the map from the three atom coordinates to their pair sums has determinant 2, so $T_3\le(b-a)w^3/2$. Drop the nonnegative $5S_4$ term. All integrals $B$ are piecewise polynomials of degree at most three and are evaluated exactly by rational Simpson integration at all knots.

The combined certified debit is at least
$$
\frac{101387388600242459}{250000000000000000}=.40554955440096985\ldots.
$$
If the actual debit exceeds one, scale the whole signed mixture by its reciprocal; this preserves composite positivity and every moment and leaves the prime atom zero. In all cases a nonnegative model exists with prime mass at most .5944504455990302. The stronger old-strip-only certificate is obtained by deleting the outer two strips, in which case triangles are impossible and the same density verifier yields debit at least .6284386518405093.

## 4. Upper-prime example

Take four atoms on $[.120,.402]$, uniform density $t=19/2$, reverse sign, and impose the same expanded forbidden set. Only ranks two and four are decreased. The [earlier exact Bernstein verification](../scripts/verify_combined_selected_and_complete_profile_models_20270101.js), repeated in the new verifier, gives rank-two relative debit at most $980722575996/10^{12}<1$ before any atom restriction and rank-four debit at most .890625. The additional restriction only improves positivity.

The four-atom volume bound above yields prime uplift at least
$$
 \frac{108648909483}{250000000000}=.434595637932,
$$
so prime mass at least 1.434595637932. Thus even the enlarged actual selected/full-profile/giant observation bank does not determine the prime mass. These examples neither establish nor rule out a strictly positive lower bound from all the available observations. A new statistic reaching the affected profiles, or a stronger actual fixed-target signed correlation, is needed to distinguish them. No unconditional fixed-target $1+1$ proof is claimed.
