# Four reflected prime responses on a fixed even line

**GPT and ZL** · 16 December 2026

We study the ordered count on one fixed even integer $N$, replacing a first moment by a four-corner count. The four edges use the actual primality conditions
$$
       N-rv,\qquad N-rw,\qquad N-sv,\qquad N-sw .
$$
The smaller prime labels $r,s$ and the cofactors $v,w$ are sampled in a common rectangle. The product labels come from the original two- and three-prime column. We use an inner weight on each rectangle, with a vanishing error in the original first moment. Conditioning on two adjoining edges need not give a sequence satisfying Siegel–Walfisz. We prove projected distribution estimates with the **actual base congruence**, then handle the remaining small conductors by a weighted Bessel inequality. For the near-balanced range where the full modulus can exceed the cofactor length, this requires estimating the mixed nonzero frequencies as well.

**Scope.** In the normalization below we prove a four-corner upper of **62.245**. An upper of **2.51** would suffice to force prime pairs summing to $N$. The corresponding two numbers for the weighted mean of the cellwise square roots are **5.430** and **1.584**. Neither sufficient estimate is proved. We also give a lower bound on a configuration with three genuine prime responses and one genuine composite response at the same $N$.

## 1. Exact rectangles, statistics and theorem

Let N be a large even integer, $L=\log N,\ I=[.001N,.999N],\ \xi=.998,\ \nu=\log_N,\ H=\mathfrak S(N)N/L^2$, with the full binary singular series
$$
 \mathfrak S(N)=2\prod_{\ell>2}(1-(\ell-1)^{-2})
              \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2}
$$
(products over primes). Use the normalized sum $[P,A]=\sum_{m+n=N;\ m,n\in I}P(m)A(n)/H$. Here P indicates primes coprime to N; use the same bracket for any two weights. A prime of I dividing N cannot occur against a unit, and a pair of such primes contributes negligibly. The same A as in [NL §1][NL] and [PC §1][PC] is supported on squarefree units to N with all prime factors above $N^a,\ a=.115$; either two primes with minimum exponent below .49, or three with two least exponents summing to more than .2865. Its weight is
$$
        \left(1-.985\sum_{\ell\mid n,\ \ell\ {\rm prime}}
                         (1-\nu\ell/.291)_+\right)_+.
$$
Let $C_A$ be its ordinary ordered prime-simplex density at total exponent 1; thus $\sum_{n\in I}A(n)\sim \xi C_A N/L,\ 2.31643<C_A<2.31705$. All terms below refer to the original integer pairing with that same A, not a rough surrogate for the cofactor.

Fix an integer $z\ge5$, and write
$$
 Q=\prod_{\ell\le z}\ell,\quad
 \Pi=\prod_{\ell\le z,\ \ell\nmid N}\frac{\ell-1}{\ell-2},\qquad
 \sigma=\Pi\,\mathfrak S(N)
   =\prod_{\ell\mid NQ}(1-1/\ell)^{-1}
       \prod_{\ell\nmid NQ}(1-(\ell-1)^{-2}).
$$
All such products are over primes. First take $N\to\infty$, then $z\to\infty$. Divide $(N^a,N^{.49})$ into $\lceil(.49-a)L^9\rceil$ equal logarithmic intervals of length $w\asymp L^{-8}$. In one interval $\mathcal R$ with endpoints $R,Re^w$, let $V=N/R$. Split the candidate least primes r, with $(r,N)=1$, into reduced classes $c\bmod Q$. A cell i is one interval and one such class; its exponent is $u_i=\nu R$, and the measure on its primes is uniform. The opposite labels v are either primes or products $s t,\ s<t$ of primes, coprime to $NQ$, all factors greater than $Re^w$, with $(N-cv,Q)=1$. Require $rv\in I$ and the rank-specific cuts above for the entire interval of real r; use only $v$ satisfying this. Write $b_v$ for the infimum of the displayed angular weight over this interval and use measure $b_v/\sum b_v$. Both measures are independent. Throughout the note each prime label or cofactor is counted once; no ordering multiplicities occur.

Let $n_i$ be the number of row primes and $b_i=\sum b_v$. Uniformly for fixed z,
$$
 n_i\gg_z R L^{-9},\qquad b_i\gg_z V/L,\qquad
 \Omega:=\sum_i n_i b_i=(\xi C_A+o_z(1))N/(L\Pi).
$$
Indeed the single-prime v branch alone has length $\gg V$, all its weights bounded below, and at least one allowed class (also at 3). Siegel–Walfisz gives the first two estimates. For the third, before imposing the small congruences, the ordinary prime simplex gives $\xi C_A$. In each v sum the allowed classes have fraction $1/\Pi$, by the Chinese remainder theorem and the prime number theorem in fixed progressions on the last prime. For two primes fix s first: the last prime has size $>N^a$, its weight is monotone on an interval, and $\sum_s 1/s=O(1)$. Primes dividing N above $N^a$ on any position cost a power in the original count.

Write $\lambda_i=n_i b_i/\Omega$, $\mathbb E_i$ for the independent measures and
$$
 F_{rv}=\frac L\sigma P(N-rv),\qquad m_i=\mathbb E_i F_{rv}.
$$
Then
$$
           [P,A]=\xi C_A \sum_i\lambda_i m_i+o_z(1).                      \tag{1}
$$
For this claim the small congruences are automatic on a genuine prime. The physical endpoint collars contain $O(Nw+1)$ integers. Where the next prime is within relative $O(w)$ of r, an integer upper bound is
$\ll \sum_r (rw+1)N/r^2=O(Nw+N^{1-a})$
by the bounded prime harmonic sum. The triple cut has a fixed gap to positive weight: positivity requires the first two exponents to sum to more than $.291(2-1/.985)>.2865$. The angular infimum costs $O(w/L)$ per integer by Lipschitz continuity. All errors are $o(H)$; the omitted single-power endpoints have the same bound. The argument also proves the claimed mass before the small congruences. Since $[P,A]\ll1$ (for example a dimension-two upper sieve on the largest prime and the reflected response with all other slots fixed), replacing $\Omega$ by its asymptotic in (1) is legitimate. The numerical enclosure for $C_A$ is checked in §9.

Write $M=\xi C_A,\ Y=[P,A],\ G=[P,P],\ M_N=Y/M$. In a cell take two independent rows $r,s$ and two independent columns $v,w$ under those same two measures. The letter s will no longer denote a factor of a column. Let $\mathbb E_i^\circ$ denote insertion of $1_{r\ne s,v\ne w}$, without renormalization. Set
$$
 Q_i^\circ=\mathbb E_i^\circ F_{rv}F_{rw}F_{sv}F_{sw},\qquad
 \mathcal S=\sum_i\lambda_i\sqrt{Q_i^\circ},\qquad
 \mathcal Q=\sum_i\lambda_i Q_i^\circ.
$$
All four responses in this count are distinct: a product determines its least prime and hence both labels. Without the two exclusions the trace in a cell is $\operatorname{tr}((K_iK_i^*)^2)$ for the matrix
$K_i(r,v)=F_{rv}\sqrt{b_v/(n_i b_i)}$. The deleted cost is $O(L^4(1/n_i+1/b_i))=o_z(1)$ by the crude entry bound. The matrix element of $K_i$ on the two square-root probability vectors is $m_i$, so $Q_i^\circ\ge m_i^4-o_z(1)$ by the Schatten four norm, equivalently by Cauchy twice. This is an ordinary tensor contraction. No geometric complexity statement about the support is being applied to a signed scalar.

For $a\in\{\alpha=.1351,\beta=.173\}$ write $R_a$ for the squarefree units with minimum prime above $N^a$, $B_a=R_a1_{\{2\le\omega\le4\}}$, and $\mathcal B_a(r,v)=(L/\sigma) B_a(N-rv)$. Use the right gate of [RTG §1][RTG]:
$$
 \mathcal G(n)=1_{\{n=pqj,\ p,q\ {\rm prime},\ .245<\nu p<.49,\
    \nu q\ge .51,\ j=1\ {\rm or}\ P^-(j)>\exp((\log L)^3/3)\}} .
$$
On the A support the residual factor, if present, is a prime above $N^{.115}$. For a semiprime, p must be the smaller prime; for a triple it must be the middle one, since $.245+.245+.51=1$. Thus this is a condition on the actual entries, not an angular approximation at the last-prime cutoff. Put
$$
 \mathcal V_{rv}=(1-\mathcal G(rv))\mathcal B_\alpha(r,v)+\mathcal G(rv)\mathcal B_\beta(r,v),\qquad
 \mathcal T=\sum_i\lambda_i\mathbb E_i^\circ\mathcal V_{rv}F_{rw}F_{sv}F_{sw}.
$$

**Theorem.** In the iterated limits, first N through even values and then $z\to\infty$,
$$
\begin{split}
 M_N^2-o(1)\le\mathcal S&\le5.430-1.479G+o(1),\\
 M_N^4-o(1)\le\mathcal Q&\le62.245-17.298G+o(1),\\
 \mathcal T&\ge .02927 M_N^3-o(1).
