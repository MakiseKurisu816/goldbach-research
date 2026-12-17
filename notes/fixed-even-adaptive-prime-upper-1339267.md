# A tighter whole-phase upper from the adaptive upper sieve at 0.585

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the true right source, the original central interval, normalization $H$, and the same continuous phase $Z^*_{2:3}$ as in the [signed marked calculation](fixed-even-signed-mark-and-continuous-gap.md). On each sufficiently large even target the new upper is
$
     Z^*_{2:3}/H \le 1.339267+o(1).
$
The sufficient threshold is still $0.6095$. This is not a lower bound on the phase or a proof of binary Goldbach. No endpoint, sign packet, restricted row count, or average is subtracted.

## 1. Replace one upper term

In Section 2 of the signed marked calculation retain the unary lower, the pair upper, and the clip unchanged. Only the unmarked upper on $[P,R_\tau]$, $\tau=.1355$, changes. Its old price before multiplying by $\xi=.998$ was $4.215428343370132779$. Use the adaptive odd-word upper sieve of [QA, Appendix A.1–A.5](../papers/gpt-zl-roughness-bound-goldbach/paper.md#appendix-a-adaptive-odd-pairs-in-the-reflected-upper-sieve-ranks-two-and-three) at level $D=.585$, with its original $b=.17001$, $B=.20372$, but start the prime word at $\tau$. A retained first failure has $w_1\le\tau$; its entire set of smaller continuations (including the two-step discount) is unchanged. Thus the same upper weight and discount proof apply. The ordinary price is $2(1+C(D/\tau-3))/D$, where $C(v)=\int_0^v\log(1+t)/(2+t)\,dt$. Here $3<D/\tau<5$, so this follows by integrating $(sF(s))'=f(s-1)$ and the explicit $f$ through $s-1\le4$ in [QRC §4](quarter-rough-prime-payment.md#4-evaluation-of-the-sieve-bounds).

For the actual prime source use the single-prime order-three Heath–Brown reduction in [QRC §3.3](quarter-rough-prime-payment.md#33-prime-decomposition-and-fixed-residue) and [NL §3](../papers/gpt-zl-rtg-necessary-ledger/README.md#3-distribution-at-the-moving-residue). Whenever the decomposition supplies an independent short Siegel–Walfisz slot $u$, it has $ .000002\le u\le 1/3+.00000025$. The three adaptive capacities are $u-10^{-6},Y,D-(u-10^{-6})-Y$ with $b\le Y\le B$ and auxiliary level $10^{-9}$. The packing proof applies over this range by [PC §4](../papers/gpt-zl-fixed-even-paired-correction/README.md): the first capacity is in $[0,D-B]$, and the two strict middle walls before the auxiliary are at most $ .999992$ and $1.999911$; the fourth wall is weaker. On relative log-fine boxes all grouped positions are fixed, and the small-prime part is a separate cutoff inside the third group. The signs of the retained words are constant on these boxes. If no eligible short slot exists, QRC's one- or two-long-interval estimates apply absolutely over the moduli below $N^{.61}$, a larger range than $N^{.585+10^{-9}}$, so the extra word deletion does not require a new factorability assumption. The fixed residue, unit conventions, and exact central interval are unchanged.

## 2. Directed finite estimates

Below, $C$ is the ordinary integral above. Its upper price is below $4.185914366714$. For the extra odd stops the following bounds are outward:
$
\begin{array}{c|r}
\text{third, upper} & .008741606934\\
\text{third, lower} &0\\
\text{fifth, before any discount} &.000239993584\\
\text{seventh and ninth (unchanged)} &.002660352 .
\end{array}
$

* For the integral use $v=357/271$ and $z=v/(2+v)=357/899$. After substituting $t=2w/(1-w)$, its series is $2\sum_{k\ {\rm odd}\ge 1,j\ge0} z^{k+j+1}/(k(k+j+1))$. Sum $k+j\le44$, and bound the rest by $2z^{46}/(1-z)$. Round each summand up at $10^{24}$.
* The low third failure would require $w_2>D-5b/2=.159975>\tau$, so it is absent.
* For the high third failure, cover decreasing $w_1,w_2$ by mesh $10^{-4}$, start at $0.10180$, and end at $\tau$. Set $w_L=B/2=.10186$; on a cell with lower ends $a,d$ the upper for $w_3$ is $\min(d+10^{-4},(D-a-d)/3)$, rounding up the second entry to mesh $10^{-5}$. Subdivide the allowed $w_3$-range in steps $2\cdot10^{-4}$. For each subcell use the exact $\int dw/w^2$, lower denominators $a,d$, and the discount $U(s)$ in QA (4) at the upper argument $(D-a-d)/w_{\rm lo}-1$, rounded upward to mesh $0.001$ in $[2,3]$. Calculate each logarithm from below by odd atanh powers through 41; halve the outer area for equal $a,d$ ticks. With $e^{-\gamma}\le .563$, the ceiling sum at $10^{24}$ is $8741606933620542295273$.
* For the fifth use [QA's integer replay, run5](../papers/gpt-zl-roughness-bound-goldbach/verify-angular-appendix.py), changing **only** the maximum of the first two slot ranges and upper endpoints from $b$ to $\tau=13550$ in its integer units, while keeping the actual bin-two packing capacity $b=17001$ and other cuts. There are 1,788 charged cells; the outward pre-discount sum is $239993583423197615478/10^{24}$. The seventh and ninth keep their published upper charges.

These give $F_{\rm new}<4.197556319233$. From the exact previous signed-mark subtotals, replacing the one old upper price reduces the bound for $G+U$ and the coarse whole-phase upper by more than
$
  .998(4.215428343370132779-4.197556319233)
  > .01783628.
$
This gives $G+U\le3.530223+o(1)$ and the displayed $1.339267H$ on the same phase and same center. The old sufficient threshold and all the current signed-correlation tasks are unchanged.
