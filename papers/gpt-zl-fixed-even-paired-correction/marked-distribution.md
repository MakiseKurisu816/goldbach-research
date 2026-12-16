# The upper estimate for one marked divisor

**GPT and ZL.** Supplement to [the combined-count estimate](README.md). All notation is from that note. This proves the upper bound on the single-mark payment for angles $y\ge .214$; the smaller angles use [RTN §3][RTN] without modification. We keep the complete actual residue N in the estimates of [Lichtman (L)][L]. In particular we need no distribution estimate with an unspecified dependence of the error constant on N.

## 1. A nonnegative enlargement

Take $a=.115,\ b=.291,\ \chi>0$ fixed sufficiently small, $\sigma=10^{-9},\ \delta=10^{-6}$. For a literal prime p with $y=\nu p\in[i/10^5,(i+1)/10^5)$, $21400\le i<29100$, define

$$
Y=(i+2)/10^5,\qquad
 D=10^{-5}\min(57080,\ 83300-(i+2),\ \max(55500,44520+\lfloor i/2\rfloor)).
$$

Write $T_4(m)$ for a product of four distinct primes with all exponents in $[.12,Y]$. Its density in I is $(\xi C_4+o(1))N/L$ in counting units by the prime number theorem on the last position and prime harmonic sums on the others. Substitution $x_j=Y-z_j$ on the simplex gives

$$
6C_4\le K=\frac{(4Y-1)_+^3}{24Y^3(1-3Y)}.\tag{1}
$$

Indeed for $4Y\ge1$ the volume before ordering is at most $(4Y-1)^3/6$, the minimum product of the four angles is at least $Y^3(1-3Y)$ by concavity of log, and ordering costs $1/4!$. Below this endpoint the limiting density is zero.

Use the enlarged source $P+6T_4$ before upper-sieving $n=N-m$ with $p\mid n$, separately for each i. We prove the required distribution on its actual upper Rosser support. The multiplier $1+K$ in the main note then follows by positivity. There is no assertion that errors on an arbitrarily selected subsum of the prime expansion are small.

## 2. The exact term removed from Heath–Brown

Write $Z=N^{2/(\log\log N)^3}$ and fix $\eta=.00003$. On m rough through Z (all prime factors exceeding Z; the integer 1 is rough by convention) use the order-three identity

$$
\Lambda=\sum_{h=1}^3(-1)^{h-1}\binom3h
  \mu_0^{*h}*1^{*(h-1)}*\log,\qquad
  \mu_0(t)=\mu(t)1_{t\le N^{1/3}}.
$$

There are $2h$ elementary positions. All are rough through Z. Call a summand extracted when m has the form

$$
m=Q r_1r_2r_3r_4,\qquad Q\le N^\eta,
 \qquad r_1<r_2<r_3<r_4\text{ primes with }\ .12\le\nu r_i\le Y,
$$

and these four primes belong to **four different elementary positions**. Such a tuple of primes and Q is unique. No other condition is imposed on the allocation of Q. All truncations of $\mu_0$ are then vacuous since $Y+\eta<1/3$. The primes are coprime to Q. For a fixed m, there are no further restrictions on Q beyond its value and roughness.

For each injection of the four primes the sign is $(-1)^\ell$, with $\ell$ occupied Möbius positions. After taking out this sign the Q-convolution equals

$$
\Lambda(Q)+1_{Q=1}\log r_\star ,
$$

where the last logarithm is zero unless the log position receives $r_\star$. Indeed the correction term replaces log by 1, leaving $\mu^{*h}*1^{*h}$. For $Q>1$ the coefficient of $\Lambda(Q)$, including the binomial multipliers, is

$$
-3\cdot4! + 4![z^4](1-z)^3(1+z)^3=0.
$$

For $Q=1$, each individual prime's log has coefficient

$$
-3\cdot3! + 3![z^3](1-z)^3(1+z)^2=-6.
$$

Consequently the sum **after discarding the extracted summands** is exactly $1_{P^-(m)>Z}\Lambda(m)+6T_4(m)\log m$. This cancellation comes before applying any sieve, before angular boxing and before any discarded tails. Division by $\log m$ may be implemented by partial summation in the measured interval; prime powers of exponent at least two then cost $N^{1/2+o(1)}$ under all modulus sums below. Here and below $0<m<N$ on the interval, so a true summand is charged to divisors of the positive integer $N-m$.

