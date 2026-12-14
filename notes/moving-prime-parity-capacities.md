# Matching the moving prime-reflected capacities on both rank parities

## 1. The moving assertion and its inputs

Use the notation and the unsigned estimates in [Distinct-row capacities and a parity transition for an actual reflected prime](moving-prime-rank-capacity.md) (RC). Assume the **Dirichlet GRH and spectral estimate CK (4)** of [Opposite unpeeled prime payments at a moving roughness threshold](moving-opposite-prime-payments.md) (OP). We will use OP §5 on a family **before** removing any accidental overlaps. No assumption on the parity of a free cofactor is imposed on the first variable of the spectral test.

Specifically, \(N\to\infty\) is even, \(L=\log N,\ T=\log L,\ \nu=\log_N,\ B=\sqrt N/L^A,\ w=AT/L\), with fixed \(A\ge10^6\), and \(H=\mathfrak S(N)N/(2L^2)\) with the full binary series. On either strict half of \([N/L^8,N-N/L^8]\), take the **same** actual rows as in RC, with
\[
     m+n=N,\qquad n\text{ prime},\qquad \mu^2(m)=1,\quad P^-m>N^t,
     \qquad t=L^{-b},\quad 1/2<b<1\ \text{fixed}.
\]
Put \(M_B(m)=\sum_{d\mid m,\ d\le B}\mu(d)\),
\(\lambda=1/\log 2,\ \alpha=\lambda(1-\log\lambda)\), and
\[
   \psi(b)=
   \begin{cases}
       2b-1&b\le\lambda/2,\\
       \lambda(1+\log(b/\lambda))&b\ge\lambda/2 .
   \end{cases}
\]
Under the stated inputs, for **each** choice of sign and each fixed positive integer K,
\[
\begin{aligned}
 H^{-1}\#\{m:\mu(m)=-1,\ M_B(m)=\pm2K\}
       &=L^{b\alpha+o(1)},\\
 H^{-1}\#\{m:\mu(m)=+1,\ M_B(m)=\pm1\}
       &=L^{\psi(b)+o(1)}.                                         \tag{1}
\end{aligned}
\]
The lower bounds use only m with at least three prime factors. The same two exponents hold for the total counts of **nonzero** prefixes at the corresponding two values of \(\mu(m)\), regardless of prefix value. Indeed the upper bounds of RC apply directly. For the second total use its central-divisor upper bound, since \(\mu(m)=+1,\ M_B(m)\ne0\) forces at least one central divisor even if \(M_B(m)\) is even.

