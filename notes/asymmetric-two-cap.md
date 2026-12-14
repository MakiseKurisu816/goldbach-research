# An asymmetric completion with a nonnegative left arm and a two-cap right obstruction

Use the unchanged target and the full ordered sum. The starting ingredients are *atg-fixed-B-right-zero-completed-en* (RZ), *atg-fixed-B-rough-critical-strip-en* (RS), *atg-fixed-B-opposite-gap-single-slot-en* (OS), and *atg-fixed-B-power-extension-v1* (PE). The argument below proves the new identity directly, without assuming any unordered deletion, presuming a comparison between diagonal and mixed entries, or applying the symmetric boundary estimate at a new scale. It does not establish a strictly positive lower bound.

## 1. Exact definitions and quantifiers

Let $`N`$ be even and large, $`\ell=\log N`$, $`l=\log\ell`$, $`B=\sqrt N/\ell^A`$ with fixed sufficiently large $`A`$, $`J=[N/\ell^8,N-N/\ell^8]\cap\mathbb Z`$ and $`J_\pm`$ its strict right and left halves, respectively ($`J_-=\{m\in J:m<N/2\}`$). All columns vanish off $`J`$. Use

~~~math
 [f,g]=\sum_{m+n=N,\ m\in J} f(m)g(n),\quad
 b_G=\frac{\ell}{N}\sum_{m\in J}G(m),\quad
 H=\frac{\mathfrak S(N)N}{2\ell^2}
~~~
with the full binary singular series. Write $`X\simeq Y`$ if for every fixed $`M>0`$ the limsup over even $`N\to\infty`$ of $`|X-Y|`$ is $`O_M(\eta^M)`$ as $`\eta\downarrow0`$. In all distribution theorems $`\eta`$ is held fixed first.

Set

~~~math
 L=\log(1/\eta),\qquad a=1/L,\quad \sigma=a/2,\quad
 \Delta=a/4,\quad \zeta=1/L^2,\quad D=B/N^\Delta,\quad T=B/N^a .
~~~
Here $`T`$ is a real cutoff, not a negative-part column. For $`\beta=\eta`$ or $`\zeta`$ put

~~~math
 \begin{aligned}
  \rho_\beta(m)&=1_{P^-m>N^\beta},\qquad
  M_{\beta,y}(m)=\mu^2(m)\rho_\beta(m)\sum_{d\mid m,\ d\le y}\mu(d),\\
  C_\beta&=M_{\beta,B}-M_{\beta,D},\quad
  V_\beta=M_{\beta,B}-P-S_B,\qquad
  \gamma(m)=.5-\max_{d\mid m,\ d\le\sqrt N}\log_Nd,\\
  W_\beta(n)&=\mu^2(n)\rho_\beta(n)
       \sum_{\substack{d\mid n\\ d=i j\ {\rm for\ some}\ i\le N^a,\ j\le T}}\mu(d).
 \end{aligned}
~~~
$`P,S_B`$ are the original prime indicator and squarefree semiprime indicator with both primes above $`B`$. In $`W_\beta`$ the split is by **existence**, not multiplicity. Each such $`d`$ is at most $`B`$. If

~~~math
                    u_a(d)=\max_{i\mid d,\ i\le N^a}\log_N i ,
~~~
then the test is exactly $`\log_N(B/d)+u_a(d)\ge a`$, since one may always take the largest allowed $`i`$. In particular this is the **complement** of the intrinsic upper gate of RZ at $`b=a`$; the symmetric truncation of RZ is not used at $`b=a`$.

The left endpoint may independently use $`\alpha=\eta`$ (keeping the original gain) or $`\alpha=\zeta`$ (bounded rank on both arms). Define one-variable columns supported on $`J_-`$:

