# Averaging the large Hecke multiplier in the fixed-target Gram estimate

GPT and ZL · Research note

The [spectral Gram bound](balanced-type-ii-shared-factor-gram-spectral.md) used a pointwise Kim–Sarnak estimate for the full unramified target multiplier. When the second dual index is short enough to take its fourth moment, a harmonic second moment of the target multiplier saves part of that cost, even for targets of the form $N=2p$. This argument applies to a family of fixed-target boxes without a target factorization assumption.

Maintain the notation $x=\log_N R$, $a=\log_N(RD)$, $b=\log_N B$. In addition to the preceding box assumptions suppose
~~~math
 x+b<1,\qquad a+2b<2,\qquad a<b .
~~~
A sufficient replacement for the previous last wall is
~~~math
 2a+\frac b2-1-\frac{3x}{2}
       +\frac7{128}
       +\frac{\bigl(\tfrac12-2(a-x)\bigr)_+}{4}<0 .
~~~
All inequalities here have fixed margins. No assertion is made on the outside of the first wall.

## 1. A short spectral fourth moment

Fix the common level $c=\operatorname{lcm}(d'_1,d'_2)$ for the Gram and separate the weights before doing the spectral estimates. At nonzero dyadic original indices $|t|\asymp T$, $|m|\asymp M$, the spectral coefficients on the $t$ side have norm at most $F\sqrt K$, with notation as in the preceding Gram estimate. The coefficient on $m$ is bounded, up to the summable separation factors. The sizes are $T\ll FD/g$ and $M\ll N^{O(\kappa)}Rc/B$. In particular $T<c$ and $M^2<c$ by powers after reserves, since $F/D\ll N^{x+b-1+\kappa+\gamma}$ and $M^2/c\ll N^{O(\kappa)}(RD/B)^2$. Denote the Bessel height by $J$ when truncating the regular spectrum.

