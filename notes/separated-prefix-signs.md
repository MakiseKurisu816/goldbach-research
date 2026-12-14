# Separate sign costs on a single retained family with at most six factors on the right

This is a continuation of [RO](retained-prefix-obstruction.md), [PO](prefix-log-obstruction.md), [CT](chebyshev-right-thinning.md) and [US](unit-prime-shoulder.md). It addresses a possible loophole in the absolute-cost obstruction. If one sign could carry all of that lower bound, the other sign might be cheap on the actual comparison. For normalized, bounded-coefficient linear prefixes we obtain a lower bound **for each sign on the same retained family**.

## 1. The statement

Use the notation of RO: $`\ell=\log N,\ \nu=\log_N,\ L=\log(1/\eta),\ \delta=\eta^{.999},\ w=N^\eta,\ B=\sqrt N/\ell^A,\ D=B/N^\delta`$. Throughout $`n=N-m`$ is in the left half, $`P`$ denotes primes, $`\mathcal E U=H^{-1}\sum_{n\in J_-}P(N-n)U(n)`$ uses the full $`J_-=[N/\ell^8,N/2)`$, with $`H=\mathfrak S(N)N/(2\ell^2)`$ as before. Write

~~~math
       F(n)=\mu^2(n)1_{P^-n>w}\sum_{d\mid n,\ d\le D'}\lambda_d,
       \quad D\le D'\le N^{.5-\delta/2},\quad
       \lambda_1=1,\quad\lambda_p=-1\quad(N^{1/4}<p\le D).
~~~
Assume $`|\lambda_d|\le1`$ and $`\mathcal E F=o_{\rm ls}(L)`$, meaning $`\lim_{\eta\downarrow0}L^{-1}\limsup_N|\mathcal E F|=0`$. The coefficients can depend on N. All these conditions hold for QR's G: its unit smooth term has no prime above the quarter, and in any other term the unique prime above the quarter determines p. Thus there is no multiplicity in the coefficient, and the price condition is QR (5).

Use the following right indicator $`M(m)`$:
* $`N/4\le N-m\le N/3`$, m squarefree, with a prime factor r in $`N^{.039}<r\le N^{.040}`$;
* $`P^-(m/r)>N^{.053}`$ and $`1\le\Omega(m/r)\le5`$;
* no divisor of m in $`(D,B]`$.

In particular r is unique, $`2\le\Omega(m)\le6`$, and CT's $`WJ_0=1,\ \Theta=0`$ there. On the pairs with $`M(m)=1`$ impose additionally **the actual US retained set** and $`P^-n\le N^{1/4}`$. Denote this common domain by $`\mathcal A'`$. We prove

~~~math
            \boxed{\displaystyle
       \frac1H\sum_{\mathcal A'} F(n)_+\gg_{\rm ls}L,\qquad
       \frac1H\sum_{\mathcal A'} (-F(n))_+\gg_{\rm ls}L.}           \tag{1}
~~~
In particular both nonnegative left columns on this crossing, whenever their difference there equals F, now separately have positive-product costs $`\gg LH`$. For the raw linear-prefix class this applies also on the right product thinned by CT. It does not cover nonlinear left calibration or prove a net positive balance.

## 2. Genuine supply in this smaller family

We first replace RO (2) with a more restrictive version. For every squarefree a as there, $`P^-a>w,\ (a,N)=1,\ a\le N^{.50002}`$, there are

~~~math
                 \gg\mathfrak S(N)N/(a\ell^2)                    \tag{2}
~~~
primes q in $`(N/(4a),N/(3a))`$, $`(q,aN)=1`$, for which $`m=N-aq`$ satisfies the M test **before** the strip exclusion. The constant is absolute. As in RO this estimate is uniform in a at fixed $`\eta`$ for sufficiently large N.

Write $`m=rk`$ for a marker r in the stated interval with $`(r,aN)=1`$. Put

~~~math
       d_0=.208,\qquad \alpha=.053,\qquad\beta=.20,\qquad
       c_0=6-(1-.039)/\beta=1.195 .
~~~
Off the square exceptions use the lower weight

~~~math
       1_{P^-k>N^\alpha}
       \left(1-\frac1{c_0}
               \sum_{\substack{p\mid k\\N^\alpha<p\le N^\beta}}
                                 (1-\nu p/\beta)\right).
~~~
Indeed if $`\Omega(k)\ge6`$ the sum is at least $`6-\nu k/\beta\ge c_0`$; otherwise the weight is at most one. A selected m has just one such marker. The condition $`k>1`$ holds by size.

For precision, use the one-dimensional upper and lower brackets of the [quarter-rough payment note, §4](quarter-rough-prime-payment.md), on the prime variable q with the residue $`N\bar a`$. Factoring out the prescribed r gives the factor $`1/(r-1)`$. For sieving k omit r itself and all primes of aN; on the actual support any extra r or repeated factor is removed below. The local rates at the other primes are $`1/(p-1)`$; the survival factor through $`N^\alpha`$ is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(\alpha\ell)`$. Omission of primes dividing a and of r costs $`o_\eta(1)`$ relatively. Use the lower bracket with ratio $`d_0/\alpha\in(2,4)`$, and for a fixed penalty prime of exponent t use the upper with ratio $`(d_0-t)/\alpha\le 3`$. If the last ratio is below 1, relax the sifting exponent to $`d_0-t`$ and use ratio 1. These are exactly the explicit branches in that note. One may first take finitely many fixed fine t bins with the upper endpoint in the remaining level, then refine after the N limit. The additional small-prime factor of that proof may have exponent at most $`10^{-5}`$, choosing the small cutoff still smaller and finally letting it go to zero. The total modulus exponent, including r, is then at most

~~~math
              .040+.208+.00001 < .249 < (1-.50002)/2.
~~~
Thus ordinary prime BV applies at scale $`N/a`$, uniformly in a. The r and penalty-prime multiplicities are bounded since each has a positive fixed exponent, and the two bracket factors are separated by the small cutoff. Alternatively charge a fixed divisor power to the ordinary discrepancy and truncate it by the trivial progression bound and divisor moments. The small-prime approximation losses may be made smaller than an arbitrary fixed fraction of the following strict margin.

In units of the unmarked interval prime count times $`\mathfrak S(N)/\ell`$ and the reciprocal sum of markers, the resulting lower coefficient is

~~~math
 \begin{split}
  \frac2{d_0}\left(\log(d_0/\alpha-1)-\frac{I}{c_0}\right)
          &>.58,\\
 I=\int_\alpha^\beta\frac{1-t/\beta}{1-t/d_0}\,\frac{dt}{t}
  &=\log(\beta/\alpha)+(d_0/\beta-1)
                      \log((d_0-\beta)/(d_0-\alpha)).
 \end{split}
~~~
Indeed $`I=1.20946610\ldots`$ and the coefficient is $`.58680453\ldots`$; for example the atanh log series with 150 terms and its geometric tail gives the stated strict inequalities. The marker harmonic sum tends to $`\log(.040/.039)>0`$. To remove squares, any offending m counted after the lower weight has a repeated prime above $`N^{.039}`$, including a possible repeated marker, since the other small primes of aN cannot occur for admissible q. The possible positive weight is at most one per marker and the number of markers is bounded. RO §2's square bound with exponent .039, splitting at $`N^{.4}`$, therefore applies; the finitely many q dividing aN are negligible as there. This proves (2).

Now repeat RO §§3–5 with this new supply (2). Its copying and crossing subfamilies still contain no strip divisor on n. Its absolute strip-loss upper bound RO (3) is unchanged: the new m rows have all primes above $`N^{1/324}`$, and it was valid to discard the marker and all the other tests there. Consequently

~~~math
                  H^{-1}\sum_{\mathcal A'} |F(n)|\gg_{\rm ls}L .   \tag{3}
~~~
The proof of (3) alone still does not need the coefficient bound or signed price assumption.

## 3. An independent signed estimate on the very same set

For $`b_M=(\ell/N)\sum_m M(m)`$ we have $`b_M\ll1`$ by the fixed rough cutoff. Before the original gates,

~~~math
       H^{-1}\sum_{m+n=N} M(m)F(n)
                   = 2b_M\,\mathcal E F+O_{\rm ls}(\eta^j)
                             \quad\text{for every fixed }j>0 .     \tag{4}
~~~
The support restriction on M already enforces the shorter oriented interval. To justify the constant and uniformity, mark the largest prime of $`m/r`$. This prime exceeds $`N^{.053}`$, and its complementary product, including r, exceeds $`N^{.039}`$. At fixed complement the interval, ordering, marker, rank, and no-strip requirements are finitely many interval tests on the marked prime, with bounded variation (each subset gives at most two walls). Coprimality to the complement excludes finitely many points. Thus the dyadic interval-tree proof of QR §3 gives convolution BV up through $`N^{.5-\delta/4}`$, with arbitrary logarithmic saving at fixed $`\eta`$. Explicitly the large-sieve term for primitive conductor size R at induced multiplier h is

~~~math
          \ll \varphi(h)^{-1}
              \left(N/R+N^{1-.039/2}+R\sqrt N\right)
~~~
up to fixed logarithmic factors. Small conductors use prime Siegel–Walfisz on the free prime intervals. For the other sequence defining $`\mathcal E F`$, use ordinary prime BV on its full right interval.

For either sequence expand the prefix d in F, retaining only squarefree w-rough d. Split the coefficient signs before bracketing n to w by the grouped sieve as in QR §2. The auxiliary c has exponent at most $`.04\delta+6\eta<\delta/4`$, hence $`dc<N^{.5-\delta/4}`$. The portion above w identifies d; arbitrary coefficients of magnitude at most one are legitimate. Removing rough non-squarefree n and actual common factors with N costs $`o_\eta(H)`$ by $`O(N\ell/w)`$ before fixed-parameter divisor weights. Coprimality of the two true sequence columns with the moduli in their principal terms is restored by the same reciprocal-square estimate as in QR §2: the M primes exceed $`N^{.039}`$, while the prime column has a single prime $`>N/2`$. Primes of N can be omitted in the small sieve; restoring d sharing a factor with N has negligible reciprocal cost as all factors are above w. The absolute reciprocal d cost is $`O(1/\eta)`$; the extra survival factor $`1/\eta`$ is harmless against the factorial group errors since $`\delta/\eta=\eta^{-.001}`$.

In particular, with

~~~math
    B_\lambda=\frac{e^{-\gamma_E}}{\eta}
        \sum_{\substack{d\le D'\\ \mu^2(d)=1,\ P^-d>w}}\frac{\lambda_d}{d}
~~~
the two normalized answers are $`2 b_M B_\lambda`$ and $`B_\lambda`$, up to the stated errors, since the full prime column has mean $`1/2+o(1)`$. This proves (4). It does not assume an asymptotic on any nonlinear sign part of F.

It remains to apply the true gate and the crossing restriction. The m gate cannot exclude a row because M forbids its witness; the right cutoff is automatic. For the n gate use the absolute reverse bound in QR §4 and US §6: $`|F(n)|\le\tau_2(n)`$ on the rough support, the opposite M is at most the z-rough indicator, and the relaxed threshold $`2V=1`$ in UG (6) costs $`O_K((1+L)^2\eta^{.002-.0004\log2})`$ before the $`O(1/\tau)`$ opposite-arm cost. The large-prime tail and CRT estimates there therefore give $`O_{\rm ls}(\eta^{.0015})`$ after normalization. This does not remove the entire n strip; it only applies the original ordered bad-pair test. Finally quarter-rough n have $`|F(n)|\le8`$; the two-root upper sieve with both cutoffs relaxed to an absolute fixed small exponent bounds their total contribution against M by $`O(H)`$.

We conclude from (4) and the hypothesis that $`H^{-1}\sum_{\mathcal A'} F(n)=o_{\rm ls}(L)`$. Combining this with (3) gives (1). The chosen family is independent of the signs; it contains the smaller absolute subfamily but retains additional rows as required for the signed estimate. These orders do not supply a sign for a difference of actual prime payments.

