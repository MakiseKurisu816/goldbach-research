# Giant divisors under a complete label on the prime-reflected line

This note uses the progression proof of [GPF](giant-prime-fold.md), the partial-label estimate and square calculation of [EQ](even-quotient-tilt.md). The source is related to the two-factor construction in [PNQ](prime-negative-quotient.md), but the lower estimate here does not use PNQ's supply or its transfer as a black box. In particular, a sieve prime can now divide the prescribed label. The left integer in every payment below is **composite**. Nothing here supplies a prime pair.

## 1. The complete-label progression

Let $N$ be even, $L=\log N$, $\nu=\log_N$, $J=[N/L^8,N-N/L^8]$ on integers, $B=\sqrt N/L^A$ with the original fixed $A\ge10^6$. Fix either strict half of J for the **prime n** and put $m=N-n$. Use
\[
 H=\mathfrak S(N)N/(2L^2),\quad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                \prod_{p\nmid N}(1-1/(p-1)^2),
 \quad
 \sigma=\eta^{.9995},\quad t=\eta^{.9988},\quad
 Y=N^\sigma,\quad Z=N^t,\quad R=\log^2(1/\eta).
\]
Take upper limits first over even $N\to\infty$ for fixed sufficiently small $\eta$, then use constants independent of $\eta$, denoted by $\ll_{\rm ls}$. A rapid error has this bound with every fixed positive power of $\eta$. On the squarefree rows with $P^-m>Y$ let $s(m)$ be the product of **all** primes of m through Z. Work with the set
\[
 \mathcal S=\{s\le N^{tR}:\ \mu^2(s)=1,\ (s,N)=1,\ 
          p\mid s\Longrightarrow Y<p\le Z,\quad\omega(s)\ge2\}.
\]
Here and below letters p,r used as prime divisors are primes. For each $s\in\mathcal S$ choose a divisor $a_s\mid s$ with $\omega(s/a_s)\ge2$ and put $p_s=P^-(s/a_s)$, $\theta_s=\nu p_s$, $u=m/a_s$. The principal application is **$a_s=1$** for all s, so u is the original integer. Use $U_s(I)$ to count these rows of complete label s with a prime factor $r\mid m$ satisfying
\[
                     h=\log_{p_s}(\sqrt u/r)\in I,\qquad I\subset (0,1)
\]
an interval. There is at most one such r: $r>\sqrt u/p_s$, all primes of $a_s$ are small, $s/a_s$ contains at least two primes at least $p_s$, and therefore $v=m/(sr)<r$. We prove
\[
 \boxed{\displaystyle
 \sum_{s\in\mathcal S}\sup_I
 \left|\frac{U_s(I)}H-\frac{e^{-\gamma_E}}{ts}
 \int_I\frac{\theta_s\,dy}{(1-\nu a_s)/2-y\theta_s}\right|
           \ll_{\rm ls}\eta^{.99}.}                                  \tag{1}
\]
The intervals and end conventions can be chosen independently for each physical s. The choices $a_s$ need not follow any regular pattern.

First replace h by $\log_{p_s}(\sqrt{N/a_s}/r)$ and require $r\le B$. All resulting endpoint differences are covered, at fixed s, by at most three intervals in $\nu r$ of width $O_A(\log L/L)$ in $(.49,.501)$. Their reciprocal r-mass is $O_A(\log L/L)$ by the prime theorem, uniformly. At fixed $s,r$ the positive count is $\ll H/(tsr)$: write $m=srj$, use $P^-j>Z$ and upper sieve $N-srj$ through $N^{.001}$. Outside N there are two disjoint roots through Z except at $p\mid s$, where the n-root is absent. The loss is at most $\prod_{p\mid s}(1+O(1/p))=1+o_\eta(1)$; at $p\mid N$ the two roots coincide. This also explains the normalization by the full singular series. The length $N/(sr)>N^{.49}$ absorbs the floor errors of two even bands of initial order 8 as in GPF §2. Cases $r\mid N$ require $n\mid N$, negligible with integer divisor multiplicities; they have negligible principal reciprocal as well. Since $\sum_{\mathcal S}1/s\ll_{\rm ls}t/\sigma$ by Mertens, the endpoint cost is $o_\eta(H)$. The model cost of clipping at B is likewise negligible. We henceforth keep the full label s and an interval $I_s'$ in
\[
                         N^{.5-tR/2-t}<r\le B .
\]

