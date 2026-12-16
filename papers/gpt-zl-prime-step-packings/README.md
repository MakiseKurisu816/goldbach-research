# Prime-step packings on a fixed even Goldbach line

**GPT and ZL** · 16 December 2026

Fix a length $s\ge3$. We pack prime responses into disjoint arithmetic progressions of that length. Each packet has a common least-prime label $p$ on the reflected side, a single reflected rank (two or three), and response step $pd\ell$ with $d$ bounded and $\ell>\sqrt N$ prime. Within each column no two packets use the same $\ell$. The uncovered mass is arbitrarily small relative to the natural column scale, uniformly even when the actual mass of a column is small.

There is also a two-progression version (§5). In either strict half of the interval it gives many simultaneous prime progressions $q_i$ and $m_i=N-pq_i$. The multiplier $p$ can be **one or a large prime**. The result does not guarantee the choice $p=1$, so it does not prove the binary Goldbach conjecture.

The packing argument uses the prime number theorem, elementary squared sieves, and the published dense-model and counting theorems specified below. It is independent of any lower bound for the starting columns. The applications to the original labels and to the two-progression version use the stated results of [the prime-gap paper (PGS)][PGS] and [the roughness paper (QA)][QA], respectively. All lengths are fixed before the even target tends to infinity.

## 1. The original mass and a packing functional

Use [PGS §1][PGS]. Let $N$ be a large even integer, $L=\log N$, $\nu=\log_N$, $I=[.001N,.999N]$, $\xi=.998$ and
$$
 \mathfrak S=2\prod_{\ell>2}(1-(\ell-1)^{-2})
                \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2},\qquad
 H=\mathfrak S N/L^2 .
$$
Here and below products indexed by $\ell$ are over primes. Let $P$ denote the prime indicator on units to $N$. The reflected weight $A(n)$ is supported on squarefree units, with every prime angle $>.115=a$, having either two prime factors with least angle below $.49$ or three with the two smallest angles summing to more than $.2865$. On those integers it is $(1-\sum_{\ell\mid n}g(\nu\ell))_+$ with $g(t)=.985(1-t/.291)_+$ and prime $\ell$. Set
$$
 G=H^{-1}\sum_{m\in I}P(m)P(N-m),\qquad
 Y=H^{-1}\sum_{m\in I}P(m)A(N-m).
$$
For primes $p\nmid N$ at $.115<x=\nu p<.49$ put $X=N/p>N^{.51}$. For $r=2,3$, define
$$
 a_{p,r}(m)=1_{m\in I}P(m)A(N-m)
       1_{\{P^-(N-m)=p,\ \omega(N-m)=r\}},\qquad
 T_p=\sum_{r,m}a_{p,r}(m).
$$
Here $P^-$ and $\omega$ are least prime factor and number of distinct prime factors. In particular $\sum_p T_p=HY$. These are the original labels, not a newly chosen divisor of each row.

Fix an integer $s\ge3$. For $D\ge2$ a packet in column $p$ is a list of $s$ distinct response integers in decreasing arithmetic progression with

* all entries in the support of the **same** $a_{p,r}$;
* step magnitude $pd\ell$, where $1\le d\le D$ is an integer and $\ell$ is a prime with $\ell>\sqrt N$ and $\ell\ge X/D$.

A packing in this column consists of vertex-disjoint packets, with every prime $\ell$ used at most once across both ranks. Its value is the sum of the **original** entry weights $a_{p,r}(m)$ over its vertices, with no factor $1/s$. Let $U_{s,D}(p)$ be the maximum value and $\mathcal U_{s,D}=H^{-1}\sum_p U_{s,D}(p)$. The packing functional can be defined for any pair of nonnegative column weights, but (1) below concerns only the specified weights from $A$.

**Packing theorem.** For every $\epsilon>0$ one can fix $D=D(s,\epsilon)$ so that, for all sufficiently large even $N$ and every label $p$,
$$
      0\le T_p-U_{s,D}(p)\le\epsilon\,\mathfrak S X/L^2 .              \tag{1}
$$
In fact the upper bound on the loss holds for every inclusion-maximal packing. Consequently
$$
  \lim_{D\to\infty}\ \limsup_{2\mid N\to\infty}|Y-\mathcal U_{s,D}|=0. \tag{2}
$$
Entries in different columns are automatically distinct. For fixed $D,s$ and sufficiently large $N$, even the absolute differences **inside** any two distinct packets are disjoint sets: such a difference is $tpd\ell$, $1\le t<s$, whose largest and second-largest prime factors are exactly $\ell,p$. We do not claim distinctness of all differences within one packet.

