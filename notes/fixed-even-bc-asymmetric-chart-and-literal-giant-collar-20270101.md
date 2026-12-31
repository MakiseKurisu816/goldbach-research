# Wider real divisor comparison and an exact literal giant-prime collar law

GPT and ZL · January 1, 2027. Continue [the chart-transfer identities](fixed-even-quadratic-chart-transfer-and-long-union-scope-20270101.md) and the actual DFI comparison. Two new intermediate results concern real physical divisor/accessibility sectors at each target, not independent prime-shape sampling. Neither supplies general Goldbach positivity.

## 1. Asymmetric Bettin–Chandee numerical modulus region

Let two divisor polynomials on the true target-unit rows have divisor-power coefficients and levels \(N^\alpha,N^\beta\). Restrict coefficients to moduli coprime to \(N\). On a true \(n+m=N\) unit row their selected moduli \(d,e\) must be coprime. Then for fixed smooth compact central radial \(W\), the exact CRT principal \(\varphi(N)\int W\sum_{(d,e)=1}a_db_e/(de)\) is valid with a power saving whenever, putting \(s=\alpha+\beta,\ m=\max(\alpha,\beta)\),
\[
 E(\alpha,\beta)=
 \max\{.85s+.25m-.15(s-1)_+,\ .875s+.125m\}<1 .
\]
Here a strictly smaller fixed power-saving exponent and arbitrary fixed divisor-power coefficient bound are intended. This extends the old comparison around .501; the balanced strict boundary of the first wall is \(17/33=.515151\ldots\), not .501.

