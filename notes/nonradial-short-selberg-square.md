# A nonradial short Selberg square for the simultaneous prime and rank-two through rank-four price


## Result and scope.

Use the notation and inputs of the finite composite square,
signed complement, and disjoint signed core notes.
Thus $`N`$ is an individual even integer tending to infinity, $`L=\log N`$,

$$
C_N=\prod_{p>2}(1-(p-1)^{-2})\prod_{p\mid N,\ p>2}\frac{p-1}{p-2},
 \quad H_N=C_NN/L^2,\quad
 [F,J]=H_N^{-1}\!\!\sum_{\substack{n+m=N,\ (n,N)=1\\n,m>N/L^4}}
       F(n)J(m).
$$

Write $`P`$ for the prime indicator, $`\mathfrak g=[P,P]`$,
$`g(t)=3t_+^4-2t_+^6`$, $`Q(n)=\sum_{d\mid n}\mu(d)g(1-2\log_n d)`$,
$`\delta=10^{-30}`$,
$`W=\mu^2Q1_{P^->N^\delta,\ 2\le\Omega\le25}`$,
$`U=W_+1_{2\le\Omega\le4}=U_{23}+U_4`$, and $`F_<=F1_{n<N/2}`$.
Here $`W_\pm=\max(\pm W,0)`$ and the subscripts $`23,4`$ select those ranks.
For a nonnegative compact source $`X`$ as in the finite-square proof
(fixed prime product ranks, all angles bounded below by a fixed
positive constant, ordinary angular cuts and piecewise Lipschitz weights),
let $`d(X)`$ be its angular mass under
$`(h!)^{-1}\prod_i x_i^{-1}\,dx_1\cdots dx_{h-1}`$ on $`\sum x_i=1`$,
summed over ranks, with $`d(P)=1`$.
For $`M`$ the full central range or its lower half, set $`c_M=1`$ or $`1/2`$.
The claim is

$$
[1_M(P+U),X]\le c_M\,K\,d(X)+o(1),\qquad K=8.692644.       \tag{1}
$$

This saves more than $`.286522`$ over $`431/48`$ in the earlier short-square
price and explicitly includes the prime rows. The improvement concerns
an upper price, not a positive lower bound for $`\mathfrak g`$.


## Diagonal variables.

Fix $`0<a<1/4`$, $`D=N^a`$. For squarefree $`r`$ coprime to $`N`$ put
$`h(r)=\prod_{p\mid r}(p-2)^{-1}`$, and set $`h=0`$ elsewhere.
Write $`H(B)=\sum_{r\le B}h(r)`$ and $`H=H(D)`$.
For a fixed bounded nonnegative step function $`w`$ on $`[0,1]`$, let

$$
s_p=\log_D p,\quad z(s)=s w(s),\quad
 c=1+\int_0^1(1-t)w(t)\,dt,\qquad
 Y(r)=c-\sum_{p\mid r}z(s_p).
$$

Only $`r\le D`$ occur. Set

$$
\lambda(d)=\frac{\mu(d)\varphi(d)}{H}
           \sum_{\substack{r\le D\\d\mid r}}h(r)Y(r),
 \qquad S(n)=\left(\sum_{d\mid n}\lambda(d)\right)^2.
$$

These coefficients vanish unless $`d\le D`$ is a squarefree unit.
Since $`\sum_{p\mid r}s_p\le1`$, $`|Y(r)|=O_w(1)`$ and
$`|\lambda(d)|\ll_w\varphi(d)h(d)\le \tau(d)`$ up to a fixed constant.
For squarefree unit $`r`$, Möbius inversion gives
$`\sum_{r\mid d}\lambda(d)/\varphi(d)=\mu(r)h(r)Y(r)/H`$ when $`r\le D`$,
zero otherwise. On expanding $`\varphi((d,e))=\sum_{r\mid(d,e)}1/h(r)`$
for the allowed $`d,e`$, one obtains exactly

$$
\sum_{d,e}\frac{\lambda(d)\lambda(e)}{\varphi([d,e])}
 =\frac{1}{H^2}\sum_{r\le D}h(r)Y(r)^2 .                    \tag{2}
$$

The nonradial feature is that $`Y(r)`$ uses the individual prime
coordinates of the diagonal variable, not only $`\log_D r`$.


## Uniform asymptotics of the coefficients.

The same Euler product as in the signed-complement proof gives
$`H\sim aL/(2C_N)`$ and

$$
\sup_{0\le v\le1}|H(D^v)/H-v|=o(1).
$$

Indeed the fixed positive exponent asymptotic and monotonicity give
uniformity by a finite mesh, including zero since $`H\to\infty`$.
We give the details needed for inserting marked primes. For $`0\le v\le1`$
the normalized weighted first moment is

