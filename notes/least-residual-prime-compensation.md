# A negative contribution on every least-residual-prime interval

Use [selected-strip compensation](selected-strip-compensation.md) (SC), [the two-packet calculation](capped-double-packet.md) (DP) and [the moving one-tenth slot](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip) (MT). The comparison here is **the original angular RC comparison through .098**, not a further two-slot deletion, TC, or a comparison restricted by an unordered gate.

## 1. An additive partition of actual strip terms

Keep SC's notation. Thus $`N`$ is even, $`\ell=\log N`$, $`B=\sqrt N/\ell^A`$ at the original fixed $`A`$, $`H=\mathfrak S(N)N/(2\ell^2)`$ with the full singular series, and

~~~math
   \delta=\eta^{.999},\qquad \sigma=10^{20}\delta<10^{-9},
   \qquad Z=N^\sigma,\qquad a=.00006,\qquad b=.00095.
~~~
First hold $`\eta`$ fixed sufficiently small and let $`N\to\infty`$; constants in estimates after this limit are independent of small $`\eta`$. Work in one orientation, $`N/4\le m<N/2`$, $`n=N-m`$. Recall SC's $`\mathcal L`$ selection **per divisor**. On a squarefree $`m`$, the primes at most $`Z`$ are exactly $`p,s_1,s_2,t`$, with

~~~math
 \delta^{-1}\log_N(p,s_1,s_2,t)\in(4,5,6,9)+(-.01,.01]^4.
~~~
The selected divisor $`d=R s_1s_2`$ has $`P^-R>Z`$, $`11.49\delta<\log_N(B/R)\le11.51\delta`$, and $`R`$ has exactly one prime $`q_i`$ in each prescribed exponent interval

~~~math
              I_2=(.029,.031],\quad I_3=(.074,.076],\quad I_4=(.001,.002].
~~~
All these conditions are on the actual $`m,d`$, with no restriction on extra crossings. In particular $`B/N^\delta<d\le B`$. The RC test requires no divisor of $`d`$ with exponent in $`[a_j,.099]`$ when the gap $`\gamma(n)=.5-\max_{e\mid n,\ e\le\sqrt N}\log_N e`$ belongs to a finite bin $`j`$ through .098, of width at most $`\theta=\eta^{.9}`$ or $`\eta^{.99}`$, with $`a_j=\sup I_j^{\rm gap}+10\theta`$. For $`\gamma>.098`$ omit this test.

Let $`R'=R/(q_2q_3q_4)`$ be the **residual product of this divisor**, not the free cofactor of $`m`$. Define $`\mathcal L(u)`$, $`\sigma\le u\le a`$, by the extra requirement

~~~math
  \boxed{\displaystyle
         q\mid R',\ q\ {\rm prime}\quad\Longrightarrow\quad
            \log_N q\in(u,b]\ \cup\ (.100,\infty).}                    \tag{1}
~~~
Equivalently $`R'=QE`$, where $`Q`$ uses all the primes of exponent $`>.100`$, and $`E`$ all those in $`(u,b]`$. We allow either product to be 1, all feasible ranks and **no total cap** on $`E`$. For $`\sigma\le v<u\le a`$ the difference $`\mathcal L(v)\setminus\mathcal L(u)`$ consists exactly of the terms of $`\mathcal L(\sigma)`$ with $`v<\log_N P^-R'\le u`$. Different critical divisors on the same $`m`$ keep their own signs.

For $`i=3,35`$ take, respectively, the opposite rank three or the union of ranks three and five, always with $`\gamma(n)>.073`$. Denote by $`T_i(\mathcal S)`$ the corresponding SC correction

~~~math
              -\sum_{m+n=N}\ \sum_{d\ {\rm selected\ by}\ \mathcal S}
                                   \mu(d)\,U(n)
~~~
with the rank and gap restrictions just specified. In this range every nonzero $`U(n)`$ has one of these ranks: the values are $`-2,+6`$ respectively, and $`C(n;m)=0`$ (SC §2). Write $`\Sigma_+`$ for the reciprocal sum $`1/(p s_1s_2tR)`$ before the free cofactor test with $`Q`$ a single prime and $`E=1`$, as in DP. For fixed $`\eta`$ its limit exists and $`\liminf_N\Sigma_+/\sigma>6\cdot10^{-35}`$.