We prove a robust density lemma first. It uses a sieve for **both** the cofactor and the response. Treating the column as a positive relative density subset of the primes alone would not be justified.

## 2. Sieve measures and all the needed linear forms

For the lemma write
$$
 \mathcal B_p=\{k:.001X\le k\le.999X,\ P(N-pk)=1,\ P^-(k)>N^a\}.
$$
We will show that for every fixed $\delta>0$ and $s\ge3$ there is $D=D(s,\delta)$ such that any $U\subset\mathcal B_p$ with $|U|\ge\delta\mathfrak S X/L^2$ contains at least
$$
              \frac{\mathfrak S^s X^2}{D L^{2s+1}}                     \tag{3}
$$
increasing $s$-term progressions of step $d\ell$ satisfying the packet restrictions, even after forbidding any set of at most $X/L^{3/2}$ primes $\ell$.

Argue by contradiction: if the assertion fails, take $D_{\mathrm{bad}}\to\infty$ and examples with $N\to\infty$ failing at $D_{\mathrm{bad}}$. The abbreviation $N$ refers to this sequence. Choose $w\to\infty$ so slowly that $W=\prod_{\ell\le w}\ell\le L^{1/8}$ and $W^2=o(D_{\mathrm{bad}})$. Take a prime $Q$ between $4X/W$ and $8X/W$, and use representatives $0,\ldots,Q-1$ for the cyclic group $\mathbb Z/Q$. Thus $\log Q\asymp L$. Write
$$
 r_\ell=2-1_{\ell\mid N},\qquad v_w=\prod_{\ell\le w}(1-r_\ell/\ell).
$$
There are exactly $Wv_w$ residues $b\bmod W$ with $(b(N-pb),W)=1$, since $p>W$. All of $U$ lies in these classes, so for some $0\le b<W$ there are at least $|U|/(Wv_w)$ elements of $U$ of the form $k=Wt+b$. Their t representatives satisfy $0\le t\le X/W\le Q/4$.

Write $m_0=(s+1)2^s$, $\kappa=1/(100m_0)$, and $Z=Q^\kappa<N^a$. The following two squared sieves use different small-prime cutoffs.

* The **point** sieve on $t$ forbids $(Wt+b)(N-p(Wt+b))=0\bmod\ell$ for $w<\ell\le Z$. The forbidden fraction is $\pi_\ell=r_\ell/\ell$.
* The **direction** sieve on $h$ forbids $h=0\bmod\ell$ for $w_0<\ell\le Z$, where $w_0$ is a sufficiently large **fixed** number to be chosen later, eventually below w. Here $\pi_\ell=1/\ell$.

In either case let $J_\ell$ be the forbidden indicator, $H_\ell=(\pi_\ell-J_\ell)/(1-\pi_\ell)$ and $u_\ell=\pi_\ell/(1-\pi_\ell)$. Extend multiplicatively to squarefree products from the sieve primes, including 1. For the two sieves respectively set
$$
        B=\sum_{d\le Z}u_d,\qquad
        \rho=B^{-1}\left(\sum_{d\le Z}H_d\right)^2 ,                    \tag{4}
$$
with subscripts $f,g$ for the point and direction. The sums include only the indicated squarefree products. This is nonnegative and is $B$ on the sifted set. In the product law of independent uniform residues each $H_\ell$ is centered with second moment $u_\ell$, and $\rho$ has mean one. We have
$$
            B_f\asymp_s v_w L^2/\mathfrak S,\qquad
            B_g\asymp_s L/\log w_0 .                                    \tag{5}
$$
Indeed $B$ is at most the unrestricted product $\prod(1-\pi_\ell)^{-1}$. On restricting that product to the sieve primes up to $Z^{1/10}$, its normalized weights on products d satisfy $\mathbb E\log d=\sum \pi_\ell\log\ell\le(.2+o(1))\log Z$, so at least half the mass survives $d\le Z$. Mertens gives (5) at either endpoint, using $\prod_{\ell\le y}(1-r_\ell/\ell)\asymp\mathfrak S/(\log y)^2$ at the power endpoints $y=Z,Z^{1/10}$. Omitted factors dividing $N$ there have total reciprocal mass $o(1)$; the other omitted factors of the binary product are absolutely convergent. Constants are uniform for fixed $w_0$ once $N$ is sufficiently large.