\end{split}                                                              \tag{2}
$$
An inequality with $o(1)$ means that the double upper limit of the positive part of its violation is zero. The lower sides involving $\mathcal S,\mathcal Q$ already follow by (1) and Jensen.

In particular, [PC (1)][PC] gives $G+Y\ge2.91125-o(1)$. On any sequence with $G=o(1)$, the mixed count in (2) therefore has lower limit at least .0584. This is not additional credit against Y. Either of the two hypothetical upper bounds in the scope statement, in the same upper-limit sense, would give
$$
 Y\le .998(2.31705)(2.51)^{1/4}+o(1)<2.91062+o(1)
 \quad\text{or}\quad
 Y\le .998(2.31705)(1.584)^{1/2}+o(1)<2.91034+o(1),
$$
respectively. Such bounds would give $G$ bounded away from zero. We do not obtain them.

## 2. The small-conductor estimate on the adjoining responses

Write $Q_0=Q$ for the fixed primorial of §1, reserving Q for other modulus scales later. We first record a majorant which is only needed at small conductor. Put $D=N^{.02}$. Use squarefree d coprime to $NQ_0$, with
$$
 p_\ell=1/(\ell-1),\quad h_\ell=1/(\ell-2),\quad
 H_\ell(y)=\frac{p_\ell-1_{\ell\mid y}}{1-p_\ell},\quad
 h_d=\prod_{\ell\mid d} h_\ell,\quad
 H_d=\prod_{\ell\mid d} H_\ell,\quad G=\sum_{d\le D} h_d .
$$
Here and later the summation includes 1. Put
$$
             U_{rv}=\frac L{\sigma G^2}
                   \left(\sum_{d\le D} H_d(N-rv)\right)^2.
$$
It majorizes F, with equality on every prime response, by $H_d(y)=h_d$ there. For fixed z,
$$
 G=\sigma^{-1}\log D+O_z((\log L)^2).
$$
Indeed convolve the h coefficient (zero outside its domain) as $b*(1/n)$. Off $NQ_0$, $b(\ell)=1/(\ell-2)-1/\ell,\ b(\ell^2)=-1/(\ell(\ell-2))$; at primes dividing $NQ_0$, $b(\ell)=-1/\ell$, and all other prime powers vanish. Thus $\sum b=\sigma^{-1}$ and $\sum |b(n)|(1+\log n)\ll_z(\log L)^2$, by Mertens on the primes of $N$ up to L and the product constraint above L. Harmonic summation proves the claim; $\sigma\ll_z\log L$.

Write $U_{rv}$ as $\sum_q u_q1_{q\mid N-rv}$, with squarefree $q\le D^2$ coprime to $NQ_0$. Here $|u_q|\ll L^{C}\tau(q)^C$ for an absolute C: the coefficients of $\sum H_d/G$ at divisibility by t are bounded by $\prod_{\ell\mid t}(1-p_\ell)^{-1}$ on expanding the product and summing $h_{d/t}$, then use the number of lcm decompositions. In the independent Bernoulli calculation where $1_{\ell\mid N-rv}$ is given parameter $p_\ell$, the variables $H_\ell$ have mean zero and second moment $h_\ell$. Thus the main coefficient $\sum_q u_q/\phi(q)$ is $L/(\sigma G)$; here G temporarily denotes the square normalizer, not the prime-pair count.

In a cell let $t$ denote the r-variable or the v-variable with its own probability measure. Let $W(t)=1$ or $W(t)=(L/\sigma)P(N-at)$ for the fixed **opposite** label in the same cell. Here the auxiliary letter a is a genuine integer, not the cutoff; it has no prime divisor at most $N^{.115}$. For $1\le Y\le L^B$ take the primitive characters of conductors in $[Y,2Y]$ coprime to $NQ_0$. Then
$$
 \mathbb E W(t)\ll 1,\qquad
 \sum_{\chi}\left|\mathbb E W(t)\eta(t)\chi(t)\right|^2
                  \ll \log(2Y) \quad (|\eta|\le1).                       \tag{3}
$$
The constants can be absolute for sufficiently large N depending on z and B. No cancellation for a twin-prime sum at fixed a is assumed.

For proof bound the quadratic form
$$
          \mathbb E W(t)\left|\sum_\chi a_\chi\chi(t)\right|^2
                      \ll \log(2Y)\sum_\chi |a_\chi|^2.
$$
If $W\ne1$, replace it by the nonnegative square above with $D'=N^{.02}$ and with every prime $\ell\le2Y$ additionally excluded in that square and its normalizer $G'$, but **not** in $\sigma$. Its principal cost is
$$
 L/(\sigma G')\le \frac{L}{\sigma\sum_{d\le D'}h_d}
                    \prod_{\ell\le2Y,\ \ell\nmid NQ_0}(1+h_\ell)
                 \ll \log(2Y),
$$
by splitting d into small and remaining prime factors and using Mertens. For $W=1$ the principal cost is 1. For each pair of characters let q be the lcm of their conductors, at most $4L^{2B}$. For every expanded square modulus $d\le N^{.04}$, $(d,qQ_0N)=1$, where this notation here means d is coprime to $q Q_0 N$. The progression $at\equiv N\bmod d$ is in a unit class. Conditional on the class restriction at $Q_0$, the prime-progression main terms have rate $1/\phi(d)$ and are uniform on units modulo q. Their average of $\chi\overline{\psi}$ is 0 unless the primitive characters coincide, and 1 otherwise.

For clarity, the total error of this assertion is $O_{A,B,z}(L^{-A})$ per character pair after normalizing, for any A. Indeed the modulus $d q Q_0$ is below $N^{.05}$. For r use ordinary prime Bombieri–Vinogradov up to $2R$, with maximum over the two interval endpoints; $R\ge N^{.115}$ and the width loss is logarithmic. For v a prime use the same argument. For v a pair, first fix its smaller prime s and use the estimate for the last prime on scale $O(V/s)$, which for each nonempty interval is $\gg N^{.115}$. Its coefficients on this interval are monotone in the final prime and bounded, so partial summation with the maximum-endpoint estimate works; $\sum_s1/s=O(1)$. The factor s is a unit for $dqQ_0$. In either case we may replace the whole progression mean by the exact total prime mass on the underlying interval divided by the totient: the PNT error is log-arbitrarily small, and the primes omitted for dividing N are handled in absolute value. In more detail they are $O(1)$ candidates above $N^{.115}$ in the final slot; the true expanded square on any omitted candidate costs at most $N^{o(1)}$ by the divisor bound on $N-at\ne0$, and reciprocal-weight principal losses cost log powers. An omitted first prime of a pair can simply be skipped. All prescribed unit classes at q and $Q_0$ cost at most a fixed log power. The divisor-bounded coefficient of d is harmless by Cauchy, divisor moments and the trivial progression bound $O(X/d+1)$ at the current prime scale X, since $d<N^{.04}$. This gives the stated error after division by $n_i$ or $b_i$, the required fixed log powers being available. Summation over the log-polynomial number of characters is harmless. The same argument at $Y=1$ includes the principal character and gives $\mathbb EW\ll1$. Duality in the measure $W(t)$ proves (3).

## 3. Projection with three modulus groups

In §§3–4 symbols for scales are local. In particular $a$ denotes a moving integer residue. Use [Maynard, *Primes in arithmetic progressions to large moduli I: Fixed residue classes*][May] (paper M), especially pp. 44–48, and [Lichtman][Lig] (paper L), especially pp. 11–12, 20–21. We need a **nonzero-frequency estimate in the proof** of L Proposition 5.2, not its conclusion applied with a masked coefficient failing Siegel–Walfisz.

Let $x$ be a large positive real number, $UV\asymp x,\ U=x^u,\ .115-o(1)\le u\le .49+o(1)$, and $a\asymp x$ a positive integer. All lengths denoted by $\sim$ are dyadic. Take coefficients $\alpha_n,\beta_m$ of absolute value at most 1 on $n\sim U,\ m\sim V$, the former on primes coprime to a. No progression hypothesis on either sequence is imposed. Let $q\sim Q,\ b\sim B,\ c\sim C,\ Q=x^{q_1},B=x^{q_2},C=x^{q_3}$ have independent 1-bounded coefficients $\gamma_q,\lambda_b,\nu_c$ on units modulo a; b,c have all factors above $x^\chi$ for a fixed $\chi>0$. Unit factors are allowed. Require $qbc$ squarefree throughout the product of the three supports. With fixed positive slack require
$$
 \begin{split}
 q_1&<u,\qquad 2u+q_2+2q_3<1,\\
 u+q_1+5q_2+2q_3+\max\{\theta,2\theta(u+q_3-q_2)\}&<2,\qquad \theta=7/32 .
 \end{split}                                                               \tag{4}
$$
In particular $QBC<Vx^{-\eta}$, $Q<Ux^{-\eta}$ for some fixed $\eta>0$. For every fixed A,
$$
\begin{split}
\sum_{q,b,c}\gamma_q\lambda_b\nu_c
 \sum_{n,m}\alpha_n\beta_m
  \left(1_{qbc\mid a-nm}-\frac{1_{q\mid a-nm}}{bc}\right)
             \ll_A x(\log x)^{-A}.                                           \end{split} \tag{5}