For any fixed $`A_1>0`$ and either $`i`$, uniformly for $`\sigma\le v<u\le a`$ fixed before $`N`$, we prove

~~~math
 \boxed{\displaystyle
  \limsup_N\frac{\sigma}{H\Sigma_+}\,
   T_i\big(\mathcal L(v)\setminus\mathcal L(u)\big)
       \le -2.08(u-v)+O_{A_1}(\eta^{A_1}).}                           \tag{2}
~~~
In particular one may use $`-2.04(u-v)`$ alone for all sufficiently small fixed $`\eta`$ if $`u-v\ge\eta^{A_2}`$ for any prescribed fixed $`A_2>0`$. This includes each dyadic interval with $`v=u/2\ge\sigma`$. For the full interval $`v=\sigma,u=a`$ it gives $`<-.000122`$. No such term occurs on DP's left set $`\mathcal G`$, whose only narrow divisor has no residual prime of exponent $`\le a`$. We have therefore identified a specific negative part of the matched complement in SC, even after excluding **every** unmarked prime of exponent in $`(b,.100]`$ from $`R`$.

## 2. A nonnegative probability kernel from the difference of two signed cutoffs

Write the exponent coordinates of the seven common prime slots as the tuple $`\lambda`$, with the notation for the slots also used for the primes themselves. Put $`x=\log_N R'`$, $`y=\log_N E`$. For fixed $`\lambda`$ the range $`I_\lambda`$ of $`x`$ has length $`.02\delta`$ and lies in $`(.390,.396)`$ eventually. On a finite right bin the RC test is exactly

~~~math
                y<Y,\qquad Y=a_j-\log_N(q_3 q_4 s_1s_2).
                                                                         \tag{3}
~~~
Indeed $`q_2q_3>N^{.103}`$, all $`Q`$ primes exceed the cap, and the largest permitted base subset among $`q_2,q_3,q_4,s_1,s_2`$ is $`q_3q_4s_1s_2`$, of exponent below .099. If that base is smaller than $`a_j`$ and addition of the $`E`$ primes reaches $`a_j`$, the first crossing fits since their individual exponents are at most $`b`$ and $`a_j+b<.099`$. If the sum is still short, no permitted base subset works. The far bin has $`Y=\infty`$. Set

~~~math
              Y_*=.0232 .
~~~
All finite $`Y`$ are $`<Y_*`$ for small $`\eta`$. If $`\gamma\ge.080`$ then $`Y\ge2b`$, including the far bin. These are not predictions about the reflected integers; they are consequences of their actual gap bins.