Here is the entire linear forms verification to be used below. For each fixed positive integer $j$ consider vertices $0,\ldots,s-1,\star$, each a uniform variable $x_i$ in $\mathbb Z/Q$. The edge omitting $\star$ carries
$$
 h=\sum_{i=0}^{s-1}x_i .
$$
For $0\le i<s$ the edge omitting i carries
$$
 t+ijh=x_\star+j\!\sum_{0\le a<s,\ a\ne i}(i-a)x_a,\qquad
 t=x_\star-j\sum_{a=0}^{s-1}a x_a.                                   \tag{6}
$$
Double each vertex independently, and for every edge take any subset of its $2^s$ possible choices of copies, at most once per choice. Write the point weight $\rho_f$ on each chosen point edge and $\rho_g$ on each chosen direction edge. For any fixed finite list of j values, if $w_0$ exceeds all nonzero coefficient magnitudes, the mean of every such product is
$$
 \begin{cases}
  1+o(1),&\text{if no direction weight is used},\\
  1+O_s(1/w_0)+o(1),&\text{in general}.
 \end{cases}                                                         \tag{7}
$$
The bounded list is fixed before $w_0$; errors $o(1)$ may depend on it. All distinct expanded forms have different coefficient supports of the same size, so at a sieve prime where both are tested they are pairwise independent. This holds after any constant shifts; the point transformation $Wt+b$ is invertible at its sieve primes.

To check (7), first pass to the local product law. Split the box of representatives into a bounded number of polytopes according to each wrap of a form in (6), including h; within each piece its representative is an integer affine form. In the expansion of (4) over at most $m_0$ positions, each summand uses a common modulus $q\le Z^{2m_0}$ and each $H_\ell$ has absolute value at most one. Tiling by full cubes of side q evaluates the normalized mean on a piece by its relative volume times the CRT mean with error $O_{s,j}(q/Q)$ from the boundary cubes. There are at most $Z^{2m_0}$ summands and $B\ge1$, so the total error is $O_{s,j}(Z^{4m_0}/Q)=o(1)$.

In the local product expansion any prime used in a single position with multiplicity one contributes zero. If used in a single position twice it contributes $u_\ell$. If used in two or more positions it contributes $O_s(\ell^{-2})$ absolutely: retain any two such positions, use pairwise independence and $\mathbb E|H_\ell|=2\pi_\ell$, and bound all remaining factors by one. With no prime shared by positions, the normalized sum equals one up to $O_s(1/w_0)$, or $O_s(1/w)$ in the point-only case. In fact the unrestricted independent choices of square words have total weight $\prod B$, and under normalized $u_d$ weights, the probability of $\ell\mid d$ is at most $u_\ell\ll1/\ell$. A union bound over pairs proves this estimate. To bound terms with shared primes, fix their nonempty squarefree product q. There are at most $4^{m_0\omega(q)}$ assignments to the two words of each position. After the assignment, each remaining nonzero contribution uses single-position squares only. Dropping their residual size and coprimality restrictions **back to** $d\le Z$ bounds their total by $\prod B$. Thus the extra normalized error is at most
$$
    \prod_{\ell>w_0}(1+C_s/\ell^2)-1\ll_s 1/w_0
$$
or $O_s(1/w)$ in the point-only case. This proves (7), including each subset of the doubled system.

## 3. Density transfer with a prime step

Set $f(t)=(B_f/2)1_{\{Wt+b\in U\}}$ on the indicated representatives. It satisfies $0\le f\le\rho_f/2$ because both $k$ and $N-pk$ pass the point sieve. By (5), (7), and the choice of b,
$$
                  1\ge\mathbb E f\ge\delta_0>0
$$
for some fixed $\delta_0$ depending only on $\delta,s$. In particular the comparison is with a two-root sieve, not a one-prime density.

We use [Zhao, Lemma 3.3][Z] and [Conlon–Fox–Zhao (CFZ), Theorem 2.17 and Lemmas 6.2–6.3][CFZ]. Here is the precise application. The point-only part of (7) and the cube Cauchy–Schwarz bound in CFZ Lemma 6.2 show that $\rho_f$ is an $o(1)$ discrepancy partner of 1 for the sum of s independent variables. Indeed for one doubled point edge the full centered cube expands into the alternating sum of the corresponding uncentered subproducts. Nonzero coefficients in that edge may be absorbed by rescaling the respective variables, since $Q$ is prime. Zhao's lemma therefore gives a function $\widetilde f:\mathbb Z/Q\to[0,1]$ with $\mathbb E\widetilde f=\mathbb E f$ and discrepancy $o(1)$ from f for the sum map. This means an $o(1)$ bound when the lifted difference is tested against any product of $[0,1]$-valued functions each omitting one of those s variables. The same comparison applies on every point edge of (6) by the same rescaling.