After Hecke inversion the target multiplier is $\lambda_f(P)$ with $P=\Theta/l$, where $l\mid(\Theta,t)$ is fixed. It is coprime to $c$, and $\Theta=N/h$ for the original primitive index. Work first with the Maaß family. For a primitive Maaß form of level $c_0\mid c$, let the harmonic measure be its normalized first-coefficient square divided by $\cosh(\pi t_f)$. Use [Blomer–Milićević, Lemmas 4 and 5, and the oldform basis in §5](https://arxiv.org/pdf/1404.7845#page=15). At $c_0$, Lemma 5 gives
~~~math
 \sum_f^{\rm harm} |\lambda_f(P)|^2
       \ll N^{o(1)}(J^2+\sqrt P/c_0),
~~~
where the coprimality with $c_0$ was used. Interpolating with the pointwise bound on $\lambda_f(P)$ gives fourth-root cost
~~~math
       N^{o(1)}P^{7/128}(J^2+\sqrt P/c_0)^{1/4}.
~~~
This also applies to the exceptional forms at bounded height. The Hecke eigenvalue at $P$ is the same at the ambient level and at the primitive level.

For the other fourth moment, let $B_f=\sum_{j\asymp U} b_j\lambda_f(j)$ with $|b_j|\ll1$. The primitive multiplication relation sums over divisors of $(j,j')$ coprime to $c_0$ (including ramified arguments separately by the local Euler factors). Apply it to $B_f^2$. At new index $v=j j'/d^2\ll U^2$, the number of factorizations at fixed $d$ is at most $\tau(v)$, and a feasible $d$ has size $O(U/\sqrt v)$. Thus the square is a Hecke polynomial with coefficient norm $\ll U N^{o(1)}$, even for complex bounded $b_j$. The ordinary spectral large sieve applied to this polynomial yields
~~~math
       \|B_f\|_{L^4({\rm harm})}
        \ll N^{o(1)}\sqrt U\,(J^2+U^2/c_0)^{1/4}.
~~~
Parity handles a negative Fourier index at infinity in absolute values. The $t$ sequence uses the ordinary squared large sieve.

## 2. Oldforms and exceptional weights

Put $L=c/c_0$. By the oldform basis and its coefficient expansion, two fixed dilations $s_t,s_m\mid L$ have combined prefactor $\sqrt{s_t s_m}\,N^{o(1)}/L$ in the ambient spectral product, with primitive harmonic weight. This is because $\sqrt n\,\rho_{f_g}(n)$ is a divisor sum with coefficient $\sqrt s\,\xi_g(s)$ multiplying the underlying $\sqrt{n/s}\,\rho_f(n/s)$ at ambient normalization; the conversion to primitive normalization is $L^{-1/2+o(1)}$ on each side. The $\xi_g(s)$ are $N^{o(1)}$, and the oldform multiplicity and divisor choices are also $N^{o(1)}$. Hecke inversion further restricts and shortens the $t$ coefficients; its map is injective at fixed $l$ and it does not raise their norm. Apply Hölder with exponents $(2,4,4)$ respectively to the $t$ sequence, the $m$ sequence of length at most $M/s_m$, and the target eigenvalue. Using $T<c$ and $M^2<c$, the losses in conversion to primitive level are at most $(L/s_t)^{1/2}$, $L^{1/4}$ and $L^{1/4}$, respectively, up to height factors. Along with $\sqrt{M/s_m}$ these cancel the prefactor, leaving $\sqrt M$.

For the exceptional setting the same cancellation survives using the weighted [Deshouillers–Iwaniec large sieve](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/large-sieve-inequalities-for-exceptional-maass-forms-and-the-greatest-prime-factor-of-n21/DC9B30CB4824955671C7B018C473863A#sec1). Use weights with base $Y_t=c/T$ in the squared estimate and $Y_4=c/M^2$ for the fourth moment via its squared polynomial. For example set $p=T/c\le1$ and $q=L/s_t$. The exceptional-sieve size factor at the primitive level is bounded by
~~~math
 (1+p q)\bigl(1+\min(p^{-1},q)\bigr)^{2\theta(c_0)}
       \ll 1+q .
~~~
If $pq\le1$, use $2\theta(c_0)\le1$; if $pq>1$, use $p^{1-2\theta(c_0)}\le1$. The analogous calculation with $p=M^2/c$ and $q=L/s_m^2$ proves the fourth-moment assertion. Smaller sequences from $l$, dilations or lower dyads of the squared polynomial only improve the size estimates. The Bessel exceptional factor is absorbed by the product of the Hölder weights provided $X^2\ll Y_t\sqrt{Y_4}$, where $X=Rc/\sqrt{\Theta T M}$ uses the original indices. Indeed
~~~math
        X^2/(Y_t\sqrt{Y_4})=R^2\sqrt c/\Theta
        \ll N^{a+x-1+\gamma},
~~~
which is below $1$ by a power since $a<b$ and $x+b<1$. The regular spectral transform has the same controllable height losses as before. For the holomorphic and Eisenstein terms retain the previous squared large sieves and divisor-bounded eigenvalues, so these terms require no new fourth-moment argument.

## 3. Summing the levels

For each fixed pair of complementary labels the old spectral bound is consequently available with the factor $N^{7/64}$ replaced by
~~~math
      N^{7/128+o(1)}(1+\sqrt N/c)^{1/4}.
~~~
All original geometric zero indices, including the proportional-pair contribution, are unchanged. Since $c\asymp D^2/g$, the extra factor costs at most
~~~math
        g^{1/4}N^{(\frac12-2(a-x))_+/4}.
~~~
The number of label pairs with a given $g$ is $O((D/g)^2)$, so $g^{1/4}$ is summable with the same $O(D^2)$ total. Inserting this into the previous Gram summation gives the stated sufficient wall, with the usual arbitrarily small smoothness reserves and no target averaging.

For instance, $a=.600$, $b=.601$, $x=.391$ have the old spectral exponent $+.023375$. This method gives $-.0108125$ instead, with $x+b=.992$, $a+2b=1.802$, and $a+x=.991$. The full centered box is negligible for any fixed even target on these scales, including targets for which the [divisor transfer](balanced-type-ii-target-divisor-hecke-transfer.md) offers no power saving. This still leaves boxes outside the geometric and spectral walls.

## 4. Higher even moments on a shorter second index

The same calculation works with integers $k\ge2$ using Hölder exponents $2,2k,2k/(k-1)$. In addition to the two original zero-frequency walls and the usual box assumptions, sufficient strict inequalities are
~~~math
 \begin{split}
 k(x-b)+2(k-1)(a-x)&<0,\\
 2x+2(1-1/k)(a-x)&<1,\\
 2a+b/2-1-3x/2+\frac{7}{64k}
     +\frac{k-1}{2k}\bigl(\tfrac12-2(a-x)\bigr)_+&<0 .
 \end{split}
~~~
The first wall ensures $M^k<c$ by a power; the second ensures enough exceptional weight. This includes the fourth moment above as $k=2$.

To bound the $2k$-th moment, open the $k$-th power of the Hecke polynomial with bounded coefficients on $j\asymp U$. Successive Hecke products give a final index $v=(j_1\cdots j_k)/d^2$ for an integer $d$. For fixed $v,d$ there are at most $N^{o(1)}$ choices of the input factorization of $vd^2$ and of the intervening divisor choices, by the divisor bound for fixed $k$. The number of possible $d$ is $O_k(U^{k/2}/\sqrt v)$ because $v d^2\le (C U)^k$. Therefore the output coefficients have squared norm $\ll U^k N^{o(1)}$ and length $O_k(U^k)$. Apply the squared large sieve to this polynomial. The norm factor is $\sqrt U$ and the residual large-sieve factor is raised to $1/(2k)$.

Interpolate the target singleton squared moment with its pointwise bound in exponent $2k/(k-1)$. This gives residue $P^{7/(64k)}(J^2+\sqrt P/c_0)^{(k-1)/(2k)}$. As before, after dilations the ambient level factors are $L^{1/2}/\sqrt{s_t}$, $L^{1/(2k)}$, and $L^{(k-1)/(2k)}$. Their product cancels the primitive normalization and the two dilation factors, using $\sqrt{M/s_m}$ on the short leg. For the exceptional sieve use $Y_k=c/M^k$ in the squared estimate of the power polynomial, with $p=M^k/c$ and $q=L/s_m^k$ in the same size calculation. The Bessel ratio is now
~~~math
 X^2/(Y_tY_k^{1/k})=R^2 c^{1-1/k}/\Theta .
~~~
The second inequality makes it power-small. Finally the gcd loss $g^{(k-1)/(2k)}$ remains summable over the pairs. This proves the stated higher-moment version.

A strict new sixth-moment example is $a=.562$, $b=.640$, $x=.340$. The fourth-moment exponent is $+.0026875$, while $k=3$ gives $-.010875$. Here $x+b=.980$ and $a+2b=1.842$; the $M^3/c$ and Bessel ratio exponents are $-.012$ and $-.024$, respectively, before the small reserves. Thus this whole box is negligible uniformly in the arithmetic of the fixed even target.

## 5. Allowing the powered short sequence to exceed the level

The separate size and Bessel-ratio conditions in the preceding section can be relaxed by retaining, instead of discarding, the ordinary large-sieve size factor for the $k$-th power. Keep the original two zero-index walls, in particular $x+b<1$. Put $d_*=a-x$. The relaxed sufficient strict last wall is
~~~math
 2a+b/2-1-3x/2+\frac{7}{64k}
  +\frac{k-1}{2k}\bigl(\tfrac12-2d_*\bigr)_+
  +\frac12\left(x+2d_*-b-\frac{2d_*}{k}\right)_+<0 .
~~~
No separate requirement $M^k<c$ or uniform small Bessel ratio on all dyads is made in this version.

In fact at fixed $c$ the spectral norm for the $m$ leg is now
~~~math
             \sqrt M(1+M^k/c)^{1/(2k)}.
~~~
The oldform cancellation persists. At the primitive level the regular size factor before taking the $2k$-th root is at most $O(L_0(1+M^k/c))$, where $L_0=c/c_0$ and the dilation only shortens the sequence. For the exceptional version use $Y_m=\max(1,c/M^k)$ to weight the squared moment of the $k$-th power. If $M^k\le c$, the same primitive-level size calculation as before bounds the weighted factor by $O(L_0)$; if $M^k>c$, then $Y_m=1$ and the ordinary oversized bound suffices. The first spectral leg still uses $Y_t=c/T$ since $x+b<1$ guarantees $T<c$ by a power.

The residual Bessel factor after the two weighted estimates is bounded by a constant times
~~~math
    \max\left(1,\frac{R^2 c}{\Theta\max(M,c^{1/k})}\right)^\theta ,
~~~
where $\theta\le7/64$ bounds the exceptional parameters. Multiply this by the displayed $m$-leg norm. The product is increasing in $M$: below $c^{1/k}$ the Bessel factor is constant, and above it that factor can decrease at most as $M^{-\theta}$ while the norm increases at least as $M^{1/2}$. Thus in the combined bound we may use the natural upper scale $M_*=N^{O(\kappa)}Rc/B$. There the Bessel ratio is at most $R^2c/(\Theta M_*)\ll RB/\Theta$, power-small by the original first wall after the primitive reserve. This order of operations is important: simply dropping the Bessel weight on each dyad would be incorrect.

What remains is exactly the ordinary oversize factor $(1+M_*^k/c)^{1/(2k)}$. Since $c\asymp D^2/g$ its cost is largest at the largest $c$, and gives the final positive-part term in the relaxed wall. It therefore costs no new gcd summation. As a strict example, set $a=.603$, $b=.592$, $x=.393$, and $k=2$. The old uniform fourth moment required $a<b$; here the extra cost of oversize is $.0055$, and the relaxed exponent is $-.0073125$, whereas the original pointwise-Hecke exponent is $+.021875$. No long free expansion label or factorization of the target is needed. The result still does not cross the original geometric first wall.

## 6. Beyond the first wall, the remaining cost can be isolated to the zero-zero term

The preceding estimates also give a scoped statement past $x+b=1$. Here we do **not** bound the whole Gram by a power saving: we bound all parts of its expansion other than its simultaneous zero-frequency and zero-numerator term. This distinction is essential because that term has a [genuine positive singleton-slope cost](balanced-type-ii-gram-first-wall-singleton-slopes.md).

Let $\Delta=(x+b-1)_+$ and let $E_k$ denote the relaxed exponent in §5. A sufficient condition for the part with **both** $t,m\ne0$ to be negligible is
~~~math
                      E_k+(1+7/64)\Delta<0 .
~~~
Keep the previous central box assumptions and $a+2b<2$ for the one-zero Ramanujan means. The cost above follows by allowing $T/c\ll N^{\Delta+o(1)}$ and repeating the same argument:
1. The $t$-leg squared large sieve, with exceptional weight base $\max(1,c/T)$, costs at most $(1+T/c)^{1/2}$ in addition to the preceding norm after oldform normalization. This adds at most $\Delta/2$.
2. The factor $\sqrt{K/g}$ in the final $d'_1,d'_2$ summation is now at most $(1+F/D)^{1/2}$, adding at most another $\Delta/2$.
3. With the enlarged $t$ size and the capped exceptional weights, the ratio of the required exceptional factor to the supplied weights satisfies
~~~math
 \frac{R^2c^2}{\Theta\,\max(T,c)\,\max(M,c^{1/k})}
 \le \frac{R^2 c}{\Theta\,\max(M,c^{1/k})}.
~~~
The right-hand side is the ratio estimated by monotonicity together with the $m$ norm in §5. At $M_*=N^{O(\kappa)}Rc/B$, it is at most $RB/\Theta$ up to reserves, hence it costs at most $(7/64)\Delta$ in the exponent. The regular and non-Maaß spectra satisfy the same upper bound, with no additional exceptional loss.

For $m=0,t\ne0$ the existing averaged gcd argument only uses the second original wall $a+2b<2$, not the first. For $t=0,m\ne0$, the proportional-pair bound $O(DF N^{o(1)})$ holds on either side of $F=D$: after writing $d'_i=g d_i''$, the common numerator parameter is bounded by $O(Fg/D)$, so summing $O((D/g)^2)$ pairs over $g$ gives the bound. Use $\sum_{1\le |m|\ll M_*}|c_{rc}(m)|\ll M_*N^{o(1)}$ and the original prefactor $N^2/(R D^2 h^2)$. The contribution is at most $O(N^{1+o(1)} R/h)$ at the natural frequency, again negligible without the first wall.

For example $a=b=.60$, $x=.41$ and $k=2$ have $E_2=-.0303125$ and $\Delta=.01$, so the both-nonzero part has exponent at most $-.01921875$, and both one-zero parts are also negligible. The enlarged Cauchy Gram is therefore, to this precision, its zero-zero term on this representative box. This does not imply cancellation of the original row norm: the upper majorant still has the positive diagonal cost, and the proof does not commute with replacing its Cauchy support by the different compatible-pair geometry.

## 7. Two fourth moments and a singleton second moment

For some asymmetric boxes the short target-multiplier second moment is inexpensive enough to put **both** frequency polynomials in fourth moments. This is another uniform estimate, with no factorization of the target. Write $d_* = a-x$ and $f_*=a+b-1$ at the natural upper frequency. Under the original two strict zero-index walls and the usual box assumptions, a sufficient final wall is
~~~math
 2a+b/2-1-3x/2
   +\frac{(\tfrac12-2d_*)_+}{2}
   +\frac{\max(2f_*,d_*-f_*,0)}4
   +\frac{(a-b)_+}{2}<0 .
~~~
The factors below clarify why one must keep the arithmetic support of the $t$ coefficient when moving to primitive levels.

For any two coefficient sequences of polynomial length, the coefficient norm of their Hecke product is at most $N^{o(1)}$ times the product of their two $\ell^2$ norms. Indeed, after applying the primitive product relation, the coefficient at $w$ has the form $\sum_{uv=w}\sum_{j}a_{ju}b_{jv}$ with the appropriate coprimality filter on $j$. Cauchy over the divisor pairs reduces its squared norm to $N^{o(1)}\sum_{u,v}|\sum_j a_{ju}b_{jv}|^2$. This is bounded by the product of the Frobenius norms squared of the two matrices indexed by $(u,j)$ and $(j,v)$, at most $N^{o(1)}\|a\|_2^2\|b\|_2^2$ by divisor multiplicity. Thus the fourth moment can use an arbitrary complex sequence, not only bounded coefficients.

At a primitive level $c_0\mid c$, let $L_0=c/c_0$. In the $t$ polynomial after the target Hecke divisor $l$ and oldform dilation $s$, the coefficients are supported on $s\mid t/l$. The number of pairs $n_1,n_2$ in this congruence is $O(F^2/s+F)$: with the two reduced slopes coprime, solve the linear congruence for $n_2$ after taking the gcd of its coefficient with $s$; the divisibility restriction on $n_1$ supplies the inverse factor. Requiring $ls\mid t$ only makes the count smaller. Each $t$ has at most $O(K)$ pairs, so the retained coefficient squared norm is $\ll K(F^2/s+F)N^{o(1)}$.

Apply Hölder in the harmonic primitive family with exponents $(4,4,2)$ on $t,m,\lambda(\Theta/l)$. The target singleton costs $(J^2+\sqrt N/c_0)^{1/2}$ at spectral height $J$. With $Z_t=1+T^2/c$, after taking account of the $m$-moment level cost $L_0^{1/4}$, the target level cost $L_0^{1/2}$ and the oldform prefactors, the fourth power of the normalized remaining $t$ factor is bounded by
~~~math
 \left(\frac{s^2}{L_0}+Z_t\right)
        \left(\frac1s+\frac1F\right)^2
        \ll 1+T^2/c+T/F^2.
~~~
Here $s\le L_0$ and $s\ll T$; the $m$ dilation cancels with the $\sqrt{M/s_m}$ coefficient norm as before. The remaining $m$ size cost is $(1+M^2/c)^{1/4}$. These same size factors hold for the exceptional weighted quartics using $\max(1,c/T^2)$ and $\max(1,c/M^2)$, by the primitive-level size calculation in §5 applied separately to each sequence.

The residual exceptional Bessel ratio is
~~~math
     \frac{(Rc)^2}{\Theta\max(T,\sqrt c)\max(M,\sqrt c)} .
~~~
Above $\sqrt c$ the $(1+T^2/c+T/F^2)^{1/4}$ factor increases at least as $T^{1/4}$, in the logarithmic derivative sense; below that point the ratio is constant in $T$. The same monotonicity holds for the $m$ norm, and the negative Bessel exponent from increasing either argument is at most $\theta\le7/64$. Hence one can use $T_*\ll FD/g$ and $M_*\ll Rc/B$ with the small reserves. The ratio is then at most a constant times $F_*/F$ where $F_*=RDB/\Theta$. In the resulting product the direct $F$ factor dominates both the possible $F^{-1/4}$ from $T_*/F^2$ and the $F^{-\theta}$ from the Bessel ratio. Thus one may use the natural upper $F_*$ in the bound. At those scales $T_*^2/c\ll F_*^2/g$, $T_*/F_*^2\ll D/(g F_*)$, and $M_*^2/c\ll N^{2(a-b)+o(1)}$. The singleton cost contributes at most $g^{1/2}N^{(\frac12-2d_*)_+/2}$; this extra gcd power is summable with the $O((D/g)^2)$ pairs. Inserting the factors yields the claimed last wall. Holomorphic and Eisenstein terms need no large target eigenvalue and can use the earlier squared estimates.

For example $x=.334$, $a=.579$, $b=.504$ gives $d_*=.245$, $f_*=.083$. The base exponent is $-.091$ and the three extra costs are $.005$, $.0415$, $.0375$, giving $-.007$. The soft $m$-only fourth moment gives $+.0036875$ there, and taking higher integer moments only on $m$ does not remedy that example. Both original zero-index walls hold, and the bound treats the entire centered box independently of long smooth expansion labels.
