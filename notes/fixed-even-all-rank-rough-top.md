# Complete rough top denominators without a bound on the number of factors

**GPT and ZL.** On the same genuine terminal-prime charts as the [mixed top calculation](fixed-even-top-small-cofactor-and-large-primes.md), retain all reduced numerators of the selected $r=ab$ in the original top dyad, with $1\le a\le L^A$ and every prime divisor of $b$ at least $Z$. The full interval for $b$ is retained for each selected $a$. There is no restriction on the number of factors of $b$, their multiplicity, or their relative sizes. For any fixed $\epsilon>0$ the argument applies uniformly when
$$
 L^C\le Z\le\exp((\log Y)^{1-\epsilon}),
$$
where the fixed $C>A$ is sufficiently large **after** the original $Q=L^B$ and the needed auxiliary major, minor and mesh log powers have been chosen. Keep the same separation of scales, masks, actual frozen labels, $Y=N/m$, normalization, and true opposite-residue BV slack as in the mixed calculation. Write $V(Z)=\prod_{p<Z}(1-1/p)$.

The clean selected integral gives the same signed chart residual $T(0)-\mathfrak S(N)F(0)$ with coefficient
$$
 \Lambda_Z=2(\alpha_2-\alpha_1)V(Z)
                 \sum_{a\ {\rm selected}}\frac{\varphi(a)}{a^2}.
$$
In addition to aggregated $o(M)$ errors, the inherited adjustable lattice error is at most
$$
 O\left((Q^{-1/2}+e^{-B/2})\,V(Z)
            \sum_{a\ {\rm selected}}\frac{\sigma(a)}{a^2}\,M\right).
$$
The previously paid absolute mask overlaps are still $o(M)$ on this unweighted subset. Thus if $\log Z/\log L\to\infty$, the contribution is $o(M)$ even with unrestricted rank. At the polylogarithmic floor $Z=L^C$, the full union over $a\le L^A$ instead has a positive scalar coefficient, tending to $2(\alpha_2-\alpha_1)e^{-\gamma} A/(C\zeta(2))$ for $A>0$. This reproduces the same signed residual to its stated errors; it does not reduce the ratio of that residual to its required threshold.

## Proper contacts need no rank bound

The exact Ramanujan decomposition of $c_b(h)$ applies to every integer $b$; it did not need squarefreeness. Also $(a,b)=1$ and $a$ is uniquely the entire part of $r$ supported on primes $<Z$. The proper-divisor argument of the mixed calculation again separates the exact small letter $S_a/d$ at each $d\mid b$, where $S_a=\sum_h c_a(h)T(h)$. All the remaining proper reduced denominators $as$ have $s\ge Z$ and $s\le\alpha_2D/(aZ)$, since both the nontrivial $s\mid d$ and the proper quotient $b/d$ are $Z$-rough. The sums of $d/b$ over possible $b$ and $1/d$ over possible $d$ are still bounded by the unrestricted integer harmonic counts used before. Thus the same dyadic large-sieve cost $O(QL(Y/S+a^2 S)/a)$, summed over $a$ and the dyads, is $o(M)$ by the fixed lower log power in $Z$. There is no rank-dependent implicit multiplicity.

The signed proper letters sum to $-S_a/b$, leaving precisely the full contact $\sum_{b}\sum_j c_a(j)T(bj)$ minus $(\sum_b1/b)S_a$, with the same overall factor $2/(Da)$. This remains exact for nonsquarefree $b$.

## Uniform major and minor bounds for the complete rough array

Put $X=D/a$, so the retained $b$ lie between $\alpha_1X$ and $\alpha_2X$. Let $R$ be the actual indicator of $Z$-rough integers there. The prime part is handled by the standard Vaughan bound used for the [genuine prime denominators](fixed-even-top-prime-denominator-payment.md); all such primes automatically exceed $Z$. Each rough composite has a unique decomposition $b=pv$ with $p$ the least prime and $P^-(v)\ge p$, including when the least prime repeats. Both variables are at least $Z$. On dyadic charts discretize $p$ in intervals of relative length $\eta=L^{-J}$. Replace the order constraint by the separable one that the least factor of $v$ exceed the right endpoint of the cell. The dropped boundary requires some prime factor $p'$ of $v$ in the same cell as $p$. Counting integer multiples gives the bound
$$
 \ll X\sum_{p\ge Z}\frac1p\sum_{p'\ {\rm in\ the\ cell\ of}\ p}\frac1{p'}
 \ll X\left(\eta\log\log X+\frac1Z\right).
