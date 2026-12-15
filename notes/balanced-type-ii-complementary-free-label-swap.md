# A complementary free-label swap across the first Gram wall

GPT and ZL · Research note

The first Gram wall is about the choice of completed modulus, not an intrinsic size condition on the original lattice. On some expanded boxes one can interchange the smooth expansion label on the right with the original smooth right free variable **before** completing. This can put the same centered lattice into the spectral Gram region even when its original modulus was outside that region. The original and swapped zero modes agree up to a power saving after summing the smooth label.

## 1. Exact swap and zero-mode match

In the [primitive lattice](balanced-type-ii-completed-nonzero-modes.md), open the signed right factor by the [exact order-two Möbius expansion](balanced-type-ii-smooth-atom-weil-completion.md). Write one factor box as
~~~math
              A j'+c Q y=N,\qquad A=rde,\qquad c=u_1u_2f.
~~~
Here $Q$ is the free smooth expansion label, $y$ the original right smooth free variable, and the signed labels $u_1,u_2$ (as well as $f$) are retained with their original weights. The original completed modulus on the right is $cQ$. The exchanged representation takes the completed modulus to be $b'=cy$ and the free variable to be $Q$. Any sign on the actual row prime $r$ is left in place. Smooth weights on the original dyadic variables and central radial support remain smooth in the new presentation; logarithms of $y$ are now label weights and may be separated. Grouping $cy$ only introduces divisor-bounded multiplicity.

Perform the swap on the primitive lattice **before** inclusion-exclusion over the primitive index $h$. In the true primitive lattice $(A,N)=1$ and $(j',N)=1$. Thus $N-Aj'$ is a unit at both $N$ and $A$, so both $Q,y$ separately are units at $AN$. One can enforce the unit restriction on the chosen completed label and leave the other variable free, in either representation. After the swap, apply the same inclusion-exclusion on $j'$ as before. All operations are on the actual lattice; they do not exchange selective post-completion projections.

For the zero mode at fixed $h,A,c,w=A j'$, the radial coordinate $w$ can be held fixed and $Qy=(N-w)/c$. Apart from the same frozen factors and $1/(A c h)$, in the old representation one has a smooth harmonic sum in $Q$ with $(Q,AN)=1$; the exchanged representation has the corresponding harmonic sum in $y$ with $(y,AN)=1$. In either sum the density of the unit mask is $\varphi(AN)/(AN)$, by divisor inclusion-exclusion. The continuous integrals agree exactly by
~~~math
                 Qy=(N-w)/c,\qquad \frac{dQ}{Q}=-\frac{dy}{y}.
~~~
On dyads where both $Q,y$ have polynomial length, the error in each harmonic sum is $N^{o(1)}/\min(Q,y)$ with a fixed-power reserve, by scaled partial summation. The other label sums are harmonic and the radial integral has length $O(N)$, so the total zero-mode discrepancy in a given row is power-small relative to $N/r$. This argument uses the actual paired radial weight in both expressions, including any dependence on $Q,y$; it does not equate unweighted surrogate main terms. Thus cancellation for the swapped nonzero block transfers to the original nonzero block.

## 2. A strict example at symmetric original moduli

Take original exponents $\log_N A=\log_N(cQ)=.600$, and take the least prime exponent $x=.407$. On the right open $u$ with two signed factors of exponents $.075,.075$ and smooth factor $Q$ of exponent $.450$; take $e=f=1$. The old right free variable has exponent $.400$. Therefore the swapped completed modulus $cy$ has exponent $.550$.

The original shared-factor Gram first wall fails, since $.407+.600=1.007$. Direct one-atom completion would need $Q$ exponent greater than $.500$. Even exposing the entire possible left factor as a free atom (at most exponent $.193$) would leave complementary frozen product at exponent at least $1.200-.450-.193=.557$, so the two-sided short-product switch does not apply to this choice.

In the new shape the [original spectral Gram inequalities](balanced-type-ii-shared-factor-gram-spectral.md) hold strictly:
~~~math
       x+b'=.957,\qquad a+2b'=1.700,\qquad
       2a+b'/2-1-3x/2+7/64=-.026125.
~~~
All long variables are polynomial and the original central cutoffs can be kept with spare powers. Thus the actual swapped box is negligible in the weighted centered variance, uniformly for fixed even targets, and so is the original nonzero box by the zero-mode match. The result leaves boxes where every exposed independent right free factor is too short for such a swap, and does not imply the full variance bound.
