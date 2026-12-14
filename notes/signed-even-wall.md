# A two-integer matching inside the even-rank correction

The [inverse-exponent tilt](even-quotient-tilt.md), abbreviated EQ, differs from its stripped-quotient predecessor by a signed wall. We resolve that wall by opposite **integer** labels and by arbitrarily fine fixed-power cells on a separate test. EQ with a prime-or-two-prime partner is unchanged; this note does not assert the matching below on that partner. In particular the two supplies are not additive.

## 1. The new partner and the score

Let $N$ be a sufficiently large even integer, $L=\log N$, $\nu=\log_N$, $B=\sqrt N/L^A$ for a fixed $A\ge10^6$, $H=\mathfrak S(N)N/(2L^2)$ with the full binary singular series. Use $\sigma=\eta^{.9995},\ \rho=\eta^{.9988},\ Y=N^\sigma,\ Z=N^\rho$. Throughout, "rapid" means the normalized absolute limsup for even $N\to\infty$ at fixed $\eta$ is $O_j(\eta^j)$ for every fixed $j>0$. Only after this limsup do we take sufficiently small $\eta$ tending to zero.

Use actual rows $m+n=N$ with
\[
 \begin{gathered}
  N/4<m\le N/3,\qquad m=pu\text{ squarefree},\quad
       p\text{ prime},\quad \rho/2<\nu p\le3\rho/4,\qquad P^-u>Z,\\
  n=qh,\quad q\text{ prime},\qquad .00008<\nu q\le.00012,\quad
                 \mu^2(h)=1,\quad P^-h>N^{.25}.
 \end{gathered}                                                     \tag{1}
\]
Require $(mn,N)=1$. The prime p is the unique least prime of m and its entire $(Y,Z]$ label, since $\rho/2>\sigma$ eventually. Likewise q is the unique least prime of n. The second label **h** has one, two or three prime factors; in particular n is never a prime.

For every subinterval $E\subset[.25,.55]$, with either choice of endpoints, put
\[
 W_E(m)= -1_{\omega(u)\ {\rm odd}}\!
   \sum_{\substack{d\mid u,\ d<\sqrt u\\ z_d\in E}}\mu(d),
        \qquad z_d=\log_p(u/d^2).
\]
This is a signed **integer** on an original even-rank m. The analogous weighted sum on $0<z_d<1$ with weight $1-z_d$ is precisely EQ (5). One may discard the rank indicator only after pairing complements:
\[
 W_E(m)=-\frac12\sum_{d\mid u}\mu(d)
            \big(1_{z_d\in E}-1_{-z_d\in E}\big).                     \tag{2}
\]
For even rank u the complementary terms cancel, and for odd rank u they double. At rank one for u the support excludes the only possible term. Thus nonzero scores require even rank at least four for m.

For any **common** E we claim
\[
 \boxed{\displaystyle
 \frac1H\sum_{p,h}\sup_{I}
  \left|\sum_{\substack{\text{rows (1) with these }p,h\\m/N\in I}}
                              W_E(m)\right| \quad\text{is rapid}.}    \tag{3}
\]
Here I can be a different interval for every pair $(p,h)$. The bound is uniform in E but the approximation used below does not require a separate E chosen for each h.

Both signs are realized in disjoint families of **rank four** with total size at least $5\cdot10^{-7}\rho H$ each, for the common window $E=[.25,.55]$, sufficiently small $\eta$ and then sufficiently large N. One family has $M^*(u)=0$ but strictly negative EQ (5); the other has $M^*(u)=-2$ and strictly positive EQ (5). Each such row supplies just one unit of the indicated unweighted wall. We prove the following more precise consequence in §4. Given any fixed $J_0>0$, apart from a rapid number in units H, these units of **both** signs can be matched to opposing units on actual even-rank rows with the same p, the same h, and differences at most $\eta^{J_0}$ in both $m/N$ and the wall coordinate. Partner rows need not have rank four.

## 2. Proof of the signed estimate

