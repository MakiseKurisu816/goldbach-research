# A bounded, predetermined thinning of both right products

Use [US](unit-prime-shoulder.md), [QR](quarter-rough-crossing.md) and [BM](largest-prime-bin-matching.md). The right multipliers below are independent of **all** observed prime payments and pair counts. Both are between zero and one on actual integers. This is not a common rescaling of a signed identity: on the positive product the multiplier has value **one** on primes in the calculation before they are subtracted. The corresponding prime correction survives without a small multiplier.

## 1. Result, with three different uses of the left columns

Retain the original orientation $`m=N-n>N/2,\ n\in J_-=[N/\ell^8,N/2)`$, $`\ell=\log N,\ H=\mathfrak S(N)N/(2\ell^2),\ b_U=(\ell/N)\sum U(n),\ \mathcal E U=[P,U]/H`$. As in US, let $`w=N^\eta,\ z=N^\tau,\ \tau=10^{-8}/((K+1)(1+\log(1/\eta)))`$, with the same K, right shoulder $`\Theta`$, cap and retained set. First take N to infinity at fixed $`\eta`$, then $`\eta\downarrow0`$. Set $`Q=P+S_B,\ J_0=\rho_\tau-Q`$, with $`\rho_\tau=\mu^2 1_{P^->z}`$. A left U can be either column of QR, also after restriction to the classes of BM or scaling by factors in $`[0,1]`$ constant on those classes, as in BM §4.

We construct $`0\le W(m)\le1,\ 0<\alpha_\tau\le1`$, and a deterministic $`\kappa_\tau=2e^{-\gamma_E}\alpha_\tau/\tau`$, such that

~~~math
 \begin{gathered}
    363<\kappa_\tau<664,\\
    \mathscr P_c(U)=\sum_{\rm ret} W(m)J_0(m)U(n),\qquad
    \mathscr N_c(U)=\sum_{\rm ret}\alpha_\tau\Theta(m)U(n),\\
    \mathscr N_c(U)/H=\kappa_\tau b_U+O_{\rm ls}(\eta^{.0015}),\\
    \mathscr P_c(U)/H=\kappa_\tau b_U-\mathcal E U
                                      +O_{\rm ls}(\eta^{.0015}).
 \end{gathered}                                                    \tag{1}
~~~
The bounds on the coefficient are deliberately simple, not optimized. The right sums still consist of nonnegative assignments on the same disjoint supports (possibly smaller), with neither ordered exclusion relaxed. No row uses more of either right product than it did previously.

There are three interpretations.

* For the unmodified QR columns $`A^\star,B^\star`$, the prime-payment comparison is unchanged, with $`O_{\rm ls}(1+L)`$ upper bounds on the two products **divided by H alone**, instead of $`O_{\rm ls}((1+L)/\tau)`$, where $`L=\log(1/\eta)`$.
* For the predetermined lower and upper columns of BM §4, using any fixed small $`v>0`$, the two products divided by H alone are $`O_{\rm ls}(1+\log(1/v))`$, independent of $`\eta`$ in that limit. The two comparisons enclose $`g(N)/(2H)`$ up to $`O_{\rm ls}(\eta^{.0015})`$, with width $`O(v\log(e/v))+O_{\rm ls}(\eta^{.0015})`$. Neither the left nor the right multipliers here use any measured prime or pair prices.
* For the exact BM calibration, with its stated use of measured **crossing-composite** prices on the left only, both products divided by H alone are $`O_{\rm ls}(1)`$ and

