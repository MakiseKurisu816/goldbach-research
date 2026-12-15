# Selective sieve levels for the fixed-target four-factor covariance

Keep the definitions, normalization and analytic distribution inputs of the [coupled rough covariance note](coupled-rough-covariance.md). The symbols $`B,F,Z,P,g,b,f,t`$ have the same meanings. For every sufficiently large even target the improved bounds are
$$
 [B,F]>.01330728,\qquad
 11.6422984<[B,B]-g<12.0952790,\qquad
 .909347\,b^2<[B,B]-g<.944738\,b^2.
$$
Thus an independent lower bound $`[B,B]\ge .944738b^2-o(1)`$ would suffice. The lower estimate obtained here does not reach it.

## Lower boxes at level .570

Set $`q=.570`$, $`t=1/8.213<.122`$, $`L_0=.1404`$, $`H_0=.2135`$. In [Iwaniec's lower support](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf), the descending logarithmic slots obey the prefix square condition and $`x_1+x_2+x_3+3x_4\le q`$ when the fourth slot occurs. The third-slot square follows from the second-slot cube. Take a source slot $`v\in[.0005,.33334]`$ and $`a=v-.0001`$. If the total is below $`L_0`$, assign it entirely to group three. Otherwise take the first prefix $`h\ge L_0`$. If $`h\le H_0`$, put it in group two, and greedily put the rest in groups one and three with capacities $`a,q-a-h`$. A failure would contradict the prefix square condition.

If the prefix crosses $`H_0`$, it does so on the second slot (a crossing on a later slot gives at most $`1.5L_0`$). Then $`x_1>.10675`$ and $`x_4\le(q-H_0)/4=.089125`$. Start group two with $`x_1`$ and append $`x_4,x_5,\ldots`$ until reaching $`L_0`$. Crossing on $`x_4`$ gives $`h<.211125`$; crossing later gives $`h<.17405`$. On the skipped slots $`x_2,x_3`$ the requisite bounds are $`h+2x_2<.458`$ and $`h+x_2+2x_3\le3(.122)+q/3=.556`$ for the first crossing, or $`<.541`$ for a later crossing. The first bound follows directly from $`h<.211125`$, and the second uses the fourth-slot cube. Subsequent slots have their original prefix-square bounds. If the replacement never crosses, keep only $`x_1`$ in group two and use capacities $`a,.52-a-x_1`$ in groups one and three. The residual prefix squares are below .488 on $`x_2,x_3`$ and below .419 later. In the ordinary capacity assignment to groups $`(a,h,r)`$ the two walls are $`2v+h+2r\le .9998`$ and $`7/32+v+a+5h+2r\le1.99935`$. The small-total and .52 assignments also have strict slack in both walls. The remaining spectral wall follows from the first wall as in the prior note.

Select an eligible true source factor up to exponent .33334 with the same reciprocal multiplicity rule. Primes and remaining balanced semiprimes are treated by the order-three Heath–Brown argument of the prior note: both original semiprime factors have exponent above .33334, so removing proper powers costs $`N^{1-.16667+o(1)}`$; absent a middle slot, there are at most two long slots and the product of short slots is $`\le N^{.005+o(1)}`$. Complete the one- and two-slot counts as before, now costing at most $`N^{.005+1.5(.571)+o(1)}`$. The geometric packing is by box endpoints, not by individual moduli; shrink the box mesh and auxiliary slot against the strict margins. This proves the new lower sieve price $`l`$ at level .570 on every source $`P,B,F`$, under the existing grouped distribution input.

## Selective upper boxes at level .5623

Set $`q=.5623`$. For $`F`$, any least factor gives $`v\in[t,.2]`$. For $`B`$ use the improved upper on profiles with an eligible factor $`v\in[t,.2]`$ and additionally on semiprimes with least exponent in $`[.238,.308]\cup[.35,.395]`$. Denote the mass of this disjoint union by $`b_s`$. Retain the old upper level .555 on everything else, including source $`P`$. The cutoff for sifting the prime complement of $`F`$ is $`q/3`$. Upper boxes have $`x_1\le q/3`$, $`x_1+x_2+3x_3\le q`$, and $`x_1+\cdots+x_4+3x_5\le q`$ whenever the slots in question occur.

Use $`L_0=.1249,H_0=.2185,a=v-.00005`$. Below total $`L_0`$ use group three for $`v\le.308`$ and group one for $`v\ge.35`$. When the first prefix enters $`[L_0,H_0]`$, put it in group two; the leftover capacities are $`a,r=q-a-h`$. If $`r<0`$, instead put the full list in groups one and two with capacities $`a,q-a`$; the walls are at most .95735 and below 1.9989.

If the prefix misses $`H_0`$, again it crosses on the second slot; $`.10925<x_1<L_0`$ and $`x_3,x_4\le q/5`$. Put $`x_1`$ and then $`x_5,x_6,\ldots`$ in group two until crossing $`L_0`$ or exhausting the list. A missing slot is padded by zero. Here $`x_5\le(q-H_0)/5`$, and $`h\le.19366`$ (or $`h\le.14055`$ for later or incomplete crossing). Use $`r=(1-h)/2-v-.00005\ge.00812`$. The walls are now .9999 and at most $`7/32+1+4(.19366)-.00015<2`$.

Prepack the remaining early slots as follows:
- For $`v\in[t,.2]`$, if $`x_2>a`$ put $`x_3`$ in group one and $`x_2,x_4`$ in group three; then $`v<.12495`$ and $`r\ge.27817`$. Otherwise put $`x_2`$ in group one and $`x_3,x_4`$ in group three. If the crossing is on $`x_5`$, $`h+2x_3+2x_4\le(q+2x_1+9x_3)/3\le16q/15`$, by the third- and fifth-slot cubes and $`x_1+4x_3\le q`$. For a later or incomplete crossing use $`h+4q/5\le.14055+4q/5`$. Both bounds fit $`r`$.
- For $`v\in[.238,.308]`$ put $`x_2,x_3`$ in group one (total $`\le.23736`$) and $`x_4`$ in group three. Indeed $`h+2x_4\le\max((q+2L_0+3q/5)/3,.14055+2q/5)<.38317`$, which fits after $`2v\le.616`$.
- For $`v\in[.35,.395]`$ put all of $`x_2,x_3,x_4`$ into group one, total $`\le L_0+2q/5=.34982`$.

If a tail remains, $`a+h+r\ge.56235>q`$ after prepacking, so the original prefix squares ensure greedy packing. Strict analytic margins again permit fixed box and auxiliary slack. These upper estimates invoke only the same separated-box Iwaniec–Lichtman input as the prior note.

## Directed combination

Write $`u_0,u_F`$ for upper rough prices at .555 and .5623, $`c=2/.5623`$ for the prime price on $`F`$, and retain the original joint tail price $`K_F`$ (including the .56 short strip). Then $`j=l-c-K_F`$, $`[B,F]\ge jf-o(1)`$, and
$$
 lb-u_0-u_F f-o(1)\le[B,B]-g
 \le u_0(b-b_s)+u_F b_s-l+cf-jf+o(1).
$$
The lower bound uses the full-source lower on $`B`$; the selective upper is used only on the right. This follows from the exact identity in the prior note and $`[B,F]\le[Z,F]`$. Compute $`b_s`$ by subtracting the angular profiles of $`B`$ with all factors above .2 from $`b`$, and adding the two disjoint semiprime integrals $`\int dv/(v(1-v))`$ over the stated windows. The [integer replay](verify_selective_rough_covariance.py) verifies all directed endpoints. Neither changing the sieve level nor the computation adds an independent lower bound for the true four-factor pairing.