Use [the joint-label prefix estimate](joint-label-prefix.md), denoted JLP, interchanging its two sides: its measured prime is q, and its opposite label is p. Choose its lower exponent $.00008$, which exceeds $32\rho\log^2(1/\eta)$ for small enough $\eta$. Use the weight indicating the conditions on h and q and the interval on $m/N$; with fixed h the latter is one interval of q. The unit conditions are allowed. In JLP §4 use its **quotient** version: replace the sum over $x\mid s$ in its (7) by the single choice $x=1$, so that $M_X(u)$ rather than $M_X(m)$ results. This is an exact calculation on the squarefree rows, not an inverse assumption about a sup norm. All $s=p$ in (1) are below its overload threshold. The index in JLP (2) is just $d'$ and the sieve modulus is still $s d'e$, retaining the adjusted local rate $1/r$ at $r\mid s$. The absolute costs can only use the same envelope; the main term now contains $\varrho(\log_Z X)$ alone with $\varrho$ Dickman's function. At $N^{.1}\le X\le B$ this has factorial decay, with the very same polynomial cost in $1/\sigma$ in JLP. Thus its conclusion is
\[
  \frac1H\sum_{p,h}\sup_{I,\ N^{.1}\le X\le B}
    \left|\sum_{\substack{\text{rows (1) with these }p,h\\m/N\in I}}
                         M_X(u)\right| \quad\text{rapid}.             \tag{4}
\]

Replace m by N in the two divisor thresholds from (2). For either endpoint $v$ of E the resulting thresholds are
\[
                     X=\sqrt{N/p^{1\pm v}} .
\]
All are strictly between $N^{.1}$ and B with power margins at fixed parameters, including for the small shifts needed for strict cuts. The four cumulative measurements are covered by (4). To justify the physical replacement note that any changed divisor lies in $[X/2,X]$ with $P^-d>Z$. This interval depends on p but **not on h**. With pd fixed, $(pd,N)=1$, the rough conditions on both sides alone give $O(H/(\sigma^2 p d))$ possible rows by a two-root upper sieve through Y: $pd<N^{.51}$ and all its primes exceed Y. In the remaining progression the two roots coincide precisely at primes of N. Each row has a unique q,h. The one-root bound in this dyad gives $\sum 1/d\ll1/(\rho L)$, and $\sum 1/p=O(1)$ in (1). Thus the total cost in units H is $O(1/(\sigma^2\rho L))=o_\eta(1)$, even for the separate choices of I. This proves (3).

## 3. Two open boxes of actual signs

For each sign $\epsilon\in\{+1,-1\}$ start with the following **m-only** sequence. Use m and p as in (1), with $(m,N)=1$, and write
\[
  u=r_1r_2r_3,\quad r_1<r_2<r_3\text{ prime},\quad
  \theta=\nu p,\quad a=\nu r_1,\quad b=\nu r_2,\quad
 .155<a<.165,\qquad
  a+b=\frac{1-\theta}2+\epsilon\frac{t\theta}2,\quad .32<t<.48.       \tag{5}
\]
The last display defines an interval of b, not a point constraint. Write $c_0=1-\theta-a-b$. Then $b<.346$ and $c_0<.5$; both are bounded away from zero, $b>.333$ and $c_0>.498$ eventually. The actual $\nu r_3=c_0+\log_N(m/N)$. On the plus side $r_3<\sqrt u$ and the only contributing d in $[.25,.55]$ is $r_3$, with $z_d=t-\log_p(m/N)$. On the minus side $r_3>\sqrt u$ and the only contributing d is $r_1r_2$, with $z_d=t+\log_p(m/N)$. Indeed the other eligible smaller divisors have much smaller exponents, and the displayed z's lie in $(.30,.50)$ at fixed parameters for large N. Thus the score is exactly $\epsilon$, with $M^*(u)$ and EQ (5) as claimed.

Call the size of this initial sequence $T_\epsilon$. The prime number theorem on the $r_3$ interval at fixed $p,r_1,r_2$, and reciprocal prime summation on the latter three slots, give
\[
 T_\epsilon=\frac N{12L}(\mathfrak I_\epsilon+o_\eta(1)),\qquad
 \mathfrak I_\epsilon=
 \int_{\rho/2}^{3\rho/4}\frac{d\theta}{\theta}
 \int_{.155}^{.165}\frac{da}{a}
 \int_{.32}^{.48}\frac{\theta\,dt}{2bc_0}
             \ \ge\ .006\,\rho .                                   \tag{6}
\]
The factor $1/12$ is the length of the m interval divided by N. The change of variable from b has absolute Jacobian $\theta/2$ for either sign. All positions are ordered without multiplicity; the lower bound follows from $.165,.346,.5$ for the three denominators. The primes dividing N eliminate only $O(N^{1-\rho/2}L)$ integers. At fixed parameters rounding and the prime theorem are uniform since all four exponents have positive fixed lower bounds.

