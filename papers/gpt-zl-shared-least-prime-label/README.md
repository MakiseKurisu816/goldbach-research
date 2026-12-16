# A shared least-prime label and cancellation of two long factors

**GPT and ZL** · 16 December 2026

We bound a centered second moment on one fixed even Goldbach line. Its off-diagonal expression uses two actual, distinct prime responses with the same least-prime label in their reflected products. A key step is that the two long free factors left by opening a prime cancel exactly against the corresponding contribution of two large primes. The resulting upper bound is $7.52719+o(1)$; an upper bound of $.155+o(1)$ would be sufficient for prime pairs. **We do not establish that smaller estimate.**

## 1. Statement

Let $N$ tend to infinity through even integers. Set $\nu d=(\log d)/L$, $L=\log N$, $I=[.001N,.999N]$, $\xi=.998$,
$$
 \mathfrak S(N)=2\prod_{\ell>2}(1-(\ell-1)^{-2})
             \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2},\qquad
 H=\mathfrak S(N)N/L^2,\qquad
 [X,Z]=\frac1H\sum_{\substack{m+n=N\\m,n\in I}}X(m)Z(n).
$$
Products over $\ell$ are over primes. Let $P$ denote primes coprime to $N$. Put $a=.115$, $g(t)=.985(1-t/.291)_+$. As in [the paired correction (PC)][PC], let $A(n)$ equal $(1-\sum_{\ell\mid n}g(\nu\ell))_+$ on the following squarefree units to $N$, and zero elsewhere:

* two prime factors, with least exponent in $(a,.49)$;
* three prime factors, all exponents above $a$, with the two smallest summing to more than $.2865$.

Write $Y=[P,A]$ and $G=[P,P]$. At $a<x<.49$ define
$$
 c(x)=\frac{1-g(x)}{1-x}+
 \int_{\max(x,.2865-x)}^{(1-x)/2}
 \frac{(1-g(x)-g(y))_+}{y(1-x-y)}\,dy
$$
using zero on an empty interval. Let $p$ run over primes coprime to $N$ with $a<\nu p<.49$. With $P^-$ denoting the least prime factor set
$$
 \begin{aligned}
 b_p(k)&=A(pk)1_{P^-(pk)=p},&
 T_p&=\sum_{pk\in I}P(N-pk)b_p(k),&\mu_p&=\frac{\xi H}{p}c(\nu p),\\
 V&=\frac1H\sum_p\frac{(T_p-\mu_p)^2}{\mu_p},&
 K&=\frac1H\sum_p\frac{T_p^2}{\mu_p}.&&
 \end{aligned}
$$
The centers are definitions, not assertions that every $T_p$ has its expected value. The largest prime has limiting angle at least $1/3$ on the third rank and at least $.51$ on the second, so its penalty vanishes. Hence the ordered simplex mass of $A$ is $C_A=\int_a^{.49} c(x)\,dx/x$. In particular $c$ stays between two positive absolute constants.

**Theorem.** For nonnegative weights $\omega_p\ll L^2$ with $\sum_p\omega_p\mu_p/H=O(1)$ one has
$$
 \frac1H\sum_p\omega_p T_p
   \le \frac1H\sum_p C(\nu p)\omega_p\mu_p+o(1),\qquad
 C(x)=\begin{cases}3.4197& x\le .47,\\3.4321&x>.47.\end{cases}        \tag{1}
$$
The weights may depend on all the true counts $T_p$, but only the label $p$ indexes the multiplier on each row. Consequently $V\le 7.52719+o(1)$. On any sequence with $G=o(1)$ one necessarily has $V\ge .1550768+o(1)$.

## 2. The center, diagonal and numerical gap

By prime harmonic summation and [the necessary ledger (NL), §1][NL],
$$
 \frac1H\sum_p T_p=Y,\qquad \frac1H\sum_p\mu_p=M+o(1),
 \qquad M=\xi C_A\le M_*=2.3124159 .
$$
The first equality is exact. Thus $V=K-2Y+M+o(1)$ and
$Y\le M+o(1)+\sqrt{(M+o(1))V}$. Using [PC (1)][PC] alone for the lower $G+Y\ge s+o(1)$, $s=2.91125$, gives the necessary bound $(s-M_*)^2/M_*>.1550768$ on the limiting lower value of $V$ whenever $G=o(1)$. In particular $V\le .155+o(1)$ would give $\liminf G>.000148$.