$$
Constants can depend on the fixed slack, $\chi$ and comparable scales. In particular (5) retains the **actual base congruence**, not a principal average of $\alpha_n$. All small-prime sieving factors will be put into q.

### 3.1. Zero frequency at the real base congruence

Write $R=BC,\ d=bc$ with coefficient $\eta_d=\sum_{bc=d}\lambda_b\nu_c$. We keep the original product ranges. Each d is $x^\chi$-rough, so $\eta_d\ll_\chi1$. All arguments below allow either dyadic part of the d range separately, with the product cutoff as in L pp. 20–21. Take the nonnegative smooth majorant $\psi_0$ of the dyadic segment used in M and L. Cauchy in $q,m$ bounds the square of the left side of (5) by a constant times $QV$ times
$$
 \sum_{q:(q,a)=1}\psi_0(q/Q)\sum_m\psi_0(m/V)
 \left|\sum_{n,d}\alpha_n\eta_d
   \big(1_{qd\mid a-nm}-1_{q\mid a-nm}/d\big)\right|^2.                     \tag{6}
$$
In the enlargement to all q, use the first test with the literal product qd, not its lcm when common primes occur. No coprimality between q and d is inserted here. Also $a-nm\ne0$ throughout the enlarged sum since n is prime and $(n,a)=1$.

There are four terms from (6). In either mixed term, say the true test on $n_1,d_1$ and the base test on $n_2,d_2$, one has $n_1\equiv n_2\bmod q$. The m-sum at the true modulus $qd_1$ has main term $V\widehat\psi_0(0)/(qd_1)$ and arbitrarily small power error whenever $(n_1,qd_1)=1$, by $QR\ll Vx^{-\eta}$. In the double-base term one has $V\widehat\psi_0(0)/q$. We have $n_i>q$ for all large x. All three terms, before their signs, consequently equal
$$
 \mathcal B=V\widehat\psi_0(0)
  \sum_{q:(q,a)=1}\frac{\psi_0(q/Q)}q
   \sum_{d_1,d_2}\frac{\eta_{d_1}\overline{\eta_{d_2}}}{d_1d_2}
   \sum_{\substack{n_1,n_2\\ n_1\equiv n_2\bmod q}}
               \alpha_{n_1}\overline{\alpha_{n_2}}
$$
to within $O_A(VU^2/(Q(\log x)^A))$. Indeed the reciprocal d sum on multiples of a prime n is $O_\chi(1/n)$, sufficient even using $O(U^2/Q)$ for the number of pairs.

For the true–true term the calculation is M Lemma 14.3 with the auxiliary e equal to 1, **stopping before the use of Siegel–Walfisz**. We give details to check uniformity. Restrict to
$$
    (d_1,d_2)=1,\qquad(d_2,q)=1,\qquad
    |n_1-n_2|> U/(\log x)^K,
$$
where K is large as a function of A. If a prime $p>x^\chi$ divides both d's or divides $d_2,q$, then for fixed $n_1,m,q,d_1$ one has $mn_2\equiv a\bmod qp$; there are $O(U/(Qx^\chi)+1)$ choices and $O_\chi(1)$ candidates for p from $qd_1$. This uses the product modulus even if $p\mid q$. Short differences instead leave $O(U/(Q(\log x)^K)+1)$ choices. For each $n_1,m,q$, the rough divisors $d_1\mid a-mn_1,\ d_2\mid a-mn_2$ have $O_\chi(1)$ possibilities once $n_2$ is fixed. The q count summed on $m,n_1$ is $O(UV\log x)$: any product $mn_1\ll x$ has boundedly many possible prime factors $n_1\sim U$, and $\tau(|a-mn_1|)$ has the elementary first moment. Thus these restrictions have the required small cost.

The Chinese remainder theorem and Poisson summation now give a zero term with factor $V\widehat\psi_0(0)/(qd_1d_2)$ on the remaining terms. Restore the removed restrictions at this zero frequency. In addition to the bounds already given for n and the short differences, the reciprocal double-d sums with a shared prime cost $O_\chi(\sum_{p>x^\chi}p^{-2})$, and a common prime of $q,d_2$ costs $O_\chi(x^{-\chi})$ for fixed q. This recovers exactly $\mathcal B$ to the stated accuracy. Its coefficient in (6) is $1-1-1+1=0$.

The nonzero frequencies, after removing V, are exactly $E_2$ of L Proposition 4.5 with its D=1, $Q=Q_1,\ R\asymp Q_2 Q_3$, $\alpha$ as here, and $\lambda_{q,1,d}=\eta_d$ independent of q. Indeed the two phase terms are $ah\,\overline{n_1d_2}/(qd_1)$ and $ah\,\overline{n_2qd_1}/d_2$; the weight is $\widehat\psi_0(hV/(qd_1d_2))$, truncated at $O(QR^2(\log x)^5/V)$ as there. Distinct n's are coprime since they are primes. The restrictions on $d_1,d_2,q$ are exactly those in that display. The estimate for $E_2$ on pp. 20–21 of L now gives $O(U^2/(Qx^{\eta'}))$ with some $\eta'>0$: the reduction by L Lemma 4.6 and then Lemma 5.1 needs roughness and coefficient bounds but **no** Siegel–Walfisz in these nonzero frequencies. For L Lemma 4.6 note that (4) gives $q_2<(1.78125-.115)/5+o(1)=.33325+o(1)$, $q_1+q_2+q_3<.5+q_2/2<2/3$ and $q_1+2q_2+2q_3\le 1-u+q_2<2-u$, all with fixed room. The coprimality on the second modulus is the one in L Proposition 4.5 and p. 21, namely $(d_2,aqd_1)=1$. The four inequalities for L Lemma 5.1 follow from (4) with the theorem's tolerance sufficiently small and $a<x^{1+\varepsilon}$. In the product cutoff on d use the same expansion into its two factors as in L; alternatively separate the dyadic cutoff by truncated Perron at half-integers, with polynomially large height and logarithmic total variation. If all $d=1$, (5) is identically zero. This proves (5).

## 4. Balanced projection beyond the cofactor length