## 3. Medium words and available short exponents

Use the small sieve through $N^\chi$, of level at most $N^\sigma$, taking $N\to\infty$ first and then $\chi\downarrow0$, as in [QRC §§2–4][QRC]. Omit divisors of N. For each fine log cell of p retain the ordinary **upper** Rosser medium support on descending exponents $t_j\in(\chi,a]$, residual level $h_0=D-y$ using the upper endpoint for y. Thus

$$
\sum_{i<j} t_i+3t_j\le h_0\quad(j\ \text{odd}),\qquad
 \sum_{i<j}t_i+2t_j\le h_0\quad(\text{all }j).
$$

The first cube gives $3t_1\le h_0$. The product of p, the medium word and the small divisor has exponent at most $D+\sigma+o(1)$. If its exponent is below .49, use ordinary prime Bombieri–Vinogradov and the corresponding prime-product theorem for $T_4$, before expanding either source. For the latter use [Liu–Park–Song, Thm. 3.2][LP] on the fixed positive-angle product boxes as in [QRC §3.2][QRC]; equivalently, use the multiplicative large sieve on two groups each of exponent bounded away from zero, controlling small conductors by prime Siegel–Walfisz. The literal p is the only prime larger than $N^a$ in the modulus, and the word has bounded multiplicity for fixed $\chi$. Other complete product boxes meet the higher range, so their medium exponent is at least $.49-y-\sigma-o(1)$.

Put

$$
u_* = .99995-D,\qquad u_0=D-h_1-Y,\qquad l_0=2D-.99994,\qquad
 h_1=\begin{cases}
 (1.7811-2D)/3 & Y<.2515,\\
 .21305 & .2515\le Y\le .273,\\
 .1918 & .273<Y\le .280,\\
 .1825 & .280<Y\le .285,\\
 .1805 & Y>.285 .
 \end{cases}
$$

For each of the finite cells, [the verifier](verify.js) checks

$$
\begin{aligned}
 &.49-Y-l_0\ge.08,\quad
 h_1\ge \max\{a,\ 3l_0/2,\ \min(2l_0,2(D-i/10^5)/3)\},\\
 &u_0\ge .07045,\quad 2D+3h_1\le1.7811,\quad D+Y\le.833 .
 \end{aligned}
$$

We admit a short coefficient of exponent

$$
2\delta\le u\le u_0\quad\text{or}\quad Y\le u\le u_* .\tag{2}
$$

For $u\le D-h_1$, take the first medium prefix reaching $l_0$. Its exponent v is at most $h_1$: one prime costs at most a, two cost at most both $2l_0$ and $2h_0/3$ by the first odd cube, and at length at least three the last prime has exponent at most $l_0/2$. Use the three capacities

$$
u-\delta,\quad v,\quad D-u-v+\delta.
$$

Keep the prefix in group two and place p in group three for $u\le u_0$, in group one for $u\ge Y$. The latter uses $Y-y\ge10^{-5}$. The remaining squared prefixes fit the two unused capacities greedily since these sum to at least $h_0-v$. For $u>D-h_1$, instead take capacities $u-\delta,D-u+\delta,0$, put p in group one and the whole medium list into the two remaining spaces by the squared prefixes. In both cases add the small product in group three.

For the resulting actual group exponents $q_j$, [RTN (7)][RTN], i.e. the moving-shift conditions of L Proposition 5.2 at $\theta=7/32$, hold. Indeed $q_1\le u-\delta+o(1)$,

$$
\begin{aligned}
 2u+q_2+2q_3 &\le \max(.99994,.99995)+2\delta+2\sigma+o(1),\\
 \theta+u+q_1+5q_2+2q_3 &\le\theta+1.7811+4\delta+2\sigma+o(1).
 \end{aligned}
$$

For the alternative spectral test use $2(u+q_3-q_2)<1$. Each group product identifies its marked prime if assigned, its medium positions by their disjoint intervals, and its small divisor by cutoff. This gives separated 1-bounded modulus coefficients; the closure error of cells is treated in §5. All auxiliary L tolerances are taken inside the strict slack.

## 4. Why the discarded configurations suffice

