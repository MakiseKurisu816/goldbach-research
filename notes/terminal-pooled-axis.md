# Pooling the true prime labels: a single square-root band at fixed N

This is a fixed-even-target result on the two explicit label families defined below. The integral here pools the labels **before** splitting the additive torus; it is not a statement for arbitrary phases on individual h. The original $`B=\sqrt N/(\log N)^A`$ does not change. The result localizes, but does **not** prove a sign for, the remaining integral.

**Conditional input.** We use the following two analytic statements: RH for the ordinary zeta function and GRH for primitive Dirichlet characters. For the specified external formal input see [OpenAI, family 384, scope and comparator](https://github.com/openai/math/blob/0a7d702ba75d/lean/docs/384.md) and [Sutherland's verification report, theorem statements](https://math.mit.edu/~drew/erh/), source commit `0a7d702ba75d`, Lean 4.34.1, Mathlib `d13f23b7`. The relevant named statements there are `OAI.NumberTheory.ExtendedRiemannHypothesis.riemannHypothesis` and `OAI.NumberTheory.GRH.generalized_riemann_hypothesis`: nontrivial zeros have real part $`1/2`$, in the latter case for every primitive character. The verification report checks the challenge statements, not every natural-language claim in the associated papers. Equivalently the argument below may be read conditional on precisely the two analytic statements just given. No prime-tuple hypothesis, zero-spacing bound, or distribution conjecture about composite moduli is assumed.

## 1. Exact theorem

Let $`X\le N\le1.01X`$ with N even, $`L=\log X,\ \ell=\log N,\ e(t)=\exp(2\pi it)`$. Use

~~~math
 B=\sqrt N/\ell^A,\quad A\ge 10^6\ \text{fixed},\qquad
 H=\mathfrak S(N)\frac{N}{2\ell^2},\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                  \prod_{p\nmid N}(1-1/(p-1)^2).
~~~
Fix sufficiently small $`\eta>0`$, then take $`N\to\infty`$, and only afterwards consider $`\eta\downarrow0`$. Set

~~~math
 \sigma=\eta^{.9995},\quad Y=N^\sigma,\quad
 \mathcal L=\log(1/\sigma),\quad M=\mathcal L^2,\quad
 a_*=\mathcal L^{-3},\quad \nu=.74,\qquad k=2\lfloor\nu\mathcal L/2\rfloor .
~~~

### The exact labels

Use $`u_d=\log_N d`$. All variables called slots below are primes. A window ending with $`\sigma`$ means both exponents are multiplied by $`\sigma`$.

* Let $`b_0`$ be the product of one prime in each exponent window $`(1.1,1.2]\sigma,\ (2.1,2.2]\sigma`$. Let $`b_1`$ be the product of k distinct primes with increasing exponents $`M\sigma<u_j\le a_* /(100\mathcal L)`$. Use a subset $`I\subseteq\{1,\ldots,k\}`$, $`s_I=\sum_{j\in I}u_j`$, satisfying

~~~math
                |s_I-s_{I'}|>20\sigma \qquad(I'\ne I).
~~~
* Take $`q_2,q_3,q_4`$ in $`(.029,.031],(.074,.076],(.001,.002]`$, respectively. With $`Q_b=q_1q_2q_3q_4`$, select a prime $`q_1`$ by

~~~math
        x=\log_N(B/Q_b)=s_I+t_0,\qquad
        t_0\in\begin{cases}
          (.2,.4]\sigma,&|I|\ \text{odd},\\
          (2.5,2.7]\sigma,&|I|\ \text{even}.
        \end{cases}
~~~
In particular $`.390<u_{q_1}<.397`$ eventually.
* Require $`7\sigma<u=\log_N r\le8\sigma`$. For type 0 take $`r=r_1r_2`$ with $`u_{r_1}\in(3.1,3.2]\sigma`$; then $`u_{r_2}\in(3.8,4.9)\sigma`$. For type 1 take r itself prime. The weights are

~~~math
                   w_h=1\quad(i=0),\qquad
             w_h=u\int_{3.1\sigma}^{3.2\sigma}\frac{dz}{z(u-z)}
                        \quad(i=1).
~~~
The latter is between .04 and .1. There is no factorial on the distinct marker windows.
* Write $`b=b_0b_1r,\ h=bQ_b`$. Include h in $`\mathcal H_i`$ if $`(h,N)=1`$. There is no multiplicity: h recovers the slots via disjoint exponent windows and the ordering in $`b_1`$; it recovers I by the strict isolation above. Its Möbius sign is $`(-1)^i`$. We have $`u_b<a_*`$ and $`u_b-x>6\sigma`$, hence $`B<h\le BN^{a_*}`$, in fact $`h>\sqrt X`$ eventually.

Take smooth $`0\le\psi\le1`$ supported inside $`(.24,.51)`$, equal to 1 on $`[.26,.45]`$. Define

~~~math
 \begin{split}
 A_i(\alpha)&=\sum_{h\in\mathcal H_i}w_h
              \sum_{p\ \mathrm{prime}}\psi(hp/X)e(hp\alpha),\\
 S(\alpha)&=\sum_n F_X(n)e(n\alpha),\quad
 F_X(n)=1_{\{.56X<n\le.74X,\ n=p_1p_2p_3,\
       X^{.301}<p_1\le X^{.309},\ X^{.321}<p_2\le X^{.329}\}},
 \end{split}
~~~
where the three slots are primes. In particular $`X^{.36}<p_3<X^{.38}`$ eventually. Write $`a_i(m)`$ for the coefficients of $`A_i`$. They are at most one: $`p>X^{.49}`$ here, the h-slots are all below $`X^{.41}`$, and h recovers its full label including its isolated subset. The three right slots are disjoint. The coefficients on both sides are squarefree-supported, have all prime factors $`>Y`$, and the two $`L^2(\mathbb R/\mathbb Z)`$ norms are $`O(\sqrt X)`$.

For any fixed $`J>0`$ choose $`K=K(\eta,J)>0`$ sufficiently large and put

~~~math
 Q=\sqrt X/L^K,\qquad
 \mathfrak A=\bigcup_{\substack{q\le Q\\a\bmod q,\ (a,q)=1}}
     \left\{\alpha:\|\alpha-a/q\|\le Q/(qX)\right\},\qquad
 \mathfrak B=(\mathbb R/\mathbb Z)\setminus\mathfrak A .
~~~
Include $`0/1`$. The arcs are disjoint since $`2Q^2<X`$. Every $`\alpha\in\mathfrak B`$ has a reduced approximation

~~~math
      Q<q\le\lceil X/Q\rceil,\qquad
                  \|\alpha-a/q\|\le Q/(qX),                         \tag{1}
~~~
by Dirichlet approximation at $`\lceil X/Q\rceil`$, reducing the fraction if necessary. Conversely we use only the complement, not any assertion that these larger-denominator arcs form a disjoint partition.

Define

~~~math
  D_i(N)=\int_{\mathfrak B} A_i(\alpha)S(\alpha)e(-N\alpha)\,d\alpha,
  \qquad
  B_i(N)=\mathfrak S(N)\sum_h\frac{w_h}{h}
                \sum_n\frac{F_X(n)}{\log((N-n)/h)} .
~~~
Here and below h runs through $`\mathcal H_i`$, and $`\mathfrak S`$ is the **full** binary singular series. We prove

~~~math
           \boxed{\quad
               \mathcal C_i=B_i(N)+D_i(N)+O_{\eta,J}(X L^{-J}).
                 \quad}                                            \tag{2}
~~~
Indeed the integral on the entire torus is the true $`\mathcal C_i=\sum_h w_h\sum_p F_X(N-hp)`$ since the range of $`N-n`$ makes $`\psi=1`$. The error in (2) may be smaller than any fixed log power, with K then chosen accordingly. In particular this is $`o_\eta(H)`$ for $`J>2`$, $`H=\mathfrak S(N)N/(2\log^2 N)`$. The retained logarithm in $`B_i`$ matters for that precision.

## 2. The character bound and the actual products

We give details to allow moduli **longer than individual prime slots**. Under the input above, for any character $`\xi\bmod v`$, $`v\le X`$, any real $`|u|\le X^{40}`$, and interval inside $`[P,2P]\subset[2,3X]`$, we have

~~~math
 \left|\sum_{p\ {\rm in\ interval}}\xi(p)p^{iu}\right|
   \ll 1_{\xi\ {\rm principal}}\frac{P}{1+|u|}
                       +\sqrt P\,L^5.                             \tag{3}
~~~
Here we need only $`P\ge X^{\sigma/2}`$ eventually. To verify (3) for the primitive inducing character, first sum $`\Lambda(k)\xi(k)k^{iu}`$ up to a half-integer $`x\asymp P`$. In Perron's integral for $`-L'/L(s-iu,\xi)`$ (with the zeta function for conductor one), use initial real part $`1+1/L`$, height $`X^{45}`$. The usual truncated Perron kernel costs $`O((1+x)L^3/X^{45})`$ by the half-integer separation and the harmonic sum of inverse distances near x. Shift to real part $`1/2+1/L`$. On the new side and the horizontal edges the log derivative is $`O(L^2)`$: the order-one product for the completed function at $`z=s-iu`$ minus its value in logarithmic derivative at $`2+i\Im z`$ costs

~~~math
   O\left( L\sum_\rho (1+|\Im z-\Im\rho|^2)^{-1}\right)=O(L^2)
~~~
by the distance $`1/L`$ from the zero line. The zero sum without the leading L is $`O(\log(v(3+|\Im z|)))`$, by taking real parts of the completed logarithmic derivative at $`2+i\Im z`$; the constant in the real-part product cancels by reflection $`\rho\mapsto1-\bar\rho`$, the gamma factor costs a logarithm, and the Euler derivative there is bounded. For zeta include the two elementary completion factors. Poles at 1 are away from the new sides. The only residue crossed is $`x^{1+iu}/(1+iu)`$ in the principal case. The new integral costs $`O(\sqrt x L^3)`$. Removing prime powers, the prime factors of the imprimitive modulus, and the logarithm by partial summation proves (3). No positive lower bound on $`P/v`$ has been used.

Let $`b(m)`$ denote either $`a_i(m)`$ or $`F_X(m)`$. For $`d\mid q,\ q\le Q`$, a **nonprincipal** character $`\xi\bmod q/d`$, and $`|t|\le Q/(qX)`$, we claim

~~~math
       \left|\sum_{d\mid m} b(m)\xi(m/d)e(tm)\right|
        \ll_\eta \sqrt{X/d}\,(1+X|t|)^{1/2} L^{C_\eta}.              \tag{4}
~~~
Throughout $`C_\eta`$ denotes a finite constant depending only on fixed parameters, allowed to increase a bounded number of times and independent of K and J.

Here are the separation details. We may assume d is squarefree and distribute its primes into their occupied slots. There are $`O_\eta(1)`$ assignments; nonzero rows have at most $`1/\sigma`$ prime factors. At least one slot remains free since $`d\le\sqrt X`$ and the product is $`\asymp X`$. The remaining variables can be placed in $`L^{O_\eta(1)}`$ dyadic boxes with product of their scales $`\asymp_\eta X/d`$. The weight $`\psi`$ is left on the full product; on the right use any smooth compactly supported auxiliary cutoff equal to one on $`[.56,.74]`$.

To see why the remaining sharp cuts do not hide an arbitrary label sequence, recall §1. With exponents $`u_p=\log_N p`$, the base has its two prescribed prime windows, $`b_1`$ its increasing $`k=2\lfloor .74\log(1/\sigma)/2\rfloor`$ prime slots. Fix a subset I and write $`s_I=\sum_{j\in I}u_j`$. The isolation conditions $`|s_I-s_J|>20\sigma`$ for $`J\ne I`$ split into finitely many linear inequalities. The free $`q_1`$ window is $`\log_N(B/(q_1q_2q_3q_4))-s_I`$ in one of two intervals fixed by $`|I|\bmod 2`$. The remaining $`q_2,q_3,q_4`$, base and marker cuts are single-slot or product intervals. The order constraints and right-column product interval are of the same form. The two-slot marker is unweighted, and the one-slot marker has a $`C^1`$ weight of bounded variation depending on $`\eta`$, handled by partial summation. Exclusion of primes of N from h is imposed in its individual slots, costing at most $`O(L)`$ terms per prime sum. The h slots are distinct by the disjoint windows and the ordering in $`b_1`$; the outside prime p is kept $`>X^{.49}`$ and disjoint from all of them. Thus after fixing d each cut is a comparison of a ratio of subproducts with a real threshold.

For precision each such ratio uses disjoint numerator and denominator subproducts, each at most $`X^2`$ eventually, over the entire dyadic box. Distinct rational values are separated by at least $`X^{-4}`$. Move each nonconstant cutoff into the intervening gap, preserving its strict or weak endpoint exactly on the box. This leaves separation at least $`X^{-7}`$ in logarithmic coordinates. The truncated Perron formula at real part $`1/L`$ and height $`X^{30}`$ separates it into multiplicative one-variable twists, with $`L^1`$ cost $`O(L)`$ and $`O(X^{-20})`$ pointwise error. Products of the finitely many kernels cost $`L^{O_\eta(1)}`$; real powers of size $`O_\eta(1/L)`$ are harmless by partial summation. The box errors are negligible even summed trivially.

Finally separate the smooth function $`w(m/X)e(tm)`$ by Fourier inversion in $`\log(m/X)`$. The $`L^1`$ norm of its transform is $`O_w(\sqrt{1+X|t|})`$: use Cauchy and Plancherel through $`1+X|t|`$, and the first derivative with inverse-frequency Cauchy beyond. Truncating at $`X^{30}`$ costs an arbitrary power saving by higher derivatives. All resulting prime frequencies are $`<X^{40}`$, since the number of variables is fixed. Apply (3) in **every free slot**, each twisted by the very same nonprincipal $`\xi`$; there is no principal term. Multiplying the square roots of the scales proves (4).

## 3. Average over all numerators, not a worst residue

For either b as above write $`S_b(\alpha)=\sum_m b(m)e(m\alpha)`$. On a reduced $`a/q`$ arc put

~~~math
 P_{b,q}(t)=\sum_{d\mid q}
       \frac{\mu(q/d)}{\varphi(q/d)}
              \sum_{(m,q)=d}b(m)e(tm),\qquad
 W_{b,q}(a,t)=S_b(a/q+t)-P_{b,q}(t).
~~~
The principal term is independent of a. The decomposition is exact: at each $`d=(m,q)`$ write $`v=q/d,\ k=m/d`$; the character expansion on the units of $`v`$ is

~~~math
          e(ak/v)=\frac1{\varphi(v)}
                 \sum_{\xi\bmod v}\tau(\bar\xi)\xi(a)\xi(k),
       \quad \tau(\bar\xi)=\sum_{y\bmod v}^*\bar\xi(y)e(y/v).
~~~
At $`v=1`$ there is only the principal term. Orthogonality over all a coprime to q, and the onto map of units modulo q to units modulo v, show the squared norm of the nonprincipal part at this d is at most

~~~math
 \frac{\varphi(q)}{\varphi(v)^2}
       \sum_{\xi\bmod v}|\tau(\bar\xi)|^2\,
          O_\eta\big((X/d)(1+X|t|)L^{C_\eta}\big)
      \ll_\eta \varphi(q)(X/d)(1+X|t|)L^{C_\eta},
~~~
because $`\sum_\xi|\tau(\bar\xi)|^2=\varphi(v)^2`$. The unit condition on k is built into $`\xi(k)`$ in (4). In particular neither a factor $`q`$ for each character nor a factor $`\sqrt q`$ for every numerator is lost. Cauchy over d yields

~~~math
 \sum_{a\bmod q}^* |W_{b,q}(a,t)|^2
       \ll_\eta q\tau(q)^2 X(1+X|t|)L^{C_\eta}.
~~~
Integrating and summing gives

~~~math
 \sum_{q\le Q}\sum_{a\bmod q}^*
      \int_{|t|\le Q/(qX)}|W_{b,q}(a,t)|^2dt
 \ll_\eta L^{C_\eta}
       \sum_{q\le Q}\tau(q)^2\big(Q+Q^2/q\big)
 \ll_\eta Q^2 L^{C_\eta}.                                          \tag{5}
~~~
The last divisor estimate follows from $`\tau^2\le\tau_4`$. Take K sufficiently large. The principal functions on the union of arcs have $`L^2`$ norm $`O_\eta(\sqrt X)`$ by (5) and the actual coefficient norms. Therefore Cauchy shows that the integral on $`\mathfrak A`$, up to $`O_{\eta,J}(X L^{-J})`$, is

~~~math
 \sum_{q\le Q} c_q(N)
    \int_{|t|\le Q/(qX)}
           P_{a_i,q}(t)P_{F_X,q}(t)e(-Nt)\,dt .                  \tag{6}
~~~
Here $`c_q(N)=\sum_{a\bmod q}^{*}e(-Na/q)`$ is the real Ramanujan sum. The Ramanujan argument is now N itself, as the entire label product has been put into one Fourier sum.

## 4. Shared large primes and the skirts of the principal terms

For both columns we have uniformly

~~~math
 |P_{b,q}(t)|\ll X\sum_{d\mid q}\frac1{d\varphi(q/d)}
                \ll X\tau(q)L/q .
~~~
Use $`|c_q(N)|\le(q,N)\le\sum_{s\mid(q,N)}s`$. In particular
$`\sum_{q\le Q}|c_q(N)|/q\ll\tau(N)(1+\log Q)`$. Without any assumption on how the prime factors of N meet the label, the entire $`q\ge X^{.30}`$ part of (6) is

~~~math
 \ll XQ L^2\sum_{X^{.30}\le q\le Q}
                \frac{|c_q(N)|\tau(q)^2}{q^3}
       \ll XQ X^{-.60+o(1)}\ll X^{.90+o(1)} .                       \tag{7}
~~~
Here and in (6) the common factor $`c_q(N)`$ is retained **before** any absolute values; estimating the separate numerator terms absolutely at this stage would not suffice.

For $`q<X^{.30}`$, every right prime exceeds q, so $`P_{F_X,q}(t)=\mu(q)S(t)/\varphi(q)`$. We need the following decay on $`1\le T=X|t|\le Q`$:

~~~math
                 |S(t)|\ll L^{C}\big(X/T+\sqrt{XT}\big) .           \tag{8}
~~~
Here C is absolute. To verify it, place the three primes in their separate ranges (the harmless redundant third range $`X^{.36}<p_3<X^{.38}`$ is included), split dyadically with scales $`P_1P_2P_3\asymp X`$, and impose the product interval by Mellin inversion. To avoid endpoint errors use

~~~math
    a_X=(\lfloor.56X\rfloor+1/2)/X,\qquad
    b_X=(\lfloor.74X\rfloor+1/2)/X .
~~~
The transform $`V(u)=\int_{a_X}^{b_X}e(tXy)y^{-iu}\,dy/y`$ is $`O(1/T)`$ for $`|u|\le T`$, $`O(T^{-1/2})`$ for $`T<|u|\le20T`$, and $`O(1/|u|)`$ beyond. Indeed the phase in $`\log y`$ has second derivative of magnitude $`\asymp T`$ and its first derivative is separated from zero in the outer two ranges. Truncate inversion at $`X^{30}`$ with negligible error at the actual product points: integration by parts twice against $`y^{-iu}`$ gives the endpoint terms of size $`O(1/|u|)`$ and remainder $`O((1+T)^2/u^2)`$; the endpoint tails after inversion cost $`O(X/X^{30})`$ by the half-integer separation in log coordinates.

By (3) in the principal case the product of the three prime sums at frequency u is at most

~~~math
 L^{C}\prod_{j=1}^3(P_j/(1+|u|)+\sqrt{P_j})
   \ll L^C\left(\frac{X}{(1+|u|)^2}+\sqrt X\right).
~~~
For the terms with only one main factor use $`\sqrt{XP_j}/(1+|u|)\ll X/(1+|u|)^2+\sqrt X`$, since $`P_j<\sqrt X`$. Integrating the product against $`|V|`$ on the three ranges gives (8), including the log cost of the boxes.

Let $`T_0=L^{J_0}`$ with $`J_0`$ sufficiently large in terms of J. By (8), the squared norm of the right principal term on all the skirts $`q<X^{.30},\ T_0<X|t|\le Q/q`$ is

~~~math
 \ll L^C\sum_{q<X^{.30}}\frac1{\varphi(q)}
       \left(X/T_0+Q^2/q^2\right)
             \ll L^C(X/T_0+Q^2).
~~~
Cauchy with the left principal term therefore removes these skirts at cost $`O_{\eta,J}(XL^{-J})`$ on increasing $`J_0,K`$. The remaining pulse has width $`2T_0/X`$, and $`T_0<Q/q`$ throughout this q range eventually. For $`X^{\sigma/2}<q<X^{.30}`$ use the same principal bound and Ramanujan estimate as in (7), now getting

~~~math
          \ll X T_0 L^2\sum_{X^{\sigma/2}<q<X^{.30}}
                            \frac{|c_q(N)|\tau(q)^2}{q^2}
          \ll X^{1-\sigma/2+o(1)} .                               \tag{9}
~~~
This saving is at fixed $`\eta`$. In particular possible shared small labels between $`X^{\sigma/2}`$ and $`X^{.30}`$ are handled without a uniform prime progression bound at the full product modulus.

## 5. The exact pulse and the remaining test

For $`q\le X^{\sigma/2}`$ both columns consist entirely of units. Thus what remains of (6) is

~~~math
 \left(\sum_{q\le X^{\sigma/2}}\frac{\mu^2(q)c_q(N)}{\varphi(q)^2}\right)
     \int_{|t|\le T_0/X} A_i(t)S(t)e(-Nt)\,dt .
~~~
The coefficient is $`\mathfrak S(N)+O(X^{-\sigma/2+o(1)})`$ in the sense that one may replace $`o(1)`$ by any fixed positive exponent, with the corresponding constant. Indeed

~~~math
 \sum_{q>V}\frac{|c_q(N)|}{\varphi(q)^2}
    \ll_\epsilon\sum_{s\mid N}s\sum_{\substack{q>V\\s\mid q}}q^{-2+\epsilon}
    \ll_\epsilon\tau(N)V^{-1+\epsilon}\qquad(0<\epsilon<1).
~~~
The full series has the required Euler factors, and the integral is $`O(X)`$ by Cauchy.

On the pulse one may replace $`A_i(t)`$ by

~~~math
              \sum_h\frac{w_h}h\int
                     \frac{\psi(x/X)e(tx)}{\log(x/h)}\,dx .
~~~
Indeed the principal prime estimate from §2 at zero frequency, retaining its integral main term and using partial summation, costs $`O(L^5(1+T_0)\sqrt{X/h})`$ per h. The sum is $`O(X^{.76}L^6(1+T_0))`$ since $`h\le BN^{a_*}<X^{.51}`$ eventually. The corresponding integral error is smaller than $`XL^{-J}`$ after multiplication by the singular series. The new continuous transform has rapid decay $`O_j(X(1+X|t|)^{-j})`$, by $`\log(x/h)\asymp L,\ \sum_h1/h\ll L`$ and integration by parts. We may extend the integral for each n to the whole real line, at a total cost $`O_{\eta,J}(XL^{-J})`$ with j chosen large enough; $`\mathfrak S(N)\ll L`$ suffices. Fourier inversion gives exactly the expression $`B_i(N)`$ of §1, proving (2).

## 6. Exact sign on the selected hits and the size of the pulse

We spell out the relevance of the two labels, so the remaining task is unambiguous. Use the one-orientation pairing

~~~math
    [D,F]=\sum_{N/\ell^8\le m<N/2}D(m)F(N-m),
~~~
with P the indicator of primes, $`S_B`$ the products of two distinct primes both above B, and

~~~math
     M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\qquad
     T_Y=1_{P^->Y}(P+S_B-M_B)_+ .
~~~
Write $`F_*(n)`$ for the indicator on the opposite interval of three distinct primes all below $`N^{.4+\eta^{.6}}`$. We have $`F_X\le F_*`$ on the reflected interval; in fact $`F_X(n)=1`$ forces $`N/4<N-n<N/2`$. Its mass $`\pi_X=\sum F_X(n)\asymp X/L`$ follows by PNT in the third prime and the reciprocal prime sums on the first two.

On any hit $`m=hp,\ F_X(N-m)=1`$, define $`D_b(y)=\sum_{d\mid b,\ u_d\le y}\mu(d)`$. Then $`D_b(x)=-1`$ with this value unchanged for shifts of magnitude at most $`.05\sigma`$. Indeed the base $`b_0`$ step is +1 and −1 on the two listed $`t_0`$-windows respectively, with this margin. The marker divisors other than one are too large there; all translates from other subsets miss the base support by isolation. Multiplication by $`(-1)^{|I|}`$ gives the sign claimed.

For every proper nonempty prime subproduct $`q'\mid Q_b`$ one has $`bq'<B,\ pq'>B`$: the missing or present slot exceeds $`N^{.001}`$, $`u_b<a_*`$, and $`u_p\ge .5-a_*-o(1)`$. Consequently divisors arising from such $`q'`$ contribute zero, by the complete b sum or by size. The entire $`Q_b`$ contributes $`D_b(x)`$; the bare b block has sum zero. The p block contributes $`-D_b(\log_N(B/p))`$, where

~~~math
      \log_N(B/p)=u_b-x+\log_N(B^2/m),\qquad
         \log_N(B^2/m)=O_A(\log\ell/\ell).
~~~
Complementation of divisors of b gives $`D_b(\log_N(B/p))=-\mu(b)D_b(x)=\mu(h)`$, with endpoints justified by the margin. Thus $`M_B(hp)=-1-\mu(h)`$ and $`T_Y(hp)=1+\mu(h)`$. Uniqueness of p and h proves

~~~math
                          [T_Y,F_*]\ge 2\mathcal C_0 .             \tag{10}
~~~
Type 1 gives no such payment. There is no assertion of a common p on two types.

For comparison $`[P,F_*]\ll H`$ with an absolute constant for small $`\eta`$. Indeed all three right factors lie between $`N^{.19}`$ and $`N^{.41}`$. Fix two with product d, and sieve the remaining integer j and $`N-dj`$ through $`N^{.001}`$, necessary for both to be the primes in question. The upper bound is $`O(\mathfrak S(N)N/(d\ell^2))`$. To verify this, for primes s up to that threshold let $`g(s)`$ be $`1/s`$ when $`s\mid N`$, $`2/s`$ otherwise: d is a unit and these are exactly the forbidden proportions. Extend $`g`$ and $`c(s)=g(s)/(1-g(s))`$ multiplicatively to squarefree products of these primes. Write $`D=N^{.02}`$, $`G=\sum_{s\le D}c(s)`$ on that support. The Selberg square with coefficients determined by $`\sum_{r\le D,\,s\mid r}g(r)\lambda_r=\mu(s)c(s)/G`$ has $`\lambda_1=1,\ |\lambda_s|\le s`$ by inversion. Its main form $`\sum\lambda_r\lambda_s g([r,s])=1/G`$ by the gcd expansion, with total CRT rounding $`O(D^6)`$. In the full c product distribution the expected log of the divisor is at most $`2\log(N^{.001})+O(1)<(\log D)/2`$, so $`1/G\le2\prod(1-g(s))\ll\mathfrak S(N)/\ell^2`$ by Mertens. The rounding fits since $`N/d\ge N^{.18}`$. Summing $`1/d`$ over the two fixed prime slots costs only an absolute constant.

Finally the labels give a pulse larger than H in the iterated limits. Put $`\Sigma_i=\sum_{h\in\mathcal H_i}w_h/h`$. We verify

~~~math
 \lim_{N\to\infty}\Sigma_i
    \asymp \sigma\frac{(2R)^k}{k!}
    \asymp \sigma^{-f_\nu}\mathcal L^{-6\nu-1/2},
 \quad R=\log(a_* /(100\mathcal L M\sigma)),\qquad
 f_\nu=\nu(1+\log(2/\nu))-1>.475 .                                 \tag{11}
~~~
The constants are absolute for sufficiently small fixed parameters. At fixed $`\eta`$ the reciprocal prime sums converge to integrals with measure $`du/u`$ for each slot; all cuts are finite with boundaries of measure zero, and $`\log_N B\to1/2`$. Removing primes of N costs $`o_\eta(1)`$ by $`\sum_{p\mid N,p>Y}1/p\ll \ell/Y`$. The base, the three fixed large slots, and the marker each have bounded positive reciprocal mass, independently of small $`\sigma`$; the $`q_1`$ window costs $`\asymp\sigma`$ for each isolated I. Thus it suffices to bound the integral counting isolated subsets on the increasing $`b_1`$ slots.

Draw the k exponents independently from $`du/(Ru)`$ on their window and mark each in or out independently. With probability at least .99 the count up to $`2^{j+1}M\sigma`$ is at most $`j+100`$ for all $`j\ge0`$: its mean is at most $`(k/R)\log2\,(j+1)\le .55(j+1)`$ eventually, and the exponential moment at 1 and a geometric sum give the claim. If isolation fails, distinguish the largest differing coordinate. Given the other coordinates and marks, when the distinguished coordinate lies in $`(2^jM\sigma,2^{j+1}M\sigma]`$ on this count event, there are at most $`2^{j+100}`$ possible sums of the other differences. Each excludes length $`40\sigma`$. Its density in this dyad is at most $`1/(R2^jM\sigma)`$. Thus the union cost per index and dyad is $`\le40\cdot2^{100}/(RM)`$, even without conditioning on the count event. Summing over k indices and $`O(\mathcal L)`$ dyads gives $`o(1)`$ as $`\sigma\to0`$. The integral is therefore comparable to $`(2R)^k/k!`$, dividing by the order factorial. Stirling with $`R=\mathcal L-6\log\mathcal L-\log100,\ k=\nu\mathcal L+O(1)`$ proves (11).

It follows that $`B_i(N)\asymp H\Sigma_i`$ and the two actual coefficient counts used above are $`O_\eta(X/L)`$. Equivalently

~~~math
 B_i(N)=(1+O_\eta(1/L))\,\mathfrak S(N)\pi_X
       \sum_{h\in\mathcal H_i}\frac{w_h}{\varphi(h)\log(X/h)}
~~~
since $`h/\varphi(h)=1+O_\eta(Y^{-1})`$. A sufficient **unproved** estimate on the remaining integral is, for example,

~~~math
                           D_0(N)\ge-.99\,B_0(N) .                 \tag{12}
~~~
If this holds uniformly in the stated limits, (2), (10) and (11) imply $`[P-T_Y,F_*]<0`$ for sufficiently small fixed $`\eta`$ and sufficiently large N. This is a **negative** terminal term, not a positive lower bound on a Goldbach count. Conversely on any sequence with $`[P-T_Y,F_*]\ge-O(H)`$ uniformly in the iterated limits, those same estimates force $`D_0(N)=-B_0(N)+O(H)`$, a relative discrepancy $`O(1/\Sigma_0)`$. These statements concern the fixed complement (1); they are not a proof of non-saturation. The norm bound from Cauchy alone is $`O_\eta(X/L)`$, insufficient for (12). The zero-location input does not supply a sign for the remaining correlation.
