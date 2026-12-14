# Completing the whole-row shoulder by composite divisors costs exactly its net

Use [DS, the genuine least-prime and whole-row shoulder note](whole-row-dickman-shoulder.md). This is a completion in the **same prime-reflected left comparison**, not a new shoulder on the other endpoint. Composite divisors are allowed throughout, with all their prime factors above a decreasing cutoff. We prove that the resulting new whole rows cancel DS's prime-shoulder net, and give the sign on each fixed interval of the minimum prime of the observed divisor.

## 1. Statement on actual whole rows

Use the even N, $`\ell=\log N,\ l=\log\ell`$, $`J_-=[N/\ell^8,N/2)\cap\mathbb Z`$, $`\mathcal E F=H^{-1}\sum_{m\in J_-}P(N-m)F(m)`$, $`H=\mathfrak S(N)N/(2\ell^2)`$, and $`A_L,B_L`$ from DS (1). Thus

~~~math
 B_L-A_L=h-M_{\eta,D},\qquad
 M_{\eta,Y}(m)=R_\eta(m)\sum_{f\mid m,\ f\le Y}\mu(f),\qquad
 R_\eta(m)=\mu^2(m)1_{P^-m>N^\eta},
~~~
where $`h=P+S_B`$ includes the squarefree semiprimes with both factors above $`B=\sqrt N/\ell^A`$. As before $`N\to\infty`$ first with $`\eta`$ fixed; $`o(1)`$ means the absolute limsup then tends to zero as $`\eta\downarrow0`$, and $`o_\eta(1)`$ only refers to N. Set

~~~math
 \begin{gathered}
  \delta=\eta^{.999},\quad D=B/N^\delta,\quad t=.5-\delta,\quad
  R=\delta/\eta,\quad L=R^{1/80},\quad Q_0=D/N^{\eta L},\\
  b=R^{-1/500},\qquad b\le a\le1/4,\\
  \mathcal D_a=\{d: Q_0<d\le D,\ \mu^2(d)=1,\ P^-d>N^a\},\\
  \mathcal S_a=\{m\in J_-:R_\eta(m)=1,\ d\mid m\text{ for some }d\in\mathcal D_a\}.
 \end{gathered}
~~~
Here a is fixed before the N limit, and may depend on $`\eta`$. In particular $`\mathcal S_{1/4}`$ is exactly DS's prime shoulder, since $`D<\sqrt N`$.

For $`\varrho,\omega`$ the Dickman and Buchstab functions as in DS (6), write

~~~math
    W_a=\frac1a\omega(.5/a),\qquad C_a=2\varrho(.5/a-1),\qquad
    \mathcal T_L=e^{-\gamma_E}\int_0^L\mathbb E|Z_w|\,dw
~~~
where $`Z_w=\sum_{I:\sum_{i\in I}x_i\le w}(-1)^{|I|}`$ for the Poisson process of intensity $`dx/x`$ on $`(1,L]`$. The numbers $`C_a,W_a`$ should not be confused with left row columns. Then

~~~math
 \boxed{\begin{aligned}
   \mathcal E(1_{\mathcal S_a} B_L)
      &=\tfrac12(W_a\mathcal T_L+C_a)+o(1),\\
   \mathcal E(1_{\mathcal S_a} A_L)
      &=\tfrac12(W_a\mathcal T_L-C_a)+o(1),\\
   \mathcal E(1_{\mathcal S_a}(B_L-A_L))&=2\varrho(.5/a-1)+o(1).
 \end{aligned}}                                                  \tag{1}
~~~
The errors are absolute, not relative to the possibly diverging unsigned terms. Every m counts once. In particular,

~~~math
 \begin{aligned}
 \mathcal E(1_{\mathcal S_{1/4}}(B_L-A_L))&=2+o(1),\\
 \mathcal E(1_{\mathcal S_b\setminus\mathcal S_{1/4}}(B_L-A_L))&=-2+o(1),\\
 \mathcal E(1_{\mathcal S_b}(B_L-A_L))&=o(1),\\
 \mathcal E(1_{J_-\setminus\mathcal S_b}(B_L-A_L))&=g(N)/(2H)+o(1).
 \end{aligned}                                                     \tag{2}
