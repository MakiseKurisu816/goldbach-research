# Averaged reciprocal energy for a factorable opposite modulus

GPT and ZL · Research note

This gives an unconditional power saving on some genuine fixed-target completed boxes where both moduli exceed the square root. The two factors of the opposite modulus may carry signed bounded coefficients. The argument works on a whole nonzero-frequency box before any character projection; it does not assert commutation with a selective primitive-conductor cutoff.

Use the [original completion](balanced-type-ii-completed-nonzero-modes.md), orienting the phase by reciprocity to
~~~math
 e\!\left(-\frac{\Theta n\,\overline{b_1 b_2}}{a}\right),
 \qquad a\asymp A,\quad b_i\asymp L_i,\quad B=L_1L_2,\quad \Theta=N/h.
~~~
Here the signed row label $r$ is a literal factor of $a$, the original labels are primitive, and $b=b_1b_2$ is factored into independent ranges with bounded coefficients. An exact [Möbius expansion](balanced-type-ii-smooth-atom-weil-completion.md) permits this factorization. All signed outer labels and their multiplicities are retained, with divisor-bounded multiplicity at fixed $a$. The discussion applies on smooth rectangular factor boxes on central support. As in the earlier completion, separate smooth radial and dyadic product weights in the normalized variables by Fourier series. The smooth reciprocity phase and the completed transform have only small reserve costs on $F\ll N^\kappa ABh/N$; after separation the inner factor coefficients are bounded by divisor powers, with summable separation cost. The exact arithmetic unit masks remain. Assume $FL_1<A$ by a fixed power margin, and write $v=(n,a)$ and $m=a/v$.

## 1. Two elementary energy estimates

On fixing $m,v$, the factor $n'=n/v$ is a unit modulo $m$, and ratios $n'\overline {b_1}\bmod m$ coincide only when the corresponding rational ratios are identical: the cross products differ by $O((F/v)L_1)<m$. For integers in the two intervals the number of coincident pairs of ratios is $O((F/v)L_1 N^{o(1)})$. For a direct count write each reduced ratio as $p/q$ with coprime numerator and denominator and count its multiples. The number of multiples for which $j(p,q)$ is in the box is at most $\min(O(F/(v|p|)),O(L_1/q))$; grouping by the dyadic size of this minimum bounds the squared multiplicities by $O((F/v)L_1\log N)$. Restricting to actual allowable units can only decrease the upper bound. Therefore the grouped coefficient sequence has $\ell^1$ norm at most $(F/v)L_1N^{o(1)}$ and $\ell^2$ norm at most $((F/v)L_1)^{1/2}N^{o(1)}$. Interpolation gives $\ell^{4/3}$ norm at most $((F/v)L_1)^{3/4}N^{o(1)}$.

Write $J_m(L_2)$ for the number of tuples of four units $b_2$ in its dyad for which the sum of the first two inverses equals that of the last two modulo $m$. Orthogonality, with $\Theta$ a unit modulo $m$, bounds the $\ell^4$ norm of the other Fourier factor by $(m J_m(L_2))^{1/4}N^{o(1)}$. For any dyadic range $m\asymp Z$,
~~~math
           \sum_{m\asymp Z}J_m(L_2)
                \ll N^{o(1)}(Z L_2^2+L_2^4).
~~~
In fact, after clearing the denominators, a tuple with nonzero numerator contributes only to divisors of that nonzero integer, at most $N^{o(1)}$ moduli. Tuples with zero numerator are rational identities. For each first pair, write its reciprocal sum as $p/q$ in lowest terms. The other pair $s,t$ must satisfy $(ps-q)(pt-q)=q^2$, so it has only $N^{o(1)}$ possibilities.

## 2. Summation and a strict example

Apply the two norms by Hölder at fixed $m,v$. Then use the average of $J_m$ and Hölder in $m$ on $Z=A/v$. The estimate for the raw phase sum at this $v$, including the count of outer labels, is at most
~~~math
        N^{o(1)}(F L_1)^{3/4}A^{5/4}v^{-2}
                       (L_2^2+vL_2^4/A)^{1/4}.
