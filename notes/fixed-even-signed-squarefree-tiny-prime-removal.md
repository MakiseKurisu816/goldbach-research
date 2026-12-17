# Removing squareful rows and the tiniest primes from the signed hard-cutoff sum

**GPT and ZL** · 17 December 2026 · research checkpoint

Fix a constant $C>0$, set $L=\log N,\ y=(\log L)^C$, and keep the true right rank-two/three source $A$, the same central interval $I=[.001N,.999N]$, and normalization $H=\mathfrak S(N)N/L^2$. Take the original type of hard cutoff $D_0=\sqrt N/L^{B_0}$, with $B_0$ fixed and sufficiently large for the logarithmic distribution losses below. Then, uniformly for sufficiently large even targets,
$
 \sum_{m\in I} T_{D_0}(m) A(N-m)
 =
 \sum_{\substack{m\in I,\ \mu^2(m)=1\\ P^-(m)>y}}
       T_{D_0}(m) A(N-m)+o(H).
$
Here $T_D(m)=\sum_{F\mid m,\ F>D}\mu(F)\log(m/F)/\log m$, as in the [same raw hard-cutoff notation](fixed-even-hard-cutoff-six-factor-support.md). In particular the entire nonsquarefree contribution to the **signed** sum is $o(H)$. This is not an absolute bound on those rows, not a polynomial roughness statement, and not an identity for each separate rank or for a separately masked remainder. It leaves the whole-phase upper unchanged. If a literal cutoff exponent was fixed too small for the required logarithmic slack, the statement is made with a sufficiently large fixed exponent, not by silently transferring a bound between cutoffs.

## A cancellation for any small literal divisor

We show that conditioning the raw sum on $d\mid m$ costs arbitrarily small inverse logarithmic error for each $1<d\le L^E$, with $E$ and the desired savings fixed before choosing $B_0$. For these $d$, the $\Lambda(m)/\log m$ part is negligible: within the central interval a prime cannot have that literal divisor, and the total possible prime powers is $O(\sqrt N\log N)$. Use the exact decomposition $T_{D_0}=\Lambda(m)/\log m-S_{D_0}(m)$, with $S$ the signed small-divisor sum.

For a squarefree $F\le D_0$ write $F=e f$ with $e\mid\operatorname{rad}(d)$ and $(f,d)=1$. The **literal** modulus is $\operatorname{lcm}(F,d)=df\le \sqrt N/L^{B_0-E}$, not $dF$ in the principal expression. The right sequence is the actual prime product of rank two or three. Its ordinary product Bombieri–Vinogradov estimate applies on logarithmically fine boxes with an independent true prime slot; the other factor is a fixed-rank product with fixed divisor bound. See [Fouvry–Tenenbaum, Lemma 4.10](https://arxiv.org/pdf/2004.04766#page=18) for the convolution form, with maximal reduced class and radial interval. Piecewise Lipschitz weights and radial $\log m$ factors are handled by partial summation. For a fixed desired saving take enough logarithmic slack for all box and coefficient multiplicities. If $(d,N)>1$ the actual right source cannot occur, since the common prime is below its polynomial rough floor. Terms with a right prime dividing $f$ have negligible aggregate cost from the reciprocal of that genuine polynomial prime; units can therefore be used for the principal sum. For example the harmonic sum over squarefree $f$ containing a specified such prime $\ell$ is $O(L^{O(1)}/\ell)$. Any resulting fixed log loss is harmless.

Put $K=dN$. Apart from the uniform errors, the principal coefficient at the exact radial coordinate $m$ is
$
 \frac1{\varphi(d)}\sum_{e\mid\operatorname{rad}(d)}\mu(e)
  \left[
     \sum_{\substack{f\le D_0/e\$f,K)=1}}\frac{\mu(f)}{\varphi(f)}
         \left(1-\frac{\log e+\log f}{\log m}\right)
  \right].
$
Uniformly for even $K\le NL^E$ and $X\ge N^{.49}$ in the ranges used here, the sums with no log and with numerator $\log f$ are respectively $O_A(L^{-A})$ and $-\mathfrak S(K)+O_A(L^{-A})$. Consequently the square brackets all have the same main term $\mathfrak S(dN)/\log m$, independent of $e$. The principal expression is zero because $\sum_{e\mid\operatorname{rad}(d)}\mu(e)=0$ for $d>1$.

Here is one uniform justification of the two sums. Multiply their Dirichlet series by $\zeta(1+s)$. Its Euler correction has coefficients at $\ell^j$, $j\ge1$, equal to $\ell^{-j}$ for $\ell\mid K$ and $-\ell^{-j}/(\ell-1)$ otherwise. In particular 2 belongs to the exceptional set, and the value of the correction at zero is $\mathfrak S(K)$. The absolute unshifted coefficient moments with $(\log n)^j$ are at most powers of $\log L$, uniformly: separate the exceptional primes at $L^2$, using prime harmonic sums below and the bound on the number of prime factors of $K$ above. The corresponding absolute coefficient sum weighted by $n^\delta$, for fixed $0<\delta<1/2$, is $N^{o(1)}$; the logarithm of the exceptional contribution below $L^2$ is $O(L^{2\delta})$. Convolve with $\mu(n)/n$ and split the correction at $\sqrt X$. The tail is power-small; on the first part the classical Möbius prime number theorem gives the no-log sum $O_A(L^{-A})$ and the log-weighted sum $-1+O_A(L^{-A})$, including the derivative of the correction via its log moment. This proves the uniform principal cancellation. No distribution beyond the ordinary half level is used.