~~~math
 \begin{aligned}
  T_\alpha^-(m)&=1_{J_-}\min(V_\alpha(m),0),&
  U_\alpha^L(m)&=1_{J_-}\max(V_\alpha(m),0),\\
  H_\alpha^L(m)&=1_{J_-}\big(C_\alpha(m)-U_\alpha^L(m)\big)_+,&
  B_\alpha^L(m)&=|T_\alpha^-(m)|+H_\alpha^L(m),\\
  A_\alpha^L(m)&=U_\alpha^L(m)-1_{J_-}C_\alpha(m)+H_\alpha^L(m).
 \end{aligned}
~~~
Thus $`A_\alpha^L\ge0`$, $`B_\alpha^L\ge0`$, and

~~~math
       A_\alpha^L-B_\alpha^L=1_{J_-}(M_{\alpha,D}-P-S_B).          \tag{1}
~~~
For a right row $`n=N-m>N/2`$ use the **actual left gap**:

~~~math
       A_\beta^R(n;m)=
       \begin{cases}
        W_\beta(n)-P(n)-S_B(n),&\gamma(m)\le\sigma,\\
        M_{\beta,D}(n)-P(n)-S_B(n),&\gamma(m)>\sigma .
       \end{cases}                                                 \tag{2}
~~~
In the original left choice $`\alpha=\eta`$ the term $`|T_\eta^-|`$ is precisely the nonnegative gain of RS before adding the new $`H_\eta^L`$. For either independent choice $`\alpha,\beta\in\{\eta,\zeta\}`$ one has

~~~math
 \boxed{\displaystyle
 \frac{g(N)}H\simeq
 \frac{2[B_\alpha^L,P]+2\sum_{m\in J_-} A_\alpha^L(m) A_\beta^R(N-m;m)}H .}
                                                                    \tag{3}
~~~
The factor 2 records both orientations of the full ordered count. In particular changing the right threshold from $`N^\eta`$ to $`N^\zeta`$ costs a superpower-small **signed** error in this very product. On the right the latter choice leaves rank at most $`\lfloor L^2\rfloor`$ and no primal or balanced-semiprime rows. With $`\alpha=\zeta`$ this rank bound holds on the left as well; with $`\alpha=\eta`$ no such bound on the original left is claimed.

An essential sign check is

~~~math
 \frac1H\sum_{m\in J_-}A_\alpha^L(m)A_\beta^R(N-m;m)
                     \simeq -\frac{[A_\alpha^L,P]}H .              \tag{4}
~~~
Thus (3) does **not** yield positivity by discarding its remaining product. The gains and the signed loss are compared on real integers at the same fixed target.

## 2. Uniformity at the logarithmic scales

We give the estimate that is stronger than simply citing PE's arbitrary inverse powers of $`L`$. For every fixed $`K>0`$, at fixed $`a`$ with $`0<a<.01`$,

~~~math
 \limsup_{N\to\infty}\sup_{N^{.28}\le x\le N}
     \left|J_{N^a}(x)\right|\ll_K e^{-.14K/a},\qquad
 J_y(x)=\sum_{d\le x,\ P^-d>y}\frac{\mu(d)}d.                       \tag{5}
~~~
The implied constant is independent of small $`a`$. For $`y`$ sufficiently large in terms of $`K`$, put $`\lambda=K/\log y\le1/4`$ and $`f(n)=1_{P^+n\le y}n^\lambda`$. Then

~~~math
  \sum_{n\ge1}f(n)/n\ll_K\log y,\qquad
  \sum_{p^j\le t,\ p\le y}(p^j)^\lambda\log p\ll_K t .
~~~
The first follows from the Euler product, with extra first-power logarithm bounded by $`\sum_{p\le y}(p^\lambda-1)/p\ll_K1`$ and a convergent higher-power part. The second uses Chebyshev for $`j=1`$, because $`p^\lambda\le e^K`$, and $`O(t^{1/4}\sqrt t\log^2(2t))=O(t)`$ for higher powers. Expanding $`\log n`$ gives $`\sum_{n\le t} f(n)\log n\ll_K t\log y`$. On $`\sqrt t<n\le t`$ this gives $`\sum f(n)\ll_K t`$ for $`t\ge y`$, and the smaller $`n`$ cost $`O(t^{5/8})`$. For $`t<y`$ use $`n^\lambda\le e^K`$. Consequently

