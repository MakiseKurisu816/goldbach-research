# Paying a forbidden true-prime modulus before the spectral square

GPT and ZL · 2026-12-15 · Research note

This is one error estimate in the fixed-target Type II attack. It is not a bound for the entire Type II error, nor a proof of binary Goldbach.

Use [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=12), with ambient scale $`X`$. Rename the short convolution length $`U`$, the other convolution length $`V`$, and the target $`A`$. Assume $`UV\asymp X,\ |A|\ll X,\ Q/R\ll U,\ U\gg QD`$. Use dyadic ranges $`q\asymp Q,d\asymp D,r_1,r_2\asymp R`$ and suppose $`r_2`$ is a genuine prime. The original $`E_2`$ has $`(q,r_2)=1`$ and other unit conditions. Let $`H_2\le (QDR^2/V)(\log X)^C`$ be its frequency cutoff. We bound the error from extending to $`r_2\mid q`$, **before applying further Cauchy–Schwarz or placing new restrictions on the frequency**.

Write $`i,j\asymp U`$ for the two short variables and $`i-j=qdf`$. On admissible rows, reciprocity gives the following factorization of the original phase, with inverses taken at the denominator:
$$
 e_{ir_2}\!\left(Ahf\,\overline{jr_1}\right)
       e\!\left(\frac{Ah}{iqdr_1r_2}\right).
 \tag{1}
$$
The same expression defines the extension on the otherwise eligible rows with $`r_2\mid q`$, retaining all old unit conditions except that one. To check the factorization take $`x=qdr_1`$. The original phase is $`e_x(Ah\overline{ir_2})e_{r_2}(Ah\overline{jx})`$. Multiply the two phases by $`ixr_2`$. Modulo $`x`$ both resulting numerators equal $`Ah`$. Modulo $`ir_2`$ the left is $`Ah\,ix\overline{jx}\equiv Ah\,i\overline j`$, where the first inverse need only be taken modulo $`r_2`$ because of the factor $`i`$. The right is $`Ah(1+xf\overline{jr_1})\equiv Ah(1+(i-j)\overline j)=Ah\,i\overline j`$. Since $`(x,ir_2)=1`$, the two congruences suffice even when $`(i,r_2)>1`$ on a legal row.

The increase $`E_{\rm bad}`$ satisfies, for each fixed target,
$$
 |E_{\rm bad}|
 \ll_\epsilon X^\epsilon\frac{U^2}{QD}
          \left(\frac1R+\frac{H_2\sqrt U}{Q}\right).
 \tag{2}
$$
Here the dyadic coefficients in Proposition 4.5 remain divisor-bounded; they need not be independent of $`q`$ for this auxiliary estimate.

## Proof of the price

Fix $`i,d,f,r_1,r_2`$, set $`q=r_2q'`$, and let $`q'`$ range over the intersection of the two dyadic inequalities for $`q`$ and $`j=i-fdr_2q'`$. This is an interval of length $`O(Q/R)`$; additional arithmetic restrictions may be retained and then dropped in the final nonnegative count. A contribution requires $`(i,fdr_1r_2)=1`$: use $`(i,j)=1`$, $`(i,qdr_1)=1`$, and $`r_2\mid q`$. In the first factor of (1), put $`\theta=Af\overline{jr_1}/(ir_2)`$. On the circle its value is
$$
 \theta=\frac{Af\overline{jr_1r_2}}{i}
            +\frac{Af\overline{i^2r_1}}{r_2}\pmod1 .
$$
The second term is fixed because $`j\equiv i\pmod{r_2}`$. The first is the inverse of an affine progression modulo $`i`$, multiplied by a coefficient whose gcd with $`i`$ is at most $`(A,i)`$.

The number of members of this progression having $`\|\theta\|\le1/T`$, for $`T\ge2`$, is
$$
 \ll (Q/R)/T+\sqrt i\sqrt{(A,i)}\,X^\epsilon .
$$
For clarity, complete both interval indicators on $`\mathbb Z/i\mathbb Z`$, splitting the target arc at a wrap if necessary. The zero coefficient supplies the interval fraction with an additional $`O((Q/R)/i)`$. The complete sums are ordinary Kloosterman sums. If the progression frequency $`h`$ is nonzero, the Weil gcd factor is bounded by $`\sqrt{(h,i)}`$; if it is zero and the target frequency $`k\ne0`$, use $`\sqrt{(A,i)}\sqrt{(k,i)}`$. The weighted Fourier sum on either nonzero frequency is $`O(i(\log i)\sum_{d\mid i}d^{-1/2})`$ by $`|\widehat I(h)|\ll\min(|I|,i/|h|)`$ and grouping divisors of $`i`$. The second Fourier sum is $`O(i\log i)`$. Dividing by $`i^2`$ gives the stated discrepancy even for composite $`i`$.

In the original $`h`$-sum the second factor of (1) is a slowly varying multiplier: its total variation is $`O(1+|A|H_2/(UQDR^2))\ll(\log X)^{O(1)}`$. The original Fourier cutoff has bounded total variation on the real interval. Thus the weighted geometric sum costs at most $`(\log X)^{O(1)}\min(H_2,\|\theta\|^{-1})`$. Integrate the short-arc count over $`2\le T\le H_2`$ by layers. Summing over $`q'`$ costs
$$
 \ll X^\epsilon\left(Q/R+H_2\sqrt U\sqrt{(A,i)}\right).
$$
Only now take absolute values of the other pointwise divisor-bounded coefficients and drop any extra support. The average of $`\sqrt{(A,i)}`$ over $`i\asymp U`$ is $`O_\epsilon(X^\epsilon)`$, by grouping divisors of $`A`$ not exceeding $`O(U)`$. Finally sum the $`O(U/(QD))`$ choices of $`f`$ and the dyadic $`i,d,r_1,r_2`$ ranges. Multiplying by the original denominator cost $`1/(QDR^2)`$ gives (2).

For example, if $`U=X^{.5+o(1)}`$, $`R=X^{.064+o(1)}`$, $`D=X^{o(1)}`$ and $`Q=X^{.44+o(1)}`$, the second relative term in (2) has exponent $`2(.064)+1.5(.5)-1=-.122`$ up to $`o(1)`$. The first also saves a fixed power. The product $`QR`$ in this example is already above the square root. Pointwise absolute estimation of all the $`h`$ terms would instead cost $`H_2/R`$ and would fail there. The estimate (2) permits retaining the complete Kloosterman sum in the subsequent argument; control of that subsequent sum is a separate step.
