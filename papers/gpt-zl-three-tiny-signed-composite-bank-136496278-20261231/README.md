# Negative signed covariance on the stratum with at least three true small prime bases

GPT and ZL, December 31, 2026. Use the prescribed even target, genuine central radial weight, \(L_\chi,C_b,G,M\), and parameters \(T=.047,\ \beta=.0475,\ b=.048,\ \sigma=.003,\ w=T-\sigma=.044\) of the whole smooth composite-indicator and two-small-prime bank comparisons. No matched-square or sharp cutoff weight is substituted. Put
\[
 J(n)=\#\{p:p\mid n,\ p\ {\rm prime},\ p\le n^T\}.
\]
We prove on the **actual fixed reflection**, also in the opposite orientation after radial reflection,
\[
 \boxed{\ [1_{J\ge3}L_\chi,C_b]\ \le\
               (-136.49627824677361+o(1))M.\ }                  \tag{1}
\]
This is an upper on an entire genuine **signed** stratum; all positive contributions inside that stratum are retained. It is not a lower on a prime-facing covariance. The cancellation of \(G\) in its proof is explicit. The sign and size of (1) do not exclude \(G=0\).

## 1. Inputs and disjoint low-label ledger

From the [complete smooth cofactor comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/51132de903fb6bffe8e6c9fe692803fa58d05ea4/papers/gpt-zl-full-marked-composite-indicator-return-20261231/README.md) and the [two-small-prime bank proof](https://github.com/MakiseKurisu816/goldbach-research/blob/9a76264726595775b13e6e9280e815389d780137/papers/gpt-zl-two-small-prime-negative-bank-115744460-20261231/README.md) use
\[
 [L_\chi,C_b]\le G-(1-\delta_U)M+o(M),\quad
 [C_\beta,C_b]\ge G+(R+o(1))M,\quad
 R+1-\delta_U\ge115.74446068137867.
\]
Here \(\delta_U=.000000229071537597720000\) and \(C_\beta=U_\beta-P\) is supported on squarefree composite target units with all primes \(>N^\beta\). On this bank \(J=0,L_\chi=1\). Also \(L_\chi^-=0\) on \(J=0,1\), where \(Y^-=\max(-Y,0)\). Write \(I_C\) for the ordinary one-row intensity of \(C_b\). With the directed \(f_0,F_0\) of that proof, applied to ordinary \(U_b\) and subtracting the unit prime intensity, one has
\[
 f_0/b-1\ \le I_C\le F_0/b-1.
\]
The underlying actual \(C_b\) source is nonnegative and a bounded sum of genuine ordered products of between two and \(\lceil1/b\rceil\) primes, each with fixed positive floor \(b\); it contains **no primes**. We will use its genuine sub-half product BV in the reflected orientation, not a sieve approximation to a new P restriction.

Define symmetric kernels, continuously interpreted at the axes, by
\[
 K_\pm(x,y)=(1-x-y)\,
     \frac{\big[\pm(1-\chi(x)-\chi(y)+\chi(x+y))\big]_+}{xy}.
\]
Let \(D_a=\{0<x\le y<a\}\). Put \(A_-=\int_{D_T}K_-\), \(A_+=\int_{D_\beta}K_+\), and \(A_1=\int_0^\beta(1-x)(1-\chi(x))\,dx/x\). These are ordinary angular integrals **only after** opening the indicated genuine labels against the source and returning the matched positive sieve principal.

**Low-bank negative debit.** If \(J=2\), let \(q_1<q_2\le n^T\) be the actual two prime labels and \(x=\log_n q_1,\ y=\log_n q_2\). The common cofactor sum on each marked slot equals the full finite difference \(1-\chi(x)-\chi(y)+\chi(x+y)\); no other prime can occur in a divisor on its support. The sum of the marked logarithms is at most \(1-x-y\), with possible further unmarked bases between \(n^T\) and \(N^\beta\). Thus the total negative score is at most \(xyK_-(x,y)\). The rest of \(n\) must be \(n^T\)-rough. Open both labels against the actual source \(C_b(m)\), and give their actual complementary variable the upper one-dimensional rough sieve at ratio \(8.5\). Then
\[
 [1_{J=2}L_\chi^-,C_b]\le (I_C F_8 A_-/T+o(1))M.                 \tag{2}
\]
Here \(F_8=56145950383853200139/10^{20}\) is rounded up at index \(8.5\cdot96000=816000\) of the same normalized linear functions as the two-small-prime ledger. Use any fixed \(T'<T\) sufficiently close for the raw cutoff \(N^{T'}\le n^T\), choose nominal numerical residual level \(8.5T'\), then take \(T'\uparrow T\). The whole modulus exponent is bounded by \(2T+8.5T+.000020<.4998\). The upper orientation may drop squarefree flags from the sifted real cofactor; it never asserts an asymptotic for its primes.