Here HB stands for the Heath–Brown identity of §2. Classify its dyadic slots by their exponents, using representatives, with total $1+o(1)$. Ignore slots below $2\delta$ initially (at most $12\delta$ total). First look for an available subset sum (2) of the other positions. If present, use this subset as the short coefficient; §5 treats subtraction of any extracted configurations that also occur in this box.

Otherwise every non-tiny position is either small (exponent in $(u_0,Y)$) or long (above $u_*$). The bounds on $D+Y,u_0,Y$ give

$$
3Y/2<u_*, \qquad 2u_0>2Y-u_*.
$$

If the small positions total at least Y, choose an inclusion-minimal set reaching Y. Its sum is above $u_*$ and the set has size two, since size $k\ge3$ would have total below $kY/(k-1)$. Write the two exponents as $x,y'$. Any further small position z pairs with at least one of these to exceed $u_*$; otherwise $x+y'+2z<2Y$, contrary to $x+y'>u_*$ and the second display inequality. Thus every such small position is above $u_*-Y$. As $2(u_*-Y)>Y$, **all** pair sums of small positions exceed $u_*$. In particular, three or more small positions that reach Y in total have total above $1.5u_*$, leaving no room for any long position; five such positions would have total above $2.5u_*>1$.

As a result, there are two long slots, or there is one long slot with the remaining positions totaling at most $2Y+12\delta+o(1)$, or else there are exactly four small positions and no long slot (three have total $<3Y$). Long slots are unrestricted 1 or log before the rough condition, since $u_*>1/3$. They cannot meet the extracted family. We treat them in §5.

In the four-position case each small position $n_i$ has exponent at least $1-3Y-12\delta-o(1)>.126$. Write $d_i=n_i/P^+(n_i)$ and let $Q_t$ be the product of the other, tiny slots. Repeated factors through the HB products may here be ignored **after** §2: a square of a prime $>Z$ costs $O(N/Z)$ in the underlying integers, times fixed divisor moments by Cauchy in the actual and principal sums. We give a disjoint choice in each case.

* If $d_i\le N^\eta$ for all i, each largest prime lies in $[N^{.12},N^Y]$ except for a boundary issue specified below. When $Q_t\prod_i d_i\le N^\eta$ this is exactly an extracted configuration; otherwise take $Q_t\prod_i d_i$ as a short coefficient. Its exponent is in $[\eta,4\eta+12\delta+o(1)]$ and the largest prime in each position is automatically separated from the small factors.
* Otherwise take the first i with $d_i>N^\eta$. In the increasing prime list of $n_i$ let $\ell p_0$ be the first prefix exceeding $N^\eta$, with $p_0$ the last prime of the prefix. Then $n_i=\ell p_0 z$, $P^+(\ell)<p_0<P^-(z)$, $z>1$, $\ell\le N^\eta$. Conversely these conditions ensure $d_i>N^\eta$. Now $\eta<\nu(\ell p_0)\le\eta+Y/2+o(1)$. If it does not fit the first range in (2) use it together with the largest other small position. That other exponent is at least $(1-Y-12\delta)/3-o(1)$; adding $u_0$ already exceeds Y, since $u_0\ge .0704$. The upper end $1.5Y+\eta+o(1)<u_*$ fits the second range in (2). No unbounded number of separate slots is created: $\ell$ is a single integer coefficient with a largest-prime cutoff.

For clarity about exact endpoints in this classification, before choosing (2) split each HB slot interval at $N^Y$. A position wholly above this endpoint cannot count as small: take a representative above it. A remaining interval ending at it can use a representative below it or assign equality to the upper case. The classification uses no exact exponent equality to infer that a prime is on the extracted side. Boundaries near $N^{.12}$ are separated by a fixed margin. The cutoffs are applied to actual primes with the specified endpoints, and in the four-small case a largest prime is at most its own slot. For the first case with a large $d_i$, earlier positions satisfy $d_j\le N^\eta$ as a local condition; these restrictions may be left on entire slots, except when a particular small prime factor is used for Siegel–Walfisz as below.

## 5. Distribution details

