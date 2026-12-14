# Completing both the large slot and a capped packet of small primes

Use [the one-extra-prime stress test](mirrored-negative-template.md) (MN), TN = [A strictly positive signed net on a full family of reflected rows](template-signed-net.md), and PS = [Two sign reversals when one large prime slot is completed](large-slot-parity-completion.md). We include every squarefree product from the extra-prime interval up to a stated total cap, including the empty product, and all factorizations in the completed large slot. This is a calculation on a particular union of actual families; **it is not an estimate on the full complement**. All previous branches of the two slots below are included, so their signs cannot be added as independent gains.

## 1. Two exact completions at the original parameters

Use MN's $`N,\ell,B,J,H,A,w,\eta,\delta,D`$, the same .098 upper gap bins with slot cap .099, and

~~~math
 T=10^{20},\qquad \sigma=T\delta<10^{-9},\qquad Z=N^\sigma.
~~~
As usual first hold $`\eta>0`$ fixed sufficiently small, then let $`N\to\infty`$. We do **not** enlarge $`T`$ or change the lower cutoff on the free cofactor. Fix

~~~math
      a=.00006,\qquad b=.00095,\qquad c=.00108,\qquad \lambda_0=.100 .
~~~
Keep the seven common prime slots $`\lambda=(p,s_1,s_2,t,q_2,q_3,q_4)`$ of MN and write $`\Lambda_\lambda=ps_1s_2t q_2q_3q_4`$. Thus

~~~math
 \log_N(p,s_1,s_2,t)/\delta\in(4,5,6,9)+(-.01,.01]^4,\quad
 \log_N(q_2,q_3,q_4)\in(.029,.031]\times(.074,.076]\times(.001,.002].
~~~
Take

~~~math
\begin{gathered}
     R=q_1 q_2q_3q_4 E,\qquad h=q_1 E\Lambda_\lambda,\qquad
     11.49\delta<\log_N(B/R)\le11.51\delta,\\
     \mu^2(q_1)=1,\quad P^-q_1>N^{\lambda_0},\qquad
     \mu^2(E)=1,\quad p'\mid E\ \Longrightarrow\
                      a<\log_N p'\le b,\qquad y=\log_N E\le c .
\end{gathered}                                                     \tag{1}
~~~
Here $`p'`$ denotes a prime. In particular $`E=1`$ is allowed; $`E`$ need not be a prime or a product of prescribed rank. Write $`Q=\log_N(q_1 E)`$, in the same interval $`I_\lambda`$ of length $`.02\delta`$ as the original prime in MN. Eventually

~~~math
    .390<Q<.396,\qquad .389<Q-y<.396.
~~~
For the latter lower endpoint use $`Q\ge .391-11.51\delta-A\log\ell/\ell`$. In particular $`1\le r=\omega(q_1)\le3`$, and $`0\le k=\omega(E)\le17`$ since every prime in E has exponent **strictly** above $`a`$ and $`c=18a`$.

As in MN let $`\mathcal G`$ consist of every $`m=hf\in[N/4,N/2)`$ with $`P^-f>Z`$, $`\mu^2(m)=1`$, and no crossing

~~~math
             B/p<xy'u\le B,\qquad
     1<x<R,\quad x\mid R,\quad y'\mid ps_1s_2t,\quad u\mid f.          \tag{2}
~~~
All divisors of $`R`$ are used, not just those leaving $`q_1`$ or $`E`$ intact. The same PL table behind MN §2 gives the four critical terms $`Rt,Rs_1s_2,fs_1s_2,ft`$, with signs $`-\mu(R),\mu(R),\mu(f),-\mu(f)`$, and just $`d_*=Rs_1s_2`$ on the narrower strip. Thus $`U(m)=V_w(m)=0`$. Uniqueness holds across **all** $`(r,k)`$: the four primes below $`Z`$ and $`d_*`$ determine $`R`$; the three prime intervals, the interval $`(a,b]`$, and the range above $`\lambda_0`$ separate all its factors. There is no test on the reflected integer in membership of $`\mathcal G`$.

