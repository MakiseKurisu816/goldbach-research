# A switched Rosser upper bound at exponent 0.748

This note uses the reverse progression and the *proof* of the direct spectral estimate in [DS §§3,6](single-giant-divisor-switch.md), ultimately [P58 §§2–3](single-giant-level-058.md). It does **not** use an assertion of distribution for arbitrary outer weights at level .748. The sieve coefficients, two preliminary roughness tests and all splits are specified below. In particular neither a general well-factorability assertion for the usual Rosser weights nor a Fricke improvement is assumed.

## 1. The fixed target and the claim

Use the setup of [SG](primitive-single-giant.md): N even, \(L=\log N,\ \nu=\log_N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\) with the full binary singular series. Write
\[
  \delta=\eta^{.999},\quad \rho=\eta^{.9988},\quad
  Z=N^\rho,\quad D=\sqrt N/(L^A N^\delta),\quad A\ge10^6,\quad
  R=\log^2(1/\eta),\quad K_0=2\lceil R\rceil .
\]
Take N to infinity first at sufficiently small fixed \(\eta>0\), then \(\eta\downarrow0\); A is fixed. Assume \(\delta+\rho R,\ (2K_0+4)\rho<10^{-9}\). Let \(\mathcal I\) be either strict half of \([N/L^8,N-N/L^8]\), and use only the actual primes \(b\nmid N\) with \(t_b=\log_Z(D/b)\) in a fixed positive-length bin \(I\subset[0,R)\). Put
\[
   M_I=\frac1{E\rho}\sum_b\frac1{\varphi(b)},\quad
   X_P(b)=H^{-1}\sum_{\substack{r\in\mathcal I\ {\rm prime}\\b\mid N-r}}
            \mu^2(N-r)1_{P^-(N-r)>Z},\quad
   A_P=\sum_{0\le t_b<R}\varrho(t_b)X_P(b)
\]
with \(\varrho\) the Dickman function and the last sum over the full b interval. We prove
\[
 \boxed{\displaystyle
   \limsup_{N\to\infty}\frac{\sum_{t_b\in I}X_P(b)}{M_I}
      \le\frac2{.748}
                  \left(1+O(e^{-K_0\log K_0/2})\right),\qquad
   \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P <4.961.}          \tag{1}
\]
The constant in the rapidly small error is independent of the bin. The eventual N can depend on \(\eta,I\). This is the same unsigned prime count in a scalar branch as in SG. In particular its centered scalar has upper limsup below 2.961. It is not a bound on the absolute label sum, not an estimate for a triple column, and not a net Goldbach sign.

## 2. The precise upper polynomial and its main term

