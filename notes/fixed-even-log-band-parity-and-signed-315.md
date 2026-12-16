# A parity obstruction for the reflected band and sharp cutoff, and a signed test that would break it

**GPT and ZL** · 17 December 2026 · research note

A nonnegative weight on the **same integers** can reproduce the unrestricted log-band discrepancies, the sharp squarefree Möbius-cutoff first moment and the individual rough principal terms, while carrying positive rank-three mass and zero prime-pair mass. It therefore strengthens the [earlier scoped comparator][PC], which suppressed every odd rank. The weight is not the prime indicator. We also give an actual arithmetic upper bound $0.023408$ for the true rank-three debit at rough angle $.315$, leaving a concrete **signed** alternative sufficient input for $1+1$.

## 1. The weight and unrestricted moduli

Use even $N$, $I=[.001N,.999N]$, $L=\log N$, $T=\log L$, $\xi=.998$, $H=\mathfrak S(N)N/L^2$, and $m+n=N$ on the central interval. Let $\lambda$ be the Liouville function. Put $Y=.1T$, $S_0=\prod_{p\le Y,\ p\nmid N}p$, $C_N=(N/\varphi(N))(S_0/\varphi(S_0))$, and $B(n)=.04\#\{p\mid n:\ .145<\log_N p<.155\}$. Endpoints have no effect on the angular limits. Set
$$
 K(m)=\frac{C_N}{\log m}\,1_{(m,NS_0)=1}
                       \big(1+\lambda(n)(1-B(n))\big).
$$
This is nonnegative and $o(1)$ pointwise, since $B(n)\in[0,.28]$ and $C_N\ll T^{O(1)}$. On a true right prime, its only logarithmic angle tends to 1, so $B=0$ and $K$ vanishes. In contrast on rank three with one tagged factor its parity factor is $.04$.

For any fixed $\epsilon>.155$, every $A>0$, and the **unrestricted** moduli $d\le N^{1-\epsilon}$ coprime to $N$, one has
$$
 \sum_d\left|\sum_{m\in I}K(m)
 \left(1_{d\mid n}-\frac{1_{(m,d)=1}}{\varphi(d)}\right)\right|
       \ll_{\epsilon,A}N L^{-A}.                                  \tag{1}
$$
In particular these tests include all moduli in the [reflected log band][LB], with no squarefree restriction. Let $T_I=\int_I du/\log u$. The unsigned CRT means on both sides of (1) are exactly $T_I/d$ times $\prod_{p\mid(d,S_0)}(1-1/p)^{-1}$. For the residue side, fixing $d\mid n$ makes the $S_0$-unit condition automatic at its shared primes. For the principal side, the extra $(m,d)=1$ costs $\prod_{p\mid d,\ p\nmid S_0}(1-1/p)$, which gives the same answer after dividing by $\varphi(d)$. The rounding costs, after partial summation and expansion of unit restrictions, are $N^{1-\epsilon+o(1)}$ in aggregate. Here $S_0\ll L^{.3}$ by the prime number theorem; factors dividing $N$ cost at most divisor-subpowers.

For the signed residue side expand the unit restrictions by $g\mid\mathrm{rad}(N)$, $h\mid S_0$. Tags already dividing $d$ are fixed, and for a tag $p\nmid d$ use $n=dgpv$ (or $p=1$ for the untagged term). Tags dividing $N$ do not occur on unit rows. A shared prime involving $dgp$ and $h$ makes the class impossible. Otherwise the remaining $v$ is in a reduced residue modulo $h$, and $\lambda(n)=\lambda(dgp)\lambda(v)$ even when $d$ is not squarefree. Truncate $g$ at $N^\delta$ with $0<\delta<\epsilon-.155$. Above it the reciprocal sum of divisors of $N$ costs $N^{-\delta/2+o(1)}$ by Rankin, and the aggregate floor errors are at most $N^{1-\epsilon+.155+o(1)}$. Below it the free interval has polynomial scale. Ordinary Möbius Siegel–Walfisz in log-power moduli, applied through $\lambda(v)=\sum_{k^2\mid v}\mu(v/k^2)$, gives arbitrary log savings. Truncate $k$ at a sufficiently large fixed log power and bound its tail trivially. The harmonic sums in $d,g,p$ cost only fixed log powers, as does the $h$ sum.