Use MN's uncorrected signed kernel $`\mathcal J_U(m,n)=U(m)U(n)-C(m;n)U(n)-C(n;m)U(m)`$, and $`\Sigma_+`$ for the original harmonic label mass with $`r=1,k=0`$ before the f conditions. We prove

~~~math
 \boxed{\displaystyle
 \liminf_N\frac{\sigma}{H\Sigma_+}
     \sum_{m\in\mathcal G}\mathcal J_U(m,N-m)>10^{-4}.}              \tag{3}
~~~
In particular the full ordered net, divided by $`H`$, has liminf $`>10^{-38}`$, since $`\liminf\Sigma_+/\sigma>6\cdot10^{-35}`$. The cap $`c`$ in (1) is part of this statement, not an unpriced truncation of a claim for all E.

## 2. Exactly how the angular gate enters

The largest exponent of a divisor of $`d_*`$ up to .099 is exactly

~~~math
           z_\lambda+y,\qquad z_\lambda=\log_N(q_3q_4s_1s_2).
~~~
Every prime of $`q_1`$ is above the cap, $`q_2q_3>N^{.103}`$, and the whole product $`q_3q_4s_1s_2 E`$ fits, since $`.076+.002+11.02\delta+c<.080`$. Thus on a finite bin $`j`$ the actual angular coefficient is the indicator $`c_j(\lambda,y)=1_{\{z_\lambda+y<a_j\}}`$, a **prefix in y**, with $`a_j=\sup I_j+10\theta`$ as in MN. On the unrestricted bin use $`c_\infty=1`$. We have $`C(m;n)=(-1)^{r+1+k}c_j(\lambda,y)`$. Whenever $`c_j=1`$ the right gap exceeds $`.073`$ and $`C(n;m)=0`$. The first-bin coefficient of $`m`$ is zero.

On $`N/2<n\le3N/4`$ use $`F_{i,j}`$ of PS §2: squarefree rank $`i=3`$ or 5 in the indicated gap bin, with $`\gamma(n)>.073`$, and prime exponents in $`(.145,.427]`$ or $`(.145,.237]`$, respectively. Put $`D_{i,j}=4\ell\sum_n F_{i,j}(n)/N`$. As in PS (2) the right profile is exact:

~~~math
   \mathcal J_U(m,n)=(-1)^{r+1+k}
                   \sum_j c_j(\lambda,y)(2F_{3,j}-6F_{5,j})(n).      \tag{4}
~~~
In particular we are not applying a prime theorem to arbitrary joint predicates. By MN (5), $`\sum_j D_{3,j}\le .248+o(1)`$. A subset of these three-prime rows of normalized mass at least $`.1521-o(1)`$ has all exponents in $`(.150,.420]`$ by TN (5), so $`\gamma\ge.080`$ and the full interval $`0\le y\le c`$ is accepted for every $`\lambda`$.

The five-prime bound needed here is sharper than one from a rectangular box:

~~~math
                       \sum_j D_{5,j}<.00031                         \tag{5}
~~~
eventually. For these rows every pair exponent is at most $`.427`$ as in TN §2: a pair above $`.5`$ would be at most $`.565`$, so its complement has exponent at least $`.435-o(1)`$, contradicting the gap. In the limiting prime simplex write $`t_1\ge\cdots\ge t_5`$ and $`d_i=t_i-t_{i+1}`$. Then $`\sum t_i=1`$ and

~~~math
 t_1+t_2=.4+(3d_1+6d_2+4d_3+2d_4)/5\le.427 .
~~~
The absolute Jacobian from the four gaps to the first four coordinates is $`1/5`$, by differencing and imposing the sum. The simplex volume in the ordered coordinates is therefore at most $`(5\cdot.027)^4/(5\cdot4!\cdot3\cdot6\cdot4\cdot2)`$. The integrand is at most $`.145^{-5}`$; there is no further permutation factor after ordering. The resulting bound is $`.000299883`$ rounded upward. The limiting integral and treatment of the walls are the same reciprocal PNT calculation as TN (5), so (5) follows.