Set \({\cal L}=N^{.748},\ z=N^{.30}\). Use the primes
\[
                  {\cal P}=\{p: Z<p<z,\ p\nmid N\}.
\]
For a squarefree product \(d=p_1\cdots p_r\) from this set in **strictly decreasing** order, put
\[
     \lambda^+(d)=\mu(d)\,
                  1_{\ p_1\cdots p_{i-1}p_i^3<{\cal L}
                                 \text{ for all odd }i\le r}.
                                                                    \tag{2}
\]
Include \(\lambda^+(1)=1\), and use zero for all other d. This is the ordinary upper linear sieve support, not its well-factorable variant; see [Lichtman, §6.1](https://arxiv.org/pdf/2309.08522#page=28). In particular \(S^+(r)=\sum_{d\mid r}\lambda^+(d)\) is nonnegative and is at least the indicator of avoiding all those primes.

Here are details on the main estimate since the primes through Z have been removed. For any subset of the primes below z, write \(V(a)\) for the product of \(1-1/p\) over permitted primes below a. Expanding the unrestricted product and subtracting the support (2) by the **first failing odd index** gives
\[
 \frac{\sum_d\lambda^+(d)/d}{V(z)}
  =1+\sum_{\text{first failures }p_1>\cdots>p_j}
             \frac{1}{p_1\cdots p_j}\frac{V(p_j)}{V(z)} .             \tag{3}
\]
Indeed all remaining prime choices below \(p_j\) sum to \(V(p_j)\), while the omitted prefix has sign \(-1\). With hit indicators instead of \(1/p\) the same positive excess before division proves the pointwise upper bound. In (3) deleting allowed primes can only **decrease** the right side: the surviving failure strings are a subset, and each product of reciprocals of \(1-1/p\) over \([p_j,z)\) also decreases. Thus only the classical full-prime main theorem is needed. For the full set with rates \(1/p\), [Lichtman, (4.4) and (4.9)](https://arxiv.org/pdf/2109.02851#page=16) give
\[
       \sum_d \lambda^+(d)/d
          \le V(z)\{F(.748/.30)+o(1)\}
          = V(z)\{2E\cdot.30/.748+o(1)\}                            \tag{4}
\]
also for our restricted set by (3). Here the formula \(F(s)=2E/s\) for \(1\le s\le3\) is [ibid., (2.5)](https://arxiv.org/pdf/2109.02851#page=8), and the two-sided product hypothesis of the quoted asymptotic is required only for the full set, where it follows from Mertens. In (4) \(V(z)\) is the product on the restricted set. No erroneous two-sided dimension condition is used after removing the small primes.

For each d satisfying (2), **every** prefix, including even ones, satisfies
\[
                        p_1\cdots p_{i-1}p_i^2<{\cal L}.             \tag{5}
\]
For odd i this is weaker than the displayed cubic condition. For even i,
\[
          p_1\cdots p_{i-2}p_{i-1}p_i^2
                \le p_1\cdots p_{i-2}p_{i-1}^3<{\cal L}
\]
by the preceding odd index. In particular \(d<{\cal L}\) when \(d>1\).

## 3. Pre-sieving on the two actual integers

Put \(r=N-bv\), keeping b prime. Use the majorant W of \(1_{\mathcal I}\) in \(r/N\) from DS §3 with \(\int W=1/2+o(1)\), supported in \([L^{-9},1-L^{-9}]\). Let \(B_v^+(v)\) be the product of the even Bonferroni polynomials through Z on **all** primes of v. Let \(B_r^+(r)\) be the corresponding product on primes through Z **not dividing N**, for r. On the exponent-halved bands
\((Z^{2^{-i-1}},Z^{2^{-i}}]\)
both orders are \(K_0+2i\). Thus
\[
    B_v^+(v)=\sum_{c\mid v}a_c,\qquad B_r^+(r)=\sum_{u\mid r}a'_u,
    \qquad |a_c|,|a'_u|\le1,\quad c,u\le N^{(2K_0+4)\rho}.
\]
Both small divisors are squarefree and \(u\) is prime to N; c may meet N. The orders give the exponent bound by summing \((K_0+2i)2^{-i}\). Each upper polynomial is nonnegative and at least the no-hit indicator. Every prime r on the required half exceeds z. Since all three factors are nonnegative we may drop the original squarefree condition for this upper bound and write
\[
    H\sum_{t_b\in I} X_P(b)
        \le \sum_b\sum_{v\ge1} W((N-bv)/N)
                         B_v^+(v) B_r^+(N-bv) S^+(N-bv).             \tag{6}
\]

Write \(q=ud,\ \Lambda_q=a'_u\lambda^+(d)\). The split at Z is forced and coprime. We claim the right side of (6) equals
\[
            N\int W\sum_b\frac1b\
                \sum_{c,q} a_c\Lambda_q\frac{1_{(c,q)=1}}{cq}
                         +o(H).                                     \tag{7}
\]
For \(q\le N^{.49}\), since \((q,bN)=1\) the v congruences \(c\mid v,\ q\mid N-bv\) are either incompatible or a single class modulo cq according to \((c,q)\). This gives the stated main term with total rounding \(O(N^{.99001})\), exactly as in DS. No coprimality of c with N was required.

For high q put \(c_N=(c,N),\ c=c_N c_0,\ X=N/c_N,\ P=bc_0\). By squarefreeness \((P,X)=1\). The original conditions are
\[
                  r=q c_N t,\qquad qt\equiv X\pmod P .
\]
Here \((q,c_N)=1\). At fixed \(c_N\), P determines the genuine b uniquely as its only prime above Z, hence determines c; the weight is bounded by one. We will justify replacing the last condition with \(1_{(qt,P)=1}/\varphi(P)\) after summation. The replacement gives zero for \((q,c)>1\), and for the remaining terms summing \(W(qt/X)\) on units t yields
\[
           X\int W/(qP)+O(\tau(P)/\varphi(P))
               = N\int W/(bcq)+O(\tau(P)/\varphi(P)).
\]
The total error is \(O(N^{.749})\) since \(q\le N^{.748+10^{-9}}\), the P weight is reciprocal and \(c_N\mid N\). This proves the principal portion of (7) with the same normalization on both sides.

## 4. A split on the exact support, and its cost

Process the prime factors of d from largest to smallest, starting two bins at \(x=m_1=1\). Append the next prime p to x whenever \(xp\le N^{.249}\), including equality. Otherwise append it to \(m_1\). The latter step **always** leaves \(m_1\le N^{.499}\): if both capacities failed, we would have
\[
           x m_1 p^2>N^{.249+.499}={\cal L}
\]
with \(xm_1\) the product of the previous factors, contradicting (5). At the end put \(m=u m_1\). Then
\[
              q=xm,\qquad x\le N^{.249},\qquad m\le N^{.499+10^{-9}}.
                                                                    \tag{8}
\]
The prime factors of x are odd and prime to N; u is entirely on the m side. This argument applies also to the empty d, though then q is low.

For clarity, the greedy assignment is separable at fixed \(\eta\), as follows. Split by rank \(j=\omega(d)\le .748/\rho\) and by the binary string specifying the destination of each factor. The decreasing lists from x and from the \(>Z\) part of m, as well as the small part u of m, are individually recoverable; enforce squarefreeness, size ranges of the single primes, coprimality with N, the list lengths and the u coefficient on their own sides. Merge the lists in the order of the string, enforcing all adjacent strict comparisons (so shared primes between the lists are also excluded), the odd cube tests (2), every greedy capacity test or its strict failure, and the high cut \(xm>N^{.49}\). Each comparison is an inequality between products built on the two sides, or a comparison of one such product with a fixed real number. The sign is \((-1)^j\). Every actual q occurs exactly once, not once per possible splitting of q.

Use the logarithmic Fourier separation of DS §5 on these tests. In detail replace a real product threshold by the appropriate half-integer, comparing integer products; for a strict comparison of individual integers on opposite sides one can offset one by \(1/2\) on its own side. Thus all sampled distances to the log jumps are \(\gg N^{-O(1)}\) even in the enlarged boxes \(x,m\le N\); a period \(C L\) with sufficiently large fixed C prevents wraparound. The Fourier coefficients of the step are \(O(1/(1+|h|))\); summation by parts in the tails gives pointwise error \(O(N^{-20})\) on those samples after truncation at a sufficiently large fixed power of N. The retained functions have modulus at most \(1+O(N^{-20})\), hence products have errors \(O_\eta(N^{-20})\). These are negligible by trivial counting on \(x,m,t,P\le N\) with fixed divisor powers. The sum of absolute coefficients is \(O_\eta(L^{O_\eta(1)})\), allowing both the number of tests and the number of assignment strings to depend on \(\eta\). This is why N tends to infinity first.

Retain dyads \(x\asymp K,m\asymp M,t\asymp T,P\asymp Q\) meeting the original cuts before expanding. With a smooth dyadic partition in t, separate \(W(xmt/X)\) in \(x/K,m/M\) as in DS §5, using smooth extensions and two integrations by parts in each scaled coordinate for absolutely summable costs; any fixed number of scaled t derivatives costs only powers of L. The resulting coefficients \(\alpha_x,\beta_m\) have fixed divisor bounds up to logs, and the t function is smooth with the stated seminorms. No phase resulting from the comparisons couples to P or t. The number of \(c_N\) is \(N^{o(1)}\). The total non-spectral cost is therefore \(N^{o_\eta(1)}\), not the full number of q's or of factors of a prescribed size.

## 5. Checking the direct spectral range

Here is the power check for the proof of DS §6 and P58 §§2–3. We need
\[
   \sum_{\substack{P\asymp Q\\(P,X)=1}}
       \left|\sum_{x,m,t}\alpha_x\beta_m V(t/T)
          \left(1_{xmt\equiv X\bmod P}
                -\frac{1_{(xmt,P)=1}}{\varphi(P)}\right)\right|
       \ll X^{1-.0004}.                                               \tag{9}
\]
The enlargement in P is only after separation and absolute values; the original weights are bounded by one. With
\[
 k=\log_X K,\quad \mu_0=\log_X M,\quad y_0=\log_X T,\quad
 \theta=\log_X Q-.5,\quad \epsilon=10^{-7},
\]
the original support, (8) and \(c_N<N^{10^{-9}}\) give
\[
   |\theta|\le\epsilon,\quad 0\le k\le .24901,\quad
   \mu_0\le .49901,\quad .25199\le y_0\le .51001,\qquad
   k+\mu_0+y_0=1+O(\log L/L).
\]
Dyads at 1 can start at 1. As in DS, \(KMT\) lies between \(X/L^{11}\) and \(8X\) up to harmless fixed factors.

First complete the smooth t variable by Poisson. The zero-mode discrepancy is \(O(KM X^{o(1)})\); all nonzero frequencies have size at most \(H_1=X^\epsilon Q/T\) up to negligible error. If \(H_1<1\) this finishes (9). This includes all \(y_0>.5+2\epsilon\). In every remaining case, including equality, \(y_0\le .5+2\epsilon\), hence \(k\ge1-.49901-(.5+2\epsilon)+o(1)>.00098\). Thus the possibly short first bin is a positive power wherever the second completion is actually needed. The target X need not be even, but the level \(z_{\rm sp}=x_1 x_2\asymp K^2\) is odd and coprime to X, as required.

Apply Cauchy on P,m and the second completion of P58. In the notation of DS §6 take \(B_1=Q/M\), nonzero dyads \(J\ll X^\epsilon B_1,\ D'\ll H_1 K\) of j and \(h_1 x_2-h_2 x_1\), respectively. Relative to the square normalization \(QM K^2\), the diagonal and Ramanujan ratios, and the spectral lengths, satisfy
\[
\begin{split}
 H_1/K,\ D'/z_{\rm sp}&\ll X^{\mu_0-.5+\theta+\epsilon+o(1)}
                                                   \ll X^{-.00097},\\
 H_1^2/Q&\ll X^{.5+\theta+2\epsilon-2y_0}\ll X^{-.0039},\\
 J/z_{\rm sp}&\ll X^{y_0-.5-k+\theta+\epsilon+o(1)}\ll X^{-.00097},\\
 JD'/z_{\rm sp}&\ll X^{2\theta+2\epsilon+o(1)}.
\end{split}
\]
In particular \(H_1<K\) for the ramified f sum, and P58 (7) costs only \(X^{\theta_++2\epsilon+o(1)}\), where \(\theta_+=\max(\theta,0)\). With \(\rho_J=J/B_1,\ \rho_D=D'/(H_1 K)\) the trace argument still has
\[
                Z_{\rm tr}^2\asymp
             (KMT/X)\,X^{-\epsilon}/(\rho_J\rho_D).
\]
The bounds on the spectral height, on \(1/Z_{\rm tr}\) and the absorption of shortened dyads are unchanged. Use the true multiplier X and keep \(\zeta=\log_X(KM)-.5=.5-y_0+o(1)\) in P58's direct exponent. DS (11) now gives
\[
  1.5k-.5y_0-.25+(.25-k)_+ +\theta/2+\theta_++31\epsilon+o(1)
       =(k-y_0)/2+\theta/2+\theta_++31\epsilon+o(1)<-.00148.
\]
The worst squared ratio is thus at most \(X^{-.00097+o(1)}\); after Cauchy this gives (9). The cost from §4 is absorbed. This proves (7) across the full transition with no order assumption on the small bin made before the first Poisson step.

## 6. Restoring the two roots and the Dickman integral

In the principal expectation in (7) only, the primes of d are independent by CRT of those of c and u; the former supply (4). On a small prime \(p\nmid N\) the v and r roots are distinct, each of density \(1/p\), while on \(p\mid N\) only the v test is imposed. The product of the two Bonferroni uppers has principal expectation at most
\[
 (1+O(e^{-K_0\log K_0/2}))
       \prod_{\substack{p\le Z\\p\nmid N}}(1-2/p)
       \prod_{\substack{p\le Z\\p\mid N}}(1-1/p).
\]
Indeed on band i each no-hit upper exceeds its indicator by at most \(\binom{h}{K_0+2i+1}\), with h its number of hits. Its expectation is bounded by \(C^j/j!\), \(j=K_0+2i+1\), by the bounded band reciprocal sum. The mixed error is bounded by \((C^j/j!)^2\) since any simultaneous hits use disjoint primes. The band probability of neither hit is uniformly bounded below, as \(2\mid N\). Multiply over independent bands and sum the factorial errors. This uses the actual joint principal expression with \(1_{(c,q)=1}\); there is no assumption of independence of the two roots at one prime.

Multiplying the displayed prime products by \(V(z)\) gives
\[
     (1+o_\eta(1))\frac{\mathfrak S(N)}{E^2\rho\cdot.30 L^2}
\]
by Mertens. The primes of N above Z change the factor by \(1+O(L/Z)\), uniformly in N. Since \(\int W=1/2+o(1)\) and \(1/b=(1+o_\eta(1))/\varphi(b)\), (4), (6), (7) give the first bound of (1). Each fixed positive-length bin has \(M_I\) bounded below as N increases.

Finally use (1) and [SG (6)](primitive-single-giant.md) on the **same bins** and the same nonnegative true mass. On a bin starting at \(a>0\) the latter cap is \(2E/\min(a,3)\), with the SG error; on a bin starting at zero use (1) alone. Use upper step values for \(\varrho\), take the N-limit before refining the mesh, and then take \(\eta\downarrow0\). As in DS §8 the prime reciprocal measure is \(dt/(E(.5-\delta-\rho t))\) on \([0,R)\); \(\varrho(t)\le1/\lfloor t\rfloor!\) controls the tail. This gives the upper integral
\[
       \frac{2}{E}\int_0^\infty\varrho(t)
          \min\{2/.748,\ 2E/\min(t,3)\}\,dt.
\]
For reproducibility, take \(n=10^5,\ a_i=b_i=1\) through \(i=n\), then
\[
       a_{i+1}=a_i-b_{i-n}/i,\qquad
       b_{i+1}=b_i-a_{i+1-n}/(i+1)\quad(n\le i<3n)
\]
rounding a down and b up to multiples of \(10^{-12}\). These are the endpoint bounds of P58 §6. The lower integral sum \(n^{-1}\sum_{i<3n}a_{i+1}>1.7595\), and \(n^{-1}\sum_{i<3n}b_i\min(2/.748,3.564n/i)<4.3903\), using the cap at \(i=0\). Since \(1.781<E<1.782\) and \(\int_0^\infty\varrho=E\), the bound is
\[
        (2/1.781)\{4.3903+(3.564/3)(1.782-1.7595)\}<4.961
\]
as asserted. The estimate concerns the specified Rosser upper polynomial, not arbitrary coefficients at the nominal level.