~~~
On the second set the shoulder has a composite divisor but **no prime** in that interval. For fixed $`0<a_1<a_2\le1/4`$ the net on $`\mathcal S_{a_1}\setminus\mathcal S_{a_2}`$ tends to $`C_{a_1}-C_{a_2}<0`$ since $`\varrho`$ decreases strictly above 1. These are nested sets of rows, not a count with repetitions of d. Up to a negligible weighted error they also describe the minimum prime of the unique observed divisor. This does not restrict the least prime of m in the same way.

## 2. A complementary-prefix estimate on a much wider range

Fix $`d\in\mathcal D_a`$, and put $`m=dv`$, $`X=N/(2d)`$, $`w=\log_N(D/d)/\eta`$. Unless stated otherwise, the v sums require $`m\in J_-`$, $`R_\eta(m)=1`$ and $`N-m`$ prime. We may assume $`(d,N)=1`$. Normalize them by

~~~math
                      H_d=\mathfrak S(N) X/(\eta\ell^2).
~~~
To avoid a proliferation of powers use

~~~math
           U_0=b^2,\qquad T=U_0/\eta,\qquad K=\lfloor20\log T\rfloor.
~~~
Thus $`\eta=R^{-1000}`$, $`\delta=R^{-999}`$, $`KU_0=o(b)`$ and $`T\gg R`$. We prove, for $`Z(v,Y)=\sum_{e\mid v,\ e\le Y}\mu(e)`$,

~~~math
 \sup_{\delta/2\le c\le .5-b}
       H_d^{-1}\sum_v |Z(v,N^c)|
                \ll \frac{R^{-1/40}}{bU_0}+o_\eta(1).              \tag{3}
~~~
The bound is uniform in d. The same argument applies to a strict endpoint; the two moving complements with exponents $`2\delta+\eta w+O_A(l/\ell)`$ and $`\delta+\eta w+O_A(l/\ell)`$ are treated below.

For $`s\le N^{.5-b/2}`$ squarefree and $`N^\eta`$-rough with $`(ds,N)=1`$, and $`\eta\le u\le U_0`$, we have

~~~math
 \#\{j\le X/s:P^-j>N^u,\ N-dsj>N/2\ {\rm prime}\}
                      \ll\frac{\mathfrak S(N)X}{sbu\ell^2}.        \tag{4}
~~~
This is DS (4) with d replacing the prime and Selberg level $`N^{b/10}`$. Indeed $`X/s\ge N^{b/2}/2`$, and $`u\le b^2<b/50`$ for sufficiently small $`\eta`$. Sift the prime expression through $`N^{b/50}`$, and j through $`N^u`$. The mean logarithm bound on the full sieve Euler sum retains at least half at level $`N^{b/10}`$, and now its product lower bound is $`\gg bu\ell^2/\mathfrak S(N)`$. The rounding cost is negligible; primes dividing ds are all $`>N^\eta`$. If $`(ds,N)>1`$ the prime count vanishes.

### 2.1 Extended Poisson estimate

For intensity $`dx/x`$ on $`(1,T]`$ use $`Z_s^{(T)}`$ for the Poisson subset sum at any $`s\ge0`$, including $`s>T`$. We need

~~~math
              \mathbb E|Z_s^{(T)}|\ll (\min(s,T))^{-1/40}
                       \quad(s\ge1),\qquad Z_s^{(T)}=1\quad(s<1).   \tag{5}
~~~
For $`1\le s\le T`$ restrict to the process through s and use §2.3 of DS with upper parameter s. Although DS states its arithmetic application only up to three quarters of the upper parameter, the probability proof there needs just the lower bound by one eighth and the density bound through the upper parameter, and so includes equality with that parameter. For $`s>T`$ the same nonzero-event proof works: a first point below $`T^{1/20}`$ forces a subset sum in $`(s-T^{1/20},s]`$ when $`Z_s^{(T)}\ne0`$. The tilted density bound there remains $`xf(x)\le zT^z`$ with $`z=2/3`$, by using the restricted exponential of $`1_{1<x\le T}\,dx/x`$, of total mass $`T^z`$ after tilting. Thus $`\Pr(Z_s^{(T)}\ne0)\ll T^{-1/20}`$.

For the second moment let $`\rho_T(s)=\mathbb E Z_s^{(T)}`$. Since the missing part of the negative convolution exponential is restored by multiplying by $`\exp_*(1_{x>T}dx/x)`$, one has