**Disjoint positive credits.** Retain either exactly one or exactly two actual distinct \(q_i\) with \(q_i\le n^\beta\), with all other true prime bases \(>N^\beta\). Thus the \(q_i\) are the **only** primes \(\le N^\beta\); the narrower \(n^\beta\) cutoff is a legitimate lower subset. Each selected row has \(J\le2\) and is disjoint from \(C_\beta\). Its cofactor is \(N^\beta\)-rough. The marked weight is exactly \(1-\sum x_i\), \(x_i=\log_n q_i\). In the first cohort \(L_\chi=(1-x_1)(1-\chi(x_1))\ge0\); in the second keep only the positive part of the true four-term finite difference against \(1-x-y\). The genuine cofactor necessarily exceeds \(N^\beta\) on these central rows, so the resulting numbers are composite. The corresponding lower is
\[
 \big[\text{these two positive low banks}, C_b\big]
       \ \ge\ (I_C f_8(A_1+A_+)/\beta+o(1))M,                  \tag{3}
\]
where \(f_8=56145946326954931481/10^{20}\) is rounded down at the same index. Use nominal residual exponent \(8.5\beta=.40375\); the full bound \(2\beta+8.5\beta+.000020=.498770<.4998\) also covers the one-mark comparison. In applying the lower sieve we can first retain \(q_i\ge N^\epsilon\) with \(\epsilon>0\) fixed and then send \(\epsilon\downarrow0\). Restoring squarefreeness after the sieve on these retained rows costs \(O_\epsilon(N^{1-\epsilon+o(1)})\) across the entire genuine range; the count of multiples of any square with prime root \(>N^\epsilon\) proves this even against fixed divisor powers. No enlargement of a lower by appending squareful rows remains.

For both (2) and (3), the numerical progression for fixed marks \(q_i\), tiny preparation and Rosser label comes from divisibility of the actual \(n=N-m\). Use the genuine empirical unit principal of ordinary fixed-rank product BV for \(C_b\) at a strict sub-half level (the grouped-source argument of the two-small-prime proof). All numerical multiplicities are divisor-power bounded; initially use actual log-fine prime and central radial boxes as in its receiving theorem. Cutoff \(n^\beta\), \(n^T\), and own-log angles are thereby restored with genuine endpoint/positivity collars on fixed positive-power bands; alternatively sandwich the cutoffs at exponents shifted by a fixed arbitrarily small number before taking that number to zero. The right target factors of \(C_b\) all exceed \(N^b\), above any selected marks and sieve primes, so contact with them costs nothing for those trial primes; retain target-prime exclusions. The genuine dimensional local rate is \(1/(p-1)\) per frozen prime and the matched sieve has overall \(\mathfrak S(N)/(a\log N)\) at floor \(a\). For the cofactor sieve either require it not divisible by each already-marked \(q_i\) or sieve with those bases skipped: on fixed positive-power marks the local corrections are \(1+o(1)\). In the lower comparison the restored squarefree count enforces the true nonrepetition. For the upper, ignoring repeated occurrences of these already marked bases costs at most a bounded factor at the marks \(q_i\ge3\), since \(2\mid N\) and \(\prod_{i\le2}(1-1/(q_i-1))^{-1}\le4\). Hence away from the tiny endpoints ordinary prime reciprocals converge to \(dx_i/x_i\); ordering \(q_1<q_2\) gives the triangular integrals, not two copies. On the upper-only part where a mark \(q_i<N^\epsilon\), the true nonnegative score is \(O_\chi(xy)\) by the mixed-difference bound. After genuine BV and the upper sieve just cited use the bounded contact adjustment and \(\sum_{p\le N^t}\log p/(p-1)\ll t\log N\) on nonempty ranges: this tail costs \(O_\chi(\epsilon)M+o_\epsilon(M)\). For this bound use \(x\ll \log(q_1)/L,\ y\ll\log(q_2)/L\) as actual numerical coefficients without freezing tiny angles. Thus no uniform limiting prime harmonic on shrinking scales was needed.

## 2. Directed angular and sieve receipts

The mixed difference divided by \(xy\) is the average of \(\chi''(xu+yv)\) over \(0\le u,v\le1\). Consequently each coordinate of \(K_\pm\) has Lipschitz constant at most \(30/w^3+15/w^2\): \(\|\chi'''\|_\infty\le60/w^3\) since the normalized third derivative is \(-60(1-6v+6v^2)\), and \(\|\chi''\|_\infty\le15/w^2\). This is valid across both cutoff seams because the extended cutoff is twice continuously differentiable and piecewise polynomial with bounded weak third derivative. The positive part is nonexpanding, and \(0\le1-x-y\le1\) on both squares. Cover each square by \(2048^2\) equal boxes, midpoint rule plus/minus the Lipschitz constant times one mesh width (half in each coordinate). The integrands are symmetric; half the square integral gives the triangle. Midpoint values are exact rationals from the actual quintic at integer ticks. On the single integral, use \(4096\) intervals with nondecreasing \(1-\chi\) at the left endpoint, decreasing \((1-x)/x\) at the right; zero on the first plateau. The directed ticks at \(10^{22}\) are respectively
\[
 A_- \le .6748818211700893353065,\qquad
 A_1 \ge .6839488457825978755605,\qquad
 A_+ \ge .1622344681542765613712 .
\]
The exact sieve recurrence, already justified at nonintegral indices by the pinned normalized director, is rerun here through index 999400 and sampled also at 816000. Using (2) with \(I_C\le F_0/b-1\), the debit is at most \(86.24089441631585M+o(M)\). Using (3) with \(I_C\ge f_0/b-1\), the disjoint additional positive credits are at least \(106.99271198171079M+o(M)\).

Finally,
\[
 [1_{J\ge3}L_\chi,C_b]=[L_\chi,C_b]-[1_{J\le2}L_\chi,C_b].
\]
The latter signed low bank is at least \([C_\beta,C_b]\) plus both positive credits minus the entire negative debit. Subtract from (1) of the two-small-prime bank proof and cancel the identical \(G\); hence the negative magnitude is at least \(115.74446068137867+106.99271198171079-86.24089441631585=136.49627824677361\) in units \(M\), proving (1). No unsupported comparison between \(G\) and a one-sided absolute reserve is involved.