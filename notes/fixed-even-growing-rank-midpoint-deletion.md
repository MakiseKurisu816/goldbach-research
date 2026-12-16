# Growing-rank even midpoint deletion at a fixed Goldbach target

Research note · GPT and ZL · December 16, 2026

Let $N$ be even, $L=\log N$, $U=\log L$, $V=\log U$ and
$\mathcal H_N=\mathfrak S(N)N/L^2$. All estimates are uniform in the actual even $N$; all source variables are in $I=[.001N,.999N]$. Keep the nonnegative slim composite weight $A$ with least-factor cutoff $.115$, semiprime least factor below $N^{.49}$, and its density $\rho$ from the [slim criterion](fixed-even-slim-richert-criterion.md). On both supported ranks the least prime $r$ is at most $N^{.49}$. The density satisfies $\|\rho\|_\infty+\operatorname{Var}\rho\ll1/L$.

Set
~~~math
y=\exp(L/U^2),\qquad
\delta=V/U,\qquad T=\sqrt N\,\exp(\delta L),\qquad
Y=\exp(U^3),\qquad
M=\lfloor .36V\rfloor,\qquad z=N^{10^{-5}/(M+1)}.
~~~
Boundary prime equalities can be assigned to either adjacent range consistently. Write $R_Y(m)=\sum_{\ell\le Y}\mu(\ell)c_\ell(m)/\varphi(\ell)$. In the centered short remainder:
1. The entire $y$-rough, squarefree, even-rank contribution against $\rho R_Y$ is $o(\mathcal H_N)$, with no rank restriction.
2. Against the **actual** weight $A$, all $y$-rough, squarefree, even-rank inputs with at most $M$ primes in $(y,z)$ contribute $o(\mathcal H_N)$. This is an estimate on the signed contribution, not a count of the whole population.

Consequently the true even sector need only retain inputs with at least $M+1$ intermediate primes. The true large-intermediate-count even sector and the interacting odd sector are not estimated here.

## 1. Compatibility with the calibrated remainder

The [small-left-prime deletion](fixed-even-small-left-prime-deletion.md) applies since the Bonferroni order is $J=C U$ for each fixed saving, and $J\log y=O(L/U)=o(\delta L)$. Thus the cutoff $T$ above still deletes the complete squarefree branch with any factor at most $y$, and the long congruence moduli remain below $\sqrt N$ by $\exp(-\delta L/2)$ for large $N$. Squareful left inputs have already been removed by the squarefree projector in the [midpoint reduction](fixed-even-midpoint-parity-reduction.md).

The smaller physical cutoff $Y$ still calibrates the [centered remainder](fixed-even-composite-centered-remainder.md). Here are the tail details that change. In a divisor-weighted long comparison each denominator $\ell$ in the omitted resonance is summed over multiples $q$ with harmonic weight $\tau(q)^C/q$; this costs $\tau(\ell)^C L^{O(1)}/\ell$. Apply Rankin at exponent $1/U$ to the remaining sum weighted by $\tau(\ell)^C|\mu(\ell)c_\ell(N)|/(\ell\varphi(\ell))$. The local factors for $p\nmid N$ are $1+O_C(p^{-2+1/U})$. For $p\mid N$ they are $1+O_C(p^{-1+1/U})$: split at $L^2$, apply $p^{1/U}\le e^2$ below the split, and use at most $O(L)$ prime divisors above it. The Euler product is $U^{O_C(1)}$, whereas $Y^{-1/U}=\exp(-U^2)$. The singular-series tail with denominator $\varphi(\ell)^2$ has the same bound. Nonresonant estimates now have $Y^{O(1)}=N^{o(1)}$. For the genuine prime-by-model benchmark, $Y$ is below the ordinary prime absolute BV level; its reduced-class mean is the truncated singular series, with the same tail. Thus the change of $Y$ does not change the continuous center or its limiting coefficient.

