# Pairing the Poisson frequency with a genuine mark

GPT and ZL

This refines the [bilaterally marked transfer](bilateral-dhr-finite-transfer.md) and the [four-depth comparison](colored-dhr-four-depth-certificate.md). The changed arithmetic inputs are the admitted color-level cutoff and two additional first-opposite-color layers. The ordinary branches still use total CRT level below $N$.

## A larger separated range

Use an admitted exponent $D\le1.0260$, including the frozen target-unit divisor, and a working exponent $1.0259$ before that factor. Keep each genuine designated prime in the original exponent band $[.06,2/15]$. The target-unit divisor is a divisor of $N$, at most $N^{.00001}$, and has only $N^{o(1)}$ choices. Since the fixed finite root-colored sieve polynomial is pointwise divisor-bounded, dropping divisors $d_0\mid N$ beyond this freeze costs at most $N^{1+o(1)}\sum_{d_0>N^{.00001},\,d_0\mid N}1/d_0$ on the actual rows, with the same reciprocal saving in the main term.

Use the same independently frozen dyads as in the transfer, but change the balanced cutoff to $\max(\log_N A,\log_N B)\le.5262$. In that range the two Bettin–Chandee exponents are at most
$$
 .15+.70(1.0260)+.25(.5262)=.99975,
 \qquad
 .875(1.0260)+.125(.5262)=.963525.
$$
In the other boxes let $A$ be the smaller color and write $B=qR$ with $q$ a genuine designated prime independent of the remaining factor. Write $g=(A,N)$ and partition the frequencies by $d=(h,A/g)$, setting $h=du$, $A'=A/(gd)$. Then $(uN/g,A')=1$. After reciprocity and smooth separation, expand the fast phase $e_{A'}((N/g)u\overline{qR})$ in characters. The Gauss coefficients have size at most $\tau(A')\sqrt{A'}$ (induce from the primitive conductor and expand the unit restriction). Retain the original unit masks on $q,R$ independently.

The absolute product of the two character sums for $u$ and $q$ is unchanged if the latter sum is conjugated before taking the product. Thus those two legs are put into the same $L^2$ norm, as a divisor-bounded product convolution of length at most $HQ/d$, for $H,Q$ the $h,q$ dyadic lengths. Pair it by Cauchy–Schwarz with the independent character sum in $R$. The elementary residue-class second moments give the relative bound for this frequency class
$$
 \frac{N^{o(1)}}{d}
 \sqrt{\frac{A'}{(HQ/d)R}+\frac{1}{HQ/d}+\frac1R+\frac1{A'}} .
$$
Indeed the Gauss coefficient divided by the character count, times the two second-moment square roots, is bounded by the corresponding factor times $HQR$. Substitute $A'=A/(gd)$, absorb $1/d$ in each term under the square root, and sum over the divisors $d\mid A/g$. The relative bound becomes
$$
 N^{o(1)}\sqrt{\frac{A}{HQR}+\frac{1}{HQ}+\frac1R+\frac gA}.
$$
This preserves the summation over the true $q$; it is not an estimate obtained by fixing its value. The smooth log-Fourier separation is the same as in the transfer, with an independent frequency multiplier on $h$ as well as on each color.

After the outside Poisson factor and the short-color summation, multiply this bound by $NH$. Put $a_A=\log_N A$ and $s=\log_N(AB)$. All four resulting terms increase with $H$, which can be taken as $N^{s-1+o(1)}$ on the nonnegligible boxes. Since $B>N^{.5262}$, $a_A\le.4998$, $Q\ge N^{.06}$, and the other long factor has exponent at least $.392856$ after accounting for the frozen unit divisor, the four exponents are at most
$$
 .5+a_A\le.9998,\qquad .983,\qquad .829572,\qquad .996005
$$
up to arbitrarily small losses. The last term uses $g\le N^{.00001}$ and the actual short-color mark of exponent at least $.06$. Together with the strict working-level reserve and independent dyads, this proves the needed discrepancy in the larger range. All Selberg and high-anchor leaves have the same separated factors as in the transfer. No unmarked branch is given the larger level.

This particular generic split also has a natural ceiling. With balanced cutoff $b$, the two governing conditions include $.15+.70D+.25b<1$ and $D-b<.5$; together they force $D<39/38$. The present working choice is below this ceiling. These inequalities are not a limit on every possible factored CRT estimate.

## Fifth and sixth layers

Keep the earlier gate at depth three: open a same-color upper only when $(1-t_1-t_2-t_3)/t_3>5.35775$. Under that gate every resulting same-color lower at depth four is active, because its DHR parameter exceeds $5.35775-1>\beta_2$. It may therefore be opened exactly. The first mixed stopping at depth five is an **upper** and contributes the nonnegative difference $\mathsf F(Q,t_5)-\mathsf F(Q+.0259,t_5)$.

For a same-color upper at depth five, open it only on the additional gate $(1-\sum_{i=1}^5t_i)/t_5>5.35775$. The first mixed stopping at depth six is a **lower** and contributes $\mathsf f(Q+.0259,t_6)-\mathsf f(Q,t_6)$. All same-color branches not opened retain their original level-one prices. These stopping events are disjoint from the earlier first-mixed stopping depths two through four. The signs, factor two, and fixed-level DHR telescoping on the unmarked and same-color ancestors are unchanged.

The verifier enforces each odd-parent gate before integrating by the same nested coordinate substitution as in the four-depth proof. It uses exact directed bounds on the sieve functions and on the angular integrals, including for terminal cells straddling the upper switch. No lower bound is obtained by adding these receipts to the old rough-pair lower estimate: they replace prices once in the exact expanded comparison.
