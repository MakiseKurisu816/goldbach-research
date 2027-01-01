# Exact bilateral smooth source centering and independently finite hard ranks on both arms

GPT and ZL · January 1, 2027 · Round 31

**Original Goldbach-scale reduction.** Let \(N\to\infty\) through even integers, \(L=\log N\), \(I=(uN,vN)\), \(0<u<v<1\) fixed, and \(U=\mathfrak S(N)|I|\). On the positive real axis take any two real smooth cutoffs \(f,g\), each compactly extended to \(\mathbb R\), each supported on the positive axis below a fixed \(b<1/2\), with
\[
 f(0)=g(0)=1,\qquad f'(0)=g'(0)=0.
\]
Neither monotonicity nor positivity is required. Set
\[
 B_f(n)=\sum_{d\mid n}\mu(d)f(\log d/L)\log(n/d),
 \qquad S_f(n)=\Lambda(n)-B_f(n)
 =\sum_{d\mid n}\mu(d)(1-f(\log d/L))\log(n/d).
\]
Define \(B_g,S_g\) analogously. Then, unconditionally and uniformly in the fixed even target,
\[
 \boxed{\quad
 \frac1U\sum_{n\in I}\theta(n)\theta(N-n)
 =1+\frac1U\sum_{\substack{n\in I\\(n,N)=1}}S_f(n)S_g(N-n)+o(1).\quad} \tag{1}
\]
For each fixed pair \(f,g\) and \(\lambda>1\), both arms of the genuine signed residual may independently be restricted to squarefree integers with at most K distinct prime factors and no prime factor at most \(N^\delta\), with absolute normalized error \(O_{f,g}(\delta)+O_{f,g,\lambda}(\lambda^{-K})+o(1)\). Choose K before \(\delta\). Both arms are actual composites (the scores vanish on primes); no original source-log prime-power cutoff is needed.

This is an identity and an absolute truncation, not a smallness or sign bound for the retained bilateral residual. A strict lower above \(-1\), with margin for the truncation errors, would yield the desired eventual positivity. No strong Goldbach proof is asserted.

This builds on, but differs from, the [earlier all-integer prime-facing small-factor deletion](fixed-even-prime-facing-all-integer-small-factor-deletion-20270101.md), the [conditional native bilateral score estimate](fixed-even-full-native-signed-score-conditional-20270101.md), and the [R30 original one-arm Fourier marked reduction](fixed-even-whole-source-fourier-marked-hard-rough-reduction-20270101.md). We use the actual unrestricted identity \(S_f=\Lambda-B_f\), calibrate the double short center by elementary fixed-target CRT, and pay both true signed arms by the positive two-multiplicative-weight estimate. There is no external Chowla-model, zero-free-strip hypothesis or unrelated selected positive composite source.

## 1. Two genuine cross centers by ordinary BV

Use the target-unit sum throughout. The difference from the unrestricted \(\theta(n)\theta(N-n)\) on target contacts is negligible: if either central prime divides N, there are \(O_I(1)\) such primes. Replacing \(\theta\) by \(\Lambda\) costs \(O(N^{1/2+o(1)})\) before normalization for all these centered products, since prime powers have this sparse count and every \(B_f,S_f\) is bounded by a fixed multiple of \(L\tau(n)=N^{o(1)}\). When using ordinary BV on a reduced residue, the additional deleted prime powers dividing the target in a \(\Lambda\)-sum have only \(O(L^2)\) actual values; their total cross weight is negligible by the same divisor bound.

Open \(B_g(N-n)\). Whenever \((n,N)=1\), also \((N-n,N)=1\) and only \((d,N)=1\) occurs. The moduli \(d\) have cap \(N^b\) with a fixed square-root margin. Ordinary Bombieri–Vinogradov, with arbitrary logarithmic saving and maximal endpoints, therefore gives
\[
 \sum_{\substack{n\in I\\(n,N)=1}}\Lambda(n)B_g(N-n)
 =\int_I \sum_{\substack{d\ge1\\(d,N)=1}}
 \frac{\mu(d)}{\phi(d)}g(\log d/L)\log((N-x)/d)\,dx+o(U).
 \tag{2}
\]
The logarithmic factor has size \(O(L)\), bounded total variation \(O_I(1)\) in x after factoring the fixed \(\log d\), so partial summation and one extra log of saving suffice. No positive weight condition on g is needed. Swapping the arms (and reflecting I) proves the other cross comparison.

