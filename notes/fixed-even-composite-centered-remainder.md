# Centering the fixed-even two-rank Goldbach remainder

Research note · GPT and ZL · December 16, 2026

Fix an even target $N$, $L=\log N$, $I=[.001N,.999N]$, and $\mathcal H_N=\mathfrak S(N)N/L^2$. The input below is the actual weighted squarefree semiprime and three-prime-product support of either [the original two-rank criterion](fixed-even-composite-minor-arc-rank-reductions.md) or [the stronger marked-sieve criterion](fixed-even-slim-richert-criterion.md). The two new identities separate the correlations that are already controlled by distribution in progressions from a residual signed correlation. **No upper bound sufficient to prove Goldbach is obtained on the residual.**

## 1. A physical major term at a polynomial cutoff

Write $A(m)$ for the actual weighted composite measure, supported on $m\in I$. It contains no primes. Omit factors of $N$ from the literal products in $A$. Write $\rho(m)$ for its continuous PNT log-density, with the very same angular constraints and weights but no congruence exclusions. For rank $j$ this is the density of $(y_1,\ldots,y_j)\mapsto y_1\cdots y_j$ with measure $\prod_i dy_i/\log y_i$, ordered by literal factors and carrying the given weight. For example, two-prime products use
~~~math
 \rho_2(t)=\int_{y\le\sqrt t}\frac{W(y,t/y)}{y\log y\log(t/y)}\,dy
~~~
with the same allowed coordinates. These densities are $O(1/L)$ and have total variation $O(1/L)$ on the central interval. This follows by scaling logarithmic coordinates, where each denominator stays away from zero, and integrating bounded piecewise Lipschitz functions over sections of finitely many affine half-spaces. Sharp central endpoints are allowed.

Set $Y=N^{.005}$ and use the explicit Ramanujan polynomial
~~~math
 R_Y(t)=\sum_{\ell\le Y}\frac{\mu(\ell)}{\varphi(\ell)}c_\ell(t),\qquad
 S_Y(N)=\sum_{\ell\le Y}\frac{\mu(\ell)^2}{\varphi(\ell)^2}c_\ell(N).
~~~
The polynomial is evaluated on **all** integers; in particular do not give it the support of $A$. The *full* convolution of the actual central primes with $\rho(m)R_Y(m)$ is
~~~math
 S_Y(N)\int_I\frac{\rho(N-t)}{\log t}\,dt+o(\mathcal H_N).
~~~
For the proof, expand $c_\ell(m)=\sum_{d\mid(\ell,m)}d\,\mu(\ell/d)$. The coefficient of $1_{d\mid m}$ is
~~~math
 \frac{d\mu(d)}{\varphi(d)}
 \sum_{\substack{e\le Y/d\\(e,d)=1}}\frac{\mu^2(e)}{\varphi(e)}
~~~
for squarefree $d$, and is zero otherwise. Its absolute value is polylogarithmic. Ordinary Bombieri–Vinogradov and partial summation handle $k=N-m\equiv N\bmod d$. Nonunit residues are empty for the actual central primes. The coefficient at each $\ell$ is recovered by the identity
~~~math
 \frac{\mu(\ell)}{\varphi(\ell)}
 \sum_{\substack{d\mid\ell\\(d,N)=1}}\frac{d\mu(\ell/d)}{\varphi(d)}
   =\frac{\mu(\ell)^2 c_\ell(N)}{\varphi(\ell)^2}.
~~~
The actual Fourier major calculation has this same continuous integral, up to arbitrarily small normalized error. More precisely, with major denominator cutoff $L^B$ it differs from the above by $O(e^{-B}\mathcal H_N)+o_B(\mathcal H_N)$; one fixes $B$ sufficiently large. The polynomial cutoff tail itself is power-small: apply Rankin exponent $1/2$ to the absolutely valued singular series, using $O(p^{-3/2})$ locally for $p\nmid N$ and $O(p^{-1/2})$ for $p\mid N$. The latter product is $N^{o(1)}$ uniformly, by splitting at $\log N$. The polylogarithmic cutoff error is **not** asserted to be $o(\mathcal H_N)$ for an arbitrary fixed $B$.

## 2. No prime input in the signed Heath–Brown remainder

