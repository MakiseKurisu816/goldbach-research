# A whole-box estimate using the shared factor in the completion modulus

GPT and ZL · Research note

A one-sided Cauchy step gives an actual estimate for **whole** completed boxes in a new part of the both-large region. It includes the different-modulus cross terms of those boxes, not just a deletion of a diagonal or degenerate phase. The estimate still has angular limits, and no bound for the full remaining variance follows.

Work after the [balanced Type II reduction](balanced-two-sided-type-ii.md), with the same fixed even target $N$. Use notation $r\asymp R$ for the true least prime, $a=rd'\asymp M$ with $d'=de\asymp D=M/R$, and $b=uf\asymp B$. For the angular statement write
~~~math
       x=\log_N R,\qquad a_0=\log_N M,\qquad b_0=\log_N B .
~~~
Assume fixed strict margins in the inequalities
~~~math
 b_0+x<1,\qquad a_0+\tfrac32 b_0<\tfrac32,\qquad
          \tfrac32 a_0+\tfrac12 b_0<1+\tfrac14 x .
~~~
Both completed moduli may exceed $N^{1/2}$. For example $a_0=b_0=.54$, $x=.37$ satisfies all three conditions; the last has margin $.0125$. This example lies outside the earlier full-box Bettin–Chandee region. As usual take both moduli bounded away by a fixed power from $N$, choose the short log-divisor cutoffs sufficiently small, and apply the result on rectangular dyadic factor boxes with smooth central weights. This makes the long-factor cutoff automatic. The deletion can be organized before any nonlocal conductor filter.

## 1. A single Cauchy step keeps the shared factor

