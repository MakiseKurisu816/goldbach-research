# Opposite unpeeled prime payments at a moving roughness threshold

## 1. Actual rows and the conditional claim

Assume the primitive Dirichlet GRH including zeta in **CK** (*Two-sided prime-pool deletion on the actual fixed-cutoff composite pairing*), and use the spectral input exactly as in CK §2. The role of this hypothesis is isolated below. This is a moving-parameter theorem; it does **not** substitute a moving parameter in a theorem for fixed exponents. It keeps a genuine reflected prime, does not prescribe the parity of a free cofactor by hand, and does not change the integer whose prefix is tested.

Let \(N\to\infty\) through even integers. Write \(L=\log N,\ \nu=\log_N\),
\[
 B=\sqrt N/L^A,\qquad A\ge10^6\ \text{fixed},\qquad
 H=\frac{N}{2L^2}\prod_{\ell\mid N}(1-1/\ell)^{-1}
                 \prod_{\ell\nmid N}(1-1/(\ell-1)^2).
\]
Products indexed by \(\ell\) are over primes. Fix either strict half of \(J=[N/L^8,N-N/L^8]\) for \(m\), and put
\[
 n=N-m,\qquad t=L^{-.9985},\qquad
 M_B(m)=\sum_{d\mid m,\ d\le B}\mu(d).
\]
We require n prime and m squarefree, \(P^-m>N^t\). In WP notation this is the empty complete label at the higher threshold \(N^\rho\) if \(\eta=t^{1/.9988}\). We do not use any estimate from the fixed-\(\eta\) transfer at that value of \(\eta\).

There are two disjoint pairs of sets of **distinct m**, indexed by \(u=.0008,.335\) and signs \(\pm\), with \(M_B(m)=\pm2\) on the corresponding set. Denote their sizes divided by H by \(B_{u,\pm}\). Then
\[
 \begin{array}{c|c|c}
 u &\text{both sizes}&\text{comparison}\\ \hline
 .0008&B_{u,\pm}\gg L^{.91}&
                  B_{u,+}/B_{u,-}=1+O(L^{-.0004})\\
 .335&B_{u,\pm}\gg L^{.27}&
                  |B_{u,+}-B_{u,-}|\ll L^{-.063}.
 \end{array}                                                     \tag{1}
\]
These are payments of the **unpeeled** divisor column itself. With m on the left, a positive row gives two units of the positive-part prime payment and a negative row gives two units of the negative-part prime payment. In particular the second pair can be removed from the signed comparison together with error \(O(H L^{-.063})\). The first pair has only relative balance. Neither pair is a strict net lower bound.

## 2. A unique pair of complementary divisors

Take CK §2 at \(\varepsilon=.004\) and let k be its fixed number of pools. Select the first pool whose starting logarithm \(2^i L^{\varepsilon/8}\) is at least \(8tL\), then the pools at steps \(+3,+6,\ldots,+3(k-1)\). These are admissible eventually: the starting logarithms are in
\([8tL,16\cdot 8^{k-1}tL)\), fixed multiples of \(L^{.0015}\), above \(L^{.0005}\) and well below the upper limit of CK. All the pools omit primes dividing N. Write a for a product of precisely one prime from each selected pool. Fix \(C_*=100\cdot8^k\), so \(\nu a<C_*t\) and every nonunit divisor of a has exponent at least \(8t\).

