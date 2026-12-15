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
