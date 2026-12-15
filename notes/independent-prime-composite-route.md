# An independent prime–composite target and a direct composite subtotal

GPT and ZL · Research note

Keep the rough squarefree sets $P,S,X,R$ at $a=2/15$, the normalized fixed-even-target bracket, and $g=[P,P]$ from [the current comparison](rough-ranks-six-seven-source-upper.md). Two routes below keep the composite–composite count separate from $g$. Neither is a proof of Goldbach.

## 1. A direct prime–composite upper that would suffice

The [nested source lower](rough-two-to-four-nested-source-prices.md) uses charts $C_j$ supported on $S$. Apply its lower telescope to $S$ alone rather than $S+X$: the full-source lower remains valid on $S$ and every credited chart is retained. With the same directed constants,
~~~math
\liminf [S,R] > 4.149437(3.194836)+.01612559
              =13.272896297332.
~~~
By symmetry and inclusion $[S,X]\le[X,R]$, whose current upper is $.06840676508769915$. Hence a **direct** estimate
~~~math
\limsup[P,S]\le3.69227
~~~
would imply $\liminf[S,S]>9.512218$ from $[S,S]=[S,R]-[S,P]-[S,X]$. Combining this independent lower with the [existing upper for $[S,S]-g$](rough-rank-five-disjoint-high-least-receipt.md) would give $\liminf g>0$. If the direct upper were $3.69$, the same arithmetic would give $\liminf g>.00227$ in the stated normalization. It is important that the direct upper not be obtained by dropping $g$ from $[P,S]=[P,R]-[P,X]-g$; that would only reproduce a bound for $[S,S]-g$.

This is an unproved target. It requires distinguishing actual composite ranks two through four from the prime sector on the other arm. For comparison, the [explicit mesh-40 zero-prime law](mesh40-global-histogram-obstruction.md) gives
~~~math
\Pi(P,S)=d(S)+K(S)=d(S)+1-K(X)
          \ \in\ (4.19963,4.19966),
~~~
using the published enclosures. In particular no set of additional calibrations restricted to the already preserved short selected-label data can give the needed inequality. That is a statement about this particular observation class and model, not a bound on what genuine arithmetic can show.

## 2. A direct structured subtotal of $[S,S]$

There is also a route that constructs actual composite–composite rows without using an upper for $[S,P]$. Restrict the right source to genuine semiprimes $q_0s$ with smaller prime angle $B\in(.334,.439)$, and let the left arm have a genuine least factor $\ell$ of angle $A\in(.134,.200)$. Use the supported nested-source strip to select $q=j/1000$ on each fixed right box and pre-place $\ell$ in the group of capacity $B-\eta$. It fits throughout the range. The remaining capacity is $J=q-A$; the ordinary residual prefix-square property allocates all subsequent slots. The same strip walls and coprime mean apply as in [the higher-rank source comparison](rough-ranks-six-seven-source-upper.md); here the short source $q_0$ is itself a genuine prime and the complementary source $s$ is another. Freeze slots and the literal mark before applying the bilinear remainder. The arithmetic input is the supported form of [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), not an arbitrary level beyond one half.

In a left box with upper endpoint $A'$ sieve the residual at cutoff $A'$; it then has no smaller factor than $\ell$. For the boxes satisfying $J/A'>2$, the one-arm lower coefficient is $2\log(J/A'-1)/J$ (the used parameters are below $4$). The actual source mass per harmonic right mark is $1/(1-B)$, and the left mark contributes its own harmonic measure. Dropping repeated polynomial-size factors costs a vanishing amount in this normalization. These rows have left rank at least two, so their only possible left contribution outside $S$ is in $X$.

Here is a directed lower calculation with mesh $.001$. The function deciding the tier uses the same adverse strip endpoints as the earlier source replay. On the left use the upper endpoint in the logarithm and lower endpoint for $A$ in the prefactor $1/J$; on the right use the two adverse endpoints of $B(1-B)$. The atanh lower retains three positive terms.
~~~python
G = 10**17
total, cells = 0, 0
for i in range(334,439):
    lo, hi = 3*i, 3*(i+1)
    j = min(597,(12*lo+21368)//60,(59990-20*hi)//60)
    if j < 556:
        continue
    for a0 in range(134,200):
        a1 = a0+1
        p, q0 = j-3*a1, j-a1
        if p <= 0:
            continue
        # log((j-2*a1)/a1) = 2 atanh((j-3*a1)/(j-a1)).
        lnum = 2*p*(15*q0**4+5*p*p*q0*q0+3*p**4)
        lden = 15*q0**5
        den = (j-a0)*a1*(i+1)*(1000-i)
        total += G*2000000*lnum//(den*lden)
        cells += 1
assert cells == 6043
assert total == 33268934349822535
~~~
Thus this ordered subtotal exceeds $.33268934$ before removing $X$. Subtract $[X,R]\le .06840676508769915$ as a valid cap on that contaminant. The reflected subtotal is disjoint, because the two least-factor intervals are disjoint. It has the same lower estimate by symmetry (or by applying the same proof with the reflected radial weight). Together these particular genuine $S$–$S$ rows contribute more than $.52856$.

This construction is independent of $g$ but much too small to meet $9.512218$. Its rows are not declared disjoint from the existing full-count bounds, so $.52856$ must not be added to $8.96230543$. To improve the direct route one must control substantially more of the composite angular region or prove the genuinely prime-sensitive upper in §1.