~~~math
 0\le\rho_T(s)=\varrho(s)+\int_T^s
           \frac{\omega(u/T)}{T}\varrho(s-u)\,du
                \le\varrho(s)+e^{\gamma_E}/T.
~~~
The integral is zero if $`s<T`$. The common-subset measure in the square is $`\exp_*(1_{1<x\le T}dx/x)`$, of total mass T, atom 1 at zero and remaining density bounded above by $`\omega\le1`$. Convolving it with $`\rho_T^2`$ consequently gives a bounded second moment for every s: use $`\rho_T^2\le 2\varrho^2+2e^{2\gamma_E}/T^2`$. This proves (5).

### 2.2 Arithmetic summation

Separate each divisor $`e=fg`$ by $`P^-f>N^{U_0}`$, $`P^+g\le N^{U_0}`$, allowing unit factors. Write $`\mathcal X`$ for the coordinates $`(\log_N p)/\eta`$ of the k primes of v in $`(N^\eta,N^{U_0}]`$. Then

~~~math
 Z(v,N^c)=\sum_{\substack{f\mid v,\ f\le N^c\\P^-f>N^{U_0}}}
   \mu(f)\sum_{\substack{I\subset\mathcal X\\\sum_{i\in I}x_i\le(c-\log_N f)/\eta}}
                                                      (-1)^{|I|}.
~~~
For $`k\le K`$ take the product g of **all** the small primes and apply (4) with $`s=fg`$, $`u=U_0`$. Indeed $`s\le N^{.5-b+KU_0}<N^{.5-b/2}`$. This bounds the normalized absolute value summed over v for a fixed f and its inner expression by

~~~math
  \frac{C}{bf}\mathbb E\left|Z_{(c-\log_N f)/\eta}^{(T)}\right|
                         +\frac{o_\eta(1)}{f}.                    \tag{6}
~~~
We used $`1/T=\eta/U_0`$ and reciprocal PNT on the ordered small primes divided by $`k!`$, exactly as in DS §2.2. Uniformity in the moving threshold follows from continuity for all nonempty subset sums at fixed $`\eta`$, with the empty term kept separately.

The reciprocal sum of the squarefree f, as a measure of $`x=\log_N f`$ on $`[0,.5]`$, tends to

~~~math
                   \delta_0+\frac1{U_0}\omega(x/U_0)\,dx
~~~
with the density understood as zero below $`U_0`$. This follows from the positive convolution exponential in DS (6). The total mass is $`O(1/U_0)`$ and the interval $`(c-\delta/4,c]`$ has mass $`O(\delta/U_0)`$, with no unit there. On that interval use a uniform bound from (5); elsewhere the argument is at least $`R/4`$. This gives the bound (3) for $`k\le K`$.

For $`k>K`$ use the same $`j_0=\lfloor3\log T\rfloor`$ binomial majorant as in DS (5) on the absolute divisor count. For a fixed f, a small divisor g with $`fg\le N^c`$, and the product r of the $`j_0`$ marked small primes, we can apply (4) with $`s=f[g,r]\le N^{.5-b+j_0U_0}`$ and $`u=\eta`$. Upon dropping g's size restriction **after** this bound, the harmonic estimate of DS (5) gives a normalized cost $`O(T^{-5}/(bf))+o_\eta(1)/f`$. This sums to $`O(T^{-5}/(bU_0))+o_\eta(1)`$, proving (3). For the two moving complements specified after (3) the thresholds are below $`U_0`$ so $`f=1`$ only. The replacement by central powers costs $`o_\eta(1)`$ on the bounded ranks by the same atomless nonempty subset sums, and at most the high-rank bound just proved on the rest. This handles both strict endpoints.

## 3. Whole-row transfer and multiplicities

First work with a distinguished $`d\in\mathcal D_a`$ dividing m. Since $`(d,v)=1`$, for $`Y=D,B`$,

~~~math
               M_{\eta,Y}(dv)=\sum_{e\mid d}\mu(e)Z(v,Y/e).       \tag{7}
~~~
The term $`e=1`$ equals $`-\mu(v)Z(v,v/Y-)`$, as in DS (7), with the moving endpoints covered above. If $`1<e<d`$ then $`e>N^a`$ and $`d/e>N^a`$, whence

~~~math
              b\le \log_N(Y/e)\le .5-b .
