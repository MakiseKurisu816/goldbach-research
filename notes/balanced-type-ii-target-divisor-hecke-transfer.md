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
