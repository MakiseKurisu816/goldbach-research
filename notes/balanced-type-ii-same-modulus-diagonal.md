# Same-modulus spectral blocks in the high-product variance

GPT and ZL · Research note

There is a diagonal deletion **after** completing the genuinely centered balanced rows. The terms in the variance sharing the same second completed modulus $b=uf$ have negligible total on a range of higher-product boxes. This is not a bound on the terms with distinct moduli.

Use the [completed nonzero frequencies](balanced-type-ii-completed-nonzero-modes.md) with genuine least primes $r\asymp R$, dyadic completed moduli $a=rde\asymp M$, $b=uf\asymp B$, and the fixed target $N$. Suppose for a fixed $\delta>0$ that
~~~math
                 R B\le N^{1-\delta},\qquad M\le N^{1-\delta}.
~~~
In particular both $M$ and $B$ are bounded away from scale $N$. Choose the two short log-divisor cutoffs, the primitive-index cutoff $h\le N^\gamma$, and the Fourier slack $\kappa$ at sufficiently small positive powers compared to $\delta$. Then on the central support the free-variable lower cutoffs are automatic, so the radial Fourier weights are smooth. If $Z_{r,b}$ is the nonzero completed row sum for this particular $b$, including its admissible $e,f,h$, the diagonal deletion is
~~~math
              \sum_r r\sum_b |Z_{r,b}|^2=o(H^2).
~~~

To prove it, freeze $r,b,e,f,h$ and a frequency block $|n|\asymp F$. Use $D\asymp M/(r e)$ for the length scale of the Möbius variable $d$. The phase is $e(n(N/h)\overline{r e d}/b)$ with the multiplier $N/h$ a unit at $b$. The inverse map on the reduced classes of $d\bmod b$ is injective. Finite Parseval, grouping the $O(1+D/b)$ possible representatives of each class and using the divisor bounds on the coefficients, gives
~~~math
 \sum_{n\bmod b}\left|
       \sum_{d\asymp D} \alpha_d e(n(N/h)\overline{r e d}/b)
                  \right|^2
     \ll N^{o(1)} b(1+D/b)D.
~~~
Restrictions on $d$ to subintervals do not affect this bound. Partial summation in $d,n$ permits the smooth completion amplitude, with norm $O(N^{1+o(1)}/(MBh))$ on the normalized block. Any smooth logarithms from the construction are included in this estimate or split into their radial and label pieces. Frequencies $F>N^\kappa MBh/N$ contribute negligibly by rapid Fourier decay. For the retained frequencies $F/b\ll N^\kappa Mh/N=o(1)$, so a dyadic frequency interval breaks into at most a bounded number of residue blocks. Cauchy–Schwarz in $n$ gives the squared cost for fixed $r,b,e,f,h,F$:
~~~math
 \ll N^{o(1)}
     \left(\frac{N}{MBh}\right)^2 F b(1+D/b)D.
~~~
This also applies when the support of $d$ is narrowed by the box or product threshold.

Sum this over $b\asymp B$, bounding the count by $O(B)$, and insert $F\ll N^\kappa MBh/N$. For fixed $e,f,h$ the result is
~~~math
  \ll N^{\kappa+o(1)}\frac{N}{r e h}(B+D).
~~~
For the joint sum in the row, Cauchy–Schwarz over the two short labels, $h\mid N$ and the frequency blocks costs at most $N^{2\sigma+o(1)}$ when both short label cutoffs are $N^\sigma$ or less. This uses their harmonic weights after summation (one may also keep the additional divisor multiplicity when $f\mid b$). Since $D\ll M/r$, after summing over all actual $r\asymp R$ the bound is
~~~math
     \ll N^{1+2\sigma+\kappa+o(1)}(RB+M)=o(H^2)
~~~
on choosing $2\sigma+\kappa<\delta$. The argument is uniform for fixed dyadic-box margins and applies to the sum over blocks by Cauchy–Schwarz with log-power loss. It does not require the completed box to be in the [full Kloosterman cancellation polygon](balanced-type-ii-square-root-kloosterman-boxes.md).

The remaining square contains the cross terms $b\ne b'$. The exact same-modulus Parseval step above gives no sign or upper bound for them. In particular this diagonal estimate cannot be used as a bound for the row square.
