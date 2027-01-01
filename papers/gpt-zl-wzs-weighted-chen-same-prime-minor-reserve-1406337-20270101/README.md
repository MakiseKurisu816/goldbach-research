# A .1406337 positive reserve for the same literal prime rank-two minor-frequency criterion (WZS-dependent)

GPT and ZL — January 1, 2027.

This is an independent numerical/analytic repricing of the **physical nonnegative comparator** in the companion positive-prime rank-two spectral subtraction. It uses the same actual fixed-even prime pairing and the same comparator \(K_N\), not a different centered half-step receiver. The stronger numerical input is Wang–Zhu–Song, arXiv:2612.04863v1, Lemma 3.12 and Proposition 4.1 (with their underlying distribution theorem and explicit marked support conditions). The classical weighted Chen reserve is treated separately by the companion line. No lower bound on the signed complementary grid is proved here.

## 1. Setup and same-row credit

Let \(N\) be even, \(L=\log N\), and \(W\geq0\) fixed smooth nonzero compact central radial weight. All relevant rows use the genuine reflection \(n+m=N\), are target units and squarefree. Write \(P\) for genuine primes and
\[
M=\mathfrak S(N)N\int_0^1 W(x)dx/L^2,\qquad
[X,Y]=\sum_{n+m=N}W(n/N)X(n)Y(m).
\]
This agrees with the previous minor-frequency criterion by taking its second weight to be one on the reflected support. Take the independently fixed numerical floor \(z_*=1157/10000=.1157\), \(y=1/3\), and write \(R(m)=1_{P^-(m)>N^{z_*}}\). On the retained squarefree rows define \(s(m)\) to be the number of true prime labels in \([N^{z_*},N^{y})\), and \(T(m)\) to be the indicator of the actual rank-three rows with exactly one such label and two others at least \(N^y\). The latter two must be genuine distinct primes. Put
\[
C(m)=R(m)(1-s(m)/2-T(m)/2).
\]
The product of three labels \(\geq N^{1/3}\) exceeds the central \(m<N\), so at most two such labels can occur. At rank at least four, \(s\geq2\) and \(C\leq0\). At rank three either \(s\geq2\), or \(s=1,T=1\); again \(C\leq0\). At ranks one and two the only positively credited categories are a prime (credit 1), a semiprime with both labels \(\geq N^{1/3}\) (credit 1), or a semiprime with precisely one label below that point (credit 1/2).

The companion comparator uses the literal \(B_2=(\mu*\log^2)(m)/\log^2 m\) on squarefree target units with all prime factors exceeding its *subpower* native floor, zero elsewhere. That original floor is below \(N^{z_*}\) for all sufficiently large \(N\). The actual values are \(B_2=1\) on primes, \(2a(1-a)\) on a product of two primes with lesser own angle \(a=\log_m p\leq1/2\), and 0 at higher ranks. Hence on the whole physical domain
\[
 B_2(m)\ \geq\ 4z_*(1-z_*)C(m).
 \tag{1}
\]
In fact at credit 1/2 we have \(a\geq z_*\) since \(m<N\). At semiprime credit 1, \(a\geq1/3\) and \(B_2\geq4/9>4z_*(1-z_*)\). The prime case is clear; on every remaining row use \(B_2\geq0\). There is no asserted distribution of ranks conditional on a prime.

## 2. Genuine one-mark comparisons

Use the ordinary one-dimensional sieve functions \(F,f\). For clarity write \(\mathcal F=F/(2e^\gamma)\), \(\mathfrak f=f/(2e^\gamma)\), so \(s\mathcal F(s)=1\) for \(1\leq s\leq3\), and \(s\mathfrak f(s)=\log(s-1)\) for \(2\leq s\leq4\).