~~~math
                 \Psi(t,y)\ll_K t e^{-K\log t/\log y}.
~~~

The exact convolution for $`J_y(x)`$ is the reciprocal harmonic sum over $`y`$-smooth $`b\le x`$ of $`\sum_{c\le x/b}\mu(c)/c`$. For $`b\le\sqrt x`$ the ordinary Möbius PNT with arbitrarily many log powers absorbs the harmonic sum $`O(1+\log x)`$. For larger $`b`$ group $`x/b`$ dyadically starting at 1; in each range the smooth harmonic mass is $`\ll_K e^{-(K/2)\log x/\log y}`$ by the displayed $`\Psi`$ bound at its upper endpoint, and the PNT bound on the inner sum decays summably with the dyadic index. This proves (5). The order is: choose $`K`$ for the desired accuracy, fix $`\eta`$, then take $`N`$ large enough; no estimate with $`K`$ increasing with $`N`$ is needed.

For $`\beta\in\{\eta,\zeta\}`$ consider the signed reciprocal sum over $`N^\beta`$-rough divisors in $`W_\beta`$. Write $`d=fQ`$ with $`f`$ the full product of its primes up to $`N^a`$, and $`P^-Q>N^a`$. Since $`u_a(d)=u_a(f)`$ the upper endpoint for $`Q`$ is

~~~math
                   Q\le \frac Bf \min(1,N^{u_a(f)-a}).
~~~
For $`f\le N^{.2}`$ this is at least $`N^{.28}`$ eventually, so (5) applies, with harmonic mass $`\ll a/\beta`$ for $`f`$. For $`f>N^{.2}`$ use Rankin with exponent $`K/(a\ell)`$ on $`f`$. As in (5), the change in log Euler product for primes up to $`N^a`$ is $`O_K(1)`$, so the total tail is $`\ll_K\beta^{-1}e^{-.2K/a}`$. The full prefix $`d\le D`$ has the same superpower bound by (5) with $`a`$ there replaced by $`\beta`$. All these estimates survive any fixed powers of $`1/\eta`$: $`e^{-cK/a}=\eta^{cK}`$ and $`K`$ is arbitrary. They apply to the upper strip in $`W_\beta`$ too, by subtraction since $`D>T`$ and the portion below $`D`$ may itself be restricted. More precisely for that restricted prefix impose $`Q\le D/f`$ as well, and for the upper strip subtract this prefix. Each upper endpoint when $`f\le N^{.2}`$ still exceeds $`N^{.28}`$. We do not claim the unrestricted $`d\le D`$ lies inside the two-cap test.

## 3. The actual distributions and two independent roughness choices

We need

~~~math
 \begin{aligned}
 [A_\alpha^L1_{\{\gamma\le\sigma\}},W_\beta]/H&\simeq0,\\
 [A_\alpha^L1_{\{\gamma>\sigma\}},M_{\beta,D}]/H&\simeq0,\\
 [P1_{J_+},M_{\alpha,D}]/H&\simeq0 .                             \tag{6}
 \end{aligned}
~~~
For either composite test $`G`$ on the left, $`b_G\ll\alpha^{-2}`$ in limsup by the elementary rough count: dominate by a constant times $`\rho_\alpha\mu^2\tau(m)`$ and apply JR §2 with $`v=2`$. All sign decisions in $`A_\alpha^L`$, including the extra positive part, use finitely many subset-product comparisons at fixed $`\eta`$. The test is supported on rows with largest prime $`x\le N/D`$: the $`U_\alpha^L`$ part requires $`x<N/B`$, and if $`C_\alpha\ne0`$ then a witnessed divisor $`d>D`$ either contains $`x`$ or has $`x\le N/d`$. Thus $`x>N^\alpha`$ on nonzero rows, its cofactor is at least $`D/\ell^8`$ and for fixed cofactor the weight has variation $`O_\eta(1)`$ before the prime indicator. RS (3)'s ordinary BV proof applies at modulus level $`N^{.5-\Delta/2}`$ with arbitrary fixed logarithmic saving. For the prime test in (6) ordinary prime BV suffices at this same level. In particular the third line does not use any balanced-factor condition on the prime.