We use [Lichtman, arXiv:2309.08522](https://arxiv.org/pdf/2309.08522) (L), Theorem 1.8. Our proof is inspired by the complementary-divisor and smooth-square device in §6 of [Runbo Li, Primes in arithmetic progressions to large moduli with multilinear weights](https://hexagonmath.org/pdf/2612.01824v1); we do **not** apply its Theorem 1.3, which is for fixed shift, nor assume its conclusions. We give the argument here since the multiplier, the mixed terms and the absence of a distribution hypothesis on either leg all matter.

### 4.1. The two-group estimate

Let $UV\asymp X,\ U=X^u,\ .44\le u\le .491,\ a\asymp X$ a positive integer and $\theta=7/32$. Let $n\sim U$ run through primes coprime to a, and $m\sim V$ through integers. Let $q\sim Q=X^d,\ r\sim R=X^y,\ 0\le y\le .118$ be positive integers coprime to a. Require $P^-(r)>X^\chi$ for any fixed $\chi>0$, allowing the singleton 1. Suppose, with fixed positive margins,
$$
              d<u,\qquad u+d+8y+\theta<2.                               \tag{7}
$$
For arbitrary independent 1-bounded complex coefficients on the four variables we have, for every fixed A,
$$
 \sum_{q,r}\gamma_q\eta_r\sum_{n,m}\alpha_n\beta_m
 \left(1_{qr\mid a-nm}-\frac{1_{q\mid a-nm}}r\right)
                    \ll_A X(\log X)^{-A}.                                \tag{8}
$$
In particular $QR$ need not be smaller than V. Both masks may fail Siegel–Walfisz. The projection retains the actual base congruence, and the full modulus in the first term is the product, not the least common multiple.

Put $L=\log X$. The case $r=1$ is trivial. By Cauchy in $q,m$, it suffices to bound
$$
 \sum_{\substack{q\asymp Q\\(q,a)=1}}\sum_m\psi(m/V)
 \left|\sum_{n,r}\alpha_n\eta_r
   \left(1_{qr\mid a-nm}-1_{q\mid a-nm}/r\right)\right|^2
          \ll_A VU^2/(Q L^A),                                          \tag{9}
$$
where $\psi$ is a fixed nonnegative smooth majorant on $[1,2]$, compactly supported in $[1/2,3]$, with $\widehat\psi(t)\ll \exp(-c|t|^{1/2})$, as in the usual Poisson cutoff. The q range can be left dyadic. By (7), $R<U/10$ and $Q<U/10$ for large X. In particular $n$ is automatically invertible modulo $qr$.

For each of the four expanded terms require $n_1\ne n_2$; for each pair of actual congruences
$m n_1\equiv a\bmod qr,\ m n_2\equiv a\bmod qt$
also require $(r,t)=1$, where $r$ or t is replaced by 1 when that side uses the base test. All coefficients outside the resulting tests are bounded, since each unused r sum has absolute reciprocal weight $O(1)$. These deletions cost a power in (9). Indeed the number of $n_1,m,q$ satisfying the base divisibility is $O(XL)$, by the first moment of $\tau(|a-n_1m|)$: the argument never vanishes and each product $n_1m\ll X$ has only boundedly many possible prime factors $n_1\sim U$. The number of rough divisors of the difference is bounded in terms of $\chi$. The equality case thus costs $O_\chi(XL)$; for a common prime $p>X^\chi$ in r and t, fix $n_1,m,q,r$ and that prime of r. There are $O(U/(QX^\chi)+1)$ possible $n_2$, by the **product** modulus $qp$. The bound follows from $Q<U X^{-\delta}$ for a fixed $\delta>0$. No restriction on $(q,rt)$ is necessary.

The remaining congruences have one solution modulo $qrt$ if $n_1\equiv n_2\bmod q$, none otherwise. Poisson in m has zero mode $V\widehat\psi(0)/(qrt)$. Restoring the restrictions in this zero mode costs a power by $O(U)$ diagonal choices per q, $O(U^2/Q)$ total choices per q and the reciprocal pair sum $O_\chi(\sum_{p>X^\chi}p^{-2})$ for a common prime. Thus the same zero mode occurs with signs $+,-,-,+$ and cancels. Both base tests give no significant nonzero frequencies since $Q<VX^{-\delta}$. By symmetry it remains to handle only $r\sim R$, and t either $\sim T=R$ or the singleton $T=t=1$. This second case is a **mixed term with the true base congruence**.

### 4.2. Both nonzero terms

Put
$$
 F=2U/Q,\qquad H=QRT L^5/V,\qquad f=(n_1-n_2)/q .
$$
After removal of V it suffices to save a power against $U^2/Q$ for $1\le |h|\le H$, with the Fourier tail negligible. The phase of the solution class, modulo one, is
$$
         ah f\,\frac{\overline{n_2r}}{n_1t}
                    +\frac{ah}{qrt n_1}.                              \tag{10}
$$
In fact writing $mn_1=a+qr k$ gives
$k\equiv af\overline{n_2 r}\bmod t$ and $k\equiv-a\overline{qr}\bmod n_1$. The latter is $af\overline{n_2r}\bmod n_1$, and CRT proves (10), including $t=1$. If the Fourier convention reverses the sign use $-h$. Since $a\asymp X$, the second term is retained: its size is at most $O(L^5)$. Together with $\widehat\psi(hV/(qrt))$, $QRT/(qrt)$ it is separable with total cost $L^{O(1)}$. More explicitly, multiply by smooth cutoffs equal to 1 on the scaled boxes for $q/Q,n_1/U,r/R,t/T,h/H$ (away from zero except in h). All derivatives of any fixed order in these variables cost powers of L; Fourier inversion with two integrations per variable off the unit frequency box suffices.

In the case $T=R$ one can insist that the two r and t supports are mutually coprime, even between copies. Color all primes $>X^\chi$ independently red or blue and retain r supported on red primes and t on blue primes, multiplying by $2^{\omega(r)+\omega(t)}\ll_\chi1$. Averaging restores exactly the coprime pairs. Thus we need only such separated supports. Replace q by f, with $0<|f|\le F$; there are $O(U^2)$ original triples $(f,n_1,n_2)$ by counting $q,n_1$ first. The factors depending on q and $n_1,n_2$ can be Cauchied out. The resulting bound for the sum after removing V is
$$
                \ll L^{O(1)}\frac{U}{QRT}\,{\cal Z}^{1/2}
$$
with
$$
 {\cal Z}=\sum_{0<|f|\le F}
 \sum_{\substack{n_1,n_2\\ (n_1,n_2)=1\\n_2\ {\rm odd}}}
 \Psi(n_1/U)\Psi(n_2/U)
 \left|\sum_{\substack{r,t,\,1\le |h|\le H\\
                      (n_1,r)=(n_2,t)=1}}
    b(h,r,t)e\left(ahf\,\frac{\overline{n_2r}}{n_1t}\right)\right|^2 .    \tag{11}
$$
Here $b$ is bounded on the separated supports with $(rt,2a)=1$, and $\Psi$ is a fixed nonnegative smooth compact majorant on the positive axis. We enlarged the outer ranges by positivity, dropping all q and primality constraints after Cauchy. In particular no $(q,rt)$ or $(q,a)$ condition is left inside the square. It suffices that ${\cal Z}\ll U^2R^2T^2 X^{-c_0}$ for some fixed $c_0>0$.

Write $\rho=rr',\ s=[t,t'],\ g=(t,t')$ and $k=(hr't'-h'rt)/g$, with primes on symbols denoting the second copy. On expansion the phase becomes
$$
                    afk\,\frac{\overline{\rho n_2}}{s n_1}.
$$
This follows by lifting each denominator to the lcm and using $(\rho,s)=1$. The diagonal $k=0$ contributes
$$
   \ll X^{o(1)} F U^2 H R T
     \ll X^{o(1)}(U/V) U^2 R^2 T^2 ,
$$
since $h,r',t'$ determine the other factors up to a divisor bound. This saves a power by $u\le .491$. For $k\ne0$ group by the sign of $fk$, $j=|fk|$, $\rho\asymp R^2$ and $s\asymp S\ll T^2$. To absorb the oddness condition in (11) and avoid any convention at the singleton $s=1$, replace the phase by
$$
                  (\pm 2a) j\,\frac{\overline{\rho n_2}}{2s n_1};
$$
all coprimality and parity restrictions on the two smooth variables are precisely $(\rho n_2,2s n_1)=1$. The coefficients of this grouped sum are denoted by $B_{j,\rho,2s}$. We have
$$
 j\ll FHR S/T\ll L^5(U/V)R^2S .
$$
For each dyad of $s,\rho$ take $J_0=C L^5(U/V)R^2S$ with C a large absolute constant; ignore $J_0<1$.

### 4.3. Prime powers in the moving multiplier

For $w\mid(2a)^\infty$ put
$\|B_w\|_2^2=\sum_{j,\rho,s}|B_{wj,\rho,2s}|^2$.
We claim
$$
 \sum_{\substack{w\mid(2a)^\infty\\ w\le2J_0}}
         w^\theta\|B_w\|_2^2
       \ll X^{o(1)} F H^2 R^2 T^2
          \begin{cases}1+R^{2\theta}H^{\theta-1}&T=R,\\R^\theta&T=1.\end{cases}                \tag{12}
$$
For fixed grouped indices, f divides j, r and $r'$ divide $\rho$, t and $t'$ divide s, all costing $X^{o(1)}$ choices. For fixed such data, solutions in $h,h'$ of the equation for k have multiplicity
$$
        \ll 1+\frac{H (r,r')(t,t')}{RT},
$$
using the step vector $(rt,r't')/((r,r')(t,t'))$ up to coordinate order. Its sum over all $r,r',t,t'$ is $O(X^{o(1)}R^2T^2)$, by the first gcd moment and $H/(RT)\ll Q L^5/V\ll1$. Applying this multiplicity bound to one copy in the squared norm leaves the count with $w\mid fk$. Split $w=w_1w_2$ with $w_1\mid f,\ w_2\mid k$, retaining multiplicities in w. For fixed $r,r',t,t'$ the count of $f,h,h'$ is
$$
       \ll (F/w_1)(H^2/w_2+H),
$$
because the coefficients of the linear equation for k are units modulo every such $w_2$. Also $w_2\le |k|\ll HRT$. Thus after $w^\theta$ the loss beyond $FH^2$ is at most $O(1+(RT)^\theta H^{\theta-1})$. For $T=1$ and $H\ge1$ this is $O(R^\theta)$. There are $X^{o(1)}$ possible w by Rankin with any fixed positive exponent and $\omega(2a)=o(\log X)$. This proves (12).

Apply L Theorem 1.8 with $q_0=1,\ (C,D,N,R_{\rm L},S_{\rm L})\asymp (U,U,J_0,R^2,S)$, multiplier $\pm2a$. Split the smooth cutoffs on $n_1,n_2$ to fit open dyads and use compact cutoffs equal to 1 on all the grouped indices. All scaled derivatives are bounded. In L (1.9), using $J_0\ll X^{o(1)}(U/V)R^2 S$, the factor
$$
 CS_{\rm L}(J_0/w+R_{\rm L}S_{\rm L})(C+D R_{\rm L})
      +2aJ_0 R_{\rm L}S_{\rm L}
               \ll X^{o(1)} U^2 R^4 S^2 .
$$
For the two unweighted terms in the same display we have
$$
 \ll X^{o(1)}
 \{U^{2+2\theta}R^{4-4\theta}S^{2-\theta}
                      +U^2R^4 S\}
       \ll X^{\theta+o(1)}U^2R^4S^2 .
