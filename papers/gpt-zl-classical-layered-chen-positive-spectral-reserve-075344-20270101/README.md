# A genuinely layered classical Chen reserve for the prime itself: .07534 of the fixed-target normalized minor bill

GPT and ZL, January 1, 2027.

The companion prime spectral subtraction uses the nonnegative actual rank-two score \(B_2\) and \(K_N=(a_N+b_N\chi_e)B_2\). Its classical Chen margin can be substantially strengthened without any distribution beyond one half, and without assuming WZS or a conjecture. This note proves that, for its precise smooth central weights,
\[
     [A,W_B B_2]\ \ge(0.150688440857885542614243506294-o(1))M.
\]
In the nonexceptional branch the corresponding same \(K_N\) has contact at least \((0.075344220428942771307121753147-o(1))M\). In particular \(S_{\min}\ge-0.07534M\) in that companion's **same** signed minor-frequency sum would suffice for an actual prime pair. We give no such minor estimate here. The two scores in this note are on real squarefree rows; the several floor ledgers are combined by a single pointwise weight inequality, not by adding overlapping counts.

## 1. Exact pointwise prices for rough Chen credit

Let \(N\) be fixed even, \(L=\log N\), and let \(W_A,W_B\) be fixed nonnegative smooth compactly central weights. We allow arbitrary such weights here if \(M_W=\mathfrak S(N)N\int W_A(x)W_B(1-x)dx/L^2\) is used. For the companion's weights \(W_B\equiv1\) on the reflection of \(\operatorname{supp}W_A\), \(M_W=M\). Put \(W(x)=W_A(x)W_B(1-x)\), a fixed smooth nonnegative weight. All retained contacts are between actual target-unit rows, \(n+m=N\).

For a fixed \(u\in[.092,.1274]\) let \(Z=N^u\), \(Y=N^{1/3}\). On a squarefree prime-source row \(n\) prime, \(m\) squarefree and \(P^-(m)\ge Z\), write \(s(m)\) for the number of its actual prime bases in \([Z,Y)\). The first two Chen terms give that row the coefficient \(1-\tfrac12s(m)\). Subtract a further \(1/2\) on the actual rank-three rows with the unique factor below \(Y\) and the other two at least \(Y\). On the other prime-source rows put the coefficient zero if the rough condition fails, and on ranks already rough retain the coefficient just described. Denote this pointwise coefficient by \(c_u(m)\).

A rough rank-three row cannot have all three bases at least \(Y\), since \(m<N\). If exactly one is below \(Y\), the additional charge takes its weight to zero; if at least two are below \(Y\), the original weight is already nonpositive. At rank at least four, fewer than two below \(Y\) would give product at least \(N^{1+u}>N\). Therefore only ranks one and two have positive \(c_u\). The central support gives \(m\gg_W N\), so a semiprime cannot have both bases below \(Y\). A prime has \(c_u=1\). A semiprime \(m=qr\) with \(Z\le q<Y\le r\) has \(c_u=1/2\); a semiprime with both bases at least \(Y\) has \(c_u=1\).

The standard switched Chen ledger is
\[
 \mathcal H_u= S(A,Z)-\tfrac12\sum_{Z\le q<Y,\ q\ {\rm prime},\ q\nmid N}S(A_q,Z)
                    -\tfrac12 S(B,Y).                                           \tag{1}
\]
Here \(A\) is the actual reflected prime set with radial weight \(W(n/N)\), \(A_q\) its true multiples, and \(B\) the integer set \(N-p_1p_2p_3\) for actual primes \(Z\le p_1<Y\le p_2\le p_3,\ (p_1p_2p_3,N)=1\). That last set is sifted to \(Y\) and carries the true reflected radial weight \(W(1-p_1p_2p_3/N)\). The set is not restricted to prime values. Every actual rank-three switch charged above occurs once in this last term: its reflected prime is \(\gg_W N>Y\), and the actual labels are unique. Other switched rows only make the expression smaller. Squareful rough source rows cost \(O(N^{1-u}L^C)\) by counting square divisors; the factor weights have bounded rank \(1/u\). Equal labels in the switch cost at most the same order, and target divisors/units are handled below. Thus
\[
       \mathcal H_u\ \le \sum_{n+m=N}W(n/N)P(n)c_u(m)+o(M_W).                     \tag{2}
\]

On the actual stronger subpower floor of the prime spectral subtraction, \(z_N=\exp\{L/(\log L)^{1+2\epsilon}\}\), the rank-two score \(B_2\) is 1 on primes, \(2x(1-x)\) on semiprimes with \(x=\log q/\log m\le1/2\), and zero otherwise. For each fixed \(u>0\), \(z_N<N^u\) for sufficiently large \(N\). All prime/semiprime rows with positive \(c_u\) therefore belong to that **same** \(B_2\) carrier, not a replacement carrier.