## 3. Signed harmonic mass for each real right bin

For fixed $`\lambda`$ in (1) consider the harmonic measure on $`q_1,E`$ with weight $`(-1)^{r+1+k}/(q_1E)`$ and with gate $`c_j(\lambda,y)`$. Its limit is computed next, uniformly in the moving windows at fixed $`\eta`$ and **including the atom at $`E=1`$**.

Write $`\varrho`$ for the Dickman function, $`\varrho=1`$ on $`[0,1]`$, $`u\varrho'(u)=-\varrho(u-1)`$ above 1, extended by zero to negative arguments. The signed mass of $`q_1`$ alone at exponent $`x\in(.389,.396)`$ has density

~~~math
              F(x)=\frac{\varrho(x/\lambda_0-1)}{x}.                \tag{6}
~~~
Indeed the three possible ranks give, after multiplication by $`x`$, $`1,-\log(x/\lambda_0-1)`$ and $`\int_2^{x/\lambda_0-1}\log(t-1)\,dt/t`$ by PS §5. The same derivation works down to $`.389`$, and $`\varrho(3)>1/3+\log(3/4)>.045`$ as there. The unsigned densities relative to $`dx/x`$ are bounded respectively by $`1,1.09,.231`$.

For $`E`$ let $`M(y)`$ denote the limiting cumulative mass of $`(-1)^k/E`$ on exponents $`\le y`$. We have, for $`0\le y\le c`$,

~~~math
 M(y)=\varrho(y/a)+\int_b^y\varrho((y-v)/a)\frac{dv}{v},            \tag{7}
~~~
with the integral zero for $`y<b`$. This follows by convolving the full Möbius sum on primes above $`N^a`$ with the reciprocal measure on integers having all prime factors above $`N^b`$: all primes above $`N^b`$ cancel exactly in the Euler coefficients, and $`c<2b`$ permits only the unit and single primes in the latter measure. The limiting cumulative of the first sum is $`\varrho(y/a)`$ by finite prime-simplex expansion, or directly by multiplying the derivative of that expansion by y and canceling one slot as in LC §2. The atom of mass 1 at zero in (7) is essential. In particular $`M(y)\ge0`$, although the underlying measure is signed.

For explicit bounds use $`\int_0^\infty\varrho(t)\,dt\le e`$, since $`\varrho(j)\le1/j!`$ by the recursion and monotonicity. As $`c-b\ge2a`$,

~~~math
 \begin{aligned}
       M(c)&\ge (a/c)\int_0^2\varrho(t)\,dt
            =(a/c)(3-2\log2)>.089,\\
       \sup_{[0,c]} M&\le1+ea/b<1.18,\\
       \int_0^c M(y)\,dy&\le ea\big(1+\log(c/b)\big)<.00019 .
 \end{aligned}                                                       \tag{8}
~~~
The second line bounds the integral in (7) by integration after translation, and the last follows by interchanging nonnegative integrals.

For $`Q\in I_\lambda`$ normalize the shifted density by $`K_Q(y)=F(Q-y)/F(Q)`$. It is nondecreasing, $`K_Q(0)=1`$, and

~~~math
 0\le K_Q'(y)\le\frac{.396}{.045}
   \left(\frac1{.389^2}+\frac1{.389\cdot.289}\right)<140
~~~
by the Dickman derivative and $`0\le\varrho\le1`$. In particular $`K_Q\le1+140c`$. For any of our prefixes $`I\subseteq[0,c]`$, including the empty set, put $`S_Q(I)=\int_I K_Q(y)\,dM(y)`$. Partial summation at its upper endpoint $`d`$ gives $`K_Q(d)M(d)-\int_0^d K_Q'(y)M(y)\,dy`$ when the prefix is nonempty and contains the atom. At a positive endpoint the cumulative is continuous. For the empty prefix use zero. Thus (8) gives