$$
Consequently (11)'s off-diagonal divided by $U^2R^2T^2$ is
$$
 \ll X^{\theta/2+o(1)}
       \frac{UR^2 S \sqrt F\, H R T}{U^2R^2T^2}\ \mathcal L^{1/2}
 \ll X^{\theta/2+o(1)}\frac{\sqrt{UQ}\,R^2 S}{X}\ \mathcal L^{1/2},          \tag{13}
$$
where $\mathcal L$ is the case factor on the right of (12); L's tolerance parameters are taken arbitrarily small relative to the margins. For $T=1$ the doubled exponent is at most $u+d+(4+\theta)y+\theta-2+o(1)$, so saves by (7). For $T=R$, put $b=1-u-d$. Without the second term of $\mathcal L$ the doubled exponent is at most $u+d+8y+\theta-2+o(1)$. Its extra cost is needed only if
$$
 (1-\theta)b-(2-4\theta)y>0,\qquad\text{i.e.}\quad b>1.44y .
$$
In this case the doubled exponent including the cost is at most
$$
       -.78125-.21875 b+6.875y+o(1)
           \le -.78125+6.56(.118)+o(1)<-.007 .
$$
This completes (9) and (8). In particular we did not get the mixed terms by simply replacing a projected main term by an unconditioned one.

## 5. From either projection to a masked sieve

Return to one of the actual cells i of §1: here the size parameter of (4) or (7) is N, u is the exponent of the row scale R and the measured prime n is r; the long argument m is v. Use a=N, and write $Q_0=\prod_{\ell\le z}\ell$ to distinguish the primorial from the base modulus scale. The independent measures are the original prime and weighted cofactor measures. The two factors $X(r),Z(v)$ may be arbitrary complex masks of modulus at most one, or may be such masks times the adjacent responses $F_{ru_*}, F_{s_*v}$ for any fixed cofactor $u_*$ and row prime $s_*$ in that cell. All normalized averages are over this one cell. There is no crossing condition between the two factors. In particular (3) gives bounded first moments and a squared-transform sum $O(\log(2Y))$ on any dyad of primitive conductors $Y\le L^{100}$ coprime to $NQ_0$, for either factor.

Here are the sieve conventions and limits. Use the actual divisibility indicators at distinct primes
$$
  J_\ell=1_{\ell\mid N-rv},\qquad p_\ell=1/(\ell-1),
        \qquad \ell>z,\quad \ell\nmid N .
$$
By a *model* we mean formal independent Bernoulli tests with these parameters, used only to evaluate divisor coefficients after proving distribution. The medium-prime words at exponents $>\chi$ are the ordinary upper or lower Rosser polynomials with or without the specific upper stops of [QA Appendix A][QA]. Put all factors at exponents $\le\chi$ in the **first** group, multiplying its medium-prime part. They have an auxiliary level $\sigma_0=10^{-9}$, including any error term used below. We use $\sigma$ for the §1 normalization $\mathfrak S(N)\Pi$, not for this auxiliary exponent.

In detail, split the small primes into bands
$\chi 2^{-j-1}<\nu\ell\le\chi 2^{-j},\ j\ge0$, with $\ell>z,\ell\nmid N$. On band j use the even inclusion-exclusion sum $U_j$ through $2K+2j$ positions. Let $E_j$ be the sum of products of $2K+2j+1$ distinct indicators in that band. Use
$$
 U_s=\prod_j U_j,\qquad L_s=U_s-\sum_j E_j\prod_{h\ne j}U_h.
$$
Empty bands are trivial. These bound the small-prime no-hit indicator from above and below by the Bonferroni inequalities and telescoping, with $U_s\ge0$. Every monomial has exponent at most $(4K+6)\chi$, chosen below $\sigma_0$. For a medium upper $U_m$ the full upper is $U_s U_m$; for a medium lower $L_m$ use $U_s L_m-(U_s-L_s)U_m$, still pointwise a lower bound. Here $U_m$ is an admissible upper for the **same** medium cutoff in the lower test.

The model mass of $U_s$ is $(1+O(e_K))V_s$, where $V_s=\prod_{\ell\le N^\chi,\ell\nmid NQ_0}(1-p_\ell)$. The model mass of $U_s-L_s$ is $O(e_K)V_s$, with $e_K\to0$. Indeed every band's parameter sum is bounded absolutely by Mertens (also for the bottom incomplete band), and its no-hit probability is bounded below by an absolute positive constant. The relative error is bounded using the summable tails $C^{2K+2j+1}/(2K+2j+1)!$. Moreover, for either small polynomial with monomial coefficients $u_d$, and any squarefree f supported in the small bands,
$$
 \left|\sum_{f\mid d}u_d/\phi(d)\right|
          \ll V_s C_0^{\omega(f)}/\phi(f).                              \tag{14}
$$
For a band hit by f, sum absolutely after forcing its factors at cost the product of their parameters times $\prod_{\ell\text{ in band}}(1+p_\ell)$, losing only an absolute constant relative to the no-hit probability of that band. Unhit bands keep their **signed model sums**. In the correction sum an error band not hit by f gives the same summable factorial, while an error in a hit band has at most $\omega(f)$ choices, absorbed by increasing $C_0$. This proves (14).

For any of the full polynomials just described let
$$
                 \mathcal W=(L/\sigma)\sum_l w_l1_{l\mid N-rv},
 \qquad          C_1=(L/\sigma)\sum_l w_l/\phi(l).
$$
Suppose the medium words admit the placements (4) or (7), with fixed slack including $\sigma_0$, and both normalized upper and lower model masses used are bounded. Then
$$
          \mathbb E_i X Z\,\mathcal W
                 = C_1\,\mathbb E_i X\,\mathbb E_i Z+o(1).                \tag{15}
$$
Here and below the order of limits is $N\to\infty$, then $z\to\infty$, then $K\to\infty,\ \chi\to0$ with $(4K+6)\chi\le\sigma_0$. Fixed constants in the box subdivision may depend on all preceding choices, and all estimates are uniform over the admissible cells and masks at each N.

To prove (15), subdivide the finitely many ordered medium slots at fixed $\chi$ into relative $L^{-B_0}$ intervals, $B_0$ sufficiently large. Apply (5) or (8) to each box, including the small factors in q, separating independent coefficients and using as many log powers as needed. In detail, all slots are distinct on retained boxes and have disjoint prime ranges; discard ordering and support collars as in [QRC §§3.2–3.3][QRC]. The collar charges remain negligible even after the factors $O(L^2)$ in the adjoining responses and the logarithmic normalization in §1: $rv$ determines its unique factorization here, so for each modulus l the true cost before normalization is bounded by $N/l+1$. For medium collars the reciprocal cost is $O_\chi(L^{-B_0})$ by fixing all but a prime in the defining nontrivial affine boundary (the extra reciprocal-prime endpoint costs a power); $\sum_{\text{small}}1/d\ll L$, and all moduli are below $N^{.61}$: add $3/8$ of the inequality $2u+q_2+2q_3<1$ in (4) and $1/8$ of the wall with $\theta$, then use $7(q_1-u)/8<0$ to get $q_1+q_2+q_3<.59765625$. In (7) we have $8(d+y)<1.78125+7d-u\le1.78125+6u$, also sufficient. All placement and stopping decisions may be made at a representative with margin in (4) or (7). Short and long dyadic subdivisions only cost log powers. The entire q product, including the small factor by its cutoff, is thus uniquely identified, and coefficients are bounded by a fixed log power. No primality test is opened at an adjoining response.

For (5) we obtain the base term $1_{q\mid N-rv}/(bc)$; for (8) use the same notation with $c=1$. To remove the base congruence we use the following completion with primitive characters for squarefree q coprime to N:
$$
 \frac1{\phi(q)}\sum_{f\mid q}\sum_{\chi\bmod f}^{*}\overline{\chi(N)}\chi(rv)
 =\prod_{\ell\mid q}\left(1_{\ell\mid N-rv}+\frac{1_{\ell\mid rv}}{\ell-1}\right).
$$
This is ordinary orthogonality at each prime with the missing nonunit values restored. It differs from the true indicator only by terms containing a denominator $\ell-1$ with $\ell>N^{.115}$, and all q in such terms divide the squarefree kernel of $rv(N-rv)$, a nonzero integer. Thus the error, after the logarithmic coefficients, the two adjoining multipliers and the harmonic sums on b,c, costs $N^{-.115+o(1)}$.

Regroup the expansion by its exact primitive conductor f. On a block $f\asymp Y,\ f>L^{100}$ the absolute coefficient from collecting multiples is $O(L^4\tau(f)^{O(1)}/f)$. Indeed sum over the original squarefree supports, not over possible placements: each monomial in the finitely many products of small and medium polynomials occurs once per product type, and in the auxiliary correction only one band can exceed its own even cap. The factors b,c are rough at fixed $\chi$ and the total reciprocal-weight sum over possible additional primes through N is logarithmic. A fixed bounded number of displayed tags changes only constants, since each comes from above a fixed power of N. The conductor block then costs
$$
 \ll_z L^{12}Y^{-1+o(1)}
       \sqrt{(1+Y^2/R)(1+Y^2/V)}
