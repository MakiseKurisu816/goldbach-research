# All literal right contacts in the fixed-even near-half wave

**GPT and ZL** · 18 December 2026 · research note

Fix an even target $X=N$, complete reduced numerator fibers on smooth integer dyads $q\asymp Q\asymp\sqrt X$, and common $\beta$-width $O(X^{-1})$. Use the actual near-half marked $\mu(k)$ term and the small left mask tags $d\le(\log X)^C$ from [the signed threshold and conductor reduction](fixed-even-near-half-small-mask-divisor-reduction.md). Here $k\asymp K,\ w\asymp W,\ KW\asymp X$, both scales within fixed logarithmic powers of $Q$. On the right take true squarefree prime-product rows of rank two or three, with all literal primes at least $X^\tau$ for fixed $\tau>1/8$ (in particular the original $.1355$ floor), in their actual smooth literal and physical dyads. Then the full correction from **right raw to right $q$-unit** is $o(H)$ in this selected near-half marked packet, $H=\mathfrak S(N)X/\log^2 X$. This includes every nonempty actual literal contact set, not only large singleton contacts. It is a bound on the exact difference of the two masks on the literal prime source, not on any right integer-factor opening. No GRH is used. The remaining no-contact signed term on the literal source is not estimated here.

A contact is a literal prime of the squarefree right row dividing $q$. Three distinct contacts would give $n\mid q$, impossible. Thus one or two primes are contacted. Use compact common smooth weights at $n\asymp X$ and the stated dyads, with scaled seminorms of fixed logarithmic size. All losses are chosen smaller than the fixed saving from $\tau>1/8$. Arbitrary additional numerator clipping, nonsmooth dependence of the modulus ensemble, and unrelated inserted primality filters are outside this statement.

## 1. Exact factorization, even for the small left divisor lifts

Write $n=A m,\ q=A v$ for the exact contact product $A$, either one genuine prime $P$ or two distinct genuine primes $P_1P_2$. Write $E\asymp A,\ V_0=Q/E,\ M=X/E$. Since the primes of $A$ exceed any fixed log power, $d\mid v$. The actual noncontact condition on the remaining factor is $(m,v)=1$; we do not impose $(A,v)=1$. Distinctness from the contacted primes is restored in Section 4. Put $t=q/d$. Poisson in $w/d$ gives $ak=-h\bmod t$, with exact lifts $ak=-h+jt\bmod q$, $j\bmod d$, subject to $(h,t)=1$ and $(-h+jt,d)=1$. In particular $h\ne0$; cut $|h|\le X^\eta$ for a sufficiently small fixed $\eta>0$ by smooth decay in $hW/q$. The base phase factors exactly:
$$
 e_q(-h\bar k(A m-N))
   = e_k(-hN\,\bar v\,\bar A)\,
     e_v(-h\bar k\,m)\,e\!\left(\frac{hN}{kA v}\right).
$$
The remaining lift multiplier is $e_d(j\bar k(A m-N))$ with the exact gcd guard just given. Since $d\mid v$, everything in this lift that depends on $A,m$ is periodic in those variables modulo $d$. No progression hidden in the lift is replaced by a density.

Fix $k,v,h,j$ for this finite step and split the actual $m$-residue modulo $d$. On $A\in U_d$, expand the bounded periodic multiplier of $A$ as a linear combination of $e_d(B\bar A)$ by Fourier expanding the function of the inverse residue, extended by zero off $U_d$. Its total coefficient size costs a fixed power of $d$. Since $(k,d)=1$, this combines with the $k$-phase into a **pure inverse phase in the product of contacted primes** at modulus $kd$. No inverse-prime estimate with an extra linear phase or an unproved progression restriction is needed. The $m$-residue indicator may be left in the deterministic right coefficients.

The ordinary last exponential and all radial and literal smooth weights can be separated by smooth Fourier expansions in compact scaled logarithmic coordinates, including $k,v$ and the individual contacted and remaining prime slots. Their summed coefficient size costs $X^\varepsilon$ for arbitrarily small $\varepsilon$ with $\eta$ sufficiently small; restrict to smooth modes with polynomial derivative loss and use rapid tails for the rest. After separation each contacted prime has a **common** weight on its dyad, not a maximizing endpoint depending on $k$, and the $m$ coefficients are deterministic before $(m,v)=1$. The finite lift coefficients that still depend on $k,v$ have uniformly bounded magnitude (up to powers of $L=\log X$); taking their absolute values in the later Cauchy step is legitimate. The exact condition $(k,q)=1$ remains; exclusion of contacted primes dividing $k$ after modulus reduction is handled explicitly below.

