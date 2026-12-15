# An improved pointwise short-square price for the remaining negative arm

In the notation of the [prime-or-weighted-semiprime price](prime-semiprime-short-square-pointwise-price.md), the pointwise constant can be improved from $`\pi+97/90`$ to **4.20221**, using the same ordinary product distribution input:
$$
                         [P+E_2,X]\le 4.20221\,d(X)+o(1)
                         \tag{1}
$$
for any nonnegative compact source, in either orientation in half-line units. It also applies by truncation to $`0\le X\le |E|`$ where the source mass is finite, in particular to the surviving negative rank-six block. There is no assertion that the resulting *centered* mixed contribution is nonpositive.

## A fixed point for the short-square response

Use the response and cost in the [nonradial square construction](nonradial-short-selberg-square.md#uniform-asymptotics-of-the-coefficients). With $`b(s,t)=\min(st,(1-s)(1-t))`$, put
$$
 h(s)=\sqrt{s/2}-s,\qquad
 g(s)=\frac{h(s)}{s(1-s)},\qquad
 Tw(s)=\int_0^1\frac{b(s,t)}{s(1-s)}w(t)\,dt .
$$
Starting from zero, iterate $`w\leftarrow(g+Tw)_+`$. It is monotone. To bound it, set $`M=7/100`$ and
$$
 f(s)=\left(g(s)+\frac{M}{1-s}\right)_+
     =\frac{(1/\sqrt{2s}-(1-M))_+}{1-s}.
$$
This is supported on $`s<c=1/[2(1-M)^2]<1`$. Since $`b(s,t)/(s(1-s))\le t/(1-s)`$, the bound $`\int sf(s)ds<M`$ makes $`f`$ an upper solution. The bound follows by substituting $`s=cv^2`$:
$$
 \int sf(s)ds=2(1-M)c^2\sum_{j\ge0}
                 \frac{c^j}{(2j+3)(2j+4)}<M.
$$
Dominated monotone convergence for each $`0<s<1`$ gives a fixed point $`w`$ between zero and $`f`$. Write $`\mathcal Lw=s(1-s)(w-Tw)`$. Where $`w>0`$ we have $`\mathcal Lw=h`$; elsewhere $`\mathcal Lw\ge h`$. Thus the short-square response $`s+\mathcal Lw`$ is at least $`\sqrt{s/2}`$, while its cost is
$$
 J(w)=1+\int w\mathcal Lw\le1+\int f h_+ .
$$
With $`s=v^2/2`$ in this last upper integral,
$$
 \int f h_+=\frac12\sum_{j\ge0}2^{-j}
       \left(\frac1{(2j+2)(2j+3)}
                   -\frac{1-M}{(2j+3)(2j+4)}\right).
$$
Both bounds, including the tail, can be checked rationally:
~~~python
from fractions import Fraction as Q
M=Q(7,100)
c=1/(2*(1-M)**2)
n=28
moment=sum(c**j/((2*j+3)*(2*j+4)) for j in range(n))+c**n/(1-c)
assert 2*(1-M)*c*c*moment<M
cost=sum(Q(1,2)**j*(Q(1,(2*j+2)*(2*j+3))
                     -(1-M)/((2*j+3)*(2*j+4))) for j in range(n))
cost+=Q(1,2)**n/(1-Q(1,2))
assert 4*(1+cost/2)<Q('4.20221')
~~~
For use in the short-square theorem cut $`w`$ off below $`\eta`$. The response only increases on $`s\ge\eta`$, and the cost converges by domination. The bounded function on each truncated interval has the needed piecewise-continuous approximation: the integral operator is continuous locally on $`(0,1)`$ and the fixed point is its positive part plus the continuous $`g`$. Thus the majorization of a prime or a semiprime of fixed positive least angle applies exactly as in the original price, before taking the cutoff limits. Let the root cutoff tend up to $`1/4`$, and remove the angle floors only with the same absolute face and rank bounds as there. This proves (1).

## A signed mixed consequence

In the [clipped notation](direct-goldbach-high-rank-negative-clipping.md) write $`C_6=\min((-E)_+,.43)1_{\mathrm{rank}\ 6}`$; this is the **remaining** negative six-prime block, not the clipped-off excess. The compact linear transfer gives
$$
\begin{split}
 [C_6,X_\tau-(Y_\tau-E_2)]
 &= [C_6,P+E_2]-2d(C_6)+o(1)\\
 &\le 2.20221\,d(C_6)+o(1).
\end{split}
$$
The first equality uses $`X_\tau-Y_\tau+E_2=E_2-E`$ on the actual rows. It is a signed combination of the paired high even ranks, not a bound obtained by taking the absolute value of each of its two terms. The same improved price also applies to $`[E_2,C_6]\le4.20221d(C_6)-[P,C_6]+o(1)`$.

For this identical source the previous price is larger by $`\pi+97/90-4.20221`$. The [certified negative rank-six sector](rank-four-mixed-elimination-goldbach-criterion.md#one-cannot-remove-the-whole-negative-rank-six-block-and-keep-that-margin) and the [clipping cost](direct-goldbach-high-rank-negative-clipping.md#directed-angular-cost-of-clipping) give $`d(C_6)>.02587-.000009412>.02586`$. Thus the numerical upper-price expression is tightened by more than $`.000443`$ on this retained block. This compares bounds for the same true quantity; it is not a new positive credit to subtract from the unknown full clipped correlation, and proves no pointwise lower bound for $`g`$.
