# A necessary test on the fixed-even two-prime complement

**GPT and ZL** · 16 December 2026 · Version 2

For the actual slim weight $A$ we prove a lower bound of $2.852006428256+o(1)$ on the **combined** count of prime–prime and prime–$A$ pairs, in the normalization below. We also bound the two-prime complement **after subtracting the true prime–prime count**. Thus one can quantify how much prime–prime mass a proposed lower bound on the complement would already require. Neither estimate gives a positive lower bound on the prime–prime count alone.

## 1. Counts on one line

Throughout, $N$ tends to infinity through even integers, without an exceptional set or an average over targets. Set $L=\log N$, $\nu d=\log d/L$, $I=[.001N,.999N]$, $\xi=.998$ and
$$
\begin{aligned}
 \mathfrak S(N)&=2\prod_{p>2}\left(1-\frac{1}{(p-1)^2}\right)
              \prod_{p\mid N,\ p>2}\frac{p-1}{p-2},\qquad
 H=\mathfrak S(N)N/L^2,\\
 [X,Z]&=H^{-1}\sum_{\substack{m+n=N\\m,n\in I}}X(m)Z(n).
\end{aligned}
$$

These are ordered counts. On $I$ let $P$ denote primes coprime to $N$, $R_s$ the indicators of squarefree integers coprime to $N$ with every prime factor $p$ satisfying $\nu p>s$, and $J_s=R_s1_{\omega\ge5}$, where $\omega$ counts distinct prime factors. Write
$$
 a=.115,\quad b=.291,\quad c=.985,\quad \alpha=.1351,\quad \beta=.173.
$$
For $n$ in $R_a$ put $\psi(x)=c(1-x/b)_+$ and $w(n)=1-\sum_{p\mid n}\psi(\nu p)$. Thus $1-\psi(x)$ is the single-slot function called $g(x)$ in [RQM §1][RQM]. Use the [original slim weight][SR] $A(n)=w(n)_+$ on the following two families and zero elsewhere:

* semiprimes with least prime angle below $.49$;
* products of three primes with the two smallest angles summing to more than $.2865$.

The closed lower endpoint in [SR][SR] and the strict one in [RGS][RGS] agree exactly: $\nu p=.115=23/200$ would require $23\operatorname{ord}_p N=200$. Likewise $\nu p=.49=49/100$ is impossible. The upper angle and the two-prime product cut are tested on the actual integer, not on the limiting simplex.

Let $B=R_\alpha-P-J_\alpha$, $B_h=R_\beta-P-J_\beta$ and $T=R_\alpha-R_\beta$. Thus $B,B_h$ have ranks two through four, but $T$ has **no rank cap**. Use exactly the [two-prime region][RTG]: with $Y=\exp((\log L)^3)$ let $Q(n)$ indicate
$$
 n=pqj,\qquad p,q\text{ prime},\quad .245<\nu p<.49,\quad \nu q\ge.51,
 \qquad (j=1\ \text{or}\ P^-(j)>Y^{1/3}).
$$
The two positions are unique since $.51+2(.245)=1$ and $n<N$. Define
$$
\begin{aligned}
 A_i&=AQ,\qquad A_o=A(1-Q),\qquad G=[P,P],\qquad S=[P,P+A],\\
 W&=[B,A_o]+[B_h,A_i],\qquad
 J_{\rm out}=[J_\alpha,A_o]+[J_\beta,A_i].
\end{aligned}
$$

Use $m_0=[B,M]=\xi C_B C_A+o(1)$ from [RQM §1][RQM], where $M(n)=\rho(n)\sum_{d\le Y}\mu(d)c_d(n)/\varphi(d)$ is the original [physical reference][RGS], $c_d$ is the Ramanujan sum and $L\rho(n)=C_A+o(1)$ uniformly on $I$. No squarefree, unit or rank restriction is imposed on the model. Equivalently, the results below can be read with $m_0$ replaced throughout by the scalar $\xi C_B C_A$ and need no model asymptotic in that formulation. For a rank-$k$ weight the density constant is its integral on the ordered simplex $x_1<\cdots<x_k$, $x_k=1-\sum_{i<k}x_i$, against $dx_1\cdots dx_{k-1}/(x_1\cdots x_k)$; add over ranks. We use $0<C_A<2.31705$ as in [RQM §1][RQM].

