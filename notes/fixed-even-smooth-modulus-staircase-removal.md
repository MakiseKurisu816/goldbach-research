# Signed removal of a literal smooth-modulus staircase

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the original fixed even target, physical central interval, true right $A=A_2+A_3$, raw cutoff $D_0=\sqrt N/L^{B_0}$, and the exact paid support and literal closures of the [same-center residual](fixed-even-unmarked-sieve-price-limit.md). Restrict the **right least-prime angle** here to $\tau=.1355\le u\le .290$. On the left remove only the following literal long moduli $F$, not entire physical rows. Each row of the table gives an angle interval for $F$, a fine-factor floor $a$ (primes at or below this angle belong to the fine part), and a maximum $c$ for the product angle of **all** its other factors.
$
\begin{array}{c|c|c}
 \nu F\ \text{interval}&a&c\\\hline
 (\nu D_0,.540]&.046&.21835\\
 (.540,.550]&.038&.21435\\
 (.550,.560]&.030&.21035\\
 (.560,.570]&.022&.20635\\
 (.570,.580]&.014&.20235\\
 (.580,.590]&.006&.19835\\
 (.590,.595]&.002&.19635\\
 (.595,.597]&.0004&.19555
\end{array}
$
The sum of these genuine signed contributions, with their original Möbius and radial log factors, has **absolute value of the signed sum** at most $.000052617H+o(H)$. This is not a sum-of-absolute-values estimate. Every such $F$ contains a prime $\le N^{.046}$, so its actual left row lies outside $E^+$. Its medium core is too small to contain either qualifying four-short or six-short mark product. Thus this projection belongs to exactly the original residual before removing the semiprime block. There is no overlap with the separately reserved rough semiprime rows. No part of this estimate changes the independent whole-phase upper.

## 1. Signed distribution for the full selected literal family

Let $D$ be the upper endpoint of a row of the table, $M$ the intrinsic medium core, and $d=\nu F$. The right true least prime supplies the genuine short SW variable at exponent $u$; the remaining actual right factors on ranks two and three are boxed as in the genuine [moving-residue transfers](quarter-rough-prime-payment.md). For each fine $u$ box take an adverse upper endpoint $u_+$. Sort the fine primes of $F$ decreasingly. The first group $q_1$ is their shortest prefix reaching $u_+-a-\sigma$, with $\sigma$ a sufficiently small fixed positive reserve, for example $10^{-6}$. Its deficit $e=u_+-\nu q_1$ lies between $\sigma$ and $a+\sigma$. There is enough fine mass to reach the prefix in every table row. Put the whole core $M$ in the middle group $q_2$, adding the shortest needed remaining fine prefix to reach
$2D-1+2e+\sigma$. The remaining factors form $q_3$. The middle group has angle at most $\max(c,2D-1+3a+3\sigma)$, and the available angle $d-\nu q_1$ exceeds the crossing threshold. Direct substitution in [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) gives strict middle walls: the second is at most $1-\sigma$ before the box loss and the third is less than 2 by the tabulated margins. The fourth is weaker since $D+e-2\nu q_2<.5$. The first group has a strict short-source gap. These tests hold for the actual moving residue $N$.

There is no bound on the number of fine atoms. Do not assign a separate box to every fine prime or claim arbitrary signed-modulus BV. The prefix is instead characterized exactly by integer comparisons: for threshold $X_1$, $q_1\ge X_1$ and $q_1/P^-(q_1)<X_1$, with its smallest prime exceeding the largest later fine prime. Similarly $q_1^2q_2$ crosses the second threshold, with the last **added fine factor** removed to express the strict previous failure; the case of no added factor is separate. The core is intrinsic to $q_2$. Extremal-prime comparisons, the total band of $F$, and exact ordering separate by truncated Perron on the modulus variables, as in the [existing signed sharp-word transfer](fixed-even-layered-sharp-union-05615.md), using half-integer boundaries. These integer comparisons have polynomially bounded arguments and logarithmic loss. The sign $\mu(F)$ is exactly the product of the three group signs, since their prime sets are disjoint. Do not twist the genuine SW variable by a high Perron frequency; keep the right actual prime gates and weights in log-fine boxes and use radial partial summation. This proves arbitrary fixed log saving for the signed discrepancy of this specified family, with the exact original unit principal.

The original factor $1-\log F/\log(N-n)$ is kept inside the comparison and then evaluated on the signed principal; replacing it first in an absolute divisor bound would be too costly. Contacts in the unit principal can occur only through the medium core, because genuine right prime factors exceed $N^\tau$; their reciprocal polynomial cost is negligible. The central interval and $N$ are not averaged in this comparison.

## 2. The signed principal is almost flat, not identically zero

