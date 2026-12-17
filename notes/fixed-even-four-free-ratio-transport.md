# Ratio transport for an unbalanced four-free primitive box

**GPT and ZL** · 17 December 2026 · research checkpoint

There is a fixed-target power saving on an **open four-free box** at literal union exponent .507. It does not rely on a short-slot placement for any literal group of its four factors. Completing only three intervals converts the remaining physical integer and a dual frequency into a ratio; the rank-three complete correlation applies to that ratio without any average of the even target. Balanced four-free boxes and five-free boxes remain open.

## 1. Keep the fourth slot physical

Let $q=N^{D+o(1)}$ be a squarefree literal modulus and keep the actual unit $A_0=N\bar s\bmod q$ for a fixed small multiplier $s$. Write $X_i=N^{x_i+o(1)}$, $H_i=q/X_i$ for the first three independent smoothly localized pure integer slots, and let the fourth physical integer $v$ range over size $V=N^{y+o(1)}$ with an independent divisor-bounded coefficient. Assume $X_1X_2X_3V\asymp N/s$. Genuinely primitive characters imply all three dual frequencies are units; the physical $v$ is a unit as well, or has zero contribution to this projector. No completion in $v$ is used.

Threefold Poisson gives the prefactor $q/(H_1H_2H_3)$ and a primitive rank-three Kloosterman trace at the argument
$$
                         A_0 h_1h_2h_3\bar v \pmod q .
$$
This is the same derivation as in [the three-free box](fixed-even-three-free-primitive-box.md), with $v$ retained in the actual target congruence. Set $M=H_1H_2$, $Z=H_3V$. Combine the first two dual frequencies into their literal integer product $m$, whose coefficient has second moment $M^{1+o(1)}$. Do **not** assume the residues $h_3\bar v$ run through an interval. Instead, for every $d\mid q$ their collision count is
$$
 \#\{(h,v,h',v'): h\bar v\equiv h'\bar v'\pmod d\}
 \ll N^{o(1)} Z(1+Z/d).
$$
Indeed $hv'$ and $h'v$ are two literal integer products of size $O(Z)$, constrained to agree modulo $d$, and each has divisor-bounded factor multiplicity. This works on each dual dyad and for the unit masks one actually needs.

Use [Sharma’s complete correlation, Lemma 5.2](https://doi.org/10.1112/plms.12589), applying Cauchy–Schwarz and Poisson in $m$ as in its Lemma 5.1 proof. The proof needs this collision bound at each $d$, not a consecutive interval for the ratio. Thus the ratio-weighted trace sum is bounded by
$$
 q^{o(1)}\bigl(M\sqrt Z+\sqrt M\,Zq^{1/4}(1+M/q)^{1/2}\bigr).
$$
Replacing the primitive rank-three trace by its completed trace on units costs, after restoring the prefactor, at most $q^{1+o(1)}V\sum_{p\mid q}p^{-2}$ per $q$. The correction is rank three, because the fourth argument was never Poissoned. The same physical radial weight can be kept by freezing the literal multiplier and localizing the product; separated Mellin weights or partial summation only cost log powers.

For $M<q$ with fixed room, sum over $q$ at size $N^D$ by the absolute bound. The two aggregate exponents are
$$
     \tfrac32 D+\tfrac12(x_3+y),\qquad
     \tfrac12+\tfrac54 D-\tfrac12x_3+\tfrac12 y,
$$
up to the small multiplier and localization allowances. Both must be below 1. Summation over $s$ of sufficiently small fixed exponent is harmless inside a strict open box.

## 2. An actual open range past one half

Take four distinct literal modulus factors near exponent .12675, so $D=.507$; take
$$
                  (y,x_1,x_2,x_3)=(.060,.184,.377,.379).
$$
Here $M=N^{.453+o(1)}$, $Z=N^{.188+o(1)}$, and the two aggregate exponents are **.980** and **.97425**. The projection correction is at most $N^{.8205+o(1)}$ on the central exponents. All inequalities persist under small separate perturbations and logarithmically fine localization. Whenever an actual right expansion has four free slots in this configuration, its contribution with the exact same-$N$ radial coefficient is therefore $o(H)$; this is not a statement about arbitrary joint weights on four free variables.

For comparison, the three capacities of the literal [short-slot placement](../papers/gpt-zl-rtg-necessary-ledger/README.md#3-distribution-at-the-moving-residue) at four equal .12675 modulus angles have possible literal short exponent intervals
$$
 (0,.056375),\quad (.12675,.183125),\quad
 (.2535,.309875),\quad (.38025,.436625).
$$
To check them, let $k,l$ be the number of actual modulus labels assigned to groups 1 and 2. With $t=.12675$, one needs $u>kt$ and
$$
 u<\min\{.5-(4-k-l/2)t,\ 2-7/32-(8-k+3l)t\}.
$$
Optimize over integers $k,l\ge0$, $k+l\le4$; $l=1$ attains each of the four nonempty ranges and its fourth wall is weaker. No nonempty subset sum of the displayed four interval angles lies in these ranges. The only sums below .5 are .060, .184, .244, .377, .379, .437, .439; all are strict misses, so the comparison holds on an open box. This certifies a new transport range against this particular literal packing test, not failure of every other method.

## 3. What remains

The ratio estimate cannot simply be applied to a balanced four-free chamber. For example when $M\ge q$, the exact zero-frequency completion gives a $\sqrt Z$ loss; in the balanced setting the resulting first exponent is at least $D+1/2$. Nor can one use a rank-three theorem for the rank-five trace. The new power saving deletes only the specified unbalanced four-free terms. The whole signed upper and its sufficient threshold are unchanged.
