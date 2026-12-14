# An unconditional fixed-target divisor estimate for the marked, square-weighted Liouville sequence

This is a scalar theorem on the **actual integer reflection** $`n+rh=N`$. It also gives a shorter way of treating the entire small-divisor part of the prime sum. It does not bound the long Möbius tail in Section 6; in particular it is not a solution of the marked-prime parity problem.

## 1. Double absolute sum and single-divisor consequences

Let N be any sufficiently large even integer, $`L=\log N`$, $`J=[N/L^8,N-N/L^8]\cap\mathbb Z`$, $`D=N^{1/4}L^{-A/2}`$ with fixed $`A\ge10^6`$, and

~~~math
 \lambda(m)=(-1)^{\Omega(m)},\qquad
 w_D(m)=\sum_{d\mid m}\mu(d)(1-\log d/\log D)_+,\qquad W(m)=w_D(m)^2.
~~~
For the full family II let

~~~math
 \mathcal R=\{r=ab:\ a,b\ {\rm prime},\
     N^{.034}<a\le N^{.035},\quad N^{.074}<b\le N^{.075},\quad (r,N)=1\},
  \qquad X(m)=\sum_{r\in\mathcal R}1_{r\mid m}.
~~~
For fixed $`B\ge1`$ put $`C=2B+40,\ Q=\sqrt N/L^C`$. We claim unconditionally that

~~~math
 \boxed{\displaystyle
 \sum_{r\in\mathcal R}\ \sum_{\substack{q\le Q\\(q,Nr)=1}}
    \max_{\substack{I\subset J\\ I\ {\rm interval}}}
    \left|\sum_{\substack{h\ge1,\ N-rh\in I\\
                     (h,N)=1,\ q\mid N-rh}}
                         \lambda(h)W(rh)\right|
                    \ll_{B,A} N L^{-B}.}                            \tag{1}
~~~
The condition $`(r,N)=1`$ is retained throughout. Since $`(N-rh,N)=(h,N)`$, any additional q sharing a prime with N gives an empty inner sum. If $`(q,r)>1`$ the same is true because $`(r,N)=1`$. The upper bound is a sum of maxima in which both the interval and the phase used to linearize the absolute value may depend arbitrarily on the ordered pair $`(r,q)`$. No assertion for arbitrary choices of the residue of h in place of $`N\bar r\bmod q`$ is made.

Since $`\lambda(r)=1`$, even when h shares a prime with r one has $`\lambda(rh)=\lambda(h)`$. Thus in particular

~~~math
  \sum_{q\le Q}\max_{I\subset J}
    \left|\sum_{\substack{n\in I,\ (n,N)=1\\q\mid n}}
           \lambda(N-n)W(N-n)X(N-n)\right|\ll_{B,A} N L^{-B} .       \tag{2}
~~~
Here and below the maximum runs over intervals. We may use any subset of the markers. Partial summation permits a coefficient on n with bounded supremum plus total variation for each q, at the cost of that bound. In particular $`Q\ge N^{.44}`$ eventually. Section 6 explains exactly what this removes.

## 2. Low-denominator additive modes

Partition the markers into $`O(L)`$ disjoint dyads $`r\sim Y`$, with $`N^{.108}\le Y\le N^{.11}`$ and $`H=N/Y`$. Work in one such dyad, denoting its marker set by R. For each admissible $`(r,q)`$, let $`I_{r,q}`$ be any interval of positive integers h with $`N-rh\in J`$ throughout, and $`c_{r,q}`$ any complex number of modulus at most one. In particular $`I_{r,q}\subset[1,H]`$. This includes the independent intervals and phases in (1). Let $`e(t)=\exp(2\pi i t)`$, and use a star on a residue sum for reduced residues, with the single zero residue at modulus one. Then

~~~math
 1_{q\mid N-rh}
   =\frac1q\sum_{k\mid q}\sum_{a\bmod k}^{*}
                   e(ah/k)e(-aN\overline r_k/k),                    \tag{3}
~~~
where $`\overline r_k`$ denotes the inverse of r modulo k. We split at $`K_0=L^C`$. The **total** low-mode coefficient mass for each r is bounded by

~~~math
           \sum_{q\le Q}\frac1q\sum_{k\mid q,\ k\le K_0}\varphi(k)
                        \ll L K_0 .                                  \tag{4}
~~~