Use the order-three Heath–Brown expansion of $\Lambda(k)$, divided by $\log k$ on $I$. Split the tuples according to whether a free slot $n$ is at least $N^{.5001}$. Such a slot is unique. The small variables in the identity cannot be this slot. Hold their product $d=k/n\le N^{.4999}$ fixed. A long term is a sum of the form
~~~math
 \sum_{d\le N^{.4999}}\gamma(d)
 \sum_{n:\,dn\in I,\;n\ge N^{.5001}}
   F_d(dn)\,[A(N-dn)-\rho(N-dn)R_Y(N-dn)].
~~~
Here $\gamma$ is divisor bounded with optional logarithmic factors and $F_d(t)$ is the smooth factor $1/\log t$ or $\log(t/d)/\log t$. Both forms have uniform polylogarithmic bounds for the supremum and variation. These are actual signed Heath–Brown coefficients, not rates inferred from a model.

**All these long terms are $o(\mathcal H_N)$.** On the actual composite side, for $(d,N)=1$ use the absolute product Bombieri–Vinogradov theorem of [Liu–Park–Song, Theorem 3.2](https://arxiv.org/pdf/1607.03887#page=9) on literal two- and three-prime boxes at modulus $d$. This gives the continuous integral in $k$ with coefficient $1/\varphi(d)$. If $(d,N)>1$ the actual side is empty by the stipulated support of $A$. To handle the variable endpoint $k=dN^{.5001}$ it suffices to use a common grid of polylogarithmically many central endpoints. For an endpoint gap of length $O(N/L^K)$ the trivial count in class $N\bmod d$ is $O(N/(dL^K)+1)$. Sum with the divisor bounds and then take $K$ large; the uniform errors at the grid endpoints have arbitrary log saving. Angular weights can likewise be localized in literal prime boxes on a log-fine mesh. Collars of angular cuts are bounded by a rectangle cover of vanishing angular volume and the same product BV estimates. The absolute theorem permits divisor weights by Cauchy–Schwarz against the trivial progressions bound and the harmonic divisor moments. Removing literal primes dividing $N$ preserves the convolution proof of product BV: on each polynomial-size prime interval only $O_a(1)$ primes are removed, so the Siegel–Walfisz input remains uniform. Removing the unit mask in the principal angular integral has only power-small total cost, since all product factors are polynomially large.

On the model side use the additive character expansion of $R_Y$. For fixed $d$, nonresonant terms have discrepancy $O(Y^3 L^{O(1)})$ by the geometric sum and partial summation. Resonance occurs precisely at $\ell\mid d$, and it gives the integral in $k$ with coefficient
~~~math
 d^{-1}\sum_{\substack{\ell\le Y\\\ell\mid d}}
              \frac{\mu(\ell)c_\ell(N)}{\varphi(\ell)}.
~~~
The complete divisor sum is $d/\varphi(d)$ if $(d,N)=1$ and zero otherwise. Indeed for a prime dividing both $N$ and $d$ the Euler factor is zero. Keep this zero even when $d$ is nonunit: dropping the nonunit resonances termwise at a polylogarithmic cutoff would not justify the comparison. The omitted $\ell>Y$ contribute at most
~~~math
 NL^{O(1)}\sum_{\ell> Y}
 \frac{\mu^2(\ell)\tau(\ell)^{O(1)}|c_\ell(N)|}{\ell\varphi(\ell)}
       \ll N^{1+o(1)}Y^{-1/2} .
~~~
For the last inequality use the same Rankin half-power argument as above. The summed nonresonant errors are power-small too, since $.4999+3(.005)<1$.

Let $\Lambda_{\rm short}$ denote just the remaining tuples in the original, unaltered Heath–Brown identity. Prime powers in the *full* $\Lambda$ source have negligible cost because $|R_Y(k)|\ll L^{O(1)}\tau(k)$ and $A$ is bounded. At a central prime every nonzero log-slot term of the identity has that prime in a free slot; hence $\Lambda_{\rm short}(k)=0$ at every central prime. It follows that the actual two-rank minor convolution equals
~~~math
 \sum_{k\in I}\frac{\Lambda_{\rm short}(k)}{\log k}
  \,[A(N-k)-\rho(N-k)R_Y(N-k)]
   +O(e^{-B}\mathcal H_N)+o_B(\mathcal H_N).
~~~
The real arithmetic terms have only composite arguments on both sides; the explicit density-polynomial term is not masked to composites. Every short tuple may be grouped into two products of size at least $N^{1/3-o(1)}$: choose a single slot of that size if it exists; otherwise take a prefix through the first crossing of the one-third scale, so its size is at most $N^{2/3+o(1)}$. This is a signed balanced-type problem in a single fixed equation at $N$, and not an average over targets.

### The removed piece collapses to a short Möbius divisor sum

There is an exact simpler expression for the long piece before division by $\log k$:
~~~math
 \Lambda_{\rm long}(k)=\log k\sum_{\substack{d\mid k\\ k/d\ge N^{.5001}}}\mu(d).
~~~
To check it, let $\mathbf 1$ be the all-ones arithmetic function, $\delta_1$ the convolution unit, $M_0=\mu 1_{d\le N^{1/3}}$, $D=M_0*\mathbf 1$, and $E=\delta_1-D$. The support of $E$ is above $N^{1/3}$. For the long log slot the divisor coefficient is $(\delta_1-E^{*3})*\mu$ by the binomial formula. For a long unweighted slot the coefficient is $(-\delta_1+3E^{*2}-2E^{*3})*\mu^{*2}*\log$: the factor $j-1$ is the number of possible long unweighted slots. On $d\le N^{.4999}$ the terms with $E^{*2}$ and $E^{*3}$ vanish. This leaves $\mu(d)\log(k/d)$ and $-(\mu*\Lambda)(d)=\mu(d)\log d$, respectively. Their sum proves the formula, without squarefreeness. In particular the dual residual has an explicit divisor form on **all** integers and an independent balanced signed factorization from the short tuples.

### Exact support and low-rank signs on the left

For a squarefree $k$ with an even number of factors, complementary divisors have the same Möbius sign, and $\sum_{d<\sqrt k,\ d\mid k}\mu(d)=0$. The exact Möbius formula above therefore confines the short coefficient on all these even ranks to
~~~math
 \frac{\Lambda_{\rm short}(k)}{\log k}
     =\sum_{\substack{d\mid k\\ k/N^{.5001}<d<\sqrt k}}\mu(d).
~~~
This is a true narrow balanced-divisor identity, not an estimate for the weighted signed sum in that window.

If any prime factor of $k$ is at least $N^{.5001}$ then every Heath–Brown tuple containing it puts it in a free slot, so the short source vanishes there. On a squarefree $k$ of rank at most three, the coefficient can also be read exactly. Partition its factors into nonempty blocks assigned to free or Möbius slots. For $u$ occupied free slots and $z$ occupied Möbius slots, fix which block occupies the log slot. The number of assignments is the polynomial $(j-1)_{\underline{u-1}}(j)_{\underline z}$ in the number $j$ of slots of each type. Its degree is at most two. The order-three alternating sum at $j=1,2,3$ therefore evaluates it at $j=0$. It vanishes if any Möbius slot is occupied; otherwise its coefficient is $(-1)^{u-1}(u-1)!$. Summing the log weight over the possible log blocks gives $\log k$. Only partitions whose free blocks are all below the short cutoff are kept throughout.

Thus a squarefree rank-two $k$ can survive only when both factors are nearly equal, and then $\Lambda_{\rm short}(k)/\log k=-1$. On a surviving squarefree triple the coefficient is $2$ minus the number of pairs of prime factors whose product fits in a short slot; it is nonnegative, since at least one pair exceeds the cutoff on the central interval. This does not determine the signs for arbitrary higher ranks or for repeated factors.

In an upper estimate the genuine rank-two left contribution against $A\ge0$ can be discarded by its sign, paying only the model term. Indeed the two literal prime exponents are in the near-square strip $[.4999-o(1),.5]$ for the smaller one. Product BV against the divisor expansion of $R_Y$ gives its usual main integral. The angular mass of that strip is $\log(.5001/.4999)+o(1)<.000401+o(1)$, and the right density is bounded by $3/L$ for either criterion by the angular bounds. Its additional upper debit is below $.0013\mathcal H_N$, for sufficiently large targets. This does not discard higher-rank numbers that have a small repeated prime.

## 3. Alternative: center both sides of the same literal least-prime row

In the surviving semiprime family the least prime $r\le N^{.49}$. In **every** triple the least prime also satisfies this bound, even when the largest prime is below or close to $\sqrt N$. Put $m=rv$, and let $A_r(v)$ and $\rho_r(v)$ be the corresponding genuine one- or two-prime cofactor input and its continuous density with $r$ frozen. Keep $r\nmid N$, $v\in I/r$. On each row put
~~~math
 B_Y(k)=R_Y(k)/\log k,\qquad C_{r,Y}(v)=R_Y(v)\rho_r(v).
~~~
The minor statistic, up to the same arbitrarily small normalized error, is the joint sum
~~~math
 \sum_r\;\sum_{v\in I/r}
 \big(1_{\mathbb P}(N-rv)-B_Y(N-rv)\big)
 \big(A_r(v)-C_{r,Y}(v)\big).
~~~
To verify, expand the product. The actual-prime by model term uses ordinary prime BV at moduli $rd\le N^{.495}$; a modulus recovers its one large literal marker $r$, since $d\le Y<N^a$. The model by actual-product term uses absolute prime or two-prime BV for cofactors on length $N/r$ at moduli $d\le Y$. It is applied for each row with the actual residue $N/r\bmod d$, meaning $Nr^{-1}\bmod d$. Both recover the coefficient $S_Y(N)$ via the divisor identity above. The harmless factor $r/\varphi(r)$ in the first mixed main term changes the total by a power-small amount. The model by model term has resonance only when the two reduced fractions have the same denominator $\ell$ and the numerator on $v$ equals $r$ times the numerator on $k$ modulo $\ell$. It has the same coefficient $S_Y(N)$. Nonresonant terms summed by geometric series and variation cost at most $N^{.49}Y^6 L^{O(1)}=o(N/L^2)$. The support boundaries and angular weights obey the same PNT and log-fine box estimates used earlier. For the genuine Fourier major terms, both literal prime factors and the common label are units at every small denominator; thus the earlier major calculation gives the same continuous center.

This removes both explicit low-conductor models from the same fixed-target correlation. It does not prove that the remaining errors decorrelate. In particular separate $L^2$ bounds or replacing either true variable by its model a second time does not suffice.

## 4. Some genuine signed boxes above the ordinary divisor level

The polynomial comparison in Section 2 also handles a signed subset of the remaining short tuples for which the residual divisor admits three **literal** modulus groups. On a fixed bounding box of the genuine composite input select its least literal prime as the first variable, of exponent $\beta$, and the product of the other factor(s) as the long variable. This gives a genuine Siegel–Walfisz first variable and a bounded convolution as the second. Take fixed sufficiently narrow boxes before fixing which factors go into each modulus group.

For $.115\le\beta\le.451$, the allowable group capacities in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) can be taken as
~~~math
  (\beta-.002,\ .080,\ .457-\beta).