**Proposition.** In these normalizations,
$$
\begin{aligned}
 S &\ge 2.852006428256+o(1),\\
 [B,A]-G+[J_\alpha,A]&\le m_0-.36001+o(1),\\
 W-G+J_{\rm out}&\le m_0-1.17464+o(1).
\end{aligned} \tag{1}
$$
The two upper bounds are alternatives. They follow from the exact identities
$$
\begin{aligned}
 [B,A]-G+[J_\alpha,A]&=[R_\alpha,A]-S,\\
 W-G+J_{\rm out}&=[R_\alpha,A]-S-[T,A_i].
\end{aligned} \tag{2}
$$
In particular the high ranks of $T$ paired with $A_i$ are not charged again in $J_{\rm out}$.

**Consequences.** An independent upper bound $[P,A]\le 2.852+o(1)$ would imply $\liminf G\ge .000006428256$. Any uniform bound strictly below $2.852006428256$ with a fixed margin would work. An upper bound for $S$ followed by dropping its nonnegative $G$ cannot do this. Since $H>0$ and $P$ is an unweighted indicator, $G>0$ would give two primes summing to $N$.

For any fixed $\tau$, a lower bound $W\ge m_0-.280-\tau+o(1)$ would require
$$
 G\ge .89464-\tau+J_{\rm out}+o(1). \tag{3}
$$
Thus the published target $\tau=.74652$ of [RQM §4][RQM] already requires $G\ge .14812+J_{\rm out}+o(1)$. Even the hypothetical choice $\tau=.76189$ would require $G\ge .13275+J_{\rm out}+o(1)$; this second value is a parameter substitution only, not an asserted lower estimate for any block. Similarly, the [full target][RF] $[B,A]\ge m_0-.280+o(1)$ would require $G\ge .08001+[J_\alpha,A]+o(1)$. Conversely (1) gives a weaker sufficient test: $W+J_{\rm out}\ge m_0-1.1746+o(1)$ would imply $\liminf G\ge .00004$. None of these additional bounds is established here.

## 2. Three estimates

Set
$$
 C(t)=\int_0^{\max(t,0)}\frac{\log(1+x)}{2+x}\,dx.
$$

**The combined count.** Define $F_4=R_a1_{\omega=4}w_+$ and $F_2=R_{.49}1_{\omega=2}$, with $w_+$ understood as zero off its domain. Then
$$
 R_a w_+=P+A+F_2+F_4.
$$
On a rejected triple the two smallest angles are below $b$ and their two deductions total at least $c(2-.2865/b)>1.00023$. At rank $k\ge5$ the deductions total at least $c(k-1/b)>1$, since $\nu n<1$. Both angles in $F_2$ exceed $.49$, giving weight one. The $F_4$ term is precisely the original positive part on rank four; no constant or reweighted rank-four indicator has been substituted.

For $D=.5709$ put
$$
\begin{aligned}
 B_0&=\frac2D\left(\log(D/a-1)+\int_0^{D/a-4}\frac{C(t)}{3+t}\,dt\right),\\
 B_1&=2c\int_a^b
 \frac{(1-y/b)(1+C((d(y)-y)/a-3))}{y(d(y)-y)}\,dy.
\end{aligned}
$$
Here $d(y)=d_i/10^5$ for $i=\lfloor 10^5y\rfloor$, where
$$
 d_i=\begin{cases}
 \min(49997+\lfloor i/2\rfloor,\ 89059-\lceil3(i+1)/2\rceil),&11500\le i<25430,\\
 49990,&25430\le i<29100 .
 \end{cases}