~~~
For $`e=d`$ the B term has exponent $`\delta+\eta w`$ and is also covered by (3). Only the D term $`\mu(d)Z(v,D/d)`$ remains. Set $`Z=Z(v,D/d)`$ here. Since $`h(dv)=0`$, the same Lipschitz argument as DS (8) gives the approximation

~~~math
       (B_L(dv),A_L(dv))\quad\longleftrightarrow\quad
         \big((-\mu(d)Z)_+,(\mu(d)Z)_+\big).                     \tag{8}
~~~
It holds in normalized absolute first moment even summing over distinguished divisors.

Indeed, by the positive exponential and its version with every prime given weight 2,

~~~math
   \sum_{d\in\mathcal D_a}\frac1d\ll\frac{\eta L}{b}+o_\eta(1),
   \qquad
   \sum_{d\in\mathcal D_a}\frac{\tau(d)}d
                           \ll\frac{\eta L}{b^2}+o_\eta(1).         \tag{9}
~~~
For the second bound, the density f of $`\exp_*(2\,1_{x>a}dx/x)`$ in $`x=\log_N d`$ satisfies $`x f(x)\le2\exp(2\int_a^1 dy/y)\le2/b^2`$ at $`.4<x\le1`$. The actual interval has limiting length $`\eta L`$ and lies there. Now $`H_d/H=1/(\eta d)`$, so the error in (8), summed over all $`d,v`$ and divided by H, is

~~~math
         \ll \frac{L R^{-1/40}}{b^3 U_0}+o_\eta(1)
                       = O(R^{-1/400})+o_\eta(1)=o(1).             \tag{10}
~~~
Using crudely $`2^{1/b}`$ for $`\tau(d)`$ instead would not prove this estimate.

To pass to actual rows counted once, it suffices by (8)–(10) to bound the sum of $`1+|Z|`$ where a second distinct $`d'\in\mathcal D_a`$ also divides m, counted over distinguished $`d,v`$. We even sum over the extra witness $`d'`$. Neither d nor $`d'`$ can divide the other since $`D/Q_0=N^{\eta L}<N^a`$. Put $`e=(d,d')`$.

* If $`e>1`$, write $`d'=ef`$ with $`f\mid v`$. Then $`N^a<f\le D/e\le N^{.5-b}`$ and the sum of $`1/f`$ over its possible values is $`O(\eta L/b)+o_\eta(1)`$ uniformly in e, by the positive exponential measure on $`(\log_N(Q_0/e),\log_N(D/e)]`$ with no unit. For fixed $`d,e,f`$, bound $`1+|Z|`$ by twice the count of divisors $`g\mid v`$ through $`N^{\eta L}`$. The latter are coprime to f, and (4) applies to $`s=fg,u=\eta`$. Their reciprocal sum costs $`O(L)+o_\eta(1)`$, again by the positive exponential with minimum $`\eta`$. The normalized sum divided by $`H_d`$ is $`O(L/(bf))+o_\eta(1)/f`$. Sum over e by $`\tau(d)`$ and then use (9); the cost divided by H is $`O(\eta L^3/b^4)+o_\eta(1)`$.
* If $`e=1`$, then $`m=dd'v_0`$ with $`v_0\le N^{3\delta}`$. Take a prime $`r\mid d`$ (for example the largest), $`d=r u`$. For fixed $`u,d',v_0`$ use the ordinary two-root upper sieve for $`r,N-rud'v_0`$, $`r\le X'=N/(2ud'v_0)`$; a nonempty range has $`X'\ge N^a`$. This costs $`\ll\mathfrak S(N)X'/(b^2\ell^2)`$ since the fixed coefficient is $`N^\eta`$-rough, as in DS (9). The small divisors counted in $`1+|Z|`$ involve only $`v_0`$, so use $`2\tau(v_0)`$ with reciprocal sum $`O(R^2)+o_\eta(1)`$. The harmonic sum of u is $`O(1/b)+o_\eta(1)`$, and that of $`d'`$ is bounded by (9). The normalized cost is $`O(\eta L R^2/b^4)+o_\eta(1)`$.

Both costs tend to zero. In particular even the whole-row weights can be removed on the coincidences at absolute $`o(1)`$ expense, using (8). No assumption of independence of two candidate divisors has been made.

## 4. Counting the true prime gate and evaluating the sign

For $`\epsilon=\pm1`$ let $`h_{\epsilon,a}(x)`$ be the harmonic density of squarefree $`N^a`$-rough divisors d at $`x=\log_N d`$ with $`-\mu(d)=\epsilon`$. At $`x>a`$ it is

