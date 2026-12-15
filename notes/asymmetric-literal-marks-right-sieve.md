# Two literal prime marks against an asymmetric sieve

GPT and ZL · Research note

On the true line $m+(N-m)=N$, two prescribed prime factors on one side admit a larger combined CRT modulus than the generic two-color transfer. The smaller side does not need a literal prime mark. The result controls a rank-at-most-four count in certain boxes, but does not yet separate primes from the other surviving ranks or improve the global Goldbach bound.

## Separated CRT estimate

Keep the notation and smooth radial weight of [the bilateral transfer](bilateral-dhr-finite-transfer.md). Write the long modulus as $B=qR$, with $q$ an independent genuine prime mark. The other long factor $R$ may itself be a second genuine prime mark. The short modulus $A$ has arbitrary divisor-bounded coefficients. Put $a=\log_N A$, $b=\log_N B$, $x=\log_N q$, $y=\log_N R$ in independently frozen dyads. All coefficient and coprimality restrictions are as in the [frequency–mark estimate](colored-dhr-six-depth-larger-range.md); there is no required literal prime inside $A$. For a right sieve omitting the prime divisors of $N$, $(A,N)=1$. A frozen unit-removal divisor of $N$ can be absorbed in the long root: divisibility of either arm by that divisor is the same condition. The very small fixed exponent reserve and the omitted tail are handled as in the bilateral transfer.

Poisson gives the exact CRT mean on coprime $(A,B)$ and nonzero frequencies of length $H\le N^{a+b-1+o(1)}$. Below $a+b=1$ by a fixed margin, rapid Fourier decay suffices. In the remaining dyads apply the same reciprocity, smooth log-Fourier separation and character second moment as in the frequency–mark estimate. That proof only requires an independent sum over $q$ in the long root: for each fixed $A$, place the reduced frequency and $q$ in one character second moment, and pair with the independent $R$. The resulting absolute relative factor before summing over $A$ and multiplying by the Poisson prefactor is
```math
N^{o(1)}\left(\frac{A}{HqR}+\frac1{Hq}+\frac1R+\frac{(A,N)}A\right)^{1/2}.
```

After the prefactor the factor is multiplied by $NH$. Consequently the four exponents **relative to $N$**, in this order and for $(A,N)=1$, are at most
```math
a-\tfrac12,\qquad \tfrac12(a+y-1),\qquad
a+x+\tfrac y2-1,\qquad \tfrac a2+b-1 .
```

Here each term is increasing in $H$, so its maximal nonnegligible length can be used even when the original cutoff is subdyadic. A strict margin in all four inequalities gives an $O(N^{1-\delta})$ sum of discrepancies, for some fixed $\delta>0$, uniformly in the even target. The prime marks are summed, not fixed at individual prime values.

Two useful ranges:

* Around the angles $(x,y)=(.300,.326)$, one can take short level $a\le .49$. At the centers the four relative exponents are at most $-.010$, $-.092$, $-.047$, $-.129$. Small fixed boxes preserve the strict inequalities; hence the combined upper modulus exponent can be around **1.116**.
* Uniformly for two literal angles $1/4\le x\le y\le3/8$ and $5/8<b\le3/4$, one can take short level $a\le .42$. The four relative exponents are at most $-.08$, $-.1025$, $-.0175$, $-.04$ respectively. For the third, use $y\ge b/2$. Arbitrarily small fixed reserves accommodate the dyadic endpoints and logarithmic separation.

These are asymmetric ranges, not a new generic level for a jointly sifted product. For example the first range allows a right-only dimension-one sieve at cutoff $.24$; the second allows cutoff $.205$. Each has $a/\text{cutoff}>2$. The corresponding lower sieve main term is positive, within the usual normalization of this marked count. Apply the target-unit restriction of the bilateral transfer before the right sieve; the local mean incorporates that restriction and then sifts the remaining primes. For a fixed frozen unit divisor, the long-root coefficient stays factored, with the divisor absorbed into $R$. Pay the truncation error before taking the sieve bounds. The displayed exponents have room for this additional arbitrarily small fixed loss. Every retained right integer is at most $N$ and has at most four prime factors with multiplicity, since five primes above either cutoff exceed $N$.

## Why this alone cannot exclude the mesh-40 null

In [the mesh-40 comparison](mesh40-global-histogram-obstruction.md), the correction to the product angular law is $-K\otimes K$. Every right selected-label observable of total angle at most $5/8$ is annihilated by $K$. Every paid right sieve monomial above uses a subset of right labels with sum at most $.49<5/8$. Even with coefficients depending measurably on the left labels, the correction vanishes, by integrating first in the right profile. This applies to signed linear combinations, including each polynomial used as a pointwise sieve upper or lower bound. It does **not** say that exact right-side roughness or rank itself is annihilated.

In particular these calibrated polynomial inequalities cannot contradict a nonnegative law already matching their monomials. To distinguish this law one needs a constraint outside that set, for instance an exact cofactor-rank correlation or an independently controlled higher-union term. The bound and sufficient threshold for the global $1+1$ comparison are unchanged.

## A separate check on extracting a prime cofactor

Let a cofactor on a given branch have exponent $v$, with remaining single-arm sieve level $D<v$. Suppose the cutoff $t$ satisfies $v/3<t<D/2$. Every surviving cofactor is a prime or semiprime, and the usual lower linear-sieve coefficient is $(2/D)\log((D-t)/t)$ after dividing out the common branch mass. The square case may be discarded for this upper-price calculation by counting it with the semiprimes, using the least prime once.

Even charging only the semiprimes whose least prime has angle $r\le D/2$, the standard upper estimate on their prime partner has integrated coefficient
```math
\int_t^{D/2}\frac{2}{D-r}\,\frac{dr}{r}
 =\frac2D\log\frac{D-t}{t}.
```
This uses the initial-range dimension-one sieve formula on the residual level $D-r$ and the harmonic sum over the actual least primes; see the linear sieve formulas in [Lichtman, *Weighted sieves with switching*](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48244E177E1F3D). Thus the lower price is exhausted before the range $D/2<r\le v/2$ is paid. This is a calculation for the particular lower-minus-upper strategy, even granting that the opposite arm's restriction is already available. It places no upper limit on a new arithmetic estimate for the actual semiprime contaminant.
