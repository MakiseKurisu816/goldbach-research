# The fixed bins: one physical wall and the higher ranks

This note concerns the two **mixed** terms of [WP (3)](two-sided-profile-erasure.md), not its product or the separate prime term. It uses the original fixed absence tests, without replacing a global estimate by a restriction to selected boxes. The key arithmetic point is that a *single* narrow label on one side suffices when one retains the signs of the accessible divisors on the other.

## 1. Objects and two separate claims

Use a sufficiently large fixed even N, $L=\log N$, $\nu=\log_N$, $H=\mathfrak S(N)N/(2L^2)$ with the full binary singular series, $B=\sqrt N/L^A$ for fixed $A\ge10^6$, and
\[
 \delta=\eta^{.999},\quad \sigma=\eta^{.9995},\quad
 D=B/N^\delta,\quad Y=N^\sigma,\quad
 \theta=\eta^{.9}\ {\rm or}\ \eta^{.99},\quad \lambda=\eta^{.9986}.
\]
Write $\ll_{\rm ls}$ for a bound on the limsup in N at fixed sufficiently small $\eta$, uniform as $\eta\downarrow0$. Thus $\delta=o(\lambda)$, though $\delta/\sigma\to\infty$. Let $J=[N/L^8,N-N/L^8]$ and take m in either strict half, $n=N-m$ in the other. Write
\[
   \gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\nu d,\qquad
   V(m)=\mu^2(m)1_{P^-m>N^\eta}\sum_{d\mid m,\ d\le B}\mu(d)
                  -P(m)-S_B(m),\quad
   U(m)=V(m)-1_{m<N/2}\min(V(m),0)
\]
where P is primality and $S_B$ counts the products of two distinct primes above B. Take the fixed bins $I_i$ through .098, split at .048 as in WP and [AA §1](adaptive-angular-cutoff.md), with $\gamma\in I_i$. Endpoints are assigned just once. Use the **original** thresholds
\[
  a_i=\sup I_i+10\theta,\quad b_0=.099,\qquad
  \mathcal R(n)=\mu^2(n)1_{P^-n>Y},
\]
\[
 C_i(n)=\mathcal R(n)\!
     \sum_{\substack{D<d\le B,\ d\mid n\\
                  \nexists\,s\mid d:\ a_i\le\nu s\le b_0\\
             \neg\Xi(d)\ {\rm if}\ I_i\subset(.048,.098]}}\mu(d).
                                                               \tag{1}
\]
As in AA, $g=\eta^{.20}, W=N^g,\ s_*=\eta^{.19}$; the flag $\Xi=\mathcal P_{2s_*}\lor\mathcal P_{s_*}^{>g}$ tests two coprime divisors of positive exponents $u,v$ satisfying
$v-u\ge s,\ u+v\ge .1+s,\ v+.6u\le .1-s$
for $\mathcal P_s$. The superscript requires all primes of both divisors above W.

Let $G_i(m)=1_{P^-m>Y}1_{\gamma(m)\in I_i}U(m)$ on the chosen half. For **each** of the following two restrictions independently, we obtain
\[
 \boxed{\displaystyle
   \sum_i\frac1H\left|
       \sum_{m+n=N}G_i(m)1_{\mathcal A}(m)C_i(n)\right|
                          \ll_{\rm ls}\eta^{.041}.}                 \tag{2}
\]

* **H:** $\mathcal A$ is $\Omega(m)\ge5$ within the original fixed bins.
* **L:** $\mathcal A$ is $0\le\gamma(m)\le 5/64$, including any bin clipped at that endpoint, without changing its test (1).

The bounds also hold for L restricted to $\Omega(m)<5$, so the union is available by a disjoint sum, not by paying the overlap with a second copy. The two signs on m can be selected separately. The part with $P^-m>N^{.012}$ alone has error $\ll_{\rm ls}\eta^{.064}$. In fact below we identify the smaller family of triples not handled by the same proof. No cancellation is asserted with a term that is not present in (1).

First use [LS §5 (7)](least-slot-wide-transfer.md) with both roughness exponents equal to $\sigma$ on the smaller least-prime range. On this part only $\gamma\le.007$ is possible by LS (8), so neither the extra pair flag nor the gap clip applies; rank tests on $m=ph$ are just subsets of the possible h since p is the actual least prime. The exponent supplied there is $.04303566\ldots-.001>.041$. We henceforth have $P^-m>N^{.012}$. Thus every nonzero row of interest is squarefree with $\Omega(m)\le83$; all its weights have absolute bounds independent of $\eta$. In particular there will be no unbounded factor-count losses when we enlarge its support in an upper bound.