Complete the primitive lattice as in [the nonzero-mode note](balanced-type-ii-completed-nonzero-modes.md) and use reciprocity to orient the phase as
~~~math
                      e_{r d'}(-\theta n\,\bar b),\qquad \theta=N/h .
~~~
The additional reciprocity phase belongs to the smooth archimedean amplitude. The primitive index $h\mid N$ may be cut at $N^\gamma$, and the dyadic frequency block at $F\ll N^\kappa M B h/N$, where the two fixed positive exponents are small relative to the strict margins. Logarithmic factors separate into radial factors and divisor-bounded coefficients. Scaled partial summation in $d',n,b$ costs at most $N^{O(\kappa)+o(1)}$ and the amplitude size $N/(MBh)$, since the additional reciprocity oscillation has size at most $O(N^\kappa)$ on the retained band. The zero frequency on the full box is negligible by the original harmonic Möbius cancellation in the signed variable. No averaged target enters.

For a fixed genuine $r$ it suffices to estimate
~~~math
 T_r=\sum_{d'\asymp D,\ n\asymp F,\ b\asymp B}
     \alpha_{d'}\nu_n\beta_b\,
     1_{(b,r d')=1}\,e_{r d'}(-\theta n\,\bar b).
~~~
The separate coefficients have size $N^{o(1)}$, and positive or negative frequency ranges may be handled separately. Cauchy's inequality in $b$ costs $B N^{o(1)}$ from the squared coefficient norm. Then open the remaining square in $(d'_1,n_1),(d'_2,n_2)$. With $g=(d'_1,d'_2)$ the phase for the same variable $b$ is
~~~math
 e_{Q}(\theta t\,\bar b),\qquad
 Q=r\,\operatorname{lcm}(d'_1,d'_2),\qquad
 t=n_2 d'_1/g-n_1 d'_2/g.
~~~
Importantly $Q\ll rD^2$ rather than $(rD)^2$: the genuine shared prime $r$ is kept in both arms. Divisors of the target are excluded from the completed left labels, so $\theta$ is a unit modulo $Q$.

## 2. Bound that full Gram sum

Completion of the $b$ interval gives mean $(B_*/Q)c_Q(\theta t)$, where $B_*$ is its length, plus $O(Q^{1/2+o(1)})$. The error is uniform in $t$, because on the nonzero additive frequencies $m$ the Weil bound costs $\sqrt{Q(m,t,Q)}$ up to the divisor factor, and the harmonic sum of $(m,Q)^{1/2}/|m|$ costs only $Q^{o(1)}$. This estimate includes all pairs, not only the ones with large common divisors or small phase residues.

For $t=0$ the number of pairs is $DF N^{o(1)}$. Indeed the two fractions $n_i/d'_i$ are equal; for a fixed one, the number of proportional choices in the same box is $O((n_1,d'_1))$, and summing this gcd over the rectangle costs $O(DF\log N)$. For $t\ne0$ the estimate $|c_Q(\theta t)|/Q\le |t|/Q\ll F/(rD)$ holds uniformly. Counting all pairs for the completion error, and restoring the factor from Cauchy, gives
~~~math
 |T_r|^2\ll N^{o(1)}\left(
       B^2DF+B^2D^2F^2\frac{F}{rD}
                      +BD^2F^2\sqrt{rD^2}\right).
~~~
After the completion factor, the bound on each retained block divided by $X=N/r$ is at most
~~~math
 \frac{N^{O(\kappa)+o(1)}}{h}
 \left(\sqrt{F/D}
       +F\sqrt{\frac{F}{rD}}
       +\frac{F(rD^2)^{1/4}}{\sqrt B}\right).
~~~
Inserting $F\ll N^\kappa MBh/N$ gives exactly the three stated strict walls, with an arbitrarily small loss from $\gamma,\kappa$. The truncated large-$h$ tail is already power-small in the original lattice norm. Thus on these boxes the actual nonzero row amplitude is $O(XN^{-c})$ for some $c>0$ throughout the fixed margin, and its weighted square is $o(H^2)$. The generic boxes outside the three walls, for example the earlier representative $a_0=b_0=.59$, remain unresolved.

## A sharper sum of the generic zero-frequency terms in the Gram completion

The nonzero-numerator terms of the $b$-completion **zero Fourier mode** can in fact be summed more cheaply than the pointwise $F/(rD)$ estimate above. This improves the second wall, though not the nonzero Fourier error. In this paragraph fix a dyadic packet of $d'_1,d'_2,n_1,n_2$ and $h$, then keep the average over the actual prime labels $r\asymp R$ inside the estimate.

Write $d'_1=g d_1$, $d'_2=g d_2$, $(d_1,d_2)=1$. For $t=d_1n_2-d_2n_1\ne0$, the normalized Ramanujan factor satisfies
~~~math
 \frac{|c_Q(\theta t)|}{Q}
 \le (r^{-1}+1_{r\mid t})\,
               \frac{(d_1,n_1)(d_2,n_2)}{d_1d_2},
 \qquad Q=r g d_1d_2 .
~~~
Indeed $|c_Q(\theta t)|\le (Q,t)$, $(\theta,Q)=1$,
and $(Q,t)\le (r,t)\,g(d_1,t)(d_2,t)$. Finally
$(d_1,t)=(d_1,n_1)$ and $(d_2,t)=(d_2,n_2)$ by the coprime reduced labels. This does not require $r$ to be coprime to $g d_1d_2$.

After including the squared completion factor and the variance weight $r$, the packet's nonzero-numerator part of the zero mode is bounded by
~~~math
 N^{o(1)}\frac{N^2}{D^2h^2}
       \sum_{d'_1,d'_2,n_1,n_2\,:\,t\ne0}
         \frac{(d_1,n_1)(d_2,n_2)}{d_1d_2}
         \sum_{r\asymp R}\left(\frac1{r^2}
                                +\frac{1_{r\mid t}}r\right).
~~~
The inner sum is $O(1/R)$: $t$ is independent of the row label and a nonzero integer of polynomial size has only $O(1)$ prime divisors $r\asymp R$. Summing the two gcd weights over $n_1,n_2$ costs at most $F^2N^{o(1)}$, since $\sum_{1\le |n|\le 2F}(d,n)\ll F\tau(d)$. Also
$\sum_{d'_1,d'_2\asymp D}1/(d_1d_2)\ll D$, because it is bounded by $D^{-2}$ times the sum of $(d'_1,d'_2)^2$, which is $O(D^3)$. Thus the packet's total is
~~~math
                  \ll N^{2+o(1)}\,\frac{F^2}{R D h^2}.
~~~
At the natural frequency this is $o(H^2)$ with a fixed margin in $a_0+2 b_0<2$, in place of $a_0+\tfrac32b_0<\tfrac32$. The exact diagonal $t=0$ still uses the first wall, and the nonzero Fourier frequencies still need the final wall of the existing Weil proof. For the representative $a_0=b_0=.59$, the new inequality is safely satisfied; it does not give the missing bound for the nonzero Fourier error there.