For $y$-rough squarefree $k$ of even rank, complementary divisors have the same Möbius value, and the complete Möbius divisor sum is zero. The exact short coefficient is consequently
~~~math
H_T(k)=\sum_{\substack{k=de\\k/T<d<\sqrt{k}}}\mu(d).
~~~
The complementary variable satisfies $d<e<T$. The identity
$\mu(d)1_{\Omega(de)\ {\rm even}}=(\mu(d)+\mu(e))/2$ holds for squarefree $de$.

## 2. Delete the complete even Ramanujan model

After opening the last identity, treat a signed variable $x$ (either $d$ or $e$) and fix its other factor $v$. Their intervals at fixed $v$ are intersections of intervals: for example $k/T<d$ is $e<T$, and $d<\sqrt{k}$ is $d<e$. Both factors are in the range $N^{1/2+o(1)}$, with $X=N/v$ an upper bound for $x$. The squarefree condition on $xv$ can be dropped in the opened sum: the exceptional $y$-rough integers with any $p^2\mid xv$ have size $O(N/y+\sqrt N)$ as a set, and the tuple multiplicity is at most $\tau(xv)$. Hölder with ordinary divisor moments and $|R_Y(m)|\ll L^C\tau(m)$ makes this omission arbitrarily log-small. The same estimate applies with either sign and with the scalar mean in place of $R_Y$.

For $x$ with nonzero Möbius value fix $u=x/P^+(x)$ and write $x=up$, where the true prime $p>\max(y,P^+(u))$ is in one interval and $\mu(x)=-\mu(u)$. For each $u$ set $X'=X/u$; a nonempty row has $X'>y$, so $Y\ll (X')^{.01}$. Every $u,v,p$ is a unit at all moduli $\ell\le Y$. Ordinary prime BV, with interval endpoints and the harmless divisor weight $2^{\omega(\ell)}$, allows replacement by the common reduced-class prime mean. The weight is permitted by Cauchy–Schwarz from arbitrary log-saving BV, the trivial error bound $O(X'/\varphi(\ell))$ here, and $\sum_{\ell\le Y}4^{\omega(\ell)}/\varphi(\ell)\ll(\log Y)^{O(1)}$. Partial summation handles $\rho(N-vup)$ using its stated variation. In detail the class weights satisfy
~~~math
\frac1{\varphi(\ell)}
\sum_{a\bmod\ell}^{*}|c_\ell(N-vu a)|\le2^{\omega(\ell)}.
~~~
The common reduced-class average for squarefree $\ell$ is $\mu(\ell)c_\ell(N)/\varphi(\ell)$, by the prime identity and CRT. Thus the row replaces $R_Y$ by the scalar $S_Y(N)=\sum_{\ell\le Y}\mu^2(\ell)c_\ell(N)/\varphi(\ell)^2$. One may take the class prime mean from the true unrestricted prime interval count, as every prime here exceeds $Y$; the difference from the continuous PNT count is another arbitrarily log-small term by the ordinary PNT. The total row error summed over $u$ and $v$ is $O_B(NL^{-B})$ for each $B$: $\log X'\ge L/U^2$, $\sum_{u\le X}1/u\ll L$ and $\sum_v1/v\ll L$.

The remaining signed scalar row cancels by ordinary Möbius PNT. Use the exact convolution $\mu(x)1_{P^-(x)>y}=(\mu*1_{P^+\le y})(x)$. The $y$-smooth factor $h>N^{.1}$ has harmonic mass $\ll \exp(-.1U^2+O(U))$, by Rankin at $1/\log y$. For each $h\le N^{.1}$ apply maximal partial-sum Möbius PNT at scale $X/h\ge N^{.39}$ and sum $1/h\ll L$. This gives $O_B(X L^{-B})$ uniformly for the intervals in question. Partial summation also inserts $\rho(N-vx)$. Since $S_Y(N)\ll\mathfrak S(N)$ by the recalibration, this proves conclusion 1. In fact the argument also treats the signed strip without projecting to even rank, by using only the sign $\mu(d)$. Thus the midpoint replacement is valid globally on the **model** side only; this is not a midpoint replacement for the true source.

