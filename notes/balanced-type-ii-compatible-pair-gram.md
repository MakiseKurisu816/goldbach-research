# Moving Cauchy onto the compatible lattice pairs of one row

GPT and ZL · Research note

Above the first wall of the [shared-factor Gram estimate](balanced-type-ii-shared-factor-gram-spectral.md), one can avoid its growing diagonal price by postponing Cauchy until the literal least-prime congruence has been imposed. The resulting diagonal is at the critical scale, not below it. This is a change of the object to be estimated, not a deletion of these boxes.

## 1. Reopen the least-prime congruence

Use a genuine fixed prime row $r\asymp R$ and freeze a primitive index $h\mid N$. Put $\Theta=N/h$. In the [original lattice](balanced-type-ii-completed-nonzero-modes.md) a completed left modulus $r d'$ and a completed right modulus $b$ yield
~~~math
                   r d' u +bv=\Theta .
~~~
The variable on the other side can be divided by $h$ here because the original right modulus is prime to $N$: after substituting the left primitive divisor, the original right lattice variable is also divisible by $h$. Write $d'\asymp D$, $b\asymp B$, and $v\asymp V=N/(Bh)$. Use the original smooth weights on central support and keep the separate original unit restrictions. Before any Fourier-conductor projection the physical row is exactly a sum of the form
~~~math
 \sum_{\substack{b\asymp B,\ v\asymp V\\bv\equiv\Theta\pmod r}}
        \beta_b\sum_{\substack{d'\asymp D\\d'\mid(\Theta-bv)/r}}
             \alpha_{d'} W(r,d',b,v).
~~~
This same identity can be obtained from the reciprocal completed expression by writing $n=d'\ell+m$, completing the $\ell$ sum back to the original residue modulo $r$, and then using the finite $m$ sum. For comparison with the nonzero block, the original explicit zero mode is subtracted, not identified with a new zero mode.

On the first-wall-failing side with strict $RBh>N$, the scale $V$ is below $R$; also $B$ is above $R$ on these balanced boxes. For each $b$ there is at most one compatible $v$ in a fixed dyadic support, up to a harmless constant. More quantitatively, fixing $v$ first gives a single residue of $b$ modulo $r$, hence
~~~math
      \#\{(b,v):bv\equiv\Theta\pmod r\}\ll BV/R .
~~~
Here $\Theta$ is a unit modulo the genuine row prime. Consequently Cauchy can be taken on this support with its count $BV/R=N/(Rh)$ (up to divisor and log factors), rather than the full $B$. The improvement in that scalar is the power $RBh/N=F/D$ at the natural frequency.

Opening the resulting square leaves the single exact CRT condition
~~~math
              bv\equiv\Theta\pmod{r\,\operatorname{lcm}(d'_1,d'_2)}
~~~
when $d'_i$ are below $r$ as in the balanced configurations in view. The diagonal on literal $d'_1=d'_2$ now has the critical scale $(BV/R)^2$ per row, up to logs: its first-moment scale is $BV/R$ after summing the diagonal densities $1/d'$. The actual lattice count gives the same upper scale directly by divisor multiplicity at each compatible pair. The unresolved part includes the CRT off-diagonal with a genuine oscillatory $v$ variable.

## 2. Why the new principal term alone does not yield a saving

Take the genuine smooth logarithm branches, or any separated smooth component with nonnegative $b,v$ majorants and actual $\mu(d')$ coefficients. Complete in $b$ at fixed $v$. The zero $b$-frequency kernel on $d'_1,d'_2$ is proportional to
~~~math
   \frac{1}{\operatorname{lcm}(d'_1,d'_2)}
         1_{(v,d'_1d'_2)=1}
~~~
when $(v,r)=1$ and the frozen moduli are units at the target. This is positive semidefinite even before averaging $v$. Indeed, with $g(d)=1/d$,
~~~math
 g(\operatorname{lcm}(d_1,d_2))
  =g(d_1)g(d_2)\sum_{j\mid(d_1,d_2)}\varphi(j),
~~~
and the unit mask factors into one factor on each argument. In a strict dyad the term $j=d$ has no other eligible multiple of $d$; for true prime $d$ it gives a diagonal amount comparable to $|\mu(d)|^2/d$ whenever $(v,d)=1$. Summing through the interior prime labels and smooth $v$ range gives a lower bound at the critical scale up to logarithms. Thus cancellation of the genuine Möbius coefficients across different $d'$ alone cannot force a power saving of this zero term. Alternatively, averaging the $v$ units first replaces $g(d)$ by $\varphi(d)/d^2$; positivity follows in the same way from the positive divisor expansion of its reciprocal.

This reorganization removes the power growth of the old Cauchy diagonal in the strict regime $RBh>N$, but it does not prove the desired power saving. Cancellation across the new Fourier terms or retaining information from the opposite signed coefficients before applying Cauchy is still required. The conclusion concerns the chosen Cauchy majorants and does not lower-bound the true centered arithmetic variance.