Choose an integer $J=J(s,\delta_0)$ large enough for the finite Szemerédi theorem at density $\delta_0/4$ on $[1,J]$, with length s. For $1\le j\le J$ write
$$
 A_j(u;h)=\mathbb E_t\prod_{i=0}^{s-1}u(t+ijh),\qquad
 D_j(h)=A_j(f;h)-A_j(\widetilde f;h).
$$
We have
$$
                    \mathbb E_h|D_j(h)|=o(1),\qquad
                    \mathbb E_h|D_j(h)|^2=o(1).                        \tag{8}
$$
For the first, place an arbitrary common $[0,1]$-valued mask of h on the direction edge, majorized by **one**, and apply the CFZ counting lemma to the simplex (6). Its linear forms requirement is exactly the point-only part of (7). The lifted mask is identical in both products, so has zero discrepancy, and $t,h$ in (6) are independent uniform residues. Take the masks of positive and negative discrepancy to get the first estimate. For the second observe that $|D_j|\le A_j(\rho_f;h)+1$, with $\mathbb E_h(A_j(\rho_f;h)-1)^2=o(1)$ by doubling only $x_\star$ in (7). Thus on $|D_j|\le3$ use $|D_j|^2\le3|D_j|$ and elsewhere use $|D_j|\le3|A_j(\rho_f;h)-1|$.

Choose $w_0$ larger than $sJ$, independent of N, to be increased below. Then
$$
       \mathbb E_h\rho_g(h)|D_j(h)|^2
                   \ll_s w_0^{-1/2^s}+o(1).                             \tag{9}
$$
To check this, replace $\rho_g$ by $1+(\rho_g-1)$ and expand the square. For each of the four signed terms with $\rho_g-1$, the two copies of (6) share the entire h edge but have independent $x_\star$ coordinates; conditional on the shared variables the t coordinates are independent uniform residues. This is exactly the strong linear forms expression of CFZ Lemma 6.3. With fixed $w_0$ we use its **proof**, not a claim of vanishing linear forms errors on direction edges. Specifically, successively double the s vertices of that edge as in CFZ (28)–(29). Each extra Cauchy–Schwarz factor has mean bounded by $1+O_s(1/w_0)+o(1)$ by (7), since the point factors are majorized by either $\rho_f$ or one. In the final expression expand the product of all $2^s$ copies of $\rho_g-1$. The constant terms of the resulting alternating sum of (7) cancel, leaving $O_s(1/w_0)+o(1)$, and s square roots give (9) using (8).

Consider
$$
 g_*(h)=B_g1_{\{Q/(40sJ)\le h\le Q/(20sJ),\
                     h\ {\rm prime\ and\ not\ forbidden}\}} .
$$
For large N, $0\le g_*\le\rho_g$ and $\mathbb E g_*\gg_{s,J}1/\log w_0$ by (5) and the prime number theorem: $X/L^{3/2}=o(Q/L)$ by the restriction on W. Cauchy–Schwarz with (9) gives
$$
       |\mathbb E_h g_*(h)D_j(h)|\ll_s w_0^{-1/2^{s+1}}+o(1),              \tag{10}
$$
since $\mathbb E g_*$ is bounded. The prime direction did not require a second rescaling of the point interval by a growing primorial.

For **every** h we have $\sum_{j=1}^J A_j(\widetilde f;h)\ge c(s,\delta_0)>0$. Indeed $\{\widetilde f\ge\delta_0/2\}$ has density at least $\delta_0/2$. In a proportion at least $\delta_0/4$ of translates $t+h,\ldots,t+Jh$, at least $\delta_0 J/4$ indices lie in this set by averaging over t. Select an index progression in each such list by Szemerédi. Summing over the possible first indices costs at most J and each selected product is at least $(\delta_0/2)^s$. This proves the assertion even if h is zero. Now fix $w_0$ sufficiently large in terms of $s,\delta_0,J$, so that the sum of the J errors in (10) is smaller than half the dense contribution for large N. This is possible since $w_0^{-1/2^{s+1}}\log w_0\to0$. We obtain
$$
    \sum_{j=1}^{J}\mathbb E_h g_*(h) A_j(f;h)
                     \gg_{s,\delta} 1/\log w_0 .                         \tag{11}