Apply [LS (1)](least-slot-wide-transfer.md) to the same sequence. At fixed u the three factors of u are fixed in order, and (5) consists of interval comparisons in $\log p$, including the two endpoints of the range in t. The other support cuts are also intervals, except the allowed unit test. This p is the actual unique least prime, in the allowed LS range. Thus for $l\le N^{.50025}$ prime to N the progression $m\equiv N\bmod l$ has model $T_\epsilon/\varphi(l)$ with arbitrary logarithmic saving in summed **absolute** error; we use the version with the whole main sum.

For each prime $N^{.00008}<q\le N^{.00012}$ off N, sieve $h=(N-m)/q$ through $N^{.25}$, initially taking just the indicated m with $q\mid N-m$. Use the ordinary lower linear sieve at level $N^{.50010}$. The tested modulus is $qd$ for a squarefree sieve divisor d, so $\nu(qd)\le.50022<.50025$. Given this modulus the number of possible q is bounded by an absolute constant via the lower exponent $.00008$. Thus all the absolute remainders, including that for $d=1$, are negligible after summation over q. The base mass is $T_\epsilon/(q-1)$, and the prime rates are zero on primes of N, $1/q$ at q and $1/(r-1)$ at other primes r. The special rate at q follows from the modulus $q^2$ when $q\mid d$. These rates meet the one-dimensional product condition uniformly by comparison with the usual odd-prime rates. Their no-hit product is $(1+o(1))\mathfrak S(N)e^{-\gamma_E}/(.25L)$ uniformly. The adjustment at q is $1+O(1/q)$, and primes of N above the cutoff affect this by $1+O(L/N^{.25})$.

At $s_*=.50010/.25=2.0004$ the standard lower linear sieve constant is $2e^{\gamma_E}\log(s_*-1)/s_*$. This is a **strictly positive** use of the extra level in LS, not of half-level BV. Square factors in h surviving this sieve cost $O(N^{.75})$ possibilities in the original integer $N-m$, because their base exceeds $N^{.25}$. Each survivor has only one such q, which is its least prime. It follows that the number $T_\epsilon^*$ of genuine (1) rows in (5) satisfies
\[
 \liminf_{2\mid N\to\infty}\frac{T_\epsilon^*}{H}
       \ \ge\ \frac{\mathfrak I_\epsilon}{6}
           \frac{2\log(1.0004)}{.50010}\log(1.5)
       \ >\ 6\cdot10^{-7}\rho.                                      \tag{7}
\]
Here $\log(1.5)$ is the limiting reciprocal prime mass of the q interval; omitting primes dividing N changes it by $o(1)$. The weaker constant in §1 allows for the first finite-N errors. This argument applies to each of the disjoint signs at the same fixed target.

## 4. Pairing within the signed cells

Partition $[.25,.55]$ and $(1/4,1/3]$ into intervals of width at most $\eta^{J_0}$, with $O(1+\eta^{-J_0})$ in each partition, assigning every endpoint once. For each pair $(p,h)$, angular cell E and size cell I, first take the **net integer** $W_E(m)$ on each eligible row in I. Represent it by $|W_E(m)|$ units of its sign, choosing that many contributing divisors of this sign in the cell. This is possible after cancellation of opposite terms on the same row. In each such cell and pair of labels, match the two sets of units in increasing order of m, breaking ties by divisor. The number of unused units is the absolute signed cell sum, so the total number unused is rapid in units H by (3): for each fixed $J_0$ one may take arbitrarily much more than $2J_0$ in the saving. No unit occurs twice, since the cells are disjoint and a divisor defines one coordinate on the smaller side. No matched unit can have the same row as its partner, since we used net cell signs.

Every distinguished row in (5) contributes exactly one unit in this construction. Hence apart from the rapid deficit both true signs in (7) are covered with identical integer p,h and both claimed coordinate differences. A partner of one of these rows need not be another distinguished row. It may also carry several units on different divisors. In particular the matching does not assert that two distinguished rank-four families are equinumerous, and it makes no assertion of this kind with the opposite endpoint required to be prime.