$$
\frac1H\sum_{r\le D^v}h(r)\sum_{p\mid r}z(s_p)
   =\int_0^v(v-t)w(t)\,dt+o(1) .                            \tag{3}
$$

Expand by $`p`$, replace $`H_p(D^v/p)`$ (excluding multiples of $`p`$)
by $`H(D^v/p)`$, and use the uniform estimate above. In this replacement
the error is $`O(\sum_p h(p)^2|z(s_p)|)=O_w(1/\log D)`$, since
$`H(B)-H_p(B)\le h(p)H`$ for $`B\le D`$. Also
$`\sum_{p\le D}h(p)|z(s_p)|=O_w(1)`$.
The measures $`\sum_{p\le D}h(p)s_p\,\delta_{s_p}`$ converge to
Lebesgue measure by $`\sum_{p\le B}(\log p)/p=\log B+O(1)`$:
replacing $`1/(p-2)`$ by $`1/p`$ costs $`O(1/\log D)`$ and primes dividing
$`N`$ cost $`O(\log L/\log D)`$ by splitting at $`L`$.
The bounded step discontinuities have zero limiting measure.
The resulting convergence against $`(v-t)_+w(t)`$ is uniform in $`v`$
by Lipschitz continuity in that parameter. This proves (3).
Excluding one extra prime $`q>N^\delta`$ throughout (3) or in the
unweighted sum costs $`O_w(h(q))`$ by the uniform bound on the inner
sum of marks.

In particular $`\lambda(1)=1+o(1)`$. For every unit prime
$`N^\delta<q\le D`$, apply (3) at $`v=1-s_q`$, removing $`q`$ and using
$`\varphi(q)h(q)=1+O(1/q)`$. Uniformly, with $`s=s_q`$,

$$
\begin{split}
 1+\lambda(q)
 &=1-(1-s)(c-z(s))+\int_0^{1-s}(1-s-t)w(t)\,dt+o(1)\\
 &=s+s(1-s)w(s)-\int_0^1 b(s,t)w(t)\,dt+o(1)=:U_w(s)+o(1),\\
 b(s,t)&=\min(st,(1-s)(1-t)).
 \end{split}                                               \tag{4}
$$

No continuity of $`w`$ at $`s`$ was used: the actual point value remains
in the isolated term. Likewise, expanding the weighted second moment
in (2), a repeated prime gives $`\int_0^1 t(1-t)w(t)^2\,dt`$,
and the ordered distinct primes give
$`\int\!\!\int(1-s-t)_+w(s)w(t)\,ds\,dt`$.
Indeed the same prime sums apply twice; the omitted diagonal is
$`O(\sum_p h(p)^2z(s_p)^2)=o(1)`$ and dropping the coprimality of
the two marks from the remainder costs at most a constant times
$`\sum_p h(p)^2|z(s_p)|\sum_q h(q)|z(s_q)|=o(1)`$.
Subtracting the square of the first moment gives

$$
H^{-1}\sum_{r\le D}h(r)Y(r)^2
  =J(w)+o(1),\qquad
 J(w)=1+\int_0^1s(1-s)w(s)^2\,ds
          -\int_0^1\!\!\int_0^1b(s,t)w(s)w(t)\,ds\,dt.       \tag{5}
$$



## Real arithmetic price.

Expansion of $`S(n)`$ uses the progression $`m\equiv N\bmod[d,e]`$
with $`[d,e]\le D^2=N^{2a}`$. The coefficient aggregated at each
squarefree modulus $`q`$ is $`O_w(\tau(q)^4)`$, since there are at most
$`3^{\omega(q)}`$ pairs. The fixed gap $`1/2-2a>0`$ permits ordinary
product Bombieri--Vinogradov as proved in the finite-square note,
or ordinary Bombieri--Vinogradov for $`P`$. More explicitly, if $`E(q)`$
is the maximal progression error of the compact source in the
required interval, then $`\sum E(q)\ll_A N L^{-A}`$ for arbitrary
fixed $`A`$. The crude bound $`E(q)\ll_X N\tau(q)/q+1`$ and the usual
divisor moments give $`\sum\tau(q)^8 E(q)\ll_X NL^{O(1)}`$.
Cauchy absorbs the coefficient with an arbitrary log saving.
The source may be approximated by prime boxes of relative width
$`L^{-B}`$ before applying the same estimate, with $`B`$ fixed large
for the desired saving. No smoothing of the Selberg coefficients
themselves is required.

The unit condition may be restored with power saving, since a
nonunit source has a prime divisor of $`N`$ above $`N^\epsilon`$ for
a fixed $`\epsilon>0`$, while $`S(n)\ll_w N^{o(1)}`$. In the principal
averages, dropping the requirement $`(m,q)=1`$ costs
$`O(L^{O(1)}N^{-\epsilon})`$ in the harmonic modulus sum per source
integer, by summing over each of its boundedly many prime factors.
The source interval has mass $`(c_M d(X)+o(1))N/L`$; for the smaller
$`n`$ the source $`m`$ is on the upper half. Thus (2) and (5) give