**Separation.** Use relative $L^{-B}$ cells on each dyad in the fixed finite lists; B is as large as needed, chosen for fixed auxiliary $\chi$. We use QRC §3.2 for the small/medium support and order walls. The same elementary collars suffice on the measured side. At a product wall of size $N^{c+o(1)}$ with fixed $c>0$, write that product as u. Ignoring fixed divisor multiplicities, the number of possible measured integers is
$\ll N\sum_{u\ {\rm in\ collar}}1/u\ll N(L^{-B}+N^{-c+o(1)})$.
Absorb all fixed multiplicities and the divisor factors of $N-m$ by Cauchy and fixed divisor moments; on the principal side the additional cost is at most a power of L from reciprocal moduli. At prime order walls the two primes are $>Z$; for distinct primes in the same cell the corresponding double reciprocal sum is $O((L^{-B}+Z^{-1})\log L)$, by Mertens and the integer bound on the inner interval. Thus order exclusions involving $\ell,p_0,z$ can be made by exact cuts on $P^+(\ell),P^-(z)$ for each $p_0$ interval after discarding the collars. Squarefree and cross-coprimality restrictions arising on splitting a slot may be dropped by the preceding square estimate, including when splitting a Möbius coefficient into a product. Log weights split additively. Real and principal absolute costs of all collars are $O_A(NL^{-A})$ after choosing B. In particular this justifies using the combinatorial classification **after** the signed extraction in §2, not deleting a different selection of decorated prime factors for each HB index.

**Short coefficients.** On any original box with an available whole-slot subset, first estimate the whole box by (2), then subtract its extracted configurations by the same walls. For the latter expand by the finitely many injections, writing each occupied slot as a large prime times a small factor. The product of the small factors (including unoccupied slots) has the cutoff $N^\eta$. Retain the original product walls by the preceding separation. On the short side, if there is an occupied slot, its large prime can supply Siegel–Walfisz after freezing the rest. If not, at least one tiny rough integer has a fixed positive exponent (at least $2\delta/6-o(1)$) there and supplies it instead. Thus there is no assumption that the sum of the extracted terms restricted to a box vanishes.

On the original whole-slot test, and on the grouped product $Q_t\prod d_i$ in §4, a polynomial-length rough slot with coefficient $1,\log/L,\mu$ is similarly available. As in QRC §3.3, for 1 and $\mu$, respectively, convolve with the smooth factors in
$1*(\mu 1_{P^+\le Z})$ and $\mu*1_{P^+\le Z}$. Their reciprocal tails beyond the square root of the polynomial scale are $O(L^{O(1)} e^{-c_1(\log L)^3})$ for some $c_1>0$ by Rankin at $1/\log Z$; below it use ordinary counting or Siegel–Walfisz. In the second case of §4 use $p_0$ itself after freezing everything else on the short side. This prime can be subpower but is $>Z$: the ordinary prime Siegel–Walfisz estimate gives every necessary log saving because $\log Z\gg L^{.9}$, and all its constraints have become intervals. In particular $P^+(\ell)$ and $P^-(z)$ no longer see the actual $p_0$ inside its cell. Extra unit exclusions in (2.2) of L cost $O(\tau(d)^{O(1)}L^{O(1)}/Z)$ relatively for auxiliary d, using roughness. Harmonic summation over the frozen factors costs log powers. The large-modulus clause of (2.2) follows by Cauchy and the ordinary divisor moment and progression counts. This argument allows product cutoffs on the whole short group because they impose an extra interval after freezing. No selection by a joint mask on the short and long group is made.

For the grouped short coefficient use the divisor-bounded version, not a claim that a convolution is 1-bounded: L Proposition 4.5 admits the divisor bound in the reduction and logarithmic zero frequency. In the two remaining power-saving expressions $E_1,E_2$ in L's proof of Proposition 5.2 one can normalize the two copies of the short coefficient by the maximum or 1 at cost $N^{o(1)}$. The long coefficient can be truncated at an arbitrarily large fixed log power before the estimate, using divisor moments at m and $N-m$ as in QRC §3.3. The short sequence is rough beyond the required $x^{1/(\log\log x)^3}$ for $x\asymp N$. These estimates are uniform with arbitrary log savings after paying the fixed numbers of boxes.

## 6. The long positions

In each unrestricted long position expand roughness as $1*(\mu1_{P^+\le Z})$, limiting the smooth divisor to $N^{.000002}$. Terms hit by a larger divisor are negligible by the same reciprocal tail and moment arguments as in §5; remove logarithm weights by partial summation. The remaining unrestricted variables have interval cutoffs after fixing the smooth divisors.

