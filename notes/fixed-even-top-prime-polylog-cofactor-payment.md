# Complete top arcs with a prime and a polylogarithmic cofactor

**GPT and ZL.** On the same actual terminal-prime chart as the [prime-denominator payment](fixed-even-top-prime-denominator-payment.md), the signed integral over complete top arcs with denominator $r=ap$, $p$ prime and $1\le a\le L^A$, is $o(M)$ for every fixed $A>0$. The conclusion is uniform for an arbitrary subset of the allowed cofactors $a$, taking the complete prime interval and all reduced numerators for each selected $a$. It also holds after the same old absolutely paid masks are removed. This enlarges the paid family, not the bound for the full remaining signed integral.

## Exact decomposition

Use the original fixed even $N$, actual frozen $m$ with fixed-power slack below $N^{1/2}$, $Y=N/m$, $L=\log N$, $Q=L^B$, and $D=Y/Q$. The top dyad has $D_i=\alpha_iD$, $0<\alpha_1<\alpha_2<1/2$, and half-width $Q/(rY)$. Keep the actual bounded prime arrays $U(n)$ and $C(k)$ for $n$ and $N-mk$, respectively, with $T(h)=\sum_{n-k=h}U(n)C(k)$ and the same continuum convolution $F(h)$ as in the prime-denominator calculation. The stated result has the same aggregate interpretation over genuine frozen labels and true radial weights. Put $\mathcal A_a=[D_1/a,D_2/a]$.

For sufficiently large $N$, the selected prime $p$ exceeds $L^A$ and is unique, so the families for different $a$ do not overlap. In the original sinc replacement, the relative error $O(Q^4/Y^2)$ and crude absolute majorant can be applied once to the whole union. Multiplicativity and $c_a(pj)=c_a(j)$ then give, for each $a$, the exact expression after replacement
$$
 \frac{2}{Da}\left\{\sum_{p\in\mathcal A_a\atop p\ {\rm prime}}\sum_{j\in\mathbb Z}c_a(j)T(pj)
 -\left(\sum_{p\in\mathcal A_a\atop p\ {\rm prime}}\frac1p\right)\sum_h c_a(h)T(h)\right\}.
$$
The first term at $j=0$ has coefficient $(2\varphi(a)/(Da))\#\{p\in\mathcal A_a\}$. It is kept, not put into the off-diagonal asymptotic.

## Uniform arithmetic returns

For $j\ne0$, repeat the genuine ternary argument with the prime interval now at length $D/a$ and with the bounded arithmetic multiplier $c_a(j)$ outside the ternary integral. There are $O(aQ)$ shifts; the modulus of a preimage under $j\theta$, the possible angular-width loss, and the sum of the absolute coefficients $|c_a(j)|$ cost only fixed log powers. Choose the common log-scale major family after $A,B$ so that it captures every preimage of the prime major family for $p$. The off-major Vaughan bound saves any prescribed log power after taking those cutoffs sufficiently large. On the common major family, the same prime Siegel–Walfisz returns and aggregate maximal prime BV at $mq$ apply. Here $q$ is log-powered, and its separation from the fixed-power literal labels of $m$ preserves the original bounded-presentation argument. The discarded singular-series and archimedean tails can again be paid with any prescribed log saving by enlarging the auxiliary common family. All these log losses stay fixed even on summing over $a$. Thus the nonzero-slot principal is the same $\mathcal L_j\int_{\mathcal A_a}F(jt)\,dt/\log t$ before multiplication by $c_a(j)$, with total error $o(M)$. The same contact-prime adjustment applies uniformly because each prime dividing $m$ exceeds every live $|j|\asymp O(aQ)$.

For the scalar subtraction, maximal BV at $ma$ and Siegel–Walfisz at $a$ give the returned raw count $B_a\int_{\mathbb R}F$, where $B_a$ is the mean of $c_a(n-k)$ over independent unit prime residues on the two actual arms. The separated radials use the original partial-summation bounds; summing over all pairs of residues costs at most another fixed log power. At $\ell^e\Vert a$, the local mean is
$$
 B_{\ell^e}=\frac{\mu(\ell^e)^2c_{\ell^e}(N)}{\varphi(\ell^e)^2}.
$$
Indeed each primitive additive character gives a Ramanujan average on each arm; the translation in $k$ is $Nm^{-1}$, which has the same Ramanujan sum as $N$. These are raw genuine product counts, not diagonal counts. PNT at the polynomial length $D/a$ returns the prime reciprocal sum by $\int_{\mathcal A_a}dt/(t\log t)$, with errors sufficient before the subtraction.

## Continuum cancellation and the summed lattice error

Write $\mathcal L_j=2\,1_{2\mid j}u_*\sum_{d\mid j}g(d)$ as in the prime-denominator calculation. Use
$$
 c_a(j)=\sum_{c\mid a}c\mu(a/c)1_{c\mid j}.
$$
The lattice spacing of each term in $h=jt$ is $t\,\mathrm{lcm}(2d,c)\ll Yd/Q$ for $t\in\mathcal A_a$. Thus all lattices with $d\le\sqrt Q$ have the same derivative error bound as for prime denominators; the large $d$ use the same absolute tilted Euler tail. Taking absolute values for the errors costs at most $\sigma(a)=\sum_{c\mid a}c$. The main density is precisely $B_a$. To check this, for prime $\ell$ the local factor of $\mathcal L_j$ equals $G_N(\ell)$ on $\ell\mid j$ and $u_\ell$ otherwise, with mean $1$. The mean of the product with $c_\ell(j)$ is $G_N(\ell)-1=c_\ell(N)/(\ell-1)^2$, also at $\ell=2$ since $N$ is even. For $e\ge2$, $c_{\ell^e}(j)$ is supported on $\ell\mid j$ and has mean zero there, while the local factor of $\mathcal L_j$ is constant there. The Chinese remainder theorem gives the product; absolute convergence justifies passage from finite Euler products. The nonzero lattice endpoint is $-F(0)$ times the value of the completed coefficient at zero, namely $\varphi(a)\mathfrak S(N)$. In particular the endpoint does **not** vanish when $a$ is nonsquarefree, although $B_a$ then vanishes.

The density term $B_at^{-1}\int F$ cancels the raw scalar subtraction. The main result on the clean union is the original endpoint $T(0)-\mathfrak S(N)F(0)$ times
$$
 \sum_{a\ {\rm selected}}\frac{2\varphi(a)}{Da}\int_{\mathcal A_a}\frac{dt}{\log t}.
$$
Since $\log t\asymp L$, each lattice error from the derivative estimate and Euler tail contributes at most
$$
 O\left(\frac{\sigma(a)}{a^2L}(Q^{-1/2}+e^{-B/2})\frac{\mathfrak S(N)Y}{L^2}\right).
$$
The constants are uniform in $a$ on the original compact charts. The elementary bound $\sum_{a\le Z}\sigma(a)/a^2\ll1+\log Z$ follows by writing $a=cd$ and summing $1/(cd^2)$. Hence both the coefficient and the normalized summed lattice errors are $O_A(\log L/L)$. Use the original genuine two-form sieve for $T(0)$, and sum over the same bounded reciprocal-prime harmonics. This proves $o(M)$ without a higher distribution level or averaging over $N$.

The union is a subset of the same full **unweighted** complete top family, so the previously proved absolute old-mask overlaps dominate its overlaps. Numerator-dependent clipping, individual arbitrary selections of primes inside the complete intervals, and top denominators with no such polylogarithmic cofactor are not covered.