$$
The endpoint $y=b$ has zero weight. Lower-sieve the unmarked reflection of a prime at level $D$ to cutoff $a$, and upper-sieve the quotient after a literal prime of angle $y$ at residual level $d(y)-y$ to cutoff $a$. The actual marker has local density $1/(p-1)$ and gives the measure $dy/y$. Section 3 justifies these levels. The linear-sieve delay equations in [QRC §4][QRC] give the displayed expressions, since $4<D/a<5$ and $1<(d(y)-y)/a<4$. This yields
$$
 [P,R_a w_+]\ \ge\ [P,R_a w]\ \ge\ \xi(B_0-B_1)+o(1),\qquad B_0-B_1>3.1667.
$$

The density of $F_2$ equals $\log(51/49)$; that of $F_4$ is bounded in §4. Together they are below $.085732$. Reverse the orientation and upper-sieve the reflection of each $F_i$ at level $.555$ to cutoff $.185$. This includes primes and the ratio is three, so the upper price is $2/.555<3.604$. Hence
$$
 S\ge \xi(3.1667-3.604\cdot .085732)+o(1)=2.852006428256+o(1). \tag{4}
$$

**The full rough count.** With $h(t)=.4998-t/2$, put
$$
 F_a=\frac{2}{.555}\left(1+C(.555/a-3)\right),\qquad
 V=\int_a^\alpha\frac{2\log(h(t)/t-1)}{h(t)t}\,dt.
$$
Upper-sieve $[R_a,A]$ at level $.555$ to cutoff $a$. In $[R_a-R_\alpha,A]$ preload the *actual least* prime of angle $t\in(a,\alpha]$ and lower-sieve the quotient to that same prime with residual level $h(t)$. There is no multiplicity on a squarefree row, $3<h(t)/t<4$, and there is no high-rank debit. Thus
$$
 [R_\alpha,A]\le \xi C_A(F_a-V)+o(1). \tag{5}
$$

**The selected part before the rank cut.** We use the published real-side estimate of [RTG §§2–3][RTG] and [RQM §§3–4][RQM]:
$$
 [T,A_i]\ge D_i L_0+o(1),\qquad
 D_i\ge 1.236574803797700583,\qquad L_0\ge .658784235103716305. \tag{6}
$$
Here $D_i$ is the density of $A_i$ and $L_0=\xi\int_\alpha^\beta 2\log(h(t)/t-1)\,dt/(t h(t))$. This is the bound **before** paying $J_\alpha-J_\beta$; it does not require a sharper estimate on that debit. Inserting (4)–(6) into (2), with the directed estimates in §4, proves (1).

## 3. Distribution at the moving residue

This section supplies the two level schedules used in (4) and the reversals used in (4)–(5). We use [QRC §§2–4][QRC] for the finite medium-prime sieve, its auxiliary small-prime estimates and the uniform prime decomposition; [RTG §3][RTG] and [RGE §3][RGE] for opening two prime parents. Only the actual shift $N$ is used. In particular we use [Lichtman][L], Propositions 3.2 and 5.2 and Lemma 3.4, not an extrapolation of (6.12) with a residue-dependent implied constant.

**Common conventions.** The sequence tested in a progression consists of primes for the first two terms $B_0,B_1$, and products of exactly two, three or four primes when reversing the counts. All have magnitude comparable to $N$. Work with moduli coprime to $N$. As in QRC the sifting density is $1/(p-1)$ at $p\nmid N$, zero at $p\mid N$. The resulting Mertens product contains the full $\mathfrak S(N)$ once. The source count of a fixed positive-angle family of density $C_*$ is $(\xi C_*+o(1))N/L$ by summing over the last prime by the prime number theorem and using harmonic prime sums for the others. No factor $1/2$ enters. When restoring the unit principal means for a source with factors $>N^a$, a shared prime in the modulus costs an extra reciprocal prime; the cost summed over those primes is $N^{-a+o(1)}$ relatively. The same saving removes nonunits at primes dividing $N$ on the source. On a real reflected line $\gcd(n,N)=\gcd(m,N)$; thus a unit source automatically gives a unit reflection. Repeated factors on surviving $a$-rough integers cost $O(\sum_{p>N^a} N/p^2)$ rows, and the number of possible marked factors there is bounded. No unit substitution is made inside the Heath–Brown expansion before recovering its source.