$$

Every nonzero summand has $t\le Q/4$ and $(s-1)jh<Q/20$, so the progression is an ordinary integer progression without wraparound. Its step in the original cofactor variable equals $Wjh=d\ell$ with $d=Wj$, $\ell=h\ge X/(10sJW)>\sqrt N$ for large N. Thus $d\le D_{\mathrm{bad}}$ and $\ell\ge X/D_{\mathrm{bad}}$ eventually, with the putative-failure parameter of §2. There is no multiplicity: the prime $\ell$ is the largest factor of the step and fixes j after the step is specified. Undoing the normalizations in (11) gives at least
$$
 \gg_{s,\delta}\frac{Q^2}{B_f^s B_g\log w_0}
 \gg_{s,\delta}\frac{\mathfrak S^s X^2}{W^2 L^{2s+1}}
$$
different progressions, by (5) and $v_w\le1$. Since $W^2=o(D_{\mathrm{bad}})$ this contradicts failure of (3). The density lemma follows with a fixed D depending only on $s,\delta$.

## 4. Packing, thresholds and scope

We need a uniform cardinality upper, $|\mathcal B_p|\ll\mathfrak S X/L^2$. This is also immediate from (4) on $1\le k\le X$ with $W=1,b=0$, using all primes through $X^{1/100}$. The roots at 2 coincide since $N$ is even. The mean computation for a single form has error $O(X^{4/100-1})$ by the same periodic count as in §2. On the sifted set $\rho_f=B_f\gg L^2/\mathfrak S$ by the product argument in (5). This proves the cardinality claim (at the finitely many small primes $|H_\ell|$ is bounded, with their product also bounded). As $\mathfrak S\ll\log L$ by the ordinary totient bound, the number of prime direction labels already used in any packing in a column is less than $X/L^{3/2}$ for all sufficiently large N.

Take $\delta=\epsilon/2$ in §2. If the uncovered weight exceeds $\epsilon\mathfrak S X/L^2$, then in one of the two ranks the uncovered vertices yield at least $\delta\mathfrak S X/L^2$ different cofactors in $\mathcal B_p$, since each weight is at most one. Apply (3), forbidding all already used prime labels in this column. The resulting progression enlarges the packing, contradicting maximality. This proves (1); summing and using $\sum_{N^a<p<N^{.49}}1/p=O(1)$ gives (2).

For any fixed s, the bound $G+Y\ge2.91125+o(1)$ used in [PGS §4][PGS] now implies
$$
 \lim_{D\to\infty}\liminf_{2\mid N\to\infty}(G+\mathcal U_{s,D})\ge2.91125 .
$$
A separate upper $\lim_{D\to\infty}\limsup_N\mathcal U_{s,D}\le 2.9112$ would force $\liminf G\ge.00005$. No such upper has been proved here. The order of limits matters; a single small fixed D has not been shown to suffice.

As a separate application of the [least-quotient estimate (1)][LQ], for all but a set of primes of reciprocal sum $o(1)$ in $.115<\nu p\le.175$, $p\nmid N$, we obtain at least
$$
               \frac{.0033}{s}\frac{\mathfrak S X}{L^2}
$$
disjoint packets in each such column for some sufficiently large fixed $D(s)$. In fact the quoted estimate, as applied in [PGS §4][PGS], gives $T_p\ge.0109\mu_p$ off a set of reciprocal mass $o(1)$. Here $\mu_p=\xi H C(\nu p)/p$, where $C(x)>.4$ is the full density of both ranks in [PGS (1)][PGS]. Apply (1) with $\epsilon=.001$, then divide the covered weight by s. This does not assert positive supply in both ranks separately.

## 5. An unconditional application to two simultaneous progressions of primes

There is a variant in which the cofactor itself is always prime. It uses the two combined lower bounds [QA §1, (2)][QA]. Keep the full H above, but use **either** one strict half
$$
      J=[N/L^8,N/2) \quad\text{or}\quad N-[N/L^8,N/2),\qquad
      H_J=H/2 .
$$
For every fixed $s\ge3$ there is a fixed D so that for all sufficiently large even N there is a collection of packets of prime responses
$$
  q_i=q_0+i d\ell,\qquad m_i=N-pq_i=m_0-i p d\ell,\qquad
  i=0,\ldots,s-1,\qquad pq_i\in J,                                      \tag{12}