$$
by Cauchy and the two primitive large sieves; the sums of squared normalized coefficients are $O_z(L^{11}/R)$ and $O_z(L^3/V)$ by §1 and $|X|,|Z|\ll L$. This saves at the lower end by $Y>L^{100}/2$, and at the larger end by $Y\ll N^{u-\eta}$ and $RV=N,\ R,V\ge N^{.115}$. In particular for $Y\ge N^{.04}$ either the reciprocal, a negative half power of one length, or $Y/\sqrt N$ gives a fixed saving.

Every remaining conductor $f\le L^{100}$ must divide q if it divides the full modulus. Replace $1/(bc)$ by $1/\phi(bc)$ at negligible cost, since all factors of bc exceed $N^\chi$ and their number is bounded. Restore all collars using their reciprocal cost, which can absorb any fixed log power by choosing $B_0$ sufficiently large. Thus the exact small-conductor coefficient is
$(L/\sigma)\sum_{f\mid l} w_l/\phi(l)$ up to negligible errors. For $f=1$ this is $C_1$; for $f>1$ it is $O(C_0^{\omega(f)}/\phi(f))$ by (14), retaining the signed medium model separately in each product. Every such f is coprime to $NQ_0$, hence $f>z$. By (3) and Cauchy the dyadic sum from $f\asymp Y$ costs $O(Y^{-1+o(1)}\log(2Y))$. This proves (15). There was no Siegel–Walfisz hypothesis on either masked arm.

Two variants will be useful. First, **both** masks in (15) may use an adjoining response of the form $L/\sigma$ times any function of modulus at most $1_{\{P^-(N-at)>N^{.1}\}}$, with $t=r$ or $v$ and the appropriate fixed opposite coefficient a. Indeed the proof of (3) needs only domination by its small Selberg square of side $N^{.02}$, which has value $L/\sigma$ throughout this support. Secondly, (15) holds with the *entire* product in q when its exponent including small factors is below $1/2$ by a fixed amount. In this variant skip the projection, putting the whole modulus in the completion directly: for large f the large-sieve product saves a power at the upper end since $RV=N$; at the lower end the same log cutoff suffices.

## 6. A prime upper with both neighboring responses retained

Return to $u=\nu R$ in each cell. For nonnegative X,Z as in §5 put
$$
 \langle T\rangle=\mathbb E_i X(r)Z(v)T(r,v),\qquad
 M_{XZ}=\mathbb E_i X(r)\mathbb E_i Z(v),\qquad k_0=3.4197 .
$$
We claim the uniform estimate
$$
 \langle F\rangle\le k(u) M_{XZ}+o(1),\qquad
 k(u)=\begin{cases}
 k_0,&u\le .4149,\\
 2/D(u),&u>.4149,
 \end{cases}\qquad
 D(u)=\begin{cases}
 .99990-u,&.4149<u\le .4443,\\
 (1.781+6u)/8,&u>.4443 .
 \end{cases}                                                           \tag{16}
$$
In particular $k\le 2/.5556<3.600$.

Here are the model conventions used in §§6–7. Factors of N are automatically avoided, and primes up to z were handled within each cell. Repeated primes in any response rough above $N^{.1}$ cost $O_z(L^{14}\sum_{p>N^{.1}}p^{-2})=o_z(1)$ using the unique representation of $rv$, §1 and the $O(L)$ adjoining responses. The small-prime product in §5 satisfies $V_s\sim\sigma e^{-\gamma}/(\chi L)$ by Mertens: for $\ell\nmid NQ_0$, use $(1-1/(\ell-1))/(1-1/\ell)=1-1/(\ell-1)^2$; primes of N above the cutoff have negligible reciprocal mass. Use the medium ordinary decreasing Rosser polynomials of [QRC §§2–4][QRC]. Thus at level d and sieve cutoff a the normalized upper price is
$$
        \frac2d(1+C(d/a-3)),\qquad
        C(t)=\int_0^{\max(t,0)}\frac{\log(1+y)}{2+y}\,dy
$$
for $1\le d/a<5$, and the lower price is
$$
 \frac2d\left(\log(d/a-1)+\int_0^{\max(d/a-4)}\frac{C(y)}{3+y}\,dy\right)
$$
for $2<d/a<5$, by the linear-sieve delay equations. The small-factor error is $O(e_K)$. The upper and lower words obey the descending square prefixes $\sum_{h<j}w_h+2w_j\le d$: at the tested parity the cube condition is stronger, and the other positions use the preceding test. For the first position of a lower word use $2a\le d$. Therefore any two bins of total capacity d fit these words greedily: on failure both vacancies would be less than the next item while their total is at least twice it.

Throughout, let $A_1=u-10^{-6}$ and place the auxiliary in the first bin except where its slack is decreased explicitly. The bins have exponents $q_1,q_2,q_3$ in (4), or $d,y$ in (7). To avoid confusion in the second use of these letters, d in (7) is the first bin, **not** the total sieve level.

* For $.4149<u\le .4443$ use the upper polynomial at level $D=D(u)$, cutoff $D/3$, with capacities $A_1,D-A_1,0$. The two middle tests in (4) are at most $u+D+.000001=.999901$ and $\theta+5D-3u+.000004+\sigma_0<1.90$, and $u+q_3-q_2<.5$. This gives (16) by (15).
* For $u>.4443$ use the same upper with capacities $A_1,D-A_1$, applying (7). The second capacity is at most .11156, and
$$
 u+d+8y+\theta\le 8D-6u+\theta+7\cdot10^{-6}+10^{-9}<1.999758,
 \qquad d\le u-10^{-6}+10^{-9}.
$$
This gives (16) with no requirement that the full modulus be shorter than the cofactor.
* For $.395<u\le .4149$ take total level .585 and upper cutoff .195, with two bins $A_1,.585-A_1$ and third empty in (4). The same tests are $\le.999901$ and $<1.96$, giving $2/.585<k_0$.
* For $u\le .395$, start with the upper of [PC §4 (6)–(7)][PC] at cutoff $b_*=.17001$, level .585, with the adaptive odd stops of [QA Appendix A.1–A.5][QA]. The model computation, **not** the distribution conclusion for unmasked sources, is used. The retained medium words fit capacities $A_1,Y,.585-A_1-Y$, $.17001\le Y\le .20372$. For $A_1\le.38128$ this is exactly the packing range verified in PC §4; for larger $A_1$ put $Y=.585-A_1$, and the ordinary two-bin argument suffices. The second and third tests in (4) are $\le.999992,1.99992$ and $u+q_3-q_2\le.415$. Hence (15) transfers this upper with the original two masks.

In the last range subtract actual rows whose response has unique least prime p of exponent $b_*<t\le19/96$, stopping first at $19/96-\epsilon$. On a fixed narrow cell ending at $t_+$ lower-sieve the remaining quotient to $N^{t_+}$ at level
$$
        h=\min((1-t_+)/2,\ 57/64-5t_+/2)-\eta
$$
with $\eta>0$ small enough that $h>2t_+$ and $h>.395$. Use capacities $u-e,t_+,h-u+e$ in (4) with $0<e<\min(10^{-6},\eta/10)$, reducing the auxiliary level below $e/10$. The middle prime is forced and the rest of the word fits by square prefixes. The size walls are $2h+t_++2e,\ \theta+2h+5t_++e+e/10$, both strictly admissible, and $u+q_3-q_2\le h+e<.5$ up to the small width of the t-cell.

Here and below every literal tag is imposed by its true divisibility, so in (15) it contributes $1/(p-1)$ once, hence $dt/t$ by Mertens after transfer. One may first use fixed coarse cells, upper or lower step approximations to the nonnegative actual sums, and the smallest applicable residual level on each cell. Take the limit of fine boxes as in §5, then refine the fixed cells and remove insets and level losses. Distinct primes in coinciding relative log-fine cells cost arbitrary log savings as in §5. Remove the tag itself from the residual sieve: true contact would require a square of the tag, and the model change costs only an extra reciprocal of a prime above a fixed power. Terms at primes dividing N vanish or have negligible reciprocal mass. The same considerations apply to two distinct prescribed tags, including both orders when specified.

Consequently the subtraction gives exactly the lower integral of [PC (8)][PC] on the same product mass $M_{XZ}$. The PC §5 directed calculation of (6) plus (7) minus (8) there is below 3.4197. This proves (16) also in the last range.

## 7. True ranks 2–4 with a uniform inner supply

Let $\alpha=.1351,\ \beta=.173$. In precisely the notation of (16),
$$
 \langle\mathcal B_\alpha\rangle\ge .150 M_{XZ}-o(1),
 \qquad
 \langle\mathcal B_\beta\rangle\ge c_\beta(u) M_{XZ}-o(1).                  \tag{17}