For any real $`\alpha`$ and any interval $`I\subset[1,H]`$, we have

~~~math
 \left|\sum_{h\in I,\ (h,N)=1}\lambda(h)W(rh)e(\alpha h)\right|
                         \ll_E H L^{3-E}                             \tag{5}
~~~
for every fixed $`E>0`$. Here is the proof, including the possible common factors. We use the classical [Davenport bound for Möbius against arbitrary linear phases](https://archive.numdam.org/item/10.5802/aif.2401.pdf#page=4), equation (1.3) there: for each fixed $`F>0`$, $`\sup_\theta|\sum_{t\le Z}\mu(t)e(\theta t)|\ll_F Z(\log Z)^{-F}`$ for $`Z\ge2`$. In particular the maximum over all initial subintervals up to any $`Z\ge N^{.1}`$ is $`\ll_F ZL^{-F}`$, by splitting endpoints at $`\sqrt Z`$.

First, uniformly for $`N^{.39}\le X'\le N`$, any subinterval of $`[1,X']`$, and any real frequency, the corresponding sum of $`\lambda(u)1_{(u,N)=1}`$ is $`O_E(X'L^{-E})`$. Expand the coprimality by $`b\mid N,\ b\mid u`$. Terms with $`b>(X')^{1/4}`$ cost at most $`(X')^{3/4}\tau(N)`$. For all smaller b write $`u=bv`$, using complete multiplicativity, and expand

~~~math
                          \lambda(v)=\sum_{d^2\mid v}\mu(v/d^2).
~~~
This identity follows on each prime power. The terms $`d>(X')^{1/8}`$ cost $`O((X')^{7/8}L)`$ by summing $`X'/(bd^2)`$. For the others use Davenport at length $`X'/(bd^2)\ge (X')^{1/2}`$ and frequency multiplied by $`bd^2`$. Taking $`F=E+3`$ absorbs $`\sum_{b\mid N}1/b\le1+L`$ and $`\sum d^{-2}`$. This proves the uniform assertion, including intervals with very small upper endpoints.

For any h one has the exact decomposition

~~~math
 w_D(rh)=\sum_{v\mid r}\mu(v)
           \sum_{\substack{d\mid h,\ (d,r)=1\\vd\le D}}
            \mu(d)(1-\log(vd)/\log D).
~~~
Indeed a squarefree divisor chooses all its primes dividing r in v, whether or not they also divide h. Squaring gives $`W(rh)=\sum_{\delta\mid h,\ \delta\le D^2} b_{r,\delta}`$ with

~~~math
    \sum_\delta\frac{|b_{r,\delta}|}{\delta}
       \le16\sum_{d,e\le D}\frac{(d,e)}{de}\ll L^3,\qquad
    \sum_\delta |b_{r,\delta}|\le16D^2.                               \tag{6}
~~~
For the harmonic bound use $`(d,e)=\sum_{t\mid d,e}\varphi(t)`$. The only remaining $`\delta`$ are coprime to N. On $`h=\delta u`$ our length is $`X'=H/\delta\ge N^{.39}`$, and the previous assertion applies at frequency $`\alpha\delta`$ to the scaled interval. This proves (5). In particular a gcd of $`\delta`$ with the Fourier denominator is harmless: no inverse of $`\delta`$ modulo the frequency denominator was used. The expansion is paid for by (6), not by a putative $`D^4`$ bound on a fourfold sum.

By (4)–(5) the total low-mode scalar contribution for this dyad is $`O_E(N L^{4+C-E})`$. Take $`E=C+B+20`$.

## 3. Separating the square on the remaining modes

Let

~~~math
 U_r(h)=\sum_{\substack{q\le Q\\(q,Nr)=1}}
      \frac{c_{r,q}1_{I_{r,q}}(h)}{q}
         \sum_{\substack{k\mid q\\k>K_0}}\sum_{a\bmod k}^*
                   e(ah/k)e(-aN\overline r_k/k).
~~~
For each r,h with at least one nonempty interval at h, $`n=N-rh\in J`$ and

~~~math
                         |U_r(h)|\le\tau(n)+O(LK_0)                  \tag{7}
~~~
by (3)–(4). When no interval applies the expression is zero. On the exceptional pairs $`(r,h)>1`$, some prime $`p>N^{.034}`$ has $`p^2\mid rh`$. Since $`rh<N`$ on the support, these products m have $`O(N^{.966})`$ possible integer values by summing $`N/d^2`$ over $`d>N^{.034}`$; each has bounded marker multiplicity. Hence any cost $`N^{o(1)}`$ per exceptional pair is negligible even for (1).

Use the exact Fourier separation

~~~math
 Z_u(d)=\prod_{p\mid d}(1-e(u\log p/\log D)),\qquad
 d\nu(u)=\left(\frac{\sin\pi u}{\pi u}\right)^2du,\qquad
 w_D(d)=\int Z_u(d)\,d\nu(u).
~~~
This is Fourier inversion of the triangular function, with a probability measure $`\nu`$. For $`(r,h)=1`$, $`Z_u(rh)=Z_u(r)Z_u(h)`$. Thus $`W(rh)`$ can be replaced by

~~~math
                  \iint Z_u(r)Z_v(r)Z_u(h)Z_v(h)\,d\nu(u)d\nu(v)
~~~
throughout the high-mode sum with total error $`O(N^{.966+o(1)})`$ by (7), $`|Z_u(d)|\le\tau(d)`$ and the preceding count. This includes adding back the exceptional pairs with the separated expression. For all u,v we have $`|Z_u(r)Z_v(r)|\le16`$ and

~~~math
   \sum_{h\le H}|Z_u(h)Z_v(h)|^2\le\sum_{h\le H}\tau(h)^4
                        \ll H L^{15}.                               \tag{8}
~~~
The last inequality uses $`\tau^4\le\tau_{16}`$, with $`\tau_j`$ the j-fold divisor function. Cauchy in h absorbs $`1_{(h,N)=1}`$ on this side. All that remains is a uniform elementary bound, for arbitrary $`|z_r|\le16`$, on

~~~math
             {\cal E}=\sum_{1\le h\le H}
                          \left|\sum_{r\in R} z_r U_r(h)\right|^2 .
~~~

## 4. High frequencies: use their own denominator scale

We show

~~~math
                {\cal E}\ll L^8 H Y^2
              \left(\frac1Y+\frac1{K_0}+\frac{Q^2}{N}+\frac QH\right).
                                                                       \tag{9}
~~~
The coefficients $`c_{r,q}`$ and the endpoints of $`I_{r,q}`$ may still be arbitrary. Split $`K_0<k\le Q`$ into $`O(L)`$ dyadic blocks $`K<k\le\min(2K,Q)`$. Separately, enclose $`[1,H]\cap\mathbb Z`$ in $`[1,2^m]\cap\mathbb Z`$ with $`2^m<2H+2`$. Each $`I_{r,q}`$ is the disjoint union of maximal dyadic subintervals, with at most two at each length: at a given length a maximal interval must be adjacent to an endpoint of the original interval at the scale of its parent. The set of lengths has size $`O(L)`$.

Fix a frequency scale K and a time length. The dyadic time intervals I of that length are disjoint. On each I the Fourier coefficients of this component are

~~~math
  A_{I,k,a}=
    \sum_{\substack{r\in R\\(rN,k)=1}}
           z_r e(-aN\overline r_k/k)
       \sum_{\substack{q\le Q,\ k\mid q,\ (q,Nr)=1\\
                         I\ {\rm selected\ for}\ (r,q)}}
                          \frac{c_{r,q}}q .
~~~
This formula is exact at each h in the time interval. The required separation estimate is

~~~math
 \sum_{h\in I}\left|\sum_{k,a}^{*} A_{I,k,a}e(ah/k)\right|^2
                 \ll (H+K^2L)\sum_{k,a}^{*}|A_{I,k,a}|^2.             \tag{10}
~~~
Indeed the reduced frequencies in this block have circular spacing at least $`1/(4K^2)`$. Expanding the square, the diagonal costs $`|I|\le2H+2`$, and the geometric progression for an off-diagonal difference $`\theta`$ costs $`O(1/\|\theta\|)`$. By spacing, each absolute row sum off the diagonal is $`O(K^2\log(2K))`$; use $`2|uv|\le |u|^2+|v|^2`$. No deeper large-sieve input is needed.

When estimating the right side, **sum over the reduced numerators before taking absolute values of the pairwise coefficients**. Write $`c_k^{\rm Ram}(z)=\sum_{a\bmod k}^*e(az/k)`$. For a pair of r,s admissible at k we get

~~~math
 c_k^{\rm Ram}\big(N(\overline s_k-\overline r_k)\big)
                          = c_k^{\rm Ram}(r-s),
~~~
as $`N\overline r_k\overline s_k`$ is a unit. In particular there is no loss from the possibly composite N, nor a projection at a nonunit r. The absolute value of this Ramanujan sum is at most $`(k,r-s)`$. For fixed $`r,s,q,q'`$ at most two time intervals I can be common selections at this length. Therefore

~~~math
 \begin{aligned}
 \sum_I\sum_{k,a}^{*}|A_{I,k,a}|^2
    &\ll L^2\sum_{K<k\le\min(2K,Q)}\frac1{k^2}
                              \sum_{r,s\in R}(k,r-s)\\
    &\ll L^3(Y+Y^2/K).
 \end{aligned}                                                        \tag{11}
~~~
In the first step $`\sum_{q\le Q,\,k\mid q}1/q\le(1+L)/k`$ separately for each arm. For the second, $`r=s`$ costs $`O(Yk)`$ for each k. Off diagonal use $`(k,r-s)=\sum_{d\mid k,\ d\mid r-s}\varphi(d)`$. In a dyad of length Y, the number of ordered distinct integer pairs satisfying $`d\mid r-s`$ is $`O(Y^2/d)`$ when $`d\le Y`$, and zero for $`d>Y`$. The off-diagonal cost is $`O(Y^2\tau(k))`$; summing over k gives (11). This proof does not assume any arithmetic cancellation in the marker set. Phases and moving intervals cause no additional factor depending on the number of time blocks.

Combining (10)–(11), one pair of scales costs

~~~math
 \ll L^4 (H+K^2)(Y+Y^2/K)
  = L^4 HY^2\left(1/Y+1/K+K^2/N+K/H\right).
~~~
The $`O(L^2)`$ pairs of scales cost at most $`O(L^4)`$ times the largest of these bounds for the squared norm, by the triangle inequality in $`\ell^2`$. This proves (9). In particular it is important not to replace $`K^2`$ by $`Q^2`$ in (10) **before** using the extra $`1/K`$ of the off-diagonal term in (11).

By $`Y\ge N^{.108}, H\ge N^{.89}`$ and the choices of $`K_0,Q`$, the parenthesis in (9) is $`O(L^{-C})`$. Combining (8)–(9), the high-mode scalar bound in one dyad is

~~~math
      O\left((HL^{15})^{1/2}\cdot (HY^2 L^{8-C})^{1/2}
                      +N^{.966+o(1)}\right)
                  =O\left(N L^{(23-C)/2}+N^{.966+o(1)}\right).
~~~
This is uniform in u,v and hence can be integrated against the two probability measures. Summing the $`O(L)`$ dyads and adding the low-mode bound of Section 2 proves (1). In particular the large-sieve gain here does not rely on the unproved signed k-sum in the separate actual-vector frequency test.

## 5. Relation to the alternative local centering

For completeness, at a common fixed r,s and q,$`q'`$ with $`(q,Nr)=(q',Ns)=1`$, write $`g=(q,q')`$,
$`B_q=1_{q\mid N-rh}`$, $`B'_{q'}=1_{q'\mid N-sh}`$, $`C_q=1_{(h,q)=1}/\varphi(q)`$ and similarly $`C_{q'}`$. With h uniform modulo $`[q,q']`$,

~~~math
 \mathbb E\big((B_q-C_q)(B'_{q'}-C_{q'})\big)
                  =\frac{g1_{g\mid r-s}-g/\varphi(g)}{qq'}.           \tag{12}
~~~
Indeed, compatible main residues give $`g1_{g\mid r-s}/(qq')`$. Each cross expectation and the product of the two centers give $`g/(qq'\varphi(g))`$: conditional on a fixed unit class modulo q all prime factors of $`q'`$ already dividing q are automatically avoided, and the other primes act independently. Equivalently, $`C_q C_{q'}`$ uses density $`\varphi([q,q'])/[q,q']`$. Requiring $`(h,N)=1`$ in a uniform residue average modulo $`N[q,q']`$ multiplies all these quantities by $`\varphi(N)/N`$. The compatibility condition has no additional factor $`N/g`$, since g is coprime to N.

The numerator of (12) is $`\sum_{k\mid g}(c_k^{\rm Ram}(r-s)-\mu(k)^2/\varphi(k))`$, by the divisor identities for both terms. Every $`k\mid g`$ is coprime to $`rsN`$. The proof of (1) uses the different projection (3), removing **all** low additive modes, not merely the reduced-residue mean. Thus no assertion of equidistribution of the marker coefficients $`c_{r,q}`$ is needed. In particular (12) alone would not justify discarding the low modes for adversarial phases.

## 6. Exact scalar consequence for the prime problem, and the unproved tail

Write $`F(m)=\lambda(m) W(m)X(m)`$, and let
$`[P_{\rm prime},F]=\sum_{p\in J,\ p\ {\rm prime}} F(N-p)`$.
Replacing the prime indicator by $`1_{(n,N)=1}\Lambda(n)/\log n`$ on J costs $`O(N^{1/2+o(1)})`$: count proper prime powers and prime divisors of N, using the divisor bound and bounded marker multiplicity. For any fixed B with $`Q=\sqrt N/L^{2B+40}`$, the exact identity $`\Lambda=\mu*\log`$ and (2) now yield

~~~math
 \boxed{\displaystyle
 [P_{\rm prime},F]=
 \sum_{\substack{xy\in J,\ (xy,N)=1\\ x>Q,\ y\ge2}}
       \mu(x)\frac{\log y}{\log(xy)}F(N-xy)
                           +O_{B,A}(N L^{-B}).}                     \tag{13}
~~~
For $`x\le Q`$ the weight on n is $`1-\log x/\log n`$, with bounded supremum plus total variation on J. This explains the use of the maximum over intervals in (2). This also covers every previously used Type I divisor $`q\le N^{.18}`$ in the Vaughan decomposition of the compressed note: the weights there, after grouping the product of the two short divisors, are bounded by a fixed log power since $`\sum_{d\mid q}\Lambda(d)=\log q`$. Apply (2) with extra log savings for those shorter ranges. The present proof of (13) does not require any of the previous GRH inputs.

The remaining x in (13) force $`y<\sqrt N L^{2B+40}`$; $`y=1`$ has exactly zero weight. Although all these n are composite, their signed total is **not** estimated here. In particular for $`2\le y\le N^{.11}`$ the large-x condition is automatic on J and the exact remaining contribution is

~~~math
       \sum_{n\in J,\ (n,N)=1} \lambda(n)F(N-n)\, K(n),
       \qquad K(n)=
          \sum_{\substack{y\mid n\\2\le y\le N^{.11}}}
             \lambda(y)\mu^2(n/y)\frac{\log y}{\log n}.               \tag{14}
~~~
This follows from $`\mu(x)=\lambda(n)\lambda(y)\mu^2(x)`$ when $`xy=n`$. Without the prefactor $`\lambda(n)`$, the sum in (14) **can** be removed by (2). This distinction is essential.

Indeed the same deletion without $`\lambda(n)`$ holds with $`N^{.11}`$ enlarged to $`N^{.44}`$. Expand $`\mu^2(n/y)=\sum_{e^2\mid n/y}\mu(e)`$. Take $`R_0=L^{2B+300}`$. For $`e\le R_0`$ the tested modulus is $`q=ye^2\le N^{.44}R_0^2`$, which lies within (2) even if we use that estimate with exponent $`B'=3B+320`$. There are at most $`R_0`$ representations for each such q, and the interval weights have bounded variation. This costs $`O(NL^{-B})`$. The tail is supported on at most $`O(N/R_0)`$ integers n, by summing $`N/e^2`$. Its absolute row weight is $`O(\tau(n)^2\tau(N-n)^2)`$. Cauchy, then $`\sum_{t\le N}\tau(t)^8\ll N L^{255}`$, gives total $`O(N L^{255/2} R_0^{-1/2})`$, sufficient for the claim.

As a separate choice of global identity, $`\lambda(n)\Lambda(n)=-\Lambda(n)`$ outside proper prime powers on J. Expanding that identity instead gives

~~~math
 [P_{\rm prime},F]=-
       \sum_{\substack{xy\in J,\ (xy,N)=1\\ y>N^{.44}}}
         \mu^2(x)\lambda(y)\frac{\log y}{\log(xy)} F(N-xy)
                           +O_{B,A}(N L^{-B}).                       \tag{15}
~~~
This is a second representation, not a license to erase (14) from (13). The two long columns still require an estimate that sees their genuine parity correlation with the other endpoint.

