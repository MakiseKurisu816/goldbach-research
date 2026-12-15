# A nonuniform pair weight lowers the four-factor sufficiency threshold

Keep the setup and selective upper and lower sieve inputs of the [four-factor covariance note](selective-rough-covariance.md). A different additive pair cover of the genuine tail source replaces its existing marker charge. The resulting bounds for all sufficiently large even targets are
$$
 [B,F]>.01617375,\qquad
 .909347\,b^2<[B,B]-g<.944514\,b^2 .
$$
The lower endpoint is unchanged. The independently sufficient lower bound on $`[B,B]`$ is now $`.944514b^2-o(1)`$; it is still not established.

## Pair cover

With the nonnegative step function $`a`$ listed in the [integer replay](verify_nonuniform_pair_cover.py), put
$$
 h(x,y)=.1+.56(.4-x-y)
       +a(x)((1-x)/4-y)+a(y)((1-y)/4-x).
$$
For a tail profile of $`k\ge5`$ prime factors with total $`S\le1`$, summing the signed kernel $`h`$ over pairs gives a constant at least one, the additional nonnegative amount $`.56(.4\binom{k}{2}-(k-1)S)`$, and individual contributions $`a(x_i)((k-1)(1-x_i)/4-S+x_i)\ge0`$. Thus its positive part gives an upper-sieve cover without discarding favorable cancellation twice.

For $`s=x+y\le.36`$ use total pair level .56, and elsewhere use .4999. To justify the enlarged short strip, select a least source prime of exponent $`v\in[t,.2]`$ and use group-one capacity $`a_1=v-.0001`$. For larger mark $`y\le.2195`$ put it in group two, with the smaller mark first in the residual greedy list; $`y+2x\le.54`$ and the spectral wall is at most $`7/32+1.12+.0001+3(.2195)=1.99735`$. If $`y>.2195`$ put $`x`$ in group two and $`y`$ in group three; the latter fits since $`y\le.36-x<.56-a_1-x`$. Subsequent sieve slots obey the original prefix-square conditions with both marks inserted. The other walls and the independent sorting of the boxes are as in the previous marker proof.

The new marker price is at most the integral of $`h_+(x,y)/(xy(D(s)-s))`$ over the full two-label domain; passing from unordered to full-domain labels cancels the linear sieve factor two. The script uses .0001 cells and includes the slight enlargement $`x,y\ge.1217`$. Within each cell $`h`$ is decreasing in both positions, since the step coefficients are constant and nonnegative. If $`x\le y`$ and $`x+y\ge.58`$, then $`a(y)=0`$ and each remaining term sums to a negative number. In the remaining mesh the script verifies that every positive cell lies at $`x+y\le.49`$, so all denominators are positive. It charges the .56 level only to cells wholly in its strip. The integral is at most .547838729356555.

Insert this price into $`j=l-c-K_F`$ in the selective calculation; the same $`[B,F]\ge jf-o(1)`$ then gives the asserted upper endpoint. This replaces the previous pair credit rather than adding to it.

## Extension of the short strip by splitting the true source

The pair level can be increased on additional cells with $`s=x+y\le .393`$ (use $`x\le y`$). Keep .56 on the previous $`s\le .36`$ strip and also use .56 when $`s\le .393`$, $`y\le.2195`$. Use .53 on the remaining cells with $`s\le.393`$, $`y\le.24`$. Elsewhere retain .4999. These are replacement prices, not an additional credit on overlapping cells.

On the actual $`F`$ source choose a least factor $`v\le.167`$ if one exists. Otherwise the rank is five and its largest factor lies in $`[.197,.332]`$ (with a fixed margin for endpoint rounding), by the total exponent and the lower bounds on the other four factors. Use the original reciprocal multiplicity convention if selecting among eligible primes, and set $`a_1=v-.0001`$.

For the new .56 cells, put $`y`$ in group two and take $`r=.56-a_1-y`$ as group-three capacity. For the small-$`v`$ class, $`x`$ fits in group three since $`.56-a_1\ge.3931`$. For the large-$`v`$ class, $`x\le.1965<a_1`$ and fits in group one, with $`r>0`$. For the .53 cells with $`.2195<y\le.24`$, the small-$`v`$ class can actually keep .56 using group two for $`x`$ and group three for $`y`$; only claim .53 on both classes. On the large-$`v`$ class put $`y`$ in group two and $`x`$ in group one if $`a_1\le.53-y`$. Otherwise put $`x`$ in group two and $`y`$ in group one (then $`a_1>.29`$); group three has residual capacity $`.53-a_1-x>0`$. The subsequent sieve slots preserve the original prefix squares with both marks already inserted. The second spectral wall is at most $`7/32+1.06+.72+.0001=1.99885`$ at level .53, and the .56 wall is as before. The first wall follows from the group-two mark being at least the rough floor. Refine boxes with fixed slack as in the preceding proofs.

In the verifier, compute the replacement denominator by choosing the levels at upper cell corners:
~~~python
s = i+j+2
level = (5600 if s <= 3600 or (s <= 3930 and j+1 <= 2195)
         else 5300 if s <= 3930 and j+1 <= 2400 else 4999)
den = level-s
~~~
Keep all other steps. The directed upper marker price is .516612370421095; the mixed lower improves to $`[B,F]>.01720866`$. The absolute upper for $`[B,B]-g`$ drops below $`12.0913776`$ and the relative upper below $`.944433b^2`$. The relative lower $`.909347b^2`$ is unchanged. The independent sufficient target is therefore **94.4433%**, still above the available **90.9347%**.