## 2. One wall suffices on the actual integers

Suppose that on a subset of these m, depending only on m and N, we can exhibit a divisor $S\mid m$ from a common set satisfying
\[
                .49\le \nu S\le .61,\qquad
            \sum_S 1/S\ll_{\rm ls}\lambda.                        \tag{3}
\]
We claim that on this subset the left side of (2) is $\ll_{\rm ls}\eta^{.064}$. The restrictions on m can be entirely arbitrary here; in particular S may be chosen once by a fixed ordering. The constant in (3) is to be uniform, **not** charged separately for every bin. The statement takes absolute values after the divisor summation, not term by term within it.

We use [MIR §§1,3](maximal-short-marker.md). To specify its use, write
\[
  a=\log^2(1/\eta),\qquad \zeta=ga,\qquad
  A_*=\delta/\sigma,\qquad U_*=(\zeta+\delta)/\sigma.
\]
The maximal inequality MIR (1) holds with interval width $A_*$ in place of a and terminal parameter $U_*$ in place of U. Indeed enlarge the Euler product to $p\in(Y,Y^{U_*}]$ as there, and use
$J_*=\lceil\log_2(A_*U_*)\rceil$ levels. A signed increment of length h costs $O(hU_*^{2/3})$ in integrated mean square under the tilt, by the translated variation bound for $C_{-2/3}$; at the final level $h\le1/U_*$ the unsigned increment has the same bound by the derivative estimate for $C_{2/3}$. Thus, for
\[
 D_u(b)=\max_{u-A_*\le t\le u}
 \left|\sum_{\substack{k\mid b\\u-A_*<\log_Y k\le t}}\mu(k)\right|,
\]
exactly the same Cauchy and Minkowski inequalities give
\[
     \int_0^{U_*}\sum_b D_u(b)\,\frac{du}b
      \ll_{\rm ls}\sqrt{A_*}\log(2A_*U_*)\,U_*^{23/12}.              \tag{4}
\]
The b here are squarefree products on $(Y,W]$; (4) also permits strict endpoints by left limits or an empty prefix. No uniform prime theorem for $\eta$ varying with N is being used.

We may drop the rows $(m,N)>1$ at negligible cost by the sum over primes $>N^{.012}$ dividing N, before any use of (3). Fix S with $(S,N)=1$ and write $m=SM$. Put $b=\prod_{p\mid n,\ Y<p\le W}p$. In the actual sum with $b>N^\zeta$ use the absolute upper bound over all $D<d\le B$ with $n=dz$. One of d or z then contains a product e of those small primes with $\zeta/2<\nu e\le\zeta/2+g$ by first crossing. Extract e from that variable. At fixed e the remaining variables satisfy
\[
   R z'\equiv N\bar e\bmod S,\quad M=(N-eRz')/S,\qquad
   P^-M>N^{.001},\quad P^-R,P^-z'>Y .
\]
Here $R=d/e$ if e was taken from d and $R=d$ otherwise. We can take $R_0<R\le 2R_0,\ 1\le z'\le N/(eR_0)$ over $O(1+\delta L)$ dyads, both lengths in $[N^{.49},N^{.502}]$ for sufficiently small $\eta$ and large N. In particular $(e,SN)=1$. MIR (7) gives the price $\ll\mathfrak S(N)N/(Se\sigma^2L^3)$ per rectangle. The reciprocal e sum is
$\ll e^{-a/2}\prod_{Y<p\le W}(1+p^{-1+1/(gL)})$, smaller than every fixed power of $\eta$. This pays for **all** occurrences with the indicated overload, independently of the strip signs.

For the rest regroup by $R=d/(d,b)$ and write $n=bR z'$, with $P^-R,P^-z'>W$. At fixed m and R, every choice $k\mid b$ is a true divisor assignment $d=kR$ unless ruled out by the strip or one of the stated tests. The factor $\Xi(kR)$ equals $\mathcal P_{s_*}^{>g}(R)$: indeed deletion of the $k$ primes from witnesses for $\mathcal P_{2s_*}$ changes any tested linear form by at most $\zeta<s_*/3$; its smaller coordinate was at least $5s_*$ by subtraction of the two sum tests. The other direction is immediate from the definition. This flag is therefore independent of k when requested.

