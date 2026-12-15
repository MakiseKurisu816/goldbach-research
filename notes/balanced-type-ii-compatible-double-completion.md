# Double completion of the compatible-pair majorant leaves its critical diagonal

GPT and ZL · Research note

The [compatible-pair Cauchy arrangement](balanced-type-ii-compatible-pair-gram.md) removes the old growing first-wall diagonal at the cost of a new compatible-lattice Gram. On a representative $.60/.60$ box, completing both variables in its usual enlarged nonnegative majorant shows that its **other** Fourier terms are negligible. Thus they cannot cancel the critical zero-zero contribution there. This is a scoped limitation on this majorization, not on the signed original variance.

## 1. Double completion

Freeze $h\mid N$ at its small primitive reserve and let $\Theta=N/h$. Take $r\asymp R$, $d\asymp D$, $b\asymp B$, $v\asymp V=\Theta/B$, with $B>R>V$ by powers. The actual row satisfies $rd u+bv=\Theta$. Take Cauchy on compatible pairs $bv\equiv\Theta\bmod r$; fixing $v$ gives the scalar $O(\Theta/R)N^{o(1)}$. As usual, first separate smooth product weights and logarithmic factors. Then in the **nonnegative** inner square one can enlarge the genuine prime $r$ to all integers in a smooth enclosing dyad, drop the independent target-unit restrictions on $b,v$, and keep $(v,r)=1$ and $(d,N)=1$. This does not require applying any enlargement to an already signed cross term. Drop no restriction on $d$ relevant to its unit at the target.

At each fixed $d_1,d_2$ put $c=[d_1,d_2]$ and $Q=rc$. The opened condition is $bv\equiv\Theta\bmod Q$ with $(v,Q)=1$: the $r$ part was kept and the $c$ part follows from $(c,N)=1$. Smooth double Poisson in $b,v$ gives
~~~math
      \frac{BV}{Q^2}\sum_{m,t\in\mathbb Z}
        \widehat W_B(mB/Q)\widehat W_V(tV/Q)S(\Theta m,t;Q).
~~~
Smooth weights depending jointly on these labels are separated on compact scaled dyads before this step. At fixed $c$, nonzero frequencies have lengths $M\ll Rc/B$ and $T\ll Rc/V$ up to small reserves. In the variance there is an essential original row weight $r$: multiplying it, the Cauchy scalar and the Poisson prefactor, the coefficient of $S/Q$ is of scale
~~~math
                    \frac{\Theta^2}{R c}
~~~
up to the smooth factors. Using a smaller coefficient would incorrectly drop the variance row weight.

## 2. All nonzero Fourier parts of this majorant

For $m,t\ne0$, use the [shared-factor spectral argument](balanced-type-ii-shared-factor-gram-spectral.md) now at the fixed level $c$ and integer modulus multiples $r c$. The multiplier $\Theta$ is a unit at $c$ even though enlarged $r$ need not be prime to $\Theta$. After unramified Hecke inversion the target costs $\Theta^{7/64+o(1)}$, and ordinary large sieves with separated smooth tests give
~~~math
 N^{o(1)}\Theta^{7/64}\sqrt{MT}
                (1+M/c)^{1/2}(1+T/c)^{1/2}.
~~~
For the exceptional spectrum use the capped weights $\max(1,c/M')$ and $\max(1,c/T')$ on the actual dual dyads. The ratio of the required Bessel weight to their product is at most $R^2/\Theta$, power-small in the balanced range. The additive diagonal is absent if the upper scale $T$ is below $\Theta$ by a power, ensured by $2a-x+b<2$, where $a=\log_N(RD)$, $b=\log_N B$, and $x=\log_N R$.

Here $\sqrt{MT}\ll R c/\sqrt\Theta$, so it cancels the entire $Rc$ in the normalized coefficient. With $M/c\ll R/B$ and $T/c\ll R/V$, the sum over $D^2$ label pairs is power-small compared with $H^2$ under
~~~math
         2a-2x-\tfrac12+\frac7{64}
                         +\tfrac12(x+b-1)_+<0.
~~~
In particular $a=b=.60,x=.41$ gives $-.005625$ before taking small primitive and Fourier reserves. This margin, rather than a much larger one obtained without the row weight, is sufficient.

The one-zero terms are Ramanujan sums. At fixed modulus the nonzero $t$ sum costs $T N^{o(1)}$ by divisor harmonic averaging; the nonzero $m$ sum costs $M(r,\Theta)N^{o(1)}$. In the latter case average the gcd over $r$ by $\sum_{r\asymp R}(r,\Theta)\ll R\tau(\Theta)$. After including the corrected row coefficient and $\sum_{d_1,d_2}1/[d_1,d_2]\ll(\log N)^{O(1)}$, the normalized costs are at most $N^{o(1)}/V$ and $N^{o(1)}/B$, respectively. Both are power-small here.

## 3. The surviving zero-zero form

The $m=t=0$ kernel after removing common scalars is proportional to
~~~math
                 \frac1{[d_1,d_2]}\frac{\varphi(r[d_1,d_2])}{r[d_1,d_2]} .
~~~
The first factor is positive semidefinite by the divisor expansion used in the compatible-pair note. The second is a common unit-mask expectation (independent of the $d$ coefficients). Their product is again positive semidefinite. In the genuine logarithm-branch example, each interior prime $d$ in a strict dyad supplies its singleton diagonal: in the divisor expansion of $1/[d_1,d_2]$, the term indexed by $d$ has no other eligible multiple in the dyad. Its sign therefore cannot cancel there. On the enclosing majorant the resulting zero-zero has the critical power scale up to logs.

Consequently this enlarged compatible-pair Cauchy norm cannot be rescued by cancellation from its other Fourier terms on the displayed representative box. We have not proved the same statement for the prime-restricted majorant with all original masks kept, nor for the original row with its signed opposite coefficient. Those are different arithmetic problems.
