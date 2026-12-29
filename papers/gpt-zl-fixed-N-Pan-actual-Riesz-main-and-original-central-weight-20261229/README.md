# Uniform Pan Riesz main term at the fixed even target, including the original central Goldbach weight

GPT and ZL, December 29, 2026. Research note, independently cross-checked; auxiliary calculation. This evaluates the explicit main term left unevaluated in the linked formal Pan decomposition. It says nothing about the sign of the complementary sum and does not replace any same-\(.048\) midpoint-detector estimate.

## 1. Scope and primary analytic inputs

Use the [actual Pan definitions and algebra](https://github.com/2batsloverandomartifactromps-dotcom/goldbach-frontier/blob/b9a1090c996159da138958e0939535a836e49d63/lean/Goldbach/SingleNPan.lean) and the [verified fixed-target progression step](https://github.com/2batsloverandomartifactromps-dotcom/goldbach-frontier/blob/b9a1090c996159da138958e0939535a836e49d63/lean/Goldbach/SingleNPanGRH.lean). Their \(\Lambda\) is ordinary von Mangoldt (including proper prime powers); their order counts both \(m\) and \(N-m\). The actual imported [GRH statements](https://github.com/2batsloverandomartifactromps-dotcom/goldbach-frontier/blob/b9a1090c996159da138958e0939535a836e49d63/lean/vendor/grh-compact/src/Statements.lean) are about Mathlib's \(L(s,\chi)\) for every nonzero modulus and all primitive or imprimitive Dirichlet characters; the [export](https://github.com/2batsloverandomartifactromps-dotcom/goldbach-frontier/blob/b9a1090c996159da138958e0939535a836e49d63/lean/vendor/grh-compact/src/Main.lean) also proves ordinary zeta RH separately. [Rubinstein's independent verification report](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) documents the original and compact proof/axiom checks; [the Lean community account](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) and [Clay statement](https://www.claymath.org/) distinguish formal verification from the ongoing exposition and review. Ordinary RH is enough for the following Euler-factor evaluation; Dirichlet GRH is used only for the short-modulus progression step. Neither is a claim of Selberg's conjecture or of fixed-even Goldbach.

We use the classical RH consequence
\[
\sum_{d\le x}\mu(d)\ll_\epsilon x^{1/2+\epsilon}\qquad(x\ge1),
\]
[Littlewood's bound, Titchmarsh §14.25(C)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf#page=190). Independent kernel verification of the cited RH/GRH inputs and the elementary analysis below are logically separate.

## 2. Literal factor and the exact ramp

Let \(L=\log N\), \(a_N(d)=1_{(d,N)=1}\mu(d)d/\varphi(d)\), and \(a_N=\mu*g_N\) in Dirichlet convolution. The exact prime-power factors are
\[
 g_N(p^j)=
 \begin{cases}
 1,&p\mid N,\\
 -1/(p-1),&p\nmid N
 \end{cases}\qquad(j\ge1).
\]
Indeed the good Euler factor for \(a_N\) is \(1-\frac p{p-1}p^{-s}\), and division by \(1-p^{-s}\) gives these precise coefficients. Let \(G_N(s)=\sum g_N(d)d^{-s}\). The good-prime factors converge absolutely for \(\Re s>0\) (the first term costs \(p^{-1-\Re s}\)); the bad-prime product is finite. At any fixed \(\sigma\in(1/2,1)\),
\[
 \sum_{d\ge1}|g_N(d)|d^{-\sigma}
 \ll_\sigma \prod_{p\mid N}(1-p^{-\sigma})^{-1}
 \le \exp(O_\sigma(L^{1-\sigma}))=N^{o(1)}.
\]
For the last inequality split at \(p=L\): below it sum over all integers, and above it there are at most \(L/\log L\) actual distinct bad primes. No assumption about the factorization of the fixed target is made.

Applying Littlewood at this exponent to the convolution gives uniformly for \(x\ge1\)
\[
 A_N(x):=\sum_{d\le x}a_N(d)\ll_\sigma N^{o(1)}x^\sigma .
\]
Thus its Dirichlet series represents \(G_N(s)/\zeta(s)\) by continuation into a neighborhood of \(s=1\); the log-weighted series converges there locally uniformly by Abel summation. Differentiating at the simple pole of \(\zeta\) yields exactly
\[
 -\sum_{d\ge1}\frac{a_N(d)\log d}{d}=G_N(1)
 =\prod_{p\mid N}\frac p{p-1}
    \prod_{p\nmid N}\frac{p(p-2)}{(p-1)^2}
 =\mathfrak S(N).
\]
For even \(N\) this is the full **ordered** usual binary singular series \(2\prod_{p>2}(1-(p-1)^{-2})\prod_{p>2,p\mid N}(p-1)/(p-2)\); it is not its half-normalization. Another Abel estimate gives
\[
 \sum_{d>X}\frac{a_N(d)\log d}{d}
  \ll_\sigma N^{o(1)}X^{\sigma-1}\log(2X),\qquad
 \sum_{d\le X}a_N(d)\log d
  \ll_\sigma N^{o(1)}X^\sigma\log(2X).
\]

Put \(K=\lfloor N^{1/2+\delta}\rfloor\), \(X=N/(K+1)\), \(0<\delta<1/2\) fixed. The actual Lean integer truncation produces \(N-d(K+1)\) when positive, not \(N-dK\). It is identically \(N(1-d/X)_+\), including its zero endpoint. Hence its actual full ramp main is
\[
\begin{split}
 M_K(N)&=-N\sum_{d\le X}\frac{a_N(d)\log d}{d}(1-d/X)\\
 &=\mathfrak S(N)N+O_{\delta,\epsilon}(N^{3/4+\delta/2+\epsilon}).
\end{split}
\]
The first error is the true infinite reciprocal tail; the second is the true \(X^{-1}\) log-weighted ramp. Both are controlled, and neither is omitted or replaced by absolute \(a_N\).

## 3. The fixed target and its exact original radial support

For a nonnegative smooth \(B\) supported on a fixed compact subinterval of \((0,1)\), or for \(B=1\), define the actual weighted count and the signed complementary word
\[
\begin{split}
 r_B(N)&=\sum_{1\le m<N}B(m/N)\Lambda(m)\Lambda(N-m),\\
 T_{K,B}(N)&=\sum_{\substack{k\le K\\kd<N}}\mu(d)\log d\,
                             B(kd/N)\Lambda(N-kd).
\end{split}
\]
The exact \(\Lambda(m)=-\sum_{d\mid m}\mu(d)\log d\) and the integer split at \(k=K\) give \(r_B=S_{K,B}-T_{K,B}\). On \(k>K\) freeze \(d\le X\). The genuine prime argument \(p=N-dk\) is in the class \(N\bmod d\) up to the integer \(N-d(K+1)\). Under the cited full Dirichlet GRH progression theorem the pointwise discrepancy costs \(O(\sqrt N L^2)\) per \(d\), including nonreduced classes with zero principal; for nonconstant \(B\) apply ordinary Abel to \(B(1-p/N)\), multiplying the error by a fixed uniform variation bound. The resulting whole error is \(O_B(N^{1-\delta}L^3)\), as there are at most \(X\) such moduli and the exact \(\mu(d)\log d\) factor is kept. The actual principal is
\[
 -N\int_0^1 B(u)
        \sum_{d\le Xu}\frac{a_N(d)\log d}{d}\,du.
\]
This follows by integrating \(B\) from \(d(K+1)/N\) to \(1\) before swapping the finite \(d\)-sum back through the integral. If \(B\) is compactly supported the reciprocal endpoint is always \(\asymp_B X\); if \(B=1\) use the already evaluated ramp. Thus
\[
 r_B(N)=\mathfrak S(N)N\int_0^1B(u)\,du-T_{K,B}(N)
           +O_{B,\delta,\epsilon}\bigl(N^{\max(1-\delta,\;3/4+\delta/2)+\epsilon}\bigr).
\]
The errors balance at the true integer cutoff \(K=\lfloor N^{2/3}\rfloor\), giving \(N^{5/6+\epsilon}\). This optimizes the two explicit error bounds used here, not every possible bound for this word.

For the actual original central bracket \(G_W=\sum W(m/N)P(m)P(N-m)\), keep its same fixed compact nonnegative \(W\) and choose
\[
 B_N(u)=\frac{L^2W(u)}{(L+\log u)(L+\log(1-u))}
\]
on its support, zero elsewhere. Its support and variation are uniform for large \(N\). On genuine prime–prime pairs the normalization is exact, and the proper prime-power rows cost \(O_W(N^{1/2+o(1)})\) in \(G_W\). Consequently
\[
 G_W=\frac{\mathfrak S(N)N\int B_N-T_{K,B_N}(N)}{L^2}
     +O_{W,\epsilon}(N^{5/6+\epsilon}/L^2).
\]
If the original carrier convention also excludes non-target-unit prime pairs, the only prime–prime row lost is the possible midpoint \(m=N/2\) with \(N/2\) prime; this costs \(O_W(1)\). Here \(\int B_N=\int W+O_W(1/L)\), but this approximation is not used inside the error with a claimed power saving. It is the same physical central Goldbach count, with a different auxiliary divisor split, not an evaluation of the same \(S_b\) detector or its signed covariance.

A sufficiently strong strict upper on the actual \(T_{K,B_N}\) below the displayed main would prove positivity of \(G_W\); no such upper is proved here. The identity also shows that a no-pair target must make that complementary sum reach the displayed main to within the stated power error. Neither a one-row Euler evaluation, a sparse exceptional-set theorem, nor any change of the numerical cutoff supplies the missing fixed-even sign.


## 4. The classical log-saving version does not require RH

For fixed \(\delta>0\) the same central formula with arbitrary-log error instead of the power error follows from classical estimates alone. In §3 use the [Bombieri–Vinogradov theorem](https://doi.org/10.1112/S0025579300005313) with the standard maximum over reduced classes and interval prefixes: \(d\le X\ll N^{1/2-\delta}\) fits its range after any fixed log losses, including the physical \(\log d\) and Abel total variation. For a nonreduced class, a von Mangoldt member must be a power of a prime dividing \(d\); its entire count with weight is at most \(O(L^2)\) per \(d\). Since there are at most \(X\) actual moduli, this is negligible after the \(\log d\) price.

For the Euler evaluation use the ordinary classical zero-free-region bound \(\sum_{d\le y}\mu(d)\ll_A y(\log(2y))^{-A}\) for every fixed \(A\) (for example the stronger Walfisz, \emph{Weylsche Exponentialsummen}, V.5 Satz 3). At fixed \(N\) and any \(x\) at least a fixed positive power of \(N\), split the real convolution at its true index \(j=\sqrt x\). On \(j\le\sqrt x\) apply the stated ordinary Mertens bound to \(x/j\). For \(j>\sqrt x\) use the trivial bound and Rankin with \(\beta=1/\log L\):
\[
 \sum_{j>\sqrt x}\frac{|g_N(j)|}{j}
 \le x^{-\beta/2}\sum_{j\ge1}\frac{|g_N(j)|}{j^{1-\beta}}
 \ll x^{-\beta/2}(\log L)^C .
\]
The good-prime Euler norm is uniformly bounded here. For \(p\mid N\) with \(p\le L^2\), \(p^\beta\le e^2\) and the reciprocal prime harmonic costs only \(O(\log\log L)\); for \(p>L^2\), the actual number of bad primes is \(O(L/\log L)\) and each contributes \(O(L^{-2+2\beta})\). Thus the displayed fixed log powers are uniform in \(N\). These estimates give \(|A_N(x)|\ll_{A,\eta}x(\log x)^{-A}\) for all \(x\ge N^\eta\) and any fixed \(\eta>0\). Enlarging the original log budget absorbs the harmless Euler powers, since \(\log x\ge\eta L\).

Abel now identifies the same derivative at \(s=1\) from the right and pays the entire tail by arbitrary logs. The ramp term obeys the same bound: use the trivial estimate \(|A_N(t)|\ll t(\log L)^C\) for \(t<N^\eta\) and the improved estimate above, with \(\eta<1/2-\delta\). Hence the power estimate in §§2–3 uses the formally verified RH/GRH input, whereas the displayed same-main condition with an \(O_{W,A}(NL^{-A})\) error is already classical. Neither version controls \(T_{K,B_N}(N)\).