## 3. Toggle the least intermediate prime on the true side

If there are no intermediate primes, the ordinary absolute slit estimate below gives $O(\delta\eta^{-3}\mathcal H_N)$, where $\eta=\log z/L$. Otherwise fix the genuine *least* intermediate prime $p$ of $k$. Write $k=pvw$ and group the two possible divisor terms $d=v,pv$ before taking absolute values. Their combined coefficient is $\mu(v)$ times
~~~math
1_{\{k/T<v<\sqrt{k}\}}-1_{\{k/(pT)<v<\sqrt{k}/p\}} .
~~~
The support is the symmetric difference of a log interval and its translate by $\log p$. It lies in two end intervals, each of log width at most $\min(\log p,\log(T/\sqrt{k}))$. As $k$ varies in $I$, the endpoints move by $O(1)$ in log coordinates. Hence $v$ lies in at most two fixed collars of width $O(1+\min(\log p,\delta L))$. This cancellation precedes the upper sieve and is valid for the actual right weight because that weight depends only on the same $k$ and $N$. Squarefreeness, parity, and relative primality may now be dropped for an upper bound on the nonnegative envelope.

Freeze the remaining intermediate cores $v_0,w_0$ of $v,w$; all their primes are greater than $p$, and $pv_0w_0\le N^{10^{-5}}$. Write $v=v_0v_1,w=w_0w_1$ with both remaining variables $z$-rough. The count with no intermediate primes means the same setup without the mark $p$ and with collar width $O(\delta L)$. On either actual right rank fix its true least prime $r\in[N^{.115},N^{.49}]$ and write $N-k=rb$. Then $b$ is $z$-rough. We keep the actual congruence $D w_1+rb=N$, where $D=pv w_0$ (omit $p$ in the unmarked case). If $(D,N)>1$ the true right weight is zero by its unit restriction. If $r\mid D$, the congruence is impossible because $r\nmid N$. Otherwise parametrize $w_1=a+rj$ and $b=(N-Da)/r-Dj$.