~~~math
 h_{\epsilon,a}(x)=\frac12\left(
                \frac{\omega(x/a)}a+\epsilon\,\frac{\varrho(x/a-1)}x
                                      \right).                     \tag{11}
~~~
Indeed the sum of the two densities is that of the positive exponential; their difference is **minus** the density of the negative exponential, i.e. $`-\frac{d}{dx}\varrho(x/a)`$, by DS (6). This proves (11) by reciprocal PNT at each fixed $`\eta`$. There is no term at the unit in the shoulder. Both densities are $`O(1/b)`$ and Lipschitz with constant $`O(1/b^2)`$ on $`[.4,.5]`$: use the defining equations of $`\omega,\varrho`$ on their continuous ranges, even if a derivative has a jump.

In the sum over distinguished d and v use the tests of (8). Write $`G_\epsilon(w,\mathcal X)`$ for either $`(\epsilon Z_w)_+`$ or $`(-\epsilon Z_w)_+`$ on the profile $`\mathcal X`$ in $`(1,L]`$. Then

~~~math
 \frac1H\sum_{d,v}G_{-\mu(d)}(w,\mathcal X)
    =e^{-\gamma_E}\sum_{\epsilon=\pm1}\int_0^L
           h_{\epsilon,a}(t-\eta w)
                  \mathbb E_{\mathcal P_L}G_\epsilon(w,\cdot)\,dw
                +o(1).                                            \tag{12}
~~~
Here are the arithmetic details of the extension of DS (10). Discard counts above $`K=\lfloor20\log T\rfloor`$ in the profile through L by the high-rank estimate of §2.2 with $`f=1`$; after (9) this costs $`O(LT^{-5}/b^2)+o_\eta(1)`$. The Poisson discarded weight is at most $`2^{1-K}L^3`$ per profile. For the other profiles let s be the product of the observed small primes. Require $`ds\mid m`$ and $`P^-(m/(ds))>N^{\eta L}`$. We have $`\log_N s\le K\eta L=o(\delta)`$. In the grouped sieve from DS §4 the additional product c has exponent $`<\delta/4`$, so $`dsc\le N^{.5-\delta/2}`$. The modulus determines d as the product of **all** its prime-power factors above the prime cutoff $`N^a`$; neither s nor c contains such a prime. There are boundedly many choices of s at fixed $`\eta`$, regardless of common factors of s and c. Thus the ordinary prime BV error, including the error bands, is still $`o_\eta(1)`$ on normalization. The squarefree and coprimality steps and the conditional rates at primes dividing s are unchanged. The principal term per $`d,s`$ is

~~~math
       (1+o_\eta(1))\,\frac{e^{-\gamma_E}}{\eta L d s}
~~~
up to a relative error $`O_M(R^{-M})`$ for each M. The sign and all slot endpoints are fixed before BV; each test depends only on $`d,s`$. The total absolute scale is $`O(L(1+L)/b)+o_\eta(1)`$ using (9) and $`\mathbb E2^{|\mathcal X|}=L`$ under $`\mathcal P_L`$. Reciprocal PNT gives (11) and $`dx=\eta\,dw`$ in magnitude, and the s profiles give exactly the Poisson normalization, proving (12).

Finally replace $`h_{\epsilon,a}(t-\eta w)`$ in (12) by its value at $`.5`$. The absolute error is $`O((\delta+\eta L)L/b^2)=o(1)`$ by the bounded first moment in DS (6). On adding and subtracting the two tests of (8), their sum is $`|Z_w|`$ and their difference is $`\epsilon Z_w`$. Thus the unsigned total is $`W_a\mathcal T_L+o(1)`$, and the signed net is

~~~math
           C_a e^{-\gamma_E}\int_0^L\varrho(w)\,dw+o(1)=C_a+o(1).
~~~
This proves (1)–(2), including the error at the moving b. In particular $`\mathcal T_L\ge 2e^{-\gamma_E}\log L-1-o(1)`$ by DS §4, but this large unsigned size is not a reserve. The actual unaccounted rows have **no** divisor in $`(Q_0,D]`$ made entirely of primes $`>N^b`$; they can still have divisors in that same range containing smaller prime factors, or no divisor there at all. Their signed lower bound remains open.

