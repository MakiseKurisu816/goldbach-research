# A conservative explicit fixed tolerance for the deep literal upper condition

GPT and ZL · January 1, 2027 (Round 17). This is a numerical **sufficient condition**, using padded explicit constants in the [deep pre-sifted variance reduction](fixed-even-deep-long-sieve-relative-one-sided-variance-20270101.md), not a numerical estimate of the actual prime-pair excess. The required upper condition is not known. The purpose is to avoid constants exponential in the hard roughness cutoff and make the logical target finite and auditable.

## 1. Harmonic budgets of the actual cutoff weights

Use Yang's ordinary signed cutoff \(w(t)=\sum_{k|t}\mu(k)f(\log k/L)\) for a smooth real cutoff supported in [-b,b], f(0)=1. Flatness near 0 is not needed: t=1 is isolated by normalization and any other t≤N^delta has a small factor and can be deleted by the harmonic omission below. Let the Fourier convention be \(f(v)=\int \widehat f(s)e^{isv}ds\), and choose \(\widehat f\ge0\) with integral 1. Set
\[
 I_1(s)=\int_0^\beta |1-e^{isa}|\frac{da}{a},\qquad
 I_2(s)=\int_0^\beta |1-e^{isa}|^2\frac{da}{a}.
\]
The actual Fourier divisor product and nonnegative reciprocal Euler majorant, with the local factor c(t) as in Yang, give the following limiting upper budgets:
\[
 K_1=\int|\widehat f(s)|e^{I_1(s)}ds,\quad
 C_1=\int |s\widehat f(s)|e^{I_1(s)}ds,\quad
 K_2=\left(\int|\widehat f(s)|e^{I_2(s)/2}ds\right)^2 .
\]
Namely sum_{t≤N^beta}|w(t)|c(t)/t≤K_1+o, sum |w|²c/t≤K_2+o, and the |w| harmonic mass marked by p≤N^delta is at most delta C_1+o. The first and marked bounds are the source's Euler product with a literal marked prime; the product limit follows from PNT for reciprocal prime sums, since |1−exp(is log p/L)|=O(log p/L) near zero and repeated powers are negligible. For the squared bound use the double Fourier integral and the inequality |1−e^{isa}||1−e^{ita}|≤(|1−e^{isa}|²+|1−e^{ita}|²)/2. Rapid Fourier decay absorbs the uniform polynomial harmonic estimates of the source. None of these budgets grows exponentially as delta decreases.

For the deleted angular band |log_N t−1/2|≤epsilon there is a similar uniform bound. At fixed s the positive harmonic measure in log_N t converges to the convolution exponential of the finite positive measure |1−e^{isa}| da/a on [0,beta]. Its positive-axis density g_s satisfies the renewal identity
\[
 t g_s(t)=\int_0^t |1-e^{isv}|\,Q_s(d(t-v))
 \le 2e^{I_1(s)},
\]
where Q_s is that convolution-exponential measure (including its atom at 0). The identity follows by distinguishing one factor in the convolution series. It gives stripe mass at most 10 epsilon e^{I_1(s)} for the tiny epsilon below, and integrating yields 10 epsilon K_1. The use of the finite harmonic measure limit is justified off the zero atom; the density bound supplies continuity at the stripe endpoints.

For the actual F_t upper, keep the true prime q~N/t and upper linear sieve N−tq at level and trial (N/t)^.49. Ordinary maximal BV applies (fixed margin in q scale); all local root factors give c(t) sigma, and t is target-unit. The coefficient 2 log N/(.49 log(N/t)) is less than 5/(1−beta) with fixed slack. Thus all absolute exclusions of the source isolation have cost at most
\[
 (1+5/(1-\beta))(\delta C_1+10\epsilon K_1)+o(1)
\]
after normalization by sigma|I|. This uses an actual prime/q upper, not a supposition about pair independence.

## 2. Weighted local pair main and exact bin mass

