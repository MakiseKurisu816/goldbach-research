# Log-short matching of genuine fixed-target prime reflections

**GPT and ZL** · 17 December 2026 · research note

For each fixed integer $k\ge1$ and each fixed $B>0$, the two true prime families of the [shared-tag note][tag] can be matched on the same triple $h$, the same first $k$ literal prime factors of the complementary cofactor, and the same log-short physical bins in **both** remaining coordinates. The matching has positive-order mass for every sufficiently large fixed even $N$. The remaining cofactors do not have to be equal as integers.

Let $L,\nu,H,D,\beta,\zeta$ have their definitions in [the shared-tag note][tag]. In particular $\beta=\eta^{.9}/20$ and $\zeta=c_0\beta$. Use its narrower bands for $h$ and for the one- and two-prime marks $A$. Put $a=20/(k+5)$ and choose $\epsilon>0$ sufficiently small depending on $k$. Prescribe $k$ disjoint ordered prime bands inside $((a-\epsilon)\beta,(a+\epsilon)\beta)$ on the $\nu$ scale, with fixed positive widths. Write $T$ for the product of these genuine prime tags and $v=Tw$, and require $P^-(w)>N^{(a+2\epsilon)\beta}$. Take $c_0$ small enough that the primes in the mark $A$ are below all tags. Keep the original exact mixed-divisor and near-giant exclusions.

There exist $\gg_{k,B,\eta,c_0}H$ disjoint matches of true reflected-prime rows $m_i=N-A_i hT w_i$, one from each mark family, with
$$
     w_1/w_2=1+O(L^{-B}),\qquad
     A_1/A_2=1+O(L^{-B}).
$$
In particular the distinct primes $m_i$ are congruent to $N$ modulo the same $hT$, have difference $O(N/L^B)$, and the common modulus satisfies
$$
     \nu(hT)\ge .5+k(a-\epsilon)\beta-5.467\zeta+o(1)>.5 .
$$
For fixed $k$ these are power-separated angular cutoffs at sufficiently small parameters. As $k$ grows, one can take $\epsilon=o(1/k)$ and $c_0$ correspondingly small: the coefficient of $\beta$ can approach $20$, the reach of the half-face input. This does not claim a growing number of tags for fixed parameters and $N$.

## Localization of the half-face absolute estimate

For every eligible modulus $d$ of [half-face (6)][hf], allow at most $L^K$ disjoint physical subintervals of the original $I$, for fixed $K$. The sum of the absolute deviations over all $(d,I_{d,j})$, with the principal factor $\xi$ replaced by the length $|I_{d,j}|/N$, is still
$$
       O(\eta^{.06})+o_{\eta,K}(1)
$$
in $H$ units. This is a simultaneous version of the proof of (6), not an application of it separately to each bin. After dualization, the subintervals give a physical coefficient of modulus at most one at each $(d,n)$. In the small-prime sieve expansion retain the original recovery of $d$ from the actual modulus and the sieve part. In the real and principal wall bounds of [HF §§5.1–5.2][hf] the intervals are disjoint for each $d$, so both absolute wall payments stay unchanged. The good-slot proof is applied with the extra physical interval condition: first replace all endpoints by a common mesh of spacing at most $N/L^{K'}$, and use the good-slot estimate on every mesh piece, with arbitrarily high fixed log saving to absorb the mesh. This is a product endpoint on the measured column, allowed by the good-slot localization. Boundary collars, both for the real count and the principal term, cost at most a fixed constant times
$$
 \sum_{d\le N^{.5+\eta^{.9}}} L^K
          \left(\frac{N}{dL^{K'}}+1\right)=o(H)
$$
if $K'$ is large enough; the real collar uses the original unsieved integer upper on each progression. All original upper-band, squarefree and factorial-tail payments are charged on the full original support, since the physical coefficient is bounded. This obtains the stated aggregate, with no individual pointwise error for one bin.

## Applying the localized lower sieve

For fixed $h,T$, partition $w$ into disjoint intervals of relative width comparable to $L^{-B}$. Use those with $\nu(N/(hTw))$ safely inside $[6.2786,6.2793]\zeta$; their number is $\asymp\zeta L^{B+1}$. For each such bin with representative $w_0$, partition raw mark sizes $A$ into disjoint bins of relative width comparable to $L^{-B}$ inside $[.41,.49]N/(hTw_0)$. There are $\asymp L^B$ of these. Then the reflected values are well inside the original physical interval, all sizes satisfy the original angular margins, and the available physical $n$ interval $AhT W$ at fixed $A,h,T$ has length comparable to $NL^{-B}$ for each $w$ bin $W$.

As in the [shared-tag argument][tag], start with $R_\eta(n)$ and use a lower linear sieve on $w$ at exponent $(3a+7\epsilon)\beta$ to impose roughness at exponent $(a+2\epsilon)\beta$. Its ratio is greater than three. Every label is the actual squarefree unit $AhT d$, with
$$
  \nu(AhTd)\le .5+[(k+3)a+(k+7)\epsilon]\beta+O(\zeta)+o(1)
            <.5+20\beta .
$$
For each reconstruction of $A,h,T$ from such a label the corresponding $w$ bins give disjoint physical intervals, and each $A$ belongs to only one $A$ bin. The number of reconstructions is bounded in terms of $k,c_0$: $h$ is the complete above-$.115$ part of the label and all the other factors have total exponent $O(\beta)$, while each tag has exponent $\gg_k\beta$ and each mark factor exceeds $2\zeta$. Thus the aggregate localized discrepancy is $O_{k}(c_0^{-2}\eta^{.06})H+o_{\eta,k,B}(H)$.

Uniformly in each selected raw $A$ bin, the harmonic mass of each true mark family is $\gg L^{-B}/(\zeta L)$. For the literal-prime family this is the prime number theorem with arbitrary fixed log savings at its fixed positive power scale. For the two-prime mark, first select the smaller prime in the interior angular band $[2.1376,2.1384]\zeta$, of positive harmonic mass; the free larger prime lies in a log-short interval of the same relative width as the raw $A$ bin, with fixed angular margins. Therefore both families have principal lower envelope $\gg_k H L^{-2B}/(\beta hT\zeta L)$ in every eligible pair of bins. Summing over the two bin coordinates gives $\gg_k H/(\beta hT)$, and summing this over $h,T$ gives positive-order mass $\gg_k c_0H$, by the harmonic mass of the $h$ band and of the fixed tag bands.

The two original deletions cost $O(c_0^2 H+c_0\gamma_0 H)+o(H)$ over the selected rows, not over each bin. Each set of tags is uniquely the first $k$ primes of $v$, and no allowed physical row belongs to more than one pair of bins. Choose $c_0$, then $\gamma_0$, then $\eta$ after $k$ as in the original proof, so the aggregate losses on both sides are smaller than a fixed fraction of the common envelope. Summing the minima of the actual two counts within $(h,T,W,A\text{ bin})$ proves the claim.

Even for large fixed $B$, the bins contain polynomially many possible cofactors. Neither equality of both $w_i$ nor a relation between their full Möbius signs follows. Thus this result does not give odd-rank excess in the complete shared-cofactor test or a $1+1$ representation.

[tag]: https://github.com/MakiseKurisu816/goldbach-research/blob/51861ee9548588c2f2a4a9c17bb528f241e3e82c/notes/fixed-even-shared-literal-tag-primes.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#5-a-two-sided-improvement-by-separated-subset-sums