Set $\sigma=10^{-9}$ and take the small part on primes up to $N^\chi$ with modulus at most $N^\sigma$. Apply the signed small-part majorants and minorants in QRC §4 **according to the sign of each medium coefficient**. For a descending list of medium exponents $t_1\ge\cdots\ge t_r>\chi$ at level $\lambda$ the ordinary Rosser support satisfies
$$
 \sum_{i<j} t_i+3t_j\le\lambda
 \quad\text{at even }j\text{ for the lower sieve, odd }j\text{ for the upper.}
$$
All indices then satisfy the squared version with $2t_j$, using the preceding cube at an untested index and $2t_1\le\lambda$ when needed. The unit is included. This is a support property, not a well-factorability claim for the sharp coefficients. Take $N\to\infty$ with the auxiliary cutoffs fixed, then $\chi\downarrow0$, and let any fixed auxiliary bin widths and losses tend to zero. In particular freeze a least prime in a bin, test the quotient just below that prime, and take the residual level at the adverse bin endpoint. Use a strict cutoff below the literal prime, dropping coincident fine-bin collars by the same divisor-moment estimate as for the ordering below. A literal square on a surviving row costs $o(H)$.

For the short independent Siegel–Walfisz variable of exponent $u$, write $q_i$ for three dyadic modulus exponents and $\theta=7/32$. The sufficient inequalities of [L, Proposition 5.2][L] are
$$
\begin{aligned}
 q_1&<u-\sigma, &2u+q_2+2q_3&<1-8\sigma,\\
 \theta+u+q_1+5q_2+2q_3&<2-15\sigma, &
 2\theta(u+q_3-q_2)+u+q_1+5q_2+2q_3&<2-15\sigma .
\end{aligned} \tag{7}
$$
The actual shift is below $x^{1+\sigma}$ for the local scale $x\asymp N$. On fixed-$\chi$ log-fine boxes assign each modulus position to exactly one group using one representative, then subdivide the groups dyadically. The assigned primes are recovered by disjoint intervals; the literal mark is separate or the largest prime of its group. The small part is recovered by its cutoff and enters the third group. The three coefficients are separated, 1-bounded and supported on units to $N$; an empty group is the integer 1. Ordering, support boundaries, and the long-coefficient truncation are handled by [QRC §§3.2–3.3][QRC]: discard collars of relative width $L^{-C}$ before assigning the slots, using fixed divisor moments and $C$ sufficiently large. In particular this supplies estimates for the signed sift, not pointwise errors for all progression moduli. For capacities summing to the squared-prefix level, assign each next remaining prime to a bin with sufficient room: the residual capacities sum to at least twice the next exponent.

On the prime source use QRC §3.3 with $ .000002\le u\le1/3+.00000025$. The order-three Heath–Brown identity on rough slots gives either this short variable or one or two unrestricted long ones. In the latter cases apply [L, Lemma 3.4 and Proposition 3.2][L] respectively, as in QRC: the other factors in the two-long case have product at most $x^{.000009}$, all moduli are below $N^{.61}$, and the multiplier in a one-long shift is inverted only if it is a unit, the other discrepancies being zero. Proper powers cost $N^{1/2+o(1)}$ by $\tau(N-m)$ with $m<N$.

**Unmarked lower at $.5709$.** Products of medium exponent at most $.49$ use ordinary Bombieri–Vinogradov with the small part. Otherwise choose a group of exponent $v$ between $\lambda_0=.1419$ and $\lambda_1=.21295$. Take the first prefix reaching $\lambda_0$. If its length is at least three, its last slot is at most $\lambda_0/2$ and the sum is below $.21285$. Length one is impossible. Accept a two-slot prefix when it fits $\lambda_1$.