For the one-divisor test put $v_R=\max_{s\mid R,\,\nu s\le b_0}\nu s$, including $s=1$. The exact condition is
\[
       \nexists\,v\mid kR:\ a_i\le\nu v\le b_0
           \quad\Longleftrightarrow\quad \nu k<a_i-v_R.              \tag{5}
\]
If $v_R\ge a_i$, that actual divisor already forbids every assignment. Otherwise $\nu k\ge a_i-v_R$ allows one to multiply a maximizing s by successive prime factors of k until first reaching $a_i$; the overshoot is at most g, strictly less than $b_0-a_i$ on **all fixed bins**, and equality at $a_i$ is a hit. Conversely every qualifying divisor splits as a divisor of R of exponent at most $b_0$ times a divisor of k, whence $\nu k\ge a_i-v_R$. In particular the upper endpoint including $b_0$ and the case $k=1$ are exact. No independence of the two tests is assumed.

With $u=\log_Y(B/R)$ the remaining coefficient after factoring out $\mu(R)$ is thus either zero or
\[
               \sum_{\substack{k\mid b,\ u-A_*<\log_Y k\le u\\
                                  \log_Y k<(a_i-v_R)/\sigma}}\mu(k).
\]
Its absolute value is at most $D_u(b)$, and $0\le u\le U_*$ on the support. This applies to the original strip, not to a newly rounded version of it. Now use MIR (7) with $e=b,\ \beta=g$. In this application $1.5\nu S+\nu b\le .915+\zeta<.96$. At primes not dividing N the joint survival through W for R, $z'$ and M is $(p-1)(p-2)/p^2$ and at primes dividing N it is $(p-1)^2/p^2$, giving the same factor $\mathfrak S(N)$; larger tested primes concern M alone. Each R dyad costs $\ll\mathfrak S(N)N/(Sb\,g^2L^3)$. Use the supremum of $D_u(b)$ on each dyad. Its total variation costs at most $2^{\omega(b)+2}$ by the entry and exit of each divisor, hence the discrepancy from the integral divided by the mesh $\log 2/(\sigma L)$ is negligible after the reciprocal b sum at fixed parameters, as in MIR §4.

Only one bin i is in play for each m; after replacing the coefficient by $D_u(b)$ the bin need not be retained in the upper bound. The number of $S,M$ factorizations is not charged to any fine grid. Equations (3) and (4) now bound the normalized contribution by
\[
 \ll_{\rm ls}\lambda\,\frac{\sigma}{g^2}
       \sqrt{\delta/\sigma}\log(2A_*U_*)U_*^{23/12}
 \ll \frac{\lambda}{\sigma}\sqrt{\delta/\sigma}
             (\sigma/g)^{1/12} a^{23/12}\log(2A_*U_*)
 \ll \eta^{.064}.                                                    \tag{6}
\]
The exponent before the logarithms is $-.0009-.00025+.7995/12=.065475$. This proves the one-wall claim.

## 3. The nearest pair of complementary subsets

All subsequent operations are on $P^-m>N^{.012}$. We first discard, by §2, the following union of true m tests. In the indicated list put $q=q(m)=\max_{d\mid m,\,d\le\sqrt N}d$ and $S=m/q$, so that $u=\nu S=.5+\gamma+O(\log L/L)$.
\[
 \begin{array}{ll}
 \text{(i)} &\gamma\le100\lambda,\\
 \text{(ii)}&\exists\,p\mid S\ {\rm prime}:\ |\nu p-2\gamma|\le100\lambda,\\
 \text{(iii)}&\exists\,p\mid S\ {\rm prime}:\ |\nu p-3\gamma|\le100\lambda .
 \end{array}                                                       \tag{7}
\]
Indeed $.49<\nu S\le.598$ eventually. For (i), S is $N^{.012}$-rough in an exponent interval of width $O(\lambda)$; its reciprocal mass is $O_{\rm ls}(\lambda)$ by extraction of a prime and the bounded rough Euler product. For (ii) or (iii) write $S=pS'$ and $j=2$ or 3. Then
\[
     |(j-1)\nu p+j\nu S'-j/2|\le101\lambda .
\]
After $S'$ is fixed this leaves one interval of width $O(\lambda)$ for $\nu p>.012$. Its reciprocal cost is $O_{\rm ls}(\lambda)$ uniformly by the prime number theorem; $S'$ costs $O(1)$ by the same Euler bound. This proves (3) **jointly over all i**.

On the remaining nonzero rows m is not prime and not one of the balanced semiprimes. It is squarefree and its full B-cutoff sum is nonzero. Since $m>B^2$ and there are no divisors in $(B,m/B)$ (take the smaller complementary divisor and use $\gamma>100\lambda$), each complementary pair contributes exactly one member to the cutoff. Even ranks therefore vanish. A prime divisor above B would leave the full canceling sum of its cofactor. Hence every prime factor is $\le B$, and S has at least two prime factors since $u>.5$.