For the first two tests factor the right roughness at $`r_0=N^\beta`$, and for the last one at $`r_0=N^\alpha`$. Write $`\omega=\log_Nr_0`$ here. For any divisor subset in the required prefix use the grouped upper and lower sieve of RS (4) with orders

~~~math
        k_i=2\lfloor\Delta/(500\omega)\rfloor+2i
~~~
on the ranges $`r_0^{2^{-i-1}}<p\le r_0^{2^{-i}}`$, omitting primes of $`N`$. The auxiliary product $`c`$ satisfies

~~~math
 \log_N c\le .008\Delta+6\omega \le a/100
~~~
for sufficiently large $`L`$, since $`\omega\le L^{-2}`$ (also $`\log_Nc<\Delta/2`$). On each group the ordinary rates $`1/(p-1)`$ have bounded sum and survival bounded away from zero, because $`2\mid N`$. The relative upper and lower errors are at most a constant times $`\sum_i C^{k_i+1}/(k_i+1)!`$ by the telescoping product argument of RS. This is $`O_M(\eta^M)`$ for every fixed $`M`$ since $`k_0\gg L`$ eventually. We use **factorial decay**, not just the weaker exponential upper bound. The normalized absolute condition number is $`O(b_{|G|}\omega^{-2})`$, using the harmonic mass $`O(1/\omega)`$ of rough divisors. A fixed power of $`1/\eta`$ suffices for every test.

For the additional $`D<d\le B`$ portion in the first line of (6), an eligible divisor has a genuine slot $`v\mid d`$ with

~~~math
                     .75a=a-\Delta\le\log_N v\le a .
~~~
This slot can be composite. The actual left gap provides a subset product in $`[N^{.5-\sigma},\sqrt N]`$. The sorting and fixed-rank box proof of OS §2 applies to this near test, exactly as for RZ §2: the additional comparisons to $`D`$ have the same boundary estimate since the moving prime exceeds $`N^\alpha`$. Take the first legal near-half subset per box. For [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) let $`x=N^{1+o(1)}`$ be the product scale, $`Q_1,Q_2`$ the dyadic sizes of $`dc/v,v`$, $`\epsilon=a/100`$ and $`d_0=\log_x(Q_1Q_2)-.5\le a/100+o(1)`$. Then

~~~math
 \begin{aligned}
 \log_x(Q_1^7Q_2^{12})&\le 3.5+.07a+5a+o(1)<4-10\epsilon,\\
 \log_x(x^{2d_0+\epsilon}Q_1)&\le .5+.04a-.75a+o(1)<.5-\sigma,\\
 \log_x(x^{1-\epsilon}/Q_1)&\ge .5+.75a-.02a+o(1)>.5.
 \end{aligned}
~~~
All margins are fixed before the $`N`$ limit. A prime slot supplies Siegel–Walfisz as in OS. Choose one $`v`$ per modulus, using the common target $`N`$ at both levels of the nested supremum. No witness multiplicity is inserted. The separated rough and small parts of $`dc`$ determine $`d,c`$. The distribution constants and the number of boxes enter only $`o_\eta(1)`$ errors.