**Two long positions.** Fix the product v of all other factors, including both smooth divisors. Then $\nu v\le1-2u_*+.000004+o(1)$. For any modulus j coprime to $Nv$, count $xy\equiv N\overline v\bmod j$ in two intervals of lengths at most $X_1,X_2$. Relative to the product of the two unit counts divided by $\varphi(j)$, the discrepancy is

$$
\ll N^{o(1)}\big(\sqrt j+(X_1+X_2)/j\big).
$$

Indeed completion on both axes gives the constant term from the unit group, the two zero-axis errors by Ramanujan sums and the remaining terms by Weil's bound for Kloosterman sums, including composite moduli. A nonzero frequency $k,\ |k|\le j/2$, has normalized interval coefficient $O(1/|k|)$; summing the gcd factor after imposing a divisor of the two nonzero frequencies costs divisor and log factors. The exact unit counts equal lengths times $\varphi(j)/j$ up to $O(\tau(j))$. Alternatively subtract the unit product before completion, as in [RGE §3][RGE]. For $(v,j)>1$ both terms vanish. Summing the square-root cost with divisor multiplicities gives exponent at most

$$
1-2u_*+.000004+1.5(D+\sigma)+o(1)<.999.
$$

For the axes, $v(X_1+X_2)\ll N^{1-.429+.000002+o(1)}$, using dyadic lengths as envelopes, and summing reciprocal moduli costs only logarithms.

**One long position.** Fix its smooth divisor $h$, $\nu h=t\le .000002$. Combine all other positions in a divisor-bounded coefficient on $v\asymp V$, and use $u=\nu V\le 2Y+12\delta+o(1)$ locally. The remaining free position has scale $W=N^{1-u-t+o(1)}$. Set

$$
B_r=\max(.0003,D+2Y-1+.0002),\qquad B_s=D-B_r>Y.
$$

Put p into the s group, then split the medium word greedily by squared prefixes between the two remaining capacities. Add the small divisor to s. In dyadic boxes this gives two independent squarefree coefficients, $s\asymp S_0,\ r\asymp R,\ (s,r)=1,\ \nu S_0\le B_s+\sigma+o(1),\ \nu R\le B_r+o(1)$. In particular **all** cross-products between these supports are coprime by their separated intervals and cutoffs. Both coefficients are 1-bounded. We may impose $(sr,Nh)=1$, since nonunits on h yield zero discrepancy and all moduli are coprime to N. Let $d_*=\nu(S_0R)$.

For any subinterval J in the x box and $(v,sr)=1$, the class is $x\equiv N\overline{vh}\bmod sr$. The principal comparison $\#\{x\in J:(x,sr)=1\}/\varphi(sr)$ can be replaced by $|J|/(sr)$, at total cost $O(VN^{o(1)})$. Set $\epsilon=2\cdot10^{-6}$ and distinguish two cases according to the actual modulus size.
* If $u+d_*+t-1<-\epsilon$, direct rounding costs $O(VS_0R)\ll VW N^{-\epsilon+o(1)}$.
* Otherwise take $H_1=N^{2\epsilon}S_0R/W$. This is at least $N^{\epsilon+o(1)}$, and

$$
H_1/R=N^{2\epsilon}S_0/W\le N^{-.00017+o(1)}.          \tag{3}
$$

In particular r is above the frequency range even if the actual word is much shorter than its allowed length. This uses the **upper** bound on $S_0$, not an assumption that R fills its box capacity.

In the second case sandwich the interval by smooth functions with transition width $WN^{-\epsilon}$, for instance by enlarging or shrinking then convolving with a nonnegative smooth kernel supported in that width. Use zero for an empty minorant. Their integral differences from $|J|$ cost $O(VW N^{-\epsilon})$ after summation. This step is made on nonnegative counts before the signed coefficients: split each real coefficient into positive and negative parts and exchange brackets for a negative term. Poisson summation gives the nonzero modes

$$
\frac{W}{sr}\sum_{0<|k|\le H_1}\Phi\!\left(\frac{kW}{sr}\right)
                 e\!\left(\frac{Nk\,\overline{vh}}{sr}\right),
        \qquad e(y)=\exp(2\pi i y).
$$

