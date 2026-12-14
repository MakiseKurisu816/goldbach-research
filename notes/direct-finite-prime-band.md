# A finite conductor band for the true binary prime correlation

**Scope.** This is a conditional reduction for each individual sufficiently large even $`N`$. It does **not** show that the remaining statistic has the required sign. The coefficients are actual prime indicators with a fixed smooth weight; no factor labels or auxiliary truncation of a Möbius sum occur here.

**Conditional input.** We use the following two analytic statements: RH for the ordinary zeta function and GRH for primitive Dirichlet characters. For the specified external formal input see [OpenAI, family 384, scope and comparator](https://github.com/openai/math/blob/0a7d702ba75d/lean/docs/384.md) and [Sutherland's verification report, theorem statements](https://math.mit.edu/~drew/erh/), source commit `0a7d702ba75d`, Lean 4.34.1, Mathlib `d13f23b7`. The relevant named statements there are `OAI.NumberTheory.ExtendedRiemannHypothesis.riemannHypothesis` and `OAI.NumberTheory.GRH.generalized_riemann_hypothesis`: nontrivial zeros have real part $`1/2`$, in the latter case for every primitive character. The verification report checks the challenge statements, not every natural-language claim in the associated papers. Equivalently the argument below may be read conditional on precisely the two analytic statements just given. No prime-tuple hypothesis, zero-spacing bound, or distribution conjecture about composite moduli is assumed.

## 1. Statement

Let $`e(x)=e^{2\pi i x},\ L=\log N,\ l=\log L`$. Fix $`f\in C_c^\infty((.26,.74))`$, real, nonnegative, not identically zero, $`f(y)=f(1-y)`$. Write

~~~math
 I=\int f(y)^2\,dy,\quad A(\alpha)=\sum_{p\ {\rm prime}} f(p/N)e(p\alpha),\qquad
 g(N)=\sum_{p+p'=N} f(p/N)f(p'/N)
~~~
with ordered primes. Define

~~~math
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                     \prod_{p\nmid N}(1-1/(p-1)^2),
 \qquad B_N=\mathfrak S(N)N\int_{\operatorname{supp}f}
    \frac{f(y)^2\,dy}{\log(Ny)\log(N(1-y))}.
~~~
Fix $`D\ge4,\ 0<\epsilon<1/2`$ and take

~~~math
 K=100(D+10),\qquad J=100(K+D+10),\qquad
 \sqrt N\,L^K\le P\le N^{1-\epsilon},\qquad Q=N/P,\quad R=P/L^{K/2}.
~~~
These estimates are uniform over P, not a sum of gains over different P.

Take a fixed nonnegative $`\theta\in C_c^\infty((.7,.9))`$ of integral 1. With $`w_1(x)=x(1-x)_+`$ on $`x\ge0`$, set

~~~math
 w(x)=\int\theta(v)\{w_1(x/v)-w_1(2x/v)\}\,dv,\qquad
 W(x)=\sum_{j\ge1}w(jx)/j,\qquad V=\sum_{u\ge1}w(u/P),\qquad
 \lambda_q=W(q/P)/(Vq).
~~~
In particular the weights $`\lambda_q`$ are **nonnegative**, supported on $`q<P`$, and $`O_\theta(P^{-2})`$.

For Dirichlet characters $`\xi\bmod q`$ write $`d_\xi`$ for the conductor,
$`\tau_q(\xi)=\sum_{b\bmod q}^{*}\xi(b)e(b/q)`$ for the Gauss sum, and $`X(\xi)=\sum_p f(p/N)\xi(p)`$. A star indicates a sum over units. Put

~~~math
 U_q(a)=\frac1{\varphi(q)}
      \sum_{\substack{\xi\bmod q\\ d_\xi>q/L^J}}
             \tau_q(\bar\xi) X(\xi)\xi(a),\qquad
 Z_q(a)= e(-Na/(2q))U_q(a).
~~~
The phase of $`Z_q`$ is well-defined modulo q because N is even. Form the finite, nonnegative sums

~~~math
 E=\sum_{R<q\le P}\lambda_q\sum_{a\bmod q}^{*}|Z_q(a)|^2,\qquad
 Y=\sum_{R<q\le P}\lambda_q\sum_{a\bmod q}^{*}(\Im Z_q(a))^2.
~~~
We prove

~~~math
 \boxed{ g(N)=B_N+E-2Y+O_{D,\epsilon,f,\theta}(N L^{-D}). }                     \tag{1}
~~~
Furthermore

~~~math
 E=N\int_{\operatorname{supp}f}
    f(y)^2\left(\frac1{\log(Ny)}-\frac{\log Q}{\log^2(Ny)}\right)dy
       +O_{D,\epsilon,f,\theta}(N/L^2)
   =\frac{N I\,\log P}{L^2}+O_{D,\epsilon,f,\theta}(N/L^2).                       \tag{2}
~~~
For the signed term $`E-2Y`$ alone a third high-conductor restriction is possible (§6). No restriction here is claimed to be necessary for the *existence* of a prime representation; the proved statement is that discarded terms collectively cost only the displayed error.

In particular, for fixed $`0<\rho<1`$, a sufficient condition for a representation (indeed for $`g(N)\gg_{\rho,f}\mathfrak S(N)N/L^2`$) is

~~~math
                 Y/E\le \tfrac12+(1-\rho)\mathfrak S(N)/(2\log P).              \tag{3}
~~~
Conversely, $`g(N)=0`$ requires

~~~math
     Y/E=\tfrac12+B_N/(2E)+O_{D,\epsilon,f,\theta}(L^{1-D}).
~~~
These follow because $`B_N=\mathfrak S(N)NI/L^2(1+O_f(1/L))`$ and
$`\mathfrak S(N)\gg1`$ for even N. Zero weighted count need not mean zero unweighted count. Neither (3) nor its violation is proved.

## 2. A signed divisor identity with a nonnegative finite part

The smooth function w is zero for $`x\ge.9`$, is $`-c_1 x+c_2 x^2`$ near 0 with $`c_1,c_2>0`$, and satisfies

~~~math
 I_0:=\int_0^\infty w(x)\,dx=\tfrac1{12}\int v\theta(v)\,dv>0,\qquad
 \int_0^\infty w(x)\,dx/x=0,\qquad V=P I_0+O_\theta(1).
~~~
For $`z>0`$,

~~~math
 W_1(z)=\sum_{j\ge1}w_1(jz)/j=mz-m(m+1)z^2/2,\quad m=\lfloor1/z\rfloor.
~~~
This function extends continuously at 0 by $`1/2`$. Its derivative is between $`-1`$ and 0 on each interval $`(1/(m+1),1/m)`$. Hence averaging $`W_1(z/v)-W_1(2z/v)`$ gives $`0\le W(z)\ll_\theta z`$, establishing the claimed bounds for $`\lambda_q`$.

Let $`c_q(k)=\sum_{a\bmod q}^*e(ak/q)`$ and

~~~math
 G(y)=-\sum_{j\ge1} w(|y|/j)/j .
~~~
For every integer k,

~~~math
 \mathbf1_{k=0}=\sum_{q\ge1}\frac{c_q(k)}{Vq}
         \big\{ W(q/P)+G(k/(Pq))\big\}.                                         \tag{4}
~~~
Indeed sum $`[w(u/P)-w(|k|/(uP))]/V`$ over positive divisors $`u\mid k`$, using all positive u for $`k=0`$; the two terms cancel by complement when $`k\ne0`$. Insert
$`\mathbf1_{u\mid k}=u^{-1}\sum_{q\mid u}c_q(k)`$ **before** regrouping. For nonzero k the regrouped second series converges absolutely even with absolute values on w, since $`w(x)\ll x,\ |c_q(k)|\le(q,k)`$. For $`0<|k|\le N`$ its tail $`q>N^5`$ is

~~~math
 \ll |k|P^{-2}\sum_{q>N^5}(q,k)/q^2\ll |k|P^{-2}\tau(|k|)N^{-5}
~~~
by summing over divisors of k; $`\tau(m)`$ on integers denotes the divisor function. For $`k=0`$ it is zero. Thus truncation there costs $`O(N^{-2})`$ after all pairs. It is not necessary to claim absolute convergence of the ungrouped series of additive frequencies.

We record the regularity of G. At zero it is $`c_1\zeta(2)|y|-c_2\zeta(3)y^2`$ locally. At infinity G and all derivatives decay faster than any inverse power: for $`y>0`$ write it as
$`-y^{-1}\sum_{j\in\mathbb Z} h(j/y)`$, where $`h(s)=w(1/s)/s`$ for $`s>0`$, zero otherwise. All derivatives of h are integrable, $`h^{(a)}(s)=O_a(s^{-2-a})`$ at infinity, and $`\int h=0`$. Poisson summation applies also after Euler derivatives $`y\partial_y`$, which replace h by $`-(1+s\partial_s)h`$ with the same properties. Moreover

~~~math
 \int_0^T G(y)\,dy=-\int_0^\infty w(s)\lfloor T/s\rfloor\,ds
                 =\int_0^\infty w(s)\{T/s\}\,ds\longrightarrow I_0/2 .
~~~
For the limit use $`s\mapsto 1/s`$ and average the periodic sawtooth against an integrable density (first approximate by step functions on compact intervals). Thus with $`\widehat G(t)=\int G(y)e(-ty)\,dy`$,

~~~math
 \widehat G(0)=I_0,\quad \widehat G(t)=I_0+O_\theta(|t|),\qquad
 |\widehat G(t)|\ll_\theta(1+t^2)^{-1}.                                         \tag{5}
~~~
The last bound allows the derivative jump at zero.

## 3. Single character and all reduced numerators

Put

~~~math
 J_0(t)=N\int_{\operatorname{supp}f} \frac{f(y)e(ty)}{\log(Ny)}\,dy,
 \qquad J_0(t)\ll_{b,f} (N/L)(1+|t|)^{-b}\quad (b\ge0).
~~~
For $`q\le N^5,\ |t|\le N^{15}`$, and every character modulo q,

~~~math
 \sum_p f(p/N)\xi(p)e(tp/N)
 =\mathbf1_{\xi\ {\rm principal}}J_0(t)
          +O_f(\sqrt{N(1+|t|)}\,L^5).                                         \tag{6}
~~~
Here is the analytic input in detail. On $`\Re s=1/2+1/L`$,

~~~math
 |L'/L(s,\xi)|\ll L\log(2q(2+|\Im s|)).
~~~
For a primitive character this follows by differencing the Hadamard logarithmic derivative at s and $`2+i\Im s`$. In the completed product the real part of the constant cancels the real parts of the reciprocal-zero convergence terms by the functional equation. At $`2+i\Im s`$ the real-part sum over nontrivial zeros is consequently $`O(\log(2q(2+|\Im s|)))`$ by the absolutely convergent Euler product and the gamma factor, bounding the sum of $`1/(1+|\Im s-\Im\rho|^2)`$. On differencing, each term costs at most $`O(L)`$ times that summand under the stated zero condition. The zeta pole and the trivial completion factors are harmless on this line. For induced characters the removed Euler factors cost $`O(\log(2q))`$. The same bound holds on the horizontal contour segments to $`\Re s=2`$ at height at least 2.

Use Mellin inversion on $`-L'/L`$ with test function $`F_t(y)=f(y)e(ty)/\log(Ny)`$, and shift from 2 to $`1/2+1/L`$; the pole term is exactly the one in (6). For $`\sigma=1/2+1/L,\ T=1+|t|`$, Plancherel in $`\log y`$, applied to $`y^\sigma F_t(y)`$ and its logarithmic derivative, gives

~~~math
 \int_\mathbb R (1+u^2/T^2)|\widetilde F_t(\sigma+iu)|^2du\ll_f L^{-2}.
~~~
The complementary weighted integral of $`\log^2(2q(2+|u|))/(1+u^2/T^2)`$ is $`O(TL^2)`$. Cauchy and smoothness justify the shift and give the asserted error with room. Prime powers of exponent at least two cost $`O_f(\sqrt N L)`$, proving (6).

Gauss expansion on units and character orthogonality imply

~~~math
 \sum_{a\bmod q}^{*}
 \left|A(a/q+t/N)-\frac{\mu(q)}{\varphi(q)}J_0(t)\right|^2
     \ll_f q N(1+|t|)L^{10}.                                                     \tag{7}
~~~
Indeed $`e(ap/q)=\varphi(q)^{-1}\sum_\xi \tau_q(\bar\xi)\xi(a)\xi(p)`$ for $`(ap,q)=1`$ and $`\sum_\xi|\tau_q(\xi)|^2=\varphi(q)^2`$. Primes dividing $`q\le N^5`$ in the actual window are only $`O(1)`$ in number. In the entire finite W part, $`q\le P<.26N`$ eventually, so there are no such exceptions.

## 4. The infinite G part, including the diagonal normalization

Use (4) in the two sums over primes $`p,p'`$ with weights $`f(p/N)f(p'/N)`$, arguments
$`k=p+\nu p'-N_\nu,\ \nu=\pm1,\ N_+=N,\ N_-=0`$. Both have $`|k|\le N`$. Denote the contributions from G by $`D_\nu`$. They are, to $`O(N^{-2})`$,

~~~math
 \sum_{q\le N^5}\sum_{a\bmod q}^{*}\int_{\mathbb R}
 H_q(t)e(-N_\nu(a/q+t/N))
 A(a/q+t/N)A(\nu(a/q+t/N))\,dt,                                                  \tag{8}
~~~
where for a fixed smooth compactly supported $`\omega=1`$ on $`[-1,1]`$, supported in $`(-2,2)`$,

~~~math
 H_q(t)=
 \begin{cases}
 (P/(VN))\widehat G(tq/Q),&q\le Q,\\
 (Vq)^{-1}\widehat{\omega(\cdot)G((\cdot)Q/q)}(t),&q>Q .
 \end{cases}
~~~
This follows by Fourier inversion in $`k/N`$; the extra cutoff is identically 1 on all physical pairs, also at zero. Uniformly

~~~math
 |H_q(t)|\ll
 \begin{cases}
 N^{-1}(1+|t|q/Q)^{-2},&q\le Q,\\
 Q/(P q^2(1+t^2)),&q>Q .
 \end{cases}                                                                     \tag{9}
~~~
For the second line the compactly supported function has supremum norm and total variation of its first derivative $`O(Q/q)`$, including the cusp. Even the trivial bound $`A\ll_f N`$ makes the $`|t|>N^{15}`$ portions negligible, since
$`Q^2/N=Q/P`$ and the summed tail of $`\sum_{q\le N^5}q|H_q|`$ integrates to $`O((Q/P)LN^{-15})`$.

Replace the two A factors in (8) by $`\mu(q)J_0(\pm t)/\varphi(q)`$, using $`t,\nu t`$ respectively. The squared norm of either error with measure $`|H_q(t)|dt`$ summed over q and a on the truncated range is at most

~~~math
 \begin{split}
 &\ll L^{10}\sum_{q\le Q}q\int_0^{N^{15}}
             (1+t)(1+tq/Q)^{-2}dt
   +N L^{10}(Q/P)\sum_{Q<q\le N^5}q^{-1}
          \int_0^{N^{15}}\frac{1+t}{1+t^2}\,dt\\
 &\ll Q^2 L^{12}\le N L^{12-2K}.
 \end{split}                                                                      \tag{10}
~~~
The squared norm of either principal factor is $`O_f(N/L)`$: use
$`\sum_{q\le Q}\mu^2(q)/\varphi(q)=\log Q+O(1)`$ and
$`\sum_{q>Q}\mu^2(q)/(q^2\varphi(q))\ll Q^{-2}`$.
For clarity, the first estimate follows by convolving $`1/n`$ with coefficients of the Euler product
$`\prod_p(1+(p^{-s}-p^{-2s})/(p(p-1)))`$, which has absolute convergence with a log moment at zero and value 1 there. Partial summation (or dyadic differences) gives the second estimate and $`\sum_{q\le Q}q\mu^2(q)/\varphi(q)\ll Q`$. Cauchy thus costs $`O(N L^{6-K})`$ for all replacements. The principal factors can now be integrated on the full real line by rapid decay.

After summing the principal factors over a the multiplier is $`c_q(N_\nu)\mu^2(q)/\varphi(q)^2`$. For the plus sign, the part with $`q>Q`$ is

~~~math
 \ll N^2 L^{-2}(Q/P)
              \sum_{Q<q\le N^5}\frac{(q,N)}{q^2\varphi(q)^2}
       \ll \frac{N^{1+o(1)}}Q .
~~~
Here and below one may use $`\varphi(q)\gg q/\log(2q)`$ and, for $`a>1`$,
$`\sum_{q>Q}(q,N)/q^a\ll_a \tau(N)Q^{1-a}`$ by grouping divisors of N. For the minus sign $`c_q(0)=\varphi(q)`$, and the high part costs $`O(N/L^2)`$ as $`PQ=N`$.

On $`q\le Q`$, use

~~~math
       (P/V)\widehat G(tq/Q)=1+O_\theta(P^{-1}+|t|q/Q)
~~~
by (5). For the plus sign the cost is $`\ll N^{1+o(1)}/Q`$, since
$`\sum_{q\le Q}(q,N)/q\le\tau(N)(1+\log Q)`$ and $`P\ge Q`$. Extending the arithmetic sum to infinity costs the same, by dyadic summation; the resulting absolutely convergent series is $`\mathfrak S(N)`$ by the prime Euler factors. For the minus sign the cost is $`O(N/L^2)`$, including the top of the q range by the estimate for $`\sum q\mu^2(q)/\varphi(q)`$ and the integrability of $`|t||J_0(t)|^2`$. Its arithmetic factor stays $`\log Q+O(1)`$. Since $`Q\ge N^\epsilon`$, Fourier inversion gives

~~~math
 D_+=B_N+O(N L^{-D}),\qquad
 D_-=(\log Q)N\int_{\operatorname{supp}f}\frac{f(y)^2}{\log^2(Ny)}\,dy
        +O(N/L^2).                                                                \tag{11}
~~~
There is no sign assertion about the separate G summands.

## 5. The finite W part

The W contributions to (4) are exactly

~~~math
 \sum_{q\le P}\lambda_q\sum_{a\bmod q}^{*}
            e(-N_\nu a/q)\, A(a/q)A(\nu a/q).
~~~
Use the norm squared $`\sum_{q\le P}\lambda_q\sum_{a\bmod q}^{*}|\cdot|^2`$. By the classical additive large sieve at spacing $`P^{-2}`$ the squared norm of A is

~~~math
 \ll_\theta P^{-2}(P^2+N)\sum_p f(p/N)^2\ll_{f,\theta} N/L.
~~~
Alternatively the same bound follows directly for the minus sign by subtracting (11) from $`\sum_p f(p/N)^2`$. At every q here the exact principal-character projection is $`\mu(q) A(0)/\varphi(q)`$. Its squared norm over all q is

~~~math
 \ll N^2 L^{-2}P^{-2}\log(2P)\ll N L^{-1-2K}.
~~~
In the nonprincipal projection, the q range $`q\le R`$ has squared norm $`O(N L^{10}(R/P)^2)=O(N L^{10-K})`$ by (6) and Gauss orthogonality. For $`q>R`$, the nonprincipal characters of conductor $`d\le q/L^J`$ have total squared norm

~~~math
 \ll \frac{N L^{10}}{P^2}\sum_{q\le P}\frac1{\varphi(q)}
      \sum_{\substack{d\mid q\\d\le q/L^J}} d\varphi(d)
 \ll N L^{10-J}.                                                                  \tag{12}
~~~
Indeed there are at most $`\varphi(d)`$ induced characters of conductor d and $`|\tau_q(\xi)|\le\sqrt d`$ (the induced Gauss sum vanishes unless $`q/d`$ is squarefree and coprime to d; otherwise its absolute value is $`\sqrt d`$). For the last bound use $`d\le q/L^J`$ and $`\sum_{d\mid q}\varphi(d)=q`$.

The orthogonal projection $`A(a/q)\mapsto \mathbf1_{q>R}U_q(a)`$ therefore costs $`O(N L^{-D})`$ in either bilinear expression by Cauchy, and on the diagonal the mixed terms are exactly zero. Moreover $`U_q(-a)=\overline{U_q(a)}`$ by conjugation (or projection of a real-coefficient Fourier sum). Thus the finite contributions are $`E-2Y`$ and E respectively, up to this error. Using (11) and
$`\sum_p f(p/N)^2=N\int f(y)^2/\log(Ny)\,dy+O_f(\sqrt N\,L^5)`$ by (6) for $`f^2`$ proves (1) and (2).

## 6. A third conductor cut in the signed expression only

In the expansion of the signed term into character pairs, write $`g_q=(q,N),\ r=q/g_q,\ N'=N/g_q`$. For $`\chi\bmod q`$ set
$`\mathcal T_q(\chi)=\sum_{a\bmod q}^{*}\chi(a)e(-Na/q)`$. Then

~~~math
 E-2Y=
 \sum_{\substack{R<q\le P\\g_q\le\exp(Jl^2)}}\frac{\lambda_q}{\varphi(q)^2}
 \sum_{\substack{\xi,\xi'\bmod q\\d_\xi,d_{\xi'}>q/L^J\\
             d_{\xi\xi'}\mid r,\quad d_{\xi\xi'}>r/L^J}}
   \tau_q(\bar\xi)\tau_q(\bar\xi')X(\xi)X(\xi')
           \mathcal T_q(\xi\xi')+O(N L^{-D}).                                     \tag{13}
~~~
This cut is a statement on the total signed sum, not a bound on the sum of the absolute values of its individual character-pair terms.

First $`\sum_a^*|U_q(a)|^2\ll qNL^{10}`$ by (6). For $`M=\exp(Jl^2)`$,

~~~math
  P^{-2}\sum_{\substack{q\le P\\(q,N)>M}}q
   \ll\sum_{\substack{d\mid N\\d>M}}\frac1d
   \le L^{-J}\prod_{p\mid N}(1-p^{-1+1/l})^{-1}\ll L^{-J}l^{O(1)} .
~~~
For the final product, primes at most L have $`p^{1/l}\le e`$; larger primes contribute a bounded total to its logarithm since there are at most $`L/l`$ of them. This removes all large $`g_q`$.

On the group of units modulo q the function $`a\mapsto e(-Na/q)=e(-N'a/r)`$ is pulled back from the units modulo r. The unit reduction is surjective with all fibres of equal size. Thus only products of conductor dividing r can contribute. Project the latter phase on the r-group onto characters pulled back from $`d\mid r`$. Its value at a is the mean of $`e(-N'b/r)`$ over units $`b\equiv a\bmod d`$. If $`(d,r/d)>1`$, one prime-power component has a strictly positive prescribed exponent below its full exponent, so summing its free lifts gives zero, since $`(N',r)=1`$. Otherwise the CRT gives exactly

~~~math
     \frac{\mu(r/d)}{\varphi(r/d)}
                  e\big(-N'\overline{(r/d)}\,a/d\big),
~~~
with the exponential 1 if $`d=1`$. To project onto *exact* conductor $`s\mid r`$, apply Möbius inversion over $`d\mid s`$. Summing these projections over $`s\le r/L^J`$ gives sup norm
$`\ll L^{1-J}\tau(r)^2`$, because $`r/d\ge L^J`$ in each contributing term. Orthogonality pairs this projection with precisely the low product conductors in $`U_q(a)^2`$; inversion of a character preserves conductor. Hence their signed sum costs

~~~math
 \ll N L^{11-J}P^{-2}\sum_{q\le P}q\,\tau(q)^2
       \ll N L^{14-J}
~~~
using $`\tau(q)^2\le\tau_4(q)`$, proving (13).

The three cuts leave two individual prime character sums and their product phase at high relative conductors. They do not bound the residual from below. In particular the positive trace (2) is of size $`N/L`$; the permitted negative bias in its real-minus-imaginary splitting is only of size $`\mathfrak S(N)N/L^2`$. A trace bound or a separate absolute bound on both parts loses this distinction.