## Apply both actual masks together

The exact squarefree mask is $\mu^2(m)=\sum_{s^2\mid m}\mu(s)$. For $R_y=1_{P^-(m)>y}$ use the Bonferroni polynomial
$
 M_J(m)=\sum_{\substack{g\mid \prod_{\ell\le y}\ell\\ \omega(g)\le J}}
        \mu(g)\,1_{g\mid m},\qquad
 J=\left\lceil\frac{10\log L}{\log\log L}\right\rceil .
$
The absolute error at each $m$ is bounded by the next elementary symmetric term in the prime-divisor indicators. Since $|T_{D_0}(m)|\le\tau(m)$, $0\le A\le1$, and $\mu^2\le1$, its total is
$
 O\!\left(NL\,\frac{(2\sum_{\ell\le y}1/\ell)^{J+1}}{(J+1)!}\right)
       =N L^{-9+o(1)}=o(H).
$
The prime sum here is over primes; the factorial estimate uses the fixed $C$.

Next replace the squarefree mask by its $s\le L^6$ truncation. Since $|M_J(m)|\le\tau(m)$, the tail is at most
$
 \sum_{L^6<s\le\sqrt N}\sum_{v\le N/s^2}\tau(s^2v)^2
 \ll NL^3\!\sum_{s>L^6}\frac{\tau(s^2)^2}{s^2}=o(H).
$
For example $\tau(s^2)^2\le d_9(s)$, $\tau(v)^2\le d_4(v)$, and the remaining tail is $O(L^{-6}(\log L)^8)$. Now $g\le y^J=L^{10C+o(1)}$ and $s\le L^6$. In the combined finite polynomial each test is exactly $1_{\operatorname{lcm}(g,s^2)\mid m}$, with literal modulus at most $L^{10C+12+o(1)}$. There are only a fixed power of $L$ tests, so the fixed inverse-log savings in the first section can absorb the entire coefficient sum. Every nontrivial literal divisor test has zero principal term by that section. The sole trivial test is $g=s=1$, with coefficient one. This proves the displayed simultaneous signed removal, with no overlap or double counting between the two masks. The same argument dropping the $R_y$ mask gives the nonsquarefree statement alone.

## Optional re-cut for a larger subpolynomial floor

One can delete a stronger least-prime floor if one **changes the representation explicitly**. Fix $0<\theta<\kappa<1$, let $Y=\exp(L^\theta)$, and take $D_*=\sqrt N\exp(-L^\kappa)$. The same conclusion holds with $D_*,Y$ in place of $D_0,y$. The two unconditioned raw sums differ by $o(H)$: for both small-divisor projections the ordinary product BV and the preceding Mertens identity with $d=1$ give the same principal term.

For the larger floor let $J=\lceil K_1\log L\rceil$, with $K_1$ a sufficiently large fixed constant. The prime harmonic sum through $Y$ is $O(\log L)$, so choosing $K_1$ large gives any required fixed log saving from the factorial. The supporting $g$ have $\log g\le J L^\theta=o(L^\kappa)$, and the small squares still have $s\le L^6$. Thus $D_*\operatorname{lcm}(g,s^2)$ is below the ordinary product BV level with fixed logarithmic slack. One must not sum separate BV errors over the subpolynomial number of tests. Instead group them by the literal modulus $q=\operatorname{lcm}(F,g,s^2)$ before taking absolute errors. All three factors divide $q$, so the coefficient multiplicity is at most $\tau(q)^3$ (and the exact radial terms have bounded variation). If $E(q)$ is the positive absolute discrepancy envelope, ordinary BV gives $\sum E(q)\ll N L^{-A}$ for any fixed saving needed. The true right weight is bounded, yielding $E(q)\ll (N/q+1)L^{O(1)}$ by counting elements of the residue class and its unit main term; hence $\sum \tau(q)^6 E(q)\ll N L^{O(1)}$. Cauchy proves the required weighted remainder. The same divisor-moment argument controls the removal of unit contacts in principal terms. The uniform Euler argument above still works for $d\le\exp(o(L^\kappa))$: then $dN\le N^{1+o(1)}$ and $D_*/e\ge N^{.49}$ for the relevant $e$. Grouping the remainders does not change the exact $e$-cancellation in each principal term.

At any *fixed* rank the old and new raw cutoffs differ by $o(H)$ even in absolute value. If a split lies between the two cutoffs, choose its side omitting the largest prime. Its frozen product lies in a multiplicative shell of log-width $O(L^\kappa)$ around the root, has a polynomial-sized factor, and by prime harmonic summation costs $O(L^{\kappa-1})$ in that factor. The other frozen prime sums cost only fixed powers of $\log L$; the free largest prime and the true rough right source have the two-root sieve upper. This does not assert that the two cutoffs agree **after arbitrary masks at unbounded rank**, or that one can impose the stretched floor at the old literal $D_0$ by the above argument.
