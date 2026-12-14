# Completing the two-high regular strip on the true terminal triple

**Inputs.** Use [TRH](regular-two-high-centre.md) (centre), [TRO](regular-two-high-outer.md) (outer range and geometry), and [TL](trilinear-variable-lift.md) (a common-residue trilinear estimate). All strip and bin conventions are those of TRH §§1–2, with $`N\to\infty`$ first at fixed small $`\eta`$, then $`\eta\downarrow0`$.

Let $`G_i=-2`$ on each refined bin of $`m=p_1p_2p_3\in J_+`$, $`p_1<p_2<p_3`$ primes with $`\gamma=.5-\log_Np_3>25/224`$, and zero otherwise. At $`n=N-m`$ retain the actual squarefree and $`Y`$-rough conditions on $`J_-`$. Count with sign $`\mu(f)`$ **all** occurrences

~~~math
        d=f r_xr_y\mid n,\quad D<d\le B,\quad
        b<x=\log_Nr_x<y=\log_Nr_y,\quad r_x,r_y\ {\rm prime},
         \qquad \log_N f<.5-2b ,
~~~
where $`b=(25/32+\inf I_i)/4-10\theta`$. Call the resulting coefficient $`E_i^{(2h)}(n)`$. As in TRH, f is exactly the part through $`N^b`$ and the two original angular exclusions hold automatically, since $`\log_N f<.054`$. Then

~~~math
 \boxed{\displaystyle
        \sum_i H^{-1}
          \left|\sum_{m+n=N}G_i(m)E_i^{(2h)}(n)\right|
                                \ll_{\rm ls} \eta^{.8}.}            \tag{1}
~~~
This is not a bound with absolute values inside the reflected sum or inside the occurrence count. The one-high regular part is still separate.

**Proof.** By TRH (3) and TRO §§1–2, at total normalized cost $`O_{\rm ls}(\delta+\eta^{.8})`$ it remains to treat TRO (4). Use its positive-part sieve brackets, with $`\tau=\theta/10^6`$ and auxiliary $`\log_N c\le\tau/10^6`$. By TRO §§3–4 only the progression discrepancies (5) there on the following elementary boxes still require a bound:

~~~math
                (1,2,1),\qquad(1,1,2),\qquad(1,2,2).
~~~
These are counts of non-tiny slots in the three original Heath-Brown blocks, not numbers of factors inside actual primes.

Choose either split block $`j\in\{2,3\}`$, and the smaller of its two non-tiny slots, of exponent r. Let k now denote the exponent of the **entire other block** among 2 and 3. By TRO (4) and the final paragraph of its geometric proof,

~~~math
 \begin{gathered}
   .5-x/2-6.1\theta< k< .389,\qquad
   .5-1.5x-12.2\theta\le r< .1945,\qquad x<.25-100\theta .
 \end{gathered}
~~~
In TL take K this entire block, L the single chosen slot, U their product and V all remaining elementary slots. At the box representatives, with $`o_\eta(1)`$ dyadic errors understood,

~~~math
 \begin{split}
  u=k+r &>1-2x-18.3\theta>.5+181\theta,\qquad u<.5835,\\
  2u-r&=2k+r<.9725,\\
  u+(1.5+1/32)r&<.5835+1.53125\cdot.1945
                             =.881328125<.890625 .
 \end{split}
~~~
Thus TL (1) holds with $`\kappa=\tau`$, $`\epsilon=\tau/20000`$ and $`X=N`$, since $`\delta=o(\tau)`$ and $`q=dc`$ is within $`\epsilon`$ of exponent $`1/2`$ eventually. The residue is exactly N. Unlike the preceding split-modulus estimate, TL needs no particular allocation of the prime factors of q.

All elementary slots retain roughness through $`z_0=N^{1/(\log\log N)^3}`$. The grouped coefficients are divisor-bounded after log normalization. The short convolution is Siegel–Walfisz in L (2.2) by fixing everything except the selected L slot of exponent $`>.11`$ and using [HB §3.2](terminal-hb-overshoot.md): remove its elementary roughness via the smooth divisor convolution, truncate by the reciprocal Rankin tail, and sum the other slots with fixed divisor and logarithmic costs. In particular no multiplicative clipping on the **joint** U product is needed in TL. Any grouped dyad restricts this last slot to an interval. For the modulus weights the split of $`dc`$ at Y is unique. On the fixed ordered prime boxes each d recovers all its slots, hence the modulus weights are bounded even before the divisor allowance in TL (2). All comparisons were frozen and the fixed-logarithmic-power errors and box counts are treated before the final selection of the saving, as in TRO §3.

Consequently every outstanding box discrepancy saves every log power, as required in TRO §4. Reassemble the original prime identities first and then the positive brackets. The principal terms have total signed normalized cost $`O_{\rm ls}(\delta)`$ by TRO §3, using the full bin and the unit-inclusive Dickman partial summation. Together with the stated initial costs this proves (1).

In particular the two actual signs exhibited in TRH §4 are covered only as part of a signed sum. No numerical lower bound for the remaining one-high term or the complete Goldbach expression is inferred.

