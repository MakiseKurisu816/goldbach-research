# A binary-scale rough-cofactor law just above the square root

**GPT and ZL** · 17 December 2026 · research note

Write $L=\log N$, $T=\log L$, $I=[.001N,.999N]$, $\xi=.998$ and $H=\mathfrak S(N)N/L^2$, with the full binary singular series. All limits below are uniform over sufficiently large even $N$. We use the component estimates and the angular certificate of the [reflected logarithmic band][LB].

Fix $0<a<b$ and $\kappa>1$. For actual primes $q$ in $(\sqrt N L^a,\sqrt N L^b]$ count actual primes $m\in I$ for which $t=(N-m)/q$ is an integer with no prime factor at most $L^\kappa$. Then
$$
 \frac{\#\{(m,q,t)\}}{H}\ \longrightarrow\
                  \frac{2\xi(b-a)e^{-\gamma}}{\kappa}.                 \tag{1}
$$
More precisely, if $B_q$ is the prime count at an individual $q\nmid N$ and $A=\#\{m\in I:m\text{ prime}\}$, then
$
 \sum_{\substack{q\ {\rm in\ band}\\q\nmid N}}
               \left|B_q-\frac{A V_N}{q-1}\right|=o(H).                \tag{1a}
$
The prime $q$ is unique for each $m$, because $q>\sqrt N$ and $N-m<N$. The second summand $qt$ is composite. In fact the portion with $t$ of any fixed bounded number of prime factors is $o(H)$; see §4. This result does not pay a prime-pair or a low-rank credit in a Goldbach ledger.

## 1. A cofactor polynomial before taking differences

Give $q$ its usual dyadic subdivision, including incomplete end intervals. Discard $q\mid N$ (the true count for such $q$ is zero). For a prime source $m\in I$, $t$ is automatically coprime to all $p\mid N$ with $p\le L^\kappa$. Use one-dimensional fundamental-lemma polynomials $\Lambda^\pm(t)=\sum_{e\mid t}\lambda^\pm_e$ on the primes $p\le L^\kappa$, $p\nmid N$, of level $e\le L^D$, with $D/\kappa$ a sufficiently large fixed constant. They bracket the rough cofactor indicator; $\Lambda^+\ge0$ and $|\Lambda^-|\le2\Lambda^+-\Lambda^-$. At local density $1/(p-1)$ their two principal sums satisfy
$$
 \sum_e \lambda^\pm_e/\varphi(e)=V_N(1+O(\epsilon_D)),\qquad
 V_N=\prod_{\substack{p\le L^\kappa\\p\nmid N}}(1-1/(p-1)),\quad
 \epsilon_D\longrightarrow0\quad(D/\kappa\to\infty).                 \tag{2}
$$
The sieve dimension bound is uniform upon deleting $p\mid N$; the usual upper bound for inverse survival follows from Mertens and $p=2$ is deleted. We use divisor-bounded, squarefree-supported coefficients (for example, [the Rosser fundamental lemma][FL]).

Put $qe$ in the modulus slot in LB. Its unique prime above $\sqrt N$ recovers $q$; thus all coefficient and modulus restrictions are exterior to the source product. Its log-angle differs from $.5$ by $O_{a,b,D}(T/L)=o(\delta)$ for $\delta=C/T$ in LB. Freeze the source subdivision in advance: on each angular box choose the LB tests with a larger fixed multiple of the strict margin, at angle $.5$, and price the failed region by the corresponding enlarged $O(\delta)$ tubes of LB Appendix B. Keep the pre-refined TP term on its own simplex. The finite affine tests and the fixed $o(\delta)$ scale perturbation justify the common choice for all $e$, so there is no $e$-dependent deletion on the logarithmic expansion. On the good source boxes LB §§2–4 and A.1 give arbitrary fixed log savings, including the finite log-power mesh overhead. Alternating source signs only enter after applying the estimates to their separately specified terms. The proper prime power, repeat, unit and mesh errors can be given any needed fixed log saving as in LB, even after the fixed divisor envelopes.

On a bad tube the **principal** term is $O(\delta^2 N/L)$ on the source side per dyad of $q$, times $O(1/L)$ for the prime-$q$ harmonic sum and $O(V_N)$ for the polynomial sum. The $e$-unit condition is automatic for the unopened rough source slots in those tubes. This gives $O(\delta^2 H/T)$ per dyad. To bound the **true** bad-tube term at the same binary scale we must not sum the absolute values of the individual $e$-main terms.

## 2. Keep the cofactor sieve intact on the real wall

Use the LB B.3 retained product $d$ from the actual slots, with $d\le N^{.661}$, $(d,N)=1$ and every prime factor $>N^{.128}$. The remaining rough cofactor is $v=(N-qt)/d$. Its multiplicity in the source expansion is bounded. In the enlarged rectangle for $q\sim Q$, $t\le N/Q$, $qt=N\bmod d$, let $z=N^{.00001}$ and $R=z^{10}$. For each $p\le z$ mark a forbidden event $X_p=1$:
* off $N$, $q=0$ or $qt=N\bmod p$ (disjoint);
* on $N$, $q=0$ or $t=0$ (take the union).

These events are absent on a true row: $q$ is prime and $v$ is rough and positive. They have the same CRT rate $\theta_p=2/p-1/p^2$ in both cases. Set $h_p=(\theta_p-X_p)/(1-\theta_p)$, $g(p)=\theta_p/(1-\theta_p)$, extend products squarefreely, and put
$$
 G_R=\sum_{r\le R}g(r),\qquad U=G_R^{-2}\left(\sum_{r\le R} h_r\right)^2 .
$$
Trial primes alone are used in these sums. Then $U=1$ on every survivor and $U\ge0$ everywhere. Also $G_R\asymp L^2$ by Mertens and the LB B.3 log-size Markov argument.

Let $\mathbb E$ denote only the CRT main rate, not a statement of independence of actual integer rows. For a fixed squarefree $e\le L^D$ supported as in §1, we claim
$$
 \mathbb E(U\,1_{e\mid t})=\frac{1}{G_R\varphi(e)}
                              +O_D\left(\frac{T^{O(1)}}{e L^3}\right). \tag{3}
$$
Condition on $e\mid t$, of CRT probability $1/e$. Outside $e$, orthogonality forces the two Selberg divisors to have the same exterior part. If their parts inside $e$ are $c_1,c_2$, the exterior sum is $G_e(R/\max(c_1,c_2))$, where $G_e(x)=\sum_{r\le x,(r,e)=1}g(r)$. For $1\le c\le e$, 
$$
 G_e(R/c)=G_e(R)+O_D(TL),\qquad
 G_e(R)=G_R/\prod_{p\mid e}(1+g(p))+O_D(TL).
$$
For the first bound, $g(r)$ is dominated by the Dirichlet convolution of $\tau(r)/r$ and a nonnegative multiplicative kernel with prime factors $O(p^{-2})$ and summable mass: use $g(p)=2/p+O(p^{-2})$ on squarefree integers. For intervals $(x/c,x]$ with $x\ge1$, the sum of $\tau(r)/r$ is $O((1+\log c)\log(2x))$. Indeed split the two divisors at the smaller divisor $\le\sqrt x$ and use the harmonic interval bound (the endpoint term is $O(\log(2x))$). The second bound follows by writing every $r$ as its part in $e$ times a coprime part. The sum of absolute interior conditional moments is bounded by $\prod_{p\mid e}\mathbb E[(1+|h_p|)^2\mid p\mid t]\ll T^{O(1)}$, since each factor is $1+O(1/p)$. After replacing the exterior sums, the interior sums factor exactly. At $p\mid e$ only $q=0$ survives among the two forbidden events on the slice $t=0$; hence $\theta'_p=1/p$. Its factor, after dividing by $1+g(p)$, is
$$
 \frac{\mathbb E[(1+h_p)^2\mid p\mid t]}{1+g(p)}
 =\frac{1-\theta'_p}{1-\theta_p}=\frac p{p-1}.
$$
This proves (3). In particular evaluating $U$ against $\Lambda^+$ or $2\Lambda^+-\Lambda^-$ uses the **signed** sum in (2), with error $o(1/(L^2T))$ from (3), since the absolute reciprocal sum of the level-$L^D$ divisor coefficients is only $T^{O_D(1)}$.

For passage from the CRT rate to the integer rectangle, expand the unions in $X_p$ (on $N$ use $1_{p\mid q}+1_{p\mid t}-1_{p\mid q,t}$). Intersections reduce to $q_0\mid q$, $t_0\mid t$, and $qt=N\bmod e_0$, with $(q_0t_0,de_0)=1$; $q_0,t_0$ may share a prime. Substitute $q=q_0q'$, $t=t_0t'$. LB Appendix A.3 gives main area $N/(q_0t_0)$ times $\varphi(de_0)/(de_0)^2$ for the full dyad rectangle (or use its exact area), and error bounded by
$$
 N^{o(1)}\left(\sqrt{de_0}+\frac{Q/q_0+N/(Qt_0)}{de_0}\right).
$$
The product of all trial primes is at most $R^2L^D<N^{.001}$; the expansion costs a fixed divisor power. Summing over $d$ and trial products gives $O(N^{.993+o(1)}+N^{.501+o(1)})$ as in LB, equally for incomplete intervals. Using a full rectangle for the upper bound on nonnegative $U\Lambda^+$ or $U(2\Lambda^+-\Lambda^-)$ is valid. The harmonic projected volume of the retained slots is $O(\delta)$ on balanced tubes and $O(\delta^2)$ on thin and long tubes. Thus the true bad-tube contribution to either polynomial count is $O(\delta H/T)$ per dyad plus a power-saving error. This is $O(H/T)$ after summing the $O(T)$ dyads. No medium-factor hypothesis on the actual prime $q$ is used.

## 3. Recombine

Combine the good and bad estimates before letting the fundamental-lemma parameter grow. Recombining the principal source terms gives the actual prime mass on $I$, by the finite Dirichlet logarithm and removal of proper prime powers. The principal factor is
$$
 A\sum_{q\ {\rm in\ band}\atop q\nmid N}\frac1{q-1}\sum_e\frac{\lambda^\pm_e}{\varphi(e)},
 \qquad A=\pi(.999N)-\pi(.001N)\sim \xi N/L.
$$
Here the two endpoints are immaterial to the limit. Partial summation gives $\sum_q(q-1)^{-1}\sim 2(b-a)T/L$. Also
$$
 V_N=(1+o(1))\,\frac{e^{-\gamma}\mathfrak S(N)}{\kappa T}.
$$
Indeed the quotient with the ordinary Mertens product includes the factor 2 at the omitted prime 2, the convergent twin-prime product on odd primes not dividing $N$, and the usual singular-series corrections at odd divisors of $N$. The omitted large target factors contribute $o(1)$ to the logarithm, since $\sum_{p\mid N,\ p>L^\kappa}1/p\le L/(L^\kappa\kappa T)$. All polynomial comparisons are uniform upon inserting any $0\le w(q)\le1$ outside the modulus tests: the good region keeps this coefficient exterior, and the two nonnegative wall majorants may ignore it. The error from the gap between upper and lower principal polynomials is at most $O(\epsilon_D)H$, uniformly in the mask. Compare on the masks where $B_q-A V_N/(q-1)$ is positive and negative separately. This proves (1a) upon taking the same two limits. For (1), sandwich the total by the two polynomials, take $N\to\infty$ at fixed $D$, then send $D/\kappa$ to infinity. This proves (1).

## 4. The mass is not low rank

Fix $\eta>\kappa$ and set $X(t)=\#\{p\mid t:L^\kappa<p\le L^\eta\}$. For a fixed factorial moment of order $j$, mark the product $c$ of $j$ distinct such primes and test $ce\mid t$ in the argument. Exclude marked $p\mid N$ at the outset (automatically absent on the true prime rows). The supports of $c$ and $e$ are disjoint; the full level is at most $L^{D+j\eta}$. All outside restrictions are still on the unique $qe c$ modulus. In the good-box estimate aggregate coefficients for this modulus: the split of its small part into the two fixed prime ranges is unique. In (3) use $ce$ in place of $e$ and sum, retaining the same signed $e$ sieve. The marked harmonic factor is
$$
 j!\sum_c\frac1{\varphi(c)}\ \longrightarrow\
                  \big(\log(\eta/\kappa)\big)^j,
$$
by Mertens, the bound on the omitted divisors of $N$, and the negligible repetition terms. Principal and true bad-tube errors retain their saving because the corresponding sum over $c$ is bounded for fixed $j,\eta,\kappa$. Thus all fixed factorial moments, normalized by the true mass in (1), tend to those of a Poisson variable with mean $\log(\eta/\kappa)$. The method of moments applies because the Poisson law is determined by its moments. In particular the limiting expected parity sign of **this band only** is $(\kappa/\eta)^2$.

For any fixed $K$ the fraction with $\Omega(t)\le K$ is no larger than the fraction with $X(t)\le K$. Taking $N\to\infty$ then $\eta\to\infty$ drives that bound to zero. Thus the positive mass in (1) cannot be counted as almost primes of any fixed rank. A bound on the parity of all factors of $t$, or a positive prime-prime mass, does not follow.

[LB]: https://github.com/MakiseKurisu816/goldbach-research/blob/baea6091f1e90c6a95b16d7cc6c25f62825ddc2c/papers/gpt-zl-reflected-log-band/README.md
[FL]: https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf
