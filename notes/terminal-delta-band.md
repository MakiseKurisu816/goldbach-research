# An exact finite dissection: only the two high-conductor columns

Use [PO, Pooling the true prime labels: a single square-root band at fixed N](terminal-pooled-axis.md), in particular its explicitly stated RH and primitive Dirichlet GRH input, and its two actual columns $`a=a_i,\ b=F_X`$. Its $`\mathcal H_i,\sigma,Y=N^\sigma,H,X,L=\log X`$, $`X\le N\le1.01 X`$, and fixed physical $`B=\sqrt N/(\log N)^A`$ are unchanged. Results here are for each such even N, as $`N\to\infty`$ at fixed sufficiently small $`\eta`$; then one may take $`\eta\downarrow0`$. No arbitrary label phases are asserted. We change the dissection without changing the count. The price for a finite sum with no continuous frequency is that the mixed-term saving below is a **fixed** log power, not every log power.

## 1. Result

Write $`l=\log L,\ P=\sqrt X L^K,\ Q=X/P=\sqrt X/L^K`$ with K sufficiently large depending on fixed parameters. This P is a scale, not a prime indicator. Choose a fixed nonnegative nonzero $`w\in C_c^\infty((.6,.9))`$ and put

~~~math
 V=\sum_{j\ge1}w(j/P)\asymp P,\qquad
 W(x)=\sum_{j\ge1}w(jx)/j,\qquad \lambda_q=\frac{W(q/P)}{Vq}.
~~~
Thus $`\lambda_q\ge0,\ \lambda_q\ll(Pq)^{-1}`$. For a column c write

~~~math
 S_c(\alpha)=\sum_m c(m)e(m\alpha),\qquad
 X_c(\xi)=\sum_m c(m)\xi(m),
 \quad \tau(\xi)=\sum_{y\bmod q}^{*}\xi(y)e(y/q)
~~~
for characters modulo q; $`\tau(d)`$ on integers will mean the divisor function. Define the high-conductor sums

~~~math
   U_{c,q}(r)=\frac1{\varphi(q)}
     \sum_{\substack{\xi\bmod q\\ {\rm cond}(\xi)>q/L^J}}
                  \tau(\bar\xi)\xi(r)X_c(\xi).
~~~
Here J is fixed and sufficiently large after K. All characters vanish at nonunits. We prove

~~~math
 \boxed{\quad
 \mathcal C_i=B_i(N)+
     \sum_{Q<q\le P}\lambda_q\sum_{r\bmod q}^{*}
           e(-Nr/q)\,U_{a,q}(r)U_{b,q}(r)
               +O_{\eta,K,J,w}\big(X L^{-2-.04}\big).
 \quad}                                                             \tag{1}
~~~
The exact main term is that in PO:

~~~math
 \mathcal C_i=\sum_{m+n=N}a(m)b(n),\qquad
 B_i(N)=\mathfrak S(N)\sum_{h\in\mathcal H_i}\frac{w_h}{h}
                    \sum_n\frac{F_X(n)}{\log((N-n)/h)} .
~~~
All frequencies in (1) are discrete. In particular the error is $`o_\eta(H)`$. This does not say that the remaining sum is small or of any particular sign. All endpoints and signs for interpreting $`\mathcal C_0`$ as a subcount of the **negative** payment remain as in PO §6.

Both columns are bounded by 1, supported on squarefree integers in $`[.24X,.74X]`$ having no prime factor through Y. Each has mass $`O_\eta(X/L)`$. Below, an unspecified fixed $`L^C`$ cost may depend on $`\eta`$ but, unless explicitly stated, not on K or J. Factors polynomial in l may depend on the fixed parameters.

## 2. The two scales in the exact dissection

For any integer k use the identity

~~~math
             1_{k=0}=\frac1V\sum_{u\mid k,\ u\ge1}
                         \big(w(u/P)-w(|k|/(uP))\big).              \tag{2}
~~~
For $`k\ne0`$ this is divisor complementation. At zero use all positive divisors, with second term zero, giving precisely V before division. Take $`k=m+n-N`$, so $`|k|\le.26 X`$ on the support. Expand $`1_{u\mid k}`$ by additive characters and group the fractions by their reduced denominator q, so $`u=qj`$. For $`q>Q`$ the second term vanishes identically since $`|k|/(uP)<.26`$, while $`q>P`$ gives no term at all. Thus the high portion of (2) already gives exactly

~~~math
   \mathcal B=\sum_{Q<q\le P}\lambda_q\sum_{r\bmod q}^{*}
                          e(-Nr/q) S_a(r/q)S_b(r/q).               \tag{3}
~~~
No partition into overlapping arcs with numerator-dependent endpoints is involved.

For $`q\le Q`$, define $`I=\int_0^\infty w(s)\,ds/s`$ and

~~~math
       G(y)=I-\sum_{j\ge1}w(|y|/j)/j .
~~~
This is a Schwartz function, constant near 0. Indeed $`W(x)=I+O_A(x^A)`$ at zero by Poisson summation on $`w(s)/s`$; the same assertion holds for all logarithmic derivatives of the error. Applying it to $`w(1/s)`$ proves the claim at infinity. Furthermore

~~~math
             \widehat G(0)=\int_{\mathbb R}G(y)dy
                                 =\int_0^\infty w(s)ds .
~~~
To check the factor two, integrate from 0 to T, obtaining
$`\int_0^\infty w(s)\{T/s\}\,ds`$ (fractional part), which tends to half the last integral by the change $`s\mapsto1/s`$. Use $`\widehat G(t)=\int G(y)e(-ty)\,dy`$.

The coefficient at $`r/q`$ in (2) is, for $`q\le Q`$,

~~~math
           \frac1{Vq}\big(G(k/(Pq))+W(q/P)-I\big).
~~~
The constant error contributes $`O_A(X L^{-A})`$ for any fixed A: after multiplying the coefficient by X its supremum is $`\ll_B(Q/q)(q/P)^B\le (Q/P)^B`$; the additive large sieve at q through Q and Cauchy bound $`\sum_{q,r}^{*}|S_a(r/q)S_b(r/q)|`$ by $`O(X^2)`$. Fourier inversion now gives the low part up to that error as

~~~math
 \frac{P}{VX}
 \sum_{q\le Q}\ \sum_{r\bmod q}^{*}\int_\mathbb R
    \widehat G(tq/Q)\,S_a(r/q+t/X)S_b(r/q+t/X)
                                  e(-N(r/q+t/X))\,dt .              \tag{4}
~~~

The part with $`|t|q/Q>L`$ is $`O_A(X L^{-A})`$ for any A. In fact for $`|t|q/Q\asymp M\ge L`$ and $`q\asymp R`$ the lifted reduced fractions on the real line are separated by $`\gg R^{-2}`$; the change to $`\alpha=r/q+t/X`$ therefore gives multiplicity $`O(1+MQR/X)`$ per point, also when wrapping around the circle. By the actual coefficient norms and Cauchy the cost is $`\ll_B X(1+M)M^{-B}`$ per dyad. Summing proves the assertion. On the rest use PO §§2–5 with the slightly larger width $`LQ/(qX)`$. Its numerator-averaged bound (5) still gives at most $`Q^2 L^C`$ for either squared error; the arcs are disjoint since $`2LQ^2<X`$. The multiplier $`\widehat G(tq/Q)`$ is bounded and independent of r. The estimates (7)–(9) there still apply at the cost of a fixed log factor. On the remaining pulse $`q\le X^{\sigma/2},\ |t|\le L^{J_0}`$, the multiplier $`(P/V)\widehat G(tq/Q)=1+O_\eta(X^{-.4})`$ by the integral just evaluated and Poisson summation for V. Its replacement error is negligible by the two norms. Thus (4) is $`B_i(N)+O_\eta(X L^{-10})`$ on taking K sufficiently large, and

~~~math
                         \mathcal C_i=B_i(N)+\mathcal B
                                             +O_\eta(XL^{-10}).      \tag{5}
~~~
The full and sharp count remains on the left.

## 3. Which characters must be retained?

For a column c put

~~~math
      P_c(q)=\frac1{\varphi(q)}\sum_m c(m)c_q(m)
~~~
using the Ramanujan sum $`c_q(u)=\sum_{r\bmod q}^{*} e(ru/q)`$. This includes nonunits. It is the exact mean over the reduced numerators. The principal-principal contribution to (3) is already negligible:

~~~math
 \left|\sum_{Q<q\le P}\lambda_q c_q(N)P_a(q)P_b(q)\right|
       \ll \frac{X^2 L^2}{P}
            \sum_{Q<q\le P}\frac{(q,N)\tau(q)^2}{q^3}
       \ll X^{1/2+o(1)},                                           \tag{6}
~~~
since $`|P_c(q)|\ll X\tau(q)L/q`$ by the gcd expansion and $`PQ=X`$. This uses complete numerators before absolute values.

We also have the squared estimate

~~~math
 \sum_{Q<q\le P}\lambda_q\sum_{r\bmod q}^{*}
     |S_c(r/q)-P_c(q)-U_{c,q}(r)|^2
       \ll X^{1-\sigma+o(1)} + X L^{C-J}.                          \tag{7}
~~~
For the part with $`d=(m,q)>1`$, use PO §3 at $`t=0`$ for each d. Here $`d>Y`$ and $`q\le P<X`$; the separated bound PO (4) remains valid up through P since at least one slot remains free and (3) there allows all moduli through X. Summing the squared bounds with Cauchy over d gives

~~~math
 \ll X^{1+o(1)}P^{-1}\sum_{q\le P}
                  \sum_{\substack{d\mid q\\d>Y}}\frac1d
      \ll X^{1+o(1)}/Y .
~~~
On $`d=1`$, for a character induced from a primitive one of conductor f the Gauss sum vanishes unless $`q/f`$ is squarefree and coprime to f, in which case its absolute value is $`\sqrt f`$, by elementary Möbius inversion. For fixed q, orthogonality gives a prefactor $`1/\varphi(q)`$ in the square. Using PO (4) with $`d=1`$, the remaining nonprincipal low-conductor cost is bounded by

~~~math
 \ll XL^C\sum_{Q<q\le P}\frac1{Pq\varphi(q)}
            \sum_{\substack{f\mid q\\ f\le q/L^J}} f\varphi(f)
   \ll XL^{C-J}.
~~~
Indeed the inner sum is at most $`q^2\sum_{k>L^J}1/k^2`$; use $`q/\varphi(q)\ll L`$. For $`N`$ large the q in this range exceed $`L^J`$, so the principal character is never in U. This proves (7).

The squared norm of $`S_c`$ with the weights in (7) is $`O(X L^{2K})`$ by the additive large sieve and $`\lambda_q\ll1/(PQ)=1/X`$; subtracting the actual mean $`P_c(q)`$ only reduces it. Thus, by Cauchy with J sufficiently large after K, replacing both **centered** sums by $`U_{c,q}`$ costs $`O(XL^{-10})`$. It remains to bound either mixed term with one full (uncentered) column and the other's exact principal mean. This does not follow from (7).

## 4. The large-prime coefficient is from the actual column

For either column a (we may interchange a and b) write

~~~math
 A(d)=\sum_{d\mid m}a(m),\qquad
 \alpha_d=1_{d\le P}\frac{Ld}{X}A(d),\qquad
 G(q)=\sum_{d\mid q}\mu(d)\alpha_d .                                \tag{8}
~~~
Here the argument of W is real, that of G in (8) a positive integer; the Schwartz function of §2 will no longer be used. Nonzero $`\alpha_d`$ require d squarefree with primes $`>Y`$, and $`\alpha_d\ll_\eta1`$: count rough $`m/d\le X/d`$ by the ordinary one-root Selberg upper bound to Y, since $`X/d\ge X^{.49}`$. Explicitly the same square as PO §6 with $`g(p)=1/p`$ and divisor level $`X^{.02}`$ gives $`O(X/(d\log Y))`$. Thus $`G(q)\ll_\eta1`$ for $`q\le X^2`$, and G only sees the set of prime factors above Y.

We require two estimates. Suppose $`D\le X,\ R\le X^5,\ D\mid R`$, $`\rho`$ multiplicative on squarefree numbers with $`\rho(p)=1+O(1/p)`$ and an absolute implied constant, and I any interval in $`(T,2T]`$, $`T\le X`$. Then for a sufficiently large absolute $`C_0`$, and a finite exponent C,

~~~math
 \begin{split}
 \left|\sum_{\substack{u\in I\\(u,R)=1}}\mu(u)\rho(u)G(Du)\right|
                &\ll_\eta T l^C/L \qquad(T\ge e^{C_0 l^2}),          \tag{9}\\
 \left|\sum_{\substack{u\in I\\(u,R)=1}}\mu(u)\rho(u)G(Du)\xi(u)\right|
                &\ll_\eta T X^{-.01}\quad
       (T\ge X^{.20},\ \xi\ne\xi_0\bmod q,\ q\le X^{.001}).
                                                                        \tag{10}
 \end{split}
~~~
These statements also hold with the range $`Du\le P`$ imposed by the interval I. In the applications the unextended G is always used at $`Du\le P`$.

To prove the assertions, first record the Möbius bounds behind them. For a nonprincipal $`\xi\bmod q`$ as in (10), $`R'\le X^7,\ 1\le W_1\le 2X`$, we have

~~~math
 \sum_{\substack{v\le W_1\\(v,R')=1}}
           \mu(v)\rho(v)\xi(v) \ll W_1^{.8} X^{o(1)} .              \tag{11}
~~~
Indeed under the stated zero-location input the primitive inducing L-function is nonvanishing on $`\Re s>1/2`$. For $`.8\le\Re s\le1.2,\ |\Im s|\le X^{30}`$, its reciprocal is $`X^{o(1)}`$. To verify this, apply the three-lines theorem to $`\exp((s-it_0)^2)\log L(s,\xi_{\rm prim})`$ between .65 and 1.2, using the branch from the right. On the .65 line the logarithm is $`O(\log(q(3+|t|)))`$ by integrating the log derivative from 2 as in PO §2, now at constant distance from the zero line; on the 1.2 line it is bounded. At the target height $`t_0`$ this gives $`O((\log X)^{8/11})`$ for the logarithm, which suffices. The additional Euler corrections for $`\rho`$ converge absolutely in the indicated region; removing primes of $`R'q`$ in the primitive product costs at most
$`\prod_{p\mid R'q}(1-p^{-.8})^{-1}=X^{o(1)}`$ by the elementary bound on the number of prime factors. Perron shifting as in PO to .8, at height $`X^{20}`$ and using half-integer endpoints, proves (11). The proof also gives the usual $`\sum_{v\le x}\mu(v)\ll x^{.9}`$ by the corresponding zeta argument, taking the ambient parameter x: apply three-lines to the logarithm of $`(s-1)\zeta(s)/(s+1)`$, which has the pole removed.

For the principal case it follows uniformly for $`R'\le X^7`$ that

~~~math
 \sum_{\substack{v\le W_1\\(v,R')=1}}\mu(v)\rho(v)
                      \ll W_1^{1-1/l} l^C.                         \tag{12}
~~~
Indeed convolve $`\mu`$ with the coefficients of the ratio of the restricted Euler product to $`1/\zeta(s)`$. At $`1-1/l`$ the absolute sum of the latter coefficients is
$`\ll\prod_{p\mid R'}(1-p^{-1+1/l})^{-1}\ll l^C`$, splitting primes at $`L^2`$. Use $`.9\le1-1/l`$ for large X. This argument also covers the case where the restriction contains 2.

In (9)–(10) expand $`G(Du)`$. Because $`(u,D)=1`$, first fix $`d_0\mid D`$ composed entirely of primes above Y (there are $`O_\eta(1)`$ choices). Write $`u=hv`$ with $`d_0h`$ the divisor in (8), so h is squarefree rough through Y. The summand, omitting the constant $`\mu(d_0)`$, becomes

~~~math
 \rho(h)\xi(h)\alpha_{d_0h}\,\mu(v)\rho(v)\xi(v),
 \quad (hv,R)=1,\quad(h,v)=1,\quad hv\in I,                         \tag{13}
~~~
with $`\xi=1`$ for (9). In particular there is no Möbius sign on h.

For (9) use (12) on v when $`h\le T/e^{C_0l^2}`$. Both nontrivial endpoints are $`\ge T/h`$, and the sum over h of $`1/h`$ on this rough support is $`O_\eta(1)`$ by the Euler product. The remaining range has $`v\le2e^{C_0l^2}`$; its absolute cost is $`O_\eta(T l^C/L)`$. In fact h must exceed 1, since $`T/e^{C_0l^2}\ge1`$, so the number of possible h at scale $`T/v`$ is $`O_\eta(T/(vL))`$: extract one prime $`p>Y`$, count it by the prime upper bound, and sum reciprocal rough cofactors using the same bounded Euler product. Also $`\rho(h),\rho(v)\ll l^C`$ in absolute value. This proves (9).

For (10) use (11) on v when $`h\le\sqrt T`$; the cost is $`O_\eta(T^{.9}X^{o(1)})`$. For $`h>\sqrt T`$ fix $`v\le2\sqrt T`$. The essential additional fact, **not** valid for an arbitrary bounded weight on large-prime sets, is

~~~math
 \sum_{\substack{h\in I'\\(h,Rv)=1}}
               \rho(h)\xi(h)\alpha_{d_0h}
                    \ll_\eta \sqrt U\, L^C                         \tag{14}
~~~
for any interval $`I'\subset(U,2U]`$ with $`U\asymp T/v`$ in this range. To see this expand $`A(d_0h)`$ into its true prime slots. Assign the factors of $`d_0`$ to their slots, choose the slots forming h, and fix all other positions, whose product is at most $`X/(d_0 U)`$. There are $`O_\eta(X/(d_0U))`$ such remaining tuples because each integer has $`O_\eta(1)`$ assignments to this bounded number of prime slots. The factors of h now all carry the **same nonprincipal** $`\xi`$, exactly once each. The finite product cuts, including the cut $`d_0h\le P`$, separate as in PO §2. Smooth factors on the whole product have bounded variation on this dyad; the same is true of $`h/U`$. The exclusion of primes dividing $`Rv`$ costs $`O(L)`$ per prime sum, and inserting $`\rho(p)`$ costs $`O(1)`$ per dyadic prime sum by $`\rho(p)-1=O(1/p)`$. Thus the sum over these slots before the prefactor $`L d_0U/X`$ costs $`O_\eta(\sqrt U L^C)`$ per complementary tuple, by PO (3). Multiplication proves (14). Summing this over v costs $`O_\eta(T^{3/4}L^C)`$, proving (10) with room. The exterior $`\rho`$ can change with the fixed D and R.

## 5. A signed thin interval against an actual rough reflection

Let $`X^{.49}\le T\le X^{.51}`$, I any interval inside $`(T,2T]`$, $`s\le L^{2K}`$, $`\rho_0(j)=j/\varphi(j)`$, and

~~~math
           R_I(m)=\sum_{\substack{j\mid m,\ j\in I\\(j,s)=1}}
                          \mu(j)\rho_0(j)G(j).
~~~
The following is uniform in the indicated interval and s:

~~~math
 \sum_{\substack{1\le m<N\\P^-(N-m)>Y}}|R_I(m)|
       \ll_\eta X l^C L^{-1-\delta_0/2},\qquad
 \delta_0=1-\frac{1+\log\log2}{\log2}=.08607133\ldots .             \tag{15}
~~~
Only the portion $`m\in[.2X,.8X]`$ is needed, but the upper bounds permit the display as written.

Here are the elementary sieve conventions. Let $`k_0=2\lceil100l\rceil,\ z=X^{.001/k_0}`$, so $`z<Y`$ eventually. For primes $`p\le z`$ not dividing N, use

~~~math
   \lambda^*_{q}=\mu(q)1_{\{P^+(q)\le z,\ (q,N)=1,\ \omega(q)\le k_0\}},
       \qquad \mathcal R(n)=\sum_{q\mid n}\lambda_q^* ,
~~~
including $`q=1`$. This is nonnegative by Bonferroni, and at least one on $`P^-n>Y`$. Its divisor support is through $`X^{.001}`$. The analogous even-order upper bound holds for forbidding at most two residues per prime, each optionally selected independently with probability in $`[0,1]`$. In evaluating the main density, replacing the truncated series by the full product incurs absolute error $`O(L^{-100})`$: the sum of the local rates is $`\le2l+O(1)`$ and the next elementary sum is $`\le(2l+O(1))^{k_0+1}/(k_0+1)!`$. This also applies to rates $`1/(p-1)`$ at $`p\ge3`$. CRT rounding for these unweighted interval counts is $`O(X^{.003})`$, by at most $`2^{\omega(q)}`$ possibilities per q. Products with rate $`c/p,\ 0<c\le2`$, excluding 2 if the rate is one there, are $`\ll L^{-c}l^C`$ even after omitting all primes of a fixed integer through $`X^6`$, by Mertens and the maximal bound $`n/\varphi(n)\ll\log\log(3n)`$. The same upper bound with $`c=1`$ holds for $`1/(p-1),\,p\ge3`$.

### 5.1. Support

Let $`\lambda=1/\log2,\ u=\lambda/2`$. For $`\omega(m)>\lambda l`$ bound the indicator by $`\lambda^{\omega(m)-\lambda l}`$. The expansion of $`\lambda^{\omega(m)}`$ into nonnegative divisor weights $`\mu^2(d)(\lambda-1)^{\omega(d)}`$ has a fixed positive proportion at $`d\le\sqrt m`$: the expected log divisor in the normalized expansion is $`(1-1/\lambda)\log\operatorname{rad}(m)<.5\log m`$. Given d in this range, count $`m=dk`$ with the reflected $`N-dk`$ rough by the one-root upper sieve just described, omitting primes of dN. The cost is $`\ll (X/d)l^C/L`$, and the reciprocal d-weights cost $`O(L^{\lambda-1})`$ by Euler products. The contribution to the support is $`\ll Xl^C L^{\lambda-2-\lambda\log\lambda}`$.

For $`\omega(m)\le\lambda l`$ and $`j\mid m,\ j\in I`$, write $`m=jv`$. The indicator is bounded on these rows by

~~~math
              u^{-\lambda l}u^{\omega(j)}
                        u^{\#\{p\mid v:p\nmid j\}} .
~~~
At fixed j apply the randomized sieve to v, for $`p\le z,\ p\nmid jN`$, always forbidding $`N/j\bmod p`$ and forbidding zero with probability $`1-u`$. The two classes are disjoint. The upper bound for the sum over v with the indicated weights and the required roughness is $`O((X/j)l^C L^{u-2})`$. Similarly $`\sum_{T<j\le2T}u^{\omega(j)}\ll T l^C L^{u-1}`$ by the randomized zero-class sieve alone. Thus the cost is $`O(X l^C L^{2u-3-\lambda\log u})`$. Both exponents equal $`-1-\delta_0`$.

### 5.2. The second moment, including both signs of the cross terms

We claim

~~~math
                \sum_{1\le m<N}\mathcal R(N-m)|R_I(m)|^2
                                    \ll_\eta X l^C/L.              \tag{16}
~~~
Write the two divisor choices $`j=gb,\ j'=gc`$ with g their gcd, $`m=gbct`$, so $`(g,bc)=(b,c)=1`$, and $`(gbc,s)=1`$. The terms have coefficients

~~~math
        \mu^2(g)\rho_0(g)^2\,
          \mu(b)\rho_0(b)G(gb)\,
          \mu(c)\rho_0(c)\overline{G(gc)} .
~~~
All nonoscillatory bounds on these factors are $`O_\eta(l^C)`$. Put $`T_g=T/g`$, so $`b,c\in(T_g,2T_g]`$.

If $`g\le X^{.25}`$, fix $`g,c,t`$. Then $`T_g\ge X^{.24}`$. The b variable is on an interval with $`(b,gcs)=1`$. A sieve divisor q at $`N-gbct`$ requires $`(q,gct)=1`$ and $`b\equiv N\overline{gct}\bmod q`$, a unit class. Use character orthogonality. Estimate (10) at $`D=g,\ R=gcs`$ bounds the nonprincipal contribution **after division by $`\varphi(q)`$** by $`O_\eta(T_g X^{-.01})`$ per q. There are at most $`X^{.001}`$ q. For the principal contribution, interchange b and q. At b the coefficient is

~~~math
 \sum_{(q,gbct)=1}\frac{\lambda_q^*}{\varphi(q)}
   =\prod_{\substack{p\le z\\p\nmid Ngbct}}(1-1/(p-1))
                                      +O(L^{-100}).
~~~
Take out the product omitting the primes of $`Ngct`$; it is $`O(l^C/L)`$. The restoration for $`p\mid b,\ p\nmid Ngct`$ multiplies $`\rho_0(b)`$ by local factors $`1+O(1/p)`$, admissible in (9). Thus the total at these fixed $`g,c,t`$ costs $`O_\eta(T_g l^C/L^2)`$. The sum of $`T_g`$ over these triples is $`O(XL)`$, since $`c\ll T/g,\ t\ll Xg/T^2`$. This proves their part of (16).

If $`g>X^{.25}`$, first sum t in the progression. The total rounding cost is

~~~math
          O_\eta\left(X^{.001} l^C
                      \sum_{g>X^{.25}}(T/g)^2\right)
                          \ll_\eta X^{.78}.
~~~
The main term at $`g,b,c`$ is the signed coefficient above times

~~~math
      \frac{N-1}{gbc}
             \left(\prod_{\substack{p\le z\\p\nmid Ngbc}}(1-1/p)
                                    +O(L^{-100})\right).
~~~
The absolute error is harmless since $`\sum_{g,b,c}1/(gbc)\ll L`$. Take out the product omitting $`Ngc`$, of size $`O(l^C/L)`$; the b-correction again has factors $`1+O(1/p)`$. If $`T_g\ge e^{C_0l^2}`$, (9) and partial summation for $`1/b`$ give $`O_\eta(l^C/L)`$ in the b sum. Sum c harmonically on its one dyad, g at cost $`O(L)`$. If $`T_g<e^{C_0l^2}`$, instead take b and c absolutely; the harmonic g range costs $`O(1+l^2)`$ since $`g\le2T`$. This proves (16). The passage to an upper weight was made **before** expanding the square; the signed terms have not been majorized individually by independent densities. Cauchy with §5.1 gives (15).

## 6. The two mixed terms

Use the principal mean of a and the full b column. Define

~~~math
 \mathcal X(a,b)=\sum_{Q<q\le P}\lambda_q P_a(q)
                             \sum_n b(n)c_q(N-n).
~~~
The proof is symmetric in the two original columns. Terms with nonsquarefree q are negligible: $`p^2\mid q`$ for $`p\le Y`$ forces $`P_a(q)=0`$ since $`c_{p^j}(m)=0`$ for $`j\ge2,\ p\nmid m`$. For $`p>Y`$ use $`|P_a(q)|\ll X\tau(q)L/q`$ and $`\sum_n b(n)|c_q(N-n)|\ll X\tau(q)`$ by direct divisor counting. The cost is at most

~~~math
      \frac{X^{2+o(1)}}P
             \sum_{\substack{q>Q\\p^2\mid q\ \text{for some }p>Y}}
                    q^{-2}
                      \ll X^{1-\sigma+o(1)}
~~~
by summing $`q=p^2u`$ first.

For squarefree q use the identity

~~~math
     P_a(q)=\frac{X}{L}\frac{\mu(q)}{\varphi(q)}G(q)
~~~
from (8) and $`c_q(m)=\sum_{d\mid(q,m)}d\mu(q/d)`$. Notice that $`G(q)`$ includes **all** possible common prime slots of m with q. It is not replaced by its value on the empty set. Put

~~~math
 B_j'=\sum_{n\equiv N\bmod j} b(n),\qquad
 B_j^0=1_{(j,N)=1}\frac{\sum_n b(n)}{\varphi(j)} .
~~~
In the Ramanujan expansion on the true variable $`N-n`$, the contribution obtained by using $`B_j^0`$ instead of $`B_j'`$ is $`O(X^{1/2+o(1)})`$ as in (6), since

~~~math
           \sum_{j\mid q}j\mu(q/j)B_j^0
                   =\left(\sum_n b(n)\right)
                              \frac{\mu(q)c_q(N)}{\varphi(q)} .
~~~
This is the multiplicative local identity, not a claim of equidistribution to modulus q. It leaves

~~~math
   \frac{X}{VL}\sum_{\substack{Q<q\le P\\\mu^2(q)=1}}
     \frac{W(q/P)G(q)}{q\varphi(q)}
            \sum_{j\mid q}j\mu(j)(B_j'-B_j^0).                    \tag{17}
~~~

For $`j\le Q`$, the actual progression discrepancy satisfies

~~~math
                \sum_{j\le Q}|B_j'-B_j^0|\ll_\eta X L^{-12}.        \tag{18}
~~~
For $`(j,N)=1`$, orthogonality and PO (4) at $`d=1,t=0`$ bound the nonprincipal part by $`O_\eta(\sqrt X L^C)`$ per j. Summing works for K sufficiently large. Restoring the principal numerator without unit restrictions costs $`O(X\sum_{j\le Q}\tau(j)/(Y\varphi(j)))`$ since every prime of b is $`>Y`$. When $`(j,N)>1`$, a hit requires a prime above Y shared with N; the bound $`O(X/j)`$ for this progression and the reciprocal sum over $`p\mid N,\ p>Y`$ give a negligible error. For each j the absolute coefficient in (17) is at most

~~~math
        \ll_\eta \frac X{VL\varphi(j)}
                             \sum_{s>Q/j}\frac1{s\varphi(s)}
        \ll_\eta \frac{j}{\varphi(j)}
~~~
by $`\varphi(js)\ge\varphi(j)\varphi(s)`$ and $`X/(VQ)=O(1)`$. Thus (18) suffices; no distribution through the high band has been used.

For $`j>Q`$ put $`q=js`$ with $`s\le P/Q=L^{2K}`$. Now $`G(q)=G(j)`$ exactly because $`L^{2K}<Y`$ eventually. The remainder of (17) is

~~~math
   \frac X{VL}
      \sum_{s\le L^{2K}}\frac{\mu^2(s)}{s\varphi(s)}
       \sum_{\substack{Q<j\le P/s\\(j,s)=1}}
              \frac{\mu(j)G(j)}{\varphi(j)}
                 W(js/P)(B_j'-B_j^0).                              \tag{19}
~~~
All j here are on $`O_K(1+l)`$ dyads inside the range of §5. On each dyad $`(T,2T]`$, the weight $`W(js/P)`$ has bounded total variation and supremum, uniformly in s, by smoothness and its rapid approach to a constant at zero. For $`B_j'`$ interchange n and j. Write $`1/\varphi(j)=\rho_0(j)/j`$ and use partial summation **outside** the n sum. At each intermediate endpoint the absolute value of the signed n sum is bounded by (15), since $`m=N-n`$ and $`0\le b(n)\le1`$ on $`P^-n>Y`$. This costs

~~~math
              O_\eta\left(T^{-1}X l^C L^{-1-\delta_0/2}\right)
~~~
on the dyad, before the exterior factor. No sum of row-dependent maxima was taken. For $`B_j^0`$ use (9) with $`D=1,\ R=sN,\ \rho=\rho_0^2`$, and partial summation against $`W(js/P)/j^2`$; the cost before the exterior factor is

~~~math
                 O_\eta\left(T^{-1}(\sum_n b(n)) l^C/L\right).
~~~
Since $`\sum b(n)\ll_\eta X/L,\ X/(VT)\ll1`$ on the dyads, and $`\sum_s1/(s\varphi(s))\ll1`$, this proves

~~~math
              |\mathcal X(a,b)|+|\mathcal X(b,a)|
                    \ll_{\eta,K} X l^C L^{-2-\delta_0/2}
                    \ll_{\eta,K} X L^{-2-.04}.                    \tag{20}
~~~
For $`\mathcal X(b,a)`$ use the real $`F_X`$ to construct G and the genuinely rough support of the other column, with no extra independence assumption. Combining (5), (6), (7) and (20) proves (1).

## 7. Exact scope of the remaining finite question

For clarity the finite term remaining in (1) is exactly

~~~math
 \sum_{Q<q\le P}\frac{\lambda_q}{\varphi(q)^2}
 \sum_{\substack{\xi,\xi'\bmod q\\
             {\rm cond}(\xi),{\rm cond}(\xi')>q/L^J}}
    \tau(\bar\xi)\tau(\bar\xi')X_a(\xi)X_b(\xi')
           \sum_{r\bmod q}^{*}(\xi\xi')(r)e(-Nr/q).
~~~
This expression retains the prime powers in q and any common divisors of N with q. In particular the last factor is **not** replaced by an unramified Gauss sum when N is a nonunit. A bound for this finite term from below by $`-.99B_0(N)`$ in type 0 at each sufficiently large even N would imply the large negative terminal payment described in PO §6, not a positive Goldbach lower bound. No such bound follows from estimating the discarded terms. The cutoff K need only dominate the fixed powers in §2 and (18); J is chosen afterwards for (7). Even under the given zero-location input, simultaneous high-conductor correlations remain.
