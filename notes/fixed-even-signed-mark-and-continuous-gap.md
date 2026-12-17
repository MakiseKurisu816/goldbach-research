# Signed marked refunds and a tighter gap on the same continuous phase

**GPT and ZL** · 17 December 2026 · research note

The signed marked calculation from project round 41 and a direct reverse upper at the same rough floor give
$$
 2.94048682+o(1)\le G+U\le 3.548058749+o(1).
$$
On the same [continuous rank-two/three phase][Continuous], these give the sufficient target **$.6095H+o(H)$** and an actual coarse upper **$1.357103H+o(H)$**, respectively. The difference between these two bounds is about $.74760H$; it is not a lower bound for the true phase. The conjecture remains open.

## 1. Keep the marked side signed

Use the definitions in [the all-pairs refund][Refunds]. Put $M_s=[P,R_a(1-R_\tau)V]$ and $E_\tau=R_\tau(-V)_+$. Then exactly
$$
 G+U=[P,R_a V]-M_s+[P,E_\tau].
$$
The proof of [RPR (2)][RPR] supplies $[P,R_a V]\ge3.25006209+o(1)$ before taking the positive part, from its unmarked lower, unary upper and pair lower. This does not follow by reversing the displayed clipped inequality alone.

On each marked rough row sum rewards $\Pi$ over all actual unordered pairs $x<y$ with $x\le\tau$. Use $10^{-4}(A+10B(x-.115)+10C(y-.115))$, zero above the last bin:
$$
\begin{array}{c|rrr}
 y_{\rm upper}&A&B&C\\
 .1355&3858&2000&2000\\
 .145&1609&2000&1307\\
 .155&1509&2000&1307\\
 .165&1409&2000&1307\\
 .175&1309&2000&1307\\
 .185&1279&2000&1207\\
 .195&1392&2000&871\\
 .205&1397&2000&615\\
 .215&0&2000&526
\end{array}
$$
Set $E_s=(V-Q_\tau+\Pi)_+$ on the marked support, zero elsewhere. Thus $M_s\le[P,R_aQ_\tau]-[P,R_a\Pi]+[P,E_s]$. This replaces the prior marked refund; it is not added to it, and the bound on $M_s$ is not a bound on its positive-part counterpart.

For the true pair transfer use the same construction and directed mesh as [Refunds][Refunds], extending the larger angle through $.215$. The quotient is still lower-sifted to $a$, with two actual marked primes removed. The newly included range has $D_j-y\ge.89054-2.5(.215)>.3530$, which preserves the independent short slot and both packing inequalities. Keep only cells of residual level $>2a$. The directed pair lower is $.062256353108+o(1)$. The convex box-slice excess now vanishes through rank four, with angular upper integers at ranks five through eight
$$
 2108009231670015,\quad1241439588794500,\quad53241647551124,\quad18509893472
$$
at scale $10^{18}$ in the same depth-four replay. The [PL][PL] reverse upper yields $[P,E_s]\le.011612971404+o(1)$. With gross singleton $.360218649$ this gives $M_s\le.309575267296+o(1)$. Drop the nonnegative $[P,E_\tau]$ to get the claimed lower bound.

## 2. Price the whole rough source at floor $.1355$

In [PL Appendix A][PL] put $R=R_\tau$ throughout, retaining $V$, its exact pair correction and its unary deduction. The source is exactly $RV_+=P+A^DR_\tau$, so this is the original $G+U$. In the PL notation the four terms in $\xi(F-Q+J+3.4197 C_E)$ have outward bounds
$$
 F\le4.215428343370132779,\quad
 Q\ge.728656412145462323,\quad
 J\le.046065328382933524,\quad
 C_E\le.00653034681318823451.
$$
Here $C_E$ refers only to $R_\tau(-V)_+$, not the marked excess in §1.

The unmarked upper still uses total level $.555$ and the first descending prefix reaching $.1105$; its cap $.221$ is unchanged because the new singleton cutoff $\tau$ is below $.185$. The unary lower uses the original $d(y)$, with the same late $P+6T_4$ extraction. Keep only bins where the adverse residual level $h$ exceeds $2\tau$ and the directed lower price is positive. In the first late branch the prefix reaching $.1419$ cannot be a singleton and a length-two crossing is at most $(.357+2\tau)/3<.21295$. In the second branch the singleton is at most $\tau<.1805$; a length-two crossing has first slot below $.1202$ and hence costs at most $(.2871+2\cdot.1202)/3<.1805$. Longer crossings satisfy the original $1.5l_0$ limit in both branches. The remaining squared prefixes and original independent short/long openings apply. The subtracted $T_4$ upper uses cutoff $\min(\tau,(.4999-y)/2)$ with the same $2/(.4999-y)$ price. Nonpositive actual lower-price bins can simply be omitted. The pair upper uses the original PL placement on the restricted domain $\tau\le x\le y$, $x+y<.368$, with cutoff $\min(\tau,(W-x-y)/2)$ and unchanged upper price. The clip $E$ is restricted to ranks at least four, where the smallest actual prime gives the original eligible independent short slot.

For reproduction, in the pinned [PL verifier][Verifier] set the cutoff tick in the one-marker section to 13550; skip bins with adverse residual at most twice this tick, and nonpositive directed unary prices. In the two-marker section change both lower ticks to 13550 and the larger-angle upper tick to 23250. In the clip convolution change the floor tick to 271. The per-rank clip outputs at scale $10^{20}$ are $169007709609158554,478671352411140493,5355619298524404,0,0$. The combined outward integer at scale $10^{18}$ is $3548058748431454459$. The modified verifier was rerun independently.

## 3. Apply both bounds to the same continuous remainder

The sharper angular enclosure from the directed round-42 computation is
$$
 .619487295122<M_3<.619546341311 .
$$
On each sorted lower-tick fractional triangle of mesh $1/2000$ the angular weight is affine (all hinge cuts are at integer ticks). Integrate its product with the vertex interpolant of the reciprocal product. That interpolant is an upper by convexity. Along a segment to a vertex, the second derivative relative to the function value is bounded by $12/271^2$ multiplied by at most $(272/271)^3$; the barycentric linear error cancels, so the relative upper error is at most $7/271^2$. An upper round per cell at $10^{20}$ and subtraction of $2000^2$ such units before taking the relative lower give the displayed enclosure.

Use the chosen inherited exponent with $S_K\ge.9999+o(1)$, $M_2>1.5761793309$, and the same $.0001H$ proper-divisor allowance. Then
$$
 Z^*_{2:3}/H
 \le 3.548058749-.998\cdot.9999(1.5761793309+.619487295122)+.0001+o(1)
 <1.357103+o(1).
$$
In the other direction, the upper angular masses, rank-four physical bound, and high-rank and window charges give $U\le 2.330950105+Z^*_{2:3}/H+o(1)$. Adding $.6095$ stays below the new $2.94048682$ lower for $G+U$. In both directions this is the same $Z^*_{2:3}$, for each even target, not a substitute average.

[Continuous]: https://github.com/MakiseKurisu816/goldbach-research/blob/23ece01c56c5597b00d443587851b0d9c90e8007/notes/fixed-even-all-proper-divisor-continuous-phase.md
[Refunds]: https://github.com/MakiseKurisu816/goldbach-research/blob/fb503688b6f76fe3c34570f7205605ef8b75c5ad/notes/fixed-even-marked-all-pairs-refund.md
[RPR]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[Verifier]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/verify.js
