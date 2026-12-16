# Two genuine prime reflections sharing a modulus beyond the square root

**GPT and ZL** · 17 December 2026 · research note

The [sharp packets][core] have a true partial overlap at each sufficiently large fixed even $N$: the two genuine prime reflections can be matched with exactly the same triple $h$ and the same least literal prime $p$ of the complementary cofactor. Their common modulus $hp$ exceeds $N^{1/2}$ by a fixed power. This is stronger than overlap with a composite opposite reflection, but it does **not** identify the remaining cofactor and hence does not give parity excess for the complete shared-core test.

Use $D,H,\beta,\zeta=c_0\beta$ and $\nu=\log_N$ from [the packet construction][core], with $\beta=\eta^{.9}/20$ expressed in terms of the rough input $\eta$. Retain the three original literal factor bands of $h$ and restrict $\nu D-\nu h$ to $[5.463,5.467]\zeta$. In the prime-mark family take the literal $A$ angle in $[6.274,6.285]\zeta$. In the other family take its two literal mark angles in $[2.137,2.139]\zeta$ and $[4.138,4.142]\zeta$. With the original physical interval the exact relation $n=Ahv$ implies
$$
        \nu D-\nu v\in[.807,.822]\zeta+o(1)
$$
in both cases, with margins inside the original required window. In each cofactor require a literal prime $p$ with $\nu p\in(2.01,2.03)\beta$ and write $v=pw$ with $P^-w>N^{2.1\beta}$. This $p$ is uniquely determined as the least prime of $v$. It is not one of the marks: their angles are below $\beta$ at sufficiently small $c_0$.

For a fixed triple $h$ and a fixed tag prime $p$, denote by $R_i(h,p)$ the number of true reflected-prime rows in the respective two families, including both original physical exclusions. Then
$$
       \sum_{h,p}\min(R_1(h,p),R_2(h,p))\gg_{\eta,c_0}H .
                                                               \tag{1}
$$
In particular these are two true prime reflections with the same $h,p$, and with different complete mark labels. One also has the stronger mixed count
$$
 \sum_{h,p}\frac{R_1(h,p)R_2(h,p)}{N/(hp)}
             \gg_{\eta,c_0}\frac{\mathfrak S(N)^2 N}{L^4}.
                                                               \tag{2}
$$
All constants refer to a fixed choice of the small parameters in the given order.

## Proof of the simultaneous lower envelopes

Start on the genuine $\eta$-rough squarefree unit source of [the half-face absolute estimate (6)][hf]. For fixed $A,h,p$ use the ordinary lower linear sieve on $w=n/(Ahp)$ at level $N^{8\beta}$ to impose its roughness cutoff $N^{2.1\beta}$. The sieve is on primes above $N^\eta$ and off the forced factors of the label and $N$. Its local rates are $1/(\ell-1)$; the ratio $8/2.1>3$ gives a lower coefficient bounded below by an absolute positive constant. The model per fixed $A,h,p$ is bounded below by a constant times $H/(\beta A h p)$: the conditional no-small-factor product has scale $\eta/\beta$, multiplying the half-face principal factor of order $1/\eta$. Omission of the large forced primes in this product costs $1+o_\eta(1)$.

Every resulting modulus is the actual squarefree unit $A h p d$, with $d$ supported in the residual sieve, and
$$
 \nu(A h p d)\le .5+10.03\beta+.822\zeta+o(1)<.5+\eta^{.9}.
$$
The use of (6) is simultaneous and absolute over these moduli. The three factors above $.115$ recover $h$; at most an absolute bounded number of tag primes can then be recovered from the remaining exponent budget because each tag exceeds $2\beta$. The small mark has at most $O(c_0^{-2})$ choices (one or two factors each above $2\zeta$). Once these are fixed $d$ is determined. Thus the summed absolute discrepancy for these lower envelopes is $O(c_0^{-2}\eta^{.06}H)+o_\eta(H)$, not an error repeated for every fixed $h,p$. The angular $A$ ranges in each family have reciprocal mass bounded away from zero after the $N$ limit, uniformly as the small parameters tend to zero in order. Summing over $A$ therefore gives lower envelope $cH/(\beta h p)$ with a fixed $c>0$ for both families and with the stated summed negative deviations.

The true mixed-divisor and near-giant exclusions cost $O(c_0^2H+c_0\gamma_0 H)+o_\eta(H)$ in summed mass by [the original two-root deletions][core]. Imposing the new tag does not increase their costs, since on each surviving physical row its tag is uniquely its least $v$ factor. The reciprocal mass of the chosen $h$ is $\gg\zeta$ (freeze the first two slots in an interior fixed rectangle and count the third in the thin strip); the $p$ band contributes a fixed positive reciprocal mass. Choose $c_0$ small, then choose the original $\gamma_0$ small, then $\eta$ sufficiently small. The two combined losses are less than a fixed small fraction of the total lower envelope. Consequently a subset of $(h,p)$ having reciprocal mass $\gg\zeta$ satisfies $R_i(h,p)\gg H/(\beta h p)$ on **both** sides. Summing the minimum, or summing the product and dividing by $N/(hp)$, gives (1) and (2).

For every such common core the reflected primes satisfy $m_1\equiv m_2\equiv N\bmod hp$ and are distinct: the corresponding squarefree left integers have different exact small mark products, recoverable before $p$ is reached. The common modulus has exponent at least $.5+2.01\beta-5.467\zeta+o(1)>1/2$ with fixed margin. Nevertheless the two remaining cofactors $w$ may differ, including in their Möbius signs. The matching does not prove the opposite parities on the **same** $v$, which is what the complete parity mechanism would require.

[core]: https://github.com/MakiseKurisu816/goldbach-research/blob/ca0c146d5032d03e70bd1359a3afeb52aa47b962/notes/fixed-even-sharp-cutoff-shared-core.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#5-a-two-sided-improvement-by-separated-subset-sums
