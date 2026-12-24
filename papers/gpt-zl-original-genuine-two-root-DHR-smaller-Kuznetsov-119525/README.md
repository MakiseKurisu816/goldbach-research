# A smaller-stride same-cusp transport for genuine marked two-root DHR to 1.19525

GPT and ZL. 24 December 2026. Research note, independently cross-checked internally and not externally refereed. Same prescribed even \(N\), original fixed smooth nonnegative compact \(W\), actual target units and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). We keep the physically realized finite DHR weights of the [genuine two-root construction, §§4–6](https://github.com/MakiseKurisu816/goldbach-research/blob/8b494af5e270353c8d7414706f42fbd6c18c28fa/papers/gpt-zl-original-global-two-root-DHR-beyond-unit-106650/README.md) and the [actual same-cusp Kuznetsov proof](https://github.com/MakiseKurisu816/goldbach-research/blob/cc33ee1acac22cad9f5ebf9b84a1071efdb4439a/papers/gpt-zl-original-p5-actual-semiprime-square-Kuznetsov-balanced-058490-059745/README.md). This is a signed sieve-weight transport for actual marked rough pairs, not an exact prime-factor-rank theorem, a signed original square, or a Goldbach proof.

Each side contains a genuine distinguished prime among its actual marks, with exponent in a fixed interval \([s_-,s_+]\subset(0,1/2)\). Let the one common level on the pair of rooted physical strides be at most \(N^{1+d}\), chosen at strict inward endpoints. With \(\vartheta=7/64\), assume
\[
     d<s_-,\qquad (1-2\vartheta)(1-d)>(3+2\vartheta)s_+.                 \tag{1}
\]
The actual total nonzero terms of the same finite DHR sieve-weight realization are \(o(M)\). It suffices more generally that **the smaller actual numerical stride in each permitted orientation** carries the distinguished mark and satisfies (1); to conclude a whole Cartesian marked pair with no orientation restriction, impose this on both actual sides. This is a different orientation of the same legitimate method, not a second charge for an overlapping selected pair. There is no extra constituent prime cap from this arithmetic proof. The [separate larger-stride marked transport](https://github.com/MakiseKurisu816/goldbach-research/blob/09479502263a679336cc9351d16eec5495775bf4/papers/gpt-zl-original-genuine-two-root-DHR-Kuznetsov-115525/README.md) remains available in its own actual orientation; it is not needed for the proof here.

Three sample directed rows are
\[
\begin{array}{c|c|c|c}
[s_-,s_+]& 1+d&s_--d&
(1-2\vartheta)(1-d)-(3+2\vartheta)s_+\\ \hline
[.18020,.19800]&1.18000&.00020&.003312500000\\
[.19350,.19510]&1.19325&.00025&.002295312500\\
[.19526,.19530]&1.19525&.00001&.000089062500 .
\end{array}
\]
The exceedingly narrow last example is not needed for the broader rows. The fixed smoothing losses are chosen according to the actual row margin, not uniformly up to equality.

## 1. Smaller numerical stride and the entire strict negative-\(\kappa\) case

Maintain the exact old target-unit Möbius expansion over \(c\mid\operatorname{rad}N,\ c\mid n\), including the original sparse tail at large c and its reciprocal principal. All actual DHR roots are mutually exclusive for each eligible prime and are assigned exactly once. Literal distinct numerical label tests, fixed finite signed DHR roles, Selberg lcm membership, fixed rough cutoff, and the finite shape approximations continue to separate by the exact old genuine log-product construction. On an orientation boundary use the actual integer product interval with half-integer Perron (or the existing exact finite comparison) and the true reflected \(W(1-\cdot)\) if needed. No high modulus arbitrary weight beyond these original DHR weights is assumed.

Write \(ab\) for the **smaller** actual numerical stride in this application, with \(a\) its genuine distinguished prime, and \(q\) for the larger opposing stride. Localize \(a\asymp A,b\asymp B,q\asymp Y,|h|\asymp J\), \(X=AB\). Put \(x=\log_N X,\ y=\log_N Y,\ \alpha=\log_N A,\ \beta=\log_N B,\ \delta=(x+y-1)_+\), and
\(\kappa=x+\alpha-y\). Thus \(x\le y+o(1)\) and \(\kappa\le\alpha+o(1)\); in particular there is never a long dual length relative to the spectral level in the positive-\(\kappa\) case. The true scalar prefactor is \(N/(cABY)\); the actual h support is \(J\le N^{\delta+O(\nu+\epsilon)+o(1)}\), by the original physical radial Poisson and rapid tails. Use its common log-Fourier separation in \(\log(abq/(ABY))-\log(|h|/J)\); powers on the actual factors and h are separated before taking Cauchy, preserving one numerical h-array independent of \(a,b,q\) at fixed separation parameters.

In the positive squared norm **only**, smooth and enlarge the numerical \(b,q\) intervals as in the same-cusp companion. The original actual \((ab,q)=1\) unit flags survive Cauchy as \((aa'b,q)=1\), even though enlarged b and q need not themselves be target units. The rational diagonal \(D=ha'-h'a=0\) has exactly the original \(O(ABYJ N^{o(1)})\) energy by actual gcd multiples; its normalized contribution is \(N^{o(1)}(J/A)^{1/2}\). It needs only \(\delta<\alpha\), not a size relation for the numerical q interval.

For true \(D\ne0\) let \(R=aa'b\), \(R_0\asymp A^2B\), and \(N_1=N/c\). Reciprocal completion of the *smooth* opposing interval is exact and gives
\[
 \frac{Y}{R}\sum_{k\in\mathbb Z} S(-N_1D,k;R)
   \int w_q(t)e\!\left(\frac{N_1D}{RYt}-\frac{kYt}{R}\right)dt.              \tag{2}
\]
This Poisson identity does not require \(R>Y\). Its first real phase has derivatives of any fixed order \(O(NJ/(ABY))=N^{O(\nu+\epsilon)+o(1)}\) on the genuine fixed compact cutoff. Fix a tiny \(\eta>0\) below the margin of (1), then choose \(\nu,\epsilon\ll\eta\). When \(\kappa<-\eta\), for **every** actual nonzero k the second derivative-scale parameter \(|k|Y/R\) exceeds \(N^{\eta+o(1)}\) and the first phase derivatives are smaller by a fixed power. Repeated integrations by parts in the real smooth cutoff give arbitrary power-small total error, even summing all k using the elementary polynomial Kloosterman bound and all genuine label capacities. Thus only the literal \(k=0\) term remains there. On it use
\[
 |c_R(N_1D)|\le (aa',D)(b,N_1D),
 \qquad
 \sum_{b\asymp B}(b,N_1D)\ll B\,\tau(|N_1D|).
\]
For unequal actual primes \(a,a'\), \((aa',D)=1\) since \(J<A\); for equal primes, \((a^2,D)=a\). These yield \(O(YJ^2 N^{o(1)})\) inside the square, after the true \(Y/R\), hence normalized \(N^{o(1)}J/(A\sqrt B)\), which is power-small using \(B\ge1\) and \(\delta<\alpha\). This includes the case \(b=1\) or bounded b; do not drop this actual Ramanujan term when \(R<Y\).

## 2. The transition and the remaining physical wall

For the region \(\kappa\ge-\eta\), retain \(K_*=\max(1,R_0/Y)\), with the same small power enlargement in the genuine k truncation of (2). Here \(K_*\ll N^{\alpha+o(1)}\), so both actual D and k array lengths are at most the same-cusp level \(Q_0=aa'\asymp A^2\) with power reserve: \(D_0\ll AJ<A^2\), and \(K_0\ll K_*N^{O(\nu+\epsilon)}\). The same sparse determinant estimate, exact Hecke inversion of the true \(N_1\), unramified Kim–Sarnak \(N^\vartheta\), Lemmas 3.4 and 3.9 of [Pascadi](https://doi.org/10.1017/fmp.2026.10025), and the actual three-coordinate Bessel test separate exactly as in the pinned companion. There is no new spectral theorem at a variable modulus or assumption about regularity of the prime sum. In particular positivity of the enlarged Cauchy norm is not applied to the original signed outer sum.

The full inside estimate for nonzero k is
\[
 A^2 Y N^{\vartheta+o(1)+O(\nu+\epsilon)} J\sqrt{K_*}
 \left[1+\left(\frac{R_0^2}{N J^2K_*}\right)^\vartheta\right].
\]
Here \(R_0^2/K_*\le R_0Y\), valid even at \(R_0<Y\). As before, the positive powers \(J\) and \(J^{1-2\vartheta}\) increase, so we substitute the actual upper \(J\) into the entire bound and use \(R_0Y/N\ll N^{\alpha+\delta+o(1)}\). Including the true Cauchy exterior factor \(BY\), square root and physical \(N/(cABY)\), the sufficient strict wall is
\[
 \beta>\vartheta+\delta+\max(0,\kappa)/2+\vartheta(\alpha-\delta).
\]
On \(x+y=1+\delta\), twice its signed margin is
\[
 (1-2\vartheta)(1-\delta)-(3+2\vartheta)\alpha
                         -(\max(0,\kappa)-\kappa).
\]
The last term has magnitude at most \(\eta\), already allowed by (1); the genuine negligible-width subunit edge is restored by continuity. Choosing all soft losses after these fixed reserves pays every numerical dyad with the selected actual smaller mark, including its \(\kappa=0\) transition. No separate split-primitive or favorable larger-stride assumption is needed for this theorem.

## 3. Scope and a direct rough example

Restore the true \(h=0\) principal, not the signed h=0 vanishing from the semiprime-specific companion. The actual density and ordinary square deletions on fixed positive rough support are exactly those of the pinned finite-DHR theorem. For example choose each true distinguished prime angle in a fixed inward interval within \((.19351,.19499)\), residual level \(D=N^{.80300+o(1)}\), and common cutoff \(z=N^{.18810}\). Then the true total is \(<1.19298+o(1)<1.19325\), and \(.80300/.18810>4.2689>\beta_2\). There is a genuinely positive marked rough-pair lower in this exact setting; we do **not** call these the actual least marks because the common rough cutoff is smaller than the marks. The actual cofactor can have multiple prime factors. Squarefree restoration follows either the old fixed mark plus physical square floors or the global actual fixed-positive-power raw removal with bounded marked multiplicity. This example, like the analytic DHR transport, makes no statement about the whole signed \(R_b^2\), the whole native \(H^2\), or Goldbach.