Consequently among all rows with \(M_B\ne0\), apart from a fraction tending to zero,
\[
        \mu(m)=-1,\quad M_B(m)\ \text{even},\quad
        \omega(m)=(b\lambda+o(1))T,\qquad
        \nu P^-m=L^{-b+o(1)}.                                      \tag{2}
\]
Here (2) uses \(\psi(b)<b\alpha\), RC's bound for odd composite rows, and \(O(H)\) for pairs of primes. The strict inequality follows on \(b\le\lambda/2\) by linearity and on \(b\ge\lambda/2\) by differentiating \(b\alpha-\psi(b)\), decreasing to zero at 1. For the last two statements use the support proof of RC §3: \(u>L^{-b+\epsilon'}\) costs a smaller power by its geometric sum, and in the remaining dyads the two tilts \(\lambda/2,\lambda\) both save a fixed power outside \(|\omega(m)-b\lambda T|\le\epsilon T\) if \(\epsilon'\) is sufficiently small. Similarly, within the nonzero even-rank rows alone the rank is \((\min(2b,\lambda)+o(1))T\) on almost all rows. These statements price **distinct integers**, not a positive net comparison of the weighted payments.

## 2. Two adapted label families

Choose \(0<\varepsilon<\min(1,8(1-b),8(b-1/2))\). In CK §2 select the first full pool with starting logarithm \(2^i L^{\varepsilon/8}\ge100tL\), then every third pool until reaching the required fixed number k. Their upper logarithms are bounded by \(C_* tL\) for a fixed \(C_*=1000\cdot8^k\), chosen also to bound their sum. The strict choices of \(\varepsilon\) fit the full pools between CK's two endpoint powers. Let P be a product of exactly one prime from each chosen pool, all omitting prime factors of N. Thus every nonunit divisor of P has exponent at least \(100t\) and \(\nu P<C_*t\). Its harmonic mass tends to \((\log2)^k\). The letter P in this proof denotes a product, not the prime indicator.

Take \(0<\xi<\min(.001,b/4)\) and use RC §§4–5's \(\zeta=L^{-\xi},\ \mathcal A=L^{-2\xi},\ Z=N^\zeta,\ \tau=t\). In both families take a squarefree a with odd
\(j\in[(c-\epsilon)R_*,(c+\epsilon)R_*]\) primes, all with exponents in \((M_*t,\mathcal A/100]\),
\(R_*=\log(\mathcal A/(100M_*t)),\ \nu a\le\mathcal A/2\).
Here \(\epsilon>0\) is a small fixed rank tolerance independent of CK's parameter; take all the isolation constants in RC large enough after \(k,K,C_*\), with \(J_*>100(C_*+K+10)\) and \(M_*\) larger still. Mark a subset I, writing \(s_I=\nu a_I\), imposing (10) of RC with h specified below. Let \(Q=q_1q_2q_3\), with the same prime windows
\(.030<\nu q_2\le.03004,\ .075<\nu q_3\le.07504\).
All specified primes are prime to N. The completed row is
\[
         m=D_0 v,\qquad D_0=pRP aQ,\qquad P^-v>Z.                  \tag{3}
\]
All conditions on \(p,R,a,I,Q\) below are independent of the choice of P, including the predetermined sign on I. There are two versions:

* **Family A.** Take a prime p with \(1.1t<\nu p\le1.2t\), and a product R of K distinct marker primes with \(10t<\nu r\le10.01t\), counted without order. Require \(h=t,\ 0<c<c'<\lambda\), and
\[
                .45t<.5-\nu Q-s_I-10t\le.50t.                       \tag{4}
\]
Choose \((-1)^{4+|I|}\) to be the desired sign.
* **Family B.** Put \(p=R=1\), take \(h=w,\ 0<c<c'<\min(2,\lambda/b)\), \(c'\ne\lambda\), and require the same central edge as RC (12),
\[
                  .5-.55w<\nu Q+s_I\le.5-.50w .                     \tag{5}
\]
Choose \(-(-1)^{3+|I|}\) to be the desired sign. Additionally for this family keep the cumulative dyad cap of RC §5 in the definition of admissible a. That cap is independent of I and P; its mass was already retained in the proof of RC (14).

In Family A choose \(0<\epsilon<\min(c,c'-c)\); in Family B we narrow it further in §4. The harmonic sum \(\mathcal S=\sum_a\#\{I\}/a\) in either version (including the sign choice) obeys RC (14), by the same complement pairing. The harmonic mass \(\mathcal H\) of \(D_0\), including P, satisfies
\[
       \mathcal H\asymp_{k,K} h\mathcal S .
\]
All small factors below Z are separated by their windows; a choice of \(D_0\) determines its label and at most one I. The full count before further exclusions is
\[
                       (1+o(1))H e^{-\gamma_E}\mathcal H/\zeta .      \tag{6}
\]
Indeed RC §6 applies verbatim with P placed in the first modulus factor. That factor still has exponent at most \(.395+.00001+o(1)\) and the three Maynard III bounds are unchanged. In particular the estimate is also an upper bound with additive \(O_D(NL^{-D})\) for any subset of prescribed labels depending on \(D_0\). From the same proof the number of labels discarded for
\[
  Q'\mid Q,\qquad 1<Q'<Q,\qquad f\mid v,\qquad
                        B/(pRPa)<Q'f\le N/B                         \tag{7}
\]
is \(O((\mathcal A/\zeta)H\mathcal H/\zeta)\). The new primes only change the width in f by \(O_{k,K}(t)=o(\mathcal A)\). Do **not** yet impose (7) or any test involving the individual factors of P.

## 3. Parity on the full family

We claim
\[
       \sum_{\text{labels before further exclusions}}\mu(v)
                                                      \ll N L^{-10}. \tag{8}
\]
Here are the precise checks against OP §5. For \(q=pRaQv\) impose on q the prescribed conditions, squarefreeness, sign, roughness of v and coprimality of the specified factors to N. The coefficient on q is the sum of \(\mu(v)\) over those factorizations. It is bounded by \(\tau(q)\), because primes through Z recover all present small factors, each Q can be chosen as one divisor, and then I is unique. No q can meet a selected pool. Thus \(Pq\) is squarefree with no dependence on the individual pool primes, and the entire first dyad of OP §5 in the primality decomposition of \(n=N-Pq\) is available. Its contribution via CK (4), with the same Perron cutoff in \(Pq\), is negligible. This uses \(\varepsilon\) fixed as above, so the smooth-divisor tail on the n side is still superlogarithmically small.

On the Type I terms fix \(D_0\) instead. The same estimate applies to each progression in v with reduced modulus \(\le N^{.0402}\), since \(\nu D_0=.5+o(1)\) and all its prime factors exceed \(N^t\). Removing the common-prime and square exceptions and cutting the Z-smooth divisor in the identity \(\mu\,1_{P^->Z}=\mu*1_{P^+\le Z}\) at \(N^{.01}\) costs \(O_D(NL^{-D})\) as in OP: \(1/\zeta=L^\xi\) and \(tL=L^{1-b}\) dominate every fixed power of T. The [Ye bound](https://arxiv.org/pdf/1406.7326#page=4) in OP gives the same total exponent \(.501+.0402+.01+.251<1\). This proves (8).

Since \(\mu(D_0)\) is fixed in either family, (8) retains half the mass of (6) up to \(o(1)\) relative error, whether selecting \(\mu(m)=-1\) in A or \(\mu(m)=+1\) in B. Now (7) can be removed absolutely. In A the only divisors of \(m/p\) in \(B/p<d\le B\) are
\[
             d_r=Qa_Ir\quad(r\mid R,\ r\ {\rm prime})
             \quad\text{and their complements } (m/p)/d_r .
\]
Indeed any such full-Q divisor or inverse image of the band has exponent between \(.5-\nu p-o(t)\) and \(.5+o(t)\). No factor of v fits. Isolation excludes a changed subset of a even with all \(R,P\) allowed. With I fixed, the only possibilities use one marker and no P prime. The chosen positions \(\nu d_r\in[.5-.50t,.5-.44t)\) place these divisors and their complements strictly in the band. Partial Q is excluded by (7). Since \(\mu(m/p)=+1\), the signs of each complementary pair agree and give exactly the required \(\pm2K\). The factors below Z recover \(p,R,P,a\); the members omitting P among the displayed divisors determine Q and I. Hence these are distinct rows.

## 4. Removing all extra central competitors without changing CK's coefficient

For B the through-Z product P must not be held fixed in (8). We therefore discard a second set of labels **after** (8). At each P declare a bad mark if some \(P'\mid P,\ P'>1\), and a subset \(I'\ne I\) obey
\[
                      |s_I-s_{I'}-\nu P'|\le 3w .                     \tag{9}
\]
(The version \(I'=I\) is impossible since every prime of P has exponent \(\ge100t\).)

Here we really need an error tending to zero, not just a constant bound on the probability of failure of isolation. Repeat the largest-differing-atom argument of RC §5 for the capped Poisson configurations, at fixed P, adding the \(2^k-1\) possible translations in (9). They change only the positions, not the lengths of the forbidden intervals. The probability that the cap holds but (9) occurs is
\[
  \ll_{k,c,c',C_*'}\frac{w}{M_*t}
            \sum_{2^i\le\mathcal A/(100M_*t)}2^{(c'\log2-1)i}
   \ll L^{-\delta_*+o(1)},\quad
        \delta_*=\min(1-b,1-bc'\log2)>0 ,
\]
where \(C_*'\) denotes the fixed additive count buffer. The bound is uniform in the actual P. Changing from Poisson probability to reciprocal mass costs at most
\(\exp((c+(c+\epsilon)\log(2/c))R_*+o(1))\) on the admitted j range. Choose \(\epsilon>0\) so small that
\(2b\epsilon\log(2/c)<\delta_*/2\), in addition to the earlier constraints. Dividing by the lower bound (14) of RC shows that the bad mass is \(o(\mathcal S)\) uniformly. Each q1 reciprocal sum is \(O(w)\) here. Summing against the P mass, the label bound following (6) makes this an \(o(H\mathcal H/\zeta)\) actual cost. This argument has not inserted an arbitrary joint P mask into a spectral sum.

Now \(d=Qa_I\) and \(m/d\) are central. A full-Q divisor in the central window cannot contain a v prime and must equal d by (9) and the original isolation, since two central exponents differ by at most \(2w\). Partial Q was excluded and no-Q follows by complementation. Thus we have precisely this pair. The central identity in RC §3 and \(\mu(m)=+1\) give \(M_B(m)=-\mu(d)\), the prescribed sign. Only d omits the pool product entirely, so the unique pair recovers Q and I as well as the through-Z data; this is again a count of distinct integers.

Finally the lower exponents from (6) and RC (14) have the common term
\[
           (b-2\xi)(c+(c-\epsilon)\log(2/c))+\xi
\]
with \(-b\) added in A and \(-1\) in B. First take the liminf for each fixed choice. Let \(\xi,\epsilon\downarrow0\), \(c\uparrow\lambda\) in A and \(c\uparrow\min(2,\lambda/b)\) in B, rechoosing \(c'\) and the tolerances in the specified order. This gives (1). There is no subtraction of one lower count from another and no assertion of a sign for the unselected complement.