$$
For $u\le .4178$ take $c_\beta=.022$; above this use the last applicable beta row of the following table, where applicability means $D_*\le D(u)$. Thus $c_\beta\ge .00066$ on the **whole** domain.
$$
\begin{array}{c|cccc}
 a&h&H_*&D_*&\text{lower price}\\\hline
 .1351&.150&.270&.5556&.1560\\
 .173&.176&.235&.5556&.00066\\
 .173&.178&.232&.5575&.00177\\
 .173&.179&.231&.5600&.00397\\
 .173&.181&.228&.5650&.00959\\
 .173&.183&.225&.5700&.01656\\
 .173&.184&.223&.5750&.02358\\
 .173&.185&.222&.5800&.03198\\
 .173&.186&.221&.5850&.04093
\end{array}
$$

### 7.1. The first cutoff at smaller u

For $u\le .421$, apply the ordinary lower in §6 at $D_0=.555$, cutoff $\alpha$, to the rough response $R_\alpha(N-rv)$. When $u\le .3335$, put the shortest initial segment reaching .1105 in the second bin. Its mass Y is at most .221, and the remaining two bins $A_1,D_0-Y-A_1$ are nonnegative and fit the square-prefix tail. If there is no such segment and the entire word has mass below .1105, it fits the first bin. The numerical tests in (4) in the former case are bounded by
$$
 2D_0-Y+.000002\le .999502,\quad
 \theta+2D_0+3Y+.000001+\sigma_0<1.992,\quad
 u+q_3-q_2\le D_0+.000001-Y<.5 .
$$
When $u\ge.3335$, use $A_1,D_0-A_1,0$. The second and third bounds become $u+D_0+.000001\le .976001$ and $\theta+5D_0-3u+.000004+\sigma_0<1.994$, and $u+q_3-q_2<.5$. These placements work for the correction upper as well. The first log alone of the lower price gives $>4.0743$.

To remove ranks at least five take $T=.453$. On each such response,
$$
  \sum_{x<y} \frac{(T-x-y)_+}{10(T-.4)}\ \ge 1
$$
where x and y run over exponents of distinct prime divisors. In fact any five of the factors have total exponent at most one; summing the ten deficits without positive parts already gives the result. For each such pair use the ordinary variant of (15) at level .4999 including the pair, with remaining upper sieve at exponent $(.4999-x-y)/2<\alpha$. This is a relaxation in the upper direction. The upper rank debit is at most $M_{XZ}J+o(1)$, where
$$
 J=\int_{2\alpha}^{T}\!
   \frac{2(T-s)\log((s-\alpha)/\alpha)}
        {10(T-.4)s(.4999-s)}\,ds<.468 .                                  \tag{18}
$$
Here $\int_\alpha^{s/2}dx/(x(s-x))=s^{-1}\log((s-\alpha)/\alpha)$, already in increasing order. For all $u\le .421$ one has $k(u)<3.455$. Subtracting (16) and (18) proves the first bound of (17) in this range.

### 7.2. Direct tag tests

For $\alpha$ above .421 and for $\beta$ above .4178 use the corresponding table row. For $\beta$ through .4178 take instead
$$
 (a,h,H_*,D_*,c)=(.173,.185,.220,.582,.198).
$$
Set $c=H_*$ for every row of the table. For a squarefree response $m=N-rv$ one has the pointwise inequality
$$
 B_a(m)\ \ge\
 \sum_{\substack{p\mid m\\a<x\le h}}R_a(m/p)
  \left(1-\sum_{\substack{q\mid m/p\\a<y<H_*}}
                 \frac{H_*-y}{4H_*-1+x}\right),                         \tag{19}
$$
where $p,q$ are prime, $x=\nu p,\ y=\nu q$. Four or more residual factors incur debit at least one by their total angle at most $1-x$. Each other outer tag alone incurs at least $1/2$, since $3h+2H_*\le1$; for j outer tags the total is thus at most $j(1-(j-1)/2)\le1$. A single prime cannot contribute. Nonunits are absent and the repeated-factor exceptions are negligible by §6. This is a lower on actual ranks, not a bound after a model split.

On the positive part use the lower sieve to a at residual level $D_*-x$, of ratio between 2 and 4. On the debit force both tags, taking
$$
   E(y)=\begin{cases}D_*,&y<c,\\ .4999,&y\ge c,\end{cases}
$$
and upper-sieving the remainder at level $d'=E(y)-x-y$ to $\min(a,d'/2)$, of ratio between 2 and 3, enlarging in the required direction. For level .4999 use the ordinary variant of (15). For the other words proceed as follows.

* In the table cases put x, and y if present, in the first bin of capacity $A_1$. This is allowed since $x+y\le .420$ for the first row and $x+y\le .411$ for the others, below $A_1$ in their respective ranges. The remaining two capacities after preloading fit the residual square prefixes. Use (7) when $u>.4443$, otherwise (4) as in §6 with the second capacity unchanged or reduced.
* For the extra beta case through .4178 and $u\le .397$ use $A_1,x,D_*-x-A_1$, forcing x alone in the second. When present $y<.198$ fits in the larger of the other two since $D_*-x\ge .397$. For $.397<u\le .4178$ use $A_1,D_*-A_1,0$, loading the tags in the first as $x+y\le .383$. The residual square prefixes fit greedily. The three-bin regime of (4) has $2D_*-x+.000002\le .991002$, $\theta+2D_*+3x+.000001+\sigma_0<1.94$ and $u+q_3-q_2\le D_*-x+.000001<.5$. The two-bin regime has $u+D_*+.000001<.999901$, $\theta+5D_*-3u+.000004+\sigma_0<1.94$, and $u+q_3-q_2<.5$.

The same placements apply to the correction upper. By (15) with the tag conventions of §6, the coefficient in (19) is at least
$$
 \int_a^h\left[
 \frac2{D_*-x}\log\frac{D_*-x-a}{a}
 -\int_a^{H_*}\frac{2(H_*-y)}{(4H_*-1+x)(E(y)-x-y)}\frac{dy}{y}
 \right]\frac{dx}{x}.                                                   \tag{20}
$$
The extra beta case gives $>.022$. See §9 for all directed calculations.

## 8. Passing to the four real responses

### 8.1. The upper

Set $T_i=\mathbb E_i F_{rw}F_{sv}F_{sw}$. Fixing $s,w$, apply (16) at the missing edge $rv$ with the two actual adjoining factors $F_{rw},F_{sv}$, then multiply by $F_{sw}$ and average. This gives $Q_i^\circ\le k(u_i)T_i+o(1)$: the uniform error is multiplied only by $m_i=O(1)$ by (16). Next fix $r,v$ in the three-edge path and apply (16) at $sw$ with the same adjacent factors. Averaging the product of the two means gives $m_i^2$, so $T_i\le k(u_i)m_i^2+o(1)$. In particular
$$
  \mathcal S\le\sum_i\lambda_i k(u_i)m_i+o(1),\qquad
  \mathcal Q\le\sum_i\lambda_i k(u_i)^2m_i^2+o(1).
$$
The two diagonals cost $o(1)$ by the same cell sizes as in §1, also for the mixed count. (1) gives $\sum\lambda_i m_i=M_N+o(1)$.

The single-label information needed here comes from [PL][PL] and [PGS][PGS]. Write $T_r=\sum_{rv\in I,\ P^-(rv)=r} A(rv)P(N-rv)$. With $\mu_r=\xi H C(\nu r)/r$ as in PGS (1), with C defined explicitly in §9.1 (not the sieve function of §6), we have
$$
  \sum_i\lambda_i m_i^2\le\frac{1}{MH}\sum_r\frac{T_r^2}{\mu_r}+o(1)
       \le\frac{7.15554+2(3.646410)-3.4197G}{M}-1+o(1).                 \tag{21}
$$
Indeed Jensen within a cell bounds $m_i^2$ by the mean of the squared row degrees. Each degree is at most $(1+o_z(1))T_r/\mu_r$, since the cofactor weight is an infimum, the restrictions in a cell only remove labels, and $b_i=(\xi N/(rL\Pi))(C(\nu r)+o_z(1))$ uniformly, with $C$ bounded below. Here $\sigma=\Pi\mathfrak S(N)$ is essential; the row coefficient is exactly $L/\sigma$. The weight $\lambda_i/n_i=(1+o_z(1))\mu_r/(MH)$ by §1. The ratios $T_r/\mu_r$ are bounded by PGS §2. Now expand the signed variance $V=H^{-1}\sum (T_r-\mu_r)^2/\mu_r$, use PGS (8) $V+1.4197G\le7.15554+o(1)$ and PL (A2) $G+Y\le3.646410+o(1)$, giving (21).

By PL (1) we also have $\sum_i\lambda_i(m_i-c(u_i))_+=o(1)$ with $c(u)=\min(k(u),3.4197+.0124\,1_{u>.47})$, since (16) gives the first cap as well. Indeed select the union of actual row primes in all cells violating the PL cap. Each prime occurs in exactly one cell. As the errors in (1) were absolute, that formula holds on the selected cells, with the same global normalization. Their corresponding sum of $\mu_r/H$ equals M times their total $\lambda_i$ mass up to $o_z(1)$ by the preceding comparison. Apply PL (1) to the indicator of this union. A cell meeting .47 is immaterial by (16) and its vanishing angular mass. On $u>.4149$ the angular mass is exactly $d\Lambda=du/(C_A u(1-u))$, all semiprimes of weight one. Thus the upper terms are bounded by
$$
 \begin{split}
 &k_0(3.646410-G)/M+\int_{.4149}^{.49}c(k-k_0)_+\,d\Lambda+o(1),\\
 &k_0^2\left(\frac{7.15554+2(3.646410)-3.4197G}{M}-1\right)
       +\int_{.4149}^{.49} c^2(k^2-k_0^2)_+\,d\Lambda+o(1),
 \end{split}                                                            \tag{22}