~~~math
   -.027\le S_Q(I)\le1.36,\qquad
           S_Q([0,c])\ge .089-.027.                               \tag{9}
~~~
This estimate retains the actual variation of the $`q_1`$ density when small primes are added. Replacing the truncated signed packet by its unconstrained Euler product would not give (9).

For $`I_{j,\lambda}=\{0\le y\le c:c_j(\lambda,y)=1\}`$, the resulting signed harmonic sum is

~~~math
 \sum_{q_1,E\ {\rm in}\ (1)}
       \frac{(-1)^{r+1+k}}{q_1E}c_j(\lambda,y)
      =\int_{I_\lambda}F(Q) S_Q(I_{j,\lambda})\,dQ+o_\eta(1).         \tag{10}
~~~
In the integral first fix y and change variables $`x=Q-y`$; the Jacobian is 1. To justify the limit, there are at most 3 and 17 prime slots, all bounded away from zero. Replacing them one at a time by reciprocal PNT on intervals is uniform over all $`\lambda`$ and prefix endpoints, since after fixing the other variables the tests are linear inequalities in that slot. Repetitions have vanishing reciprocal mass. The empty packet is kept separately, including a possible exact equality at its threshold. The total reciprocal mass of the common tuples weighted by $`1/\Lambda_\lambda`$ is bounded at fixed $`\eta`$, and $`\liminf_N\Sigma_+>0`$ at fixed $`\eta`$. Thus the $`o_\eta(1)`$ in (10) can be summed and normalized; the fixed-$`\eta`$ number of bins causes no loss in a main constant.

By the always-accepted three-prime subset, (5) and (9), for every fixed tuple and Q,

~~~math
 \sum_j (D_{3,j}-3D_{5,j})S_Q(I_{j,\lambda})
 \ \ge\ .089\cdot.1521-.027\cdot.248
                    -3\cdot1.36\cdot.00031-o(1)
 \ >\ .00557-o(1).                                                \tag{11}
~~~
The first term uses only the subset with $`\gamma\ge.080`$ and the subtraction applies to **all** three-prime rows. Since $`F(Q)\ge .045/Q`$ and $`\sum_\lambda\Lambda_\lambda^{-1}\int_{I_\lambda}dQ/Q=\Sigma_++o_\eta(1)`$, the weighted normalized harmonic lower bound is at least $`.045\cdot.00557-o_\eta(1)`$.

## 4. Real progressions before removing extra crossings

Let $`\Sigma_{r,k}`$ be the harmonic mass of the labels (1) in the stated ranks before imposing any f condition. We need two absolute bounds:

~~~math
 \limsup_N\sum_{r,k}\frac{\Sigma_{r,k}}{\Sigma_+}<38,\qquad
 \limsup_N\sum_{r,k}2^{3+r+k}\frac{\Sigma_{r,k}}{\Sigma_+}<17000.     \tag{12}
~~~
Indeed the change from $`1/Q`$ to $`1/(Q-y)`$ costs at most $`.396/.389`$. The three unsigned factors of (6) are at most $`1,1.09,.231`$. For $`E`$ one can drop its cap in upper bounds, and sum $`z^k/E`$ at $`z=1,2`$ by the Euler product, tending to $`(b/a)^z`$. Thus the respective bounds are at most

~~~math
  \frac{.396}{.389}(1+1.09+.231)\frac ba,\qquad
  \frac{.396}{.389}(16+32\cdot1.09+64\cdot.231)(b/a)^2.
~~~
The rank-weighted upper bound in (12) will pay for all divisors of $`R`$, including those splitting $`E`$ or $`q_1`$.

For each $`r,k,i`$ with $`i=3,5`$ count the labels with all the f conditions except (2), weighted by $`\sum_j c_j(\lambda,y) F_{i,j}(N-hf)`$. Call the count $`\mathcal N_{r,k,i}`$ and put