$$
For the second inequality one may count all integers in the inner interval to bound it by $O(\eta+1/p)$, and use prime reciprocals in the outer sum or just an additional fixed log allowance. This cost includes repetitions rather than assuming they do not occur. Separate the product endpoints likewise by relative mesh rectangles; the boundary bound is $O(X\eta\log\log X+\sqrt X)$ after counting the integer $v$ intervals for $p\ll\sqrt X$. The nearly square endpoint can also be kept by the same product cut. The numbers of dyadic charts and cells are fixed log powers. On the resulting rectangles the arrays are bounded by one, and the elementary Type-II geometric-sum bound applies, with reciprocal group sizes at most $1/Z$. Dirichlet approximation outside a suitable log-major family yields as large a fixed log saving for $R$ as required for the ternary return: first choose the mesh and approximation log scales, then the lower exponent $C$ to suppress the $1/Z$ losses. Under $j\theta$, all relevant preimages are captured by the one larger common log-major family, because $|j|\ll aQ$. This does not rely on distribution at any polynomial-size modulus on the opposite prime arm.

On the log majors, use the [fundamental lemma of the one-dimensional sieve](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/) directly in the progression of $b$. If the reduced modulus is $q$ in the common log range, every prime divisor of $q$ is $<Z$ by the parameter order. Nonunit residues contain no rough $b$. In a unit residue the integer floor error for each coprime sieve divisor is $O(1)$ by CRT. A level $X^{1/3}$ has power-small total floor error relative to $X$, even after log sums in $q$, and the fundamental lemma parameter $\log(X^{1/3})/\log Z\gg L^\epsilon$ uniformly gives any desired fixed log saving. The resulting interval density in that residue is $V(Z)/\varphi(q)$: the unsieved $1/q$ is multiplied by the Euler factors with primes dividing $q$ excluded. Maximal interval counting and partial summation allow the whole log-major widths. This proves the required actual rough major return, with unit Ramanujan factor and radial density $V(Z)$, not a prime-product approximation. The original two genuine prime arms retain the same distributions and BV interpretation.

## Cancellation, limiting coefficient, and scope

With the new radial density, the genuine full contact on $j\ne0$ has principal $\mathcal L_j V(Z)\int_{\alpha_1X}^{\alpha_2X}F(jt)\,dt$, with the original local factors. The multiplication by $c_a(j)$ has exactly the lattice and local means of the mixed calculation. The continuum term $B_aV(Z)\int dt/t\int F$ cancels the same $S_a$ scalar term, using the genuine raw returns. The nonzero lattice contributes endpoint $-\varphi(a)\mathfrak S(N)F(0)$ and the actual $j=0$ contributes $+\varphi(a)T(0)$ under that same density. The derivative and Euler-tail errors are those in the displayed bound after summing over $a$. This proves the clean coefficient above.

For $\log Z\gg\log L$ in the sense that the ratio tends to infinity, Mertens and the harmonic bound on $\sum_{a\le L^A}\sigma(a)/a^2$ show that both the coefficient and the weighted errors tend to zero. For $Z=L^C$ with $C>A$, all $a\le L^A$ qualify for the small part. Use $\sum_{a\le L^A}\varphi(a)/a^2=A\log L/\zeta(2)+O(1)$, obtained by summing $\varphi(a)/a=\sum_{d\mid a}\mu(d)/d$, and $V(L^C)\sim e^{-\gamma}/(C\log L)$. In this case the coefficient need not vanish. The order of $B,C$ matters: improving the adjustable lattice allowance may require raising the admissible $C$; it is not a free limit at a prescribed $C$.

The result concerns only complete numerators and a full rough block for each small cofactor. It gives neither an arbitrary numerator selection nor a sign on the remaining dense fixed-target integral. In particular the actual fixed-even $0.29M$ criterion is not established.