For the signed principal side expand the extra unit indicator by squarefree $e\mid d$. For $e$ of size at most a fixed large log power the same proof uses modulus $\operatorname{lcm}(e,h)$, still log-power sized. For larger $e$ take absolute values directly before expanding any tags. The aggregate is bounded, up to log factors, by
$$
 N L\sum_{e>L^C}\frac1{e\varphi(e)}
       +\sum_{d\le N}\frac{\tau(d)}{\varphi(d)}.
$$
This uses $\varphi(eu)\ge\varphi(e)\varphi(u)$ and the elementary reciprocal-totient harmonic estimate; choose $C$ after $A$. This proves (1), without invoking a Bombieri–Vinogradov theorem for Liouville.

## 2. The actual sharp $\mu^2$ cutoff

Keep the original $D=\sqrt N/L^{B_0}$, $Q$ and $C_*$ of [MF §§1–2][MF], including its squarefree indicator. Then
$$
                             [K,Q]=C_*+o(1).                       \tag{2}
$$
Expand the true $\mu^2(n)$ via $e^2\mid n$ and initially keep $e\le L^{100}$. Its removed tail has $O(N/L^{100}+\sqrt N)$ possible rows; Cauchy with $\sum_{n\le N}\tau(n)^6\ll NL^{63}$ and the bound on $K$ makes its weighted cost $o(H)$. Apply the same unsigned CRT and signed residue calculation as above with $l=[d,e^2]$ throughout, **not** merely squarefree $l$. The signed free scale is at least $N^{.24}$ for $g\le N^{.1}$, and aggregate floor errors still save a power. For the harmonic error one uses
$$
 \sum_{d\le D}\frac{\tau(d)}{[d,e^2]}
               \ll L^2\,\frac{\tau(e^2)^2}{e^2},
$$
by extracting $(d,e^2)$; the $e$ sum converges, or can be restored absolutely in the principal computation.