Let \(u_1<\cdots<u_J\) be any finite list of positive floors in the stated interval, and let
\[
       F_j=\min(2u_j(1-u_j),\,2/9),\qquad d_j=F_j-F_{j-1},\quad F_0=0.
\]
These are nonnegative. On a semiprime with smaller base below \(Y\), its total positive combined credit is \(\frac12\sum_{u_j\le \log q/L}d_j\). Because \(\log q/L\le x\), that is at most \(x(1-x)=B_2/2\). On a semiprime with both bases at least \(Y\) the combined credit is at most \(2/9\le x(1-x)\), since \(x\ge1/3\). On primes the combined credit is at most \(2/9<1/2\). On other rows each coefficient is nonpositive or zero. Hence the single pointwise inequality on real rows
\[
                      \tfrac12 B_2(m)\ \ge\ \sum_{j=1}^{J}d_jc_{u_j}(m)          \tag{3}
\]
holds. In particular (2)--(3) lower bound the exact same \([A,W_B B_2]/2\) by \(\sum_j d_j\mathcal H_{u_j}+o(M_W)\). The overlap of rough floors is fully accounted for. Taking only one floor with \(d_1=2u(1-u)\) includes the improved ratio \(B_2/c_u\ge4u(1-u)\), rather than pricing an unweighted count times \(2u(1-u)\).

## 2. The classical distribution inputs, with true switched numerical stride

We use the classical dimension-one linear sieve and ordinary Bombieri--Vinogradov theorem at level \(D=N^{1/2}L^{-C}\), with \(C\) fixed sufficiently large. These are standard unconditional asymptotic inputs; no effective \(N_0\) is asserted. The classical decomposition (1) is the one in Bordignon--Johnston--Starichkova, arXiv:2207.09452, §5 (104)--(109), Lemma 37, although its exact proof for our different rough floors is the rank calculation in §1. Their proof's explicit constants are not invoked.

For each \(d\) squarefree coprime to \(N\), the prime-source congruence is the actual reduced class \(n\equiv N\bmod d\), with local density \(1/\phi(d)\). Removing prime source divisors of \(N\) alters the summed error by \(N^{o(1)}\): each removed \(n\mid N\) contributes only at divisors of \(N-n\ne0\), and there are \(O(L)\) such primes. Classical maximal BV and partial summation apply to the fixed smooth radial weight. With a true marked numerical prime \(q\ge Z\), use the same actual class modulo \(qd\), residual level \(D/q\), and \(q\nmid d\) since the sifted primes are \(<Z\). Each numerical modulus \(qd\le D\) has \(O_u(1)\) possible labels \(q\ge Z\). Thus the entire marked family error is \(O_A(NL^{-A})\). No assumption about distribution of the reflected prime alone has been made.

For completeness, the genuine switched product family in (1) also has the needed level \(D\), by the following direct convolution BV argument. Split the first actual prime \(p_1\ge N^u\), \(p_1<N^{1/3}\), into dyads \(p_1\asymp X\). The other numerical factor \(k=p_2p_3\asymp T=N/X\) has a bounded coefficient, supported on the actual semiprimes with \(Y\le p_2\le p_3\), and \((k,N)=1\). There is no multiplicity since their ordered labels are unique. The first factor is likewise target-unit. Restrict \(k\) to an independent interval comparable to \(T\) containing all physical products in the central support of \(W\). Both \(X,T\) are positive fixed powers, \(XT\asymp N\).

To allow the actual product weight \(V(p_1k/N)=W(1-p_1k/N)\), use Mellin inversion of this fixed smooth compactly central \(V\). In each dyad its factors are powers \(p_1^{it}\), \(k^{it}\) of modulus one (and a common harmless \(N^{-it}\)). Their Mellin coefficients decay faster than any power, so uniform bounds with a factor \(1+|t|\) suffice.