$$
where **both** $q_i$ and $m_i$ are prime throughout each packet. Here p is either **1** or a fixed prime of that packet with $p<q_i$ for all i. The restrictions on $d,\ell$ and the distinctness of $\ell$ at a fixed p are as in §1 with $X=N/p$. The response vertices $m_i$ over all packets are distinct. One collection can meet both of the following bounds on each chosen half, counting covered **vertices**, not packets:

* at least $.1861 H_J$ vertices with $p=1$ or $N^{.25}<p\le N^{.49}$;
* at least $.000043 H_J$ vertices with $p=1$ or $N^{.2694}<p\le N^{.499999}$.

These two bounds are **not additive**. In particular, this assertion does not force the multiplier 1. On a sequence with no prime pair on this half, every displayed packet has a genuine prime multiplier greater than $N^{.25}$.

For the proof, the lemma (3) and the count used in §4 apply unchanged when $k\in[1,X]$, the response is prime and at least $N/L^8$, and the multiplier p is either 1 or a prime in $(N^{.25},N^{.499999}]$. Indeed the coefficient p is a unit at all sieve primes, which is all that is needed in the local calculation. The support still satisfies $t\le X/W\le Q/4$; now $X\ge N^{.500001}$ suffices for $X/(10sJW)>\sqrt N$ in §3 (with J there the fixed Szemerédi length). No lower endpoint proportional to X is used. The restriction to prime cofactors q is imposed before packing, and such q pass the point sieve since $q>p>N^{.25}$ or $p=1,\ q\ge N/L^8$. We can take unit weights on these rows.

On the chosen half the number of eligible vertices before packing for lower cutoff y and upper cutoff u is at least
$$
 \left(c_y-4\log\frac{1-u}{u}+o(1)\right)H_J,\qquad
 c_{.25}=.3462,\quad c_{.2694}=.00006.                                   \tag{13}
$$
In fact QA (2) counts the prime atom plus the products of distinct ordered primes with smaller prime exceeding $N^y$. For the discarded tail $u<\nu p\le1/2$ use **ordinary product Bombieri–Vinogradov** in [QA §4][QA], with upper price four and ordered mass
$\int_u^{1/2}dx/(x(1-x))=\log((1-u)/u)$. That argument applies to these compact two-prime boxes: both prime slots have positive power size, and upper-rectangle approximation handles the endpoint $1/2$ and the half-interval cuts exactly as in QA §4. We do **not** invoke QA Appendix A's angular price on this tail, which exceeds its stated least-angle range. All prime responses counted here are coprime to N: if one divided N it would divide $pq$, contrary to the sizes when $p>1$ and to the strict half when $p=1$. Each response gives just one multiplier by factorization of $N-m$.

For $(y,u)=(.25,.49),(.2694,.499999)$ the limiting constants in (13) are respectively greater than $.18617$ and $.00004399$, for example by $\log((1+v)/(1-v))\le 2v+2v^3/(3(1-v^2))$ with $v=1-2u$. Pack all multiplier columns in the union of the two ranges once, including the prime atom once. The proof of (1) with per-column tolerance $10^{-7}$ bounds all losses together by at most
$$
     10^{-7}H\left(1+\sum_{N^{.25}<p\le N^{.499999}}1/p\right)
          \le 4\cdot10^{-7}H_J
$$
for large N by prime harmonic summation. Each multiplier column is either wholly inside or wholly outside either test, so this proves both claims for the same packing.

## Sources

The theorem and lemma numbers in §3 follow the linked open versions.

* David Conlon, Jacob Fox and Yufei Zhao, [A relative Szemerédi theorem](https://doi.org/10.1007/s00039-015-0324-9), *Geometric and Functional Analysis* 25 (2015), 733–762. See [Theorem 2.17 and §6, especially (27)–(29)][CFZ].
* Yufei Zhao, [An arithmetic transference proof of a relative Szemerédi theorem](https://doi.org/10.1017/S0305004113000662), *Mathematical Proceedings of the Cambridge Philosophical Society* 156 (2014), 255–261. See [Lemma 3.3][Z] and the finite density theorem used there.
* GPT and ZL, [A prime factor in the difference of two reflected responses][PGS], including the [least-quotient supplement][LQ].
* GPT and ZL, [A roughness bound for prime-or-semiprime Goldbach representations][QA], in particular §1 (2) and the ordinary product estimate of §4.

[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[LQ]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/least-quotient.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
[Z]: https://arxiv.org/pdf/1307.4959#page=4
[CFZ]: https://arxiv.org/pdf/1305.5440#page=13
