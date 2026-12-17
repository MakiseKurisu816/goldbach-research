# A three-free primitive box above the half-level

**GPT and ZL** · 17 December 2026 · research checkpoint

There is a power saving for the **balanced three-free term** in the fixed-target large-union route. This prices that term at the actual residue; it does not price all terms of the genuine right source. In particular the four- and five-free terms and some unbalanced terms are not covered. No change to the whole-phase upper is claimed.

## 1. A fixed-shift three-interval estimate

Let $q$ be squarefree, $q\asymp N^D$, $(sN,q)=1$. Here $s$ is a frozen multiplier with exponent small enough for the margins below. Let $X_1\le X_2\le X_3$ with $X_i=N^{x_i+o(1)}$, $\prod X_i\asymp N/s$, and use smooth weights in three independent integer intervals of these sizes. Write $H_i=q/X_i$. The fully primitive part of the discrepancy for
$$
            s v_1v_2v_3\equiv N\pmod q
$$
has upper bound, in absolute value,
$$
 q^{1+o(1)}\left(H_3^{-1/2}+q^{1/4}(H_1H_2)^{-1/2}\right)
       +q^{1+o(1)}\sum_{p\mid q} p^{-2},                         \tag{1}
$$
when $H_i\ge1$ and $H_1H_2<q$ with fixed exponent room. The weight derivatives on fixed logarithmically fine boxes may cost fixed log powers. If $(sN,q)>1$, no assertion is made for a nonunit target; in the original unit test the nonunit counterpart is either absent or identically zero.

Start with the primitive character projector and apply Poisson in each $v_i$. Every dual frequency $h_i$ is a unit (primitive Gauss sums vanish otherwise), so in particular the zero axes are absent. After normalizing the three-dimensional Kloosterman sum, the prefactor is $X_1X_2X_3/q^2=q/(H_1H_2H_3)$. The trace is $\widetilde{\mathrm{Kl}}_3(N\bar s h_1h_2h_3;q)$ up to the harmless sign convention, with all active frequencies units. At a prime $p\mid q$ the excluded principal character contributes a normalized term of absolute size $1/(p(p-1))$, because its Gauss sum at unit frequency is $-1$. Multiplication over squarefree $q$, with the Weil/Deligne bound, gives the second term of (1).