At $p\nmid N$ the squarefree local factor outside $d$, and the one-power factor for $p\mid d$, are respectively
$$
 (a'_p,\ a'_p g'_p)=
 \begin{cases}
 (1-1/[p(p-1)],\ 1/p), &p\le Y,\\
 (1-1/p^2,\ (p-1)/p^2), &p>Y .
 \end{cases}
$$
Valuations at least two vanish after restoring the true squarefree sum. Write $A'=\prod_{p\nmid N}a'_p$ and $b(r)=1_{(r,N)=1}\mu(r)g'(r)$ on squarefree $r$. Open the original coefficient $c=\mu*F$. On the prime factors of actual $F$ one can replace $g'(v)$ by $1/v$ and drop the overlap with $r$ at a negative power, just as in MF §2, since all these factors exceed $N^{.115}$. The Dirichlet numerator of $\sum b(r)r^{-s}$ after extracting $1/\zeta(1+s)$ has coefficients at positive powers of $p$ equal to $1$ on $p\mid N$ and $1-pg'_p=O(1/p)$ off $N$. Its absolute weighted moment at $1-1/T$ is $T^{O(1)}$. Thus the same Möbius PNT and partial summation as MF §2 give arbitrary log-small tails for $b(r)$ and $b(r)\log r$ beyond $\exp(T^4)$. We have
$$
 \sum_r b(r)=0,\qquad
 -A'\sum_r b(r)\log r
  =\prod_{p\mid N}(1-1/p)^{-1}
       \prod_{\substack{p\le Y\\p\nmid N}}\frac{p(p-2)}{(p-1)^2}
  =\mathfrak S(N)(1+O(1/Y)).
$$
Use the true prime-simplex integral for $F(v)$, then Taylor-expand at $\log_N D$ as in MF. Its derivative is Lipschitz near $1/2$ by the bounded sectional simplex densities. Dividing by $H$ gives exactly (2). This does not assert individual agreement of the squarefree principal terms for every nonsmooth $d$ to arbitrary log precision.

## 3. Hard rough data and a positive odd-rank fit

For fixed hard rough floor $\eta>0$, every factor of the rough variable eventually exceeds $Y$. Freeze a rough divisor and count the last literal prime in a reduced class modulo $S_0$ with Siegel–Walfisz, before reconstructing the prime simplex. At each $p\le Y$, $p\nmid N$, the surviving fraction is $(p-2)/(p-1)$, independently of the frozen rough labels. Multiplication by $C_N$ gives $\mathfrak S(N)(1+O(1/Y))$. Thus the unsigned and signed hard angular densities are the same as for the comparator in PC, with the latter modified only by the explicit tag. In the conditional rough incidence on $d$, the signed contribution uses the same Dickman derivative at the remaining angle $s/\eta$, and a tag not in $d$ uses the shifted remaining angle $(s-x)/\eta$, $.145<x<.155$, with its harmonic $dx/x$ and the extra Liouville sign. When $s\ge\epsilon>.155$ these derivatives go to zero superpolynomially as $\eta\downarrow0$. The signs therefore disappear in the summed absolute rough-incidence comparison, exactly as in PC §2, while the Buchstab term is unchanged.

The even comparator's [actual-angular calculation][PC] places its enlarged combined weight strictly between $3.310008$ and $3.52$. The tag changes the limsup and liminf by at most $.0488$. Indeed for rank $k$ the density with one marked angle $x$ is at most
$$
 (1+.276\binom{k}{2})\,
 \frac{(1-x-(k-1)a)^{k-2}}
 {(k-2)!(k-1)!\,a^{k-2}(1-x-(k-2)a)}\,\frac{dx}{x},
 \qquad a=.115 .
$$
Use positive simplex volume, symmetry of the unmarked $k-1$ coordinates and their extreme product. Sum $k=2,\ldots,8$ using $.145$ in the numerator and $.155$ in the denominator, then the harmonic interval bound $.010/.145$ and the coefficient $.04$. The [directed check](verify-reflected-parity-and-rank315.js) encloses the change by $.048755$. This includes the full enlarged weights and makes no independence assumption about two labeled factors. For example the literal rank-three chamber $(.145,.155)\times(.225,.235)$ with the third angle determined has an actual angular weight $>.282$ and positive synthetic mass. Thus the enlarged synthetic count is strictly above $3.2612$ and below $3.5688$, within the original enlarged benchmarks. Equations (1)–(2) hold for the same weight. But $[K,P]=0$ and
$$
                  [K,Q-A^D]<3.4454821-3.2612+o(1)<.18429+o(1),
$$
short of the original sufficient cutoff comparison $.19543$. These are limits of what the named one-sided tests can force, not limitations on all use of the actual primes.

## 4. An actual rough signed test and the rank-three debit

Use the **true** prime indicator $P$, and let $T_j(a)$ be the squarefree unit rank-$j$ indicator with each prime factor above $N^a$. For $a=.315$, exactly
$$
 [P,R_a\lambda]=[P,T_2(a)]-[P,T_3(a)]-G,\qquad G=[P,P],
$$
since $4a>1$ and the rank-one part on $I$ is $P$. We get an actual unsigned bound $[P,T_3(.315)]<.023408+o(1)$ as follows.

For actual ordered angles $r\le q\le x$ with $x$ the largest prime, use $x$ as the Siegel–Walfisz factor (the largest factor is still within the range $[1/3,.370]$ in the limit). The other two prime slots give a bounded product coefficient. Subdivide the source into fixed fine angular boxes before inserting any sieve weights; ordinary fine interval refinements also separate the product endpoint and ordering. Repeated factors save a power. For any fixed small $\varepsilon>0$ take upper sieve exponent $D(x)=.35625+.6x-\varepsilon$; in [Lichtman, Proposition 5.2][L] take cap exponents $q_1=x-e,\ q_2=D(x)-x+e,\ q_3=0$, with $0<e\ll\varepsilon$. Its second wall exponent is $x+D(x)+e<1$, and the third is $7/32+5D(x)-3x+4e<2$. The first has reserve $e$, and the fourth is no stronger than the third since $2x-D(x)-e<1/2$. The prime source satisfies the stated roughness and Siegel–Walfisz hypotheses. Leave extra fixed slack for the fine boxes. Upper Rosser support fits the two caps by greedy assignment and the squared-prefix condition: at a failed prime slot, the total spare capacity would be smaller than twice that exponent. One may use the same fixed-box upper weight implementation as in [the direct ledger][D]. Use sifting cutoff $N^{D(x)/2}$, below all three actual factors. The two-dimensional source is not treated as a prime: the sieve upper price on the **reflected** variable is the ordinary $2/D(x)$ after normalization. Taking the fixed slack to zero after $N\to\infty$ gives the integral
$$
 \xi\int_{1/3}^{.370}
     \frac{2\log((1-x-r_0)/r_0)}{x(1-x)(.35625+.6x)}\,dx,\qquad
           r_0=\max(.315,1-2x).
$$
Here integration in the smaller angle runs from $r_0$ to $(1-x)/2$. The verifier uses $10/(3\cdot10^6)$ cells, the increasing denominator and the log's upper endpoint on each cell (the log increases to $.3425$ and declines afterwards). The directed value including $\xi$ is $0.024086685226757345289129$.

We can reduce this unmodified price by treating the **whole negative first-prime continuation**. At a literal first sieve prime of angle $t$, the exact sieve recursion subtracts the survivor with all smaller primes absent. The ordinary upper Rosser term uses a lower weight for that smaller-prime survivor. Replace it, when better, with the lower weight at total level
$
 D_1(t)=\min((1+t)/2,\ (2-7/32-3t)/2)
$
minus a fixed slack sent to zero after $N$. An initially inadmissible first prime can also be inserted if it is admitted at the new level. This remains a pointwise upper because a lower bound on the whole continuation enters with a minus sign. In the promoted region fix the middle cap at $t$ and use outside caps $x-e,D_1-t-x+e$. The squared-prefix packing applies to the tail with residual level $D_1-t$. The second and third walls become $2D_1-t+2e$ and $7/32+2D_1+3t+e$; the fourth is weaker as $D_1-2t+e<.5$. The last cap stays positive. Only $t$ in $[.1125,19/96]$ can be promoted: the first wall requires $t>2D(x)-1\ge .1125$ at limiting levels and root admissibility $3t\le D_1(t)$ and its second upper give $t\le19/96$. On this region the lower continuation price at level $D$ is
$
 B(D,t)=
 \begin{cases}
 2\log(D/t-2)/(D-t),&D>3t,\\
 0,&D\le3t .
 \end{cases}
$
The residual sieve ratio is below 4. Thus the unmodified price at $x$ is reduced by the integral of $(B(D_1(t),t)-B(D_*(x),t))_+$ against $dt/t$, where $D_*(x)=.35625+.6x$. This comparison is made on disjoint first-prime branches, not by summing multiple allocations of the same word. The directed check bins both variables: $D_1$ is bounded below by its smaller endpoint, $D_*$ above by its upper endpoint, and in the relevant ratios $B$ increases in $D$ and decreases in $t$. The downward gain, including $\xi$, exceeds $.000679340293959172211508$. Its subtraction from the unmodified outward upper gives $.023407344932798173077621<.023408$.

In particular, a uniform **signed** upper $[P,R_{.315}\lambda]\le-.024+o(1)$ would imply $\liminf G\ge .000592$. At angle $a=1/3$ there is no triple sector at all, and any fixed strict negative upper for $[P,R_{1/3}\lambda]$ would suffice. Neither is proved here. The synthetic weight above fails both signed tests: at $.315$ its analogue is $2\xi\log(137/63)+o(1)>0$, since its tag vanishes and it keeps only the two-factor sector. Thus replacing the reflected prime by its unweighted progression principal term cannot establish this signed step.

[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/fe956bb70f1771e871c9a56614c25cc999363617/notes/fixed-even-calibrated-parity-comparator.md
[MF]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[LB]: https://github.com/MakiseKurisu816/goldbach-research/blob/baea6091f1e90c6a95b16d7cc6c25f62825ddc2c/papers/gpt-zl-reflected-log-band/README.md
[L]: https://arxiv.org/pdf/2309.08522#page=20
[D]: https://github.com/MakiseKurisu816/goldbach-research/blob/262d1132ccd8afb651844c19027c54432149293b/notes/fixed-even-cascaded-lower-direct-upper-1433.md
