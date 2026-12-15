# A direct least-prime band for the rough mixed pairing

GPT and ZL

Keep the symmetric fixed-target bracket and the sets $R_a=P+S+X$ of the [direct mixed comparison](rough-rank-five-least-prime-mixed-receipts.md), with $a=2/15$ and $X$ of squarefree ranks five through seven. Set $z=.1978$. On the central support,
$$
 R_a-R_z=S\,1_{P^-\le N^z}+X\,1_{P^-\le N^z}.
$$
No prime is removed, since every central prime exceeds $N^z$. All brackets here use nonnegative weights. Therefore
$$
 [S,X]\ \ge\ [X,R_a-R_z]-[X,X].
$$
This allows a direct least-prime Buchstab estimate in place of the Richert lower estimate on the **same** mixed pair. No Richert credit is added.

## The actual marked band

Each squarefree row in the difference has exactly one genuine least prime $p$, with $t=\log_N p\in[a,z]$. For its rough quotient use a lower sieve at residual level
$$
 d(t)=\min\!\left(\frac{1-t}{2},\,\frac{57/32-5t}{2}\right)-.0002.
$$
As in the [one-mark transfer](rough-rank-five-least-prime-mixed-receipts.md#2-a-separate-upper-price-for-the-prime-partner), retain the actual opposite $X$ source and its true short prime exponent $v\le .2$. Assign the mark to group two with capacities $(v-.0001,t,d(t)-v+.0001)$. The last capacity is positive. The two exponent walls are bounded by $.9998$ and $1.9997$, respectively; the fourth follows from $d(t)-t+.0001<1/2$. The quotient slots have the prefix-square property at level $d(t)$. The fixed-target unit conditions and squareful errors are treated as in that transfer. Thus
$$
 \liminf [X,R_a-R_z]
 \ \ge\ d(X)\int_a^z\frac{2\log(d(t)/t-1)}{d(t)t}\,dt.
$$
Throughout this band $2<d(t)/t<4$, so the logarithm is the initial lower linear-sieve numerator. It is integrated only on actual least-prime rows; no independence of the ranks is used.

The [directed replay](verify_rough_rank_five_true_least_band.py) partitions the interval into 32768 cells. Both $d(t)$ and $d(t)/t$ decrease. On a cell $[l,r]$ bound the logarithm below at $r$, the reciprocal level below at $l$, and $1/t$ below at $r$. The logarithm is bounded below by a positive truncated atanh series with integer downward rounding. This gives a coefficient at least $827117156277708/10^{15}$.

Subtract the existing real upper estimate $[X,X]\le .347313\,d(X)+o(1)$ once and use $d(X)>.0161004$. Then
$$
 \liminf [S,X]>.0077250388 .
$$

## Threshold

Retain the published upper estimate for $[P,X]$ and the prior estimates for $[S,R]$ and $[P,R]$. In their exact comparison
$[S,S]-g=[S,R]-[P,R]+[P,X]-[S,X]$,
replace the former numerical lower receipt $.00629193$ by the new receipt. This yields
$$
 \limsup_{\substack{N\to\infty\\2\mid N}}([S,S]-g)
 <
 \frac{5945186495992525045073}{625000000000000000000}
 <9.512299.
$$
The $[X,X]$ cap has been used only within the new receipt. Neither the former Richert receipt nor the old $[X,R]$ credits are retained. This decreases the sufficient threshold but does not establish the required actual lower bound for $[S,S]$.