For each $p\mid S$, its removal gives $\nu(S/p)\le.5-\gamma$: indeed every divisor above the half has complementary divisor at most q, hence is at least S, while $S/p<S$. In particular $\nu p\ge2\gamma-O(\log L/L)$, and (ii) gives $\nu p>2\gamma+100\lambda$. The same weak lower bound holds on **all** prime divisors of m: for each p the nonzero cutoff sum supplies $e\mid m/p$ with $B/p<e\le B$ by pairing $e,pe$. Both e and $m/(pe)$ are at most $\sqrt N$, since otherwise $B<pe<\sqrt N$. Thus $p\ge N^{2\gamma}/L^8$.

Put $T=25/96-\gamma/3$. If any prime divisor p of S has $l=\nu p\le T-10\lambda$, take it as the l group, $S/p$ as the other short group, q as the remaining coefficient. The size conditions for [TPR (1)](trilinear-pair-retention.md) hold with margin $\lambda$:
\[
 .5+\lambda\le u\le.612,\quad 2u-1+\lambda\le l,\quad
                         u/2+1.5l\le.640625-\lambda .
\]
If this fails, every factor of S has exponent above $T-10\lambda>.227$ and hence there are exactly two. Let l be the smaller exponent, $k=u-l$ the larger.

* Under H the complement q has at least three primes, so $.5-\gamma\ge6\gamma-O(\log L/L)$, giving $\gamma\le1/14+o_\eta(1)$.
* Under L we already have $\gamma\le5/64$.

In either case $T\ge 3\gamma$ and by (iii) we have $l>3\gamma+100\lambda$. Thus we may apply [TRP (1)](trilinear-ramified-pair.md). In detail
\[
    .18<l\le u/2<.29+\lambda,\qquad
    .5+\lambda<u<.58,\qquad k\ge l>2u-1+\lambda,
\]
\[
   3u-1.5+\lambda<l,\qquad
        2.5u+l+(.25-l)_+\le1.5+3\gamma+o_\eta(1)\le1.734375+o_\eta(1).
\]
The remaining inequality of TRP follows from $k\ge l$, or directly from
$.5u+1.5l+(.25-l)_++(7/64)(u-.5)\le .29+.435+.009<.75-\lambda$.
The variable l is a **true prime**, not an artificial division of an exponent.

## 4. Transfer and scalar

We detail the passage to (2). The true choices in §3 depend only on the prime list of m. Use fixed order in a tie or for the first successful prime. For fixed $\eta$, on prime lists of length at most 83 use the mesh argument in [AA §2](adaptive-angular-cutoff.md) and [MVC §2](moving-completion.md). Each comparison, including (7), the maximal q, the true U value by its divisor definition, the old bin, a rank or sign, and the two choices of short groups, is a finite Boolean combination of affine tests in the prime logarithms. Meshes are of relative width $L^{-P}$, with P a large fixed number. For a nonconstant boundary fix all but one prime with nonzero coefficient. Its reciprocal cost is $O_\eta(L^{-P}+N^{-.012})$ even counting integers. The number of affected m is $O_\eta(N(L^{-P}+N^{-.012}))$ after the bounded reciprocal products of the other slots. Real multiplicities are bounded by the divisor function of $N-m$ on the full auxiliary modulus since the split at Y is unique. Thus Cauchy with the second moment, and the log-power reciprocal bound on principal terms, pay for these boundary errors on the **union** before counting boxes. Constant comparisons are exact. This includes equal-mesh ambiguities in the increasing list. One may discard $(m,N)>1$ at power cost and keep the two grouped short coefficients coprime to N.