For fixed $a$, $m_N(f)=\mu(f)1_{(f,N)=1}/\varphi(f)$, and $X=N^t$, the cumulative harmonic restricted to fine $f$ satisfies
$
 \sum_{\substack{f\le X\\ P^+(f)\le N^a}}m_N(f)
 =\frac{\mathfrak S(N)}{aL}\omega(t/a)+O_a((\log L)^2/L^2)
$
uniformly on the intervals below. Here $\omega$ is Buchstab's function. To verify this, convolve $m_N$ with the positive rough Euler correction $h(p^j)=(p-1)^{-j}$ for $p>N^a,\ p\nmid N$. Prime harmonic summation on its finite product simplices gives the cumulative rough mass with endpoint error $O_A(L^{-A})$ and derivative $\omega(t/a)/a$ on the log-angle scale. Repetitions and target contacts cost a power. Partial summation against $M_N(e^v)=\sum_{f\le e^v}m_N(f)$ gives the derivative term above, since
$\int_0^\infty M_N(e^v)\,dv=\mathfrak S(N)$.
For uniformity, convolve $m_N$ with the standard Euler correction to $\mu(n)/n$ as in [the fixed-target conditional Mertens argument](fixed-even-signed-squarefree-tiny-prime-removal.md); its first absolute log moment is $O((\log L)^2)$. Möbius PNT gives the required absolute integrated moment of $M_N$, and its Laplace transform at zero gives the displayed integral. The derivative is Lipschitz on the compact ranges used here; the small-$v$ expansion and large-$v$ tail give the uniform error shown. The tilded $N$-local Euler value occurs **once**, not as a second singular factor.

Freeze a squarefree medium core of total angle $s$. It is automatically coprime to the fine factors. Integrating the exact radial linear weight against the preceding signed harmonic principal gives, after division by $\mathfrak S(N)/L$,
$
 K(s)=a^{-2}\int_{d_{\rm lo}}^D(1-t)\omega'((t-s)/a)\,dt ,
$
where $d_{\rm lo}$ is the row's lower endpoint, using the actual $\nu D_0$ in the initial band. The factor $L/\log(N-n)=1+O(1/L)$ may now be replaced in the principal by signed partial summation. The cumulative **signed** core measure is the finite alternating harmonic simplex sum $\rho(s/a)$, with an atom of 1 at zero and density $-\rho(s/a-1)/s$ above $a$. This is the Dickman delay identity, and keeps cancellations between genuine core ranks rather than using absolute core density. Thus the scaled signed principal is bounded in absolute value by
$
 |K(0)|+\int_a^c |K(s)|\rho(s/a-1)\,ds/s .
$

## 3. Directed budget and the residual

For $j\ge3$, $\sup_{v\ge j}|\omega'(v)|\le .136/j!$: on $[2,3]$, $\omega(v)=(1+\log(v-1))/v\in[.5,.568]$, and delay averaging preserves this range; use $v\omega'(v)=\omega(v-1)-\omega(v)$ and integrate the previous derivative over a unit interval. Use $d=.499$ for the initial lower endpoint in the outward estimate (the selected arithmetic moduli still begin at $D_0$). Let $E=10^5$ be the angle grid, $Q=10^{27}$, and $B=10000$ the Dickman grid. Set $U_0,\ldots,U_B=Q$ and
$U_j=\lceil\sum_{t=j-B}^{j-1}U_t/j\rceil$.
This uses the positive delay integral with decreasing left endpoints. Beyond index 400000 use one tick since $\rho(40)\le1/40!<1/Q$. In integer angle ticks for each row, sum for $i=a,\ldots,c-1$ the ceilings of
$
 \frac{136(E-d)(D-d)U_{\lfloor(i-a)B/a\rfloor}}
      {1000a^2\,i\,\lfloor(d-i-1)/a\rfloor!}
$
and add the empty-core term $\lceil136(E-d)(D-d)Q/(1000a^2\lfloor d/a\rfloor!)\rceil$. The eight exact outward totals are
$
\begin{array}{r}
40432399125829685658857\\10652902004807276114\\775526456804203\\
4219778\\18836\\19236\\19436\\19516 .
\end{array}
$
Their sum is $40443052803360954035976/Q$. The true right angular $A$-mass in the selected least strip is below 1.301: its rank-two integral through .290 is below .680804, and the full rank-three integral is below .619547. The radial true source factor $\xi$ is at most 1. Hence the corresponding absolute signed debit is below $.000052617H$, as claimed. All interval errors are $o(H)$; multiplying the main by the true right mass inserts no second singular factor.

The new support can be used with a conservative $.11789H$ sufficient target if no other changes are made. This is not a term paid by the independent $1.337029H$ certificate.