Use the Dickman function $`\varrho`$, equal to 1 on $`[0,1]`$, zero on negative arguments and satisfying $`t\varrho'(t)=-\varrho(t-1)`$ above 1. Let $`\kappa=\int_0^\infty\varrho(t)\,dt=e^{\gamma_E}`$ where $`\gamma_E`$ is Euler's constant. To see the equality directly, the Laplace transform $`L(s)`$ obeys $`sL'(s)=(e^{-s}-1)L(s)`$ by integration by parts, while $`sL(s)\to1`$. Hence

~~~math
   \log L(0)=\lim_{k\to\infty}
      \left(\int_0^k \frac{1-e^{-t}}t\,dt-\log k\right)=\gamma_E .
~~~
Indeed replacing $`e^{-t}`$ by $`(1-t/k)^k`$ gives the harmonic sum after integration; the difference divided by $`t`$ is bounded by $`\min(1,e^{-t}/t)`$ and tends to zero. All moments used here exist since $`\varrho(j)\le1/j!`$ by monotonicity and the integral recursion.

Let $`M_u(y)`$ denote the limiting signed reciprocal mass $`\sum\mu(E)/E`$ up to exponent $`y`$ of the $`E`$ in (1). The same Euler convolution as DP (7), now without the total cap, gives

~~~math
   M_u(y)=\varrho(y/u)+\int_b^y R_b(t)\varrho((y-t)/u)\,dt,\quad
   R_b(t)=\omega(t/b)/b .                                              \tag{4}
~~~
Here and below integrals over empty domains are zero. The density $`R_b`$ is MT's unsigned rough-prime simplex sum without its unit. It is zero below $`b`$. Multiplying the simplex density by the sum of the coordinates and canceling a denominator gives $`r\omega(r)=1+\int_1^{r-1}\omega(z)\,dz`$ for $`r\ge1`$. The signed rough sum has cumulative $`\varrho`$ by the corresponding alternating recursion. Formula (4) convolves the full Möbius measure above $`u`$ with the reciprocal measure of integers rough above $`b`$, restoring precisely the upper cutoff. Repeated primes contribute vanishing reciprocal mass at fixed $`\eta`$.

The normalized cumulative difference is

~~~math
 \begin{split}
   D(y)&=\frac{M_u(y)-M_v(y)}{\kappa(u-v)}
           =r(y)+\int_b^y R_b(t)r(y-t)\,dt,\\
   r(y)&=\frac{\varrho(y/u)-\varrho(y/v)}{\kappa(u-v)}
       =\frac1{\kappa(u-v)}
         \int_v^u 1_{\{s<y\}}\varrho(y/s-1)\,\frac{ds}{s}.            \tag{5}
 \end{split}
~~~
Thus $`r\ge0`$, $`\int_0^\infty r(y)\,dy=1`$, and $`D\ge0`$. It is **not** asserted that $`dD`$ is a positive measure. The two unit atoms cancel. For $`c\ge u`$,

~~~math
           \int_c^\infty r(y)\,dy
                      \le\int_{c/u-1}^\infty\varrho(z)\,dz .
~~~
This is $`<3\cdot10^{-11}`$ for $`c=b`$, and $`<1/4`$ for $`c=b/4`$: use $`b/a-1>14`$ and $`b/(4a)-1>2.958`$, with $`\int_{2.958}^3\varrho\le.042/2`$ and $`\sum_{j\ge3}1/j!<.219`$.

For use with the far bin record

~~~math
 \tfrac12\le\omega(s)\le1\ (s\ge1),\qquad
 \omega(s)\le.57\ (s\ge2),\qquad |D'(y)|<10^{-6}\quad(y\ge Y_*).
                                                                         \tag{6}
~~~
The first inequalities follow by the recursion: on $`[1,2]`$ the value is $`1/s`$, on $`[2,3]`$ it is $`(1+\log(s-1))/s\le.57`$ by the tangent inequality for $`\log`$ at $`1/.57`$, and the bounds propagate by averaging. For the last one, $`\omega'(s)=(\omega(s-1)-\omega(s))/s`$ above 2 gives $`\sup_{s\ge j}|\omega'(s)|\le1/j!`$ for integers $`j\ge1`$ by induction, with derivatives understood off endpoints. For $`y\ge7b`$ the integral in (5) gives $`|r(y)|+|r'(y)|<10^{-90}`$: writing $`z=y/s\ge110`$, bound its two integrands before normalization by $`z\varrho(z-1)/y`$ and $`z^2\varrho(z-2)/(y^2(z-1))`$. Differentiate the convolution in (5) with the boundary term $`r(y-b)/b`$. For $`b\le t<16b`$ use $`y-t>7b`$ at $`y\ge Y_*`$; on $`t\ge16b`$ use $`|R_b'(t)|\le1/(b^2\,16!)<10^{-7}`$ and the integral of $`r`$. This proves (6).

## 3. Angular bounds with no lower-rank exception

By the signed prime-simplex computation of DP (6), the limiting measure $`-\mu(Q)/Q`$ is a negative unit atom at zero plus the density $`F(z)=\varrho(10z-1)/z`$ at $`z>.100`$ (zero otherwise). In particular this includes the ranks one and two below the three-prime range. Indeed differentiating the signed rough cumulative $`\varrho(10z)`$ gives this density after the sign reversal. The sign is dictated by
$`\mu(d)=\mu(R)=-\mu(Q)\mu(E)`$.

Divide the difference of the signed reciprocal sums at $`u`$ minus $`v`$ by $`\kappa(u-v)`$, and measure its density at the total exponent $`x`$ relative to $`dx/x`$. Define

~~~math
          W_x(y)=x F(x-y),\qquad
          \mathcal A(x,Y)=\int_{[0,Y)}W_x(y)\,dD(y)
                           \quad(0<Y\le Y_*).
~~~
For $`Y\le0`$ set $`\mathcal A=0`$. These are the exact finite-bin expressions by (3), since the unit $`Q=1`$ is then impossible. For the far bin take

~~~math
           \mathcal A(x,\infty)=
                \int_{[0,x-.100)} W_x(y)\,dD(y)-xD'(x).              \tag{7}
~~~
The last term is **the whole $`Q=1`$ contribution**, not an undecided residual. Since $`W_x(y)\le4`$ where $`x-y>.100`$, (6) shows that the far expression differs from $`\mathcal A(x,Y_*)`$ by less than $`2\cdot10^{-6}`$. These formulas result from the change of variables $`(\log_N Q,y)\mapsto(x,y)`$ with unit Jacobian; the $`Q=1`$ atom is treated before that change.

For $`0\le y\le Y_*`$ we have

~~~math
   .0495<W_x(0)<.124,\qquad 0\le W_x'(y)<2.4,\qquad W_x(y)<.18 .
~~~
Indeed $`\varrho(3)>1/3+\log(3/4)`$ from DP, and
$`\varrho(2.96)\ge\varrho(3)+.04(1-\log2)/3>.0495`$.
For the upper bound use $`\varrho(2.90)\le(1-\log1.90)/2.90<.124`$ by the integral recursion. With $`t=10(x-y)-1>2.66`$, $`\varrho(t-1)<.494`$ and

~~~math
 \varrho(t)\le1-\log2.66+.66^2/4<.131
~~~
by integrating $`\log(s-1)/s\le(s-2)/2`$ for $`2\le s\le2.66`$. As $`x-y>.366`$ this gives

~~~math
       W_x'(y)
          \le .396\left(\frac{.131}{.366^2}
                          +\frac{.494}{.366\cdot.266}\right)<2.4 .
~~~
All the decimal logarithm bounds used here also follow from the first 20 terms of $`\log t=2\sum_{k\ge0}z^{2k+1}/(2k+1)`$ for $`z=(t-1)/(t+1)`$ and the geometric bound on its tail.

Since $`D`$ is continuous and zero at 0, partial summation gives

~~~math
       \mathcal A(x,Y)=W_x(Y)D(Y)-\int_0^Y W_x'(y)D(y)\,dy .
~~~
For $`Y\ge 2b`$, $`Y\le Y_*`$, the endpoint is at least
$`W_x(Y)(1-3\cdot10^{-11})/(2b)`$ by (5)–(6). The integral is at most

~~~math
         2.4+\frac{.57}b\big(W_x(Y)-W_x(0)\big)+.43\cdot2.4.
~~~
Indeed the first term uses the unit mass of $`r`$; for the convolution use $`R_b(t)\le(.57+.43\,1_{[b,2b]}(t))/b`$, and integrate the last part in the other order over a t interval of length $`b`$. We obtain

~~~math
     \mathcal A(x,Y)\ge
       \frac{.0495}{2b}-\frac{.07\cdot2.4Y_*}{b}
                  -1.43\cdot2.4-10^{-7}>18.5 .
~~~
For $`0<Y\le1.25b`$ one has $`\int_0^Y D\le 1+(Y-b)_+/b\le1.25`$, giving the lower bound $`-3`$. For $`1.25b<Y<2b`$ the endpoint is at least $`.0495\cdot.75/(2b)`$ by the tail at $`b/4`$, and the integral at most $`4.8`$. Thus, allowing also (7),

~~~math
        \mathcal A(x,Y)\ge-3\ \text{always},\qquad
        \mathcal A(x,Y)>18.4\ \text{if }\gamma(n)\ge.080 .         \tag{8}
~~~

For an upper bound note that, on $`0<Y\le Y_*`$, $`\mathcal A(x,Y)\le .18(r(Y)+1/b)`$. The peak of $`r`$ **cannot** be treated as bounded uniformly in $`u,v`$. Instead average in the exponent $`z_4=\log_N q_4\in(.001,.002]`$ with measure $`dz_4/z_4`$ and in $`x\in I_\lambda`$ with measure $`dx/x`$, fixing all other common slots. The threshold $`Y`$ in (3) moves with slope $`-1`$ in $`z_4`$, and $`\int r=1`$. The $`x`$ interval has constant length $`.02\delta`$ and lies in $`(.390,.396)`$, so the weighted mean of $`1_{\{Y>0\}}r(Y)`$ is at most

~~~math
                      \frac{.396}{.390\cdot .001\log 2}<1466.
~~~
Consequently the weighted mean of $`\mathcal A`$ is $`<454`$ on every finite bin; on the far bin use $`r(Y_*)<10^{-90}`$ and (7). This is an average over actual selected left moduli after the prime-to-integral replacement, not an average over targets.

## 4. Return to the actual signed pair

Let $`\langle\cdot\rangle`$ denote the average in the seven common exponent coordinates with their reciprocal measures and $`x\in I_\lambda`$ with $`dx/x`$. In these limiting integrals replace $`\log_N B`$ by $`.5`$ at each fixed $`\eta`$. The total mass before normalizing is $`\lim_N\Sigma_+`$ by reciprocal PNT. For any fixed bin and sign all restrictions in (1) and (3) are additional conditions on the modulus in SC (3); the two real slots $`q_2,q_3`$ remain available. The proof of that estimate is unchanged. No absolute bound for crossings is needed. After that progression estimate the prime-simplex replacements in §§2–3 hold by reciprocal PNT successively on each variable: at fixed $`\eta`$ ranks are bounded, all prime exponents have a positive floor and the windows and comparisons are linear in those coordinates. Repetitions have vanishing reciprocal mass. In particular $`q_4`$ is integrated in the given interval, **without selecting it after observing the gap**.

Use $`D_{k,j}`$ of DP for the right rank $`k=3,5`$ in bin $`j`$ and gap $`>.073`$, i.e. $`4\ell/N`$ times its count on $`(N/2,3N/4]`$ on the support of $`U`$. By SC §2, $`-2b_G`$ is $`D_{3,j}`$ for the signed rank-three test and $`-3D_{5,j}`$ for the signed rank-five test. Thus SC (3), (5) here and $`\kappa e^{-\gamma_E}=1`$ give

~~~math
 \begin{split}
 \frac{\sigma}{H\Sigma_+}
       \big(T_i(\mathcal L(u))-T_i(\mathcal L(v))\big)
    &=(u-v)\sum_j
       \big(D_{3,j}-3\,1_{\{i=35\}}D_{5,j}\big)
                      \langle\mathcal A(x,Y_j)\rangle\\
    &\qquad +O_{A_1}(\eta^{A_1})+o_\eta(1).
 \end{split}                                                        \tag{9}
~~~
Here the grouped errors are $`O(\sigma^{-2}\exp(-c\,10^{-5}/\sigma))`$ after the bounded mass of the opposite tests and $`\sigma/\Sigma_+`$ in limsup. The fixed-$`\eta`$ number of bins costs no extra factor in this estimate; the $`o_\eta(1)`$ is only required for fixed thresholds before $`N\to\infty`$.

By DP §§2–3 the right three-prime mass is at most $`.248+o(1)`$, of which at least $`.1521-o(1)`$ has $`\gamma\ge.080`$, and the five-prime mass is at most $`.00031+o(1)`$. Any bin meeting the stated three-prime subset has $`Y_j\ge2b`$ throughout its left slots. Therefore (8) and the averaged upper bound give a lower bound on the sum in (9) of

~~~math
          18.4\cdot.1521-3(.248-.1521)-3\cdot454\cdot.00031-o(1)
                     =2.08872-o(1).
~~~
Since $`T_i(\mathcal L(v)\setminus\mathcal L(u))=T_i(\mathcal L(v))-T_i(\mathcal L(u))`$, this proves (2), with its negative sign.

The full signed amount for $`\mathcal L(\sigma)`$ itself is $`O_{\rm ls}(\delta H)`$: apply SC §§2–3 with split $`h_0=b<.099-a_j`$, and add to its large-coordinate kernel the requirement that the only coordinates at most .100 be the three marked slots. These are fixed interval windows, handled by the identical boundary estimate; on the far bin the old artificial upper endpoint .41 remains automatic. Thus, in particular, allowing all factors down to $`Z`$ cancels the strictly positive amount for $`\mathcal L(a)`$ up to that error. This is **a partition and compensation of selected corrections**, not of every term on their supporting rows. Other divisors outside $`\mathcal L(\sigma)`$, the other gap bins, and the separate $`U(m)U(n)`$ and reverse terms of the full comparison have not been signed by this calculation.