Partition retained short slopes into narrow fixed multiplicative bins [R,(1+h)R], h>0 fixed small, X=N/R, H=R/L. Use the actual nonnegative weights w_+,w_- in the lower-half branch, and b_r=theta(r)/L on true prime short slopes in the upper-half branch. Put W_j=sum b_r in a bin. Its local repeated-root factor at p≤y=N^gamma on the literal pre-sifted pair mean, relative to sigma_p²(1−1/p), is 1 at p|N, (p−3)(p−1)/(p−2)²≤1 at generic distinct roots, and (p−1)/(p−2) at repeated roots p>2. A p=3 obstruction gives zero and factors above y change the upper only by 1+o uniformly on hard rough slopes (exceptional products are polynomial size). Thus
\[
 J^{\rm lit}_{rs}\le(1+o(1))\frac{\sigma^2 e^{-\gamma_E}}{\gamma L}
                     c_\Delta(r-s),\quad
 c_\Delta(h)=\prod_{p\mid h,p>2}\left(1+\frac1{p-2}\right).
\]

An actual weighted AP estimate in a narrow bin is useful here. For a reduced residue a mod d≤N^(delta/10),
\[
 \sum_{\substack{r\in[R,(1+h)R]\\r\equiv a\bmod d\\r\ {\rm hard\ rough}}}
     |w(r)|
 \le(20/9+o(1))\,C_1\, hR/(\phi(d)L).
\]
To prove it, use the positive Fourier majorant prod |1−e^{is logp/L}| in r. On squarefree r select its literal largest prime p, r=mp. This prime is at least N^delta. Fix m, then BT in the reduced p progression modulo d counts the fixed relative interval of length hR/m; |1−e^{is logp/L}|≤|s| logp/L and log(p/d)≥(.9+o)log p. Thus the factor (20/9+o)|s| hR/(m phi(d)L). Repeated-prime rows have raw O(R/N^delta) bound with divisor-power weights and are negligible even after the progression restriction. Sum the actual residual reciprocal weights ≤e^{I1(s)}+o, integrate s, and get the bound. For b_r=theta(r)/L on the actual prime slopes the same proof by narrow-interval BT gives the bound with C_1 replaced by 1. This avoids crude max|w|≈2^(1/delta) in the main coefficient.

Expand c_delta(h) into squarefree divisors d with coeff prod_{p|d}1/(p−2). Use the weighted AP bound for d small and its power-small tail for larger d, as in the previous actual difference deletion. The Euler sum with reciprocal phi(d) is at most 2: its logarithm is ≤sum_{n odd≥3}1/((n−2)(n−1))=log 2. Therefore, in a narrow actual bin,
\[
 \sum_{r\ne s}b_rb_s J^{\rm lit}_{rs}
 \le (40e^{-\gamma_E}/9+o(1)) C_1\, h W_j\,\frac{\sigma^2 H}{\gamma L}
\]
in the lower branch, and with C_1 replaced by 1 in the upper. The upper branch moreover has W_j=(1+o) hH by ordinary PNT in the fixed relative prime interval. Hard rough or target exclusions only decrease positive weighted upper bounds. The actual radial interval overlap can be kept; for a conservative budget Y_rs≤X suffices (take I⊂(0,N)).

## 3. Explicit small positive frontier, without unknown beta constants

For numerical parameters it is convenient to use an elementary product upper sieve rather than unspecified constants in the fundamental lemma. Divide the x-sieve primes Z<p≤y=N^gamma,p∤N into disjoint dyadic-log bands (y^(2^-j-1), y^(2^-j)] truncated at Z. In band j let U_j be the even Bonferroni polynomial through 2K_j factors with K_j=25+j, and R_j its true rough indicator. Pointwise U_j≥R_j≥0. For m actual distinct primes in that band,
\[
 U_j-R_j={m-1\choose 2K_j}\quad(m>0),
\]
zero when m=0; this equals the number of selected d with 2K_j+1 band factors and no actual band prime strictly below the smallest selected prime. Thus the difference has an exact positive frontier with these literal d. The product U=prod U_j is a nonnegative upper polynomial, identical to 1 on actual hard rough or prime x. Its numerical level is at most y^(4K+4) with K=25, here 104; expanding U−prod R_j over the nonempty sets of failed bands gives positive terms with selected d of size at most y^(4K+6)=y^106, each unique by its prime band membership. In addition to d|x, each term carries exactly the rough restrictions from the full or prefix bands.