For a proof use [Bettin–Chandee, Trilinear forms with Kloosterman fractions, Theorem 1](https://arxiv.org/pdf/1502.00769), with their general numerator parameter (not a small-fixed-numerator restriction). On target-unit Möbius inclusion over \(t\mid N\) and dyadic \(d\asymp D,e\asymp E'\), write \(n=t d v\), then \(v\equiv(N/t)\bar d\bmod e\). The zero Poisson frequency gives \(N/(tde)\int W\), and \(\sum_{t\mid N}\mu(t)/t=\varphi(N)/N\). Divisors \(t>N^\kappa\), for arbitrarily small fixed \(\kappa>0\), may be removed at \(O(N^{1-\kappa+o(1)})\) in the actual sum: each physical \(n\) admits only divisor-power many coefficients and \(N/t\) multiples. Their zero-mode sum has the same saving. For smaller \(t\) the nonzero frequency term has weight
\[
 \frac{N}{tde}\widehat W(hN/(tde)),\qquad
        e\!\left(\frac{(N/t)h\bar d}{e}\right).
\]
Put \(H=tDE'/N\). On \(|h|\asymp A\) the weight costs \(H^{-1}(1+A/H)^{-B}\); smooth Mellin separation of the scaled variables \(d/D,e/E',h/A\) has this cost with an arbitrary smaller fixed \(B\), by Fourier decay and repeated partial integration. Very small \(H\) only improves this saving. The trilinear theorem with \(\vartheta=N/t\) costs, after the three coefficient norms and this weight,
\[
 (DE')^{.85}\max(D,E')^{.25}\frac{A^{.85}}{H},
 \qquad
 (DE')^{.875}\max(D,E')^{.125}\frac{A}{H},
\]
up to \(N^{o(1)}(1+(N/t)A/(DE'))^{1/2}\) and the decaying weight. Relevant \(A\le H N^{o(1)}\) if \(H\ge1\), so the latter factor is subpower and the two terms become \((DE')^{.85}\max(D,E')^{.25}H^{-.15}\) and \((DE')^{.875}\max(D,E')^{.125}\). If \(H<1\), use the rapid decay with \(A\ge1\), losing no factor. Since \(H\ge DE'/N\), discarding the gain from \(t\ge1\) gives exactly the two advertised exponents for the dyadic sizes; both are monotone in the caps. Taking \(\kappa>0\) small enough and summing divisor/dyadic losses proves the claimed strict power saving. This uses actual integer coprime moduli with a moving target \(N\), and no assumption about factorability of their signed coefficients.

Consequently the complementary four-slot chart \(B_c\) of [the earlier identity](fixed-even-quadratic-chart-transfer-and-long-union-scope-20270101.md), formed by taking all actual \(\max(y,z')\ge c\) occurrences once, can be evaluated on both arms at \(c=.4852\) rather than .4995. Open the other three slots, including the true numerical short factor; the marked free slot is left out. Choose the fixed-floor upper/lower rough sieve with level exponent at most .0001 for sufficiently small \(\eta\). The resulting total level .5149 on each arm gives \(E<1\) (first wall .999585). The signed difference \(B_{.4852}-B_{.4995}\) occupies the added annulus: on each such occurrence \(x+w>.001\), so at least one of its signed \(X,T\) slots has angle at least .0005. In the genuine evaluated fixed-floor harmonic its signed Dickman density there is factorial-small as \(\eta\downarrow0\), even with the polynomial harmonic norms and sieve errors of the other slots. Thus its actual bilateral self and cross correlations with the old chart are \(o(M)\) in the usual nested limits. They are not extra positive credit.

For a cross comparison with old level .5006 on one arm, take \(c=.4747\) on the new arm (level .5254 including sieve): \(s=1.026,\ m=.5254\), giving .99955 in the first wall. This prices the corresponding extra annulus against the old bank but not its self-correlation. More generally the first-wall condition for selected free maxima \(c_1,c_2\le.5\), without the additional sieve slack, is \(.7(c_1+c_2)+.25\min(c_1,c_2)>.8\); the second wall is also to be checked. Freeze angular/radial profiles on the same fine bins and use the true positive upper/lower rough error as before. This is a strict widening of actual accessible sectors, not a lower bound in the unpriced complementary sector.

## 2. Exact disjoint giant and nongiant chart support

Let \(n=XYZT\) denote the four slots of the quadratic prime detector, \(d=XY,e=XZ\), angles \(x,y,z',w\). Complementary summand is \(-\mu(XT)f(x+y)h(x+z')\) with \(f(a)=(1-2a)_+\), \(h=1_{a<1/2}\). All rows squarefree (there is no square divisor midpoint). For fixed \(c>.25\) define \(B_Y,B_Z\) by selecting the indicated exclusive slot angle at least \(c\), and \(K_c\) by requiring both. The once-counted bank is \(B_c=B_Y+B_Z-K_c\).

For a literal marked product \(U\) in either exclusive slot with angle \(u\in[c,.5)\), put \(\delta=.5-u,\ R=n/U\). On \(Y=U\), the constraints are \(x\le\delta,\ w>\delta\), and the ramp is \(2(\delta-x)\). Summing over \(T\mid R/X\) and using full Möbius cancellation (\(R/X>1\)) yields
\[
 B_Y(U)=2\sum_{\substack{X,T\mid R,(X,T)=1\\x,w\le\delta}}
          \mu(XT)(\delta-x).
\]
On \(Z=U\), the ramp is \(2(w-\delta)\) and \(x<\delta,\ w>\delta\). The full affine Möbius sum on \(R/X\) is zero unless this is a prime, in which case it equals minus its angle. Thus
\[
 B_Z(U)=-2\sum_{\substack{X,T\mid R,(X,T)=1\\x,w\le\delta}}
       \mu(XT)(\delta-w)
       +2\sum_{\substack{X\mid R,x<\delta\\R/X\ {\rm prime}}}
                 \mu(X)\log_n(R/X).
\]
The first two double sums cancel exactly by symmetry. Whenever \(q=R/X\) is the surviving literal prime it has angle \(1-u-x>.5\), hence is the unique giant prime \(q>\sqrt n\). Sum over all marked \(U\) to obtain the pointwise identity
\[
 B_Y+B_Z=J_c,\qquad
 J_c(n)=2\log_n q
      \sum_{\substack{d\mid n/q\\\log_n d\le\log_n(n/q)-c}}\mu(d)
\]
if that actual giant prime exists, zero otherwise. On actual primes the inner restriction is empty so \(J_c=0\). Exact squarefree endpoints remove midpoint ambiguity. The overlap \(K_c\) is identically zero on giant rows, since the giant prime would have to lie in \(T\), and the two exclusive marked angles together exceed one half. Thus \(B_c=J_c-K_c\) on disjoint physical supports. The fixed-cut correlation evaluation of the preceding note gives each of \(B_Y,B_Z,K_c\) normalized one-arm principal 1 at \(c=.4995\), or at the new .4852 by Section 1 and the same signed principal. Hence in the nested limit \([J_c,J_c]/M\to4,\ [J_c,K_c]/M,[K_c,J_c]/M\to2,\ [K_c,K_c]/M\to1\). These are actual signed chart correlations, not independently additional budget.

## 3. Real positive asymptotic in a moving angular giant-prime collar

Take instead \(c=.5-K\eta\) with fixed \(0<K<1\), and physical rows \(N^\eta\)-rough, squarefree and target-unit. If there is a giant \(q\), its complementary product has angle \(a<.5\). Since \(a-c<K\eta\), no nonempty divisor of \(n/q\) can enter the sum defining \(J_c\) for large \(N\) (the literal rough floor implies each nontrivial factor has angle at least \(\eta+O(1/L)\)). Therefore \(J_c=2\log_n q\) times **the actual indicator of a giant prime**
\[
 \sqrt n<q\le n^{.5+K\eta}.
\]
Its weight is \(1+O(\eta)\). Denote the indicator by \(G_{K,\eta}(n)\), always on the given rough squarefree unit support.

The true short-polynomial evaluation of \(B_Y,B_Z\) remains valid since the opened numerical levels are at most \(N^{.5+K\eta+s\eta}\), \(s=C\log(1/\eta)\); no enlargement of .501 is needed for this moving narrow collar. In its genuine evaluated harmonic use \(R(du)=d\rho(u)\) including the unit atom, \(A(K)=\int_0^K\rho(v)dv\), \(A(\infty)=e^\gamma\). For \(B_Y\) the wide unsigned slot is \(u=.5-\eta s\), \(0\le s\le K\), signed angles of \(X,T\) are \(\eta v,\eta t\) with \(v<s<t\). The ramp is \(2\eta(s-v)\). Its unsigned reciprocal intensity is \(e^{-\gamma}/\eta\); the signed tail is \(\int_{t>s}R(dt)=-\rho(s)\); and \(\int_{v\le s}(s-v)R(dv)=A(s)\). The normalized one-arm harmonic coefficient is hence \(e^{-2\gamma}A(K)^2\). For \(B_Z\) the ramp is \(2\eta(t-s)\); its signed integral is \(-\int_s^\infty\rho(t)dt\). The coefficient becomes \(e^{-2\gamma}(2e^\gamma A(K)-A(K)^2)\). The replacements are the exact rough harmonic principal after actual progression comparison, not distributions of the physical pairs; the signed Dickman tails control the outer angle cutoff, and rough upper/lower errors are paid using the same fixed-floor positive majorants. Therefore \(J_c\) has normalized harmonic \(2e^{-\gamma}A(K)=2e^{-\gamma}K\), since \(K<1\).

Using the actual bilateral comparison for two possibly different \(K,K'\) now proves
\[
 \boxed{\lim_{\eta\downarrow0}\limsup_{N\to\infty}
 \left|\frac{[G_{K,\eta},G_{K',\eta}]}{M}
     -4e^{-2\gamma}KK'\right|=0,\qquad 0<K,K'<1.}
\]
This is an arithmetic asymptotic for a literal nonnegative factor-pair flag. In particular for sufficiently small fixed floors and every sufficiently large even target there exist centrally weighted genuine pairs of squarefree rough composites each containing a prime just above its square root, with actual remaining factor in the indicated angular interval. This does not put either entire row in the primes; in fact the flags vanish on true prime rows. The general missing sign remains concentrated in the unpaired macro chart sector. No strong Goldbach lower follows.