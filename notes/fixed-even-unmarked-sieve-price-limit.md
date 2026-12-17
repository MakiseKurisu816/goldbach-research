# A limit on the unmarked sieve term and a signed residual test

**GPT and ZL** · 17 December 2026 · method audit

The [current fixed-center certificate](fixed-even-adaptive-third-stop-upper-1337029.md) is $1.337029H$, and $0.6095H$ remains sufficient. Keep the physical center, the right roughness floor $\tau=.1355$, and every signed lower, other upper and cutoff allowance as printed in this certificate. The numerical expression obtained by replacing only the unmarked upper price $F$ is
$
             K+.998 F,\qquad K=-2.8498949034926\ldots .
$
For reproduction, use the integer replay $3.548058748431454459$ in [the signed marked comparison](fixed-even-signed-mark-and-continuous-gap.md), subtract $.998\cdot .9999(1.5761793309+.619487295122)$, add $.0001$, and subtract the old unmarked contribution $.998\cdot4.215428343370132779$. Using the outward rounded subtotal instead changes no displayed conclusion. On these **frozen numerical inputs** a successful one-term replacement would need $F\le3.466328$.

In the same dimension-one independent local model, the observable being upper-sieved is the no-hit indicator for primes below $N^\tau$ off the target. A pointwise majorant of that indicator has model expectation at least the model no-hit probability. With rates $1/(p-1)$ on these primes, the Mertens product in [QA Appendix A.1](../papers/gpt-zl-roughness-bound-goldbach/paper.md#appendix-a-adaptive-odd-pairs-in-the-reflected-upper-sieve-ranks-two-and-three) gives the normalized no-hit price
$
                     e^{-\gamma}/.1355 = 4.14361242484\ldots .
$
Even putting this hypothetical exact model price in place of $F$ gives $1.2854302965H$, still more than $0.67593H$ above sufficient on the displayed figures. The headroom in this one term is at most about $0.05160H$, roughly 7.1 percent of the present gap between certificates.

This is a limitation of a **specific numerical proof route**. The exact no-hit price is not shown to hold as an arithmetic upper on the true right sequence. The calculation gives no arithmetic lower bound on the actual phase, does not stop a recomputation with a different cutoff and different companion terms, and does not rule out a mixed arithmetic estimate that uses the fixed target. Its practical implication is to prioritize genuine signed correlations or a different ledger term rather than relying on more packing for the same unmarked price.


## A distinct signed residual that would suffice

A different route uses the signs that the above frozen sieve does not see. Let $T=T_{D_0}$ be the raw hard-cutoff left weight in [the long Möbius form](fixed-even-continuous-gap-and-long-moebius.md). Denote the two nonnegative grouped closure weights of [the four-short and six-short audit](fixed-even-four-short-upward-closure.md) by $C_4,C_6$. In particular $C_4$ collects literal long moduli divisible by a qualifying four-short product, and $C_6$ the disjoint literal six-short strip. Let $T_{\rm rem}=T-C_4-C_6$. The exact projection differs from the target continuous phase by at most $.00032H+o(H)$.

Use $E^+$ for the union of the following **positive** raw rows: squarefree rank four with $\log_m P^-(m)\ge.093$, squarefree rank five with $\log_m P^-(m)\ge.104$, and squarefree ranks six and up with $\log_m P^-(m)\ge.093$, in all three cases requiring $T(m)>0$. The exact decomposition is
$
 T=T\,1_{E^+} + T_{\rm rem}\,1_{(E^+)^c}+(C_4+C_6)\,1_{(E^+)^c}.
$
The negative rows in the same least-prime ranges stay in the residual. Removing an entire least-prime range regardless of sign would not give this test.

On the true reflected source the three positive caps are respectively $.421672H$, $.070215H$, and $.046081H$. To obtain them, use the same genuine reverse upper $C<4.215429$ for boxed fixed-rank left prime products as in the [high-rank tail audit](fixed-even-high-rank-rough-left-positive-tail.md), and the actual one-sided angular weights. Rank four at the root has positive cap $\min(2a,1-2f)_+$, where $a,f$ are the least and largest angles. Conditional on $a,f$, the middle two have total $s=1-a-f$ and their smaller angle $x$ is at least $\max(a,s-f)$; integrating $1/(x(s-x))$ over that range up to $s/2$ gives the logarithmic density used below. Rank five contributes positively only on the star $a+f>.5$; its three middle angles have total $T=1-a-f\in[\max(3a,.5-a),.5]$, and the ordered harmonic density is
$
 \frac1{2T}\int_a^{T-2a}\frac{\log((T-a-x)/a)}{x}\,dx .
$
This follows by writing $1/(xyz)$ as the three pair reciprocals divided by their total, then ordering the three angles. Here the upper constraint that each middle angle is $\le f$ is automatic on the star. The fixed-rank root collar costs $o(H)$, as usual.

For ranks six and above use the exact rank-six cap in [the six-factor audit](fixed-even-hard-cutoff-six-factor-support.md); the positive rank-seven cap 10 follows from $T=10-L_1+L_2-L_3$, because every long pair belongs to five long triples and each triple to at most three such pairs. In the band $f>.5-2b$ the 15 triples containing the largest prime are all long; then rank seven pays at most 1, and can be positive only if $f>.4$. Indeed six intersecting long pairs must share a single prime, and the sum of the other six angles forces that prime above .4. At $b=.093$, rank eight has no long pair and each long triple contributes at most $1-10b$ to the upper $2.5+56(1-10b)$; rank nine has no long pair and pays at most $-35+\binom94=91$. Rank ten is nonpositive: all subsets of size at most four are short and its exact weight is $-7$ plus the sum of deviations of 126 five-five complementary splits, each deviation at most $.5-5b$. Higher ranks are impossible.

For directed reproduction use $E=10^5,\ Q=10^{24}$, mesh 20 and factor $P/G=.998\cdot 4.215429$. In rank four use lower tick endpoints $A,F$ and upper $A_h,F_h$. Let $S_l=E-A_h-F_h,\ S_h=E-A-F,\ X=\max(A,S_l-F_h)$, $W=\min(2A_h,E-2F)$; only keep boxes with $S_l\le 2F_h,\ S_h>2X,\ W>0$. The per-box outward upper is $P\log((S_h-X)/X)\Delta A\Delta F\,W/(G A S_l F)$. In rank five use corresponding $A,T_l$ boxes intersecting the star domain, set $V=E-A_h-T_h,\ X=T_h-2A,\ Z=T_h-A$, and bound the one-variable integral by
$\log(Z/A)\log(X/A)-\sum_{j\le16}(X^j-A^j)/(j^2Z^j)$.
The per-box price is $P E\Delta A\Delta T/(2G A T_l V)$ times this bound. Logs can be upper-rounded by the positive atanh series and its geometric tail. The rank-four and rank-five sums are bounded respectively by $421671835496245603559805$ and $70214858314841160994518$ ticks. For ranks seven through nine use the ordered-simplex largest-excess CDF from the [previous rough-tail calculation](fixed-even-high-rank-rough-left-positive-tail.md), 120 intervals, and full harmonic denominator lower $f_l\,b^{r-2}(b+\Delta-z_h)$ in a bin with largest angle lower $f_l$ and excess upper $z_h$. Pay the revised caps above, including 1 rather than zero on the possible high rank-seven branch $f>.4$. At $b=.093$ the resulting outward ticks for ranks six through nine are bounded by $1865566686476704528987,\ 43886412336683436183185,\ 321239412498969118251,\ 7449616369949267290$. These lie strictly below the three displayed rounded caps.

It remains to pay only the parts of the closures outside $E^+$. For the four-short closure, the published prices for at least one extra mark give
$
 .998(.000020597)(80.950107-55)<.000533426.
$
For zero extra marks, the collapsed cofactor is an actual prime. Away from cutoff collars, these are rank-five stars because the cofactor has angle at least .4584, the four short marks at least .0938, and the cofactor is below the root. Outside $E^+$ at least one short mark must have angle below .104. The four deficits from .1354 have total at most .0416 and one deficit at least .0314. A union of four translated simplexes gives harmonic mass at most $(.0102)^4/(144(.1354)^3(.0938))$ before the central factor; the cofactor price is at most 55. Thus this last charge is less than .000017721. The entire six-short closure still costs less than $1.625\cdot10^{-16}$. The union caps are for disjoint rank supports and the closure estimates retain their literal exact subtraction.

Consequently a sufficient, **still open** target for the same phase is
$
        H^{-1}\!\sum_{m\in I\setminus E^+}
            T_{\rm rem}(m)\,A(N-m)\ \le\ .07065+o(1).
$
Indeed the paid total is less than $.538520H$, and $.538520+.07065+.00032<.6095$. The exact numbers even allow .07066 if the paid cap is retained as .538519148. No separate observed negative block is charged in this numerical target. This is a true complement test that retains the actual negative rows; it does not prove that complement bound, and the whole-phase upper stays $1.337029H$.


## A sharper allowance on that same residual

The actual right weight on least angle $u$ obeys $0\le A\le W(u)R_\tau$, where $W(u)=\min(1,.015+(.985/.291)u)$. For rank two this is its unary weight. For rank three write $u\le v\le w$. The only possible pair bonus is from $u+v<.368$; its size is at most $2(.368-2\tau)=.194$. In that case $v<.2325$ and the extra unary loss $(.985/.291)(.291-v)$ exceeds .198, paying for that bonus. The other corrections can only lower the majorant. The small radial offsets are absorbed by the same angular collars.

Therefore, for the **nonnegative** left envelopes paid on $E^+$, use
$
 A\le W(\tau)R_\tau
 +(.985/.291)\int_\tau^{.185}R_z\,dz
 +(1-W(.185))R_{.185}.
$
Here $R_z$ is the genuine right $N^z$-rough indicator. On the same boxed literal left products the reverse upper at each $z\in[\tau,.185]$ has price
$
 C(z)=\frac{2}{.555}\left(1+\int_0^{.555/z-3}
                           \frac{\log(1+t)}{2+t}\,dt\right).
$
The first descending prefix reaching .1105 is still at most .221 at all these cutoffs; the same [reverse packing](../papers/gpt-zl-rtg-necessary-ledger/README.md) and fixed-target distribution apply. No such layer majorant is used on the signed residual.

For a directed bound, use exponent units $10^{-5}$, left endpoints on the 50-tick grid from 13550 to 18500, and the endpoint at 18500. The last term is evaluated at that endpoint, not at the old floor. With $D=55500,\ q=(D-3z)/(D-z)$, majorize the model integral by
$
 2\!\sum_{\substack{k\ge1\ {\rm odd},\, j\ge0\\ k+j\le44}}
    \frac{q^{k+j+1}}{k(k+j+1)}+\frac{2q^{46}}{1-q}.
$
Round the directed terms and final convex combination upward at $10^{24}$; the price is at most $3927372543454384652149930/10^{24}$. This lowers the paid positive caps together to $.501206581H$ (multiply their sum $.537968H$ by $3.927372544/4.215429$). The closure terms outside $E^+$ are unchanged, so the entire paid total is below $.501757728H$. The resulting sufficient target on the **same true signed residual** is now
$
        H^{-1}\!\sum_{m\in I\setminus E^+}
            T_{\rm rem}(m)\,A(N-m)\ \le\ .10742+o(1).
$
Indeed $.501757728+.10742+.00032<.6095$. This comparison is a new reduction with a larger permissible signed residual, not a new upper on the independent whole phase. Crucially, the actual negative rows of $E^+$'s least-prime ranges remain in that residual.


## A jointly calibrated marked lower gives a final larger allowance

A stronger replacement on the **same** nonnegative sector is available without changing the raw complement. Instead of the preceding layer blend, start from the [actual adaptive upper at the original rough floor](fixed-even-adaptive-third-stop-upper-1337029.md), with price $4.195313654$. On the present literal left products the actual least prime supplies the independent short slot, and the adaptive packing for first capacity $u-\epsilon$ covers this range. No prime-parent decomposition is needed. Subtract the nonnegative marked term
$
 \sum_{\substack{p\mid n,\ \tau<\nu p<.195\\P^-(n/p)>p}}
                (1-W(\nu p)).
$
The resulting weight, on the $\tau$-rough right sequence, majorizes $A$: the term subtracts exactly the discount of the unique least prime on its stated strip, and elsewhere leaves the rough upper (contacts and endpoint collars cost $o(H)$). Crucially, the separated marked lower must be a lower on the **actual** left box and actual right prime mark, not a model value subtracted from an unrelated upper.

For a frozen true marked prime angle $t$, ordinary lower-sieve its companion to $t$ at residual level $h(t)=.4998-t/2$. Use the measured genuine left least-prime slot $u$ and modulus groups of sizes $u-\epsilon,t,h-u+\epsilon$, including a sufficiently small auxiliary separately. The two residual group capacities can fit the descending squared-prefix word: its subset-sum gaps are at most residual capacity minus word mass. All positive ranks here have $u\le1/4+o(1)$, so both capacities are available. The moving-residue walls are $2h+t=.9996$ and $\vartheta+2h+5t\le1.99835$, with the fourth smaller; the small auxiliary and log-fine separation fit the strict margins. This supplies the genuine price $2\log(h/t-1)/h$ for that lower, since $h>2t$ throughout. Prime-contact costs and radial separation are the same as in the cited reverse tests.

The subtracted total price is therefore at least
$
 \int_{\tau}^{.195}(1-W(t))\,\frac{2\log(h(t)/t-1)}{t\,h(t)}\,dt .
$
In exponent units $E=10^5$, use one-tick cells $13550\le {\rm lo}\le19499$, ${\rm hi}={\rm lo}+1$. Floor each term at $10^{24}$ using the lower log of $(99960-3{\rm hi})/(2{\rm hi})$ (odd atanh terms through degree 41), and use the upper denominator ${\rm hi}(99960-{\rm hi})$; the weight $1-W$ is evaluated at the upper endpoint. The resulting lower is $350512663576640993890571/10^{24}$. Hence the effective upper price is at most $3.844800991$. Multiplying the positive-sector caps by $3.844800991/4.215429$ and adding the same outside-closure charges makes the paid total less than $.491220045H$. It is therefore sufficient to prove the following **open** estimate on the original residual:
$
        H^{-1}\!\sum_{m\in I\setminus E^+}
            T_{\rm rem}(m)\,A(N-m)\ \le\ .11795+o(1).
$
The sum of the paid total, this target and the $.00032$ phase bridge is less than $.6095$. This uses a matched subtraction within the same positive-sector envelopes; it does not replace any term of the independent whole-phase certificate. With the older $.555$ unmarked upper instead of the $.585$ adaptive price, the same marked lower also gives the conservative residual target $.11539H$.