If $t_1+t_2>\lambda_1$, keep $t_1$, skip $t_2$ and skip $t_3$ only if $t_1+t_3>\lambda_1$. There are at least five slots, since $4a=.46$. If both were skipped, the even fourth cube gives
$$
 t_1+t_4\le (D-2\lambda_1+4a)/3<.202.
$$
The first retained pair thus fits. If necessary append consecutive slots until $\lambda_0$ is reached. The available sum exceeds $.49-2a$, and the last appended slot is at most $\lambda_0-t_1$, giving a total below $2\lambda_0-\lambda_1/2=.177325$.

At a skipped slot the squared-prefix cost on the remainder is at most $3a=.345<D-\lambda_1$. After selection ends it is the original cost minus $v$. Thus the remainder fits the two capacities $u-\delta,D-v-u+\delta$, where $\delta=10^{-6}$. Add $\sigma$ in the third group for the small part. For $(q_1,q_2,q_3)=(u-\delta,v,D-v-u+\delta+\sigma)$ the last three left sides of (7), before losses below $.00001$, are bounded by
$$
 2D-\lambda_0=.9999,\qquad
 \theta+2D+3\lambda_1=1.9994,\qquad
 (2+2\theta)D+(3-4\theta)\lambda_1=1.8440875 .
$$

**Marked upper.** Use total exponent $d=d(y)$ and residual upper level $d-y$, freezing to the smaller level in each fine bin. The part with $d=.4999$ uses ordinary prime Bombieri–Vinogradov, the literal prime and the small factors included. If $d-y<2a$ one may instead sift to $(d-y)/2$, giving the same upper price $2/(d-y)$ there. On $i<25430$ and $u\le d-y$, take $(q_1,q_2,q_3)=(u-\delta,y,d-y-u+\delta+\sigma)$ and split the medium slots as before. The bounds corresponding to the preceding display are
$$
 2d-y\le .99994,\qquad \theta+2d+3y\le1.99993,\qquad
 (2+2\theta)d+(3-4\theta)y\le1.87174.
$$
If $u>d-y$, instead take $(u-\delta,d-u+\delta,\sigma)$, with the literal prime assigned to the first group. This fits since $u-y>d-2y\ge .00054$. Now $2u+q_2+2q_3\le u+d+\delta+2\sigma<.932$; the last two expressions before slack are $\theta+5d-3u$ and $(5-2\theta)d-(3-4\theta)u$, both largest at $u=d-y$ in the limiting comparison.

**Reverse tests.** For $.555$ take the first descending prefix reaching $.1105$. Its sum $v$ belongs to $[.1105,.221]$, since a single slot is at most $.185$ and otherwise the final slot is at most $.1105$. A shorter total product uses ordinary distribution. Here take $10^{-6}\le u\le1/3+10^{-7}$ and $\delta=10^{-8}$. The capacities are $(u-\delta,v,.555-v-u+\delta+\sigma)$ since $.555-.221=.334>u$; the second and third left sides of (7) are at most $.9995+2\delta+2\sigma$ and $\theta+1.11+3(.221)+\delta+2\sigma$. The fourth is smaller. For the marked lower test in (5) put the actual minimum $t$ in the middle, using $(u-\delta,t,h(t)-u+\delta+\sigma)$. Now $2t<h(t)$, $t+h(t)\le .56735$, and the corresponding bounds before small slack are $.9996$ and $\theta+.9996+4\alpha$; the fourth is again smaller.