The following coprimality point matters because $`\alpha`$ and $`\beta`$ can differ. Before expansion discard true pairs with a common prime of $`N`$: it exceeds $`N^{\min(\alpha,\beta)}`$ on the original rough pairs, hence costs $`o_\eta(H)`$ by the $`O(N\ell/N^{\min(\alpha,\beta)})`$ row count and the divisor bound. The same count covers spurious rows when small primes of $`N`$ are omitted from the quotient sieve, since the opposite composite test remains $`\alpha`$-rough (or is a prime in $`J`$). Forbid $`(d,N)>1`$ in the progression step; dropping the squarefree projection on a rough side costs $`O(N/r_0)`$ exceptional rows. In the principal terms the coprimality restriction on $`G`$ may then be removed at negligible cost: each fixed modulus loses only $`O_\eta(N\ell/N^{\min(\alpha,\beta)})`$ mass and the reciprocal totient sum is polylogarithmic. The lost reciprocal mass from restoring $`(d,N)>1`$ in the model is $`o_\eta(1)`$ by the prime tail on $`N`$. For a prefix or selected part $`\mathcal E`$ the resulting normalized scalar is

~~~math
        2b_G\,\ell V_0(r_0)
           \sum_{\substack{d\in\mathcal E\\P^-d>r_0}}\mu(d)/d .
~~~
All signs are split before using nonnegative bounds and recombined here. Section 2 makes this superpower-small. This proves (6).

The balanced-semiprime terms against $`P`$ or $`A_\alpha^L`$ are $`o_\eta(H)`$. Indeed $`S_B`$ has a squarefree divisor $`B<d\le N/B`$ and both rows involved are at least $`N^{\min(\alpha,\beta)}`$-rough. The actual two-root upper sieve and the $`O_\eta(l/\ell)`$ reciprocal strip bound from *two-gate-fold-en* §5 apply. All rank factors are fixed in this $`N`$ limit. The ordered prime count outside $`J`$ and the midpoint cost $`O(N/\ell^8+1)=o(H)`$.

It follows from the first two lines of (6) that (4) holds. From (1), the last line of (6), the balanced-semiprime estimate and the strict-half convention,

~~~math
                    2[B_\alpha^L-A_\alpha^L,P]/H\simeq g(N)/H .
~~~
This proves (3). In particular the full left gain at $`\alpha=\eta`$ is not altered by raising the right cutoff, and the $`\alpha=\zeta`$ variant uses its **own** gain. The partial product on the right low band $`w<P^-n\le N^\zeta`$ therefore vanishes in the superpower sense for either fixed left choice. This is cancellation in a true reflected sum, not an assertion of pointwise vanishing on that entire band.

## 4. Pointwise sign and the two strict windows

On either arm non-squarefree rows and rows below their required roughness cutoff are zero. Prime and $`S_B`$ rows have only the unit divisor below $`B`$, so that the subtractions in (1)–(2) leave zero, not $`-1`$. On a squarefree semiprime with a factor at most $`B`$ the other prime is above $`B`$ since $`n>B^2`$; either right divisor sum equals 0 or 1. Thus a strictly negative right row always has rank at least 3.

Consider the near branch $`\gamma(m)\le\sigma`$ and let $`s_a(n)`$ be the product of all primes of the right row up to $`N^a`$. For a squarefree $`N^\beta`$-rough row with $`1<s_a(n)\le N^a`$, write $`d=fQ`$ with $`f\mid s_a(n)`$ and $`P^-Q>N^a`$. The maximum admissible first factor of $`d`$ is exactly $`f`$. Hence the two-cap test is simply $`Q\le T`$, independent of $`f`$. The sum over the full $`f`$ set vanishes, and $`P=S_B=0`$ here. We obtain

~~~math
         A_\beta^R(n;m)=0
       \quad\text{if }\gamma(m)\le\sigma,\qquad 1<s_a(n)\le N^a.    \tag{7}
~~~
A positive left correction cannot create a product on these rows. For $`s_a(n)=1`$ one instead has just $`M_{\beta,T}(n)-P(n)-S_B(n)`$; any nonzero such right endpoint has rank at most $`\lfloor L\rfloor`$.