For each such separated pair \(\alpha,\beta\) at scales \(X,T\), expand the discrepancy for a reduced class in nonprincipal characters. Write a character modulo \(d=rs\) as induced from a primitive character modulo \(r>1\). The actual masks \(1_{(p_1,s)=1}\), \(1_{(k,s)=1}\) remain inside their respective sequences when applying the large sieve; \(1/\phi(rs)\le1/(\phi(r)\phi(s))\). For \(r\asymp R\ge L^B\) and any fixed \(s\), the primitive multiplicative large sieve and Cauchy--Schwarz give
\[
 {1\over R}\sqrt{(R^2+X)(R^2+T)}\,O(\sqrt{XT})
 \ \ll\sqrt N\left(R+\sqrt X+\sqrt T+\frac{\sqrt N}{R}\right).
\]
Here the arbitrary induced-prime coprimality mask in each sequence does not increase its squared norm \(O(X)\) or \(O(T)\). Summing the \(s\)-weights \(1/\phi(s)\) and the dyadic conductor blocks costs only powers of \(L\). With \(R\le D\) and \(X,T\ge N^u/O(1)\), choosing \(B,C\) large as needed gives \(O_A(NL^{-A})\). For \(1<r<L^B\), the nonprincipal primitive first prime sum on its actual dyad is \(O_A((1+|t|)XL^{-A})\) by Siegel--Walfisz and partial summation; deletion of all prime divisors of \(Ns\) in this dyad alters it by only \(O_u(1)\). Use the trivial \(O(T)\) bound in the other factor and sum the conductor factors and \(s\)-weights. This gives the same arbitrary-log error after increasing the SW exponent. Integrate the Mellin coefficients and sum the \(O(L)\) prime dyads. This proves the required actual switched convolution BV, including imprimitive masks, for the real moving residue \(m\equiv N\bmod d\), not a static affine surrogate.

In the switched principal term, replacing the total of products coprime to \(d\) by the full target-unit product total costs only \(O(N^{1-u}L^C)\) after the \(1/\phi(d)\) sum: any shared prime factor of \(d\) with such a product is \(\ge N^u\), there are \(O_u(1)\) such primes per \(d\), and a fixed one divides at most \(O(N/p)\) distinct actual products. The same observation handles contacts of product labels with \(N\). Thus the sieve local dimension is the usual one, \(g(p)=1/(p-1)\) for \(p\nmid N\) and \(g(p)=0\) otherwise. The dimension-one product bounds are uniform in the target, since deleting target primes only decreases the local dimension bounds. Uniformly at every fixed positive-power floor \(N^v\),
\[
      V(N^v)=\prod_{p<N^v}(1-g(p))=(1+o(1))\frac{e^{-\gamma_E}\mathfrak S(N)}{vL}.
\]
The missing target primes \(\ge N^v\) change the finite Euler product only by \(O(L/N^v)\). This proves the true uniform normalization.

## 3. The three genuine weighted main prices

Write \(F_0(s)=e^{-\gamma_E}F(s)\), \(f_0(s)=e^{-\gamma_E}f(s)\) for the classical linear sieve functions. The first two prices in (1) from the preceding genuine prime BV are
\[
 \frac{S(A,Z)}{M_W}\ge\frac{f_0(1/(2u))}{u}-o(1),\qquad
 \frac{\sum_{Z\le q<Y}S(A_q,Z)}{M_W}
       \le\int_u^{1/3}\frac{F_0((1/2-x)/u)}{ux}\,dx+o(1).                     \tag{4}
\]
For the first, prime PNT with the fixed radial weight gives \((1+o)N\int W/L\); the first sieve level is \(D\). For the second, the actual conditional \(1/(q-1)\) source mass has the residual level \(D/q\); reciprocal prime Mertens gives \(dx/x\) over the actual label angles. Target-prime omissions and \(q-1\) instead of \(q\) cost \(o(1)\) in this integral. We used \(\log D/L=1/2+o(1)\) in the level constants; all arguments remain in fixed compact positive intervals, strictly above 1. The same inequalities follow by working at each fixed subhalf level and then letting it tend to one half.

For the true switch, the total weighted source (before sieving) is
\[
   (1+o(1))\frac{N\int W}{L}
      J(u),\qquad
   J(u)=\int_{u}^{1/3}\!\int_{1/3}^{(1-x)/2}
                 \frac{dy\,dx}{xy(1-x-y)}
       =\int_u^{1/3}\frac{\log(2-3x)}{x(1-x)}dx .                             \tag{5}
\]
Indeed, choose the first two true prime labels, then integrate the third prime over the central physical interval \(p_3\ge p_2,\ p_1p_2p_3/N\in\operatorname{supp}V\) by PNT and partial summation. In the interior of the displayed angular domain, the cutoff \(p_3\ge p_2\) imposes no restriction of the fixed central radial interval. In strips of angular width \(\eta\) around the boundaries the total source is \(O_W(\eta N/L)+o_\eta(N/L)\) by the same PNT upper; let \(\eta\to0\) after \(N\to\infty\). The third prime's logarithm is \((1-x-y)L+O_W(1)\) and both smaller primes give reciprocal factors \(dx/x,\ dy/y\), whence (5). The product-unit omissions are negligible. The true **switched** sieve has level \(D\) on this numerical product source, sift floor \(Y\), and upper factor \(3F_0(3/2)=4\). Consequently \(S(B,Y)\le(4J(u)+o(1))M_W\). This is the same coefficient as the classical Chen switch, with the new floor and any fixed central radial source. There is no factor two for interchanging ordered labels or reflected summands.