For the conditional output-unit local probability g(p)≤1/(p−2), the sum of g in each band is ≤2 eventually, by Mertens uniformly since the bottom p exceeds Z→∞, and band survival ≥e^-4. The expected relative gap of the even Bonferroni in band j is bounded by e^4 2^(2K_j+1)/(2K_j+1)! (expectation of the next binomial term bounds the frontier). The product relative gap is <10^-44 for all sufficiently large N, by summing this convergent factorial series. This is an elementary local finite-probability calculation; the actual positive frontier is paid by the following sieve.

For every selected frontier d|x, put x=d t and count the two true prime outputs with the stated remaining x-prefix restrictions by a dimension-at-most-three upper in t. Take output trial N^.002, keep p≤Z exact, and use the same log-band product Bonferroni at K_j=20+j for primes above Z: band sum of forbidden-root probabilities ≤4 eventually, survival ≥e^-8, polynomial exponent ≤.002(4*20+4)=.168<.2. Thus its upper main multiplier is safely ≤2 (by the factorial estimate with 4 instead of 2). Endpoint remainders ≤N^(.2+o) per d absorb all residue counts and the polylog wheel. The two prime logarithmic weights versus product of their Mertens factors through N^.002 contribute at most 10^6 as a fixed constant; allowing slack we may bound the whole positive frontier count by 10^7 times its formal local mean density times X, plus power error. At p|d target-coprime the output factors are nonzero; at other primes the root conditions used in the formal frontier are exactly the conditional ones. Large output exceptional prime factors beyond this trial cutoff contribute 1+o. This is the same positive frontier comparison of the deep-sieve note, now with explicit coarse constants. It yields a total literal-to-U actual pair upper-gap coefficient <10^-37 times X J^lit, not a signed coefficient estimate. The number of frontier terms is ≤y^106, so with the exponents below all endpoint errors are power-small. The exact U local main is ≥J^lit and ≤(1+10^-44)J^lit.

## 4. One padded parameter choice and its finite sufficient tolerance

Choose beta=.901, b=.400. For f use the central normalized B-spline B6 obtained by convolution of six uniform intervals, first with support [-b0,b0] where b0=.399. Smooth it by a very narrow nonnegative compactly supported autocorrelation bump of mass 1, support within ±.001, and normalize at zero. The smoothing can be chosen with normalization ≥.99 before dividing, Fourier still nonnegative, final support [-.4,.4]. With u=b0 s/6 the base Fourier probability measure is (20/(11 pi)) sinc^6(u)du. The elementary bounds
\[
 \mathbb E|u|^j\le \frac{40}{11\pi}\left(\frac1{j+1}+\frac1{5-j}\right),\quad j<5,
 \quad e^{I_1(s)}\le e^2(1+\beta^2s^2/4),
\]
and \(e^{I_2(s)/2}\le e^{1+\gamma_E}(1+\beta|s|)\) give base upper numbers about 269.1, 4523.3, 3817.7 for K_1,C_1,K_2. The last inequality follows from I_2/2=gamma_E+log v−Ci(v) with v=beta|s|, the crude Ci(v)≥−1 for v≥1 (integration by parts for v≥2, elementary cos bound for 1≤v≤2), and a trivial bound for v≤1. After smoothing and harmless strict reserves we may use
\[
 K_1<300,\qquad C_1<5000,\qquad K_2<5000 .
\]
These padded inequalities use no numerical integration.