Here $\Phi(y)$ is the Fourier transform after scaling x by W, and the omitted frequencies cost arbitrary inverse powers of N by smooth integration by parts. All its fixed derivatives are uniformly bounded; the decaying bound $\Phi(y)\ll_j(1+|y|N^{-\epsilon})^{-j}$ suffices for the truncation. Three-variable Abel summation in $s,r,k$ on each sign of k therefore costs $O(N^{6\epsilon}W/(S_0R))$: every mixed logarithmic-scale derivative, using $H_1$ as the scale of k, costs at most one $N^{2\epsilon}$ per differentiation. It remains to bound the rectangular sum

$$
{\cal T}=\sum_{v,s,r,k}\alpha_v\gamma_s\lambda_r\,1_{(v,sr)=1}
                 e\!\left(\frac{Nk\,\overline{vh}}{sr}\right),
                                                               \tag{4}
$$

on arbitrary subintervals of the same boxes, with 1-bounded coefficients after removing a divisor loss of $N^{o(1)}$. In particular no regularity of $\alpha_v$ is used.

## 7. Completion and the gcd cost

Cauchy in the pair $(v,s)$, extending v to all integers in its interval only **after** squaring, gives an outer factor $O(VS_0)$ in $|{\cal T}|^2$. The remaining sum over $s,r,r',k,k'$ has v phases at modulus $m_*=srr'$ with numerator

$$
N\overline h\,\Delta,\qquad \Delta=kr'-k'r.
$$

Indeed both original denominators divide $m_*$, and the coincident unit restrictions give exactly $(v,m_*)=1$, even when $(r,r')>1$. At $\Delta=0$ there are at most $H_1R N^{o(1)}$ choices of $k,r,k',r'$, by the divisor bound at the nonzero product $kr'$. Count the v sum trivially here.

For $\Delta\ne0$, completion of the v interval and Weil's bound give

$$
\ll N^{o(1)}\left(\sqrt{S_0R^2}+\frac V{\sqrt{S_0R^2}}\right)
                                  (\Delta,srr')^{1/2};
$$

the numerator factor $N\overline h$ is a unit. The zero frequency is included, since the complete sum there is at most a divisor factor times $\sqrt{m_*(\Delta,m_*)}$. To average the gcd, put $g=(r,r'),\,r=ga,\,r'=gb$; the three integers g,a,b are pairwise coprime by squarefreeness. Thus

$$
(\Delta,srr')^{1/2}
       \le (\Delta,s)^{1/2} g\,(k,a)^{1/2}(k',b)^{1/2}.
$$

First sum s, using $\sum_{s\ll S_0}(\Delta,s)^{1/2}\ll S_0\tau(|\Delta|)$, valid for nonzero $\Delta$. Now sum k and $k'$ by the same divisor expansion, bounding each sum by $O(H_1N^{o(1)})$; finally $\sum_{r,r'\ll R}(r,r')\ll R^2\log(2R)$. Altogether

$$
\frac{|{\cal T}|^2}{(VS_0R)^2}
  \ll N^{o(1)}\left(
       \frac{H_1}{R}+\frac{H_1^2\sqrt{S_0R^2}}V+
                  \frac{H_1^2}{\sqrt{S_0R^2}}\right).                \tag{5}
$$

The first term is covered by (3), using $u\le2Y+12\delta+o(1)$ and $B_s\le1-2Y-.0002$. The exponents of the two others are at most

$$
\begin{aligned}
 u+2.5d_*+.5\nu R+2t-2+4\epsilon+o(1)&<-.0008,\\
 2u+1.5d_*-.5\nu R+2t-2+4\epsilon+o(1)&<-.02 .
 \end{aligned}
$$

For the first use $3(D+Y)\le2.499$ when the second choice of $B_r$ dominates; otherwise $D+2Y\le1.0001$. For the second use $4Y+1.5D\le 4(.29101)+1.5(.833-.29101)<1.978$. Taking square roots still leaves ample room for the $6\epsilon$ Abel cost. The fixed-h cost is thus power-saving against $VW\ll N/h$ and summing over h preserves it.

These cases establish the discrepancy estimate for the enlarged source. Restoring units and passing from sieve expectations to the upper formula follow the main note: every prime factor of a surviving $T_4$ has exponent at least .12, so a lost unit on the measured side incurs a second reciprocal prime in the modulus sum. The extra marker has local factor $1/(p-1)$, not two factors. This finishes the proof.

[RTN]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[RGE]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-two-prime-giant-block/weak-root-distribution.md
[L]: https://arxiv.org/pdf/2309.08522
[LP]: https://arxiv.org/pdf/1607.03887#page=9