Write $K=2\lceil\log(1/t)\rceil$, $\Delta=(2K+4)t$, $\lambda=t^{.998}$; $(R+K)t=o(\lambda)$ as $\eta\downarrow0$. In the count at $m=rsj$, remove square factors of m above Z at cost $N^{1-t+o(1)}$ including multiplicities, and ignore primes dividing N in the j test. All actual exceptions to the latter have $n\mid N$. Keep the entire upper polynomial $U(j)=\sum_{c\mid j}\mu(c)$ of GPF §2: squarefree c on primes through Z off N with even caps $K+2i$ in $Z^{2^{-i-1}}<p\le Z^{2^{-i}}$. In particular $\nu c\le\Delta$. **No restriction $(c,s)=1$ is made.** The upper-minus-lower price at fixed sr is
\[
 \ll H\exp(-c_0K\log K)/(tsr)
\]
apart from floors. Indeed use one elementary error and the remaining upper factors on j, and the same n upper through $N^{.001}$ as above, omitting $p\mid s$. At $p\mid N$ the j test is absent and n supplies one root. Off N, $p\mid s$ omits just the n-root; other common levels have disjoint roots. The factorial error calculation is GPF §2 with these rates; at levels with no n test the j rate is $1/p$. The auxiliary total exponent is below .03, the number of sr is $O(N^{.5+tR+o(1)})$ and the total floor price is $O(N^{.54+o(1)})$. The exponential estimate costs a rapid error even after summing the absolute s and r weights.

At $q=rsc$ subtract the principal progression $1_{(q,n)=1}/\varphi(q)$; this is a **product** including squares of primes in $s\cap c$. Here $n>q$ on prime rows. Relative to $1/\varphi(rs)$ the local principal c rates are $0$ at $p\mid N$, $1/p$ at $p\mid s$, and $1/(p-1)$ otherwise. They give, including $1/\varphi(s)$, the factor
\[
 \frac{e^{-\gamma_E}\mathfrak S(N)}{t Ls}
 \left(1+o_\eta(1)+O(e^{-c_0K\log K})\right).
\]
In fact after extracting $1/s$ the exceptional product on s is
$\prod_{p\mid s}(p-1)/(p-2)=1+o_\eta(1)$. The prime count on either half is asymptotic to $N/(2L)$; prime Mertens on $I_s'$ gives exactly the integral of (1) up to a uniform $o_\eta(1)$ before the fixed-parameter summation. In particular (1) has an uncentered main term.

## 2. The discrepancy with shared sieve primes