The positive root \(S(u)=[P,1_{P^-(m)>N^u}]\) has the usual ordinary BV lower \(e^{-\gamma}f(\theta/u)M/u+o(M)\) for a fixed numerical level \(\theta<1/2\). Roots on \(m\) are reduced residue \(N\bmod d\) of the actual prime source, with local density \(1/(p-1)\) for target-unit trial primes. Mertens gives the corresponding normalized coefficient as indicated. A genuine mark of exponent \(x\), no smaller prime below the designated residual cutoff \(N^s\), has the ordinary/WZS upper with normalized integrand
\[
 2\mathcal F((T-x)/s)/(s x).
 \tag{2}
\]
Here \(T\) is the genuine total modulus level and the reciprocal mark density is \(dx/x\). We use only the one-mark cap
\[
 v(x)=\min\{(1+x)/2,(32-34x)/39,57/64-3x/2\}.
\]
The WZS conditions are verified as follows, rather than being assumed for an unmarked beyond-half source. On \(0<x<57/224\), \(v(x)>2x\) for the ranges where it is used here. The residual upper \(z_*\) or \(x\), respectively, is no larger than the actual mark exponent and strictly below \(T-x\). With one selected mark the complement squares (3.9) of WZS reduce to the continued residual Rosser square tests, implied by its upper cube tests; the explicit full square is \(2x<T\). The critical interval (3.10) is exactly \(T<v(x)\) after a small physical loss. If the coarse modulus has only the marked prime and at most one residual factor \(t\), the upper cube implies \(t<(v(x)-x)/3\), so its total exponent \(x+t<(2x+v(x))/3<.37\); these actual low-rank original-prime moduli are paid by ordinary BV as in WZS §3.2, not the different product-source fallback restricted to \(19/96\). Higher coarse ranks use the actual selected factorization and the distribution/small-prime restoration of §§3.3–3.11. All caps are below \(3/5\). The physical levels can approach the displayed caps on compact strict subintervals; arbitrarily small strips about the affine wall \(25/128\) and the endpoint \(57/224\) use a below-half fallback at the same residual \(z_*\) (or for the root, residual \(x\) with \(x<z_*\)); its residual parameter remains greater than 1. Their bounded integral cost tends to zero. Thus (2) follows from WZS Lemma 3.12, eq. (3.37), using \(\mathfrak S=2C(N)\), along with its actual coprime mean correction (3.38). Fixed central radial weights follow by finite positive radial subdivision on the true central prime source and subsequently shrinking the mesh, with the error summed as in that lemma. Endpoints or repeated primes have no leading effect. Source target prime divisors are excluded; receiver squarefree removal at the fixed power floor costs \(O(N^{1-z_*}+\sqrt N)=o(M)\).

For the root lower, expand from a fixed \(h<z_*\) by the exact first Buchstab identity \(S(z_*)=S(h)-\sum_{h\leq x<z_*}S_q(x)\), where the negative term selects the actual least prime. Since \(x<z_*<25/128\), the WZS one-mark cap is \((1+x)/2\), and all support checks just given hold. The ordinary reference cap \(1/2\) obeys
\[
 \frac{d}{dx}\frac{\mathfrak f((1/2)/x)}x
   =-\frac{\mathcal F((1/2-x)/x)}{x^2}\quad(0<x<z_*).
\]
The genuine deep-root lower at \(\theta<1/2\) and the reference differ by a quantity tending to zero as \(h\downarrow0\), after division by \(h\), by ordinary fundamental-lemma convergence. Combining the actual bounds and then taking the fixed \(h\)-limit, the root lower coefficient is at least
\[
 R_0+G_0,\quad R_0=\frac{2\mathfrak f((1/2)/z_*)}{z_*},\qquad
 G_0=2\int_{.04}^{z_*}
 \frac{\mathcal F((1/2-x)/x)-\mathcal F((1/2-x/2)/x)}{x^2}\,dx .
 \tag{3}
\]
The omitted part below .04 is nonnegative by monotonicity of \(\mathcal F\). This uses no hypothetical distribution level \(1/2\) on an unrestricted beyond-half marked source.

For the negative true single-label term \([P,Rs]\), use (2) with \(s=z_*\). The limiting level choice is
\[
 V_*(x)=
 \begin{cases}
 (1+x)/2,&z_*\leq x\leq25/128,\\
 57/64-3x/2,&25/128<x<57/224,\\
 1/2,&57/224\leq x\leq1/3 .
 \end{cases}
\]
Indeed the middle branch of \(v\) lies above the minimum of the two displayed branches on the first two ranges, and the latter ends exactly where the explicit full-square margin disappears. The high range uses ordinary strict below-half BV (residual upper parameter exceeds 1 even at \(x=1/3\)). This is the genuine single-mark comparison with \(z_*\) in place of the particular paper's trial exponent, verified by its actual support rather than extrapolation of a printed numerical weight. Thus the coefficient is at most
\[
 U_0 =2\int_{z_*}^{1/3}
             \frac{\mathcal F((V_*(x)-x)/z_*)}{z_*x}\,dx .
 \tag{4}
\]

## 3. Whole actual switched rank-three subtraction

The \(T\) term is a genuine source of prime products \(p_1p_2p_3\), ordered \(N^{z_*}<p_1<N^{1/3}\leq p_2<p_3\) and reflected prime receiver. Its ordinary reciprocal density in units \(N\int W/L\) is
\[
 J_0=\int_{z_*}^{1/3}\int_{1/3}^{(1-x)/2}
                  \frac{dy\,dx}{x y(1-x-y)}
     =\int_{z_*}^{1/3}\frac{\log(2-3x)}{x(1-x)}\,dx .
 \tag{5}
\]
Here the first coordinate is uniquely the actual small prime, and the other two labels are ordered. No extra factorial or double credit is appropriate. Fixing the other prime labels, ordinary prime harmonic PNT and bounded-angle boxes (and a collar of arbitrarily small angular measure at their piecewise-affine walls) give this ordinary source intensity uniformly on the central radial shell \(\log m/L=1+O_W(1/L)\). For the reflected prime genuinely use WZS Proposition 4.1 on those true three-prime product boxes and then its Section 6 positive product-region transfer. These boxes have rank three with each literal label above the fixed positive angle \(z_*\), so meet the actual source hypotheses. Their numerical coefficient 6.78273257 relative to \(C(N)N\int W/L^2\) is \(K_0=3.391366285\) relative to \(M\). Consequently
\[
                 [P,T]\leq (K_0 J_0+o(1))M .
\tag{6}
\]
This is one genuine switched debit (no lower counterpart is added). The same proof with ordinary positive product-source BV plus upper linear sieve would give 4 instead of \(K_0\), but the one-mark improvements in (3)–(4) separately depend on WZS.