~~~math
  A_{r,k,i}=\sum_{\lambda,q_1,E\ {\rm of\ ranks}\ r,k}
       \frac{\sum_j c_j(\lambda,y)D_{i,j}}{\Lambda_\lambda q_1E}.
~~~
Exactly as in PS (5),

~~~math
 \left|\frac{\sigma\mathcal N_{r,k,i}}H
                -\frac{e^{-\gamma_E}}2 A_{r,k,i}\right|
   \le 10^{-10}\frac{e^{-\gamma_E}}2 A_{r,k,i}+o_\eta(\Sigma_+).      \tag{13}
~~~
Here are the verifications for the enlarged family. All right factors exceed $`N^{.145}`$, and the bin conditions are finitely many product comparisons at fixed $`\eta`$. The gate is a coefficient on the label once the bin is fixed. The modulus for each sieve term is $`hv`$ with $`P^+v\le Z`$, $`v\le N^\xi`$ for $`\xi=10^{-5}`$, $`(v,hN)=1`$. As in TN, $`B N^{12.45\delta}\le h\le BN^{12.55\delta}`$ and $`hv<N^{.50002}`$, with the same slots $`q_2,q_3`$. Apply the fixed-rank distribution estimate of TN (6) at the actual residue $`N`$ exactly as in TN §3 and PS §3. Every prime above $`Z`$ in $`hv`$ belongs to $`R`$ and its group is determined by its exponent interval. Only the four labels below $`Z`$ must be selected in $`O(\ell^4)`$ ways; the remaining factor is v. The true common-prime exceptions, squarefree exceptions, and principal coprimality errors are unchanged: $`h`$ has at most 27 primes, all above $`N^{3.99\delta}`$.

For this estimate the original grouped sieve up to $`Z`$ of PL §3 still applies. With group orders at least $`200+2j`$ the sum of relative group errors is below $`10^{-80}`$, so $`10^{-10}`$ in (13) is valid on each nonnegative mass. In particular the number of bins multiplies only the progression error, not the relative error on the summed principal terms. Combining (4), (10), (11), (12) and (13), the artificial label sum before the no-crossing test, with the signs on the right of (4), has normalized liminf at least

~~~math
          \frac12\cdot.045\cdot.00557-10^{-8}>.000125 .              \tag{14}
~~~
Indeed $`e^{-\gamma_E}>1/2`$, and $`10^{-10}\cdot38(.248+3\cdot.00031)<10^{-8}`$. We have not asserted (4) as a pointwise identity for the bad labels.

## 5. Crossing loss: always sieve the longer free coordinate

The cost of using every divisor in (2) is not negligible from the crude constants in MN. We improve the bound **on the true bad rows**, retaining the original $`T`$.

For fixed $`h,x,y'`$ as in (2), write $`f=uv'`$ with

~~~math
   B/(p x y')<u\le B/(x y'),\qquad
                   N/(4hu)\le v'<N/(2hu).
~~~
The exponent of either variable is at least $`.00005`$ eventually as in MN (8), since both $`x,R/x>N^{.00006}`$ and $`y'\le N^{24.04\delta}`$. Use as the fixed coordinate $`d`$ the **smaller** of $`u,v'`$ and as the free coordinate $`e`$ the other one. Then $`d\le\sqrt{N/(2h)}\le N^{.25}`$ eventually. In the first orientation d lies in the displayed u interval; in the second it lies in

~~~math
          Nxy'/(4hB)\le d<N p x y'/(2hB).
~~~
Thus the ratio of endpoints is at most $`2p`$ in either case. The reciprocal mass of eligible squarefree $`Z`$-rough $`d`$ is at most $`300/T`$ for each orientation, by the same extraction as MN (8): each dyad costs at most $`32/\log Z`$, and at most $`7\delta\ell`$ dyads are needed for large $`N`$ because $`\log p\le4.01\delta\ell`$. Both lower endpoints exceed $`N^{.00005}`$ eventually. The two orientations are being **added** for an upper bound.