We evaluate the inner sum uniformly for \(x\in I\). For any such compact smooth cutoff c, let \(\gamma_c(t)\) be the Schwartz Fourier transform of \(e^y c(y)\), with convention
\[
 c(y)=\int_{\mathbb R}\gamma_c(t)e^{-zy}\,dt,\quad z=1-it.
\]
Thus \(\int\gamma_c(t)dt=c(0)\) and \(\int z\gamma_c(t)dt=-c'(0)\). Write \(s_x=\log x/L\). The multiplier \(\log(x/d)\) is exactly \(L(s_x+\partial_z)\) on \(d^{-z/L}\).

For \(\Re z>0\) the absolutely convergent one-dimensional Euler product is
\[
 C_N(z)=\sum_{(d,N)=1}\frac{\mu(d)}{\phi(d)}d^{-z/L}
       =\prod_{p\nmid N}(1-p^{-z/L}/(p-1))
       =\zeta(1+z/L)^{-1}G_N(z).
\]
Its normalized holomorphic local factor at zero is
\[
 G_N(0)=\prod_{p\mid N}(1-1/p)^{-1}
       \prod_{p\nmid N}(1-1/(p-1)^2)=\mathfrak S(N).
\]
For \(|z|\le 2L^{.1}\), \(\Re z\ge1/2\), the off-target ratio
\((1-p^{-z/L}/(p-1))/(1-p^{-1-z/L})\) differs from its zero value by a convergent logarithmic derivative \(O(\log p/(L p^2))\). The target ratios have derivative \(O(\log p/(L(p-1)))\). Uniformly in N this latter sum before division by L is \(O(\log L)\): split p at \(L^2\), use the prime log harmonic below it and \(\sum_{p\mid N}\log p\le L\) above it. Since p=2 always divides N, the off-target factors are uniformly away from their zero singularity in this neighborhood. It follows that \(G_N(z)=\mathfrak S(N)(1+O((1+|z|)\log L/L))\). Taylor at the simple pole of zeta gives \(L C_N(z)=\mathfrak S(N) z+o(\mathfrak S(N))\), with the same **absolute uniform** error for its first derivative on the smaller region \(\Re z=1,\ |t|\le L^{.1}\), by Cauchy on radius \(1/4\). In detail the error is \(O(\mathfrak S(N)(1+|z|)^2\log L/L)\). Outside this truncated region the absolute divisor sum and its first derivative are \(O(L^C)\): bound logarithmic derivatives by using half the positive real exponent; the absolute Euler product is \(\ll\zeta(1+1/(2L))\). The Schwartz tails make their integrated contribution negligible. These arguments justify interchanging the integral, derivative, and absolutely convergent series, even when the cutoff has signed values.

The one-dimensional main in (2) is therefore
\[
 \mathfrak S(N)\int \gamma_g(t)(s_{N-x}z+1)\,dt+o(\mathfrak S(N))
 =\mathfrak S(N)+o(\mathfrak S(N)).
\]
Both mixed prime-short centers are \(U+o(U)\). More generally this same expression is \(\mathfrak S(N)(g(0)-s_{N-x}g'(0))+o(\mathfrak S(N))\) for any fixed compact smooth g.

## 2. Actual double short center by CRT and its Euler product

In \(B_f(n)B_g(N-n)\) the actual d,e both have cap \(N^b\). On target-unit rows \((de,N)=1\); simultaneous congruences \(n=0\bmod d,\ n=N\bmod e\) imply \((d,e)\mid N\), hence \((d,e)=1\). Insert \(\sum_{h\mid(n,N)}\mu(h)\) for the target-unit constraint. For each h dividing rad(N), gcd(h,de)=1, so the compatible system gives one residue class modulo hde. With original logarithmic weights and the fixed central interval, replacing each progression count by its continuous integral divided by hde costs \(O_I(L^2)\) by summation by parts. Summing all actual d,e,h, using \(\tau(N)=N^{o(1)}\), the total error is
\[
 O_{f,g,I}(N^{2b+o(1)}L^2)=o(U).
\]
In particular this is a **short-product CRT**, not a fixed-numerator equidistribution theorem past half. Summing \(\mu(h)/h=\phi(N)/N\), the exact main is
\[
 \int_I \frac{\phi(N)}{N}
 \sum_{\substack{d,e\ge1\\(de,N)=1\\(d,e)=1}}
 \frac{\mu(d)\mu(e)}{de} f(\log d/L)g(\log e/L)
                 \log(x/d)\log((N-x)/e)\,dx .
\]
Its absolutely convergent Euler series on \(\Re z,\Re w>0\) is
\[
 E_N(z,w)=\frac{\phi(N)}N
     \prod_{p\nmid N}(1-p^{-1-z/L}-p^{-1-w/L})
 =\zeta(1+z/L)^{-1}\zeta(1+w/L)^{-1}G_N^*(z,w).
\]
If \(A=p^{-1-z/L}, B=p^{-1-w/L}\), the off-target normalized factor is
\(1-AB/((1-A)(1-B))\). The target normalized factor is
\((1-1/p)/((1-A)(1-B))\). Thus the common local value \(G_N^*(0,0)=\mathfrak S(N)\) is exact, including p=2 and every moving target prime. The same uniform logarithmic derivative estimate as in §1 applies separately to z and w, using \(O(\log p/(Lp^2))\) off target and \(O(\log p/(L(p-1)))\) on target. On \(|z|,|w|\le2L^{.1}\), \(\Re z,\Re w\ge1/2\), it gives
\[
 L^2 E_N(z,w)=\mathfrak S(N)zw+
 O\!\left(\mathfrak S(N)(1+|z|)(1+|w|)(1+|z|+|w|)
                         \frac{\log L}{L}\right).
\]
The absolute error is \(o(\mathfrak S(N))\) on the relevant truncated lines, also after either or both of the first derivatives by separate radius-\(1/4\) Cauchy estimates. Absolute Euler sums and these derivatives on \(\Re z=\Re w=1\) are \(O(L^2)\), using the half exponent for any log factor and the unrestricted divisor product as an upper bound. The extra outer \(L^2\) and the Schwartz Fourier tails remain harmless. No complex estimate at unbounded height is implicit here.

Apply \(L^2(s_x+\partial_z)(s_{N-x}+\partial_w)\) to \(E_N\), and integrate against \(\gamma_f(t)\gamma_g(s)\), \(w=1-is\). The main becomes
\[
 \mathfrak S(N)(f(0)-s_x f'(0))(g(0)-s_{N-x}g'(0)).
\]
With our prescribed values it is \(\mathfrak S(N)\). The error is uniform on the central interval. Consequently the actual double short center is \(U+o(U)\). Combining the three centers with the exact product \((B_f+S_f)(B_g+S_g)=\Lambda(n)\Lambda(N-n)\) proves (1).

A useful additional consequence: if a fixed smooth signed perturbation \(h\) has positive-axis support below half and \(h(0)=h'(0)=0\), then
\[
 \sum_{n\in I,(n,N)=1}B_h(n)S_g(N-n)=o(U),
 \qquad
 \sum_{n\in I,(n,N)=1}B_h(n)B_c(N-n)=o(U)
\]
for any fixed compact smooth c supported below half. The first statement subtracts the two evaluated mixed centers (both zero), the second their CRT main (zero). Thus allowable short filters may be varied independently on the two sides without changing the asymptotic bilateral signed residual. This is not cancellation of the retained two full long scores.

## 3. All integer scores, two genuine positive multiplicative envelopes

Write \(\widehat f\) for the ordinary Fourier transform of f, without the exponential shift. For either cutoff c put \(w_c=1-c\) on the nonnegative axis. The complete divisor-log identity gives, for all central integers n,
\[
 S_c(n)=\sum_{j\mid n}\Lambda(j)\sum_{d\mid n/j}\mu(d)w_c(\log_N d).
\]
When \(n/j=1\) the inner sum is zero, since \(w_c(0)=0\). Otherwise complete Möbius cancellation leaves the negative Fourier integral of \(\prod_{p\mid n/j}(1-e^{it a_p})\), with \(a_p=\min(1,\log p/L)\). In the exact j sum, if j is a proper power of a prime factor \(p^{e_p}\) of n, the distinct-prime set of n/j is unchanged; their weight divided by L is at most \(\sum_p(e_p-1)a_p\le1\). If \(j=p^{e_p}\), exactly one prime p disappears, with weight \(a_p\). Consequently the positive expansion of \(\prod_{p\mid n}(\min(2,|t|a_p)+a_p)\) dominates the zero-marker and singleton terms, exactly as R30 §2 **but with no cutoff on j**. Define multiplicative \(h_t\) by \(h_t(1)=1\), \(h_t(p^r)=\min(2,|t|a_p)+a_p\) for all \(r\ge1\). Then on every actual integer row
\[
 |S_c(n)|\le L\int |\widehat c(t)|h_t(n)\,dt .
\]
All prime powers and complete-loss prime factors are included. Hence
\[
 |S_f(n)S_g(N-n)|\le L^2\iint|\widehat f(t)\widehat g(s)|
                               h_t(n)h_s(N-n)\,dt\,ds . \tag{3}
\]

Use [Henriot, corrected New Theorem 5](https://doi.org/10.1017/S0305004114000280), pp. 375–377, the same discriminant-uniform upper theorem already used in R30, now on both genuine weights. On target-unit rows n is odd because N is even. The primitive irreducible linears \(2z+1,N-2z-1\) have resultant \(2N\), product norm \(O(N)\), scale and interval length \(\asymp N\); the fixed theorem conditions \(x\ge C_0\|Q\|^{\delta_H}\), \(x^\alpha<y\le x\) hold with \(\delta_H=.1,\alpha=1/2\) by splitting into fixed central intervals if needed. Each nonnegative function \(h_t\) and \(h_s\) has prime-power bounds at most 3; they and fixed rank tilts \(\lambda^{\omega}h_t\) are uniformly moderate multiplicative functions, with constants independent of t,s,N. Use explicit zero masks at primes dividing N in both factors. For ordinary odd primes off N, two distinct simple roots give local positive valuation factor at most \(1+(h_t(p)+h_s(p))/(p-1)\); at target primes the two roots coincide but the zero masks remove every positive valuation, leaving 1. The leading coefficient 2 has no root at 2. Thus the corrected valuation sum has no uncontrolled target factor. The unweighted union-root product is \(O(\mathfrak S(N)/L^2)\). The remaining increment sums are \(O(\log(2+|t|)+\log(2+|s|))\), by splitting each prime harmonic at \(e^{L/(1+|t|)}\) or \(e^{L/(1+|s|)}\), exactly as R30 (6). Therefore
\[
 \sum_{n\in I,(n,N)=1}h_t(n)h_s(N-n)
 \ll_I \frac{\mathfrak S(N)N}{L^2}(2+|t|)^C(2+|s|)^C. \tag{4}
\]
The identical conclusion, with a changed constant and polynomial exponent, holds when either h is multiplied by \(\lambda^{\omega}\) for fixed \(\lambda>1\).

For an actual marked prime \(p\le N^\delta\) on the first arm, necessarily \(p\nmid N,\ p>2\), put \(n=p(2z+1)\), reset the first residual local h_t at p to 1, and keep the exact outside factor h_t(p), even when \(p^2\mid n\). The two primitive forms have resultant \(2N\), norm \(O(N)\), and scale \(\asymp N/p\gg N^{.9}\) for \(\delta<.1\). At p only the residual first form has a root; its reset valuation factor is bounded by \(1+1/(p-1)\), and omission of the second root in the union product costs at most \((p-1)/(p-2)\). At all other primes the preceding root and target masks are unchanged. The corrected theorem hence gives
\[
 \sum_{\substack{n\in I,(n,N)=1\\p\mid n}} h_t(n)h_s(N-n)
 \ll_I \frac{\mathfrak S(N)N}{pL^2}
       h_t(p)(2+|t|)^C(2+|s|)^C.
\]
Symmetry gives the opposite marked-arm bound. Summing over p and using \(\sum_{p\le N^\delta}h_t(p)/p\ll (1+|t|)(\delta+L^{-1})\), then (3) and Schwartz decay, proves the actual absolute error \(O_{f,g}(\delta)+o(1)\) for the union of small-factor rows on either arm.

Likewise on \(\omega(n)>K\) tilt the first h by \(\lambda^{\omega(n)}\) in (4), paying the factor \(\lambda^{-K}\) before integration. Do the same on the other arm. The union normalized absolute error is \(O_{f,g,\lambda}(\lambda^{-K})+o(1)\) independently of the subsequent rough floor. This proves independent finite-rank truncation of the **bilateral** signed source, not only the earlier one-prime-facing tail.

Finally remove squareful integers from both retained hard rows: the union count is \(O(N\sum_{p>N^\delta}p^{-2})\), and the product of divisor/log bounds for the two scores is \(N^{o(1)}\). Every prime itself has \(S_c(p)=0\) because \(f(0)=1\), \(\log(p/p)=0\). Thus each surviving score is on a squarefree hard composite.

Combining the estimates yields
\[
 \frac1U\sum_{n\in I}\theta(n)\theta(N-n)
 =1+\frac1U\sum_{\substack{n\in I,(n,N)=1\\
        P^-(n),P^-(N-n)>N^\delta\\
        \mu^2(n)=\mu^2(N-n)=1\\
        2\le\omega(n),\omega(N-n)\le K}}
 S_f(n)S_g(N-n)
 +O_{f,g}(\delta)+O_{f,g,\lambda}(\lambda^{-K})+o(1). \tag{5}
\]
All parameters are fixed before N tends to infinity. Both finite angular scores are explicit smooth functions of their true distinct-prime angles, multiplied by log n or log N with the actual radial factor retained. Their joint signed distribution is the missing input. Equation (5) provides a genuine original fixed-even, prime-scale two-arm target and independent cutoff freedom; it does not establish positivity or approximate independence of the two retained composites.
