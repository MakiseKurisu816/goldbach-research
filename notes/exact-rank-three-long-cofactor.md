# Exact rank-three residual projector and its long-cofactor obstacle

GPT and ZL · Research note

Use the fixed-target normalization in the rough-pair comparison, with $`a=2/15`$, $`P`$ the prime arm, and $`S_3`$ the squarefree rank-three part of the $`N^a`$-rough arm. The existing short-histogram tests cannot force $`[P,S_3]>.132`$. Here is an exact alternative signed reduction and a concrete analytic remainder it requires.

For $`n>1`$ squarefree, write $`\ell=\log n`$, and $`\Lambda_j(n)=\sum_{d\mid n}\mu(d)\log^j(n/d)`$. Finite differences give
```math
\Lambda_3(n)-\tfrac32\ell\Lambda_2(n)+\tfrac12\ell^2\Lambda_1(n)
 =6\,1_{\omega(n)=3}\prod_{p\mid n}\log p.
```
Indeed the combination cancels exactly on ranks 1 and 2, and all three $`\Lambda_j`$ vanish on higher ranks $`>3`$. Dividing by $`\ell^3`$, its divisor kernel is $`k(z)=z(1-z)(z-\tfrac12)`$. This reverses sign under $`z\mapsto1-z`$; pairing complementary divisors therefore gives the exact expression
```math
6\,1_{\omega(n)=3}\prod_{p\mid n}\frac{\log p}{\log n}
 = (1-\mu(n))\sum_{\substack{d\mid n\\ d\le\sqrt n}}\mu(d)\,
       k\!\left(\frac{\log d}{\log n}\right).
```
The $`d=1`$ and equal-size midpoint terms have zero kernel. The weighted positive target is bounded above by $`(2/9)1_{S_3}`$ on the actual rough rows, so a weighted lower larger than $`.029333\ldots`$ would exceed the unweighted threshold $`.132`$.

This carries no artificial prime term. The obstacle is a genuine prime-correlated long-cofactor sum. On writing $`n=dv`$ on the same rows, $`\mu(n)\mu(d)=\mu(v)`$ exactly. Thus the missing signed half is, with the same radial/logarithmic weights as the bracket,
```math
\sum_{\substack{dv\asymp N,\ d\le v\\ (d,v)=1,\ P^-(dv)>N^a}}
       1_{\mathrm{prime}}(N-dv)\,\mu(v)\,
       k\!\left(\frac{\log d}{\log(dv)}\right).
```
The short factor has no Möbius sign and uses at most three genuine prime slots since $`4a>1/2`$. The long factor is in exponents $`[1/2,1-a]`$, and carries all the parity sign. Ordinary BV modulo $`d`$ does not give a prime-weighted estimate with this Möbius coefficient on the long progression variable. It must not be replaced by a zero main term merely by PNT or an unsigned rough-cofactor asymptotic. The other, short-signed half also retains the actual rough mask; it is not an unrestricted single-modulus sum.

A one-sided positivity shortcut fails even before dispersion. Deleting the single-prime part of the short kernel kills all rank-two contributions but leaves the pair-minus-triple kernel $`<0`$ on rank four as well as on left-unbalanced rank three. The genuine rank-four profile $`(.14,.14,.14,.58)`$ gives $`3k(.28)-k(.42)=-.113568`$. It cannot be dropped from a lower bound on the desired sign. The exact algebra instead isolates where a genuine mixed cancellation would have to enter.


## Reference main term and an explicit signed gap

On the rank-three angular simplex the harmonic density is the reciprocal of the three factor angles. The projector's factor $6\prod t_i$ cancels it, while restricting to sorted angles divides the volume by $3!$. The one-arm reference density is therefore exactly $(1-3a)^2/2=.18$. The same [moving-target major-arc argument](liouville-rough-major-arc-main-term.md) applies because this is a bounded weight of a genuine exact-rank product; fixing all but its largest prime gives the required polylogarithmic equidistribution. Thus the normalized major-arc value of the arithmetic projector is $.18$ in the ordered arc limit. No small signed minor estimate is supplied by the identity.

The [mesh-40 model](mesh40-prime-rank-and-liouville-tests.md) gives less than $(2/9)\cdot .13157<.02924$ for this nonnegative weighted count. A genuine minor-arc **lower** greater than $-.15066$ would put the full projector above $(2/9)\cdot .132$ and rule out this particular law. It would not by itself establish Goldbach. Unlike the full $\Phi$ proof criterion, this test has no actual prime-pair term hidden in its weight.