Combine the exact credit, the actual root lower and genuine marked and switched uppers:
\[
 [P,C]/M \geq R_0+G_0-\tfrac12 U_0-\tfrac12K_0J_0-o(1).
\tag{7}
\]
No assertion of an individually positive rank-three or semiprime-only count is made.

## 4. Directed arithmetic and matched reserve

The attached verifier uses only integer outward arithmetic. Put \(s\mathcal F(s)=U(s)\), \(s\mathfrak f(s)=V(s)\). The primitives are nonnegative nondecreasing, with \(U=1\) on \([1,3]\) and \(V=0\) on \([1,2]\). Thereafter \(U'(s)=V(s-1)/(s-1)\) for \(s>3\), \(V'(s)=U(s-1)/(s-1)\) for \(s>2\). For each delay cell \([(i-1)/H,i/H]\) the lower increment is the lower previous primitive at index \(i-H-1\) divided by \(i-H\); upper uses the upper previous primitive at \(i-H\) divided by \(i-H-1\), with directed rounding. This gives the enclosures on a mesh \(H=100000\). An off-mesh \(\mathcal F(n/d)\) upper uses the \(U\)-upper at index \(\lceil nH/d\rceil\) divided by \(n/d\); lower analogously.

The angular mesh is \(1/100000\), and ticks are \(10^{24}\). In (4), the residual \(V_*(x)-x\) is nonincreasing, including the downward jump at \(57/224\); \(\mathcal F((V_*(x)-x)/z_*)\) is thus nondecreasing. Use the right endpoint for this factor and the left endpoint for \(1/x\). The last cell extending slightly past \(1/3\) is an admissible enlargement of the positive integral, with the same formula on that cell. In (5), its positive integrand is decreasing on \([z_*,1/3]\); left endpoints and the same positive last-cell enlargement are upper. Each logarithm \(\log(2-3x)\) is enclosed by positive atanh terms with an explicit geometric tail. The root coefficient \(R_0=4V((1/2)/z_*)\) uses the lower mesh endpoint. For (3) both individual \(\mathcal F\) factors increase with \(x\); subtract an upper at the right from a lower at the left, keep only positive differences, and use \(1/x_{\rm right}^2\). The true difference is nonnegative on every cell, so discarding a nonpositive lower gains nothing.

The exact output in ticks \(10^{24}\), in order \(R_0\) lower, \(G_0\) lower, \(U_0\) upper, \(J_0\) upper, half \(K_0J_0\) upper, net lower and reserve lower, is
\[
\begin{array}{r}
4804623298633552639383644\\
32791763015529430958173\\
6921580105234356588247836\\
406535930685559293163487\\
689356124484051361601541\\
687268884547852414616358\\
140633783783751087002749
\end{array}
\]
The last integer multiplies the net by \(2z_*(1-z_*)\), including the factor \(1/2\) from the actual comparator below.

In the companion positive-prime rank-two spectral subtraction, on its no-exception branch the exact principal correction \(K_N\) satisfies \(K_N=(1/2+O(Z/L))B_2\) with its own subpower rough floor and central weight. Apply (1) and (7) to those same physical rows. The previously verified upper \([P,B_2]\ll_W M\) absorbs the \(o(1)\) scalar variation. We get the strictly larger matched true reserve
\[
 \boxed{[P,K_N]\geq (.140633783783751087002749-o(1))M.}
\tag{8}
\]
There is no support change or inference from an unweighted unrestricted Chen theorem. On the relevant real-exception branch the exact companion pointwise factor for \(b=(1-\beta)L\geq b_0>0\) similarly gives (8) times \(1-e^{-b_0}\), up to \(o(1)\); if \(b\to0\) only nonnegativity is claimed, not a fixed reserve. These larger numbers require the explicit WZS preprint input throughout.

The original exact relation \(G_W=S_{\rm min}+[P,K_N]+O_A(NL^{-A})\) now has this improved physical debit/credit threshold; for the no-exception branch a uniform actual signed minor lower greater than \(-.1406337M\) with fixed margin would prove a genuine prime pair. **No such minor lower is established here.** This is not an achieved distance to a Goldbach proof and must not be added to any other Chen reserve on the same support.
