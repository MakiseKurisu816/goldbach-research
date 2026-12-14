# A level-by-level estimate retaining both oscillations

We strengthen [PC, the preserved-congruence lift](preserved-congruence-lift.md). The first change was to retain $`i\equiv j\bmod f`$ in the square. Here we also **retain the entire phase** $`e(m\overline t/f)`$ in the dual coefficient. This is possible by applying the spectral large sieve before summing the levels $`zt`$. The estimate uses the standard Kuznetsov formula and specifically the large-argument coefficient estimate of [Assing, Blomer and Li, (3.8)](https://arxiv.org/pdf/2005.13915#page=11), abbreviated ABL. We refer to [Lichtman, arXiv:2309.08522](https://arxiv.org/pdf/2309.08522) as L.

## 1. Range and earlier steps

Use the dyads, sequences, roughness and Siegel–Walfisz hypotheses and $`UV\asymp X`$ of PC §1. In particular $`\lambda_t`$ is supported on **primes** and the two modulus weights are $`\gamma_q\lambda_t`$, not arbitrary joint weights. Keep $`\vartheta=7/32`$; this is twice the Ramanujan exponent in ABL. For $`0<\kappa<10^{-4}`$ fixed and $`0<\epsilon<\kappa/10^4`$, the conclusion PC (2), with arbitrary inverse-log saving uniformly in $`0<|a|\le X`$, holds if

~~~math
 \begin{gathered}
 u=\log_X U,\quad s=\log_X S,\quad f_0=u+s-\tfrac12,\qquad
                 |\log_X(QS)-.5|\le\epsilon,\\
 .08<s<.14,\qquad 0<f_0,\qquad u<.5,\qquad
                 u/2+3s<\tfrac34-\tfrac{\vartheta}2=.640625,       \tag{1}\\
 \text{each strict inequality with slack at least }\kappa .
 \end{gathered}
~~~
There is no constraint $`u+s<.6`$. The entire interval from $`u=.45`$ to arbitrarily close to $`.5`$ is now available at $`s=1/8`$ with the stated slack convention.

Use PC §§2–3 through **(9)**. Those steps use $`U/Q\gg X^{\kappa-\epsilon}`$, $`QS(\log X)^5/V<1`$, and $`2F,2H<S`$ for

~~~math
 F=\lceil4U/Q\rceil,\qquad H=\lceil QS^2(\log X)^5/V\rceil.
~~~
All follow from (1); changing 4 by a fixed constant is harmless. The dispersion reduction is [L, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11); we allow $`0<|a|\le X^{1+\epsilon}`$ within the reduction. Thus it suffices to bound the nonzero frequencies in the expression (8) of PC, **including** $`t\mid i`$. In the notation of that note $`r,r',t`$ are primes in $`(S,2S]`$, $`z=rr'`$, $`(z,t)=1`$, $`(a,zt)=1`$, $`1\le h,h'\le H'\le H`$, $`\Delta=hr'-h'r\ne0`$. After Poisson the only remaining arithmetic condition on i is $`(i,z)=1`$. Write $`A=|a|`$.

## 2. Fixed level, arbitrary dual phases

Fix $`1\le f\le F`$ and $`z,t`$. Split $`|m|\asymp M,\ |\Delta|\asymp D'`$ and their signs, where $`M\ll X^\epsilon fS`$ and $`D'\ll HS`$. We include the unit dyad, using the equivalent left-closed unit interval or separating the single term when needed. Changing the signs of both arguments if necessary, write the Kloosterman sum as $`S_K(m\bar z,\pm A n;it)`$ with $`m,n>0`$. Factor $`1/(fS)`$ out of (8). The resulting coefficients are

~~~math
 \alpha^*_{m,t}=e(\pm m b_{f,t}/f),\qquad
 b_{n,z,t}=\sum_{\substack{rr'=z\\hr'-h'r=\pm n}}\lambda'_r
                                  \overline{\lambda'_{r'}},
~~~
including all indicated restrictions. The signs are chosen according to the dyad. Hence $`\sum_m|\alpha^*_{m,t}|^2\ll M`$ for **every** t. There is no split into classes of m. The smooth weight is

~~~math
                 \psi(i/U)\frac{US}{it}
                     \widehat\psi\left(\frac{\pm mU}{fit}\right).
~~~
Its scaled derivatives are bounded to every fixed order uniformly, since $`y^j\widehat\psi^{(j)}(y)`$ is bounded.

For this pair $`z,t`$ use the cusps $`\infty,1/t`$ at level $`W=zt`$, trivial character. The modulus is $`\gamma=it\sqrt z`$ with $`(i,z)=1`$, **not** $`(i,t)=1`$. Use [Drappeau, Lemma 4.3, p. 10](https://arxiv.org/pdf/1504.05549#page=10), with $`r=z,s=t,q_0=1`$ and the displayed scaling matrices there. As in [L, p. 43](https://arxiv.org/pdf/2309.08522#page=43) the cusp Kloosterman sum is

~~~math
 S_{\infty,1/t}(m,\pm A n;\gamma)=
            e(\pm A n\,\overline t/z)\,S_K(m\bar z,\pm A n;it).
~~~
Absorb the inverse unit phase in b; there is no change to any norm. The cusps are inequivalent because $`z>1`$. We apply the trace formula directly, not a global statement with another coprimality condition.

Put

~~~math
             Z=\frac{Ut\sqrt z}{4\pi\sqrt{A M D'}},\qquad
             Y=1/Z\ll X^{2\epsilon}
~~~
for large X; the upper bound follows from $`FH\asymp (U^2S^2/X)(\log X)^5`$ up to bounded factors. For the Kuznetsov weights pull out $`Ut\sqrt z/\gamma`$, introducing the variable $`w=4\pi\sqrt{A mn}/\gamma`$. The remaining weight is a smooth function of $`m/M,n/D',wZ`$ on a fixed compact range away from zero: substitute
$`i/U=\sqrt{(m/M)(n/D')}/(wZ)`$. Extend by smooth cutoffs equal to 1 on the m,n dyads and expand in the logarithms of the first two variables by Fourier inversion. All derivatives in $`wZ`$ of the transformed functions decay faster than any inverse power of the two Fourier parameters by integration by parts. Thus at summable cost one obtains factors of modulus one in m,n and smooth test functions supported on $`w\asymp Y`$, with derivatives $`\ll_j Y^{-j}`$. A fixed finite partition into overlapping dyadic supports is allowed. This step leaves the t-dependent phase in $`\alpha^*`$.

## 3. The spectral inequality and the order of the norms

For each fixed z,t define

~~~math
   B_{z,t}^{\,2}=\sum_{\substack{d\mid A^\infty\\ d\le 2D'}}
                 d^\vartheta\|\widetilde b_{d,z,t}\|_2^2,\qquad
   \|\widetilde b_{d,z,t}\|_2^2=\sum_{D'<n\le2D',\ d\mid n}|b_{n,z,t}|^2.       \tag{2}
~~~
Here and below a dyad can equally be cut short. This is a **separate** coefficient vector for every $`z,t,d`$; no common vector affording a saving on each individual level is assumed. Neither the cusp phase nor the Fourier factors change (2).

The spectral large sieve for m at infinity gives a bound
$`X^{o(1)}(K^2+M/W)M`$ for each spectral squared sum up to $`K\ge2`$, in the normalization of [L, Theorems 8.1–8.2](https://arxiv.org/pdf/2309.08522#page=33). Here $`X^{o(1)}`$ in spectral estimates means any fixed arbitrarily small power with its corresponding constant. On n at $`1/t`$ use [ABL (3.1)–(3.2)](https://arxiv.org/pdf/2005.13915#page=8), [Lemma 3.2 and (3.7)](https://arxiv.org/pdf/2005.13915#page=10), and in particular [(3.8)](https://arxiv.org/pdf/2005.13915#page=11). The level there is $`Q=zt`$, $`r=z,s=t,q_0=Q''=1`$; $`(A,Q)=1`$, and $`2\theta_{\rm ABL}=\vartheta`$. The trace formula directly in the ABL convention is [Drappeau, Lemma 4.5, (4.13)–(4.19)](https://arxiv.org/pdf/1504.05549#page=12), with weight parameter zero. The ABL sums use the coefficients at $`\pm An`$ with their $`\sqrt{An}`$ normalization (or the holomorphic normalization), exactly those paired in Kuznetsov. For a holomorphic form or Eisenstein series the same upper bound suffices. In (3.7) the restriction at d has coefficients bounded by $`|b_{dn',z,t}|`$ for the corresponding $`n'`$; $`K`$ of **that formula** equals 1, not the spectral height. Hence the second squared sum is bounded by

~~~math
 X^{o(1)} A^\vartheta
     \sum_{d\mid A^\infty,\ d\le2D'}
     d^\vartheta\left(K^2+\frac{D'}{dW}\right)
             \|\widetilde b_{d,z,t}\|_2^2.
~~~
We have $`M,D'\ll S^3\asymp W`$. Both factors in parentheses are therefore $`O(K^2)`$.

In [L, Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=34), the regular transforms for these tests are $`O(1+|\log Y|)`$ and for $`|\kappa_{\rm sp}|\asymp K>X^{3\epsilon}`$ they are $`O(K^{-5/2}+YK^{-3})`$. The latter bound suffices after multiplying by $`K^2`$ on dyads. The low holomorphic orders are bounded as well, and those exceeding $`X^{3\epsilon}`$ decay rapidly by the Bessel series since $`Y\ll X^{2\epsilon}`$. The imaginary spectral parameters satisfy $`2|\Im\kappa_{\rm sp}|\le\vartheta`$, so the exceptional transforms are $`\ll X^{o(1)}(1+Z^\vartheta)`$. These statements cover both signs, with holomorphic terms needed only for the same sign. Applying Cauchy to each paired spectral sum and using the preceding two inequalities proves the following bound on the original weighted i,m,n sum at fixed z,t, **before** the factor $`1/(fS)`$:

~~~math
         \ll X^{6\epsilon+o(1)} U S^2
            (1+Z^\vartheta)A^{\vartheta/2}\sqrt M\,B_{z,t}.          \tag{3}
~~~
Indeed $`Ut\sqrt z\asymp US^2`$ is the factor restored from the trace formula; the cutoff at $`X^{3\epsilon}`$ costs at most $`X^{6\epsilon}`$. The large spectral heights are summed dyadically. No averaging over levels has yet been used.

## 4. A dyad-sensitive aggregate, not a pointwise density claim

For every $`d\mid A^\infty`$,

~~~math
   \sum_{z,t}\|\widetilde b_{d,z,t}\|_2^2
         \ll X^{o(1)}\frac{S^3 H^2}{d}\frac{D'}{HS}.                 \tag{4}
~~~
To see this for $`r\ne r'`$, at fixed $`z,t,n`$ there are at most two orders of the primes and at most one pair of h's in each order: a difference would require $`r`$ to divide $`h_1-h_2`$ and $`H<S`$. Thus the squared count is bounded by twice the count. **After summing z** enumerate $`v=hr'`$ and $`v'=h'r`$: $`v\ll HS`$ and for each v there are $`O(D'/d)`$ possible nonzero differences $`v-v'`$ of size $`\asymp D'`$ divisible by d. Each such pair admits at most $`X^{o(1)}`$ factorizations, each determining its z. There are at most $`O(S)`$ choices of t. This gives $`X^{o(1)}S^2 H D'/d`$. We did not separately count $`O(S^2)`$ levels z after this enumeration.

For $`r=r'`$ one has $`(r,d)=1`$ and $`0<|h-h'|\ll D'/S`$, a multiple of d. This gives $`O(H D'/(Sd))`$ pairs per $`r,t`$ before squaring, with multiplicity at most H at fixed $`r,t,n`$. The result is $`O(S H^2 D'/d)`$, bounded by (4) since $`H<S`$. Square and nonsquare z are disjoint. In both counts the lack of a $`+1`$ in the number of differences is justified by **excluding zero**. Thus the factor $`D'/(HS)`$ holds on the full aggregate even for very short dyads, independently of any variation of $`\widetilde b`$ across the levels.

For $`A\le X^{1+\epsilon}`$,
$`\sum_{d\mid A^\infty}d^{\vartheta-1}\ll X^{o(1)}`$ by the Euler product over primes dividing A (for example bound them below by the successive integers). Therefore (2), (4) and Cauchy give

~~~math
       \sum_{z,t}B_{z,t}
         \ll X^{o(1)} S^3 H\sqrt{D'/(HS)}.                          \tag{5}
~~~
The only remaining count of levels is the square-root factor $`O(S^{3/2})`$ here. The factor containing Z in (3) is bounded uniformly in z,t by replacing $`t\sqrt z`$ with $`O(S^2)`$.

## 5. Final exponent

Combining (3)–(5), use

~~~math
 (1+Z^\vartheta)A^{\vartheta/2}\sqrt{M D'/(HS)}
           \ll X^{\vartheta/2+2\epsilon+o(1)}\sqrt{F S}.              \tag{6}
~~~
For the 1 term take $`A\le X^{1+\epsilon}, M\ll X^\epsilon F S,D'\ll HS`$. For the other term the A powers cancel exactly; what remains is
$`(US^2)^\vartheta(MD')^{(1-\vartheta)/2}/\sqrt{HS}`$. It increases with $`MD'`$, and $`FH\asymp (U^2S^2/X)(\log X)^5`$, giving (6). This check is why the dyad saving in (4) is needed.

Sum the $`1/(fS)`$ and the dyads. In PC (6) the entire nonzero dual part with $`\Delta\ne0`$ is bounded by

~~~math
       \mathcal W_{\rm sp}
         \ll X^{\vartheta/2+8\epsilon+o(1)} U S^{9/2} H\sqrt F .     \tag{7}
~~~
Relative to $`U^2S^3`$ its exponent is at most
$`u/2+3s-3/4+\vartheta/2+12\epsilon+o(1)`$.
The two previous bounds PC (7), (9) respectively give exponents at most
$`u-.5+2\epsilon`$ and $`u+2s-1+4\epsilon+o(1)`$. There is no PC (10) error: the cusp identity above already treats all i coprime to z. Each error saves at least $`\kappa/2`$ for sufficiently large X. The factor $`X^{2\epsilon+o(1)}`$ in PC (5) still leaves a power saving over $`U^2/Q`$, proving the assertion by L, Proposition 4.5.

The gain over the separated-residue version is a factor $`\sqrt F`$ in the bound on the second moment, not an independent positive term in a reflection sum.