The remaining coordinate lies in $`N/(4hd)\le e<N/(2hd)`$ even if further tests on $`e`$ are dropped. Now

~~~math
        N/(4hd)\ge N^{.24}
~~~
eventually, since $`h\le BN^{12.55\delta}`$. Discard real shared primes of $`N`$ first as for (13); the exceptional count, even with all witnesses, is $`o_\eta(H)`$ by the divisor bound. Thus $`(hd,N)=1`$. Sieve e to $`Z`$ and $`N-hde`$ to $`N^{\zeta'}`$ with $`\zeta'=.0005`$; both roughness conditions are necessary for either right profile. Omit primes of $`hd`$ for this upper bound. The two roots below $`Z`$ coalesce at primes of $`N`$, and above $`Z`$ there is just the reflected root. Because every prime of $`hd`$ exceeds $`N^{3.99\delta}`$, the main density is $`(1+o_\eta(1))\mathfrak S(N)V_0(Z)V_0(N^{\zeta'})`$, with $`V_0(x)=\prod_{p\le x}(1-1/p)`$.

Use **fixed upper orders $`200+2j`$** on the groups $`(N^{\zeta'2^{-j-1}},N^{\zeta'2^{-j}}]`$. As in PL §3 each group has total rate at most 20 and survival at least $`e^{-60}`$ (prime 2 has only one root), so the upper model is within twice the complete product. The expansion moduli are at most

~~~math
 N^{\zeta'\sum_{j\ge0}2^{-j}(201+2j)}
                       =N^{406\zeta'}=N^{.203}.
~~~
Each progression has rounding $`O(1)`$, and the sum including root multiplicity is $`O(N^{.203+o(1)})`$ per fixed $`h,d`$. This is negligible uniformly against $`N/(hd\ell^2)`$ by the length just proved. **This larger level is used only in one free integer**, not in the preceding progression estimates or their factor ranges. The bound on the count of e is therefore at most

~~~math
                   100\,\mathfrak S(N)N/(hd\sigma\zeta'\ell^2).
~~~

In rank $`(r,k)`$ there are fewer than $`16\cdot 2^{3+r+k}`$ choices for $`x,y'`$. The absolute artificial weight in (4) is at most 6, including on the union of the two disjoint profile tests. With the factor 2 for the two possible shorter coordinates and the 2 from $`H`$, (12) bounds the normalized loss in limsup by

~~~math
    \frac{6\cdot2\cdot2\cdot16\cdot300\cdot100}
               {\zeta' T}\,17000
                          <.000004 .                               \tag{15}
~~~
Equations (14)–(15) and unique label recovery prove (3).

## 6. Interpretation

This is a nested extension of the original template, the mirror and the three-rank calculation, not an additional contribution on top of any of them. It has the original target and cutoffs. With the full **unshifted** left correction of TN §5, apply its calibration only to the branches with $`\mu(R)=+1`$: their left weight $`H_0`$ equals 1, while it vanishes on all branches with $`\mu(R)=-1`$. Membership and crossing tests have bounded rank at fixed $`\eta`$ and depend only on the left prime list; the unique strip divisor supplies the near-half subset. Their total ordinary normalized mass is $`O_{\rm ls}(\sum\Sigma_{r,k}/\sigma)`$ by the rough count, so the proof of TN (11)–(12) applies including the assigned scalar. An unordered deletion, if used, is charged by the full-domain absolute estimates in TN §5, not by assuming pointwise inactivity on these labels. The positive sign persists for sufficiently small fixed $`\eta`$.

No estimate here concerns the other possible values of $`a,b,c`$, the uncapped packet, a deletion of divisor terms only after restricting to these rows, or the sum over the remaining families. The actual cap, the correction for the dependence of the large-slot density on the packet, and the switched bad-label sieve are all used in (3).

