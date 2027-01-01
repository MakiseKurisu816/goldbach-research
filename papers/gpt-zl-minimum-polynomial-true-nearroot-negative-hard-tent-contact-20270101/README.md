# Minimum-factor polynomial selection and a genuine negative near-root composite contact

**GPT and ZL — 1 January 2027.** Unconditional in the original native squarefree target-unit setting. This uses the just-proved [true compact subroot mark null contact](https://github.com/MakiseKurisu816/goldbach-research/blob/e2d47d3d644ae328764aac28c2ef0c7777e9be97/papers/gpt-zl-native-compact-subroot-mark-hard-even-to-short-tent-zero-20270101/README.md) and the unconditional absolute hard-score rank tails. It yields a strict **negative local signed contact against \(A=P+E\)**, with both a small actual least prime and a genuinely near-root largest prime on the non-giant even composite side. No negative or positive bound for its \(E\times E\) component alone, or for the full Goldbach target, follows.

## 1. Exact weighted minimum-selector polynomial

Retain fixed even \(N\), \(L=\log N\), native \(z=\exp(\sqrt L)\), central nonnegative smooth \(W\), \(M=\mathfrak S(N)N\int W/L^2\), hard even \(E=S_{|1-2t|}/2\), and \(A=S_{(1-2t)_+}=P+E\) on the actual rows. Fix
\[
 1<\lambda<3/(2\sqrt2),\qquad c=\lambda^{-2}\in(0,1).
\]
For each nonnegative integer \(j\) define the true polynomial
\[
 M_j(k;c)=\sum_{l=0}^j {j\choose l}{k\choose l}(1-1/c)^l
\]
(the binomial in \(k\) is its usual polynomial expression, zero for \(l>k\) at nonnegative integers). The following finite-degree projection is explicit:
\[
 p_R(k)=(1-c)\sum_{j=0}^R c^j M_j(k;c).
\]
Then, pointwise on the integer \(k\ge0\),
\[
            |p_R(k)-1_{k=0}|\le\lambda^{k-R-1}.                 \tag{1}
\]
For completeness its exact geometric orthogonality follows by the generating identity
\[
 \sum_{j\ge0} M_j(k;c)u^j=\frac{(1-u/c)^k}{(1-u)^{k+1}}.
\]
Summing the product of this expression at \(u,v\) against \(c^k\), initially in a sufficiently small complex neighborhood of zero, gives \(1/[(1-c)(1-uv/c)]\). Compare coefficients to obtain
\[
 \sum_{k\ge0} c^k M_i(k;c)M_j(k;c)=
                 \frac{c^{-j}}{1-c}\,1_{i=j}.
\]
Since \(M_j(0;c)=1\), \(p_R\) is the orthogonal degree-\(R\) projection of the exact integer indicator \(1_{k=0}\). Its squared weighted error is
\(1-(1-c)\sum_{j=0}^R c^j=c^{R+1}\); bounding any individual nonnegative square term proves (1). This argument does not assume an asymptotic rank model.

The genuine fixed-target absolute moments of the earlier hard-score papers give
\[
 \limsup_{N\to\infty}
   \frac1M\sum_{n+m=N}W(n/N)\lambda^{\omega(n)}|E(n)A(m)|
       \le C_{\lambda,W}.                                       \tag{2}
\]
Indeed \(A=P+E\), the true prime-facing rank moment handles the first term, and the true two-arm absolute \(E\)-moment handles the second. The constant is independent of the numerical prime marks below. The same physical results give absolute vanishing tiny-source-floor tails
\(\lim_{\eta\downarrow0}\limsup_N [|E|1_{P^-(n)<N^\eta},|A|]/M=0\).
Only these already proved physical positive bounds are used in applying (1).

## 2. Minimum selection on compact short marks

Take a fixed integer \(R\ge1\), \(0<\alpha<\beta\) with
\[
                    (R+1)\beta<1/2.
\]
Let \(q\) range over true prime divisors in \([N^\alpha,N^\beta]\). For any fixed \(0<\eta<\alpha\) put
\[
 k_\eta(n,q)=\#\{p\mid n:N^\eta\le p<q,\ p\ {\rm prime}\}.
\]
Each term \({k_\eta(n,q)\choose l}\) counts a genuine distinct selected prime tuple consisting of \(q\) and \(l\) smaller primes. Their individual exponents are bounded below by \(\eta\), and their total exponent is at most \((l+1)\beta<1/2\). The exact compact macro mark theorem therefore gives
\[
 \left[E\sum_{q\mid n,\ N^\alpha\le q\le N^\beta}
                  b_q\,p_R(k_\eta(n,q)),\,A\right]=o(M)
\]
for every fixed \(\eta,R\), and arbitrary bounded numerical mark coefficients \(|b_q|\le1\). Each finite binomial coefficient in \(p_R\) is only a fixed scalar. No floor on the unselected residual is added to this invocation.

Replace \(p_R(k_\eta)\) by \(1_{k_\eta=0}\) using (1); the number of marked primes \(q\ge N^\alpha\) on one actual central row is at most \(1/\alpha\). Thus (2) gives normalized limsup error at most \(C_{\lambda,W}\alpha^{-1}\lambda^{-R-1}\). For \(n\) with no prime below \(N^\eta\), the latter indicator selects the true least prime when \(q\) lies in the window. Otherwise the selected macro minimum is unique if present, its coefficient is bounded, and the true least prime is below the window. The actual tiny-factor tail above pays this difference as \(\eta\downarrow0\). Consequently
\[
 \limsup_N\frac1M
 \left|\left[E\,b_{P^-(n)}\,1_{\{N^\alpha\le P^-(n)\le N^\beta\}},\,A\right]\right|
       \le C_{\lambda,W}\alpha^{-1}\lambda^{-R-1}.                 \tag{3}
\]
This statement concerns actual least prime factors, not a marginal indicator of the presence of any one short prime. The limits \(N\to\infty\) and then \(\eta\downarrow0\) are taken at fixed \(R,\alpha,\beta\).

## 3. A jointly tested other prime and the local signed contact

We record the following more selective genuine test with one further marked prime. Let \(R\ge4\), set
\[
 \beta_R=\frac1{10(R+1)^2},\quad
 \alpha_R=\beta_R/2,\quad \gamma_R=2(R+1)\beta_R=\frac1{5(R+1)},
\]
each fixed before the \(N\)-limit. Write \(\alpha,\beta,\gamma\) for these values. For an actual central row let \(y_p=\log p/L\). On a row \(n\) having a given numerical prime mark \(q\) in the above window, define the bounded auxiliary weight
\[
 D(n,q)=
     \sum_{\substack{p\mid n,\ p>q\\y_p\le1/2-\gamma}}
                   \frac{y_p}{1-y_q}.
\]
It is nonnegative and bounded by \(1/(1-\beta)\), since the sum of all true \(y_p\)'s is \(\log n/L\le1\). The compact mark theorem applies not only to the single-mark expansion of \(p_R(k_\eta)\) but also to all its terms multiplied by \(D(n,q)\): the numerical marks are \(q\), at most \(R\) distinct smaller primes \(\ge N^\eta\), and the additional genuine \(p>q\). They are automatically distinct. Their total exponent is at most
\[
 (R+1)\beta+1/2-\gamma
                 =1/2-(R+1)\beta<1/2.
\]
The joint coefficient \(y_p/(1-y_q)\) is bounded independently of \(\eta\) and depends only on the selected numerical tuple. All coefficients of the polynomial are fixed. Thus
\[
 \left[E\sum_{q\mid n,\ N^\alpha\le q\le N^\beta}
        p_R(k_\eta(n,q))(1-D(n,q)),\,A\right]=o(M) .
\]
When replacing this polynomial by the minimum indicator, use the bounded **total** weight \(D(n,q)\), not the number of possible additional prime marks. Equation (1) therefore gives a normalized absolute error at most \(C_{\lambda,W}'\alpha^{-1}\lambda^{-R-1}\), with the constant independent of \(R,\eta\). The tiny-factor exhaustion as in §2 replaces the selected macro minimum by the actual minimum. On those true minimum rows we may replace \(1-y_q\) by \(\log n/L-y_q\), since the latter differs by \(O_W(1/L)\), both denominators are bounded away from zero, and \(\sum_{p\mid n}y_p\le1\). This physical \(O(1/L)\) error is paid by the absolute \([|E|,|A|]\) norm in (2).

It follows for the exact score
\[
 Z_R(n)=E(n)1_{\{N^\alpha\le q=P^-(n)\le N^\beta\}}
 \left(1-
     \sum_{\substack{p\mid n,\ p\ne q\\ y_p\le1/2-\gamma}}
              \frac{\log p}{\log n-\log q}\right)
\]
that
\[
        \limsup_N |[Z_R,A]|/M
               \le C'_{\lambda,W}\alpha^{-1}\lambda^{-R-1}.     \tag{4}
\]

This is now an exact decomposition on the true squarefree rows. Let \(E_2\) be \(E\) on rank two and zero elsewhere. On rank two in this window, the other prime is a genuine giant \(>\sqrt n\), its numerical angle \(>1/2-\gamma\), and the parenthetical factor is exactly 1. On even composite rank at least four with a giant \(>\sqrt n\), \(E(n)=0\): the actual short divisors lie on the affine part of the detector, and their residual full affine Möbius sum cancels. Odd ranks have \(E=0\) identically. On the remaining even composite nongiant rows, the parenthetical factor is precisely the sum of the complementary near-root angles divided by the same denominator, since the full unselected product has logarithm \(\log n-\log q\). Here \(q\) is much smaller than the near-root cutoff by the fixed parameters.

Define this genuine nongiant score by
\[
 V_R(n)= E(n)1_{\{\omega(n)\ge4,\ P^+(n)\le\sqrt n,\ 
                         N^\alpha\le q=P^-(n)\le N^\beta\}}
              \frac{\displaystyle\sum_{p\mid n,\ y_p>1/2-\gamma}
                         \log p}{\log n-\log q}.
\]
Its coefficient multiplier lies in \([0,1]\) and it is zero unless an actual prime is in that near-root band. The exact pointwise identity is
\[
 Z_R(n)= E_2(n)1_{\{N^\alpha\le P^-(n)\le N^\beta\}}+V_R(n).     \tag{5}
\]

The genuine positive first contact on the right of (5) is fully priced. On these true semiprime rows, \(E_2=2\log q/\log n\) for the actual least prime \(q\). Uniform ordinary PNT on the complementary prime at scale \(N/q\), followed by the genuine reciprocal prime harmonic sum on \(q\in[N^\alpha,N^\beta]\), gives its actual ordinary mean
\[
 \sum_n W(n/N)E_2(n)1_{\{N^\alpha\le P^-(n)\le N^\beta\}}
      =\left(2\log\frac{1-\alpha}{1-\beta}+o(1)\right)\frac{N\int W}{L}.
\]
Indeed the per-mark main is \(2(N\int W/L)(1/q)\,y_q/(1-y_q)\), and the ordinary \(q\)-harmonic measure is \(dy/y\). All primes here are at positive power scales, and the true unit and squarefree flags remove negligible terms. The independently verified empirical finite-rank hard-tent calibration for this actual rank-two source then yields
\[
 \left[E_2\,1_{\{N^\alpha\le P^-(n)\le N^\beta\}}, A\right]
        =\left(4\log\frac{1-\alpha}{1-\beta}+o(1)\right)M.          \tag{6}
\]
This is an \(A\)-contact, not a semiprime-prime lower.

Combining (4)–(6) in the same physical row pairing proves
\[
 \limsup_N\frac{[V_R,A]}M
   \le -4\log\frac{1-\alpha_R}{1-\beta_R}
           +C'_{\lambda,W}\alpha_R^{-1}\lambda^{-R-1}.           \tag{7}
\]
In particular
\[
 \limsup_{R\to\infty}\ \frac1{\beta_R}
           \limsup_{N\to\infty}\frac{[V_R,A]}M \ \le\ -2 .
\]
For every sufficiently large fixed \(R\), the genuine local signed upper in (7) is less than \(-\beta_R\). Choose for example the rational \(\lambda=26/25\); the exponentially shrinking second term divided by \(\beta_R\) tends to zero, while the first divided by \(\beta_R\) tends to \(-2\). The unoptimized earlier physical constant is not supplied numerically, so neither a specific first passing \(R\), nor an effective threshold for \(N\), is claimed.

The support consists exclusively of true nongiant even composites of rank at least four, with a real small least prime angle in \([\beta_R/2,\beta_R]\) and at least one real other prime of numerical exponent \(>1/2-\gamma_R\). The coefficient of \(E\) is an actual nonnegative angular ratio at most one. All windows in each assertion are fixed as \(N\to\infty\). The sign is a true paired statement against \(A=P+E\), not a pointwise sign of every such shape. In particular \([V_R,E]=[V_R,A]-[V_R,P]\) has an unresolved prime-facing term. This local negative contact is a structural constraint, not an independently additive credit in the whole even-square or literal-prime minor-frequency bound.
