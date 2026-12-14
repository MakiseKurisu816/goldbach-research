# Two fixed roughness gates on the same reflected rows

This continues the [one-ended rough estimate](marked-rough-least.md), denoted **Rough**, and the [square-root fold](marked-square-root-fold.md), denoted **Fold**. All original weights $`w_{\sqrt n}(n),W(m)=w_D(m)^2,\ F(m)=\lambda(m)W(m)X(m)`$, the interval J, the set $`\mathcal J`$ of squarefree unit rows $`n\in J`$, and $`S=\mathfrak S(N)N/L^2`$ are retained. In particular $`L=\log N,\ \ell=\log L,\ D=N^{1/4}L^{-A/2},\ A\ge10^6`$ is fixed and $`0\le X\le377`$. This is a truncation and a reduction to finite prime-factor configurations, **not** an independence assertion about the two endpoints.

## 1. Statement

Let $`0<\epsilon\le.01`$ be fixed. Define

~~~math
 \mathcal T_\epsilon(N)=
   \sum_{\substack{n+m=N,\ n\in\mathcal J,\ \Omega(n)\ {\rm even}\\
          \mu^2(m)=1,\quad P^-(n),P^-(m)>N^\epsilon}}
                     w_{\sqrt n}(n)\,\lambda(m) W(m)X(m).
~~~
With $`[P,F]=\sum_{p\in J,\ p\ \mathrm{prime}}F(N-p)`$, we prove

~~~math
  \boxed{\displaystyle
       \limsup_{\substack{N\to\infty\\2\mid N}}
        \frac{|[P,F]+\mathcal T_\epsilon(N)|}{S}
                              \ll_A \epsilon^{.0155}.}                \tag{1}
~~~
The implied constant is independent of $`\epsilon`$. The order of limits is fixed $`\epsilon`$, then $`N\to\infty`$, then $`\epsilon\downarrow0`$. The original parity problem for this marker is therefore equivalent to vanishing, in that order of limits, of the normalized signed residual. No such vanishing is proved here.

The estimates needed for the truncation are as follows. For each fixed $`0<\eta\le1/20`$, on the **actual composite n** with $`P^-(n)>N^\eta`$,

~~~math
  \limsup_{\substack{N\to\infty\\2\mid N}}
  \frac1S \sum_{\substack{n\in\mathcal J,\ n\ {\rm composite}\\P^-(n)>N^\eta}}
                       W(N-n)\,w_{\sqrt n}(n)^2\ll_A 1,              \tag{2}
~~~
uniformly in $`\eta`$. For the other endpoint, for every fixed
$`0<\epsilon\le.01,\ 0<\eta\le1/20`$, put $`D_\eta=N^\eta`$. Then

~~~math
 \sum_{\substack{p\le N^\epsilon,\ p\ {\rm prime}\\p\nmid N}}
       \ \sum_{\substack{n+m=N,\ n\in J\\p\mid m}}
               w_{D_\eta}(n)^2\,W(m)
                       =(16\epsilon/\eta+o_{A,\epsilon,\eta}(1))S.   \tag{3}
~~~
The p sum counts multiplicities; it is used only as an upper bound for the union. This is an auxiliary positive majorant, not a replacement of W in the residual. We estimate neither $`X(m)`$ nor its correlation with $`p\mid m`$ by a product of means: it is simply bounded by 377 after taking absolute values. Moreover these p are all $`<N^{.034}`$ for large N and so are distinct from both marker slots. If $`n\in\mathcal J`$, then $`(m,N)=1`$, justifying $`p\nmid N`$ for the deletion. In the positive majorant itself the coprimality of n may be dropped.

## 2. A true second moment without an exponential loss in $`\eta`$

For each composite n in (2), take $`p=P^-(n)`$, $`t=n/p`$. Thus $`N^\eta<p\le\sqrt N,\ P^-(t)>p`$, and t is squarefree. For large N all these p exceed $`\exp(L^{.005})`$. The second-moment line of Rough (3), in its notation, holds also for

~~~math
                 2\le R=L/\log p<20.
