# A pointwise upper price for a prime or weighted semiprime arm

Use the symmetrized half-line normalization in the [direct 1+1 criterion](rank-four-mixed-elimination-goldbach-criterion.md). Let $`E_2=2t`$ on squarefree semiprimes with smaller angle $`t`$, and zero elsewhere. For each fixed nonnegative compact angular source $`X`$ one has the **pointwise** inequality, in either orientation and hence in the symmetric bracket,
$$
                   [P+E_2,X]\le
                      \left(\pi+\frac{97}{90}\right)d(X)+o(1).
 \tag{1}
$$
It follows from the [nonradial short-square construction](nonradial-short-selberg-square.md) with ordinary product Bombieri–Vinogradov. There is no independent-distribution assumption and no GRH input. The inequality is useful for pricing a mixed term; it does not give a lower bound for the prime-pair count.

## A root that covers the two low ranks

Use the sieve root at level $`N^a`$, for fixed $`a<1/4`$, with the diagonal function of the short-square construction obtained from
$$
                    w(s)=\frac{s^{-1/2}-1}{\sqrt2}.
$$
To stay within the bounded coefficient calculation, first keep $`w`$ only on $`s\ge\eta>0`$ and use zero below $`\eta`$. The construction and its integral identities apply to this bounded piecewise continuous function, either by its uniform coefficient calculation with the point value isolated or by monotone box approximation. The response for an untruncated prime variable is
$$
 \begin{split}
 U(s)&=s+s(1-s)w(s)
                     -\int_0^1\min(st,(1-s)(1-t))w(t)\,dt\\
     &=s+\frac{1-s}{\sqrt2}
             \left(\sqrt s-\frac s2-\frac43(1-\sqrt{1-s})\right)
       \ge\sqrt{s/2}.
 \end{split}
$$
The last inequality reduces, after dividing the difference by $`s/\sqrt2`$ at $`s>0`$, to
$$
        \sqrt s+\frac{1-s}{2}
            +\frac{4(1-s)}{3(1+\sqrt{1-s})}\le\sqrt2 .
$$
Here is a directed check for all $`s\in[0,1]`$. On every grid interval use its right endpoint for the first increasing term and its left endpoint for the two decreasing terms. The square roots are bounded by integer square roots in the correct directions.
~~~python
from math import isqrt
n,F=2048,10**10
def ceildiv(a,b):
    return (a+b-1)//b
m=10*F
for j in range(n):
    uppers=(
        isqrt((j+1)*F*F//n)+1
        +ceildiv((n-j)*F,2*n)
        +ceildiv(4*(n-j)*F*F,3*n*(F+isqrt((n-j)*F*F//n)))
    )
    m=min(m,isqrt(2*F*F)-uppers)
assert m==22926235
~~~
For each $`s\ge\eta`$ the truncated response is at least the untruncated one: its point value is unchanged and the nonnegative subtracted integral only decreases.

On an actual prime the root has value $`1+o(1)`$. On a central semiprime there is at most one divisor prime below $`N^a`$, since $`a<1/4`$. If there is none its value is again $`1+o(1)`$. If there is one, $`s=\log_{N^a}p`$ and $`t=\log_m p\le s/4`$ for sufficiently large targets with fixed $`a<1/4`$ on the central range. Hence its square is at least $`s/2+o(1)\ge2t+o(1)`$, for semiprimes with a fixed positive least-angle floor, choosing $`\eta`$ below that floor divided by $`a`$. The support of the two ranks paired against the compact source has bounded normalized mass at that fixed floor (an ordinary upper rough sieve suffices), so the uniform pointwise error is harmless. Outside these ranks the comparison needs only nonnegativity of the square.

For clarity, (1) can first be read with a fixed least angle on the semiprime arm. The floor can be removed using the compact-source absolute linear transfer estimates on that arm; for applications with $`X\le |E|`$ it follows directly from the bilateral face bound, since $`P,E_2\le |A|`$. The same bilateral bound and the rank tail also allow such nonnegative sources $`X`$ as limits of compact sources. No assertion is made about an arbitrary unbounded source.

## The price

With $`b(s,t)=\min(st,(1-s)(1-t))`$, the diagonal factor of the square is
$$
 J(w)=1+\int_0^1s(1-s)w(s)^2ds
             -\int_{[0,1]^2}b(s,t)w(s)w(t)\,ds\,dt .
$$
The diagonal single integral is $`1/15`$. Since $`b(s,t)=st-(s+t-1)_+`$, the first part of the double integral equals $`(\int sw(s)ds)^2=1/72`$. The other part equals $`\pi/4-47/60`$: on $`s+t>1`$ the integrals of $`(s+t-1)s^{-1/2}t^{-1/2}`$, $`(s+t-1)s^{-1/2}`$, and $`s+t-1`$ are respectively $`\pi/2-4/3,\ 1/5,\ 1/6`$. The first of these also follows by subtracting the beta integral on $`s+t<1`$ from the full square integral. Consequently $`4J(w)=\pi+97/90`$. The truncated diagonal integrals converge by domination. The short-square price in the half-line normalization is $`J(w)/a`$ times the angular source mass. Letting $`a\uparrow1/4`$ and then allowing any fixed positive least-angle floor yields (1).

For example, in the [negative clipping criterion](direct-goldbach-high-rank-negative-clipping.md) at $`\tau=.43`$ let $`D_6=(-E-.43)_+1_{\mathrm{rank}\ 6}`$. Its certified angular mass is below $`.000009412`$. The actual fixed-target mixed payment therefore satisfies
$$
        0\le[E_2,D_6]\le[P+E_2,D_6]
           <.0000398+o(1).
$$
The same price applies with the whole clipped-off block as source, with its own (larger) mass. This bounds the interaction with the **clipped-off** block, not the entire remaining negative arm. It is not a separate gain to add to the clipping identity and does not close the remaining signed difference.
