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

Sum this over $b\asymp B$ with $f\mid b$, bounding the count by $O(B/f)$, and insert $F\ll N^\kappa MBh/N$. For fixed $e,f,h$ the result is
~~~math
  \ll N^{\kappa+o(1)}\frac{N}{r e f h}(B+D).
~~~
For the joint sum in the row, Cauchy–Schwarz over the two short labels, $h\mid N$ and the frequency blocks costs at most $N^{2\sigma+o(1)}$ when both short label cutoffs are $N^\sigma$ or less. The resulting sums over $e,f,h$ use their displayed harmonic weights. Since $D\ll M/r$, after summing over all actual $r\asymp R$ the bound is
~~~math
     \ll N^{1+2\sigma+\kappa+o(1)}(RB+M)=o(H^2)
~~~
on choosing $2\sigma+\kappa<\delta$. The argument is uniform for fixed dyadic-box margins and applies to the sum over blocks by Cauchy–Schwarz with log-power loss. It does not require the completed box to be in the [full Kloosterman cancellation polygon](balanced-type-ii-square-root-kloosterman-boxes.md).

The remaining square contains the cross terms $b\ne b'$. The exact same-modulus Parseval step above gives no sign or upper bound for them. In particular this diagonal estimate cannot be used as a bound for the row square.

## Distinct moduli with very large common divisors

The same diagonal bound also allows deletion of some genuinely unequal-modulus cross terms. Suppose $b,b'\asymp B$ and $(b,b')>BN^{-\eta}$. For a given $b$, the number of $b'$ related to it in this way is at most
~~~math
  \sum_{\substack{g\mid b\\g>BN^{-\eta}}}O(B/g+1)
                      \ll N^{\eta+o(1)}.
~~~
On this symmetric graph, $2|Z_{r,b}Z_{r,b'}|\le |Z_{r,b}|^2+|Z_{r,b'}|^2$ makes the absolute cross cost at most $N^{\eta+o(1)}\sum_b|Z_{r,b}|^2$. The result above therefore removes all such unequal pairs if $\eta+2\sigma+\kappa<\delta$ (with fixed slack). The same degree argument removes pairs with $|b-b'|\le N^\eta$. No cancellation is being assumed in these restricted cross terms; rather their absolute contribution vanishes by the power saving in the individual modulus block.

There is also a reciprocal version for the first completed modulus. Fix $a=rde$ and use reciprocity, on $b=uf$, to write the oscillation as $e(-n(N/h)\overline{uf}/a)$ times the smooth factor $e(nN/(hab))$. On the Fourier scale $F\ll N^\kappa MBh/N$ its scaled derivatives cost at most a fixed small power $N^{C\kappa}$. Parseval modulo $a$ now gives $a(1+U/a)U$ in place of $b(1+D/b)D$, where $U\asymp B/f$. For fixed $r,e$ there are $O(M/(re))$ available $a$, so summing the square in the same manner yields
~~~math
  \sum_r r\sum_a |Z_{r,a}|^2
      \ll N^{1+2\sigma+C'\kappa+o(1)}(RM+RB).
~~~
It is negligible in boxes with both $RM,RB\le N^{1-\delta}$. This deals with terms sharing $a$, even if their $b$ are different. As before, pairs in which both completed moduli differ and do not satisfy a low-degree relation still need an actual signed estimate.
