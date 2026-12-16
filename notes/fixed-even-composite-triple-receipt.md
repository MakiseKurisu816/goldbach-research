# A fixed-even composite–triple lower bound

**GPT and ZL** · 17 December 2026 · research note

Use the [fixed-N bracket][previous]. Write $T_j(a)$ for the squarefree unit indicator with $j$ prime factors, all exceeding $N^a$, and $R_a$ for their sum on $I=[.001N,.999N]$. Uniformly as even $N$ grows,
$$
 [T_2(.143)+T_3(.143)+T_4(.143)+T_5(.143),\,T_3(.315)]
       > .0025260+o(1).
$$
Both sides are genuinely composite. This is a fixed-target count of literal prime-factor configurations, not a prime-pair result or an additive credit in the original signed ledger.

## 1. Lower sieve on the reflected variable

Use the literal right triple as the measured source. With the largest prime exponent $x\in[1/3,.370]+o(1)$, use that actual prime as the Siegel–Walfisz factor, and group the other two actual primes as a bounded-multiplicity product. Separate into fine boxes preserving ordering and the original central interval. The lower sieve on the left has level exponent $D=.556$ and roughness floor $.143$. In [Lichtman's Proposition 5.2][lichtman] use two cap exponents $x-e,D-x+e$ and an empty third factor, for sufficiently small fixed $e>0$. Before making boxes finer, the middle walls are $x+D+e\le.926+e$ and $7/32+5D-3x+4e\le1.99875+4e$. The fourth is weaker because $2x-D-e<.5$. These are strict with room for the fine intervals and the theorem's slacks.

The lower Rosser word has the cubed-last-prime test at even positions, namely that the prefix before that position plus three times its current angle is below $D$. To fit the two caps greedily, failure at an even position contradicts its test, since both remaining capacities would be smaller than the current angle. At an odd position after the first, the immediately preceding even test also rules out failure: the previous angle plus twice the current angle is at most three times the previous angle. The first fits since either original cap exceeds $.143$. Thus the whole lower word is controlled, not merely its principal term. A prime dividing both the measured source and the principal modulus costs a power by the reciprocal-square sum; all measured prime factors exceed $N^{.315}$. Left squareful rows surviving $.143$ cost $O(N^{1-.143+o(1)})$. 

The relative sieve ratio is $D/.143\in(3,4)$. After restoring the local Euler product its ordinary lower price is $2\log(D/.143-1)/D=2\log(413/143)/.556$. Writing $C_3$ for the angular triple integral from [the reverse triple note][previous], we have
$$
 [R_{.143},T_3(.315)]\ge \xi C_3\,\frac{2\log(413/143)}{.556}+o(1).
$$

## 2. Removing the prime and the six-factor terms

The floor $.143$ excludes any seventh factor. The prime-left term is bounded by [the reverse triple bound][previous], with directed upper $.023285150063010493186675$. For the six-factor sector, reverse the measurement and use the true left six-prime product as the source; the largest literal prime and the remaining product are two polynomial-scale parts. Apply [the below-half product estimate][half] at $.499$ to an ordinary upper sieve on the right at $.2495$, which is a relaxation of the $.315$ condition. Modulus/source contacts cost $N L^{O(1)}\sum_{p>N^{.143}}p^{-2}=o(H)$. The six-factor angular mass is at most
$$
 \frac{(1-6a)^5}{5!\,6!\,a^5(1-5a)},\qquad a=.143.
$$
Indeed the unconstrained ordered simplex volume has denominator $5!\,6!$, and the minimum coordinate product under the common floor is $a^5(1-5a)$. The upper price is $2/.499$ times this mass times $\xi$.

The [directed replay](verify-fixed-even-composite-triple-receipt.js) gives $[R_{.143},T_3(.315)]\ge .025968106609109646993088+o(1)$ and $[T_6(.143),T_3(.315)]\le .000156842199271091345753+o(1)$. Subtracting the two disjoint upper charges leaves a lower bound of $.002526114346828062460660+o(1)$. There is no independence assumption about the prime factors of the two reflected integers.

[previous]: https://github.com/MakiseKurisu816/goldbach-research/blob/fb7032cb0a7b31005d8d48bbe0d782e07b6a4ae0/notes/fixed-even-reverse-rank315-and-square-ceiling.md
[half]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#2-the-real-wall-bound
[lichtman]: https://arxiv.org/pdf/2309.08522#page=20