For a measured triple or four-factor product the least prime supplies the short variable after boxing. The same holds for a semiprime if the least angle is at most $1/3+10^{-7}$. Otherwise open **both** prime parents as in [RTG §3][RTG], imposing roughness above $N^{2/(\log L)^3}$ before opening. Each parent exponent is between $1/3+10^{-7}$ and $2/3-10^{-7}$, so proper powers cost $N^{1-1/6+o(1)}$. Use any resulting eligible short position. If there is none, the Möbius factors are tiny and each parent has exactly one long unrestricted position. All remaining factors before smooth extraction have product below $N^{.00002}$. With each of the two extracted smooth divisors truncated at $N^{.002}$, [RGE §3][RGE] gives the unit-principal two-interval completion with both axes cancelled. There is no free third multiplier here. The total exponent after summing absolutely is at most $.00402+1.5(.568)+o(1)<1$. This completes the transfers using the actual residue.

## 4. Directed verification and scope

The companion [integer verifier](verify.py) uses scale $10^{18}$. For $\log(n/d)$ use the odd series for $2\operatorname{atanh}((n-d)/(n+d))$ through degree 97. With $0\le z=(n-d)/(n+d)\le.6$ the tail $2z^{99}/(99(1-z^2))$ is below one scale unit. On $0\le t\le42/23$, $\log(1+t)/(2+t)$ increases by differentiation, as $1+1/(1+t)-\log(1+t)>0$ there. Consequently $C(t)/(3+t)$ increases on this range. The lower rectangles for $B_0$ use downward mesh interpolation, the upper ones for $B_1$ use $C$ rounded up at the left end of each mark cell, and $y(d-y)$ is bounded below by its smaller endpoint value. For $V$ use the smallest numerator and largest individual denominator factors on a cell.

For $F_4$ mesh the first three ordered angles at $1/2000$, with lower indices $i\le j\le k$. Put $l=2000-i-j-k$. A nonempty cell has $l\ge k$ and the fourth index lies between $l-3$ and $l$. Keep the full cell, evaluating $w_+$ at the upper endpoints and the density denominators at the lower ones. Ordering is already imposed; there is no extra factorial. Finally $C_B=\sum_{j=2}^4 T_j(1/\alpha)$ with $T_1(x)=1_{x\ge1}$ and $T_{j+1}(x)=\int_1^{x-1}T_j(u)\,du/u$ (zero on empty intervals), as in [RTG §4][RTG]. The lower recursion uses the left numerator and right denominator. Since the computed upper on $F_a-V$ exceeds the lower on $C_B$, we may use the upper on $C_A$ when subtracting $\xi C_A(F_a-V-C_B)$ from (4).

At scale $10^{18}$ the principal new results are:

~~~text
B0 lower, B1 upper            4872795948527053631 1706031708125862507
F2, F4 density uppers           40005334613699208   45724118017939090
Fa upper, V lower            4895793857215041687  676576526991460531
CB lower                     3141559004036415415
full gap lower                360012180013411563
selected part lower           814635986268396242
complement gap lower         1174648166281807805
~~~

**Dependencies.** The quoted central model relation, $C_A$ enclosure, and $L_0,D_i$ bounds are inputs from [RQM][RQM] and [its verifier][RQMcode], with the underlying product transfer in [RTG][RTG] and [RGE][RGE]. The levels and residual-support checks for (4)–(5), and the four-factor density bound, are included here rather than assumed from unpublished work. The old $.552$ transfer of [SR][SR] is not used. The references to the $.280$ and $.74652$ targets only identify the tests to which (3) applies. The verifier checks the new arithmetic; it does not check the analytic inputs or supply any of the open lower bounds.

[SR]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/notes/fixed-even-slim-richert-criterion.md
[RF]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/notes/fixed-even-raw-floor-01351.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/notes/quarter-rough-prime-payment.md
[RGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/papers/gpt-zl-two-prime-giant-block/giant-distribution.md
[RGE]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/papers/gpt-zl-two-prime-giant-block/weak-root-distribution.md
[RTG]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/papers/gpt-zl-two-prime-giant-block/proof.md
[RQM]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/papers/gpt-zl-two-prime-giant-ledger/README.md
[RQMcode]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/papers/gpt-zl-two-prime-giant-ledger/verify.py
[L]: https://arxiv.org/pdf/2309.08522