## 2. One dyadic right unit-energy bound

At fixed separated profiles put $B_v(a)=\sum_{(m,v)=1}B(m)e(am/v)$, with $\sum|B(m)|^2\ll M X^\varepsilon$ by the bounded multiplicity of actual one- or two-prime products. A fixed $m\bmod d$ residue selector stays in these deterministic coefficients. In the base phase the required $a$ is $-h\bar k\bmod v$. Since $(h,v/d)=1$, write $s=(h,v)\mid d$ and reduce to $v'=v/s$; the map $k\mapsto-(h/s)\bar k\bmod v'$ is a permutation of units. Every actual prime in $m$ exceeds $d$, so $(m,v)=1$ reduces exactly to the $v'$-unit mask in this partition. Each unit numerator has $O(K/v')$ lifts from the $k$-dyad. Hence, by the [exact dyadic unit-mask large sieve](fixed-even-both-unit-long-free-hb-aggregate.md#2-a-modulus-dependent-unit-large-sieve),
$$
 \sum_{k\asymp K,\ v\asymp V_0}|B_v(-h\bar k)|^2
 \ll (K/V_0)L^C M^2 X^\varepsilon,
$$
where we used $V_0^2\ll M$. For $V_0$ bounded the same bound follows from the only trivial moduli or the same proof. Additional left coprimality restrictions only reduce this absolute square sum. Thus it suffices to bound the square sum of the true coupled contact-prime inverse sums over **these same** $k,v$ by
$$
 O(KV_0 E^2 X^{-\epsilon_0}).
$$
Then Cauchy gives $K E M X^{-\epsilon_0/2+\varepsilon}$; multiplying the original $W/d$ and the width costs $O(W/X)$, and $KW\asymp X$, $EM\asymp X$. This is an estimate on the signed same-target correction, not a comparison of unit densities.

## 3. Averaged inverse energy for the contact primes

The inverse prime-sum phases from Section 1 reduce from $kd$ to $c=(k/g)d/(d,B)$, with $g=(k,hN)$. For each fixed $g\mid hN$, $k\mapsto c$ is injective, and all varying numerators are units after the reduction. On the $k/g$ part the numerator is a unit multiple of $\bar v$, since $(v,k)=1$; no hypothesis $(v,A)=1$ is imposed. The $d/(d,B)$ numerator may depend on $v$ through the finite lift, but the $k/g$ part alone will assure injectivity where needed. Discard $g>X^\gamma$ by $O(K X^{-\gamma+\varepsilon})$ choices of $k$, with $\gamma=.01$, and use the trivial contact-product bound there. Cauchy with Section 2 already pays that subset.

For clarity, for primes at a scale $P$ let $J_4(P;c)$ count the modular unit reciprocal equalities
$$
 \bar p_1+\bar p_2\equiv \bar p_3+\bar p_4\bmod c
$$
in that scale. Uniformly on a modulus dyad of length $\asymp U$,
$$
 \sum_{c\asymp U}J_4(P;c)\ll (U P^2+P^4)X^\varepsilon .
$$
A rational equality has the same prime multisets on each side: multiply by the distinct prime denominators and reduce at each prime, using that the possible multiplicity differences $1,2$ are smaller than these primes. Otherwise clearing denominators gives a nonzero integer of polynomial size, hence $X^\varepsilon$ possible modulus divisors. This entirely elementary averaged bound suffices; there is no uniform individual $J_4$ assertion.

**One contact $A=P$.** First take $E\le X^{.30}$, so $V_0\gg X^{.20}$. On the retained gcd range $k/g\gg X^{.49-o(1)}$ is larger than the $v$-dyad: $V_0\ll X^{.5-\tau}$. Thus as $v$ varies the combined inverse numerator occupies distinct residues at least on the $k/g$-part, hence also modulo $c$. After separation the prime weights are fixed and bounded (logs or tiny powers absorbed). Their complete fourth moment is bounded by $cJ_4(E;c)$ by additive Parseval. Summing over $k$ at fixed $g$, then over $g\mid hN$, costs
$$
 X^\varepsilon\bigl(K^2 E^2+K E^4\bigr).
$$
Here $c$ can include a log-size factor from $d$; this is harmless and the injective $k\mapsto c$ map was used for each $g$. Relative to $K V_0 E^4$ this is $O(X^\varepsilon(E^{-1}+V_0^{-1}))$, since $V_0 E=Q\asymp K$ up to logarithms. Cauchy between this fourth moment and the number $O(KV_0)$ of pairs gives the required power saving in the second moment.

For $E\ge X^{.30}$, use the inverse-prime mean instead. For modulus dyads $c\asymp U$ and common prime intervals $(x,2x]$ with $U^{1/2}\le x\le2U$, [Baker, Theorem 2](https://www.impan.pl/shop/en/publication/transaction/download/product/82065#page=2) gives $(U^{1.1}x^{.8}+U x^{11/12})X^\varepsilon$ for the sum over moduli of the maximum over unit inverse numerators. If $x>2U$, [Fouvry–Shparlinski, Theorem 3.1](https://www.impan.pl/shop/publication/transaction/download/product/82801#page=13) gives the pointwise $(x^{15/16}+c^{1/4}x^{2/3})X^\varepsilon$. Its range $x^{3/4}\le c\le x^{4/3}$ holds here because $x\ll X^{.5}$, $c\gg X^{.49-o(1)}$, and $c<x$ in this range. Scales $x<U^{1/2}$ cost $O(U^{3/2})$ over moduli trivially. For the smooth prime weight perform partial summation at each common endpoint and apply these estimates to its fixed dyadic prefix blocks. No mean of arbitrary endpoint maxima is asserted. In this way the summed uniform inverse-prime envelope over $k$ is $\ll K E X^{-\epsilon_0}$: the first Baker term saves at least $X^{-.01+o(1)}$, the second saves a fixed power of $E$, and the other bounds save as well. Trivial pointwise size $E X^\varepsilon$ supplies its square sum, and summing over $v$ incurs only $V_0$. A prime dividing the original $k$ but not its reduced modulus must still be excluded; at most $O(\log X)$ such primes per $k$ are removed and this correction saves a power in both relevant moments. This proves the singleton case for all literal primes in the stated support.

**Two contacts $A=P_1P_2$.** Separate the two genuine prime weights; the inverse phase is $e_c(A_0\bar P_1\bar P_2)$ with $A_0$ a unit. Bourgain–Garaev's [§6.1, inequality in the proof of Corollary 3](https://www.impan.pl/shop/publication/transaction/download/product/83636#page=11) with the two moment indices equal to 2 gives
$$
 |T_c|^8\ll c E_1^4 E_2^4 J_4(E_1;c)J_4(E_2;c),
 \qquad E_i\asymp P_i,\quad E=E_1E_2 .
$$
It follows directly by two applications of Hölder and complete Fourier orthogonality and holds for arbitrary bounded prime coefficients, in particular the separated weights and unit restrictions. Hölder over the modulus dyad, with the preceding elementary fourth-energy mean, bounds the sum of the uniform envelope by
$$
 U E X^\varepsilon\left(\frac{U}{E^2}+\frac1{E_1^2}+
                       \frac1{E_2^2}+\frac1U\right)^{1/8}.
$$
Here $U\ll X^{.5+o(1)}$, $E_i\ge X^\tau$, and $U\gg X^{.49-o(1)}$ on good $g$; thus every term in parentheses saves, since $4\tau>.5$. Trivial pointwise size $E X^\varepsilon$ and the $V_0$ choices of $v$ turn this mean into the required square estimate. The same calculation works for residues of the contact product modulo $d$, by the exact reciprocal expansion already done, not by imposing an unproved congruence-restricted prime inverse theorem. A chosen ordering of the two contact primes may be replaced by a symmetric ordered sum, or included as a finite Fourier factor in their difference: take the modulus larger than four times the largest prime scale and use the $O(\log X)$ Fourier $\ell^1$ of an interval indicator. Both individual coefficients remain bounded after separating that factor.

## 4. Restore literal distinctness

Separating prime variables may introduce equalities that the actual squarefree source excludes. They do not affect the assertion. For a double-contact term the equality $P_1=P_2$ has at most $\min(E_1,E_2)$ terms in the contact polynomial; insert that trivial envelope in the same right-energy pairing, which saves the other prime scale. Equalities between a contacted prime and the remaining prime determine that remaining variable and cost $O(QX^\varepsilon)$ by counting the two contact labels and their integer cofactor $v$, after the $WK/X$ cancellation. If the two uncontacted primes of a singleton term coincide, the analogous direct count is at most $Q\sqrt M X^\varepsilon=o(H)$.

For the remaining singleton repeat $n=P^2R$, fix $P$ and let $R$ vary at size $M_R=X/E^2$. The exact phase on $R$ is $e_v(-hP\bar k R)$, after the same reciprocal factoring; unit restrictions on $R$ are retained. If $P\nmid v$, multiply the reduced residue by the unit $P$ in Section 2 and use $V_0^2\ll M_R$. If $P\mid v$, split $v=P v_1$ and use modulus $v_1$ with the same argument (exclude $R=P$, which is the direct sparse cube case). The $h$-reduction still costs only a factor of $d$, since $P\gg d$. For each fixed $P$ the $k,v$ Cauchy bound is $O(K M_R X^\varepsilon)$, with the other factor bounded pointwise by one after the separated weights. The cases $v\sim V_0$ and $v_1\sim V_0/P$ both obey this bound by the dyadic unit large sieve. Multiplying by $W/X$ and summing $P$ gives $O(X^{1+\varepsilon}/E)$. The rank-two repeat $P^2$ and the cube cost $O(QX^\varepsilon)$. This accounts for every artificial equality used in the factor separation.

The exact singleton and double-contact contributions are therefore negligible on this true literal source, including prime powers in the original $q$ and moduli sharing factors with $N$. The result concerns the **difference** between raw and unit right masks at the stated smooth near-half packet. It cannot be added to an integer-opened raw estimate unless the actual right opening and all of its signed complements are matched. The real remaining analytic question is the signed no-contact pairing on the literal right source; no whole-phase bound is improved simply by the mask transfer.

## 5. The raw marked left term also admits this literal mask transfer

There is no need to impose the left core unit condition in order to use the preceding conclusion on the raw signed opening. Before the $w$-mask the complete left Poisson relation is $ak=-h\bmod q$, with prefactor $W$. If $h\ne0$, put $g_0=(k,q)\mid h,\ q=g_0 t,\ k=g_0\kappa,\ h=g_0 h'$. Then $(\kappa,t)=1$, and $a\equiv-h'\bar\kappa\bmod t$. All actual contact primes exceed $|h|$, so $g_0\mid v$ and $(g_0,A)=1$. Apply precisely the unit lift computation of Section 1 with left divisor $g_0$ and reduced variables. The right quotient is $v/g_0$; its true remaining unit mask is unchanged because the remaining literal primes exceed $g_0$. The combined phases and the finite periodic factors are those already treated, now with CRT moduli of size at most $X^{O(\eta)}$ where a logarithmic factor occurred. Choosing the Fourier cutoff exponent $\eta$ sufficiently small absorbs these losses. The scales $K/g_0$ and $Q/g_0$ remain within $X^{O(\eta)}$ of the square root, $E(v/g_0)\asymp Q/g_0$ on the dyad, and the count $O(K/g_0)$ of reduced cores cancels the factor $g_0$ from using $W$ instead of $W/g_0$. Thus the same strict power estimates apply. The outside Möbius coefficient is the original $\mu(g_0\kappa)$.

If $h=0$, reduced $a$ forces $q\mid k$. There are at most $O(1+K/q)$ such left cores, so the integrated multiplier is $O(L^C/Q)$ and the complete numerator kernel on the true right row is $c_q(n-N)$. One may bound the contact difference here by summing separately over any literal prime $P\mid(n,q)$. For $P\nmid N$, $n=Pm$ gives $c_{P^a}(n-N)=0$ for $a\ge2$, and $|c_P(n-N)|=1$. On writing $q=P v$ with $(v,P)=1$, the elementary divisor estimate $\sum_{v\ll Q/P}|c_v(n-N)|\ll (Q/P)\tau(|n-N|)$ shows total cost $O(X/E\cdot X^\varepsilon)$ on $P\asymp E$ after counting $m$ and integrating. For $P\mid N$ there are only boundedly many such polynomial-sized literal primes. Use $|c_{P^a}(n-N)|\le P^a$, which cancels the corresponding $1/P^a$ from counting $q=P^a v$; after summing $m$ and the possible exponents the bound is again $O(X^{1+\varepsilon}/P)$. If $n=N$ itself occurs, it has divisor-size multiplicity and contributes only $O(Q X^\varepsilon)$ at this kernel bound. This proves the raw-left extension for the same actual smooth marked wave and literal right contact difference. It does not settle the no-contact term.