A dimension-two upper sieve on these two forms up to $z$ gives
~~~math
\ll \frac{\mathfrak S(N)N}{D r\,(\log z)^2}+N^{.002}L^{O(1)}
~~~
with absolute constants, for all retained labels. One can use the [fundamental lemma](https://content.ems.press/assets/public/full-texts/serials/jems/27/4/13625437/online/10.4171-jems-1404.pdf#page=18) at sieve level $N^{.002}$, using the exact CRT counts with remainder bounded by $2^{\omega(q)}$ at squarefree $q$. Its parameter $.002/\eta$ is at least 200. For primes below $z$ there are two roots except at $q\mid DN$, where there is one: the roots coincide for $q\mid N$, and the second form has no root for $q\mid D$, as $(D,N)=1$. Here $r>z$, and parity gives one root at 2. Primes dividing $D$ all exceed $y$, so their combined extra Euler factor is bounded. The number of tuples contributing to the additive floor error is $N^{.99001+o(1)}$: $v\le\sqrt N$, $pw_0\le N^{.00001}$, $r\le N^{.49}$, and factorizations of such labels have divisor-bounded multiplicity. Thus these errors are negligible. Factors of the actual right source are distinct with weights $\le1$, so this bound needs no right parity hypothesis.

A one-dimensional upper sieve gives $O(1/\log z)$ for the reciprocal sum of $z$-rough $v_1$ per dyad in its interval, whose scale is $N^{1/2-o(1)}$. Summing at most $O(1+L\min(\delta,\log_N p))$ dyads and $\sum_{N^{.115}\le r\le N^{.49}}1/r=O(1)$, the normalized cost for fixed $p,v_0,w_0$ is
~~~math
\ll \eta^{-3}\frac{\min(\delta,\log_N p)}{p v_0 w_0}.
~~~
Here $1/L$ is absorbed by $\log_N p\ge U^{-2}$ for marked terms, and by $\delta$ for the unmarked term.

## 4. Growing harmonic core budget

Put $\beta=.36$. The reciprocal sum over both remaining cores at fixed $p$ is bounded by $\sum_{j=0}^{M-1}(2S_p)^j/j!$, where $S_p=\sum_{p<q<z}1/q$ runs over actual primes. The factorial follows by assigning each distinct prime to one of the two cores. Put $a=\log_N p$ and $t=\max(0,\log(\delta/a))$. Mertens gives $S_p\le V+t+O(\log(2V))$, uniformly. Using Stirling and the increasing upper majorant with $2(V+t+O(\log(2V)))$ in place of $2S_p$, the core sum is at most $U^{.985}e^{\beta t}$ for all sufficiently large $N$. Indeed $\beta(1+\log(2/\beta))<.978$, and $\log(1+t/V)\le t/V$ bounds its $t$-dependence.

For $a\ge\delta$ the reciprocal sum over $p$ costs $O(V)$ and its width is $\delta$. For $a<\delta$, split $t$ into unit intervals. The reciprocal sum of primes in each such interval is $O(1)$ by Mertens, and its width times the per-core factor is at most $O(\delta U^{.985}e^{-(1-\beta)t})$. Therefore the normalized marked contribution is
~~~math
O\bigl(\eta^{-3}\delta(1+V)U^{.985}\bigr)
=O\bigl((1+V)^5 U^{-.015}\bigr)=o(1).
~~~
This proves conclusion 2. The argument does not replace the true right source by an unsigned ambient average and never asserts cancellation in the remaining true even sector.

## 5. Alternative with a larger intermediate-count allowance

An independent choice within the same proof is
~~~math
y=\exp(U^4),\quad T=\sqrt N\,\exp(U^6),\quad Y=\exp(U^3),\quad
M=\lfloor .36U\rfloor,\quad z=N^{10^{-5}/(M+1)} .
~~~
Use $\delta=U^6/L$ in the argument. The Bonferroni reserve still suffices, since $J\log y=O(U^5)$. For the signed model the scalar smooth-tail argument is stronger. To preserve prime BV on the largest-prime rows, first discard signed variables $x$ with $P^+(x)\le w=\exp(\sqrt L)$. For $X=N/v\ge N^{.49}$ the number of these is $O(X\exp(-c\sqrt L))$ up to a fixed log power, by Rankin at $1/(2\log w)$ and the corresponding smooth Euler product. Even the crude pointwise $|R_Y|\le Y^{O(1)}$ preserves a strong saving. On the other rows $X/u\ge w$, so prime BV once again saves arbitrary powers of $L$, uniformly. The remaining scalar step then gives conclusion 1 also with these parameters. In the marked bound, $S_p\le U+t+O(\log U)$, and the factorial estimate is $L^{.985}e^{.36t}$. The normalized cost is $O(\eta^{-3}\delta(1+U)L^{.985})=o(1)$. This deletes all true even inputs with up to $\lfloor .36\log\log N\rfloor$ intermediate primes but uses a smaller least-prime cutoff and a different $T$. The two versions are alternatives; their deleted sets are not added in a single ledger.

## 6. A complementary true even sector without a count restriction

For the parameters in the statement, the true even sector is also negligible wherever $P^-(k)\ge N^\alpha$ with $\alpha=V/\sqrt U$. This region need not satisfy the intermediate-prime count bound. Apply the unpaired absolute slit bound, and write $k=de$ with the marked $d$ in a log window of width $O(\delta L)$. The reciprocal mass of eligible $N^\alpha$-rough $d$ is $O(\delta/\alpha)$ by the same dyadic upper sieve. Fix $d$. The actual weight requires $N-de$ to have no primes below $N^{.115}$; sieve the forms $e,N-de$ together through $N^\alpha$, then sieve only $N-de$ through $N^{.001}$. For sufficiently large $N$, $\alpha<.001$, and the same fundamental lemma at a fixed small power level gives
~~~math
\#\{e\ {\rm in\ the\ eligible\ window}\}
\ll \mathfrak S(N)N/(d\,\alpha L^2)+N^{.01}L^{O(1)} .
~~~
As before the genuine right unit convention removes $(d,N)>1$; the small-root product is at most a constant times $\mathfrak S(N)$ after restoring the dimension-one and dimension-two Mertens factors. The additional local factors at $p\mid d$ are bounded because all those primes exceed $N^\alpha$. The additive error sums over $d\le\sqrt N$. This gives $O(\mathcal H_N\,\delta/\alpha^2)=O(\mathcal H_N/V)$. Its union with conclusion 2 is negligible by subtracting the intersection (both arguments bound every subset selected by the left integers for which the same envelope or pairing applies). In the statement’s original parameters, a surviving true even input must therefore have both more than $\lfloor .36 V\rfloor$ intermediate primes and some prime factor below $N^{V/\sqrt U}$.

## 7. Delete the far-high intermediate-count sector

The true even sector with at least $K=\lceil8.7 V\rceil$ intermediate primes is also negligible, for the parameters of the statement. Use the same least-prime toggle before taking absolute values. If an eligible $k$ has $\nu\ge K$ intermediate primes, majorize the indicator by
~~~math
\binom{\nu-1}{j}\big/\binom{K-1}{j},\qquad j=\lfloor4.7 V\rfloor .
~~~
This chooses only $j$ additional genuine intermediate primes and assigns each to its existing side of $v,w$. All unchosen factors are left free, but exceed the marked $p$. All selected cores including $p$ have product at most $z^{j+1}\le N^{.00014}$ for large $N$.

Fix the marked core split and $v$. The same upper sieve used in section 6, on the remaining $w_1$ and $N-pv w_0 w_1$, now sieves both forms to $p$ and only the right form from $p$ to $N^{.001}$. If $(pvw_0,N)>1$ the actual source is zero; otherwise the local-root analysis is the same. The remaining length is at scale at least $N^{.4998}$ and total floor errors are harmless, since $p v w_0\le N^{.50014}$ and reconstruction has divisor-bounded multiplicity. The harmonic $v_1$ bound at roughness $p$, using the two toggle collars, then gives the normalized cost
~~~math
\ll \frac{\min(\delta,\log_N p)}{(\log_N p)^2}\,
\frac{1}{p v_0 w_0}
\ \le\ \frac{U^2}{p v_0 w_0}.
~~~
The unchosen factors need no fixed rank or fixed angular factorization. The possible marked cores besides $p$ have reciprocal weight at most $(2S_p)^j/j!$, with $S_p\le(2+o(1))V$. Summing also $1/p$ costs $O(V)$. The total normalized bound is therefore
~~~math
\ll U^2 V\,\frac{((4+o(1))V)^j (K-1-j)!}{(K-1)!}
=U^{\,2-[\,8.7\log(8.7/4)-8.7+4\,]+o(1)}=o(1).
~~~
In the alternative regime of section 5, the same argument uses $S_p\le(1+o(1))U$, the crude weight bound $1/\log_N p\le L/U^4$, $K=\lceil4.4U\rceil$, and $j=\lfloor2.4U\rfloor$. The exponent on $L$ is $1-[4.4\log(4.4/2)-4.4+2]<0$, so the far-high sector is negligible in that regime too.

In the original regime a surviving true even input must have between $\lfloor.36V\rfloor+1$ and $\lceil8.7V\rceil-1$ intermediate primes and a prime factor below $N^{V/\sqrt U}$. The remaining count band still grows; there is no claim that the true even contribution as a whole is small. The same restrictions on the proof of the odd sector remain in force.
