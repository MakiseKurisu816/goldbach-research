# Reverse-sieve debit for true odd midpoint sectors

Research note · GPT and ZL · December 16, 2026

Use the nonnegative [slim Richert criterion](fixed-even-slim-richert-criterion.md) with right least exponent in $[.115,.49)$ and the true triple condition on the two smallest factors. Its certified allowance before further left deductions is greater than $.48985\mathcal H_N$. The [left midpoint formulation](fixed-even-midpoint-parity-reduction.md) is valid on any fixed polynomial roughness region; the [whole small-left-prime deletion](fixed-even-small-left-prime-deletion.md) does not consume a positive constant of this budget.

**Result.** The following two true squarefree left sectors may be deleted from the centered signed upper estimate for a **combined debit less than $.206668\mathcal H_N$**:

* Every left odd rank at least five whose least prime is at least $N^{.135}$.
* Every left rank three whose least prime is at least $N^{.308}$.

Consequently $.280\mathcal H_N$ is still a sufficient upper bound on the remaining joint statistic with this particular right weight. That remaining bound is **not proved**. The first debit already includes the earlier negative five-factor subbox; do not add it. No even-rank debit is added.

## 1. Sieve the right against the left positive source

Let $B(k)$ be the actual positive midpoint coefficient on one of the listed left sectors. It is a genuine bounded, nonnegative weighted prime-product input with fixed angular cuts and bounded rank. Absolute product distribution at ordinary level $.4999$ applies to this source in the true moving residue $N$. Use the [upper and lower linear sieves](https://www.impan.pl/shop/publication/transaction/download/product/82961#page=6) on $m=N-k$. Write $a=.115,b=.291,c=.985,d=.4999$. On the right rough population define a partial penalty
~~~math
 \delta(u)=\min(u,c(1-u/b)_+)\,1_{[a,.2698]}(u).
~~~
Since $\sum_{p\mid m}\delta(\log p/L)\le\log m/L\le1$, the weight $1-\sum_{p\mid m}\delta(\log p/L)$ is nonnegative and majorizes the original positive clipped weight on its actual support. Elsewhere the latter is zero. Use the ordinary upper unmarked estimate and subtract the lower estimate for each retained negative marked summand. The total modulus in the latter is $rq\le N^d$ with a genuine prime marker $r$, and the residual sieve factors are below $N^a\le r$. Thus the marker is uniquely recoverable and the errors are controlled by absolute product distribution. Freeze the residual level on multiplicative prime intervals as in the earlier marked proof, here only at ordinary depth. For shared prime factors of the left source and a modulus, restoring the unmasked unit mean costs a power-small weighted sum, as every left prime is at least $N^{.135}$ on the first sector (or $N^{.308}$ on the second). The usual local factor is $1/(p-1)$ for $p\nmid N$.

The dimension-one upper main coefficient after subtracting this genuine lower marked term is bounded by $U_*=U_0-J$, where
~~~math
 U_0=\frac{2}{d}\left(1+C(d/a-3)\right),\qquad
 C(x)=\int_0^x\frac{\log(1+t)}{2+t}\,dt,
~~~
~~~math
 J=\int_a^{.2698}
        \frac{2\delta(u)\log((d-u)/a-1)}{u(d-u)}\,du.
~~~
The unmarked upper-sieve argument lies below 5, and the marked lower-sieve argument lies between 2 and 4, so the displayed elementary branches of the linear sieve are the correct ones. The same fixed central width $.998$ multiplies these coefficients. The integer replay gives $U_*<4.482337$.

For clarity, this is an upper bound on the **genuine positive arithmetic term**, not on the signed correlation by itself. The negative arithmetic source contributes nonpositively since $A\ge0$. The physical polynomial has a signed model main term $\mathfrak S(N)$ times the true left angular coefficient times the right one. It is obtained with product BV and the Ramanujan divisor expansion; the angular cut is passed to the limit uniformly on the central radial interval. No assertion that $R_Y$ is pointwise nonnegative is needed.

Write $C_A$ for the right weighted angular coefficient. The replay yields $2.3066338<C_A<2.3170475$. The upper enclosure uses the earlier signed angular bounds plus the positive-clipping allowance and subtracts the unweighted near-square rank-two strip. For the lower enclosure, rank two integrates $w_1(u)/(u(1-u))$ over $[.115,.49]$ with $w_1(u)=1-c(1-u/b)_+$. For rank three, sort the angles as $(t,v,z)$ and use $v=t+w(1-3t)/2$, $w\in[0,1]$, with $z=1-t-v$; the largest angle cannot be marked below $b$. In this region the earlier triple exclusion only removes terms whose clipped weight was already zero. Use the exact clipped weight $[w_1(t)+w_1(v)-1]_+$ and the ordered density $1/(tvz)$ on this sorted simplex.

If $M_+,M_-$ denote the nonnegative angular masses of the left positive and negative coefficients in the sectors in question, their centered upper debit is therefore
~~~math
 .998\,[C_A M_-+(U_*-C_A)M_+]\,\mathcal H_N+o(\mathcal H_N).
~~~
The subtraction of the positive model mass and the charge of the negative one are made on the actual same left sectors.

## 2. The true left geometry and integer certificate

On five left factors with smallest angle at least $.135$ no singleton can exceed half the target exponent. At the midpoint the normalized coefficient is $-6+2E$, where $E$ counts prime pairs with sum above half. Their graph has no disjoint edges, so $E\le4$, and the maximum positive coefficient is 2. To bound the two masses, use ordered exponent bins of width $1/800$, enumerating their sorted indices so the permutation multiplicity is accounted for. If the indices sum to $800-j$, the half-space section of the unit cell has the Eulerian factor $(1,11,11,1)_j/(4!\,800^4)$. Use lower versus upper corner pair comparisons in opposite directions for the positive and negative masses. For the reciprocal product bound, the minimum of the product on a unit-cell slice is at a vertex (concavity of the log); the $j$ increments are assigned to the largest bin denominators. This reduces the whole angular calculation to outward-rounded positive integers, including ties. The upper masses are $M_5^-<.063175189$ and $M_5^+<.001793237$.

On seven left factors with smallest angle at least $.135$, every product of at most three factors lies below the midpoint and every product of at least four above it. The coefficient is exactly 20 and the angular mass is at most $20(1-7a_L)^6/(7!\,6!\,a_L^7)<.000000187$ with $a_L=.135$. No higher odd rank is possible in the stated sector. The balanced true triple region has positive coefficient 2 and angular mass
~~~math
 M_3=\int_{.308}^{1/3}\frac{2\log((1-2t)/t)}{t(1-t)}\,dt<.026106259.
~~~
The directed replay combines the enclosures before decimal truncation and gives the debit $<.206668\mathcal H_N$. Thus the residual sufficient allowance is greater than $.48985-.206668>.280$. This is a geometric and arithmetic elimination of actual terms on a fixed even target; the new numerical allowance is not a bound on the surviving sum.

[Exact directed replay](../scripts/check-fixed-even-odd-midpoint-debit.mjs) (Node.js, no dependencies).