~~~math
       \frac{g(N)}{2H}
       =\mathcal E B^\#+
            \frac{\mathscr P_c(A^\#)-\mathscr N_c(A^\#)}H
                                    +O_{\rm ls}(\eta^{.0015}).      \tag{2}
~~~
In particular the right construction does not remove the need for calibration in this third, exact bounded-cost version.

## 2. A polynomial for the actual number of prime factors

Use $`\nu=\log_N,\ s=1/324,\ u_j=s4^{-j}`$ for $`j=0,1,\ldots`$ while $`u_j>\tau`$. Take half-open bands of primes

~~~math
        \mathcal B_j=\{p:\ l_j<\nu p\le u_j\},\qquad
        l_j=\max(\tau,u_j/4),\quad \lambda_j=\log(u_j/l_j).
~~~
Write $`k_j(m)=\#\{p\in\mathcal B_j:p\mid m\}`$ with distinct primes. For every positive integer $`m\le N`$ one has

~~~math
       0\le k_j(m)\le M_j,\qquad
           M_j=4/u_j=1296\cdot4^j .
~~~
This is a deterministic integer bound, since $`k_j l_j<1`$ when the count is nonzero. Put

~~~math
 \begin{split}
   D_j&=2\left\lceil18\cdot2^j(1.85+.35j)\right\rceil,\qquad
   t_j(k)=\frac{M_j+1-2k}{M_j-1},\\
   R_j(k)&=\frac{1+T_{D_j}(t_j(k))}
                  {1+T_{D_j}(t_j(0))},\qquad
          W(m)=\prod_j R_j(k_j(m)),
 \end{split}                                                       \tag{3}
~~~
where $`T_d(\cos t)=\cos(dt)`$ is the Chebyshev polynomial, also satisfying $`T_d(\cosh t)=\cosh(dt)`$. Each $`D_j<M_j`$. We have $`R_j(0)=1`$, and as $`t_j([1,M_j])=[-1,1]`$,

~~~math
 0\le R_j(k)\le \operatorname{sech}^2
       \left(\tfrac{D_j}{2}\operatorname{arcosh}
                          \tfrac{M_j+1}{M_j-1}\right)
   \le 4e^{-3.7-.7j}<.1\cdot2^{-j}
              \qquad(1\le k\le M_j).                              \tag{4}
~~~
Here $`\operatorname{arcosh}((M+1)/(M-1))=2\operatorname{artanh}(1/\sqrt M)\ge2/\sqrt M`$. In particular $`W\in[0,1]`$ on every actual row. A prime m in the interval and a product in $`S_B`$ have no factor at most $`N^s`$; thus $`W=1`$ on both. We have the exact identity

~~~math
                   WJ_0=W\rho_\tau-Q.                             \tag{5}
~~~
All primes and all $`S_B`$ are zeros of the left hand side, not just in a mean-value model. A shoulder row cannot be simultaneously charged as positive: the two original supports are disjoint on the retained set by US §1, and (3) can only decrease a charge.

For divisors use the polynomial identity

~~~math
        R_j(k)=\sum_{i=0}^{D_j}r_{j,i}\binom{k}{i},
        \qquad r_{j,i}=\Delta^i R_j(0),\quad |r_{j,i}|\le2^i.      \tag{6}
~~~
The bound follows from the alternating sum of the values at $`0,\ldots,i`$ and (4). Hence $`W(m)=\sum_{d\mid m}r(d)`$, over squarefree d made up of at most $`D_j`$ primes per band, with $`|r(d)|\le2^{\omega(d)}`$. Crucially, this entire expansion is short:

~~~math
 \log_N d\le\sum_j u_jD_j
    \le \frac{36}{324}\sum_{j\ge0}2^{-j}(1.85+.35j)
                            +\frac2{324}\sum_{j\ge0}4^{-j}
     =\frac{4.4}{9}+\frac8{972}<.49712 .                          \tag{7}
~~~
The reciprocal absolute cost $`\sum_d |r(d)|/\varphi(d)`$ is at most $`\prod_{z<p\le N^s}(1+2/(p-1))\ll_{\rm ls}(s/\tau)^2`$. The exponent bound is uniform, not one such allowance per band.

## 3. A deterministic scale and the model tail

Define deterministic numbers

~~~math
       h_j=\sum_{i=0}^{D_j}r_{j,i}\frac{\lambda_j^i}{i!},
       \qquad \alpha_\tau=\prod_j h_j .                            \tag{8}
~~~
The model formula is $`h_j=\mathbb E R_j(Z_j)`$ for a Poisson variable of mean $`\lambda_j`$, by factorial moments in (6). This is an evaluation of a finite polynomial, not any independence hypothesis on the integers of interest.

The Poisson variable is not bounded by $`M_j`$. Even degree gives $`R_j(k)\ge0`$ also for $`k>M_j`$, and (6) gives $`|R_j(k)|\le3^k`$ there. Since $`\lambda_j\le\log4`$, the contribution relative to $`e^{-\lambda_j}`$ of that tail is bounded by

~~~math
          \sum_{k>M_j}\frac{(3\log 4)^k}{k!}
               \le 2\left(\frac{3e\log 4}{M_j+1}\right)^{M_j+1}
               \le10^{-20}2^{-j}.
~~~
By (4) it follows that

~~~math
  e^{-\lambda_j}\le h_j\le e^{-\lambda_j}
       \left(1+.1\,2^{-j}(e^{\lambda_j}-1)+10^{-20}2^{-j}\right).
~~~
Multiplying, $`\prod_j e^{-\lambda_j}=\tau/s`$ and

~~~math
          \tau/s\le\alpha_\tau\le(\tau/s)\exp(.60001)<1
~~~
for sufficiently small $`\eta`$. In particular $`363<2e^{-\gamma_E}/s\le\kappa_\tau\le 2e^{-\gamma_E}\exp(.60001)/s<664`$. These bounds concern only the coefficient of $`b_U`$, not the final prime margin.

## 4. From the actual residue class to the two sums

Consider $`[W\rho_\tau,U]`$ on the full oriented interval first. The left columns have the ordinary convolution BV estimate to $`N^{.5-\delta/4}`$ with arbitrary logarithmic saving, by QR §3 and BM §4. They are nonnegative, squarefree w-rough composites, bounded at fixed $`\eta`$, with $`b_U\ll_{\rm ls}1+L`$. Expand (6)–(7) in d, split signs, and sieve m to z by the grouped brackets of US §3. With $`\xi=10^{-5}`$ use orders $`2\lfloor\xi/(100\tau)\rfloor+2i`$ in the logarithmically halved bands and the adjacent corrections. The auxiliary modulus c has

~~~math
               \log_N c\le .04\xi+6\tau,\qquad
               dc<N^{.498}<N^{.5-\delta/4}
~~~
for all sufficiently small $`\eta`$. The part above z of the modulus dc determines d. Thus the actual residue $`n\equiv N\bmod dc`$, the two interval endpoints, and the coefficients in (6) are covered by the stated BV bound. For example $`\omega(d)\le1/\tau`$ is bounded at fixed $`\eta`$, charged only against this fixed-parameter discrepancy. The c bracket costs are at most logarithmic there.

Sieved primes dividing N may first be omitted: a hit on such a prime forces it to divide the true w-rough left row, hence it exceeds w. Their total unweighted cost is $`O(N\ell/w)`$, also covering $`(d,N)>1`$, before fixed-parameter weights or divisor powers. On the rough survivors the projection removing prime squares above z has cost $`O(N/z)`$ before such factors. To restore coprimality in the BV main terms, a common prime of n and the modulus must exceed w. In detail, keep the totient weight $`1/\varphi(dc)`$; terms with a given prime $`p>w`$ in dc cost at most $`O_\eta((\log N)^{O(1)}/p)`$ in absolute harmonic weight by the Euler product and $`|r(d)|\le2^{\omega(d)}`$. Each n has $`O_\eta(1)`$ possible primes, so their effect is $`o_\eta(H)`$ after summation. No assertion about nonreduced residue classes is used.

The common small-prime survival in the model is $`(1+o_\eta(1))\mathfrak S(N)e^{-\gamma_E}/(\tau\ell)`$. The factorial group errors of US §3, namely a constant times $`\sum_i C_0^{k_i+1}/(k_i+1)!`$ with the orders above and an absolute $`C_0`$, are superpower-small in $`\eta`$ even after multiplication by $`(1+L)(s/\tau)^2/\tau`$. This pays the **absolute** cost of the signed expansion. The remaining signed factor is

~~~math
 \sum_{\substack{d\\(d,N)=1}}\frac{r(d)}{\varphi(d)}
  =\prod_j\left(\sum_{i=0}^{D_j}r_{j,i}
    \sum_{\substack{p_1<\cdots<p_i\in\mathcal B_j\\p_1\cdots p_i\perp N}}
                         \prod_{a=1}^i\frac1{p_a-1}\right)
  =\alpha_\tau+o_\eta(1).                                         \tag{9}
~~~
For fixed $`\eta`$ there are finitely many bands and degrees; the reciprocal prime theorem gives each band sum $`\lambda_j+o_\eta(1)`$, omitting primes of N changes it by $`O(\ell/z)`$, and repetitions have a reciprocal-square tail $`O(1/z)`$. This justifies (9) on the actual sequence of even N before any limit in $`\eta`$. The unit is included in every band.

Consequently, using $`\simeq`$ as in QR for errors smaller than every fixed power of $`\eta`$ in the indicated iterated sense,

~~~math
     [W\rho_\tau,U]/H\simeq (2e^{-\gamma_E}/\tau)\alpha_\tau b_U.
~~~
By (5) the unrestricted positive sum subtracts exactly $`\mathcal E U`$ and the $`o_\eta(1)`$ term $`[S_B,U]/H`$ already bounded in QR §3. Returning to the retained pairs loses at most the old nonnegative gate loss of QR §4 because $`0\le WJ_0\le J_0`$ on the actual interval. For the negative sum use the original capped and retained formula (8) of QR multiplied by the single deterministic $`\alpha_\tau`$; this is at most one and changes no gate or cap. This proves (1). In particular the two estimates use the **same** left test and the **same** retained products as before apart from the displayed fractional thinning. The three claims of §1 now follow by substitution in QR (3) and BM §4.

## 5. Scope of the saving

For any permitted U, (1) implies $`\mathcal E U\le\kappa_\tau b_U+O_{\rm ls}(\eta^{.0015})`$, but its coarse constant by itself is not a useful strict Goldbach margin. There is no claim that the raw price of every product has fallen by a uniform factor on every integer. Rather each has only decreased pointwise, and the common mean coefficient has changed from $`2e^{-\gamma_E}/\tau`$ to a bounded quantity without changing the subtracted prime amount. Thus the problem is still the **difference** of the residual products against the available payment, and (1) provides no estimate that they leave a strictly positive gap.