On the remaining separated boxes the short groups and the third coefficient are products of primes in prescribed intervals; the dyads for their products can be included. Their multiplicities are bounded. For the grouped Siegel--Walfisz hypothesis fix all but one prime: ordinary prime Siegel--Walfisz on the resulting interval with the extra unit test suffices for polylogarithmic moduli; the reciprocal products of the fixed primes are bounded. For larger moduli count the entire product in the progression trivially, choosing the log threshold after the saving. This is the same verification as in AA §2. With the scale X of m, $N/L^{12}\le X\le10N$, all changes of base cost $O(\log L/L)$. For TPR use the residue range in the proof of [TL §1](trilinear-variable-lift.md), as explained in MVC §2: the errors with the original multiplier permit $N<X^{1+\epsilon'}$ for fixed $\epsilon'>0$. TRP states the fixed-shift version on these dyads. We use scale tolerance $\lambda/10^7$, taking N large enough. The log-power cost of all boxes at fixed $\eta$ is paid by choosing the saving last.

For a subcolumn $G'_i$ so selected, let $b_{G'_i}=(L/N)\sum_m G'_i(m)$. On $\mathcal R(n)$ in (1) the actual d is squarefree and $P^-d>Y$. Remove nonunits at N and repeated prime factors of n above Y with a power saving as in AA §2. To recover roughness on $n/d$ use the positive upper and lower comparison there on primes through Y not dividing N, with even orders $K+2j$ on the successive exponent-halved groups and $K=2\lceil\log^2(1/\eta)\rceil$. Any prime of N through Y is already excluded by m. Thus the auxiliary divisor c has $\nu c\le(2K+6)\sigma$ and the true modulus $dc$ has exponent $.5+O(\delta+K\sigma+\log L/L)=.5+o(\lambda)$ in the stated limits. Each modulus determines c, and TPR and TRP both sum absolute errors over the entire modulus. Apply the brackets separately for each sign of the m coefficient and each sign of $\mu(d)$; the c gap with rates $1/(p-1)$ on $p\nmid N$ is superpower-small times the principal bound, including after the rough Euler cost $O(1/\sigma)$. Removing principal unit tests costs $o_\eta(1)$ in normalized sums: at fixed modulus at most $O(N^{1-.012}L)$ m share an offending prime, before the reciprocal totient. Restoring $d$ with $(d,N)>1$ in the harmonic model alone costs $o_\eta(1)$ by $\sum_{p\mid N,p>Y}1/p\ll L/Y$. With $V_0(Y)=\prod_{p\le Y}(1-1/p)$ we obtain
\[
 H^{-1}\sum_{m+n=N}G'_i(m)C_i(n)
  = 2b_{G'_i}L V_0(Y)\sum_d^*\mu(d)/d
        + O_j(b_{|G'_i|}\eta^j)+o_\eta(1),                          \tag{8}
\]
for every fixed j. The star means $D<d\le B,\ P^-d>Y$ with the original tests of (1). The factor 2 uses the half-window convention for H. All absolute m masses over disjoint choices and bins have bounded sum by the fixed rough cutoff $N^{.012}$.

For $.048<\gamma\le.098$, [AA §3](adaptive-angular-cutoff.md) bounds this original fixed scalar, including $LV_0(Y)$, by $O_{\rm ls}(\delta g^{-3})=O_{\rm ls}(\eta^{.399})$. In the smaller bins $2a_i<b_0$ and there is no pair test. The absence in (1) says exactly that the complete part f of d through $N^{b_0}$ has $\nu f<a_i$: otherwise a prime in $[a_i,b_0]$ is a hit or one can accumulate the primes below $a_i$ to first cross it. Conversely $\nu f<a_i$ suffices. Every f below this upper endpoint is already supported below $N^{b_0}$. The remaining primes are above $N^{b_0}$, and at total exponent $y\in[.44,.51]$ their signed reciprocal density is bounded and Lipschitz with absolute constants. Indeed it is a finite sum of the convolutions of $1_{t>b_0}/t$ with themselves with the signs and factorial denominators; the one-prime term is smooth on this range and every higher convolution is Lipschitz there by bounded variation on $[0,1]$. The strip integral as a function of $\nu f$ therefore has supremum and Lipschitz norm $O(\delta)$. Reciprocal PNT at fixed parameters and partial summation from $0^-$ against the limiting cumulative $\varrho(x/\sigma)$ of $\mu(f)/f$ for $P^-f>Y$ bound the signed mass by
\[
       O\big(\delta(\sigma+\varrho(a_i/\sigma))\big)
\]
with $\varrho$ Dickman's function. Here $a_i\ge10\theta$ makes the last term superpower-small. This gives $O_{\rm ls}(\delta)$ including the normalization. These bounds, (6), and the separate LS estimate prove (2).

In particular, after these estimates and the higher-gap mixed estimates, any remaining fixed-bin mixed term can be restricted to **genuine right triples** with
\[
      5/64<\gamma\le.098,\quad p_1<p_2<p_3,\quad
      \nu p_3=.5-\gamma,\quad \nu p_1>25/96-\gamma/3-10\lambda .
\]
Indeed the lower ranks now vanish except for the right triples of value $-2$ by the complementary-pair argument in §3. On the remaining triple interval one may apply just the same one-wall and TPR tests retaining (1); no claim is made that TRP covers it. Neither orientation of the product itself is subtracted in this analysis. We have not proved a positive bound for the remaining signed comparison.