~~~
Indeed t then has at most 20 prime factors, and $`|A_{Z_\sigma}(t)|\le2^{20}`$. The reciprocal mass of all admissible t in any dyad $`T<t\le2T,\ pt\in J`$ is $`O(1/\log p)`$ by Rough (4) with $`z=1`$, since the log-base-p interval has length at most $`\log2/\log p`$, the density is bounded, and $`t>1`$ excludes the zero atom. The approximation error there is negligible uniformly. Thus for $`0\le\sigma\le1/2`$ and all these p,

~~~math
       \sum_{t:\ pt\in J,\ \mu^2(t)=1,\ P^-(t)>p}
           |A_{p^{\sigma-1/2}\sqrt t}(t)|^2\ll \frac{N}{p\log p}.
                                                                         \tag{4}
~~~
For $`R\ge20`$ this is exactly the second estimate of Rough summed over dyads.

Apply the progression transfer of Rough §4 to the same nonnegative $`B_2`$ in each p dyad, **including** its factor $`\log p`$. The larger allowed endpoint $`P\le\sqrt N`$ in that proof changes only the size of the mixed large-sieve term $`\sqrt{NP}`$, still at most $`N^{.75}`$. The prime Siegel–Walfisz argument, bounds on the number of p steps for fixed t, unit main coefficient and other conductor estimates are unchanged; the cutoff $`N^\eta<p\le\sqrt N`$ is just an interval. Thus for every such dyad $`P<p\le2P`$, uniformly in $`\sigma`$,

~~~math
    \sum_{n} W(N-n) B_2(n)
         \ll \frac{\mathfrak S(N)}L
                     N\sum_{p\ {\rm in\ dyad}}\frac1p + O(NL^{-10}),
~~~
where p stays in the allowed range. By (2) of Rough and Cauchy in the integral, the contribution to (2) before normalization is bounded by multiplying this last expression by $`O(\log(2P)/L^2)`$ and integrating in $`\sigma`$. One factor of $`\log p`$ is already inside $`B_2`$, and the denominator is $`\log^2 n\asymp L^2`$. Summing the dyads gives (2) by $`\sum_{p\le\sqrt N}(\log p)/p\ll L`$. No growth depending on the maximum rank $`1/\eta`$ occurs.

## 3. The exact local factor in the small-p majorant

Fix a prime $`p\le N^\epsilon,\ p\nmid N`$, necessarily odd. Write $`m=p h,\ n=N-ph`$. Set $`Y=\log D,\ Z=\log D_\eta=\eta L`$, and $`D_i=D/p^i`$ for $`i=0,1`$. On the m side write

~~~math
 w_D(ph)=\frac1Y\sum_{i=0}^1(-1)^i
               \sum_{\substack{d\mid h\\(d,p)=1}}
                    \mu(d)\log(D_i/d)_+ .
~~~
This identity holds even at $`p\mid h`$. Since $`p\nmid n`$, the divisor slots of $`w_{D_\eta}(n)`$ also omit p. For each fixed pair of m slots $`i,j`$, put $`a=[d_1,d_2],\,b=[e_1,e_2]`$ for the two lcms on m and n, respectively. Then $`p\nmid ab`$. Counting h uses

~~~math
          h\equiv0\bmod a,\qquad
          h\equiv N\overline p_b\bmod b .
~~~
The density is $`1_{(a,b)\mid N}/[a,b]`$ in the h interval of length $`N(1-2L^{-8})/p`$. The discrepancy costs $`O(1)`$ per choice of the four slots, with each normalized log weight bounded by 1. Over p and both signs the total error is

~~~math
                      O(N^\epsilon D^2 D_\eta^2)
                              \ll N^{.5+.01+.10}=N^{.61}.            \tag{5}
~~~
In particular no distribution of primes in progressions is invoked here.

For precision, the normalized main density for $`i,j`$ **before** its sign is

~~~math
    \frac{1}{Y^2 Z^2}\left\{
           \mathfrak S(N)\frac{p}{p-2}
             \min(\log D_i,\log D_j)\, Z
                       + O_A(L\,\ell^{O(1)})\right\}.                \tag{6}