$$
[1_M S,X]=c_M\,\frac2a J(w)d(X)+o(1).                       \tag{6}
$$

This is a true main term for the auxiliary square only.


## Majorization using only singleton constraints.

Put $`u(x)=4x(1-x)\sqrt{3-8x(1-x)}`$ on $`[0,1/2]`$.
Then $`u(x)^2=1-g(1-2x)`$, and $`u`$ is nondecreasing. Impose

$$
U_w(s)\ge u(s/4)\quad(0\le s\le1).                   \tag{7}
$$

On the central range for all sufficiently large $`N`$, $`D<n^{1/4}`$,
since $`a<1/4`$ is fixed. For a prime divisor $`q\le D`$ of a retained
integer, $`x=\log_nq\le s_q/4`$ and (4) gives
$`\lambda(q)\ge u(x)-1-o(1)`$. For $`q>D`$ the same inequality holds
with $`\lambda(q)=0`$. Whenever every pair of prime factors exceeds
$`n^{1/4}`$ in product, the inner sum on a squarefree row is at least

$$
1-k+\sum_{i=1}^k u(x_i)-o(1),                         \tag{8}
$$

where $`x_i<1/4`$ are the $`k`$ small angles. Larger singletons are
absent. For a prime $`S=1+o(1)`$, and rank two follows immediately
since there is at most one small angle and $`Q=u(x)^2`$ at the lesser angle.

At rank three there are at most two small angles. If there is
at most one such angle, $`Q\le u(x)^2`$ at the least angle $`x`$:
the possible positive pair term is no larger than one of the two
other singleton terms, by monotonicity of $`g`$. If two angles
$`x\le y<1/4`$ have $`T=x+y\le1/4`$, the rank-three identity from the
symmetric-core proof gives

$$
-Q/(xy)\ \ge\ 496T^4-1440T^3+1512T^2-672T+96>0.
$$

The polynomial decreases up to $`1/4`$, where it equals $`31/16`$.
Thus no positive charge arises when a pair divisor could occur.
Otherwise $`T>1/4`$ and
$`Q=u(x)^2-g(1-2y)+g(1-2T)`$. If $`x\le.03`$, the last two arguments
are in $`[.44,.56]`$, where $`g'>.8`$, so $`Q\le48x^2-1.6x\le0`$.
For $`.03\le x\le y\le.25`$, $`T\ge.25`$, the exact integer replay below
checks $`u(x)+u(y)>1`$ and

$$
(u(x)+u(y)-1)^2-Q=2(1-u(x))(1-u(y))-g(1-2T)>0.
$$


At rank four $`Q=192\prod x_i\,A`$, $`A=3-10\sum x_i^2`$.
If $`A>0`$, every pair sum exceeds $`1/4`$ by Cauchy, and $`Q\le3A/4`$.
For $`k=0`$ the inner sum is $`1+o(1)`$. For $`1\le k\le3`$, the tangent
at $`1/4`$ of the convex function
$`u(x)/x=4(1-x)\sqrt{1+2(1-2x)^2}`$ gives
$`u(x)\ge b_1x-b_2x^2`$ with $`b_1=5\sqrt6/2`$, $`b_2=4\sqrt6`$.
Convexity follows since both positive factors are decreasing convex.
Writing $`T`$ for the sum of the $`k`$ small angles, Cauchy on the others
and completing the square show that (8), before the $`o(1)`$ error,
is at least

$$
1-k+b_1T-b_2(.3-.1A)+\frac{b_2(1-T)^2}{4-k}
 \ \ge\ 1-k+b_1-.3b_2-\frac{(4-k)b_1^2}{4b_2}+.1b_2 A
 \ >\ .22+.97A .
$$

Its square exceeds $`3A/4`$ by the arithmetic-geometric mean inequality.
Consequently $`S`$ majorizes $`P+U`$ up to a uniform $`o(1)`$ on this
carrier, and is nonnegative outside. The carrier paired with $`X`$
is $`O_\delta(1)`$ by the ordinary upper sieve to $`N^\delta`$,
so the uniform error is admissible in (6).


## Integer certificate for (7) and (5).

For $`0<s<1`$ condition (7) follows from

$$
w(s)\ \ge\ \max\left(0,h_0(s)+\int_0^1
                  \min\left(\frac{t}{1-s},\frac{1-t}{s}\right)w(t)\,dt\right),
 \qquad h_0(s)=\frac{(1-s/4)\sqrt{3-2s+s^2/2}-1}{1-s}.
$$

