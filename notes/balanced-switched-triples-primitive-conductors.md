# Primitive-conductor reduction for the balanced switched triple product

GPT and ZL · Research note

Fix the same even target $N$. For the [step-weight P2 switch](fixed-target-small-row-two-almost-prime-switch.md), consider actual prime rows $N^{.41}\le r\le N^{.42}$ and moduli $q=rd\le N^{.629}$, squarefree with $(q,N)=1$. The sequence $F(m)$ consists of the genuine triples $m=p_1p_2p_3\asymp N$ in the positive angular region of the step weight. In increasing order their exponents satisfy, up to dyadic endpoint errors,
~~~math
 x\ge .0945,\qquad y,z\ge 53/150,\qquad
 x+y+z=1,\qquad x\le y\le z.
~~~
Use the real target residue $N\bmod q$. The conclusions below also hold with any fixed divisor power on $d$ in the summed error or with signed row-dependent coefficients bounded by such a power. The result is a reduction of the *switched* estimate; it does not establish distribution at level $.629$, P2 in the balanced rows, or any new $0.539$ bound.

## 1. Drop only the induced-character coprimality masks

Write the discrepancy in the class $N$ relative to the unit average by grouping induced characters by their primitive conductor $c\mid q$, $c>1$. For $(c,N)=1$ the exact primitive projector is
~~~math
 K_c(m,N)=\sum_{\chi\bmod c}^{*}\overline{\chi(N)}\chi(m)
     =1_{(m,c)=1}\sum_{s\mid c}\mu(c/s)\varphi(s)1_{m\equiv N\ (s)}.
~~~
In its contribution at modulus $q$, there is also a mask $(m,q/c)=1$. This latter mask can be removed in total absolute error, before separating character sectors. An omitted point has a **genuine prime label** $p\mid q/c$ with $p\ge N^{.0945}$. For fixed $s\mid c$ it has $m=pv$ with $v$ in one class modulo $s$, so its weighted count is at most $N^{o(1)}(N/(ps)+1)$. The projector weights are at most $\varphi(s)/\varphi(q)$ and there are only divisor-bounded choices. Hence the loss per $q$ is at most
~~~math
                 N^{o(1)}\big(N^{1-.0945}/q+1\big).
~~~
There is at most one possible literal row $r$ dividing such a $q$, because two would already have product at least $N^{.82}$. Summing these errors over the real moduli, with allowed weights, is $O(N^{.9055+o(1)}+N^{.629+o(1)})$. The unit mask at the conductor $c$ itself remains part of the primitive character.

