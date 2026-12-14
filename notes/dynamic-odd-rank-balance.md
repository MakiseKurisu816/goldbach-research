# A dynamic roughness transfer at the true cutoff B, and where the odd ranks compensate

This concerns the **actual** prefix at $`B`$, not a split divisor test or a shifted complement. We use the nonnegative decomposition of [TC](asymmetric-two-cap.md) at the original $`\delta`$ scale, [LP](../PROGRESS.md#a-unique-least-prime-deformation-with-a-directional-zero-region) §1, the joint rough estimate §2, the small-prime-factor absolute estimate, and UG = *An unordered-pair deletion for the actual rough critical strip*. No lower bound for the remaining full product is asserted.

## 1. Two exact nonnegative left arms

Let $`N`$ be large and even, $`\ell=\log N,\ l=\log\ell`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$, $`J_-=\{m\in J:m<N/2\}`$, $`J_+=\{n\in J:n>N/2\}`$. Use

~~~math
 B=\sqrt N/\ell^A,\quad H=\mathfrak S(N)N/(2\ell^2),\quad
 [G,F]=\sum_{m,n\in J,\ m+n=N}G(m)F(n),\qquad b_G=\frac{\ell}{N}\sum_JG,
~~~
with the usual fixed sufficiently large $`A`$ and full binary singular series. Take $`\eta>0`$ sufficiently small and fixed before $`N\to\infty`$, $`\delta=\eta^{.999}`$, $`D=B/N^\delta`$. Put

~~~math
 v(m)=\log_NP^-m,\quad M_{\alpha,Y}(m)=\mu^2(m)1_{v(m)>\alpha}
                         \sum_{d\mid m,\ d\le Y}\mu(d),\qquad
 V_\alpha=M_{\alpha,B}-h,\quad h=P+S_B,
~~~
where $`P`$ and $`S_B`$ denote respectively primes and squarefree semiprimes with both factors above $`B`$. Every column is supported on $`J`$. Define the following on $`J_-`$ only, extending by zero:

~~~math
 U=(V_\eta)_+,\quad T=(-V_\eta)_+,\quad
 C=M_{\eta,B}-M_{\eta,D},\quad H_0=(C-U)_+,\quad
 \mathcal A=U-C+H_0,\quad \mathcal B=T+H_0 .
~~~
This uses the **whole strip**, not an angle-dependent strip or a maximum over such strips. In particular

~~~math
 \mathcal A-\mathcal B=1_{J_-}(M_{\eta,D}-h),\qquad
 0\le\mathcal A,\mathcal B\le 2|M_{\eta,B}|+|M_{\eta,D}|.            \tag{1}
~~~
Indeed $`M_{\eta,B}=M_{\eta,D}=1`$ on the two classes subtracted by $`h`$, and all the left arms vanish there. The domination also holds for $`U,T,H_0`$. A strip-supported correction with $`U=0`$ is **not** bounded by $`|M_{\eta,B}|`$ alone.

Set $`\epsilon=\sqrt\eta`$. For each $`V=2^j\eta<\epsilon`$ with integer $`j\ge0`$ use the genuine slice

~~~math
       V<v(m)\le\min(2V,\epsilon),\quad
       a_V=\max(V,\delta),\quad L_V=\log(1/V),\quad
       \beta_0(V)=V^{.019},\qquad
       \beta_1(V)=\frac{\log L_V}{10^4L_V}.
~~~
For sufficiently small $`\eta`$ these satisfy $`\eta<\beta_0<\beta_1<10^{-9}`$ on all slices. The very small endpoints here and below are asymptotic choices. Let $`G_V`$ be any one of $`\mathcal A,\mathcal B,U,T,H_0`$ restricted to this slice. Additional **left-only** fixed-rank Boolean tests by products of subsets of prime slots and fixed powers of those products are allowed, as in LP §1.3. They must be fixed before the $`N`$ limit (the usual moving $`B`$-type walls are permitted), separately for fixed $`\eta,V`$; no test on $`N-m`$ is allowed. Write $`O_{\rm ls}(u H)`$ for a limsup bound after division by $`H`$ as even $`N\to\infty`$, of order $`O(u)`$ with an absolute constant.

Our main estimate is, for any chosen $`\beta(V)\in[\beta_0(V),\beta_1(V)]`$ fixed before $`N`$,

~~~math
 \boxed{\quad [G_V,V_\beta]=-[G_V,P]+O_{\rm ls}(E_V(\beta)H),\qquad
 E_V(\beta)=V^{.042014}\beta^{-2}.\quad}                              \tag{2}
~~~
Here and below $`V_\beta`$ is a column, not the slice parameter. The same law holds with the sum on the left restricted to retained unordered pairs of UG, with an additional **total** loss $`O_{\rm ls}(\eta^{.0015}H)`$ over all slices, and the prime term unchanged.

For any two choices $`\beta_0\le b\le c\le\beta_1`$ on a slice, let $`I(n)=1_{b<v(n)\le c}`$, $`R_3(n)`$ indicate a product of three distinct primes all $`\le B`$, and $`O_5(n)=1_{\{\Omega(n)\ge5,\ \Omega(n)\ {\rm odd}\}}`$. Then

~~~math
 \boxed{\quad
 [G_V,I\,O_5 V_\eta]=2[G_V,I R_3]+O_{\rm ls}(E_V(b)H).
 \quad}                                                             \tag{3}
~~~
There is no prime payment on this entire band. In particular its true odd ranks at least five have a **nonnegative net up to the displayed small error**. They can be dropped in a lower bound if one keeps the negative triple contribution, or both can be removed together. One cannot count the positive compensation and also discard the triple cost. On the tail $`v(n)>\beta_1`$ the corresponding identity is instead

~~~math
 [G_V,O_5 V_{\beta_1}]
     =2[G_V,1_{\{v>\beta_1\}} R_3]-[G_V,P]+O_{\rm ls}(E_V(\beta_1)H).
                                                                         \tag{4}
~~~
It is only this **true B formulation** to which (3) and (4) apply. In (4) all right ranks are at most $`\lfloor 10^4L_V/\log L_V\rfloor`$. The last prime term is not a cost we can omit.

## 2. The actual left mass per slice

Put $`\lambda=1/\log 2`$, $`\kappa=(1-\lambda+\lambda\log\lambda)/2=.0430356660\ldots`$ and $`\chi=.956986`$. We have

~~~math
                  \limsup_N b_{G_V}\ll V^{-1+\kappa}.               \tag{5}
~~~
We give details to include both cutoffs in (1), even for $`\delta\gg V`$. On the slice the roughness in the two entries can be replaced by $`N^V`$. Write $`Y=B`$ or $`D`$. As $`Y\ge N^{.48}`$ eventually, the proof of JR §2 gives the following estimates, in units $`N/\ell`$. Here are the checks.

* Support. The normalized number of squarefree $`N^V`$-rough integers of rank $`>\lambda\log(1/V)`$ is $`\ll V^{-1+2\kappa}`$ by the rough Chebyshev count in JR with weight $`\lambda^{\Omega}`$. For the lower ranks, any nonzero $`M_{V,Y}`$ in the slice yields a real divisor $`Y/N^{2V}<d\le Y`$ by pairing using the least prime. Write $`m=df`$. The two variables are coprime, squarefree and $`N^V`$-rough. Weight by $`t^{\Omega(d)+\Omega(f)}`$, $`t=\lambda/2<1`$, paying $`(1/V)^{-\lambda\log t}`$ for the rank cutoff. The d harmonic sum is $`\ll V^{1-t}`$ by JR on $`O(1+V\ell)`$ dyadic intervals, and the f count is $`\ll N V^{-t}/(d\ell)`$. The resulting upper bound is $`O(V^{-1+2\kappa})`$. It is the width $`2V`$ in this argument, **not** the separation between $`D`$ and $`B`$, that matters.
* Second moment. The normalized full rough second moment at either cutoff is $`\ll 1/V`$ in limsup. In JR's expansion $`d=ab,d'=ac,m=abcf`$ the common-factor errors are $`O(N\ell^3/N^V)`$ before normalization, and $`b`$ or $`c>N^{.15}`$ is handled by JR (3), since $`ab,ac\le Y`$ still give interval walls. For $`b,c\le N^{.15}`$ the free f count with level $`N^{.1}`$ has rounding $`O(l N^{.1})`$ per triple and at most $`N^{.8}`$ triples as before. After the grouped errors $`O(V^{-4}e^{-c_*/V})`$ in normalized units, with an absolute $`c_*>0`$, the remaining expression is bounded by a constant times

~~~math
 \frac1V\sum_{\substack{a\le Y\\P^-a>N^V}}
     \frac{\mu^2(a)}a J_{N^V}(\min(N^{.15},Y/a))^2,\quad
 J_z(x)=\sum_{\substack{u\le x\\P^-u>z}}\frac{\mu(u)}u .
~~~
For $`a\le Y/N^{.15}`$ use the rough harmonic bound and the rough Möbius prefix bound. Otherwise $`a>N^{.33}`$ and each unit interval in $`\log(Y/a)/(V\ell)`$ costs $`O(1)`$ harmonic mass. The squares are summable by PE (3). All constants in these normalized limsups are uniform in the displayed $`Y`$.

Cauchy between these two estimates and (1) prove (5), without assigning $`U`$-support to the whole correction.

## 3. A lower prefix that sees the exact opposite roughness

Abbreviate $`a=a_V`$, $`Y_0=N^{.5-2a}`$. We claim

~~~math
                 [G_V,M_{\beta,Y_0}]=O_{\rm ls}(V^4H).              \tag{6}
~~~
First, on the support of $`G_V`$ there is a subset of the actual prime factors of m with exponent in $`[.5-a-O_A(l/\ell),.5]`$. For $`C\ne0`$ this follows from the divisor in $`(D,B]`$. For a nonzero $`V_\eta`$, pair divisors at the least prime $`p`$ to obtain $`B/p<d\le B`$ dividing $`m/p`$. The larger of $`d,m/(pd)`$ lies between $`\sqrt{m/p}`$ and $`N/B`$; take its complement in m if necessary. This gives the asserted lower endpoint by $`m\ge N/\ell^8`$, $`p\le N^{2V}`$. We use the union of these two support statements, not a property of $`U`$ alone. Every moving prime of m exceeds $`N^V`$ and its largest prime is at most $`N/D`$: use the strip witness or $`d,m/(pd)\le N/B`$ in the nonzero case of $`V_\eta`$. Thus the true mask has a near-half convolution and an ordinary largest-prime convolution as in LP §1.3. At fixed $`\eta`$ the sign tests and the additional predicates are finite Boolean tests of product comparisons on the ordered prime list; smooth mesh and ordinary BV cost only a fixed power of $`\ell`$ for this fixed $`\eta`$.

Expand the right row into $`n=d f`$, $`P^-d>N^\beta`$, $`d\le Y_0`$ with coefficient $`\mu(d)`$. Discard original common primes with $`N`$ or squares on the rough endpoint at $`o_\eta(H)`$ by $`O(N\ell/N^\eta)`$ exceptional rows and the divisor bound. Restrict $`(d,N)=1`$ and sieve $`f`$ up to $`N^\beta`$ away from primes of $`N`$. A missed such prime would also divide the true left m, so is $`>N^V`$. The missing squarefree restrictions on the rough row likewise cost $`o_\eta(H)`$ before sieve expansion.

Use the two disjoint groups of LP §2 and [the profile erasure note](two-cap-profile-erasure.md) §3. For primes $`\le N^{a^2}`$ take logarithmically halved groups with starting endpoint $`N^{a^2}`$ and even orders $`2\lfloor .01/a\rfloor+2i`$ for $`i\ge0`$. For primes above this cutoff and through $`N^\beta`$, cut logarithmically halved groups from $`N^\beta`$ at that lower endpoint, with even orders $`2\lfloor .002/\beta\rfloor+2i`$. In the grouped upper product and its one-extra-order lower corrections the auxiliary factors obey

~~~math
 c_0\le N^{.04a+6a^2}\le N^{a/4},\qquad
 c_1\le N^{.008+6\beta}\le N^{.01}.
~~~
We apply the grouped comparisons separately to the two signs. Each group has bounded sum of the model rates $`1/(p-1)`$ and survival bounded away from zero ($`2\mid N`$). Thus the total relative main error is bounded by the sum of $`C_*^{k_i+1}/(k_i+1)!`$ over the two lists of orders, times an absolute constant. For the second list the initial order is at least $`(40-o(1))L_V/\log L_V`$; for the first it is $`\gg 1/a`$, since $`a\le V^{.999}`$. Hence the relative error is $`O(V^{20})`$ uniformly, by Stirling. There is no factor equal to the number of left prime boxes in this **main** error.

The actual moduli for m are $`q r`$, $`q=d c_0`$, $`r=c_1`$, with

~~~math
                  q\le N^{.5-7a/4},\qquad r\le N^{.01}.
~~~
When $`q<N^{.45}`$ or $`r=1`$ ordinary BV on the largest prime applies. Otherwise use the composite-lift proof of LP §1. Here $`r`$ is squarefree, $`(q,r)=(qr,N)=1`$, and crucially its prime factors are $`>N^{a^2}`$, **not necessarily** $`>N^\eta`$. Use the fixed smaller common floor $`N^{\eta^2}`$ in that proof. For the sequence and modulus dyad lengths $`X,Q,R`$ we have

~~~math
 X\ge N^{.5-a-o(1)},\quad X\le N^{.5+o(1)},\quad
 Q/X\le N^{-3a/4+o(1)},\quad QX\le N^{1-7a/4+o(1)},\quad
 Q^{7/2}R^6\le N^{1.81+o(1)}.
~~~
In particular the shared-factor contribution of LP (5) gains $`N^{o(1)}(N^{-3a/4}+N^{-\eta^2})`$. The coprime zero-frequency cancellation and the three lengths in [Maynard III Lemma 13.1](https://arxiv.org/pdf/2006.08250#page=62) used in LP hold with $`\varepsilon_M=a/200`$. This is only the dispersion and true-box part of LP, independent of the later least-prime deformation there. It gives arbitrary logarithmic saving at fixed $`\eta`$, with the true principal term $`\sum_{(m,qr)=1}G_V(m)/\varphi(qr)`$. In the ordinary case, as in the lift, $`d,c_0,c_1`$ are determined by the three disjoint prime ranges in $`qr`$. The grouped coefficients cost at most $`O(1+l)`$.

Coprimality in the principal sum can be removed at $`o_\eta(H)`$ total cost: a missing prime divisor of m exceeds $`N^V`$, and the summed reciprocal totients are polylogarithmic. After summing the sieve coefficients the full model factor per d is

~~~math
 \frac{1}{\varphi(d)}\prod_{\substack{p\le N^\beta\\p\nmid N}}(1-1/(p-1))
  =\frac{\mathfrak S(N)}d\prod_{p\le N^\beta}(1-1/p)
           (1+O(\ell N^{-\eta})).
~~~
Restoring $`(d,N)>1`$ in this model costs $`o_\eta(1)`$ in normalized units by the harmonic tail over prime divisors of $`N`$. The absolute model bound is $`O(b_{G_V}\beta^{-2})`$, so the relative error above more than suffices. The signed term is $`2 b_{G_V}\ell\prod_{p\le N^\beta}(1-1/p)\cdot J_{N^\beta}(Y_0)`$. By the fixed-parameter Dickman limit LP (9), in limsup the last factor is at most $`1/\lfloor .48/\beta\rfloor!`$, hence $`O(V^{20})`$ on the stated interval. This proves (6) by (5). All applications use $`N\to\infty`$ first; no claimed uniform discrepancy as $`\eta`$ decreases with $`N`$ is needed.

## 4. The true upper edge and the two rough cofactors

We need the following **absolute** bound, not a separate signed equality at a different cutoff:

~~~math
 \sum_{\substack{m+n=N\\m,n\in J}} G_V(m)\mu^2(n)1_{v(n)>\beta}
                 \sum_{\substack{d\mid n\\Y_0<d\le N/B}} 1
       \ll_{\rm ls} a\,\beta^{-2}V^{-\chi}H .                       \tag{7}
~~~
The logarithmic width in base $`N`$ is $`2a+Al/\ell\le3a`$ eventually. The proof below records why the true roughness of $`n/d`$, and not just that of $`d`$, is retained.

By (1) it suffices to take $`|M_{V,Y}|`$ on m, $`Y=B,D`$, dropping the upper wall on $`v(m)`$ **after** this domination. On the right, by the prime-extraction count of FA §4, the harmonic sum of squarefree $`N^\beta`$-rough d over the strip is $`\ll a/\beta`$: use $`O(1+a\ell)`$ dyads above $`N^{.48}`$, each of cost $`O(1/(\beta\ell))`$. The cofactor $`n/d`$ has $`P^->N^\beta`$ and must also be sieved; this costs another $`1/\beta`$ in normalized units.

More explicitly take $`\xi=10^{-5}`$, $`\tau=10^{-9}V^{.0005}`$ and $`R=\tau/V`$. On m extract the whole part b from $`(N^V,N^\tau]`$ when $`b\le N^\xi`$. For this normal case write

~~~math
 |M_{V,Y}(m)|\le
     \sum_{\substack{f\mid m/b\\f\le Y}}
               |F_b(\log_N(Y/f))|,\quad
 F_b(x)=\sum_{\substack{c\mid b\\\log_N c\le x}}\mu(c).
~~~
The factor f and cofactor $`m/(bf)`$ are both $`N^\tau`$-rough. Sieve this latter cofactor and $`n/d`$ simultaneously to their respective thresholds. The progressions are $`bf\mid m,d\mid n`$. As in UG §4.3 remove true primes shared with N first, at $`o_\eta(H)`$ including all witnesses. Omit sieve tests at primes of $`bfd`$ for an upper bound (loss $`1+o_\eta(1)`$ since all exceed $`N^\eta`$); use the two roots coalesced at primes of $`N`$ elsewhere. The grouped positive majorant of FA §3 at level $`N^\xi`$ is permissible since $`\max(\tau,\beta)\le10^{-9}`$ eventually. The joint Euler factor is $`\ll\mathfrak S(N)/(\tau\beta\ell^2)`$.

The same rounding allowance applies here and to the tails below. For fixed b and auxiliary sieve factors $`c_1,c_2`$ with $`c_1c_2\le N^\xi`$, the moduli $`b f c_1,d c_2`$ are individually injective, with weights depending on their own separate variable. Their sizes are at most $`N^{.5+3\xi}`$, product $`\le N^{1+5\xi}`$ eventually **including $`d\le N/B`$**, since $`\ell^A=N^{o(1)}`$. Thus the dyadic split at product $`N^{.999}`$ and the Fejér–Bettin–Chandee estimate in FA §3 apply. There are at most $`N^{4\xi+o(1)}`$ outer choices, and the total error is $`O_\eta(N^{.999+4\xi+o(1)})=o_\eta(H)`$. In particular we did not bound the progression count pointwise by the model.

After summing, the cost of the m variables is bounded by

~~~math
 \frac1\tau\sum_{b\le N^\xi}\frac1b
       \sum_{\substack{f\le Y\\P^-f>N^\tau\\\mu^2(f)=1}}
                 \frac{|F_b(\log_N(Y/f))|}f
       \ll_{\rm ls} \tau^{-2}+\tau^{-1}R^{1-\kappa},               \tag{8}
~~~
where b ranges over the squarefree products in the specified interval. For $`b=1`$ use Mertens. For $`b>1`$ the f range with nonzero weight lies above $`Y/N^\xi>N^{.47}`$. The harmonic sum over any subinterval of exponent width $`h'`$ there is $`O((h'+1/\ell)/\tau)`$ by the same dyadic prime extraction. Layer the step function on its intervals of constancy and apply FA (3); the sum of the $`1/\ell`$ errors vanishes in the fixed-$`\eta`$ limit by the bounded harmonic moment of any fixed power of $`\tau_2(b)`$. Translation by $`\log_N Y`$ does not change the integral.

For an overloaded m use the expansion by actual $`f\mid m,\ f\le Y`$, with absolute weights 1. Either the $`(N^V,N^\tau]`$-part of f exceeds $`N^{\xi/2}`$ or the cofactor $`m/f`$ contains a divisor b from this prime range in $`(N^{\xi/2},N^{\xi/2+\tau}]`$, by greedy multiplication. In the first case the restricted harmonic sum over f is $`\ll V^{-1}e^{-\xi/(2\tau)}`$ by Rankin with exponent $`1/(\tau\ell)`$ on this part; the cofactor is sieved to $`N^V`$. In the second the harmonic cost of b is $`\ll R e^{-\xi/(2\tau)}`$ by the same tilt, that of f is $`O(1/V)`$, and the cofactor $`m/(bf)`$ is still sieved to $`N^V`$. The tilt changes the log Euler product by $`O(1)`$ since $`\sum_{p\le N^\tau}\log(p)/(p\tau\ell)\ll1`$. This gives the added m cost $`\ll V^{-2}(1+R)e^{-\xi/(2\tau)}`$. Both tails use the same sieve of the genuine $`n/d`$ as above.

Together the m costs are $`O(V^{-\chi})`$ because $`1-\kappa+.0005\kappa<\chi`$. This proves (7). Since $`a\le V^{.999}`$ we obtain (2) from (6) and (7), with $`.999-\chi=.042014`$. The $`S_B`$ term is already covered by (7), or is $`o_\eta(H)`$ by the strip $`(B,N/B]`$ alone, of exponent width $`2Al/\ell`$.

## 5. Odd ranks, dyadic summation and the original deletion

Whenever $`\beta\ge\eta`$ in our range, $`V_\beta=1_{\{v>\beta\}}V_\eta`$ on $`J`$. On squarefree rough n with no divisor in $`(B,n/B)`$, the divisors pair into complements with exactly one member $`\le B`$. This uses $`n>B^2`$. Hence even ranks at least two give $`M_{\beta,B}=0`$ there by the full Möbius sum; $`S_B`$ itself has a divisor in the excluded interval. A rank-three row with all its factors at most B has value $`-2`$ (each pair product exceeds B, since $`n>B^2`$). If some prime is above B and the central interval is empty, the other two have product at most B and the divisor sum is zero. Prime rows give $`V_\beta=0`$. The omitted central interval, on any one fixed-$`\eta`$ slice, costs $`o_\eta(H)`$ even with the full $`V_\eta`$ weight: apply (7)'s proof with exponent width $`2Al/\ell`$ and fixed-$`\eta`$ divisor bounds. This proves (4) by (2). Subtracting the two instances of (2) cancels the prime term exactly and gives (3).

For the unordered deletion use precisely UG (1) in either orientation, with the original $`D,\eta`$ and rank threshold. Every product above is bounded by a constant times

~~~math
      (|M_{\eta,B}(m)|+|M_{\eta,D}(m)|)
      (|M_{\eta,B}(n)|+|M_{\eta,D}(n)|),                            \tag{9}
~~~
when restricting the $`R_3`$ term to the stated distinct-prime box, since $`|M_{\eta,B}|=2`$ there. The indicator P, if considered separately, never meets a bad pair of these products in a problematic way; in the identities we **keep the prime payment unrestricted**. More precisely, the deletion acts only on the $`V`$, $`R_3`$, odd-rank and right-prefix residual products, not on the separately displayed $`[G_V,P]`$ or on the main left gain below.

The bad-pair absolute bound for (9) is $`O_{\rm ls}(\eta^{.0015}H)`$. Indeed UG §§2–3 use only the divisor bound on the narrow arm and the actual existence of a divisor in $`(D,B]`$. In UG §4.1 the other arm may have prefix $`D`$ as well as $`B`$: the case $`b=1`$ only shortens the range, the $`b>1`$ weight is merely translated as in (8) with $`D/N^\xi>N^{.47}`$, and the overloaded upper bound merely shortens the f range. The true dyadic moduli of UG §4.3 do not increase. No shifted angle test is used here. This proves the asserted deletion margin in either orientation by UG §5. The endpoints belong to only one V interval; (9) is a common pointwise majorant for the **sum over disjoint slices**, so there is no multiplication by their number. When comparing two different thresholds the same statement holds with a factor of two.

For completeness, the connection with the ordered prime count is as follows. The ordinary BV proof of TC §3 with $`D=B/N^\delta`$ gives, for each fixed $`j>0`$,

~~~math
 [P1_{J_+},M_{\eta,D}]=O_{{\rm ls},j}(\eta^j H),\qquad
 [\mathcal A\,1_{v>\epsilon},M_{\eta,D}]=O_{{\rm ls},j}(\eta^j H).
~~~
Indeed use the grouped sieve to $`N^\eta`$ with orders $`2\lfloor\delta/(500\eta)\rfloor+2i`$, so its level exponent is $`\le .008\delta+6\eta<\delta/2`$ for sufficiently small $`\eta`$. The factorial decay is superpolynomial in $`\eta`$ as $`\delta/\eta=\eta^{-.001}`$. The full signed scalar contains $`J_{N^\eta}(D)`$, and the rough absolute masses are at most polynomial in $`1/\eta`$. Ordinary BV applies to the genuine largest-prime column as in §3 with the extra single cut $`v>\epsilon`$, or to the prime column directly. Balanced-semiprime costs against P or these left columns are $`o_\eta(H)`$ by the middle strip. By (1) this yields

~~~math
        g(N)=2[\mathcal B,P]-2[\mathcal A,P]
                            +O_{{\rm ls},j}(\eta^jH),
~~~
as the missing endpoints cost $`O(N/\ell^8)`$ and the midpoint costs at most one. In particular our resulting product, for the choice $`\beta=\beta_1`$ on each slice, is

~~~math
 \begin{split}
 g(N)={}&2[\mathcal B,P]
    +2[\mathcal A1_{v>\epsilon},M_{\eta,D}-h]
    +2\sum_V [\mathcal A_V,V_{\beta_1(V)}]
    +O_{\rm ls}\!\left(\epsilon^{.042014}\log^2(1/\epsilon)H\right).
 \end{split}                                                        \tag{10}
~~~
The implied constant can absorb $`10^8`$. Here $`\sum_{V<\epsilon} V^{.042014}L_V^2\ll \epsilon^{.042014}\log^2(1/\epsilon)`$ by geometric summation. More generally for every choice of $`\beta`$ in (2), $`\sum_V E_V(\beta)\ll\epsilon^{.004014}`$, since $`.042014-2(.019)=.004014`$. These remain true with any slice cut short at $`\epsilon`$. In (10) restricting both residual products by the original unordered deletion incurs the additional $`O_{\rm ls}(\eta^{.0015}H)`$ error by (9), with the main gain intact. The dynamic threshold is a **pair test**, not a fixed one-variable replacement on the right in other identities. There is no duplication of prime gains from (2).

The comparison (3) therefore holds after summing all these dyads even for the full interval from $`\beta_0`$ to $`\beta_1`$. It controls an actual set of odd-rank contributions, not each individual rank and not the tail (4) without its prime cost. In particular (10) and (4) alone would merely return the prime difference and do not prove positivity.