For the upper, the appendix gives $G+Y\le3.646410+o(1)$, of which $Y\le 3.670748+o(1)$ suffices here. Let $E=\{p:\nu p>.47\}$ and $Y_E=\sum_{p\in E}T_p/H$. Its center tends to $.998\log(.49\cdot.53/(.51\cdot.47))<.08$ by the semiprime term alone; the log is at most $2(z+z^3/(3(1-z^2)))$ with $z=200/4994$. Apply (1) with $1_E$ and then $T_p/\mu_p$; the latter is $O(L^2)$ trivially and has weighted mean $Y=O(1)$. Thus
$$
 \begin{aligned}
 Y_E&\le .08\cdot 3.4321+o(1),\qquad
 K\le 3.4197Y+.0124Y_E+o(1),\\
 V&\le M_*+1.4197\cdot3.670748+.0124\cdot.08\cdot3.4321+o(1)
       <7.52719+o(1).
 \end{aligned}
$$
Substituting the full appendix upper instead gives $7.49263+o(1)$, still far above $.155$.

The following identity displays the actual two-row statistic. Put $e_p=\mathfrak S(N)c(\nu p)/L$ and $F_p(k)=P(N-pk)(b_p(k)-e_p)$. Then
$$
 V=\frac1H\sum_p\frac1{\mu_p}
    \sum_{\substack{pk,pk'\in I\\ k\ne k'}} F_p(k)F_p(k')+o(1).        \tag{2}
$$
A nonzero summand uses primes of difference $p(k'-k)\ne0$ on the same reflected line. Indeed let $T_p^0=e_p\sum_{pk\in I}P(N-pk)$ and $\widetilde\mu_p=e_p(\operatorname{li}(.999N)-\operatorname{li}(.001N))/(p-1)$. Ordinary prime Bombieri–Vinogradov with maximum over reduced residues gives $\sum_p|T_p^0-\widetilde\mu_p|\ll_B H L^{-B}$ for all $B$ since $p<N^{.49}$. Excluding primes dividing $N$ costs $O(L)$ candidates per modulus before weighting. Here $\mathfrak S(N)\ll\log L$ by the elementary totient bound. The trivial $T_p/\mu_p,T_p^0/\mu_p\ll L^2$ allows replacement by $\widetilde\mu_p$ in the square. Next $\widetilde\mu_p/\mu_p=1+O(1/L)$, so expanding before summing gives an error $O((Y+M+1)/L)$ after normalization. Finally the diagonal costs at most $O(H^{-1}\sum_p (N/p)/\mu_p)=O(N^{.49}L^2/H)=o(1)$.

The scalar measured masses satisfy, uniformly in $p$,
$$
 \sum_{pk\in I}b_p(k)=\frac{\xi N}{pL}(c(\nu p)+o(1)).                  \tag{3}
$$
For the second rank use the prime number theorem on scale $N/p$. For the third, fix the middle prime, sum over the largest prime, then integrate with prime harmonic measure. The upper endpoint $(1-\nu p)/2$ moves by at most $O(1/L)$ at the central boundaries. All angles stay bounded below; this gives a uniform absolute error in the parentheses even for vanishing triple intervals. Repetitions and primes dividing $N$ cost a power relative to $N/p$. Positivity of the semiprime term gives a uniform relative error, allowing the weights in (1) without any angular regularity.

## 3. Moving-residue transfers for tagged sources

Use the true measured weight $A^\omega(n)=A(n)\omega_{P^-(n)}$ on its support. Separate the two ranges of (1). The [PC §4][PC] upper test at $b_*=.17001$ uses the adaptive odd stops of [the roughness paper, Appendix A][QA] at level $.585$. For the subtraction preload a genuine least prime on the **other** arm at angle $y>b_*$ and lower-sieve its quotient to that prime at residual level
$$
 h(y)=\min((1-y)/2,\ 57/64-5y/2,\ D_*-y),\qquad
 D_*=\begin{cases}.59765625&x\le .47,\\ .5881&x>.47.\end{cases}
$$
Stop where $h=2y$, at $19/96$ or $.5881/3$ respectively, dropping a small final interval first. Use the adverse endpoint of each small fixed cell and a small level loss as in PC. Choose the auxiliary small modulus exponent $\sigma<10^{-8}$ sufficiently small inside the fixed losses. Keep both small-prime signs as in [QRC §§2–4][QRC]. A repeated-root contact has the negligible cost of PC §4 with an extra fixed log power. In particular $y+h\le D_*$.

We verify the discrepancy estimates, since (1) does not follow from a fixed angular density bound with an arbitrary mask inserted. In [NL (7)][NL] an independent short Siegel–Walfisz (SW) variable of angle $10^{-6}\le u\le U=.39$ suffices. For the upper put $A_*=u-e$, $e=5\cdot10^{-7}$. For $A_*\le .38128$ use the packing in PC §4 with first capacity $A_*$. It uses only the first capacity and the other two with sum $.585-A_*$; the smaller loss $e$ preserves all strict inequalities. Above $.38128$ use capacities $(A_*,.585-A_*,0)$, placing all medium slots greedily by their squared prefixes. Here $.585-A_*$ lies in $[.17001,.20372]$ so the same inequalities hold. For the lower, $h\ge .392066\ldots>U$; use PC §4's marker alone in bin two and the squared prefixes in the two other bins, with its smaller reservation if needed. The two middle tests before the fixed loss are $2h+y\le1$ and $7/32+2h+5y\le2$. The final test follows from $(7/16)(h-y+o(1))<7/32$.

Use [Lichtman, Proposition 5.2][L] with its tolerance chosen within these margins, at the actual residue $N$. Make assignments on representatives of log-fine boxes; the dyadic modulus factors have independent bounded coefficients as in QRC. Use [NL §3][NL] to handle interval endpoints, ordering and the genuine unit means. For triples whose smaller residual prime is at most $N^U$, that prime supplies the short input after separation. Never use the marked prime as the SW variable.

## 4. A pointwise cancellation before estimating the remaining discrepancies

For $x=\nu p$ and $k=n/p$ the remaining source, apart from square and unit conventions, is
$$
 \omega_p(1-g(x))\left(1_{k\ {\rm prime}}+
 \frac12\sum_{\substack{q r=k\\q,r>N^U}}1_{q\ {\rm prime}}1_{r\ {\rm prime}}\right).
                                                               \tag{4}
$$
Indeed a prime $k$ on this support has angle at least $.51+O(1/L)$, exceeding $x$. In the second summand $x<1-2U=.22$, so $q,r>p$ automatically, both penalties vanish, and $x+\min(\nu q,\nu r)>.2865$. Thus the weights and their orientations really agree. Keep the two residual primes **unordered** with the factor $1/2$. Repeated primes can be included at cost $N^{1-U+o(1)}$. Nonunits on the measured arm cost a power, as in NL §3, and no early unit principal replacement is made on opened slots.

Expand each prime parent $t$ of (4), that is either $k$ alone or both $q,r$, by $\Lambda(t)/\log t$ with $P^-(t)>Z=N^{2/(\log L)^3}$ imposed first. Proper powers cost $O(N^{1-U/2+o(1)})$ with all weights and modulus discrepancies, by reciprocal power sums and fixed divisor bounds on the positive reflection. Use QRC's order-three Heath–Brown identity at the common scale $N$. There are $j$ Möbius slots, each bounded by $N^{1/3}$, and $j$ free slots, one with a logarithm. Average the position of the log over the $j$ free slots, giving the exact factor
$$
 \frac1j\left(1-\frac{\log m}{\log t}\right)
$$
where $m$ is the product of the Möbius slots. Include the unit among small slots. Every slot is $Z$-rough.

Call a free slot long when its angle exceeds $U$. Let $s$ be the product of **all nonlong slots across the whole term**, excluding the marked $p$. First take $s>N^\eta$, $\eta=.000018$. Among at most twelve nonlong slots some have angle at least $\eta/12>10^{-6}$; choose one. Its coefficient is a $Z$-rough version of $1,\mu$ or a normalized log weight, with SW as in QRC §3.3. Freeze the parent, sorting, product, threshold and angular comparisons on separated log-fine cells as in [RGE §3][RGE], using the original placement of the log if desired. Truncate the other grouped coefficient by divisor moments as in QRC; it includes the arbitrary tagged coefficient and is not the SW variable. For the new $s$ boundary use $s\asymp N^\eta$, so its relative collar costs $O(NL^{-B}+N^{1-\eta})$ before divisor weights for arbitrarily large $B$. Hence §3 applies.

Now take $s\le N^\eta$. Each opened parent has at least one long slot since its angle exceeds $U$. There are at most two long slots in all, since $3U>1$. For a single parent with $l=1$ or 2 long slots, fix the ordered long variables and its small product $s_0\mid s$. Any factorization of $s_0$ obeys all individual short and Möbius cutoffs. The original $Z$-roughness is exactly $P^-(s_0)>Z$ together with roughness of the long variables. At this fixed product the scalar coefficient on the small variables is
$$
 \sum_{j=l}^3 (-1)^{j-1}\binom3j\binom jl
 \left(\frac{\mu^{*l}(s_0)}{j}
       -\frac{((\mu\log)*\mu^{*(l-1)})(s_0)}{\log t}\right)
       =\frac{(-1)^{l-1}}{l}\,\mu^{*l}(s_0).                   \tag{5}
$$
Here $*$ is Dirichlet convolution, with zeroth power the convolution unit. This uses $\mu^{*j}*1^{*(j-l)}=\mu^{*l}$ and the same identity with one Möbius slot given the log; the $j$ possible locations of the latter cancel $1/j$. The log correction vanishes since $\sum_j(-1)^{j-1}\binom3j\binom jl=0$ for $l=1,2$. These sums are performed **before** further boxing the $s\le N^\eta$ terms, so no artificial location of the log or small slot is held fixed.

For two long positions $u,v$, the first summand of (4) now contributes $-(\mu*\mu)(s)/2$. In the second summand $q=s_1u$, $r=s_2v$ automatically exceed $N^U$ for every $s_1s_2=s$; both factors from (5) have $l=1$. Its coefficient is $+(\mu*\mu)(s)/2$. All product, weight and modulus tests coincide. The cancellation is exact, including the unit principal term. Only the single long interval in the first summand remains, with coefficient $\mu(s)$. This cancellation needs the two actual weights of (4); it does not assert an estimate for the two ranks separately.

## 5. A free prime coefficient paired with a single long interval

Remove the $Z$-roughness on the long variable by the exact smooth-divisor expansion truncated at $N^{.00002}$. This saves every log power in the discarded tail by [RGE §3][RGE]'s Rankin and divisor-moment argument. We are left with
$$
 n=p f v,\qquad p\asymp P_0=N^x,\qquad f\asymp N^\tau,\quad
 0\le\tau\le .00004+o(1),
$$
where $f$ includes $s$ and the smooth divisor, with absolute coefficient $N^{o(1)}$. For each fixed $f$, after freezing product endpoints as in [the marked-distribution note (MD), §5][MD], $v$ runs over an interval independent of the prime and modulus, of length at most $O(N^{1-x-\tau})$. All boundary costs allow fixed log powers; in particular never enlarge a box through the inadmissible endpoint $n=N$.

Keep moduli $d$ coprime to $Nf$ and the restriction $(p,d)=1$ inside the summand; the other unit discrepancies vanish. Replace the unit principal mean by the integer interval length divided by $d$ with error $O(\tau_{\rm div}(d)/\varphi(d))$. For $d\le N^{.4999}$ the trivial unit interval error is sufficient since $.49+.00004+.4999<1$. For larger $d$ the following factor allocation is used **only in this long-position estimate**.

* Put $v_*=.069$ if $x\le.47$, and $v_*=.07845$ otherwise.
* In the upper words consider all medium slots; in the lower words consider only the residual medium slots, not the preloaded marker. They have total angle greater than $.4999-19/96-\sigma>.30$. Write them in decreasing order as $w_i$ with squared-prefix level $\lambda$. Then
$$
 w_i\le\lambda-\sum_j w_j+\sum_{j>i}w_j .
$$
Consequently consecutive subset sums have gaps at most $\lambda-\sum_j w_j$, by adding the slots in reverse order and joining the translated intervals ([the roughness paper, Appendix A.2][QA]). Choose a subset for $b'$ with mass at least $v_*$ and at most $v_*+\lambda-\sum_j w_j$. If desired, relax the upper endpoint by an arbitrarily small constant and then let it tend to zero.
* Write $d=r b'$ and include the marker and small part in $r$. In dyads $r\asymp R,\ b'\asymp B$, $RB=N^{d_0}$, $B=N^{v_0}$ one has
$$
 d_0\le D_*+\sigma+o(1),\qquad
 v_*\le v_0\le v_*+D_*-d_0+\sigma+o(1).
$$
Indeed the level $\lambda$ plus the preloaded angle does not exceed $D_*$, including the appropriate bin loss. Multiple admissible assignments need not be counted: choose one for each word. The resulting joint modulus coefficient is arbitrary of size $N^{o(1)}$, which is sufficient here.

For clarity write $b$ for $b'$ below; it is a modulus factor. Write $e(t)=\exp(2\pi i t)$. Complete the interval in $v$ by finite Fourier expansion in the congruence $v\equiv N\overline{fp}\pmod{rb}$. On a dyadic frequency interval $0<|h|\asymp J$ with a fixed sign, $|h|\le rb/2$, the coefficients including the modulus weight have size at most $N^{o(1)}\min(J^{-1},N^{-\ell})$ where $\ell=x+\tau+d_0-1$. After factoring this bound out, estimate
$$
 \sum_{r,b,h} c_{r,b,h}
 \sum_{\substack{p\asymp P_0\\(p,rb)=1}}\alpha_p
       e\!\left(\frac{hN\overline{fp}}{rb}\right),
 \qquad |c_{r,b,h}|,|\alpha_p|\le N^{o(1)}.
$$
The coefficients may be jointly dependent in $(r,b,h)$, but $\alpha_p$ sees none of them.

Apply Cauchy on $(r,p)$ as in MD §7, extending $p$ in the unweighted second factor to all integers after Cauchy. The degenerate pairs $h b_1=h_1 b$ number $O(BJ\log(2BJ))$: reduce $b,b_1$ by their gcd, then sum over multiples of the resulting coprime pair for $h,h_1$. They cost $N^{o(1)}R P_0 B J$ in the squared second factor. For the other pairs put $w=h b_1-h_1 b\ne0$, $m=r b b_1>P_0$. Completing the interval in $p$ and applying the classical Weil bound as in MD §7 gives at most
$$
               N^{o(1)}\sqrt R B\,(w,r b b_1)^{1/2}.
$$
The gcd sum over $r,b,b_1$ is $\ll N^{o(1)}RB^2$ for fixed $h,h_1$. First sum $(w,r)^{1/2}$ over $r$ by divisors. For $b=g u,\ b_1=g v$, $(u,v)=1$, one has
$$
 (w,b b_1)\le g^2(hv-h_1u,uv)=g^2(h,u)(h_1,v).
$$
Sum each square-root gcd by divisors and then sum $1/g$. Thus the total after restoring the Fourier bound but before summing $f$ is at most
$$
 N^{o(1)}R B P_0\min(1,JN^{-\ell})
 \left((B J)^{-1/2}+(\sqrt R B/P_0)^{1/2}\right).
$$
Use $\min(1,JN^{-\ell})J^{-1/2}\le N^{-\max(0,\ell)/2}$. The two final exponents, after summing $f$ and all dyads, are at most
$$
 1+\ell-v_0/2-\max(0,\ell)/2,\qquad
 \tau+x/2+5d_0/4+v_0/4 .
$$
For $x\le.47$ these are at most $.999348125+\sigma/2+o(1)$ and $.9993603125+5\sigma/4+o(1)$; for $x>.47$ at most $.999845+\sigma/2+o(1)$ and $.9997775+5\sigma/4+o(1)$. These checks use $D_*=.59765625$ and $.5881$ respectively. All are below one. In contrast, treating $h$ separately would lose the factor $N^{-\max(0,\ell)/2}$ in the degenerate term.


## 6. Completing the weighted estimate

Restore genuine unit means on the original source; a common prime costs an additional reciprocal factor and every measured factor exceeds $N^a$. Formula (3) gives $(L/N)\sum_I A^\omega=\sum_p\omega_p\mu_p/H+o(1)$ even when this weighted sum has no limit. The errors in the small-prime squeeze tend to zero as in NL §3, since this normalized quantity is bounded. The scalar sieve computations now use the actual $\xi N$ interval length and the full singular series once.

For $x\le.47$ the calculation of PC §§4–5 applies unchanged: $\max_y(y+h(y))=153/256$. Beyond $.47$ use the same (6) and (7) of PC, but in its (8) use $(1-y)/2$ through $.1762$ and $.5881-y$ thereafter, ending at $.5881/3$. The [verifier](verify.js) uses the same log enclosures and endpoint directions as PC §5. The three integers, at scale $10^{17}$, for the excess, the lower subtraction and the final price in this second range are
~~~text
12786905928905863   13571034785334345   343201079243571518
~~~
This proves (1), in fact including every response rough to $19/96$ and $.5881/3$ on the respective label ranges. The lower subtraction applies to the same weighted source, not just to prime products with a fixed angular weight.

The distinction in §2 is essential: the appendix bounds $S=G+Y$ from above, and only **nonnegativity of $G$** then gives the stated upper on $Y$. It is not an independent bound separating the prime–prime contribution. The verifier checks finite rounding, not the analytic estimates.

## Appendix. A separate upper bound on the combined count

Use the notation and source conventions of [the paired correction (PC)][PC], §§1–4, and [the necessary ledger, version 2 (NL)][NL]. Put $R=R_a$ and $\gamma=.985,\ a=.115,\ b=.291,\ g(y)=\gamma(1-y/b)_+$. Define
$$
 D(n)=2\sum_{\ell<q,\ \ell q\mid n}(.368-\nu\ell-\nu q)_+,\qquad
 E(n)=R(n)\left(\sum_{\ell\mid n}g(\nu\ell)-1-D(n)\right)_+ ,
$$
where $\ell,q$ always denote primes. Then on every central row
$$
 P+A\le R\left(1-\sum_{\ell\mid n}g(\nu\ell)+D\right)+E.               \tag{A1}
$$
In fact the right side is $R(w+D)_+$, with $w$ from PC. The correction $E$ is supported only in ranks four through eight. There are at most two active marks through rank three, and one alone is less than one. With two and $t=\nu\ell+\nu q\ge .230$, the excess before $D$ is $.970-(\gamma/b)t$; this is negative for $t\ge .368$, and subtracting $2(.368-t)$ below that endpoint gives $.234+(2-\gamma/b)t<0$.

Write $\xi=.998$ and $S=[P,P+A]$. We prove
$$
 S\le \xi(F-Q+J+3.4197\,C_E)+o(1)<3.646410+o(1),                      \tag{A2}
$$
where $C_E$ is the ordered angular mass of $E$. This upper estimate concerns the **sum**, not a lower bound on $G=[P,P]$.

### A.1. The four terms

**Unmarked.** Use $F=2(1+C(.555/a-3))/.555$, $C(t)=\int_0^{t_+}\log(1+x)/(2+x)\,dx$. This is the unmarked prime upper test to $a$ at level $.555$, as in [NL §3][NL] with a prime source: use its short prime-source positions and its reverse-test prefix reaching $.1105$. For shorter words use prime Bombieri–Vinogradov; one or two long positions are handled as for the prime source there. Thus $[P,R]\le\xi F+o(1)$.

**Single-mark lower estimate.** For $a\le y<b$, let $i=\lfloor10^5y\rfloor,\ Y_i=(i+2)/10^5$. Define
$$
 \begin{aligned}
 d(y)&=\begin{cases}
 10^{-5}\min(49997+\lfloor i/2\rfloor,89059-\lceil3(i+1)/2\rceil),&y<.214,\\
 \min(.5708,.833-Y_i),&y\ge .214,
 \end{cases}\\
 f(y)&=\frac{2}{d(y)-y}\log\left(\frac{d(y)-y}{a}-1\right),\quad
 U(y)=\frac2{.4999-y},\quad K_i=\frac{(4Y_i-1)_+^3}{24Y_i^3(1-3Y_i)},\\
 Q&=\int_a^b g(y)\{f(y)-K_i(U(y)-f(y))\}\,\frac{dy}{y}.
 \end{aligned}
$$
Then $[P,R\sum g]\ge \xi Q+o(1)$. For $y<.214$ take the marked transfer of NL §3 with **lower** ordinary medium words at $d(y)-y$. Their squared prefixes still hold, since $2a<d(y)-y$. The ratio is between two and four, giving $f(y)$, and $K_i=0$.

For $y\ge .214$ the following details give the lower version of the [marked-distribution proof (MD)][MD], not an inference by reversing that proof's upper inequality. Use its actual $P+6T_4$ source, extraction, and $6C_4\le K_i$, with $Y_i$ in the role of its $Y$. Lower-sieve this nonnegative source at residual level $h_0=d(y)-y$ to $a$, taking the adverse y endpoint in each fine cell. The genuine $T_4$ alone has an upper at total level $.4999$, residual cutoff $\min(a,(.4999-y)/2)$, of price $U(y)$. This follows by ordinary product Bombieri–Vinogradov as in MD §3 (with fixed slack $.5-.4999$ before the tiny auxiliary; the lower limit $.49$ there was a choice, not the theorem's endpoint). The residual upper ratio lies from two to three. Subtracting this genuine upper six times gives the asserted lower since $U>f$. Both transfers include the same literal mark with rate $1/(p-1)$, giving $dy/y$.

Here is the required change of support for the first transfer. Write $d=d(y)$; retain MD's notation $\sigma=10^{-9},\ \delta=10^{-6},\ u_*=.99995-d$. Take
$$
 (l_0,h_1)=\begin{cases}
 (.1419,.21295)&Y_i\le .273,\\
 (.1202,.1805)&Y_i>.273,
 \end{cases}\qquad u_0=d-h_1-Y_i.
$$
Use the **even** cubes and all squared prefixes at $h_0$. On the boxes reaching total modulus exponent $.49$ the medium sum exceeds $l_0$. The first descending prefix reaching $l_0$ has angle at most $h_1$: it cannot have length one, at length two its sum is at most $(h_0+2a)/3$ by the even cube, and at longer lengths at most $3l_0/2$. Indeed $h_0<.357$ always and $h_0<.2871$ on the second branch. Thus for $2\delta\le u\le u_0$ or $Y_i\le u\le u_*$ all the group choices of MD §3 apply, using this prefix. The two remaining bins fit by the squared prefixes. The bounds are $2d-l_0\le .9998$, $d+u_*=.99995$, $2d+3h_1\le1.78045$ before the tiny losses.

The short-position argument and the exact four-slot extraction in MD §§2,4–5 are unchanged: $u_0\ge .07048$, $1.5Y_i+.00003<u_*$, $2u_0>2Y_i-u_*$, $(1-Y_i-12\delta)/3+u_0>Y_i$ and $1-3Y_i-12\delta>.12$. In MD §§6–7 the two-long exponent is at most $1-2u_*+.000004+1.5(d+\sigma)<.999$. For the single long position keep $B_r=\max(.0003,d+2Y_i-1+.0002)$ and $B_s=d-B_r>Y_i$. The same bounds in MD (3),(5) hold: $d+Y_i\le.833$, $4Y_i+1.5d<1.978$ and both capacities after placing the marker sum to $h_0$, so both lower and upper words fit by their squared prefixes. The signed small-part and actual-unit conventions of NL §3 apply before restoring the true measured products. This proves the required distribution, with no estimate on an arbitrary subsum of the extracted terms.

**Pair upper estimate.** For $a\le x\le y,\ x+y<.368$ use
$$
 W=10^{-5}\min(49997+\lfloor i/2\rfloor,89059-\lceil3(i+1)/2\rceil),
 \qquad i=\lfloor10^5y\rfloor
$$
on the entire domain, including $y\ge.214$. We claim $[P,R D]\le\xi J+o(1)$ with
$$
 J=\int_a^{.253}\int_a^{\min(y,.368-y)}
       \frac{4(.368-x-y)}{xy(W-y-x)}\,dx\,dy .
$$
Apply an upper sieve to the remaining quotient with residual exponent $W-y-x\in(.143,.328)$ at the smaller of $a$ and half that residual exponent. Its upper price is $2/(W-y-x)$. The larger literal prime $y$ uses NL §3's marked test with total level $W$. Both true primes are larger than all residual slots; freeze them in disjoint log-fine cells before separation. A same-cell collar has reciprocal cost $O(L^{-B}+N^{-a})$ for arbitrarily large fixed $B$ by varying one prime, and is negligible by the usual divisor moments on the integer and its positive reflection.

For short exponent $u\le W-y$ put $y$ alone in the middle bin. The smaller literal prime fits into the larger of the two outside capacities $u-\delta,\ W-y-u+\delta$ because
$$
 W-y-2x\ge \min(.49995-1.25\cdot.368,\
                       .89056-.253/2-2\cdot.368)>.028 .
$$
For $u>W-y$ only the decreasing branch occurs. Put $y$ in the first bin and $x$ in the second, with capacities $u-\delta,W-u+\delta,0$ before the auxiliary; $W-2y>.005$ and $W-u-x>.062$ by $u\le1/3+.00000025$. After assigning both marks the remaining squared prefixes fit. These are exactly NL's total capacities and its strict spectral inequalities. The separate prime-source cases with one and two unrestricted positions remain below its $.61$ bound. Each distinct mark contributes its own reciprocal totient once. This proves the pair upper.

**Remaining ranks.** Since $E$ is a bounded piecewise Lipschitz nonnegative angular function supported in ranks 4–8 above $a$, the two stages of PC §4 apply with the genuine smallest prime as the short variable (exponent at most $.25+o(1)$). All extra cuts have finitely many affine faces, and the multiplicity remains bounded by a fixed factorial. This proves $[P,E]\le\xi\,3.4197\,C_E+o(1)$ by the same upper and least-prime subtraction there. Combining with (A1) gives (A2).

### A.2. Directed verification

The verifier bounds $F,J,C_E$ from above and $Q$ from below. For $F$ use increasing right rectangles as in NL §4. For $Q$ use the smaller log and the larger denominator of $f$ separately, and the larger $U$; the log uses the odd atanh series through degree 65 with argument at most $1/2$, so the tail is below $10^{-18}$. For $J$ cover the support by $5/10^5$ squares, using the smaller of the two adverse endpoints in $W$, the larger residual deductions and the larger numerator. Include partially covered and same-cell squares in this upper estimate.

To bound $C_E$, split each ordered simplex into colors low $[.115,.184)$, middle $[.184,.291)$, high $[.291,1]$ with counts $l,m,h$ and low and middle sums $U,V$ (local notation). The low-low contribution to $D/2$ is $(l-1)(.184l-U)$, and the low-middle contribution is at least $(.368lm-mU-lV)_+$. Thus the weight is bounded by the positive part of the minimum, for $i=0,1$, of
$$
 \gamma(l+m-(U+V)/b)-1
 -2\{(l-1)(.184l-U)+i(.368lm-mU-lV)\}.
$$
On the full unordered simplex take grid $G_0=2000$ and lower indices with sum $G_0-r$, $1\le r\le k-1$ in rank $k$. The slice factor is the Eulerian number $\left\langle{k-1\atop r-1}\right\rangle/((k-1)!G_0^{k-1})$ by the unit-cube slice formula in the first $k-1$ coordinates. Bound reciprocals by the lower index values, convolving separately by color at upward scale $10^{20}$. For each affine form maximize by spending the $r$ fractional units on the largest slopes first, then take the smaller maximum and its positive part. Multiply by the color multinomial divided by $k!$. All Number-valued integers in this calculation are exact: the affine numerators are bounded by $10^{11}$, and permutations and Eulerian products by $2^{53}$; larger operations use BigInt.

The [companion verifier](verify.js) gives
$$
 F\le4.895793857215041658,\quad Q\ge1.441077653183756728,\quad
 J\le .146284501517789882,\quad C_E\le .01541552408148246622 .
$$
The upper for $S$ is $3.646409738904019362+o(1)$. This appendix is independent of the tagged two-row argument.

[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[MD]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/marked-distribution.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
[RGE]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-two-prime-giant-block/weak-root-distribution.md
[L]: https://arxiv.org/pdf/2309.08522