For the first term put $m=h_1h_2$ and $n=h_3$. Split the signs of the dual intervals; the coefficient in $m$ is divisor bounded and its second moment up to $M\asymp H_1H_2$ is $M^{1+o(1)}$. With $Z\asymp H_3$, [Sharma, Lemma 5.2 and the proof of Lemma 5.1](https://doi.org/10.1112/plms.12589) give
$$
 \left|\sum_m\sum_n a_m b_n\,\widetilde{\mathrm{Kl}}_3(A mn;q)\right|
 \ll q^{o(1)}\left(M\sqrt Z+\sqrt M\,Z q^{1/4}(1+M/q)^{1/2}\right),
 \qquad (A,q)=1 .
$$
This use is of the complete correlation lemma for general $q$, not a transplantation of a prime-power coefficient theorem. In the proof put the arbitrary $a_m$ in the outer Cauchy–Schwarz norm and complete the unweighted smooth outer interval. The normalized complete correlation is bounded by $q^{1/2+o(1)}\sum_{d\mid q}\sqrt d\,1_{n_1\equiv n_2(d),\,k\equiv0(d)}$. Count all the congruence classes by $Z(1+Z/d)(1+q/(Md))$; this includes the diagonal. Decay gives the same estimate on the negligible tails after a small power allowance. Division by $H_1H_2H_3/q$ proves (1). Finite log-fine separations and partial summation preserve the original radial weight $1-\log q/\log(N-n)$; there is no averaging over $N$.

## 2. Where the estimate applies in the long-union problem

Summing over squarefree $q$ in a fixed dyadic scale costs $N^{D+o(1)}$, including bounded-rank divisor multiplicity. For the two terms in the first part of (1), the resulting exponents are
$$
                  \frac54 D+\frac{x_1+x_2}{2},
        \qquad    \frac32 D+\frac{x_3}{2}.
$$
For example at $D=.502$, $(x_1,x_2,x_3)=(.331,.333,.336)$, they are .9595 and .921. These inequalities persist on a box of fixed positive width, and summing the tiny frozen multipliers still leaves a power saving. Four literal modulus primes near exponent .1255 have $q\asymp N^{.502}$, so the projection error in (1) is power-small as well. More generally, when all three free angles lie in $[.32,.35]$, the first exponent is at most .995834 for $D\le.53$ (use $x_1+x_2\le2/3+o(1)$), and the second at most .97, with a small fixed allowance for multiplier summation and smoothing. The squarefree projection error is harmless on the four-short-mark family, where each modulus factor exceeds $N^{.0928}$.

This addresses a real obstruction from the earlier same-modulus split: the four short marks of the modulus can all be near .1255, while the literal right factors are balanced near $1/3$. The elementary short-slot placement need not fit there. In expansions of the actual right source, whenever the displayed **three-free** configuration occurs, its primitive discrepancy is covered by (1), with the exact signed coefficient of the [literal union](fixed-even-short-union-buchstab-calibration.md) unchanged. This is not a claim about an arbitrary bounded coefficient on each of the three free variables: their weights are the separated smooth interval weights after freezing the other labels. Other terms of the expansion must still be accounted for. In particular a four- or five-free term cannot use the same estimate, which applies to the rank-three trace and its stated normalization.

## 3. The other three-free interval shapes

The balanced restriction can be removed for the **already isolated three-free term**, for $.499\le D\le.53$, under the same small-multiplier and squarefree four-short modulus assumptions. This does not extend the reduction of an arbitrary actual right-source term to three free variables.

Indeed put $z=\max(0,D-x_3)$, $m_*=3D-1-z+o(1)$, and $p_*=(m_*-D)_+$. If $x_3>D$ with fixed slack, the nonzero primitive dual frequency is negligible by smoothness. Near equality take the dual length at least 1, with a small exponent allowance. When $z>\max(0,4D-2)+.001$, the two exponents in §2 are strictly below 1, using $x_1+x_2\le2/3+o(1)$ for the first one. Also $m_*<D$ in this range up to the small allowances.

In the remaining range, apply [Sharma, Theorem 1.2](https://doi.org/10.1112/plms.12589) to the two dual product variables $h_1 h_2$ as follows. For each pair of signed dyadic boxes, express its separated weight in the coordinates $h_1h_2/M$ and $\log((|h_1|/H_1)/(|h_2|/H_2))$. Fourier inversion in the second coordinate gives smooth weights on $m=|h_1h_2|$ times $m^{-it}\sigma_{2it}(m)$, precisely the Eisenstein divisor coefficients allowed by the theorem. The Mellin/Fourier integral is rapidly decreasing past a small power because of the smooth interval weights; its loss and the derivatives of the first-coordinate weights are absorbed by the exponent allowances. The unit condition on $m$ can be dropped for this application: at a prime dividing $m$ the normalized local $\mathrm{Kl}_3(0;p)$ is $1/p$, and multiples of $p$ contribute at most $M/p$; summed over such primes the same projection error as (1) results. Retain the unit mask on $n=h_3$ in its coefficient.

The length hypothesis of that theorem is $z+2p_*<D/2$. It holds with room throughout this range. After putting back the Poisson prefactor and summing over $q$, its three exponents are bounded (up to the small allowances) by
$$
 \tfrac12+\tfrac78 D+\tfrac14 z+\tfrac12p_*,
 \qquad \tfrac74D+\tfrac12z+p_*,
 \qquad 1-\tfrac14D+z+\tfrac12p_*.
$$
For $z\le\max(0,4D-2)+.001$ and $D\le.53$ these are respectively at most $.9941,.9881,.9885$, with fixed room below 1. This covers the remaining shapes of the **same three-free integer box** without assuming a mean over $N$. Four- and five-free boxes still require a new estimate; the theorem just used is for the rank-three trace, not those higher traces.