We specify the proof changes in [GPF](giant-prime-fold.md) to justify the use of its progression method rather than a restriction of a signed conclusion. What remains for (1), after dualizing with $|\vartheta_s|\le1$, is
\[
 \frac1H\sum_{s\in\mathcal S}\vartheta_s
     \sum_{\substack{r\in I_s'\\ r\ {\rm prime},\ r\nmid N}}\ 
     \sum_c\mu(c)\sum_{n\in J_\pm}1_{\mathbb P}(n)
                 \left(1_{rsc\mid N-n}
                             -\frac{1_{(n,rsc)=1}}{\varphi(rsc)}\right)
                  \ll_{\rm ls}\eta^{.99}.                          \tag{2}
\]
Start **after** GPF (3) with its $f=s$, $w=1$, through-sieve scale Z, no Dickman weight and no composite measured column. In particular no exterior unit deletion, no $rs\le B$ and no $c$ truncation depending on $r,s$ is needed after the above subtraction.

1. Open the n prime by GPF (4), keeping all nonunit slots rough through Z. All n meshes and angular choices of GPF §§3–4 depend on n, not on $r,s$. Whenever a modulus $q=rsc$ is fixed, the original r (and later its artificial constituents) is Z-rough, and the part through Z is $sc$. Its splitting into s and c has multiplicity at most $2^{1/\sigma}$ at fixed $\eta$, since all s primes exceed Y. The cost is used only against arbitrary logarithmic savings, never against a wall bound. The trivial estimate for the absolute expanded c polynomial in a mesh error uses $\tau(m)$ with the divisor multiplicities of s. We have $q<N^{.50025}$; the LS treatments of the least measured n prime on the designated walls are unchanged, since the coefficient on the modulus is bounded as just stated and the variation is in that **measured** prime. On split-modulus tests the entire sc stays on the unrestricted group. In particular a choice of the interval $I_s'$ is not a phase on a measured smooth or Siegel–Walfisz slot. Use the same common log period as in GPF §4 for its two step edges: round each integer r cutoff at a half-integer, and use a common smoothing width smaller than $N^{-2}$ on log r. The frequency envelope $O((1+|h|)^{-1})$ up to a fixed power of N and the summable tail have total $O(L)$, with coefficients depending on s only on the unrestricted group. Fixed-$\eta$ divisor multiplicities allow arbitrary overlapping s and c there.
2. The pure walls of GPF (5) have the **same lists**, of reciprocal size $O(\lambda)$, independent of s and r. Where a positive price is used, reassemble c first. The principal upper is $\ll\mathfrak S(N)/(tLs)$ after summing c relative to the giant prime's reciprocal, as in §1 (a prime dividing n only reduces its hit rate, with the usual $\prod_{p\mid n,p\le Z}(1+C/p)$, trivial on the present rough measured arm). The true count has $h j+sr j'=N$ with marked $h\le N^{.660}$ and $P^-h>N^{.012}$ after the n-only least-prime deletion. At $h\le N^{.48}$ we have $hsr<N^{.981}$; use the upper sieve on j and $U(j')$, omitting $p\mid s$ in the j test. For $h>N^{.48}$ fix s and a dyad $r\asymp D$; take $j'\le N/(sD)$ and $rj'\equiv N\bar s\bmod h$. Sieve $r=0$ or $j=0$ off $hs$, in addition to $U(j')$. At $p\mid s$ keep just the j' test with rate $1/p$. At $p\mid N$ the latter test is absent but $rj'=0$ is forbidden, i.e. both variables must be units. This is exactly the two-root table of [IR](inverse-rough-labels.md) up to $\prod_{p\mid s}(1+O(1/p))$; primes of h cost $1+o_\eta(1)$ as well. The main rectangle divided by h exceeds $N^{.339}$, and the two axes and Weil error cost at most $N^{.330+.0015+o(1)}$ including index and residue enumeration, as in GPF §3. Only $O(1+tL)$ r dyads are needed **at fixed s**, since the width is at most $\theta_s\le t$. Thus the GPF (5) total price is now
\[
          \ll_{\rm ls}\lambda\frac{t}{t}\frac{t}{\sigma}
                    \ll\eta^{.99}.
\]
This calculation, not a multiplicity bound per sc, pays the walls.
3. On surviving meshes use the GPF §5 substitution $P(r)-\Psi_C(r)$ on the same physical interval, with $C=1-x-y+10^4\lambda$ in its notation. Original $P^-s>Y$ instead of $P^-s>Z$ poses no collision with a Z-rough artificial r, since $P^+s\le Z$. The positive freeing comparison of GPF §4 still applies on $r=dv$. In its principal polynomial the rate at a prime through Z off N is now zero for $p\mid n$, $1/p$ for $p\mid sv$, $p\nmid n$, and $1/(p-1)$ otherwise; the case $p\mid s,v$ still has the single rate $1/p$. The full s loss in the positive envelope is at most $\prod_{p\mid s}(1+C'/p)=1+o_\eta(1)$, so the factorial gap remains rapid after summation with $\sum_s1/s$. When opening the three positions the interval edges at fixed s,d have the same relative grid price $O_\eta(L^{-T}+N^{-.09})$ as the corresponding edges in GPF §4. The free v divisor $j_3$ and the original c and s need not be pairwise coprime. The actual progression really uses $a''=dscj_3 b$, where $b\mid N$ is the unit-expansion divisor there. The same shared-prime possibilities on $j_3$ were already allowed in GPF; inserting s changes no sign or unit test. With the fixed measured factor $c'$ as there, $(a'',c')>1$ forces both terms zero, and otherwise $(a''c',N)\le b j_1j_2\le N^{2\lambda}$. The exponents of sc are $o(\lambda)$, so $x+y+\nu v>1+9000\lambda$ and $\nu(a''c')<.5-8000\lambda$ still have their original slack. Hence [CHS (4)](collapsed-hecke-switch.md) applies to the same difference, without an added unit condition at N on the released v. The power savings sum with at most divisor multiplicities on $a'',c'$.
4. All r-side subset comparisons in GPF §6 use $\nu r=.5+o(\lambda)$ and $r\le B$, **not** $sr\le B$. They retain the entire c sum; the interval in r is independent of the subsets probed. For GPF §8 follow the version with no late least-prime deletion, leaving the three free n slots. Its final two modulus groups are the smaller of the two prime factors of the surviving artificial r and the larger times sc. Only the unmodified first two lines of GPF (12) are needed, since the offset of the product modulus from .5 is $o(\lambda)$. The unrestricted coefficient at a fixed modulus pair still has at most fixed-$\eta$ splitting cost and is independent of the three free measured positions. Thus GPF's use of Maynard III Proposition 5.4 after grouping the three released divisors into the single measured factor $M'$ applies without a change in the absolute error saving. This proves (2) and hence (1).

## 3. Actual matched capacity, with no divisor peeled

Use $a_s=1$, so $p=p_s=P^-m$, and the two scores
\[
  M^*(m)=\sum_{\substack{d\mid m\\ d\le\sqrt m}}\mu(d),\qquad
  E_p(m)=\frac{1}{2\log_m p}\sum_{d\mid m}\mu(d)(1-2\log_m d)_+ .
\]
Put $W(m)=M^*(m)+E_p(m)$. On the stipulated labels m has at least three primes since $s\le N^{tR}$, and these two terms are mutually exclusive: $M^*$ vanishes at even ranks by complements, $E_p$ at odd ranks by the affine identity of EQ §2. Both vanish if the largest prime exceeds $\sqrt m$. At rank three the central $M^*$ is $-2$; at rank four $E_p$ is nonpositive by EQ §2. Positive rows thus have all primes below $\sqrt m$, and have odd rank at least five or even rank at least six.

Let $P_{s,0},P_{s,1}$ denote the sums of the positive parts of these two scores, respectively, over the actual rows under the label s with n prime. On the sources of (1) we have $m=rD$. In the half prefix the terms containing r comprise just r; the terms not containing it comprise the proper divisors of D, since $1<\sqrt m/r<p$. Hence
\[
        M^*(m)=-1-\mu(D),\qquad E_p(m)=h(\mu(D)-1).
\]
The second equality follows from the affine sum over D being zero, removing D and adding r. Thus **without a parity assumption** the negative capacity in the two accounts is at least $2h$ on each source. Allocate just this much, to the unique nonzero account. Write $B_{s,i}$ for these allocations summed in the indicated account. They are **real** capacities, not necessarily integers. The assignment within a label and an account may use fractional units; different labels and different accounts have disjoint rows.

The score sums satisfy
\[
 H^{-1}\sum_{s\in\mathcal S}\left(
       \left|\sum_{m:s(m)=s} M^*(m)\right|
               +\left|\sum_{m:s(m)=s}E_p(m)\right|\right)
                     \ll_{\rm ls}\eta^{.043},                        \tag{3}
\]
where the row restrictions above are always understood. The second term is [EQ (1)](even-quotient-tilt.md). For the first use [MPP (2)](maximal-primitive-prefix.md) at B. The change from B to $\sqrt m$ costs $o_\eta(H)$ after summation: fix a Y-rough divisor $d\in[B,\sqrt N]$ and sieve the quotient and n as in §1 to Y, giving $\ll H/(\sigma^2d)$ apart from negligible common primes and rounding. These d have reciprocal mass $O_\eta(\log L/L)$ by a one-dimensional upper sieve in the dyads. There is no weight depending on the individual occurrences of a given label.

Put $C_s=\sum_{i=0,1}\min(P_{s,i},B_{s,i})$. Since each deficit $(B_{s,i}-P_{s,i})_+$ is at most the absolute value of the corresponding signed sum in (3), formula (1) integrated against $2h$ yields
\[
 \boxed{\displaystyle
 \sum_{s\in\mathcal S}
 \left|\frac{C_s}H-\frac{2e^{-\gamma_E}\theta_s}{ts}\right|
                    \ll_{\rm ls}\eta^{.043}.}                        \tag{4}
\]
Here the integral uses $2h=\int_0^1 2\,1_{h>v}\,dv$ on the measured window. Replacing the denominator of (1) by $1/2$ costs at most $O_{\rm ls}(t^2/\sigma)$ upon summation. Thus the claim remains valid on any subfamily, without an extra error per label. A match joins distinct primes $n,n'$ on the same half with $2s\mid n-n'$, and central composites $m,m'$ with the **same parity** of their number of prime factors. This does not choose that parity in advance.

Write $D_0=t/\sigma$. For every fixed $\eta$, Mertens gives
\[
 \sum_{s\in\mathcal S}\frac{\theta_s}{ts}
     =\log D_0-1+D_0^{-1}+o_\eta(1)+\text{rapid}.
\]
In fact with no product cut the sum is
$\sum_{Y<p\le Z,p\nmid N}(\nu p/tp)
 [\prod_{p<q\le Z,q\nmid N}(1+1/q)-1]$
over primes. In the integral put $x=\nu p/t$; the bracket tends uniformly to $1/x-1$. The product restriction costs at most
$e^{-R}\prod_{Y<p\le Z}(1+e/p)$, by Rankin. Thus
\[
 \frac1H\sum_s C_s
      =2e^{-\gamma_E}(\log D_0-1+D_0^{-1})
                          +O_{\rm ls}(\eta^{.043}).                  \tag{5}
\]
On just the labels with $\nu p>t/2$ the leading expression is
$2e^{-\gamma_E}(\log 2-1/2)>.216$ for sufficiently small $\eta$. On just the labels of two factors (not requiring $\nu p>t/2$) the leading expression is
$2e^{-\gamma_E}\int_{1/D_0}^1\log(1/x)\,dx$, tending to $2e^{-\gamma_E}$. These are restrictions of (5), not additional credits.

## 4. Actual ranks and counts of different rows

In (4)–(5) one may require **both** ranks to satisfy
\[
             .37\log(1/t)<\omega(m)<3.6\log(1/\sigma)              \tag{6}
\]
at an additional total loss $O_{\rm ls}(Ht^{.005})$. For all sufficiently small $\eta$ and then all sufficiently large N one can therefore still match over $.21 H$ on $\nu p>t/2$, and the full matching in (5) up to the stated loss. It uses $\gg Ht$ **different positive rows**, and $\gg H\log D_0$ different negative rows. The implied constants do not deteriorate with $\eta$.

Here are details with the partner still genuinely prime. For $b=\sigma$ or $t/2$,
\[
   \sum_{\substack{n\ {\rm prime}\\s(m)\in\mathcal S\\\nu p>b}}
       |W(m)|^2 \ \ll_{\rm ls}\ H\frac{1+\log(t/b)}{b}.             \tag{7}
\]
Use [LS (1)](least-slot-wide-transfer.md) with measured variable $m=pu$, now using u for $m/p$, and weight $W(m)^2$ on the stated support. The measured least prime exceeds $N^b$ and is at most Z. At fixed u the label through Z is p times its fixed part in u, so the product cut and least-prime condition are intervals. Each summand of a partial prefix has at most a constant number of steps in p. The paired formula EQ (3) for $E_p$ has supremum plus variation $O(\tau(u))$; all the cutoffs on the product and the two scores after squaring cost $O(\tau(u)^2)$. Removing nonunit m has negligible cost on this prime line ($n\mid N$). Use the one-dimensional positive upper on $N-m$ through $N^{.1}$ at level $N^{.29}$ as in EQ §3, giving $\ll\mathfrak S(N)/L$ times the whole unrestricted measured sum plus $o_\eta(H)$. No prime is required on the measured cofactor u in this estimate.

In that unrestricted sum fix p and upper-bound the sum over u by extending to all squarefree u with $P^-u>N^b$, $N/(pL^8)\le u\le N/p$. The pairing
\[
       M^*(pu)=M_{\sqrt{pu}}(u)-M_{\sqrt{u/p}}(u)
\]
uses $M_X(u)=\sum_{d\mid u,\ d\le X}\mu(d)$. EQ (3) expresses $E_p$ as an average of cutoffs between the same endpoints. In extending a nonnegative square one extends the formulas on the **right**, not the left score at repeated primes. By complements, the squared sums needed are partial prefixes at $\sqrt u/p^y$ for $0\le y\le1/2$, strict or not. EQ (7)–(8) apply with base $N^b$ in place of Z even though p can exceed $N^b$: the two positive divisor cutoffs are at most $\sqrt u$, and writing $T=\log_{N^b}u,\ v=T/2-y\log_{N^b}p$, the only size requirement in that integral proof is $0\le v\le T/2$. In particular the big complementary slot in the common-divisor calculation retains log at least the common divisor's log. The per-p price is $\ll N/(pbL)+o_\eta(N/(pL))$ uniformly. The prime reciprocal sum proves (7).

For low ranks let $p<q$ be the two smallest primes of m; both lie through Z. Put $m=pqw$. Pair the divisors using p in $M^*(m)$, and then use q in the paired formula for $E_p$. This gives
\[
 |W(m)|\ \le\ 3\sum_{\substack{d\mid w\\
                           \sqrt m/(pq)\le d\le\sqrt m}}1.           \tag{8}
\]
Indeed the p-pair difference has the two choices of whether q divides that term. At each point of the integral for $E_p$ the resulting q-pair difference has just one such interval. The broad window $.5-3t\le \nu d\le .5$ includes these values for N sufficiently large. For each fixed positive z use the positive upper sieve of (7) on the measured variable with weight $z^{\omega(m)}$ times this enlarged upper. The variation requirement still holds: at fixed $m/p$ the prime q, w and the enlarged divisor condition are fixed; the original value of m is used only for its simple support. A fixed divisor power dominates the weight. On the measured sum without the prime test use $w=de$. Here $d,e$ are Y-rough and $e\ge N^{.4}$. Two elementary estimates suffice:
\[
 \sum_{\substack{P^-d>Y,\ \mu^2(d)=1\\ .5-3t\le\nu d\le .5}}
      \frac{z^{\omega(d)}}d\ll_z t\,\sigma^{-z},\qquad
 \sum_{\substack{P^-e>Y,\ \mu^2(e)=1\\ N^{.4}\le e\le X}}
             z^{\omega(e)}\ll_z X\sigma^{-z}/L .                    \tag{9}
\]
For the first, multiply the summands by $\nu d\ge.4$ and distinguish one prime r, leaving a product g. Its reciprocal prime sum weighted by $\nu r$ on the interval of width at most $3t$ is $O(t)$ by prime Mertens, uniformly at fixed $\eta$. The remaining weighted reciprocal sum is $\ll_z\prod_{Y<r\le N}(1+z/r)\ll_z\sigma^{-z}$. For the second do the same with $\log e\ge.4L$ and $\sum_{r\le X/g}\log r\ll X/g$ over primes. Both estimates permit ignored coincidences only as positive upper bounds. Taking $X=N/(pqd)$ and summing gives
\[
 \frac1H\sum_{\rm rows} z^{\omega(m)}|W(m)|
      \ll_{{\rm ls},z} t\,\sigma^{-2z}(1+\log D_0)^2 .
\]
With $z=.185$ the ranks at most $.37\log(1/t)$ therefore cost
$\ll_{\rm ls}t^{1+.37\log(.185)}\sigma^{-.37}(1+\log D_0)^2
 \ll t^{.005}$, since the pure t exponent is greater than .00540.

For high ranks use the same LS upper with weight $z^{\omega(m)}$ alone, taking $z=3.6$, and (9) with $e=m$. This costs $\ll_{\rm ls}H\sigma^{-z}$. The count above the upper endpoint of (6), including equality, is $\ll_{\rm ls}H\sigma^{3.6\log(3.6)-3.6}$. Cauchy with (7) at $b=\sigma$ gives a normalized absolute score cost
\[
 \ll_{\rm ls}(1+\log D_0)^{1/2}
                 \sigma^{(3.6\log(3.6)-4.6)/2}\ll t^{.005}.
\]
These are absolute prices on the observed line. Delete matches touching these tails, using the sum of the two prices, not the number of labels times either price. On the remaining labels with $\nu p>t/2$, Cauchy with (7) gives the stated lower bound on different positive rows. Each negative source used at most two units on the full set. This proves the different-row claims.