At $`0,1`$ use (4) directly. The function $`h_0`$ decreases: putting
$`v=1-s`$, its derivative has the sign of
$`9+3v-v^2-v^3-8\sqrt{3/2+v+v^2/2}<0`$, as follows by squaring the
larger $`9+3v`$. On the $`i`$th equal cell $`[l,r]=[i/n,(i+1)/n]`$
bound $`h_0`$ at $`l`$. For $`t<1-r`$ bound the kernel by $`t/(1-r)`$;
for $`t>1-l`$ by $`(1-t)/l`$; and on the intervening cell by one.
Empty edge pieces contribute zero. These are pointwise upper
bounds throughout the closed cell, so either step value at a
boundary is valid.

The script [verify_nonradial_short_selberg_square.py](verify_nonradial_short_selberg_square.py) uses $`n=8192`$,
$`F=10^{18}`$ and step values $`w_i/F`$. It checks these inequalities
directly with upward integer roundings; the iterative construction
of the integers is not an assumption about convergence.
The diagonal integral in (5) is polynomial on each interval.
For the double integral use $`st`$ below the antidiagonal and
$`(1-s)(1-t)`$ above. On $`i+j=n-1`$ integrate $`st-(s+t-1)_+`$;
the latter subtracted triangle contributes $`1/(6n^3)`$ before
multiplication by the step weights. The resulting exact rational
value satisfies $`8J(w)\le8.692643672496`$.
The rank-three check uses cells of width $`.001`$, directed square
roots at scale $`10^9`$, lower endpoints for the inner response and
upper endpoints for $`u`$ in the squared gap, with $`g(1-2T)`$ maximized
at the lower corner. All $`15380`$ candidate cells pass.
In (6) first take $`N\to\infty`$ with fixed $`a`$, then $`a\uparrow1/4`$.
This proves (1), without any critical-level progression estimate.


## The signed XOR probe.

Let $`R=U_2`$ be the rank-two part of $`U`$. On the same squarefree
compact carrier let $`T_3=12\prod x_i^2`$, $`T_5=144\prod x_i`$,
$`T_6=2880\prod x_i`$, each zero off its indicated rank, and
$`T=T_3-T_5+T_6`$. Their uncut angular masses are $`1/60,1/20,1/30`$,
respectively; cutting can only lower them. With $`J=P+U-R`$, (1)
therefore gives on the actual ordered reflected line

$$
\begin{split}
 - .4346322+[J,T_5]+[R,T_3+T_6]+o(1)
       &\le [R,T]\\
       &\le .4346322-[J,T_3+T_6]-[R,T_5]+o(1).
 \end{split}
$$

The retained credits are nonnegative, not evaluated as independent
means. The estimate alone does not exclude the opposite-parity
model value $`-56/225+O(\delta)`$ from the divisor-incidence comparison.


## Effect on the necessary null condition.

Put $`B=W_+1_{\Omega\ge9}`$, $`V=W_-`$,
$`C=\mu^2 Q1_{P^->L^{10}}-P-W`$, $`\eta_7=.005074`$,
$`e=.000000466`$, $`Z_{23}=2[(U_{23})_<,-W]`$ and
$`\Gamma=2[(U_4)_<,P]`$. The earlier proofs give
$`W=U+B-V`$, $`d(B)\le\eta_7`$, $`d(U_4)<.03747`$,
$`[|W|,|C|]\le e+o(1)`$ and
$`|[W,W]-\mathfrak g|\le e+o(1)`$.
Since $`2[P_<,P]=\mathfrak g`$ and by compact zero-slope transfer
$`Z_{23}=2[(U_{23})_<,P+C]+o(1)`$, (1) with $`X=P`$ yields

$$
\mathfrak g+Z_{23}+\Gamma\le K+2e+o(1).
$$

For the other direction orient once by the smaller summand:

$$
[W,W]+Z_{23}+\Gamma
   =2[V_<,P]-2[B_<,P]+2[(V-B-U_4)_<,C]+o(1).
$$

There is no central diagonal on unit rows for $`N>2`$.
The last term costs at most $`2e+o(1)`$ since $`|V-B-U_4|\le|W|`$.
The four disjoint prime receipts give
$`2[V_<,P]\ge2.2738170036348066+o(1)`$, while
$`2[B_<,P]\le8\eta_7+o(1)`$ and $`0\le\Gamma\le8(.03747)+o(1)`$
by the ordinary prime-arm sieve. Consequently

$$
2.2332236056348066+o(1)
 \ \le\ \mathfrak g+Z_{23}+\Gamma
 \ \le\ 8.692644932+o(1).
$$

In particular $`\mathfrak g+Z_{23}\ge1.9334636056348066+o(1)`$.
The lower endpoint comes from the preexisting receipts with their
error accounting, not from the new upper price. Under a null the
former $`1.9334`$ necessary lower threshold therefore persists,
and the improved upper bound remains too large to contradict it.