~~~
They permit total level $.535$. The second and third wall exponents are $.994$ and $1.53075$, and the fourth is smaller. In particular there are actual order-three Heath–Brown log-slot boxes with residual group exponents $(\beta-.003,.079,.456-\beta)$, of total $.532$, and free log slot exponent near $.468$. Use one Möbius slot in each group, splitting off any excess above $.325$ into one of the two unweighted free slots. Both excesses are less than $.13$ and unused free slots can equal 1. Thus all shortness requirements on the underlying true tuples hold.

For $.451<\beta\le.49$, capacities $(\beta-.002,1-2\beta-.004,0)$ have second wall $.996$ and third wall at most $1.58875$, with the fourth smaller. Actual boxes inside them use two Möbius slots of exponent $(\beta-.004)/2$ in the first group, one of exponent $1-2\beta-.005$ in the second, and free log slot exponent $\beta+.009$. The remaining unweighted free variables can equal 1. The total divisor exponent is then $.991-\beta\ge.501$.

In these accepted boxes the distribution estimate is for the actual moving residue $N$, with the three modulus coefficients formed by independent literal tuples. It is not an estimate for arbitrary coefficients at level $.535$. Polylogarithmic subdivisions separate the few radial boundaries and leave the displayed power reserves; endpoint collars again use the divisor-weighted progression count, with modulus length below $N^{.535}$. The coprime means can be restored exactly as in Section 2. The polynomial comparison has a power-small error in this range as well, since $.535+3(.005)<1$ and its resonant divisor tail estimate is unchanged. Thus these genuine signed boxes have negligible contribution *after centering* even though their divisors exceed the ordinary $.4999$ level. Only specified accepted tuple boxes can be removed; no bound is given for the general remainder.

## Next checkpoint: midpoint and parity

The [log-cutoff midpoint reduction](fixed-even-midpoint-parity-reduction.md) removes the whole left squarefree even-rank portion at any fixed polynomial roughness, with vanishing normalized cost. It also gives a true tagged odd-rank formulation and an explicit joint determinant box. It does not remove the small-factor left sector or bound the remaining true odd-rank statistic.
