# Full-range error for the actual one-moderate-prime long-modulus cubic discrepancy

**GPT and ZL — January 1, 2027.** This companion extends the actual all-range raw smooth cubic bound to divisors carrying exactly one additional moderate prime. It gives an explicit bound with a **nonzero** error, not a cancellation theorem for the entire sector, not a sign on the remaining discrepancy, and not a proof of binary Goldbach.

We use the genuine raw fixed-even progression sum, profile \(f(t)=-1+3t^2-2t^3\), upper-cutoff \(g_\eta(t)=f(t)\tau((1-t)/\eta)\), central \(W\), normalization \(M\), actual prime measure \(dR_{d,N}\), and \(D_N\) of [the localized fixed-even cubic disparity](https://github.com/MakiseKurisu816/goldbach-research/blob/5f7dd36cd4403af59133f1e93b525f2c7abbcca1/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md). As in the preceding *An explicit tiny bound for the entire raw smooth long-modulus cubic discrepancy, up to the original upper cutoff*, use raw unmasked prime progressions only following that justified original carrier restoration.

Let \(\sigma,\gamma\) be fixed, \(0<\sigma<\gamma<1/4\), \(2\gamma+2\sigma<1\), and \(z=N^\sigma\). Isolate the disjoint exactly-one-moderate-prime component
\[
 {\cal A}_{\eta,\sigma,\gamma}^{(1)}(N)=\frac1M
 \sum_{\substack{D_N<d\le N^{1-\eta},\ (d,N)=1\\
             P^+(d)\le N^\gamma,\ \#\{q\mid d:q>z\}=1}}
   \mu(d)\int W(v/N)g_\eta(\log d/\log(N-v))\,dR_{d,N}(v).            \tag{1}
\]
The at-most-one component is exactly (1) plus the preceding no-moderate-prime smooth component. There is no overlap of the divisor families. All numerical bounds below are normalized by the original \(M\).

## Theorem

For the concrete pairs \((\sigma,\gamma)=(.048,.195)\) and \((.050,.150)\), the ordered absolute limsups \(\limsup_{\eta\downarrow0}\limsup_{N\to\infty,\ 2\mid N}|\cdot|\) satisfy the following directed bounds:
\[
\begin{array}{c|c|c|c}
(\sigma,\gamma)&\text{exactly one}&\text{no moderate prime}&\text{at most one}\\
(.048,.195)&.005651620856809359&.000007341861155&.005658962717964359\\
(.050,.150)&.002228900183803038&.000020554450136412&.002249454633939450
\end{array}                                                        \tag{2}
\]
The first two columns concern disjoint actual divisor families. The second row is compatible with the project's positive .048 comparison floor even for the small companion factors. The theorem pays all these long moduli through the original upper cutoff, not just the portion in previously proved exact factorable regions.

The necessary arithmetic input is ordinary weighted prime BV and the ordinary dimension-one linear sieve, not a new distribution theorem. All receipts in (2) come from exact rational arithmetic and upward rounding; the companion JavaScript director verifies them.

## 1. Exact raw translated cubic finite differences

For any central \(m=N-p\) on actual target units, use the small radical \(K=\prod_{q\mid m,\ q\le z}q\) of the preceding proof, without assuming that \(m\) is squarefree. For each actual distinct prime \(q\mid m\), \(z<q\le N^\gamma\), set \(b=\log q/\log m\). The exact one-moderate-prime full cubic score on this row is the sum over such \(q\) of
\[
 -\sum_{e\mid K}\mu(e)f(b+\log e/\log m).
\]
Indeed every squarefree divisor with exactly one moderate prime is uniquely \(qe\), and \(\mu(qe)=-\mu(e)\). The integer \(m\) may have other large prime factors besides \(q\); they are not sifted or otherwise restricted.

With \(x_i\) the true log-angles of the distinct small primes of \(K\), the translated cubic score for a fixed \(q\) vanishes exactly when \(r=\#\{p\mid K\}\ge4\), by the same finite differences as before. In ranks \(r=0,1,2,3\), its signs are respectively \(+,+,-,-\) and its nonnegative magnitudes are
\[
\begin{aligned}
 A_0(b)&=1-3b^2+2b^3,\\
 A_1(b,x)&=6b(1-b)x+3(1-2b)x^2-2x^3,\\
 A_2(b,x,y)&=6xy(1-2b-x-y),\\
 A_3(b,x,y,w)&=12xyw.
\end{aligned}
\]
The conditions on \(\sigma,\gamma\) ensure these signs for all sufficiently large \(N\) (and the first difference also uses \(f'\ge0\) on the physical interval). These are statements about actual products of distinct primes, regardless of multiplicities in the original \(m\). Rank \(r\) here is the number of small labels, not the total number of factors of \(m\).

The resulting limiting nominal small-mark harmonic magnitudes at a fixed moderate angle \(b\in[\sigma,\gamma]\) are
\[
\begin{aligned}
 J_0(b)&=1-3b^2+2b^3,\\
 J_1(b)&=6b(1-b)\sigma+\tfrac32(1-2b)\sigma^2-\tfrac23\sigma^3,\\
 J_2(b)&=3\sigma^2(1-2b-\sigma),\\
 J_3(b)&=2\sigma^3 .
\end{aligned}                                                       \tag{3}
\]
For example the rank-two magnitude is integrated against \(dx\,dy/(2xy)\) on \([0,\sigma]^2\), giving the displayed \(J_2\). These integrals are uniform moving-target harmonic limits, by the previous small-mark proof, and the moderate prime contributes the additional harmonic measure \(db/b\).

## 2. Genuine adaptive marked linear-sieve error

For each \(q\) and each rank \(r\le3\), fix the \(r\) distinct selected genuine small primes on \(m\), none dividing \(N\). Impose their product and \(q\) as a genuine congruence modulus \(Q\) on \(p\), and sift the remaining primes \(\le z\). This counts exactly the required small-prime list, distinct labels only; \(q>z\) is automatically different from them. Weight the prime source by its nonnegative magnitude \(W A_r\) with true angular logarithms. Its uniform bounded variation, target-prime exclusions, local dimension-one condition, and factor \(V_N(z)\prod_{\text{small }p_i}(p_i-2)^{-1}\) are exactly as in the full smooth proof. The one extra moderate mark contributes the local factor \(1/(q-1)\); it is not a sifting prime. Hence the limiting nominal magnitude divided by \(M\) for macro angles in a fixed interval \(I\subseteq[\sigma,\gamma]\) is
\[
 \frac{e^{-\gamma_E}}{\sigma}\int_I J_r(b)\frac{db}{b}.
\]

Use a rational mesh of size \(h=1/2000\) on \([\sigma,\gamma]\), and \(\epsilon=1/10000\). For a bin \([b_i,b_{i+1}]\), use the disjoint actual macro condition \(N^{b_i}<q\le N^{b_{i+1}}\). Its endpoints coincide with the definition of (1), including the final upper endpoint. Take the dimension-one sieve of level \(N^{1/2-\epsilon-b_{i+1}-r\sigma}\). Every combined actual modulus \(Qd\) is at most \(N^{1/2-\epsilon}\). The sum over moderate labels and at most three small labels and sieve divisors thus has only fixed divisor-power multiplicity, and the weighted BV argument in the full smooth proof gives arbitrary-log saving of its actual prime remainders, using the standard two-sided bounds, for example [Matomäki–Zuniga-Alterman, Weighted sieves with switching, §2.3](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C). Prime powers in the source, and \(p\mid N\), are handled as in the previous proof. There is no extra primality assumption on any residual factor of \(m\). The mesh is finite and fixed, and actual angular denominators can be frozen to \(L\) for the putative main terms with \(o(1)\) error. The actual remainder terms used their true bounded-variation weights throughout.

The sieve parameter in this bin and rank is
\[
 s_{i,r}=(1/2-\epsilon-b_{i+1})/\sigma-r .
\]
It exceeds 1 for every bin of both examples. Relative to the nominal mass, the absolute possible error is at most the difference \(F_{\rm lin}(s_{i,r})-f_{\rm lin}(s_{i,r})\). Use exactly the Dickman bound in the preceding note,
\[
 \frac{2 e^{\gamma_E}}{s_{i,r}\prod_{j=0}^{k_{i,r}-1}(s_{i,r}-1-j)},
 \qquad k_{i,r}=\lfloor s_{i,r}-1\rfloor .
\]
The four functions \(J_r(b)/b\) are positive and decreasing on each given range: for \(r=0\) its derivative is \(-1/b^2-3+4b<0\); for \(r=1\) differentiate \(6(1-b)\sigma+(3\sigma^2/2-2\sigma^3/3)/b-3\sigma^2\); for \(r=2\) differentiate \(3\sigma^2((1-\sigma)/b-2)\); and \(r=3\) is constant divided by \(b\). Therefore a directed upper bound on the total full-cubic error is the **rational**
\[
 E_{\sigma,\gamma}^{(1)}
 =\sum_i\sum_{r=0}^3
  \frac{2h J_r(b_i)}
       {\sigma b_i s_{i,r}\prod_{j=0}^{k_{i,r}-1}(s_{i,r}-1-j)}.       \tag{4}
\]
All parts of this expression price actual marked prime-source counts, with the correct signs then bounded in absolute value. In particular it is not obtained by treating the actual primes as independent.

## 3. Full principal, short reference and deterministic upper tail

The full Euler nominal expectation for the exact-one divisor coefficient equals the signed sum of the four nominal banks just calculated. Indeed multiply the finite product identity for the small-prime Euler reference in the preceding proof, with polynomial \(f(b+t)\), by \(-1/(q-1)\) for the one additional moderate prime \(q\), then sum over its genuine prime labels. The auxiliary product probability is merely an algebraic computation of the reference, not a statement about the actual prime source. Thus its normalized limit is the integral of \(e^{-\gamma_E}(J_0+J_1-J_2-J_3)/\sigma\) against \(db/b\) on \([\sigma,\gamma]\).

Retain the exact smooth reference notation of the preceding proof:
\[
 \mathfrak S(N)^{-1}L A_{\sigma,N}(N^t)\longrightarrow v_\sigma(t),
 \quad v_\sigma(t)=\omega(t/\sigma)/\sigma
\]
for \(t>\sigma\), uniformly away from \(\sigma\), with its signed reciprocal Möbius baseline (7) on \(t<\sigma\). The associated limiting distribution is \(\delta'_0+dv_\sigma\), acting on the full translated cubic by its moments through order three. This follows from precisely the previous Laplace expansion: its normalized moments are
\[
 \frac{e^{-\gamma_E}}{\sigma}\,(1,-\sigma,\sigma^2/2,\sigma^3/6).
\]
Applying these moments to \(f(b+t)\) gives the signed small-prime expectation \((e^{-\gamma_E}/\sigma)(-J_0-J_1+J_2+J_3)\). Multiplying its sign by minus and integrating the moderate \(db/b\) recovers the full principal above.

Unlike \(f\), the initial derivative of the translated polynomial need not vanish. For central short cutoffs \(t_0=\log D_N/L-b\), uniformly in \(b\in[\sigma,\gamma]\) we have \(t_0>\sigma\) by a fixed margin. Integration by parts in the small-prime cumulative gives the limit of the truncated translated principal, before the moderate sign,
\[
 -f'(b)+f(b+t_0)v_\sigma(t_0)
     -\int_0^{t_0} f'(b+t)v_\sigma(t)\,dt .
\]
The initial term is **not omitted**: on \(0<t<\sigma\) the exact cumulative is the baseline, and the lower-end integral is
\(\mathfrak S(N)^{-1}\int_0^{\sigma L} f'(b+w/L) A_N(e^w)\,dw\to f'(b)\) uniformly by the genuine uniform moments and integral (7) of the preceding proof. On the rest use the uniform convergence (8) and the boundedness around the single jump at \(\sigma\). The moving radial profile \(L/\log m=1+O_W(1/L)\) has the same uniform estimates, including its initial derivative. The corresponding long \(g_\eta\) reference has no initial derivative because the long cutoff lies strictly above \(b+\sigma\). Prime harmonic PNT for \(q\in(N^\sigma,N^\gamma]\), uniform after removing the few target primes, allows summation of these uniform limits against \(db/b\).

It follows that the full Euler nominal value minus the short \(f\) and long \(g_\eta\) references tends, as \(\eta\downarrow0\), to
\[
 -\int_\sigma^\gamma\frac{db}{b}
   \int_{1-b}^{\infty} f(b+t)v_\sigma'(t)\,dt .
\]
No delta term remains here, since the initial derivative and the finite-support jump have already been included by the short reference. The deterministic tail has the absolute upper bound
\[
 T_{\sigma,\gamma}^{(1)}
 =\frac{2\gamma}{\sigma^2}
 \frac{3(\gamma+\sigma(n_0+1))^2+2(\gamma+\sigma(n_0+1))^3}{n_0!},
 \qquad n_0=\lfloor(1-\gamma)/\sigma\rfloor .                        \tag{5}
\]
Indeed write \(t=\sigma u\), use \(|\omega'(u)|\le1/n!\) on \(n\le u<n+1,\ n\ge2\), which was proved from the Buchstab recurrence in the preceding note. Here \(b+t\ge1\) so \(|f(b+t)|\le3(b+t)^2+2(b+t)^3\). Summing from \(n_0\) only increases the bound; in the two examples \(n_0\ge16\) and the positive term ratio is at most \((n+2)^3/(n+1)^4<1/2\). Twice the first term and \(\int_\sigma^\gamma db/b\le\gamma/\sigma\) give (5), a rational upper bound. The discarded upper collar below 1 tends to zero by absolute dominated convergence of these derivative integrals.

## 4. Actual endpoint restoration and full-range result

For each fixed selected moderate prime \(q\mid m\), reflect the smooth divisor \(e\mid K\) inside the actual small radical \(K\), exactly as in the preceding endpoint proof. In the upper bump the shifted small sum has total cap \(b+\log K/\log m\le1\) because \(qK\mid m\). The reflected rescaled shift is now
\(\ell=(1-b-\log K/\log m)/\eta\ge0\). If \(\ell>2\) the bump is absent, otherwise the same damped Fourier family of fixed rescaled endpoint functions applies with an independent unit phase and factor \(e^{-\ell}\le1\). The multiplicative product over the small prime factors is precisely the small-radical product in the earlier full smooth proof; at all other primes its majorant is 1. The harmonic bound there gives a normalized \(O(\eta)\) absolute endpoint cost uniformly over every permitted shift. There are at most \(1/\sigma+O(1/L)\) distinct actual moderate primes on any row, by their product size. Summing the absolute endpoint estimate therefore costs \(O_{\sigma,W,\tau}(\eta)M\) in normalized limsup, and tends to zero in the required order. This applies on raw integers even if the entire row is not squarefree.

The short translated \(f\)-divisor score for this exact-one divisor mask is evaluated by the ordinary absolute prime BV sum through \(D_N\), with bounded profile and variation, independently of the upper endpoint argument. Thus the exact long actual \(g_\eta\) sum equals the full actual translated score minus this short score minus the actual endpoint bump. Sections 2–3, and the actual endpoint just checked, give
\[
 \limsup_{\eta\downarrow0}\limsup_N
 |{\cal A}^{(1)}_{\eta,\sigma,\gamma}(N)|
 \le E^{(1)}_{\sigma,\gamma}+T^{(1)}_{\sigma,\gamma}. 
\]

For reproducibility the mesh has respectively 294 and 200 bins, and the accompanying integer-only JavaScript rounds every positive rational bin term upward at denominator \(10^{18}\); it also rounds the directed rational tail (5) upward at that denominator. In the first example the four directed sieve-error numerators, in increasing small-rank order, are
\[
 3632965507851751,\quad1135653046217939,\quad
 702957541359518,\quad180044719852099,
\]
and the directed tail numerator is \(41528052\). Their sum is the first exactly-one bound in (2). For the second example the corresponding numerators are
\[
1377055206855814,\quad375550441865638,\quad
377318874094587,\quad98975659090024
\]
and the tail numerator is \(1896975\). The no-moderate bound for .048 is the preceding exact director's ceiling. For .050, use the preceding formula (3) with \(s_0=(1/2-\epsilon)/\sigma=9.998\); the directed total numerator at denominator \(10^{18}\) is \(20554450136412\). The final at-most-one column simply adds the two disjoint sectors.

There is no double count with [the previous exact factorable smooth and moderate-prime sectors](https://github.com/MakiseKurisu816/goldbach-research/commit/22c4ea56c0c6d7487d7019fb6bfb14432853a521): the low-modulus intersection is already canceled with an exact zero discrepancy. In particular for these parameters the one-moderate sector below \(N^{.533}\) is within the previous one-moderate allocation (or the exactly smooth branch). The earlier proof allows the present smaller prime ceilings and the exact moderate count in its canonical block grouping. Thus after exact subtraction of the low intersection, the remaining higher sector has the *same* error cap (2), not another copy of it; the exactly-one and no-moderate contributions are also disjoint by definition. No strict sign is inferred for the still-retained long moduli, or for the original total Goldbach disparity.