For the low primitive conductors $c\le N^{.4999}$ apply the same projector and subtract the unit average at $c$ in each $s$ term (their constants cancel since $c>1$). Replace that unit mask by $(m,s)=1$ separately at each $s$. The same large-prime argument gives the preceding summed power error. What remains is an ordinary triple-product progression discrepancy at $s\le N^{.4999}$, weighted by $\varphi(s)/\varphi(q)$. For any fixed $s$, summing the weights over the possible $q$ and divisors $c$ costs only fixed powers of $L=\log N$ and of $\tau(s)$: use $q=su$ squarefree, and then the harmonic sum of divisor powers divided by $\varphi(u)$. For this low-conductor step take the independent enclosing prime-interval boxes with product at most $N$ used in the switched upper bound; no arbitrary twisted or maximal-endpoint version of the product theorem is needed. Thus the [Liu–Park–Song product-of-primes distribution theorem, Theorem 3.2](https://people.math.harvard.edu/~pspark/boundedgaps.pdf#page=9), used with a fixed reserve below $1/2$, bounds the whole low-conductor part by $O_A(NL^{-A})$. This is across *all* the large sieve labels $d$, not just those for which the original $q$ is small.

Every remaining high conductor has the actual form $c=rh$, with $h\mid d$ and $rh>N^{.4999}$. Write $r\asymp R=N^\rho$, $h\asymp H_0=N^\eta$. Thus $\eta\le .629-\rho$ and $\eta>.4999-\rho$ up to dyadic endpoint errors. After summing over multiples of $c$, its absolute coefficient is at most $N^{o(1)}/(RH_0)$. Factor the primitive character as $\chi_r\chi_h$.

## 2. Remove the low-order characters at the literal row prime

In the remaining high-conductor comparison all characters with local order $2,3,4,$ or $6$ at $r$ are negligible with a power saving, **even with unrestricted primitive character at $h$**. Thus this is stronger than deleting the globally real or globally low-order characters.

Work first with a product of independent prime-interval weights on product dyads. The tail $m\le N/L^B$ may be dropped before splitting into local character sectors: the complete residue/projector expression is bounded there by counting at most $N/(sL^B)+1$ integers in each class at a divisor $s$, followed by the same harmonic divisor sums. This gives arbitrary fixed log savings by choosing $B$ large. The retained products then have total exponent $1+o(1)$. Pair one prime slot with the product of the other two and use Cauchy in the local row characters for each fixed $h,\chi_h$. Twisting both coefficients by $\chi_h$ does not increase their squared norms. The product coefficient is supported on squarefree integers and its squared mass is at most $N^{o(1)}$ times its length, since there are at most two assignments of its two distinct prime factors. Distinctness restrictions may also be restored by the same power-small square-divisor error as in §1. Product cutoffs, ordering and smooth radial weights can be separated on fixed dyadic boxes by Fourier inversion in their logarithms. In particular a step on a log-linear expression can be smoothed on a polynomially tiny transition containing no relevant integer equality (shift the endpoint between successive integers as necessary); its Fourier $L^1$ cost is $O(L)$. These twists preserve the large-sieve norms. The row weight and the phase $\overline{\chi(N)}$ have been bounded in absolute value only in the stated deletions.

There are $O(H_0^2)$ choices of $h,\chi_h$ on a dyad. Let $u$ and $1-u$ be the two length exponents used in Cauchy, and let $E(v)$ be the exponent of the norm multiplier for the local character large sieve at scale $R$ on length $N^v$. Including the $1/(RH_0)$ coefficient, the total exponent is bounded by
~~~math
                   \frac12+\eta-\rho
                          +\frac{E(u)+E(1-u)}2+o(1).
~~~

* **Quadratic.** Use [Heath-Brown, Theorem 1](https://doi.org/10.4064/aa-72-3-235-275) with multiplier $R+M$ on squarefree coefficients of length $M$. Take $u=z$, the longest prime slot; $1-z\ge .44783\ldots>\rho$. The exponent is $1+\eta-\rho$ when $z\ge\rho$, at most $.809$, and $1+\eta-(\rho+z)/2$ otherwise, at most $.83734$ since $z\ge 53/150$.

* **Cubic and sextic.** Use [Baier–Young, Theorems 1.4–1.5](https://arxiv.org/abs/0804.2233) and take $u=x$. The long product has length exponent $1-x\ge .70666\ldots>5\rho/3$, so its multiplier exponent is at most $1-x$. For the short slot use either $4\rho/3$ or $\max(\rho,\rho/3+5x/3,12x/5)$; the first uses $x\le .29334<5\rho/6$. Intersect the decreasing line $4\rho/3-x$ with the increasing lines after subtracting $x$. This gives $E(x)-x\le\max(\rho-.0945,7\rho/9)$. Substituting $\eta\le .629-\rho$ bounds the total exponent by $.96845$.

* **Quartic.** Use [Gao–Zhao, Theorem 1.2](https://arxiv.org/abs/1101.3646), again with $u=x$. For the short length use either $11\rho/8$ or $\max(\rho,\rho/2+x,17x/7)$, hence $E(x)-x\le 55\rho/68$ on this band. For the long length use $\max(7\rho/4,1-x)$. If $1-x$ dominates, the total exponent is at most $.97482$; otherwise $E(x)\le11\rho/8$ gives at most $.94963$.

These estimates absorb all the dyadic and angular logarithms and permit fixed divisor weights. They leave high conductors carrying the literal $r$ with a genuinely higher-order local character and an arbitrary small-factor character, not a Siegel-zero sector. The desired cancellation must still hold after summing those characters with their actual phase at the same target $N$.


## 3. A smooth cofactor is available without losing the switch constant

If the switched sieve level is $D=N^{.629}/(2R)$ on a row dyad, choose its lower prime cutoff $z_s=D^{.34}$ instead of placing it near $D$. The upper-sieve parameter $1/.34$ is still below $3$, so $sF(s)=2e^\gamma$ and the same conditional numerical constant applies. Every sieve label $d$ then has prime factors at most $N^{.07446+o(1)}$; the same holds for its conductor part $h$. This specifies the surviving moduli as one literal large prime $r$ times a smooth small part, not arbitrary moduli at level $.629$. In contrast the modulus $rh$ itself is not smooth. A well-factorable sequence of level $N^{.629}$, in the usual sense admitting every two-way split, cannot even be supported at such an $rh$: split the capacity evenly, when neither factor can be divisible by the prime $r>N^{.41}$.

Nor can the fixed target usually be turned into a small fractional residue representative. For any fixed $\delta>0$ with $2\delta<.629$, the number of moduli of size $N^{.629}$ for which $N a_2\equiv a_1\bmod q$ for integers $1\le |a_1|,|a_2|\le N^\delta$ is at most $N^{2\delta+o(1)}$: for each pair, the nonzero integer $Na_2-a_1$ has only $N^{o(1)}$ divisors (taking $\delta<1$). This is a counting restriction on that substitution, not an obstruction to a genuine fixed-large-residue theorem. In particular the small-numerator hypothesis of [Pascadi, Theorem 4.2](https://arxiv.org/abs/2304.11696) does not follow by reduction of $N$ into a small-fraction class. 


### A complementary deletion with arbitrary local character at the row prime

For each $h\asymp H_0$ one may discard any selected family of at most $H_0^{.37}N^{o(1)}$ characters $\chi_h$ chosen independently of $r$, even allowing **every** primitive $\chi_r$. Indeed, for each fixed $h,\chi_h$ pair the longest prime slot with the other two. Both resulting lengths are at most $N^{.64667+o(1)}\ll R^2$. Apply the ordinary primitive character large sieve over the literal row primes to each sum and use Cauchy. This costs $R^2\sqrt N\,N^{o(1)}$ before the $1/(RH_0)$ normalization. Summing over $h,\chi_h$ in the chosen family gives $N^{.5+\rho+.37\eta+o(1)}$, at most $N^{.99733+o(1)}$. In particular, when $h$ is prime, all $\chi_h$ of order at most $h^{.37}$ may be discarded: their number is at most $h^{.37}\tau(h-1)$ by cyclicity. This complements the low-order-at-$r$ deletion without any restriction on the orders at $r$ in this new sector. It still leaves dense higher-order families.


## 4. Higher orders can also be removed when their actual families are sparse

These further deletions use only the ordinary primitive multiplicative large sieve and its moment consequences. All are for the same high conductors $rh\le N^{.629}$ and the same angular region.

First fix actual pairs $(r,\chi_r)$, with at most $R N^\kappa$ such pairs on the row dyad, chosen independently of $h$. The $\chi_h$ family can be unrestricted. Reverse the usual Cauchy comparison: for fixed $(r,\chi_r)$, pair the longest prime $p_3$ with $p_1p_2$ and apply the large sieve in $h$. The product length has exponent $1-z>2\eta$, since $z\le .55217$ and $\eta\le .219$. This gives error
~~~math
              N^{\,1+\kappa-\min(\eta,z/2)+o(1)} .
~~~
Indeed the large-sieve multipliers are $H_0^2+N^z$ and $N^{1-z}$, the squared coefficient masses are $N^z$ and $N^{1-z}$, and the divisor-normalized coefficient is $O(N^{o(1)}/(RH_0))$. Since $\eta>.4999-.42$, we may take $\kappa=.079$ throughout the high-conductor range. On $rh\ge N^{.60}$ we may take $\kappa=.176$ because $\eta\ge .18$ and $z/2\ge .17666\ldots$. The cyclic group modulo prime $r$ has at most $B\tau(r-1)$ characters of order at most $B$, so these include growing ranges of local character orders, with arbitrary $\chi_h$.

In the reverse direction, the fixed-small-factor family's bound can be counted on an absolute $N$ scale. At each $h$ allow at most $N^\kappa$ selected characters independently of $r$. The same large-sieve calculation in $r$ gives $N^{.5+\rho+\kappa+o(1)}$, so again $\kappa=.079$ is admissible. For squarefree $h$ this removes all $\chi_h$ whose product of local orders is at most $N^{.079}$: there are only $N^{o(1)}$ possible vectors of local orders, since $\prod_{\ell\mid h}\tau(\ell-1)=N^{o(1)}$, and each vector accounts for at most the product of its orders. At the smooth cutoff of §3 each individual prime factor of $h$ is at most $N^{.07446+o(1)}$. Thus in a remaining character the product of the orders **outside any one** prime of $h$ is greater than $N^{.00454-o(1)}$.

There is also a deletion where the selected families can be adaptive rather than independent across the two factors. For each fixed pair $(h,\chi_h)$ permit an arbitrary set of at most $N^{.40}$ pairs $(r,\chi_r)$ in its column, potentially a different set for every column. Pair the shortest prime slot of length $N^x$ with the other two, and apply Hölder with exponents $2j,2,(1/2-1/(2j))^{-1}$ on a column. For the short moment use the primitive large sieve on the $j$-fold Dirichlet convolution; its coefficients are divisor-bounded. The pair slot uses the ordinary second moment. After summing the columns, with the actual divisor normalization as above, the error exponent for a column size at most $N^\omega$ is
~~~math
 .5+\eta+\frac{\rho}{j}
     +\frac{(jx-2\rho)_+}{2j}
     +\frac{(1-x-2\rho)_+}{2}
     +\left(\frac12-\frac1{2j}\right)\omega .
~~~
For $\omega=.40$, the substitution $\eta\le .629-\rho$ makes the expression maximal at $\rho=.41$. Use $j=6$ for $x\le .13$, $j=4$ for $.13<x\le .18$, and $j=3$ for $x>.18$. The respective upper exponents are $.99675$, $.9965$, and $.999$. Thus these fully adaptive column subsets are also power-small. This is a count of actual pairs $(r,\chi_r)$ **per** fixed $(h,\chi_h)$, not a bound on the number of characters allowed at each individual row.

The density and the phase $\overline{\chi(N)}$ of the surviving character sum are still essential. No upper bound for that dense signed sum is inferred from these absolute deletions.