For either value of u put
\[
 \alpha=L^{-u},\quad \zeta=L^{-.0004},\quad Z=N^\zeta,\quad
 J_*=10 C_*,\quad M_*=2^{100000}J_*,
 \qquad R=\log(\alpha/(100 M_*t)).
\]
All constants here are fixed before N tends to infinity. In particular \(M_* t=o(\alpha)\), \(\alpha=o(\zeta)\). Choose:
* a prime p with \(1.1t<\nu p\le1.2t\);
* a squarefree b with j prime factors of exponents in \((M_*t,\alpha/100]\), with \(\nu b\le\alpha/2\), j odd and \(1.439R\le j\le1.441R\);
* a subset I of these j primes; write \(b_I\) for its product and \(s_I=\nu b_I\). Require \(|s_I-s_{I'}|>J_*t\) for every different subset \(I'\);
* a product \(Q=q_1q_2q_3\) of primes with
\[
 .030<\nu q_2\le.03004,\qquad .075<\nu q_3\le.07504,\qquad
              .45t<.5-s_I-\nu Q\le.50t.                            \tag{2}
\]
Thus \(.394<\nu q_1<.396\) eventually. All the listed primes are prime to N. The complete row is
\[
                 m=pabQv,\qquad P^-v>Z,\quad\mu^2(m)=1,
            \qquad n=N-m\text{ prime on the opposite half}.         \tag{3}
\]
At first count labeled rows with multiplicity. Exclude a collision, defined by
\[
   Q'\mid Q,\quad 1<Q'<Q,\quad w\mid v,\qquad
                   B/(pab)< Q'w\le B .                              \tag{4}
\]
For fixed \(p,a,b,Q\) the interval (2) selects at most one isolated I.

Pairing the terms with and without p in the **actual prefix** gives
\[
                 M_B(m)=\sum_{\substack{d\mid m/p\\B/p<d\le B}}\mu(d).
\]
On a collision-free row this sum has precisely the two terms
\[
                      d_1=Qb_I,\qquad d_2=ab_{I^c}v.                \tag{5}
\]
Indeed \(\nu d_1=.5-h,\ .45t<h\le.50t\), and
\(\nu d_2=.5+h-\nu p+O(\log L/L)\); both are strictly inside the stated band. The band and its image under \(d\mapsto(m/p)/d\) are contained in
\((.5-\nu p-o(t),.5+o(t))\) in exponent. Among divisors containing all of Q in this enlarged band, no nonunit factor of v can occur since \(\zeta\gg\alpha\); no other subset of b works by isolation and \(\nu a<C_*t\); and no nonunit part of a fits with I. Thus \(d_1\) is unique there. The complement argument gives uniqueness of \(d_2\) among those using none of Q in the original band. Every intermediate use is excluded by (4).

The prime p and the products a and b are recovered from the complete small part of m through Z. Of the two divisors in (5) just one omits all of a; removing its through-Z part gives Q and recovers I. Thus the retained rows have no multiplicity. Across the two choices of u the j ranges are disjoint since
\(1.441(.9985-.335)<1.439(.9985-.0008)\).
Write \(\epsilon_I=(-1)^{3+|I|}\). Since \(j\) is odd,
\[
              M_B(m)=\epsilon_I(1+(-1)^k\mu(v)).                    \tag{6}
\]
We retain the nonzero rows of each sign. The second factor will be evaluated on the full labeled family **before** removing collisions.

## 3. The real harmonic mass

Put \(\mathcal S=\sum_b b^{-1}\#\{I\text{ isolated}\}\) over the permitted b coprime to N. The two signs contribute exactly half each by subset complementation. With \(c=1.44\) put
\[
              s_-=c+1.439\log(2/c),\qquad s_+=c+1.441\log(2/c).
\]
Then
\[
                         e^{s_-R}\ll \mathcal S\ll e^{s_+R}.          \tag{7}
\]
Here is a discrete proof valid at the moving scales. On the eligible primes in the b interval, excluding divisors of N, take independent Poisson counts of means \(c/q\), marking each copy independently with probability \(1/2\) for membership in I. Uniformly on exponent subintervals \((a_1,a_2]\) contained in that range,
\[
    \sum_{\substack{a_1<\nu q\le a_2\\q\nmid N}}\frac1q
               =\log(a_2/a_1)+O_D(L^{-D})                            \tag{8}
\]
for every fixed D, by the ordinary prime number theorem with its classical error term, partial summation and \(O(L/N^{M_*t})\) for omitted primes. Indeed \(\log(N^t)=L^{.0015}\) eventually dominates every fixed power of \(\log L\). The same estimate applies to all other prime windows above \(N^t\).

The expected count is \(cR+o(1)\); the odd-count and range conditions have joint probability \(1/2+o(1)\) by the Poisson parity formula and Chebyshev. Repetitions have probability \(O(N^{-M_*t})\), while the total exponent condition fails with probability at most \(2c/100+o(1)\). Use logarithmic dyads \((B_i,2B_i]\) in exponent, \(B_i=2^i M_*t\), clipping at the top. Except with probability below .01, the cumulative counts through every such dyad are at most
\[
                1.442(i+1)\log 2+50000.
\]
In fact the exponential moment at .001 bounds the exception by
\((1+o(1))e^{-50}\sum_{i\ge0}2^{-(i+1)(.001442-c(e^{.001}-1))}<.01\).
To bound non-isolation on the good event, insert the largest differing atom of a competing subset in dyad i. In the other atoms through that dyad there are at most \(2^{1.442(i+1)\log2+50000}\) choices of the differing subset; signs of the changes are determined by the marks. For either mark of the inserted atom each choice forbids exponent length at most \(2J_*t\), hence by (8) Poisson mass at most \(2cJ_*t/B_i+O_D(L^{-D})\). The insertion bound follows by summing over the possible prime and using \(r\,\mathbb P(X=r)=(c/q)\mathbb P(X=r-1)\) for its count X. We need only the count bound on the remaining atoms to make this union bound. Since \(1.442\log2<1\), the resulting sum is at most
\[
        \frac{2cJ_*2^{50000}}{M_*}
            \sum_{i\ge0}2^{1.442(i+1)\log2-i}+o(1)<.01 ;
\]
the errors in (8) sum to \(o(1)\) by choosing D large. Thus all requirements hold with probability at least .4 eventually. The probability of any distinct marked configuration is \(e^{-cR+o(1)}(c/2)^j/b\). Summing proves (7).

For \(h=pabQ\) write \(\mathcal H_\pm\) for the sums of \(1/h\) over the labels of either sign in (2), with no v yet. Then
\[
              \mathcal H_\pm\asymp_k t\mathcal S,\qquad
   |\mathcal H_+-\mathcal H_-|\ll_k \alpha t\mathcal S .             \tag{9}
\]
Indeed the q1 interval has exponent length \(.05t\) in a fixed compact set bounded away from zero. Its reciprocal prime mass is comparable with t, and changing I to its complement moves the interval by at most \(\alpha\), changing that mass by \(O(\alpha t)\) by (8) and bounded derivative of the reciprocal density there. The p, a, q2 and q3 factors have positive bounded reciprocal masses by (8); the a mass tends to \((\log2)^k\).

## 4. The unsigned supply and the cost of a collision

All estimates of this section are unconditional. For a sign let \(\mathcal N_\pm\) count (3) including collisions and multiplicity. Then
\[
 \frac{\mathcal N_\pm}H
       =(1+O(1/L))\frac{e^{-\gamma_E}}\zeta\mathcal H_\pm
                     +O_D(L^{-D}),\qquad
 \frac{\#\{\text{collisions of either sign}\}}H
                   \ll_k \frac{\alpha}{\zeta}\frac{t\mathcal S}\zeta.    \tag{10}
\]
A collision in (10) counts only the number of labeled rows to discard; we allow overcounting the witnesses.

First count n in its half at moduli \(he\), \(h=pabQ\), where e is a squarefree product of primes through Z outside N. For prime n, the cases \(n\mid N\) cost at most \(O(\omega(N)N^{o(1)})\) even with fixed divisor powers. Otherwise \((N,m)=1\). The restriction to squarefree m can temporarily be omitted when \(P^-v>Z\); any discrepancy lies on multiples of squares of primes \(>Z\), of count \(O(N/Z)\). Cauchy and the elementary moments \(\sum_{r\le N}\tau(r)^j\ll_j NL^{2^j-1}\) make this a negligible error even with the label multiplicities. Before counting there is at most one I for a given h, since h itself identifies all its prime groups. In particular the number of labels on m is at most \(\tau(m)\).

Use the ordinary alternating upper and lower Bonferroni sums for \(P^-v>Z\) with the two consecutive orders immediately below \(10^{-5}/\zeta\). Thus \(e\le N^{.00001}\); the modulus is the **product** \(he\) even for \(p\mid e\). Use [Maynard III, Theorem 1.2, p. 3](https://arxiv.org/pdf/2006.08250#page=3) at the two endpoints x of the n interval. They lie between \(N/L^8-O(1)\) and N, so each \(x=N^{1+o(1)}\). Take its three upper bounds
\[
             x^{.3951},\quad x^{.0301},\quad x^{.0751},
             \qquad \delta'= .0003 .
\]
The factors are \(pabq_1e,q_2,q_3\) respectively. The first exponent is at most \(.395+.00001+o(1)\) in base N. The numerical constraints are
\[
 .012<.0301<.0479,\qquad
               .0735<.0751<.08074 .
\]
Use the class N on every modulus, including the common class on the first two factors. These checks apply to both signs. The number of instances at a fixed triple is at most a fixed power of \(\tau(he)\): choose e and use uniqueness of the label on h. To absorb this weight one may apply Cauchy in the discrepancy using the theorem with an arbitrarily large log saving for the unweighted absolute sum. The remaining sum with squared weight and the trivial bound \(O(N\tau(q)/q)\), \(q=he\), is \(O(NL^{O(1)})\) by the divisor bound for the number of factorizations into three factors, and elementary divisor moments. This proves an \(O_D(NL^{-D})\) discrepancy after weighting. Prime endpoints on a half-open boundary are handled by moving the counting endpoint by one.

The predicted term per h is the number of primes in the n interval times
\[
       \frac1{\varphi(h)}\prod_{\substack{\ell\le Z\\\ell\nmid N}}
                   (1-\beta_h(\ell)),\qquad
     \beta_h(\ell)=
      \begin{cases}1/\ell&\ell\mid h,\\1/(\ell-1)&\ell\nmid h.\end{cases}
\]
The indicated rates follow by dividing \(\varphi(h)\) by \(\varphi(h\ell)\). The factorial error from Bonferroni, even relative to the product, is \(O_D(L^{-D})\) for every fixed D: the sum of rates is \(O(\log L)\), while the orders are \(\asymp L^{.0004}\). All primes in h exceed \(N^t\), so the displayed expression equals
\[
          (1+O_D(L^{-D}))\,\frac{\mathfrak S(N)e^{-\gamma_E}}
                                                {h\zeta L},
        \qquad \mathfrak S(N)=2HL^2/N ,
\]
by prime number theorem Mertens estimates, with omitted singular tails \(O(1/Z+L/Z)\). Indeed the distinct primes of h change the rates and \(h/\varphi(h)\) by \(O(L/N^t)\) in relative terms. The n interval contains \((1+O(1/L))N/(2L)\) primes by the prime number theorem. This proves the first estimate of (10), allowing D to be increased in preliminary errors in view of (7).

For the second estimate fix a nonempty proper portion \(Q'\) as in (4). Its exponent is at least .030 and at most \(.5-.030\). Hence, eventually,
\[
               .029<\nu w<.471,\qquad \nu(hw)<.972 .
\]
The interval for \(\nu w\) has length \(\nu(pab)<\alpha\). The reciprocal sum there over \(P^-w>Z\) is \(O(\alpha/\zeta)\), by the one-root upper sieve on dyads. For each such w with \((hw,N)=1\), put \(v=wj\!'\). Sieve \(j\!'\le N/(hw)\) through Z and \(N-hwj\!'\) through \(N^{.0001}\); the number of choices is
\[
                            \ll H/(\zeta hw).                        \tag{11}
\]
Here and in the one-root estimate, the elementary large sieve for excluded residue classes gives the interval length plus \(N^{.01}\), divided by
\(\sum_{d\le N^{.005}}\mu^2(d)\prod_{\ell\mid d}\omega_\ell/(\ell-\omega_\ell)\)
where \(\omega_\ell\) is the number of forbidden classes (zero beyond the sieving limit). This denominator is at least half of its Euler product: under the product law the mean log divisor is \(\sum\omega_\ell\log\ell/\ell\le (.0002+o(1))L\). All lengths used here can be taken above \(N^{.02}\), extending the two endpoint dyads as necessary. In (11) there are two roots through Z except where they coincide on N or the prime divides hw; above Z there is just the prime root unless the prime divides hw. The losses at primes of hw are \(1+O(L/N^t)\). Mertens gives the upper bound \(O(\mathfrak S(N)/(\zeta L^2))\) on the survival product. This also explains the single factor \(\zeta^{-1}\) in (11). Summing over w, then h by (9), and over the six possible proper nonunit parts gives (10). In particular there is **no** cost for every divisor of b separately at this step.

## 5. Parity on exactly the same labeled family

We prove under the stated GRH and CK input that for either sign the sum in (3) **before** collision removal satisfies
\[
                   \sum_{\text{labeled rows}}\mu(v)
                                                   \ll_k N L^{-10}.   \tag{12}
\]
The first variable in CK's Type II estimate must be a complete dyad; we give the details to identify where that matters.

Let \(q=p b Q v\), so \(m=a q\). Define \(E(q)\) by summing \(\mu(v)\) over the indicated factorizations of q, imposing the specified sign of I, \(P^-v>Z,\ \mu^2(q)=1\) and the indicated coprimality of \(p b Q\) with N. The integer v is not required to be prime. For fixed q the through-Z part identifies p and b, a divisor Q above these slots identifies all its three factors by size, and (2) fixes I if present. Therefore \(|E(q)|\le\tau(q)\). The primes of a belong to none of these ranges; all are below Z and absent from q. **No restriction on q depends on the particular choice of a.** In particular the collision condition and the actual value of the second divisor in (5) have not been imposed. The row weight is thus
\[
          F(m)=\sum_{\substack{a q=m\\ a\text{ from the chosen pools}}} E(q).
\]
In fact a is unique whenever the summand is nonzero; a fixed divisor-power majorant suffices below.

Use CK §5's exact decomposition of the primality test on n. To recall it, put
\(z=\lfloor\exp(L^{1/2-\varepsilon/16})\rfloor\),
\(Y_0=2^{\lceil(\log_2 N)/50\rceil}\), and write a Möbius index uniquely as \(b' x\), \(P^+b'\le z,\ P^-x>z\). Split \(\mu=\mu_s+\mu_b\) according as \(x\le Y_0\) or not. Then
\[
 \Lambda=\Lambda_{\le Y_0}+\mu_s*\log-
         \mu_s*1*\Lambda_{\le Y_0}+\mu_b*1*\Lambda_{>Y_0}.
\]
Replace prime by \(1_{(n,N)=1}\Lambda(n)/\log n\) on the prescribed half. Prime powers and divisors of N give a negligible error, and the first term vanishes. Discard \(b'>N^{.0001}\) as in CK §5: the count with such a smooth divisor is \(O(NL^{O(1)}\exp(-.0001 L/\log z))\) by Rankin with exponent \(1/\log z\). All discarded terms, after any of these openings, are bounded on a row by fixed powers of the two divisor counts and of L. Thus Cauchy and divisor moments suffice for any fixed logarithmic saving.

For the last term use the whole dyads \(x\sim U,\ y\sim W\) above \(Y_0\) in \(n=xy\). The coefficients are exactly
\[
 \alpha_0(x)=\mu(x)1_{(x,N)=1}1_{P^-x>z},\qquad
 \beta(y)=1_{(y,N)=1}
   \sum_{\substack{b' u r=y,\ P^+b'\le z\\ b'\le N^{.0001},\ r>Y_0}}
                          \mu(b')\Lambda(r).
\]
Here \(U,W\ge N^{1/50}\) and \(N/(4L^8)\le UW\le N\) whenever the dyads meet the chosen half. Truncate \(\beta\) at \(L^{2000}\) as in CK §5: since \(|\beta|\le L\tau(y)^2\), the discarded rows have \(\tau(n)>L^{999}\); the bound on \(\sum_{xy=n}|\beta(y)|\) is \(L\tau(n)^3\) and \(|F(m)|\le\tau(m)^2\). The cost is at most \(L^{-998}\sum_n\tau(n)^4\tau(N-n)^2\ll NL^{-850}\). The n interval is just an m interval. Use CK (4) on \(N-xy=a q>0\), with the interval restriction on \(a q\) imposed by the half-integer Perron integral of CK §3. Its length in absolute coefficient mass is \(O(L)\), with height \(N^{40}\); it assigns a factor of modulus at most one separately to each chosen pool prime and to q, and the resulting q coefficient is bounded by \(\tau(q)\). Sum the \(O(L)\) weights partitioning a and \(O(L^2)\) dyads. CK (4) saves over 4900 log powers before these factors. Partial summation inserts \(1/\log n\); no cut or twist of the first dyad has been used.

For either remaining Type I term, the support on n has the shape \(n=u j\) with \(u\le N^{.0402}\), a fixed log-power times divisor-power coefficient on u, and a free integer j. The possible logarithm is \(\log j=\log n-\log u\). Retain \((u,N)=1\). We may omit \((j,N)=1\): in any exception \(N,n,m\) share a prime \(>N^t\), of total count \(O(NL/N^t)\) even before the original moment estimate for weights. At \(h=pabQ\) fixed, the condition \(u\mid N-hv\) is impossible unless \((u,h)=1\); then v lies in one reduced class modulo u. We may drop the requirement \((h,v)=1\) from \(\mu^2(m)\) here, since \(v\) is Z-rough and a common prime gives a square above Z. The other squarefreeness conditions are already present through \(\mu(v)\) and the grouping of h.

Use the exact identity
\[
         \mu(v)1_{P^-v>Z}=\sum_{\substack{d w=v\\P^+d\le Z}}\mu(w).
\]
The cost of \(d>N^{.01}\) on the full line is negligible by the same smooth-divisor estimate as above, now \(NL^{O(1)}\exp(-.01/\zeta)\), before Cauchy with the moments. This applies to the divisor of m, not to a proposed random model of v. For the rest, \((d,u)=1\) is necessary, and w lies in one reduced progression of modulus u. Uniformly in that progression and the relevant intervals, [Ye, Theorem 1.1](https://arxiv.org/pdf/1406.7326#page=4) under Dirichlet GRH bounds the sum of \(\mu(w)\) by \(N^{.251+o(1)}\), since \(w\le N/h\le N^{.501}\). The elementary small-endpoint bound suffices as well. The free factors of \(\log n\) or \(1/\log n\) are inserted by partial summation. There are at most \(N^{.501}\) distinct h, each identifying its labels, at most \(N^{.01}\) values of d and \(N^{.0402}\) choices of u with coefficients \(N^{o(1)}\). This supplies a power saving for the remaining Type I sum and proves (12).

## 6. What survives

By (6), retaining the nonzero rows before discarding collisions selects exactly the weight \((1+(-1)^k\mu(v))/2\) on the squarefree set. Hence (9)–(12) and the actual uniqueness after (4) give
\[
 B_{u,\pm}
     =(1+O(1/L))\frac{e^{-\gamma_E}}{2\zeta}\mathcal H_\pm
           + O_k\left(\frac\alpha\zeta\,\frac{t\mathcal S}\zeta+L^{-7}\right).
\]
In particular \(B_{u,\pm}\asymp_k t\mathcal S/\zeta\) and their difference is at most \(O_k((\alpha/\zeta)t\mathcal S/\zeta+L^{-7})\). With the exponents of (7), the lower exponent of L for the two sizes is
\(s_-(.9985-u)-.9981\), respectively above .91021 and .27098. For \(u=.335\) the upper exponent on the difference is
\(s_+(.9985-.335)-.9981-.335+.0004<-.06317\). This proves (1).

At the moving threshold let \(E=M_B\mu^2 1_{P^->N^t}\) on m and \(V=E-P-S_B\), where \(S_B\) indicates the products of two distinct primes above B. On the left define \(p=[V_-,P]/H,\ l=[V_+,P]/H\), with the two nonnegative magnitudes of V and the prescribed orientation. The exact identity is
\[
           p-l=-[E,P]/H+[P,P]/H+[S_B,P]/H .
\]
The last term is \(o(1)\) by marking the smaller prime in \((B,\sqrt N]\) and upper-sieving the remaining factor and the prime opposite it. The middle term is not assumed positive. Formula (1) gives large individual true payments to both accounts and a small **signed** subtotal only on the specified second pair. It does not estimate the full net comparison.
