# Collapsing the two Hecke legs; a large smooth divisor switch

This is a fixed-residue estimate on a specific **opened** box. It does not assume the Ramanujan conjecture or a cancellation of Hecke eigenvalues at the given target. The application to the signed single-high gate does not cover all its boxes.

## 1. A spectral estimate with a short product

Use trivial character and level $`z\ge1`$. All indices and lengths below are bounded by fixed powers of a large parameter N; $`N^{o(1)}`$ permits any fixed arbitrarily small power. Use the Kuznetsov conventions of [Drappeau §§4.1–4.2](https://arxiv.org/pdf/1504.05549#page=10) and [H4 §§3–4](hecke-fourth-lift.md). In particular $`c_{\pi,\infty}(n)=\sqrt{|n|}\rho_{\pi,\infty}(n)`$ for a Maass form in Whittaker convention, with spectral weight $`1/\cosh(\pi t_\pi)`$. Use the analogous normalized holomorphic and Eisenstein coefficients and measures of the trace formula. In the estimates let $`d\omega_\pi`$ include the corresponding spectral weight but not the test transform. Use an orthonormal basis of simultaneous unramified Hecke eigenvectors, including the old space using real Hecke eigenvalues off the level.

Let $`\mathfrak b`$ be the cusp scaled by an Atkin–Lehner matrix for an exact divisor of z, including the identity. Write $`\mathcal P`$ for the cuspidal Maass family through height $`T\ge2`$, including exceptional parameters. For positive integer A, dyads $`h\asymp H,\ k\asymp K`$ with $`H,K\ge1`$ and arbitrary complex coefficients $`|w_h|\le1`$, $`b_k`$, we have

~~~math
 \begin{split}
 &\int_{\mathcal P}
   \left|\sum_h w_h c_{\pi,\infty}(A h)\right|
   \left|\sum_k b_k c_{\pi,\mathfrak b}(\pm k)\right|\,d\omega_\pi\\
 &\qquad\ll N^{o(1)}T^2
        \left(1+\frac{\sqrt{A(A,z)}}{z}\right)^{1/2}
        (1+HK/z)^{1/2}\sqrt H\,\|b\|_2 .                         \tag{1}
 \end{split}
~~~
For the continuous or holomorphic family (only the positive sign for holomorphic), we use (1) with **the first parentheses including its square root replaced by $`(A,z)^{1/2}`$**. Complex conjugation on either leg is immaterial. The coefficient at height A is used only once. In particular the estimate does **not** require $`(h,z)=(k,z)=1`$ or $`(A,z)=1`$.

### Single coefficient and ordinary sequence estimates

For any integer $`n\ge1`$ we use

~~~math
 \int_{\mathcal P}|c_{\pi,\infty}(n)|^2\,d\omega_\pi
       \ll N^{o(1)}\left(T^2+\sqrt{n(n,z)}/z\right).              \tag{2}
~~~
For the Maass family use the full positive pre-Kuznetsov diagonal of [Humphries §2](https://arxiv.org/pdf/1609.06740#page=6), integrated with [Lemmas 6.1–6.2](https://arxiv.org/pdf/1609.06740#page=18) as in H4 (7), not its subsequent newform rearrangement. The same integral dominates the exceptional parameters by positivity and the formula at weight zero. The absolute off-diagonal bound is

~~~math
 \ll \sum_{z\mid c}
   \frac{\tau(c)(n,c)^{1/2}}{\sqrt c}
 \min\left(\sqrt{n/c}, (n/c)(1+|\log(n/c)|)\right).
~~~
The only change from H4 is the gcd. On a dyad $`c\asymp C`$, sum it by divisors $`j\mid n`$; there are $`\ll C/[z,j]`$ multiples of $`[z,j]`$ there, including zero such multiples when $`[z,j]`$ is too large. Use

~~~math
 \sum_{j\mid n}\frac{\sqrt j}{[z,j]}
   =\frac1z\sum_{j\mid n}\frac{(j,z)}{\sqrt j}
   \le \tau(n)\frac{\sqrt{(n,z)}}z .
~~~
Dyadic summation proves (2), including the convergent far tail.

For a dyadic sequence of length M the ordinary large sieve used below is

~~~math
 \int_{\mathcal P}
       \left|\sum_m B_m c_{\pi,\mathfrak b}(\pm m)\right|^2d\omega_\pi
       \ll N^{o(1)}(T^2+M/z)\|B\|_2^2 .                          \tag{3}
~~~
Indeed the scaling is a unitary normalizer, reducing the squared norm to the same one at infinity; use [Drappeau Proposition 4.7](https://arxiv.org/pdf/1504.05549#page=14) or [Lichtman §8](https://arxiv.org/pdf/2309.08522#page=33). For the singleton at 1 one may use (2). Arbitrary polynomial heights cost an extra $`T^{o(1)}`$ if needed.

### Proof of (1)

Put $`h_0=\prod_{p\mid z}p^{v_p(h)}`$, $`h=h_0 h'`$ so $`(h',z)=1`$. The number of possible $`h_0`$ is $`N^{o(1)}`$: for any fixed $`\varepsilon>0`$ sum $`(2H/h_0)^\varepsilon`$ by an Euler product over $`p\mid z`$, whose logarithm beyond the numerator is $`O_\varepsilon(\sum_{p\mid z}p^{-\varepsilon})=o_\varepsilon(\log N)`$. The unramified Hecke inverse identity at infinity is

~~~math
 c_{\pi,\infty}(Ah)=
 \sum_{d\mid(h',A)}\mu(d)\lambda_\pi(h'/d)c_{\pi,\infty}(A h_0/d).
~~~
It follows by the Hecke multiplication formula and ordinary Möbius inversion, also if an old vector has vanishing first coefficient. The unramified Hecke operators commute with the Atkin–Lehner normalizer for trivial character. Thus with $`h'=d v`$, move $`\lambda_\pi(v)`$ into the second sum and use

~~~math
  \lambda_\pi(v)c_{\pi,\mathfrak b}(\pm k)
        =\sum_{j\mid(v,k)}c_{\pi,\mathfrak b}(\pm v k/j^2).
~~~
These identities also apply to the continuous family by the same Hecke action, or by using the usual primitive Eisenstein eigenvectors and their translates at each parameter. In particular the product of the **two sums**, taken before the absolute value, becomes a sum over $`h_0,d,j`$ of one single coefficient at $`A h_0/d`$ times a sequence at indices $`m=(v/j)(k/j)\asymp HK/(h_0 d j^2)`$. Taking absolute values after this identity is valid since the integrand in (1) equals the modulus of that product. The norm of the resulting sequence, by the divisor bound on factorizations, is

~~~math
 \ll N^{o(1)}\left(\frac H{h_0 d j}\right)^{1/2}\|b_{j\cdot}\|_2 .
~~~
Here and throughout a dyad containing 1 can use a unit-length convention. Apply Cauchy and (2)–(3) to each product. Since
$`\sqrt{(A h_0/d)(A h_0/d,z)}\le h_0\sqrt{A(A,z)}`$, the $`h_0^{1/2}`$ loss cancels its norm saving. Finally

~~~math
 \sum_{j\le 2K}j^{-1/2}\|b_{j\cdot}\|_2
 \le \left(\sum_{j\le2K}\frac1j\right)^{1/2}
      \left(\sum_k\tau(k)|b_k|^2\right)^{1/2}
 \ll N^{o(1)}\|b\|_2.
~~~
The divisor sum on d and the number of $`h_0`$ cost $`N^{o(1)}`$. This proves (1) for the Maass spectrum.

For the continuous and holomorphic families one does not need this collapse. Use Cauchy and the separate sequence estimates at infinity, with multiplier A on the first leg. The argument of [TL §4](trilinear-variable-lift.md) gives, with exponent zero by the holomorphic and continuous bounds there,

~~~math
       \int_{\mathcal P'}\left|\sum_h w_h c_{\pi,\infty}(Ah)\right|^2d\omega_\pi
               \ll N^{o(1)}(A,z)(T^2+H/z)H .
~~~
Here $`\mathcal P'`$ is the corresponding family through height or weight T. To spell out the dependence on length, on a translate with index e of an ambient-level normalized newform take $`g=(A,e)`$ and use the inverse coefficient identity TL (8). The factor after squaring is at most $`N^{o(1)}g`$, since the primitive eigenvalues at $`A/(g j)`$ are divisor bounded for these families. The resulting translates with index $`e/g`$ may be completed by positivity to the whole orthonormal system, with new sequence length at most $`H/j`$ and norm at most $`\sqrt{O(H)}`$. The oldspace coefficients and the divisor choices cost $`N^{o(1)}`$ as in [Assing–Blomer–Li §§3.2–3.3](https://arxiv.org/pdf/2005.13915#page=8). Use (3) on the other leg, and $`(1+H/z)(1+K/z)\ll1+HK/z`$. A singleton at 1 in the ordinary large sieve, if excluded by the dyad convention, follows from the unramified identity $`\lambda(p)^2-\lambda(p^2)=1`$ at a prime $`p\nmid z,\ p\ll\log(2z)`$ and the bounds for these families. This proves the stated version of (1).

## 2. A switch at fixed complementary pieces

Let $`a,c`$ be positive integers with $`(a,c)=1`$; these local letters are unrelated to the grouped sieve orders. Put

~~~math
 z=ac,\quad S=cX,\quad V=N/(aR),\qquad
 cXT\asymp N,\quad X\le T,\quad R,T,X,V\ge N^\xi
~~~
for fixed small $`\xi>0`$. Use three smooth weights $`W_1(x/X),W_2(t/T),W_3(v/R)`$ on fixed compact positive dyadic intervals, with scaled derivatives of each fixed order bounded by fixed log powers. Require $`cxt<N`$ throughout their support. Write $`s=cx`$. Then for $`z\le \sqrt N`$ we have

~~~math
 \begin{split}
 &\sum_{\substack{x,t,v\ge1\\(s,av)=1}}
 W_1(x/X)W_2(t/T)W_3(v/R)
 \left(1_{av\mid N-st}-\frac{1_{(t,av)=1}}{\varphi(av)}\right)\\
 &\qquad \ll \frac{N^{1+o(1)}}{ac}
       \left(\sqrt{(N,z)}\sqrt{\frac{z}{\sqrt N}}+
                     (N,z) N^{-\xi}\right).                         \tag{4}
 \end{split}
~~~
In particular this is a power saving for $`ac\le N^{1/2-\kappa}`$ and $`(N,ac)\le N^{\min(\kappa,\xi)/4}`$, with fixed positive $`\kappa,\xi`$. The **only** unit condition common to the true sum and the principal model is $`(s,av)=1`$. In particular there is **no** assumption here of a separate factor $`1_{(v,N)=1}`$ or $`1_{(x,N)=1}`$ that could obstruct completion.

### Two-dimensional completion and exact main comparison

The congruence term is $`a v y=N-st`$ for a positive integer y. Fix x with $`(s,a)=1`$, and substitute $`t=(N-avy)/s`$ in its smooth weight. We require $`(v,s)=1`$ and

~~~math
                   y\equiv N\overline{av}\pmod s .
~~~
The y variable need not be a unit. The function

~~~math
       \Phi_x(v,y)=W_3(v/R) W_2\big((N-avy)/(sT)\big)
~~~
is smooth on scales $`R,V`$, extending to all real y (its support is positive). Its scaled derivatives, also in $`x/X`$, cost fixed log powers. Poisson summation in both variables gives

~~~math
 \frac1{s^2}\sum_{h,k\in\mathbb Z}
          \widehat\Phi_x(k/s,h/s)\,S_K(k,N h\bar a;s),              \tag{5}
~~~
where $`S_K(m,n;s)=\sum_{w\bmod s}^*e((mw+n\bar w)/s)`$. For $`(h,k)=(0,0)`$ use $`dy=s\,dt/(av)`$ in absolute value, obtaining

~~~math
           \frac{\varphi(s)}{a s}
                 \int W_2(t/T)\,dt\int W_3(v/R)\frac{dv}{v}.        \tag{6}
~~~
For the principal model in (4) first sum t over units modulo $`av`$ by inclusion-exclusion. This replaces its sum divided by $`\varphi(av)`$ by the t integral divided by $`av`$, with error $`N^{o(1)}/(av)`$ per v. Then average $`1_{(v,s)=1}W_3(v/R)/v`$ by the same argument, obtaining the v integral times $`\varphi(s)/s`$, with error $`N^{o(1)}/R`$. Thus the two main terms agree up to relative-scale $`O(N^{o(1)}(1/T+1/R))`$, independent of the number of periods.

For any arbitrarily small fixed $`\varepsilon>0`$ restrict $`|h|\le N^\varepsilon H_*`$, $`|k|\le N^\varepsilon K_*`$, where $`H_*=S/V,\ K_*=S/R`$. Smoothness pays any power for the tails. If $`k=0,h\ne0`$ use the Ramanujan sum bound

~~~math
 \sum_{1\le h\le H_1}|c_s(Nh)|\le H_1 \sum_{j\mid s}(N,j)
                  \le H_1\tau(s)(N,s).
~~~
In fact $`|c_s(Nh)|\le\sum_{j\mid s,\ j\mid Nh}j`$, and the count is at most $`H_1(N,j)/j`$. For $`h=0,k\ne0`$ use the same estimate with multiplier 1. Because $`\sum_{x\asymp X}(N,cx)\ll (N,c)X N^{o(1)}`$, these two terms after summing x cost, relative to $`N/(ac)\asymp XRV/S`$,

~~~math
                \ll N^{\varepsilon+o(1)}
                   \left(\frac{(N,c)}{V}+\frac1R\right).
~~~
This includes the case of a frequency interval too short to contain a nonzero integer.

### The nonzero pair

For $`|h|\asymp H,\ |k|\asymp K`$ nonzero fix the signs; negate both if necessary so h is positive. By symmetry use $`S_K(Nh\bar a,k;s)`$ in (5). Apply [Drappeau Lemmas 4.3 and 4.5](https://arxiv.org/pdf/1504.05549#page=10) at level $`z=ac`$, trivial character, with cusps $`\infty,1/c`$. The moduli are precisely $`s\sqrt a=cx\sqrt a`$ with $`(x,a)=1`$. The positive-index or opposite-sign Kuznetsov formula applies. For the scaling, instead of the matrix in Lemma 4.3 one may use

~~~math
 W_a=\frac1{\sqrt a}
       \begin{pmatrix}a&b\\ ca&a d\end{pmatrix},\qquad a d-c b=1.
~~~
It differs by a translation on the right by $`b/a`$; the possible phase in the Kloosterman sum depends only on k and on the fixed $`a,c`$, not on x or h. It is absorbed into the k coefficient. The scaling $`W_a`$ is an exact-divisor Atkin–Lehner normalizer. The case $`a=1`$ includes equivalent cusps. There is no diagonal equality $`Nh=|k|`$ here, since $`K_*N^\varepsilon<N`$ for $`\varepsilon`$ small.

For detail on the weights, normalize by $`RV/S^2`$ in (5). To introduce the trace denominator extract an additional $`S\sqrt a`$ and insert $`s/S`$ into the smooth factor. At Bessel argument

~~~math
       y_0=\frac{4\pi\sqrt{N|hk|}}{s\sqrt a}
              \asymp \left(\frac{HK}{H_*K_*}\right)^{1/2},
       \qquad H_*K_*=\frac{S^2 a}{N}\asymp z\,X/T\ll z,
~~~
replace $`s/S`$ by this formula in terms of $`y_0,h/H,k/K`$. Separate $`h/H,k/K`$ by Fourier expansion in their logarithms, leaving a smooth test of $`y_0`$ on the displayed scale. For every fixed number of derivatives the cost is a fixed log power: the normalized transform of $`\Phi_x`$ and all its scaled derivatives decay faster than every fixed power in $`|h|/H_*+|k|/K_*`$, by integration by parts before separation. The Fourier coefficients can be taken summable for each required derivative by two extra derivatives in each logarithm and fixed smooth cutoffs on the dyads.

Write $`\mathscr Y=(H_*K_* /(HK))^{1/2}`$. The transform estimates in [Lichtman §8](https://arxiv.org/pdf/2309.08522#page=33), as in H4 §4, allow a factor
$`N^{O(\varepsilon)+o(1)}(1+\mathscr Y^{7/32})`$
times the unit-height version of (1): the exceptional factor uses $`|\Im t_\pi|\le7/64`$; the ordinary spectra through height $`N^{3\varepsilon}`$ have only logarithmic transform growth and a polynomial height cost; above that height the dyadic bounds $`T'^{-5/2}+\mathscr Y^{-1}T'^{-3}`$ sum against $`T'^2`$ since $`\mathscr Y^{-1}\ll N^\varepsilon`$. Holomorphic high orders decay rapidly. By $`HK\ll N^{2\varepsilon}z`$ and $`z\le\sqrt N`$, both versions of (1) are bounded by

~~~math
        N^{O(\varepsilon)+o(1)}\sqrt{(N,z)}
        \left(\frac{\sqrt N}{z}\right)^{1/2}\sqrt{HK}.
~~~
The factor $`(1+\mathscr Y^{7/32})\sqrt{HK}`$ is $`\ll N^{O(\varepsilon)}\sqrt{H_*K_*}`$ even on the shortest dyads. Restoring the trace and Poisson factors, the ratio to $`N/(ac)`$ is therefore at most

~~~math
 N^{O(\varepsilon)+o(1)}
 \frac{\sqrt a}{X}\sqrt{H_*K_*}\,
       \sqrt{(N,z)}\left(\frac{\sqrt N}z\right)^{1/2}
   =N^{O(\varepsilon)+o(1)}\sqrt{(N,z)}
                        \left(\frac z{\sqrt N}\right)^{1/2}.
~~~
Here $`\sqrt{aH_*K_*}/X=ac/\sqrt N`$ exactly. Take $`\varepsilon`$ arbitrarily small. This proves (4).