Take delta=epsilon=10^-7, the deep **polynomial** level exponent u_s=2.5*10^-8, gamma=u_s/120=2.0833...*10^-10, and model exponent d_B=10^-10. The actual x-sieve polynomial level from Section 3 is <N^u_s; the stopped d-products also below this level. The mixed BV condition u_s+d_B<epsilon/2 holds, and the period/diagonal exponents have fixed positive margins (retained slope minimum delta). The very small exponents are all fixed as N→infty. The ordinary cutoff beta>1/2+b holds. The total absolute omission budget is at most
\[
 52(5000\cdot10^{-7}+3000\cdot10^{-7})=.0416.
\]
Use the interval I=(.02N,.75N), so v=.75, iota=.73; the reflected output ratio 0.98/0.25=3.92 is within the source's permissible common factor-four interval. The positive branch r,x factorization and model comparisons are exactly those of the deep note.

**Concrete sufficient inequality.** For the actual nonnegative weights b_r=w_+(r),w_-(r) or theta(r)/L in their appropriate narrow fixed-h boxes, assume
\[
 \sum_{r\ne s}b_rb_s\!\left[\sum_{\substack{x\in I_r\cap I_s\\P^-(x)>N^\gamma}}
  \theta(N-rx)\theta(N-sx)-Y_{rs}J^{\rm lit}_{rs}\right]
 \le 10^{-19}\!\sum_{r\ne s} b_rb_sY_{rs}J^{\rm lit}_{rs}
          +o(\sigma^2 XH^2/L)
\]
uniformly over these actual boxes at fixed N. Only a small **fixed relative tolerance**, together with the indicated negligible absolute error, is requested; no lower pair estimate. By the explicit positive frontier, the upper polynomial excess satisfies the same type of upper with an additional <10^-37 X times the weighted J^lit sum (use J^U≥J^lit). We may safely budget relative coefficient 10^-18 against the upper main-scale bound using X instead of Y. The weighted local constant (40/9)e^-gammaEuler multiplied by the tiny product frontier and padded small-bin errors is <3.

Here is the total Cauchy budget, with narrow h fixed then decreased if needed. Lower-half long prime squared mean is ≤(v+o) X L, upper-half long weight Lw(x) has norm²≤v X L² G_j, G_j=sum |w(x)|²/x on its long interval. For lower bins Σ h/L→(.5−a)≤.5 and total over both signs sum W_j/R_j≤K_1; using two signs and Cauchy gives the lower factor sqrt(2v*3*C_1*.5*K_1). For upper bins Σ h/L→beta−.5=.401, and the overlap bound Σ h G_j≤(log(v/.02)+o_h(1))K_2 (each x lies in the central product intervals of that many log-spaced slope bins). The upper factor is sqrt(v*3*(beta−.5)*log(v/.02)*K_2). With padded values their sum D is
\[
 D<\sqrt{2\cdot .75\cdot3\cdot5000\cdot .5\cdot300}
     +\sqrt{.75\cdot3\cdot.401\cdot\log(37.5)\cdot5000}<1966.
\]
Therefore the normalized total modeled-error budget using epsilon_UP=10^-18 is at most
\[
 \frac{1966}{.73}\sqrt{\frac{10^{-18}}{2.5\cdot10^{-8}/120}}
  +o_h(1)+o(1)<.19+o_h(1)+o(1).
\]
Take h sufficiently small fixed so the padding remains <.25, then N sufficiently large. Combined with the .0416 absolute omission budget, (1−F1)'s absolute upper is <.3, hence F1>.7 on sufficiently large stipulated N. All constants have been deliberately overestimated, rather than finely optimized.

The displayed 10^-19 (or the polynomial version 10^-18) is a **sufficient** conservative relative tolerance for a specified actual weighted family. It is not a measured bound for the true prime-pair covariance: the currently established coarse sieve coefficient is far from this target. Its main advance over qualitative little-o requirements is a finite auditable budget without a 2^(1/delta) loss. No general Goldbach proof is claimed.