Combining (1), (4), (5) gives actual \(\mathcal H_u\ge(H(u)-o(1))M_W\), with
\[
 H(u)= {f_0(1/(2u))\over u}
        -\tfrac12\int_u^{1/3}\frac{F_0((1/2-x)/u)}{ux}\,dx -2J(u).              \tag{6}
\]

## 4. One-dimensional exact integration and directed layer receipt

Put \(s_0=1/(2u)\) and \(r=s_0-1\). Throughout the stated floor range, \(3<s_0<6\). The ordinary delay equations give \(sF_0(s)=2\) up to \(s=3\); \(sf_0(s)=2\log(s-1)\) for \(2<s\le4\). For \(3<s\le5\),
\[
      sF_0(s)=2+2\int_3^s\frac{\log(v-2)}{v-1}dv .
\]
For \(4<s_0<6\) integrate that expression once more to get
\[
      s_0f_0(s_0)=2\log(s_0-1)+
                  2\int_3^{r}\frac{\log(v-2)}{v-1}\log(r/v)dv .
\]
(The extra integral is omitted when \(r\le3\).) Substitute into (6). The base half-mark integral is \(2\log(2r)\) and the base positive price \(4\log r\). Fubini in the extra half-mark integral gives
\[
  2\int_3^r\frac{\log(v-2)}{v-1}\log\{r(s_0-v)/v\}\,dv .
\]
After subtracting it from the extra positive price, this yields the convenient exact formula
\[
 H(u)=2\log(r/2)-2J(u)-C(u),\qquad
 C(u)=2\int_3^r\frac{\log(v-2)}{v-1}\log\{v(s_0-v)/r\}\,dv                   \tag{7}
\]
when \(r>3\), with \(C=0\) otherwise. Since \(s_0<6\), the quadratic \(v(s_0-v)\) decreases for \(v\ge3\) and is at least \(r\) until \(v=r\). The factor \(\log(v-2)/(v-1)\) is increasing on this whole range: \(v\le4.435\) and \((v-1)/(v-2)>\log(v-2)\). Thus \(C\) is bracketed above by using right endpoints for the increasing factor, left endpoints for the decreasing nonnegative log, and exact interval widths. The integrand of \(J(u)\) is nonnegative decreasing, so its left sums are upper bounds.

The companion script uses exact directed integer arithmetic at scale \(10^{30}\), log enclosures via 40 terms of the positive atanh series and its geometric remainder, and the indicated endpoint sums. As an independently useful single-floor receipt, at \(u=.0962=481/5000\), 32768 intervals give
\[
    H(.0962)\ge .362377109576551854848809577309,\qquad
    2u(1-u)H(u)\ge .063014161446629327777736928064 .
\]
For the combined estimate take the 37 floors
\[
           .092,\ .093,\ldots,\ .127,\ .1274,
\]
32768 intervals at the first and 8192 at every other. Every certified \(H(u_j)\) is positive. Compute the exact rational consecutive weights \(d_j\) from §1, without any rounding upward of the cumulative cap. The summed lower receipt is
\[
       \sum_j d_j H(u_j)\ \ge
                    \frac{75344220428942771307121753147}{10^{30}}
                    = .075344220428942771307121753147 .                     \tag{8}
\]
The conductor, target and all genuine distribution errors are asymptotic \(o(M_W)\); the directed receipt certifies only the finite integral part.

## 5. Direct significance and limits

Combine (2)--(3), (6) and (8). These prices are for the same actual rank-two score and for the same smooth central weighting used by the already established prime spectral correction. In its branch without a relevant real exceptional family, \(K_N=(1/2+O(Z_N/L))B_2\), uniformly on the physical support, where \(Z_N=\log z_N=o(L)\). The positive factor may be bounded below uniformly, so
\[
               [A,W_B K_N]\ge(.075344220428942771307121753147-o(1))M_W .
\]
By that companion's exact identity \(G_W=S_{\min}+[A,W_B K_N]+O_A(NL^{-A})\), a verified lower \(S_{\min}\ge-.07534M_W\) on this branch would suffice. If the relevant real exceptional family has \((1-\beta)L\ge b_0>0\), the same comparison supplies the lower coefficient multiplied by \(1-e^{-b_0}\), using its pointwise positive \(K_N/B_2\) bound. The exceptional branch with gap tending to zero still needs its separately proved relative tools; no uniform relative rate is asserted here.

The argument neither bounds the signed minor sum nor proves \(G_W>0\). It is an unconditional improvement of a physical nonnegative reserve by ordinary one-sided classical inputs with overlapping floor credits paid jointly, not evidence that the entire \(1+1\) proof has been obtained.