For an arbitrary squarefree rough right row $`n`$ put $`p=P^-n`$. The eligible divisor family in $`W_\beta`$ is downward closed: removing primes from either factor of any feasible split preserves its upper bound. Pair each $`d\mid n/p`$ with $`pd`$. An eligible $`d`$ contributes $`\mu(d)`$ after pairing if and only if $`pd`$ is **ineligible**. This is equivalent to the following two conditions together:
1. There exists at least one legal $`d=i j`$, $`i\le N^a,\ j\le T`$.
2. **Every** legal split satisfies

~~~math
                    N^a/p<i\le N^a,\qquad T/p<j\le T .             \tag{8}
~~~
Indeed if $`i\le N^a/p`$ or $`j\le T/p`$ in even one split, put $`p`$ in that factor to make a legal split of $`pd`$. Conversely any legal split of $`pd`$ places $`p`$ in one of its factors, and removing $`p`$ gives a split of $`d`$ violating the corresponding strict lower bound. This includes equality at the lower endpoints. Each such $`d`$ is counted once, even if many splits witness it. It follows on rank at least 3 that the right near entry is strictly negative **if and only if** the odd-rank witnesses of (8) outnumber the even ones. In particular a witness has $`B/p^2<d\le B`$. On $`s_a>N^a`$ there must be at least two small primes, and the first strict interval in (8) is substantive.

For exactly two small primes $`p<q`$ with $`pq>N^a`$, put $`E=n/(pq)`$. Then

~~~math
               W_\beta(n)=-\sum_{\substack{Q\mid E\\T/p<Q\le T}}\mu(Q).
                                                                    \tag{9}
~~~
For $`Q\le T`$ the small subsets $`1,p,q`$ all fit, whereas $`pq`$ fits exactly for $`Q\le T/p`$ since one of its primes must join $`Q`$ in the second factor and $`p`$ is the smaller one. For $`Q>T`$ none fits. This proves (9). A negative row in (9) needs an even-rank $`Q>T/p\gg N^{.5-3a}`$ and $`E/Q>1`$ (use $`n\ge N/\ell^8`$ and $`pq\le N^{2a}`$), so at least five primes occur overall. If there are at least three small primes and at most four primes overall, the product of the small ones is below $`T`$ and there is at most one large prime; it exceeds $`B`$ because the row belongs to $`J`$. The whole small divisor sum then vanishes. Thus the near overloaded case $`s_a>N^a`$ contributes **no negative rank at most four**.

In the far branch the right criterion is the ordinary single strict interval $`D/p<d\le D,\ d\mid n/p`$, with odd witnesses outnumbering even ones. In this branch the positive left input is especially restricted. Indeed any nonzero $`C_\alpha(m)`$ implies $`\gamma(m)\le\Delta+A l/\ell<\sigma`$ eventually, so far left $`A_\alpha^L>0`$ requires $`V_\alpha(m)>0`$. Such a row has no divisor in $`(B,m/B)`$ by the gap. Complementing divisors then gives zero in even rank, and on rank three the values can only be $`-2`$ or 0 (all primes at most $`B`$, or the remaining two have product at most $`B`$). Rank one and two are absent from $`V_\alpha`$. The smallest prime $`p_0`$ of $`m`$ gives a critical $`B/p_0<d\le B`$ dividing $`m/p_0`$; take the larger of $`d,m/(p_0d)`$ and if necessary its complement in $`m`$ exactly as in RZ §1. This gives $`\gamma(m)\le\tfrac12\log_N p_0+O_A(l/\ell)`$. Thus $`\log_Np_0>a-o(1)`$, forcing rank at most $`\lfloor L\rfloor`$ eventually at fixed $`L`$. Only positive left **odd ranks from 5 through $`\lfloor L\rfloor`$** can feed the far branch.

These are sign certificates, not estimates of the surviving net loss. In particular imposing the two strict windows without their signs or summing their factorizations with multiplicity would not establish a lower bound.

