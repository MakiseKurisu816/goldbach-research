# Small genuine high-rank tails on the original fixed-target cutoff

**GPT and ZL** · 17 December 2026 · research checkpoint

Use the [original six-factor notation](fixed-even-hard-cutoff-six-factor-support.md): fixed even $N$, central interval $I=[.001N,.999N]$, $H=\mathfrak S(N)N/\log^2N$, true right $0\le A=A_{2:3}\le1$ supported on $N^{.1355}$-rough integers, and raw weight $T_{D_0}$ for $D_0=\sqrt N/(\log N)^{B_0}$. The actual positive tail on squarefree left rows of rank at least six satisfies
$
 \sum_{\substack{m\in I,\ \mu^2(m)=1,\ \omega(m)\ge6\\
                 \log_m P^-(m)\ge b}}
    (T_{D_0}(m))_+ A(N-m)
 \ \le\
 \begin{cases}
 .000904H+o(H),&b=.115,\\
 .002914H+o(H),&b=.110 .
 \end{cases}
$
These are bounds on a **restricted raw positive tail**. They are not estimates for rank five, not additive onto the whole-phase bound, and not a proof of a prime-pair lower bound.

## Exact-root signs

The previous collar argument applies at each of these bounded ranks: choose the side of a central factor split omitting the largest prime, then freeze all but that largest prime. The selected proper factor has a polynomial-sized component in a polylogarithmic collar, giving an $o(H)$ two-root upper exactly as in the six-factor calculation. Thus it suffices to treat $T_{\sqrt m}$. For odd squarefree rank, pairing complementary divisors and using $\sum_{d\mid m}\mu(d)\log d=0$ gives $T_{\sqrt m}=-\frac12\sum_{d<\sqrt m,\ d\mid m}\mu(d)$.

* Rank 6: if $f=\log_m P^+(m)$, the previous exact audit gives positive weight at most $\max(0,\min(6f-2,1-2f))$.
* Rank 7: all pairs are short since $1-5b<1/2$. By the odd identity the weight is $10-L_3$, where $L_3$ counts triples longer than the root. In particular the positive weight is at most 10. If $f>1/2-2b$, the 15 triples containing the largest prime are long; the weight is then nonpositive.
* Rank 8: all triples are short since $1-5b<1/2$. Complementary splits give $T_{\sqrt m}=2.5-\sum_{\text{35 four-four splits}}|s-1/2|$, where $s$ is the angle sum on either side of a split. Indeed ranks one, two and three give $-1+7-21$; the rank-four pairs give $35/2-\sum|s-1/2|$. Thus the positive weight is at most 2.5.
* Rank 9: all four-factor subsets are short since $1-5b<1/2$, and all larger subsets are long. The odd formula gives $-\binom84/2=-35$. Rank ten and above are impossible.

## Genuine reverse upper and directed angular check

For each fixed box of actual squarefree left prime factors, the literal smallest prime is an independent Siegel–Walfisz slot, with exponent at most $1/6+o(1)$. Use the unmarked reverse upper of [NL §3](../papers/gpt-zl-rtg-necessary-ledger/README.md) at .555, and the price from [the fixed-target marked calculation, §2](fixed-even-signed-mark-and-continuous-gap.md), to sieve the right integer to $\tau=.1355$. In particular the first descending prefix reaching .1105 is at most .221, and the three capacities are $u-\varepsilon,v,.555-u+\varepsilon-v$ for the actual short slot $u$ and that prefix $v$. They meet the same strict moving-residue inequalities. All other left factors remain genuine fixed-rank prime-product coefficients; the true nonnegative angular weight is first boxed, so neither the product distribution theorem nor the modulus factorization is applied to an arbitrary signed mask. The resulting price is $C<4.215429$, multiplying the true-left angular integral by $\xi=.998$. Only here do we bound the original nonnegative $A$ by its rough envelope; the left signs and the interval are not replaced.

For rank 6 fix the largest angle $t$. The ordered simplex volume of the five smaller angles of total $1-t$, each at least $b$, is at most $(1-t-5b)^4/(4!5!)$ after relaxing their upper cap $t$. Their reciprocal product is at most $1/[b^4(1-t-4b)]$, by expanding the product about the common floor. Pay the exact envelope $U(t)=\min(6t-2,1-2t)_+$. Hence the angular upper is
$
 I_6\le\int_{1/3}^{1-5b}\frac{U(t)(1-t-5b)^4}{4!5!\,t\,b^4(1-t-4b)}\,dt .
$
For rank seven and eight, relax all largest-angle restrictions and simply pay caps 10 and $5/2$, respectively. The ordered simplex then gives
$
 I_7\le\frac{10(1-7b)^6}{6!7!\,b^6(1-6b)},\qquad
 I_8\le\frac{(5/2)(1-8b)^7}{7!8!\,b^7(1-7b)} .
$
These are upper bounds on the angular positive parts; negative rank-seven and eight cells are not used as improvements.

For rank six use units $E=3{,}000{,}000$, $B=Eb$, and $t$-grid 30 units, from $E/3$ to $E-5B$. In each bin $[x,y]$, bounding $EU$ by $U_{\rm up}=\max(\min(6v-2E,E-2v):v=x,y,\ 3E/8\text{ if in the bin})$, charge the upward rounding at $Q=10^{24}$ of
$
 \frac{(y-x) U_{\rm up}(E-x-5B)^4}{2880\,x B^4(E-y-4B)}.
$
At $b=.115$, the three outward integers at this scale are $3510598193741391744,\ 211298249591017961967,\ 4973926505820709$; at $b=.110$, they are $15263633134843304380,\ 677281098052465568370,\ 98351511568618154$. Multiplying the sums by $.998\cdot4.215429$ and dividing by $Q$ proves the displayed bounds.