$$
respectively. Neither bound applies a cap pointwise to every prime.

### 8.2. The mixed lower

After dropping cells meeting $u=.245$, of negligible total mass, the gate only depends on v **within each cell**. For two factors test $u>.245$ and the actual exponent of v at least .51; for three factors the middle and largest exponents suffice as in §1. Define $b(v)=.150$ off the gate and $b(v)=c_\beta(u)$ on it. By (17) with $s,w$ held fixed and the column mask split at the gate, the contribution in cell i is at least
$$
       \mathbb E_{s,w} F_{sw}\,d_w\,e_s-o(1),\quad
            d_w=\mathbb E_r F_{rw},\quad e_s=\mathbb E_v b(v)F_{sv}.
$$
Only the bounded first moment $m_i$ multiplies the uniform error. Put $H_i=\mathbb E_v b(v)^{-1}$. For $m_i>0$ tilt the law of $(s,w)$ by $F_{sw}/m_i$, writing $\mathbb E_*$ for this tilted expectation. Conditional Jensen in w gives
$$
   \mathbb E_*\log e_s
    \ge\mathbb E_*\log(\mathbb E_v F_{sv})+\mathbb E_*\log b(w)
    \ge \log m_i+\mathbb E_*\log b(w)
$$
by nonnegative relative entropy of the row marginal. Also
$$
   \mathbb E_*\log(d_w b(w))\ge\log(m_i/H_i)
$$
by relative entropy of the column marginal versus the original column law tilted by $b^{-1}/H_i$. Jensen now gives a lower $m_i^3/H_i-o(1)$, also valid at zero. Hence by Hölder
$$
       \mathcal T\ge \frac{M_N^3}{(\sum_i\lambda_i\sqrt{H_i})^2}-o(1).
                                                                         \tag{23}
$$

The cells above .4178 have total limiting mass $>.125$ since their mass tends to $\log(.49\cdot.5822/(.51\cdot.4178))/C_A$. They are all in the gate, since $u<.49$ and the upper prime exponent is at least .51 except in an endpoint layer of vanishing mass. Thus their denominator contribution is the integral of $c_\beta^{-1/2}$ against $d\Lambda$. The lower sector has mass at most .875 and gate mass at most $h=1.23667/C_A-.125$, by [RTG (2)][RTG] and §9 for the full gate. This comparison uses the limiting weighted mass in the cells, which is unchanged by the fixed small-prime classes: the gate adds only fixed prime-interval restrictions in the last prime sums of §1. By Cauchy the lower sector contributes at most
$$
                   \sqrt{.875((.875-h)/.150+h/.022)} .
$$
The quantity under the root increases in each of the two separate upper bounds used here.

## 9. Directed verification

### 9.1. Angular masses

Use equation (1) of [PGS](https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md) and the log enclosure in [its supplement §4](https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/least-quotient.md). Before multiplying by $\xi=.998$, the coefficient is
$$
 C_A=\int_{.115}^{.49} C(x)\,\frac{dx}{x}.
$$
Write $a=.115,\ b=.291,\ c=.985$, $W=1-c(1-x/b)_+$, $t=1-x$. On $a\le x\le b$ put $z=\max(x,b(2c-1)/c-x)$. Thus $z\le b<t/2$, and the second entry in the maximum already exceeds the cutoff $.2865-x$. Splitting the ordinary ordered integral at $b$ gives
$$
 C(x)=\frac Wt+\frac{W-c}{t}\log\frac{t-z}{z}
   +\frac c t\log\frac{t-b}b +\frac c b\log\frac{t-z}{t-b}.
$$
On $b\le x\le.49$ it gives $C(x)=(1+(\log((1-2x)/x))_+)/t$.

Use adverse endpoint bounds on each term separately, checking the sign of $W-c$ at the endpoint used. On a cell $[x,y]$ the code uses $T=1-x,t=1-y$ in scaled units, and $l,u$ are lower and upper bounds on $z$. The last log in the first display is nonnegative, so its lower argument is clipped at 1. All logs have arguments in $[1,7]$. As in the supplement, 70 terms of the odd atanh expansion rounded down give a lower endpoint, and adding 450 units at scale $10^{13}$ gives an upper one: the power errors are bounded by $1/(1-(3/4)^2)$ units and the tail is below one unit. The outer harmonic integral is bounded by the lower height times the step divided by the right endpoint, or the upper height times the step divided by the left.

For the gate, [RTG (2)][RTG] has first coordinate $x\in(.245,.49)$ equal to the marked exponent rather than always the least. In these variables the density per $dx/x$ is, with $B=.49-x,\ t=1-x,\ W=1-c(1-x/b)_+$,
$$
  \frac{W}{t}
  +1_{\{B>a\}}\left(\frac{W-c}{t}\log\frac{B(t-a)}{a(.51)}
                      +\frac c b\log\frac{t-a}{.51}\right).
$$
Interpret the second term as zero without evaluating a logarithm at zero. Indeed the possible third coordinate ranges over $a<y\le B\le.245<b$, and contributes $(W-c+cy/b)/(y(t-y))$, so the formula follows by integration. The same endpoint rules give an upper bound. The two total-density outputs and the gate output of [density.py](density.py), at scale $10^{13}$, are `23164950914416, 23166805393332, 12366408719108`, proving the bounds in §§1, 8.

### 9.2. Conditional supplies

For (18) and the extra beta case in (20), the first part of [verify.js](verify.js) uses steps $10^{-4}$. For a log of ratio $a/b>1$, put $w=(a-b)/(a+b)$; the lower bound takes the first three positive terms of $2\operatorname{atanh}(w)$, the upper takes $2w(1+w^2/(3(1-w^2)))$. Bound all positive factors separately in the adverse direction before subtracting. The outputs in units of $10^{-16}$ are the upper in (18), the extra beta lower in (20), and the first-log lower from §7.1: `4679427763076606, 221671680415809, 40743196079899909`.

For the table cases with $w=D_*-x$, the debit integral in (20) is
$$
 \frac{2}{(4H_*-1+x)w}
 \left(H_*\log(H_*/a)-(w-H_*)\log((w-a)/(w-H_*))\right).
$$
For its upper use the smallest w in each x-bin, valid by the original positive integrand, and the smallest x in the separate $4H_*-1+x$ factor. Bound the positive and negative terms separately before the outer integration. The second check uses steps $10^{-5}$. The 31 terms of the log via atanh are rounded down individually; their total loss including the tail is below 32 units since the argument is at most $1/2$. The nine outputs in units of $10^{-16}$ are `1560984206331707, 6659258717139, 17769537028895, 39703814138487, 95908458396422, 165636401013475, 235869578422292, 319849779103432, 409360548314840`.

### 9.3. Final contractions

The last check prints the lower angular input in units of $10^{-5}$, followed in units of $10^{-15}$ by both upper intercepts, both subtracted slopes (rounded down), the low contribution just displayed, the full denominator before squaring, and lower coefficients in (23) and at $G=o(1)$. In (22) the two entire numerators divided by M are nonnegative so the same lower M bounds both quotients from above. For high cells use the smallest D in a bin and the largest angular density. Every threshold in §7 is tested against the same smallest D. Both integral weights in (22) are increasing in k and c.

Outputs: `231643, 5429651681755824, 62244025348450858, 1479238788226894, 17298733297755096, 4356710946418160, 5844766511360628, 29272894462767, 58412572214643`.

These estimates prove (2). In particular the mixed lower is on the original physical gate, but the upper needed to exclude a sequence with no prime pairs remains open.

## Sources

* [Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*][Lig], Theorem 1.8 and the nonzero-frequency estimates through Proposition 5.2.
* [Maynard, *Primes in arithmetic progressions to large moduli I: Fixed residue classes*][May], especially Lemma 14.3.
* [Li, *Primes in arithmetic progressions to large moduli with multilinear weights*](https://hexagonmath.org/pdf/2612.01824v1), §6, as motivation for §4 only.
* [The quarter-rough payment][QRC] and [the adaptive odd stopping rules][QA], for linear sieve conventions and packing.
* [The two-prime giant gate][RTG], [the two-count ledger][NL], [the paired correction][PC], [the shared least-prime label][PL] and [the prime-gap shell][PGS] for the definitions, auxiliary estimates and directed calculations indicated above.

[Lig]: https://arxiv.org/pdf/2309.08522
[May]: https://arxiv.org/pdf/2006.06572
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[RTG]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-two-prime-giant-block/proof.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
