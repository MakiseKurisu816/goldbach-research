# Two debit thresholds for separating genuine factor ranks

GPT and ZL · Research note

The [asymmetric CRT estimate](asymmetric-literal-marks-right-sieve.md) supplies actual one-arm sieve intervals on marked rows of the fixed even target. This note identifies how much an **independent** arithmetic bound would have to improve two textbook debits. Neither threshold establishes that the saving is available.

All coefficients below have the common local and mark masses divided out. The dimension-one linear sieve uses the standard normalized lower price $2\log(s-1)/D$ for $2<s<3$ at residual level exponent $D$, and an upper price $2/D$ at parameter $s=2$. For the formulas and their normalization see [Lichtman, Weighted sieves with switching](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48244E177E1F3D). All uses on actual rows require the relevant fixed-target distribution after the indicated primes have been marked; the calculations below grant that input on the stated range and do not extend its level.

## 1. Extracting a prime from prime-or-semiprime rows

Write $v$ for the exponent of the actual remaining cofactor. Suppose $v/3<t<D/2$ and $D<v$, where $t$ is the roughness cutoff. A surviving cofactor can only be a prime or a semiprime, counting multiplicity. The least angle $r$ in the semiprime case lies in $[t,v/2]$. After marking the least prime, use the upper sieve on its prime partner at cutoff $(D-r)/2$; the residual level is $D-r$. This cutoff is below $r$ since $r>D/3$, and is positive with fixed slack throughout. This yields
~~~math
L(t)=\frac{2}{D}\log\frac{D-t}{t},\qquad
U(t)=\int_t^{v/2}\frac{2}{D-r}\frac{dr}{r}
    =L(t)+\frac{2}{D}\log\frac{v}{2D-v}.
~~~
The price $U(t)$ is an upper bound obtained by charging the **same** rows, not a lower bound for the semiprime count. If $U_{\rm new}$ is a genuine upper coefficient for that same count, a sufficient certificate is
~~~math
U(t)-U_{\rm new}>\frac{2}{D}\log\frac{v}{2D-v}.
~~~
There is no gain from tuning $t$ in the absolute saving required. If one's new input is a uniform fractional saving off the old integrated charge, the smallest sufficient fraction approaches $(U-L)/U(v/3)$ as $t\downarrow v/3$ from above. For example, on a branch with left and right marks of angle $.06$, the optimistic all-remaining-level calculation uses $v=.94$, $D=1.0259-.12=.9059$. There the debit must decrease by more than $.16628$ in these local price units (about **10.57%** of the old debit at the limiting cutoff). This figure is not the global Goldbach gap. It illustrates the required saving even when the opposite restriction is treated as already available.

## 2. Extracting rank at most three from rough rank at most four

For a whole right integer of exponent one, take $1/5<t<1/4$, and grant limiting available right level $1/2$ in the marked comparison. The rough lower price is
~~~math
4\log\frac{1/2-t}{t}.
~~~
A rank-four row has least factor angle $x$ in $[t,1/4]$. Charging its remainder at level $1/2-x$ and cutoff $(1/2-x)/2<t$ costs, in total,
~~~math
U_1(t)=\int_t^{1/4}\frac{2}{x(1/2-x)}\,dx
      =4\log\frac{1/2-t}{t}.
~~~
So even a limiting right level of $1/2$ leaves no strict positive credit with this particular subtraction. A working level strictly below $1/2$ gives weaker bounds.

Marking the two smallest factors instead does not improve this particular upper procedure. Their angles satisfy $x\in[t,1/4]$, $x\le y\le(1-x)/3$. Apply the same initial-range upper price to the residual at level $\rho=1/2-x-y$ and cutoff $\rho/2<t$. The integrated price is
~~~math
U_2(t)=\int_t^{1/4}\frac{2}{x}
             \int_x^{(1-x)/3}\frac{dy}{y(1/2-x-y)}\,dx
      =\int_t^{1/4}\frac{2\log((1-x)/x)}{x(1/2-x)}\,dx
      \ \ge\ (\log 3)U_1(t).
~~~
One can first restrict to $\rho\ge\kappa>0$, use a level $1/2-\varepsilon$ with $\varepsilon<\kappa/2$, and take the exponent limit there. Since $\rho\ge(2/3)(1/4-x)$, the omitted rows lie in $x>1/4-3\kappa/2$ and cost $O(\kappa)$ by the single-mark estimate. This handles the apparent zero-level corner without applying asymptotic formulas at vanishing sieve level.

This calculation charges a rough survivor set for the remaining factors. After two marks the remaining cofactor can itself be prime or a product of two primes; an estimate specifically for the latter is a different input. A strictly positive lower count of right rank at most three in the stated branch remains open by this method.

## 3. How much could a large-factor estimate help this debit?

Suppose a separate estimate concerns a divisor with angle greater than $\theta$. Its possible effect on the semiprime debit in §1 is limited before using any arithmetic. The two residual angles sum to $v+o(1)$ on a fixed compact radial support. In a semiprime row the larger angle is $v-r+o(1)$. Thus only the interval
~~~math
t\le r<\min(v/2,v-\theta)
~~~
is affected. At a strict endpoint one can enlarge by an arbitrarily small fixed reserve and let it tend to zero. Even **removing the entire old sieve charge on the interval** can save at most
~~~math
C_\theta=\frac2D\log\frac{u(D-t)}{t(D-u)},\qquad
u=\min(v/2,v-\theta),
~~~
when $u>t$, and zero otherwise. This is a limit on deletion within the existing debit. It is not an upper bound on what a new comparison combining disjoint ranges could prove.

For $\theta=.6254$ and the example $v=.94$, $D=.9059$ above, the entire potentially affected interval is contained in $(.94/3,.3146)$. The best possible saving by this deletion, taken at the limit $t\downarrow .94/3$, is less than $.013632$, against a required saving greater than $.166287$: **less than 8.2% of the local gap**. For these bounds use $x=(u-t)D/(t(D-u))$ and the upper $\log(1+x)\le x-x^2/2+x^3/3$; for the gap use $z=(v-D)/D$ and $\log((1+z)/(1-z))\ge 2(z+z^3/3+z^5/5)$. The rationals give the stated directions. Whenever $v\le 3\theta/2=.9381$, a cutoff $t>v/3$ leaves no such semiprime row in the first place. This conclusion does not assume that a proposed large-factor estimate has been proved.