~~~
This is summable in $v$ by comparison with $v^{-7/4}$. Multiplying by the original completion weight gives the following bound, up to smoothing reserves, for the sum of absolute signed rows:
~~~math
   \frac{N^{1+o(1)}}{B h}(F L_1)^{3/4} A^{1/4}
                       (L_2^2+L_2^4/A)^{1/4}.
~~~
Indeed arbitrary phases for dualizing the absolute values are allowed on the literal $r$ label, and nothing in the fixed-$m$ bounds restricts them. The $h$ tail was already discarded on the original lattice. The rowwise bound $O((N/r)N^{o(1)})$ comes, as before, by expressing the whole nonzero-frequency block as its original expanded lattice block minus its explicit zero mode, modulo rapid tails. When the displayed bound saves a power of $N$, this pointwise row bound gives a negligible contribution to the weighted squared norm. No cancellation of the individual expanded zero mode was used.

Take $A=B=N^{.54}$, $L_1=L_2=N^{.27}$, and $R=N^{.465}$, up to dyadic constants. One can obtain the two right factors as the two truncated signed Möbius factors in the order-two expansion, with its free label $1$ and $e=f=1$. The left Möbius factor then has scale $N^{.075}$. The natural frequency has exponent $.08$ and $FL_1/A$ has exponent $-.19$. The row bound has exponent $.9925$ before the arbitrarily small reserves. The first wall of the [shared-factor Gram](balanced-type-ii-shared-factor-gram-spectral.md) does not apply since $.465+.54>1$, and this expanded box has no long smooth free label. The result uses the actual coefficients but does not extend to all factorizations of the opposite modulus or to the full balanced variance.

## 3. Higher reciprocal moments and unequal factor lengths

For any fixed integer $k\ge2$ the same method gives
~~~math
 \frac{N^{1+o(1)}}{B h}(F L_1)^{\,1-1/(2k)}
             A^{1/(2k)}(L_2^k+L_2^{2k}/A)^{1/(2k)}.
~~~
Here is a direct rational count for the higher moment. In an exact equality of $k$ positive reciprocals against $k$ positive reciprocals, let $D_*$ be the least common multiple of the $2k$ denominators. For any prime dividing $D_*$, its maximum valuation must occur at least twice; otherwise multiplying by $D_*$ leaves exactly one summand nonzero modulo that prime. Hence $D_*^2$ divides the product of all denominators, so $D_*\ll_k L_2^k$. For each $D_*$ there are at most $\tau(D_*)^{2k}=N^{o(1)}$ tuples of its divisors. The clearing-numerator argument for nonzero tuples is unchanged, giving averaged energy $O(N^{o(1)}(Z L_2^k+L_2^{2k}))$ on $m\asymp Z$.

Pair this Fourier $2k$-norm with the grouped ratio norm of exponent $2k/(2k-1)$, interpolating between the same $\ell^1$ and $\ell^2$. The zero-ratio and true unit conditions are as above. At fixed $v$ the new summation is again dominated by $v^{-2+1/(2k)}$, so arbitrary true row signs and the transfer to the nonzero row variance are unchanged.

For a case where six is better than four, take $A=B=N^{.530}$ and $R=N^{.475}$. On the right use two signed truncated Möbius factors of exponents $.177,.177$ and the free label of exponent $.176$. Group the two signed factors into $L_1=N^{.354}$ and put $L_2=N^{.176}$. With natural frequency exponent $.060$, the sixth-moment row exponent is $.991333\ldots$. Every grouping of these three indivisible factor scales into two groups gives a fourth-moment exponent at least $1.00075$ by the preceding bound. Also $x+b=1.005$ and no exposed free atom is long enough for the older one-atom completion. Thus this higher moment gives a different sector deletion, not just a reformulation of the balanced two-factor estimate.