~~~
Here $`p/(p-2)`$, not merely the reciprocal of $`1-(p-1)^{-2}`$, accounts for the omitted p at both ends. To see this, use the two-pair Euler product of the [positive-square calculation, §4](positive-square-coefficients.md). At a prime $`q\ne p`$ the two excluded-root variables are $`0,N/p\bmod q`$, equal precisely for $`q\mid N`$. With local variables $`u,v,u',v'`$, put $`U=u+v-uv,\ V=u'+v'-u'v'`$. The resulting local factor is $`1-(U+V)/q+1_{q\mid N}UV/q`$. At $`q=p`$ the local factor is **one**; the old factor evaluated at the all-ones point was $`1-2/p`$, hence the displayed ratio after making the same two zeta-quotient divisions. The absolute coefficient bound with two log moments in that calculation remains uniform: the sole additionally omitted prime has cost $`O((1+\log^2 p)/p)=O(1)`$ beyond the identity, also for p small. All other exceptional primes are the divisors of N.

For unequal logarithms X and $`X'`$ the harmonic zeta-quotient pair calculation is, with convolution indices $`a_1,a_2`$,

~~~math
  \sum_{r\le\min(X/a_1,X'/a_2)}
       \frac{\Psi(X/(a_1r))\,\Psi(X'/(a_2r))}r
        =\min(\log X,\log X')+O(1+\log(a_1a_2)),
~~~
where $`\Psi(u)=\sum_{d\le u}\mu(d)\log(u/d)/d =1+O((1+\log u)^{-2})`$ for $`u\ge1`$.
Group r by logarithmic distance from the shorter endpoint, including the empty-sum case. This is just the computation of [the unequal-cutoff prime-window note, (12)](prime-parity-windows.md). Multiplying by the second equal-cutoff pair at $`D_\eta`$ and using the two log moments proves (6).

The signed sum of the four minima is exactly $`\log p`$, since $`Y-2(Y-\log p)+(Y-\log p)=\log p`$. Thus after the h length is inserted, the main term summed over p is

~~~math
    \frac{N(1-2L^{-8})\,\mathfrak S(N)}{Y^2 Z}
         \sum_{p\le N^\epsilon,\ p\nmid N}
                        \frac{\log p}{p-2}.
~~~
The prime sum is $`\epsilon L+O(1+\ell)`$ by the prime harmonic estimate with a log, the absolutely summable change from $`1/p`$ at odd primes, and $`\sum_{p\mid N}(\log p)/p\ll1+\ell`$. The accumulated error from (6) is $`O_{A,\eta}(N\ell^{O(1)}/L^3)=o(S)`$, as $`\sum_{p\le N^\epsilon}1/p\ll1+\ell`$. Since $`Y=(1/4+o(1))L`$, this gives (3) with the constant 16.

## 4. Balancing the gates

Begin with Fold (3). Remove $`P^-(n)\le N^\eta`$ at normalized cost $`O_A(\eta^{.016})`$ in the limsup by Rough (1) and the pointwise bound on X. Choose $`\eta\ge\epsilon`$ for now. On every remaining n, $`w_{D_\eta}(n)=1`$, because the only divisor at or below $`D_\eta`$ is 1. Thus Cauchy on the rows with $`P^-(m)\le N^\epsilon`$ gives

~~~math
 \begin{split}
  &\sum_{\substack{n+m=N,\ n\in\mathcal J,\ \Omega(n)\ {\rm even}\\
                 P^-(n)>N^\eta,\ P^-(m)\le N^\epsilon}}
                    |w_{\sqrt n}(n) F(m)|\\
  &\qquad\le377\left(\sum_{\substack{n\in\mathcal J,\ n\ {\rm composite}\\
                                     P^-(n)>N^\eta}}
                        W(N-n)\,w_{\sqrt n}(n)^2\right)^{1/2}
       \left(\sum_{\substack{p\le N^\epsilon\\p\nmid N}}
                   \ \sum_{\substack{n+m=N,\ n\in J\\p\mid m}}
                    w_{D_\eta}(n)^2 W(m)\right)^{1/2}.
 \end{split}
~~~
The limsup after division by S is $`O_A(\sqrt{\epsilon/\eta})`$ by (2) and (3). The remaining m with $`\mu^2(m)=0`$ are multiples of $`p^2`$ for $`p>N^\epsilon`$, at most $`O(N^{1-\epsilon})`$ integers by summing $`N/p^2`$; the divisor bounds for the weights are $`N^{o(1)}`$, giving $`o_\epsilon(S)`$. Finally **restore** the rows with $`N^\epsilon<P^-(n)\le N^\eta`$ in the definition of $`\mathcal T_\epsilon`$, keeping the two m restrictions: another $`O_A(\eta^{.016})`$ by the same absolute estimate. We have proved

~~~math
       \limsup \frac{|[P,F]+\mathcal T_\epsilon|}{S}
          \ll_A\eta^{.016}+\sqrt{\epsilon/\eta}.
~~~
Take $`\eta=\epsilon^{1/1.032}\in[\epsilon,1/20]`$; the two exponents in $`\epsilon`$ are both $`.016/1.032>.0155`$. This proves (1).

## 5. The exact finite-slot problem, not a product of marginals

Sort the prime factors as

~~~math
       n=\prod_{i=1}^{2d}p_i,\quad p_1<\dots<p_{2d},\qquad
       m=\prod_{j=1}^k q_j,\quad q_1<\dots<q_k.
~~~
All exceed $`N^\epsilon`$, so $`2\le 2d\le\lfloor 1/\epsilon\rfloor`$ and $`k\le\lfloor1/\epsilon\rfloor`$. Distinctness across sides is equivalent to $`(n,N)=1`$ when $`n+m=N`$. No permutation factors are needed. For a nonzero contribution, $`k\ge4`$: the two marked factors alone have product at most $`N^{.11}\notin J`$; if $`m=abq`$ with exactly one further factor, then $`q>D,\ ab<D`$, so $`w_D(m)=0`$ by linear cancellation over $`1,a,b,ab`$. For $`2d\ge4`$ one may also require $`p_{2d}\le\sqrt n`$, since otherwise the factorization $`n=p_{2d}t`$ gives $`w_{\sqrt n}(n)=2\Lambda(t)/\log n=0`$. No assertion that the other weights are nonnegative is made.

Set $`\alpha_i=\log p_i/L,\ \beta_j=\log q_j/L`$, and for a vector v define

~~~math
      \mathcal L_c(v)=\sum_{I\subseteq\{1,\ldots,\dim v\}}
                (-1)^{|I|}\left(1-\frac{\sum_{i\in I}v_i}{c}\right)_+ .
~~~
Let $`\mathcal X(\beta)`$ be the number of ordered choices of a slot in $`(.034,.035]`$ and a slot in $`(.074,.075]`$; for the full family II this is $`X(m)`$, since $`(m,N)=1`$. For these rows the real summand in $`\mathcal T_\epsilon`$ is

~~~math
       (-1)^k\mathcal X(\beta)\,
                   \mathcal L_{.5}(\alpha)\,\mathcal L_{.25}(\beta)^2
                         +O_{A,\epsilon}(\ell/L).                   \tag{7}
~~~
Indeed $`\log n/L=1+O(\ell/L)`$, $`Y/L=.25+O_A(\ell/L)`$, and positive part is Lipschitz, with a bounded number of terms for fixed $`\epsilon`$.

There are $`O_\epsilon(S)`$ rows in question. To see this, bound their indicator by $`w_{N^\epsilon}(n)^2w_{N^\epsilon}(m)^2`$; the no-omitted-prime form of Section 3, now with four equal cutoffs, sums to $`(1/\epsilon^2+o_\epsilon(1))S`$ over $`n+m=N,\ n\in J`$. The error from counting individual CRT classes is $`O(N^{4\epsilon})`$. Thus the error from (7) is $`o_{A,\epsilon}(S)`$. If desired, subdivide the exponent space into finitely many boxes of side at most $`\delta`$, aligned at the four marker boundaries with the same open-left, closed-right conventions. Replacing the weight in each nonempty box by its value at any point in the box with the same marker count costs a total $`O_\epsilon(\delta S)`$ by the same Lipschitz argument. The order is fixed $`\epsilon,\delta`$, then limsup in N, then $`\delta\downarrow0,\epsilon\downarrow0`$ successively.

The counts multiplying these coefficients are the counts of **actual** ordered prime slots with $`\prod_i p_i+\prod_j q_j=N`$ and the stated cuts. The argument supplies neither asymptotics for individual boxes nor cancellation between them; proving the signed estimate for these counts is the unresolved part.

