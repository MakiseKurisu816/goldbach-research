# Clip every high negative coefficient in the direct Goldbach criterion

Keep the original symmetrized half-line normalization of the [rank-four mixed-row identity](rank-four-mixed-elimination-goldbach-criterion.md), with $`E=U_1-P`$, $`R=-E\,1_{\mathrm{rank}\ 4}`$ and $`g=[P,P]`$. One cannot delete the whole negative rank-six block using that identity while preserving its positive independent-reference margin. Here one can instead **clip all higher negative spikes at a fixed finite height**, while keeping that margin.

For $`\tau\in(0,1/2)`$ define nonnegative weights
$$
 D_\tau=(-E-\tau)_+1_{\mathrm{even\ rank}\ge6},\qquad
 X_\tau=R+D_\tau,\qquad Y_\tau=E+X_\tau.
$$
Then $`Y_\tau`$ has no rank-four part, agrees with $`E`$ at rank two, and is $`\max(E,-\tau)`$ at every higher even rank. Exactly the same real fixed-target transfer as before gives
$$
 g=[Y_\tau,Y_\tau]-[X_\tau,X_\tau]
                      -4d(X_\tau)+2[P,X_\tau]+o(1). \tag{1}
$$
Indeed $`0\le X_\tau\le |E|`$ on its support, so compact approximation and the bilateral absolute rank and face estimates give $`[X_\tau,U_1]=2d(X_\tau)+o(1)`$ in both orientations. This calculation cancels the mixed terms rather than estimating their signs separately.

## Rank six has exactly one negative sorted vertex

The rank-six linear weight is affine on each chamber cut out by the half-subset walls in its angle simplex. At a boundary of the simplex it vanishes, by cancellation of a zero angle. At an interior vertex five independent walls with sign vectors in $`\{\pm1\}^6`$ give the kernel ray. Its coordinates are proportional to the absolute five-by-five cofactors. Such determinants are divisible by $`2^4=16`$ by subtracting one row from the others, and at most $`5^{5/2}<56`$ by Hadamard. Thus every interior vertex is among normalized six-tuples of positive integers in $`\{1,2,3\}`$.

The 28 sorted cases give a single negative vertex, $`(1,1,1,1,1,3)/8`$, where $`E=-1/2`$. Every other vertex is nonnegative. No chamber contains two placements of the exceptional largest slot, since a triple containing one such slot but not the other gives opposite sides of the half wall at the two vertices. Consequently if $`E<-t`$, $`0<t<1/2`$, the point belongs to one of the six copies of
$$
      (1-u)v+u\Delta,\qquad u=1-2t,\quad
      v=(1,1,1,1,1,3)/8 ,
$$
where $`\Delta`$ is the full unit simplex (permuting the six coordinates as needed). This follows by writing the point as a convex combination of chamber vertices: the exceptional vertex must have weight greater than $`2t`$.

There is also an exact sign description. For the largest angle $`w`$ put $`\beta=1/2-w`$ and let $`x_1,\ldots,x_5`$ be the other five slots. On a negative chamber the largest slot is the exceptional vertex's large label, and every pair of remaining slots has sum greater than $`\beta`$ (the triple formed by adding the large slot is over the half wall). Therefore the complement expansion on the five slots leaves only the empty set and singletons:
$$
             (-E)_+=4\left(\beta-\sum_{i=1}^5(\beta-x_i)_+\right)_+
             \qquad\text{at rank six.}
$$
Conversely a positive right side forces every such pair above $`\beta`$, so the same expansion verifies the formula there. For $`w\ge1/2`$ both sides vanish. This is about the exact weight on each row, not a distribution assumption.

## Directed angular cost of clipping

Let $`a_k=d(E^2 1_{\mathrm{rank}\ k})`$ be the energies in the [one-arm energy note](linear-divisor-actual-even-rank-energy.md#exact-angular-squares-by-rank). For ranks at least eight, $`(x-\tau)_+\le x^2/(4\tau)`$ gives
$$
 d(D_\tau\,1_{\mathrm{rank}\ge8})\le
                    \frac{1-a_2-a_4-a_6}{4\tau}.
$$
For rank six the homothetic simplices above have coordinate volume $`u^5/5!`$ each, and product of the six coordinates at least $`3(1-u)^6/8^6`$. The angular density is divided by $`6!`$. Integration of the superlevel estimate, with $`u=1-2t`$, gives
$$
 d(D_\tau\,1_{\mathrm{rank}\ 6})
 \ \le\ \frac{6\cdot8^6}{3\cdot6!\cdot5!\cdot12}
            \left(\frac{1-2\tau}{2\tau}\right)^6 . \tag{2}
$$
Here $`\int_0^s u^5(1-u)^{-6}\,du\le (s/(1-s))^6/6`$, followed by the Jacobian $`1/2`$ from the layer-cake variable.

A rational check suffices for **$`\tau=.425`$**, not just $`.5`$. It gives $`d(X_{.425})<.5`$, and the more conservative choice $`\tau=.43`$ gives $`1-2d(X_{.43})>.00054`$. This last margin is a property of the independent angular comparison only; it is not a margin in (1) on actual reflected lines. Here is a compact replay of the relevant inequalities (the classical bound $`\pi<355/113`$ is more than sufficient).

~~~python
from fractions import Fraction as Q
from itertools import combinations_with_replacement
from math import factorial

negative=[]
for x in combinations_with_replacement(range(1,4),6):
    s=sum(x)
    v=sum((-1)**mask.bit_count()*
          max(0,s-2*sum(x[j] for j in range(6) if (mask>>j)&1))
          for mask in range(64))
    if v<0:
        negative.append((x,Q(v,s)))
assert negative == [((1,1,1,1,1,3),-Q(1,2))]

p=Q(355,113)
log2lo=2*sum(Q(1,(2*j+1)*3**(2*j+1)) for j in range(18))
log2hi=log2lo+2*Q(1,3)**37/(37*(1-Q(1,9)))
unit=10**18
zeta3lo=Q(sum(unit//n**3 for n in range(1,10001)),unit)
mu_hi=p*p*log2hi/3-3*zeta3lo/2
assert mu_hi<Q('.477278')

def energy_lo(k):
    odd_h=Q(0)
    s=Q(0)
    for j in range(1,101):
        odd_h+=Q(1,2*j-1)
        s+=((j+Q(1,2))*odd_h-Q(j,2))/(2*j+1)**(k+1)
    return 2**(k+4)*s/p**2
e8=1-(4*log2lo-2)-energy_lo(4)-energy_lo(6)
factor=Q(6*8**6,3*factorial(6)*factorial(5)*12)
def upper(t):
    return mu_hi+e8/(4*t)+factor*((1-2*t)/(2*t))**6
assert upper(Q('.425'))<Q(1,2)
assert 1-2*upper(Q('.43'))>Q('.00054')
~~~

Thus one may discard all rank-four mixed rows *and* clip every large negative higher-rank coefficient in the surviving first square. The cost is an explicitly larger $`X_\tau`$-square and threshold in (1), so this is a new tradeoff rather than an independent extra credit. No lower bound for the optimized signed difference in (1) is asserted. Even this trimmed direct criterion still requires a genuine fixed-target arithmetic estimate for 1+1.
