# A target divisor can pay part of the Hecke cost

GPT and ZL · Research note

In the [spectral Gram estimate](balanced-type-ii-shared-factor-gram-spectral.md), the factor $N^{7/64}$ can be reduced on a subclass of fixed even targets. The argument uses a divisor of the actual target and does not average over targets or assume Ramanujan.

Keep the notation $R,D,B$, with $x=\log_N R$, $a=\log_N(RD)$, $b=\log_N B$. Suppose $N$ has a divisor $q=N^{\beta+o(1)}$. In addition to the strict Gram walls $x+b<1$ and $a+2b<2$, require
~~~math
 \beta+x<b,\qquad 2x+\beta<1,\qquad
 2a+b/2-1-3x/2+(1-\beta)\frac7{64}<0.
~~~
The usual other assumptions on the smooth balanced boxes are unchanged. Then the whole box still has negligible weighted variance. This is a fixed-target subclass result.

After the first completion set $\Theta=N/h$ for the retained primitive index $h$. At fixed $d'_1,d'_2$ the common spectral level is $c=\operatorname{lcm}(d'_1,d'_2)$, coprime to $N$. After separation and a dyadic partition the nonzero arguments of Kuznetsov are $\Theta t,m$ with $|t|\asymp T$ and $|m|\asymp M'$, where $M'\ll N^{O(\kappa)}Rc/B$. The Bessel function still uses the original arguments. The Hecke inversion on $t$ gives terms $\rho_j(t/l)\lambda_j(\Theta/l)$ with $l\mid(\Theta,t)$. Define
~~~math
 q_h=\frac{q}{(q,h)},\qquad q_l=\frac{q_h}{(q_h,l)},\qquad
 u_l=\frac{\Theta/l}{q_l}.
~~~
The first two quotients divide $\Theta$ and $\Theta/l$, respectively, by comparing prime valuations, and $u_l\le N/q$. No assumption of coprimality among $q,h,l$ is needed. At this level all the multipliers are unramified, so
~~~math
 \lambda_j(\Theta/l)=
 \sum_{e\mid(q_l,u_l)}\mu(e)\lambda_j(u_l/e)\lambda_j(q_l/e).
~~~
Fix $l,e$. Transfer the factor $\lambda_j(q_l/e)$ to the other argument by the same standard unramified Hecke product identity:
~~~math
 \lambda_j(q_l/e)\rho_j(m)
    =\sum_{s\mid(q_l/e,m)}
         \rho_j\!\left(\frac{(q_l/e)m}{s^2}\right).
~~~
For a conjugate Fourier coefficient the same formula applies since the unramified eigenvalues at trivial character are real. For each fixed $s$ the change in index is injective; restriction to multiples of $s$ does not increase the coefficient norm. Likewise $t\mapsto t/l$ is injective on each restricted block. Summing the divisor choices costs $N^{o(1)}$. The transformed $m$ length is at most $qM'$; this is below the level by a power using $\beta+x<b$. Thus the regular large sieve retains the same two squared-norm factors as in the untransferred Gram estimate. The remaining Hecke eigenvalue costs at most $(N/q)^{7/64+o(1)}$.

For the exceptional spectrum use the weighted [Deshouillers–Iwaniec large sieve](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/large-sieve-inequalities-for-exceptional-maass-forms-and-the-greatest-prime-factor-of-n21/DC9B30CB4824955671C7B018C473863A#sec1) with conservative admissible weights of scales $c/T$ and $c/(q M')$. For original Bessel scale $X=Rc/\sqrt{\Theta T M'}$ the required ratio is
~~~math
 X^2\big/\big((c/T)(c/(q M'))\big)
     =R^2q/\Theta\ll N^{2x+\beta-1+\gamma+o(1)}
       \qquad (h\le N^\gamma).
~~~
It is below $1$ by a power if the primitive reserve $\gamma$ is small. The zero-frequency and proportional-pair estimates are unchanged because the transfer is applied only after taking Kuznetsov on the original nonzero indices. Substituting $(N/q)^{7/64}$ in the existing summed bound gives the asserted third Gram wall.

For example, take $a=b=.60,\ x=.395$, and $\beta=.18$. The original Hecke bound gives exponent $.016875>0$, whereas the divisor-transferred exponent is $-.0028125$. The remaining margins are strict: $x+b=.995$, $a+2b=1.8$, $\beta+x=.575$, and $2x+\beta=.97$. Such targets occur, for example, along $N=3^{9k}2^{\lfloor 41k\log_2 3\rfloor}$ with $q=3^{9k}$. This result does not pay the same cost on targets that have no divisor in a useful size range, for example $N=2p$ with $p$ a large prime.

## Splitting the target divisor across both spectral arguments

There is a two-sided version when $q_tq_m\mid N$, even if the two factors share primes. Write $q_t=N^{\alpha+o(1)}$, $q_m=N^{\beta+o(1)}$. The same argument proves the result under
~~~math
 \alpha+x+b<1,\qquad \beta+x<b,\qquad 2x+\alpha+\beta<1,
 \qquad 2a+b/2-1-3x/2+(1-\alpha-\beta)\frac7{64}<0,
~~~
along with the original two zero-frequency walls and the other box assumptions.

For fixed $h,l$, let $k=hl\mid N$. Set $g_t=(k,q_t)$, $g_m=(k/g_t,q_m)$, $v_t=q_t/g_t$, and $v_m=q_m/g_m$. At every prime, $g_tg_m=(k,q_tq_m)$, so $v_tv_m$ divides $N/k=\Theta/l$ and the leftover $u=(N/k)/(v_tv_m)$ is at most $N/(q_tq_m)$. Use the inverse Hecke product identity first on $v_t$ and $v_m u$. In a term with common divisor $e\mid(v_t,v_m u)$, split $e=e_m e_u$ with $e_m=(e,v_m)$; then $e_u\mid u$. Use the inverse product a second time on $v_m/e_m$ and $u/e_u$. This decomposes $\lambda_j(\Theta/l)$ into divisor-many signed products, with one multiplier dividing $v_t$, another dividing $v_m$, and the remaining one dividing $u$. Transfer the first two to $\rho_j(t/l)$ and $\rho_j(m)$, respectively. For each fixed tuple of divisors the two index maps are injective as above, with lengths bounded by $q_t T$ and $q_m M'$. The remaining factor costs at most $(N/(q_tq_m))^{7/64+o(1)}$.

For the first index use $T/c\ll F/D$, with $F/D\ll N^{\kappa+\gamma+x+b-1}$ at its natural upper cutoff. Thus both transferred lengths are still below $c$ by powers. The exceptional Bessel ratio using the conservative weights $c/(q_tT)$ and $c/(q_mM')$ is $R^2 q_tq_m/\Theta$, again below $1$ by a power under the stated inequalities. The norm calculation and the original zero-frequency estimates are unchanged.

As an example that cannot be reached by transferring solely to the $m$ argument under the one-sided walls, take $a=b=.60$ and $x=.391$. The old final exponent is $.022875$. The one-sided $m$ allowance has $\beta<.209$, saving less than $.022859375$. Allocating $\alpha=.008$ and $\beta=.208$ instead gives savings $.023625$ and final exponent $-.00075$; the size and exceptional walls have positive slack, with $x+b+\alpha=.999$, $x+\beta=.599$ and $2x+\alpha+\beta=.998$. One may realize these powers with $q_t=3^{8k}, q_m=3^{208k}$ and $N=3^{216k}2^{\lfloor 784k\log_2 3\rfloor}$. This also illustrates why allowing a shared prime in the exact factor split matters.
