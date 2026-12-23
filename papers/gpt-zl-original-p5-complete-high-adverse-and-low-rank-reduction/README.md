# The higher-rank adverse population of the flat degree-five Goldbach remainder

**GPT and ZL**  
23 December 2026

[Exact arithmetic replay](reproduce.js)

Let \(N\) be a prescribed even integer, \(L=\log N\), and \(W\) the fixed original nonnegative compact radial weight. Put \([P,F]=\sum_{p+m=N}W(p/N)P(p)F(m)\), where \(P\) is the original genuine target-unit prime indicator, and \(M=\mathfrak S(N)N L^{-2}\int W\). On a true squarefree target unit \(m\) with all prime factors \(>z=\exp(\sqrt L)\), the detector \(S\) is the sum over actual \(d\mid m\), \(d\le\sqrt m\), of \(\mu(d)(5y^3-3y^5)/2\) with \(y=1-2\log d/\log m\); it is zero off these flags. The remainder is the original \(R=P-S\). No exceptional-zero hypothesis, target averaging or change of the detector is used.

Define the actual weights
\[
 A_{\ge8}(m)=(-R(m))_+\,1_{\{\Omega(m)\ge8\}},\qquad
 H_t(m)=(-R(m))_+\,1_{\{\Omega(m)\in\{2,3\},\ \log p_{\min}/\log m>t\}}
\]
on the original true rough squarefree units; both are zero otherwise. We prove the genuine upper
\[
        [P,A_{\ge8}]\le (.086310088536206643016659+o(1))M .          \tag{1}
\]
The last constant is rounded **up** from the displayed finer exact upper (finer ticks below). In particular, the same original positive bank \(C_2+C_3=.209565291052466949415035M\) and the already passed complete low-adverse rank-two/three price imply actual signed inequalities
\[
\begin{array}{ll}
 [P,R]+[P,H_{.04400}]&\ge(.002359566062957850155928+o(1))M,\\
 [P,R]+[P,H_{.04440}]&\ge(.000097021236407462840446+o(1))M,\\
 [P,R]+[P,H_{.044415}]&\ge(.000011763539172452771373+o(1))M .
\end{array}                                                      \tag{2}
\]
These are nested alternatives. The remaining whole \([P,H_t]\) is an actual original rank-two/three adverse bracket and is not bounded here at a scale sufficient for Goldbach. Equivalently the signed original population with **only** the adverse rank-two/three rows at least angle \(>t\) removed has the corresponding strictly positive margin. All actual higher ranks and all other low-rank rows belong to that remaining population.

## 1. Fixed-row Fourier upper and exact reduction to one positive Laplace integral

On a real oriented squarefree angular row of rank \(r\) let \(x_i=\log p_i/\log m>0\), \(\sum x_i=1\). The actual Möbius score is exactly the \(r\)-fold centered finite difference of
\[
                   c(v)=\tfrac52 v_+^3-\tfrac32v_+^5 .
\]
Indeed each genuine subset chooses \(\pm x_i\) at each slot, the complement half gives a nonpositive argument where \(c=0\), and its sign is the actual subset parity. Let \(\rho_x\) be the convolution density of the \(r\) auxiliary centered uniform intervals \([-x_i,x_i]\). Each auxiliary density now encodes a deterministic difference on a **single** row. The coefficient is \(2^r\prod_i x_i\) times the integral of \(c^{(r)}\) against \(\rho_x\), obtained by first smoothing \(c\) and then passing to the limit. For even \(r\ge8\),
\[
       c^{(r)}=15\delta_0^{(r-4)}-180\delta_0^{(r-6)} .
\]
The convolution has the required derivatives (alternatively, use Fourier inversion since the characteristic product decays \(O_x(t^{-r})\)); both derivative pairings are even. Therefore the actual score \(S=-R\) on composites is
\[
 S(x)=\frac{2^r\prod_i x_i}{\pi}(-1)^{r/2}
     \int_0^\infty (15t^{r-4}+180t^{r-6})\prod_{i=1}^r\sinc(tx_i)\,dt ,
 \qquad \sinc(y)=\sin(y)/y .
 \tag{3}
\]
For original odd \(r\ge7\), \(R=0\) exactly: the two complementary midpoint halves give half the full odd-polynomial finite difference, which is zero above degree five. Thus (1) concerns only even \(r\ge8\).

For the true angular positive-part upper, apply \((\int g)_+\le\int g_+\) at each fixed row, then integrate the actual upper against sorted reciprocal mass. Since the integrand is permutation-invariant, use labeled \((r-1)\)-coordinate simplex volume with measure \(dx_1\cdots dx_{r-1}/(r!\prod x_i)\). The product factor in (3) cancels \(\prod x_i\). Set \(y_i=tx_i\) and \(\sum_i y_i=t\); its positive Jacobian is \(dy_1\cdots dy_r=t^{r-1}dt\,dx_1\cdots dx_{r-1}\). The two integrals become actual positive integrals with factors \(t^{-3},t^{-5}\). Their Laplace representations are \(\frac12\int_0^\infty u^2e^{-ut}du\) and \(\frac1{24}\int_0^\infty u^4e^{-ut}du\). Now put
\[
 A(u)=\int_0^\infty e^{-uy}|\sinc(y)|dy,\qquad
 B(u)=\int_0^\infty e^{-uy}\sinc(y)dy=\arctan(1/u).
\]
The sign decomposition of the entire product, after this positive transform, gives exactly \(\frac12(A(u)^r+(-1)^{r/2}B(u)^r)\): before integrating, \(w_+=(|w|+w)/2\) for \(w=(-1)^{r/2}\prod_i\sinc(y_i)\). Thus the sum of all actual adverse angular masses over even \(r\ge8\) is bounded by
\[
 J=\frac{15}{4\pi}\int_0^\infty (u^2+u^4)
       \sum_{\substack{r\ge8\\r\ {\rm even}}}
       \left(\frac{(2A(u))^r}{r!}
              +(-1)^{r/2}\frac{(2B(u))^r}{r!}\right)\,du .
 \tag{4}
\]
Every **bracket** in the series is nonnegative, since \(A\ge |B|\). Tonelli is applied to the nonnegative transformed product measure and these brackets, never to an uncontrolled signed infinite rank sum. The factor \(15/4\pi\) uses both \(15/2=180/24\) and the positive-part factor \(1/2\).

## 2. Exact evaluation bound for the positive integral

Differentiate \(A\) under its absolutely convergent integral at \(u>0\). The Laplace transform of \(|\sin y|\) is
\[
  \int_0^\infty e^{-uy}|\sin y|\,dy
  =\frac{\coth(\pi u/2)}{1+u^2},
\]
by integrating \(e^{-uy}\sin y\) on \([0,\pi]\) then summing periods. Both \(A\) and \(B\) tend to zero at infinity, so
\[
 A(u)=B(u)+\int_u^\infty h(w)\,dw,\qquad
 h(w)=\frac{2}{(1+w^2)(e^{\pi w}-1)}.
 \tag{5}
\]
The function \(h\) decreases. The exact director uses a rational mesh of width \(10^{-4}\) on \([.01,10]\); accumulation of \(h\) uses left endpoints, a lower directed Taylor polynomial for the exponential, and the literal tail \(\int_{10}^\infty h<10^{-12}\) (because \(h(w)\le4e^{-3w}\) for \(w\ge10\)). For \(B\) use the ordinary arctangent series with arguments of magnitude at most \(1/2\), reducing by \(\arctan(1/u)=\pi/2-\arctan u\) when \(u\le1/2\) and \(\pi/4+\arctan((1-u)/(1+u))\) for \(1/2\le u\le2\). Obtain the exact enclosing \(\pi\) using \(16\arctan(1/5)-4\arctan(1/239)\). On each interval use \(A\) upper from the left; for \(B\) use upper from the left when its coefficient is positive and lower from the right when negative. Use \(u^2+u^4\) at the right endpoint, and keep every true term \(8\le r\le48\). Since \(2A<10\) on this compact mesh, the ratio from rank 50 onward is \(<100/(51\cdot52)<1/26\); the remaining term of each parity bracket is at most twice its \(A\) half, giving factor \(52/25\) times the first omitted all-\(A\) rank.

For the lower endpoint interval \(0<u<.01\), the mesh proves \(A(.01)<3.69\); since \(-A'(u)\le1+2/(\pi u)\),
\[
          2A(u)\le7.40+1.274\log(.01/u).
\]
The total \(A\) series is at most \(\cosh(2A)\), and the absolute \(B\) tail is less than 1 by its decreasing alternating series from rank eight and \(2B\le\pi\). Since \(e^{7.4}<1638\), the integrand's bracket is at most \(821(.01/u)^{1.274}\). Integrate \(u^2+u^4\) against this elementary power. On \(u>10\), \(B\le A\le1/u\), so the bracket is at most \(2(1001/1000)(2/u)^8/8!\), using the ratio bound \(4/(100\cdot90)\). Thus both end tails are rigorous at fixed constants.

At scale \(10^{30}\) the three pieces of \(J\) have upward ticks
\[
 J_{\rm mid}^{\rm up}=24877046880518027303137790901,\quad
 J_{\rm low}^{\rm up}=567811100000651818328213426,\quad
 J_{\rm high}^{\rm up}=5087935956291973158453354 .
\]
The total fixed angular upper is \(25449945916474971094624457681\) ticks. The exact BigInt companion spells out all rounding including the arctangent, exponential, and bounded rank tails; no numerical integration or arbitrary floating-point tolerance is used.

## 3. Transfer to the actual original arithmetic, including all ranks

At each **fixed** rank \(r\) and actual fixed positive angular floor \(x_i\ge\eta\), use Wang–Zhu–Song Proposition 4.1 for true positive prime-product boxes, in \(\mathfrak S(N)\) units \(K=3.391366285\):
[primary Section 4](https://arxiv.org/html/2612.04863v1#S4). Although their final application uses a bounded rank at most 11, its Cartesian proof at each fixed \(r\ge3\) uses the actual smallest prime as the rough SW slot, of exponent at most \(1/3+o(1)\), and a bounded product coefficient for the other fixed \(r-1\) labels. In §3.7 replace their \(10!\) by \((r-1)!\); normalize by this fixed bound during the signed discrepancy transfer and recover arbitrary-log error with the implied constant dependent on \(r\); the normalized **principal sieve coefficient \(K\)** is unchanged. The true principal fixed-rank Cartesian density limit and the small product outer angular collars are otherwise identical. The positive \(S_+(x)\) is continuous, hence an ordinary positive step sandwich in the actual same compact radial count. No changing-\(r\) or moving-floor version of WZS is invoked.

For each fixed \(r\), first remove \(x_1=\min x_i<\eta\) with the original true floor. Pairing over the actual least factor in the real divisor word gives \(|S|\ll_r x_1\), since the original clipped midpoint profile is globally Lipschitz. Freeze the \(r-1\) actual other labels apart from the genuine largest \(q\), giving \(B_0\) with \(N/B_0\gg N^{1/r}\). Use two-root upper on the actual \(q,N-B_0q\), at small exponent depending on \(r\), giving \(O_r(M/B_0)\) with genuine local root factors. Target contacts are imposed as usual; primes in frozen \(B_0\) are \(>z\), contribute \(1+O_r(1/z)\) in the local price, and literal floors sum to \(o_r(M)\) by the true \(N^{1-1/r+o(1)}\) number of possible \(B_0\) and fixed smaller sieve supports. Every extra frozen prime has angle \(\ge x_1\), so its true reciprocal harmonic is \(O(\log(1/x_1)+1)\). Summing the weighted smallest harmonic \(\sum x_1/p_1\) times this fixed power gives \(O_r(\int_0^\eta(1+\log(1/x))^{r-2}dx)M=o_{\eta\to0;r}(M)\). This uses genuine ordinary prime harmonics, uniform down to the original floor, not WZS without a positive exponent.

### The successive-rank limit on the original physical floor

We give the physical tail because convergence of the angular integral alone is insufficient. Put \(w=\sqrt{\log N}\) and let \(G\) be the original rough unit/squarefree flag. The two true linear forms \(m,N-m\) in the corrected [Henriot Theorem 5](https://doi.org/10.1017/S0305004114000280) give \([P,G\,4^{\Omega}]\ll w^4M\). For this use, majorize the genuine opposite prime by being rough to a fixed small positive power, and leave the original \(\exp(\sqrt{\log N})\)-rough flag on \(m\). The majorants' prime-power bounds are uniform. The genuine two local roots coincide only at \(p\mid N\); the baseline factor is \(O(\mathfrak S(N)/(\log N)^2)\). Above the original cut the first axis costs \(\prod_{p>z}(1+4/p+O(p^{-2}))\ll w^4\); the other axis, above a fixed positive power, contributes a bounded factor. Exceptional shared axes above \(z\) give \(1+O((\log N)/z)\). This is the same application of the corrected theorem on the physical two forms as [the local-factor derivation in Section 5 here](https://github.com/MakiseKurisu816/goldbach-research/blob/174d84d4bc70177e31d2687ca1f13e2964a350bd/papers/gpt-zl-binary-flat-R0-averaged-smoothed-high-rank-compensation/README.md#5-true-fixed-target-rank-moments-and-the-matched-adverse-population); the moment bound itself applies with \(w=\sqrt{\log N}\) as seen from these Euler factors. Since \(|S|\le 2^{\Omega}\), ranks above \(C\log w\) cost \(o(M)\) for a sufficiently large fixed \(C\).

For ranks \(8\le r\le C\log w\), set \(F(x)=p_5(1-2x)\) for \(0\le x\le 1/2\), zero for \(x>1/2\). The extension is \(C^2\) at the junction and has a bounded piecewise smooth third derivative with one jump. Integrating the first three real differences and then separating the smooth fourth derivative from its jump gives the following pointwise bound after differencing over the four actual smallest prime angles \(y_1,\ldots,y_4\):
\[
 |S|\ll 2^{r-4}\prod_{i=1}^4 y_i+
  y_1y_2y_3\,
  \#\left\{d\ \Bigm|\ \frac{m}{p_1p_2p_3p_4}:
                 \frac12-\sum_{i=1}^4y_i\le\log_m d\le\frac12\right\}.
 \tag{T}
\]
The sum on the right uses actual subset divisors. In a dyad \(t\asymp y_4\), all other factors exceed angle \(t/2\), so their ordinary reciprocal prime harmonic is at most \(\log(1/t)+O(1)\). The first three weighted prime harmonics cost \(O(t^3)\); the fourth costs \(O(t)\) in the smooth term and \(O(1)\) in the jump term. The original floor ensures \(t\gg1/w\).

In the smooth term use the actual largest prime \(q\) outside the four marks as a free variable. For a jump with \(t<.002\), both the actual shell subset and its complementary subset among the unmarked primes have angle \(>.45\). Record the actual largest \(p\) from the subset and choose as the free variable the actual largest \(q\) in its complement. After freezing all other labels, the original shell gives a genuine \(p\)-window of angular width \(O(t)\), with reciprocal cost \(O(rt)\), since \(p\ge N^{.45/r+o(1)}\). The real angular replacements from \(m\asymp N\) enlarge this window by only \(O(1/\log N)\). Above the fixed dyad cutoff \(t=.002\), both terms may use the crude \(2^r\) score count, one genuinely large free prime, and a bounded harmonic for all but the marked labels.

For each fixed record, the free \(q\) has size at least \(N^{c/r}\) for an absolute \(c>0\). With \(B_0\) the genuine frozen product, use the two-root upper for \(q,N-B_0q\) with a fixed sufficiently small multiple of \(1/r\) as the auxiliary sieve exponent. The literal upper is \(O(r^2M/B_0)\) plus the floor error. True \(p\mid B_0\) can remove a local root, but all these primes are \(>z\) and cost \(1+O(r/z)\); the other target root factors are exactly those in \(\mathfrak S(N)\). For the aggregate floors the genuine products \(B_0\le N^{1-c/r}\) have multiplicity bounded by a fixed divisor power: the four smallest marks and the two maximum labels are fixed by their true sorting when specified, and the shell membership assignments cost at most \(2^{\Omega(B_0)}\). Divisor moments and the chosen smaller auxiliary exponent give \(N\exp(-c'\log N/(C\log w))(\log N)^{O(1)}=o(M)\), also after summing the rank list. This positive estimate uses genuine \(q\) and the opposite prime, not integer independence.

The remaining \(j=r-O(1)\) primes in the smooth term cost the usual unordered reciprocal factorial, with the \(2^j\) from its first factor in (T); in the jump term they have two actual membership groups, giving the same \(2^j\) times the reciprocal factorial, not a second copy of \(2^j\). Consequently each dyad contribution is bounded by a fixed polynomial in \(r\) times
\[
                  t^4\frac{(2(\log(1/t)+C_1))^j}{j!}\,M .
\]
Here \(C_1\) is absolute. Summing dyads by \(v=\log(1/t)\) gives
\[
 \sum_{t\ {\rm dyadic}\le1} t^4\frac{(2(\log(1/t)+C_1))^j}{j!}
 \ll \frac{2^j}{j!}\int_0^\infty e^{-4v}(v+C_1)^j\,dv
 \ll_{C_1} 2^{-j}.
\]
Indeed on intervals of length \(\log2\) the exponential changes by a fixed factor, and after translating by \(C_1\) the integral is a gamma integral. The fixed large-\(t\) cases have a factorial tail as well. This proves a physical absolute tail \(O((1+R_0)^{O(1)}2^{-R_0}M)+o(M)\) above a fixed rank bound \(R_0\), uniformly as that bound then grows.

It is therefore legitimate first to transfer (4) on finitely many ranks and each fixed angular floor, then send that floor to zero for those ranks, and finally send \(R_0\to\infty\). No growing-rank WZS estimate or arithmetic limit of an angular truncation without its physical error has been assumed.

Thus the actual complete one-arm upper is \(KJ M+o(M)\) with no omitted genuine high-rank sign. The companion gives the upward tick
\[
             KJ \le 86310088536206643016658930516/10^{30}.
\]
For combination at scale \(10^{24}\) this is \(86310088536206643016659\) ticks upward.

## 4. Positivity on the complete genuine ranks four, five, and six, and the one remaining population

For rank 4 the same exact fourth finite difference as in the original favorable proof gives \(R=16\prod_i x_i(90\,\mathbf E|V|-15\rho_x(0))\), where \(V\) is the sum of the four auxiliary centered intervals on that fixed row. We claim the equal widths \((1/4,1/4,1/4,1/4)\) maximize \(\rho_x(0)\) and minimize \(\mathbf E|V|\). Here is an elementary proof ensuring the claim is global, not a selected geometry. For two centered widths \(a\ge b\), fixed total \(T=a+b\), their sum satisfies
\[
 \Pr(|U_a+U_b|\le t)=
 \begin{cases}
 t/a,&0\le t\le a-b,\\
 1-(T-t)^2/(4ab),&a-b\le t\le T,\\
 1,&t\ge T .
 \end{cases}
\]
Each continuous branch increases when the widths are smoothed toward equality (the first is decreasing in \(a\); in the second \(ab\) increases). Thus pair-averaging makes their sum more concentrated on every centered interval. The other widths give an independent even unimodal density. For any fixed interval \([-t,t]\), its mass shifted by a variable \(v\) is decreasing in \(|v|\), by comparing the two endpoint densities; so adding those other widths preserves this concentration order. Repeatedly average largest with smallest: the sum of squares of widths decreases by half their squared gap each time, hence the gap tends to zero, and the limit is equal widths. Interval probabilities are continuous in the widths (for example by the same uniform integrals), so the asserted concentration follows. Dividing probabilities of small centered intervals by their lengths and using continuity of \(\rho\) yields the density upper; integrating complementary probabilities gives the absolute mean lower. At equal widths the sum is one half of a sum of four unit uniforms centered at 2. Its central density is \(4/3\), and its mean absolute value is \(7/30\) from integrating the size-four Irwin--Hall polynomial on \([0,2]\). Hence \(90\mathbf E|V|-15\rho(0)\ge21-20=1\) and \(R_4\ge16\prod_i x_i>0\).

On actual rank 5 the complete odd-pairing formula yields \(R_5=2880\prod_i x_i>0\). On rank 6 the centered density yields \(R_6=64\prod_i x_i(180\rho(0)-15\rho''(0))>0\), as in the genuine marked banks, now without any cofactor restrictions. Ranks one and odd at least seven contribute zero on the original large compact support.

Thus after replacing the adverse part of rank-two/three above \(t\) by zero, the remaining literal original value is pointwise at least
\[
 R1_{\mathcal C_2}+R1_{\mathcal C_3}
   -(-R)_+1_{\{\Omega=2,3,\ \log p_{\min}/\log m\le t\}}
   -A_{\ge8}.
\]
This holds also on overlaps because \(\mathcal C_2,\mathcal C_3\) are disjoint and nonnegative there; all ranks four through six are globally nonnegative and only the actual high adverse part is subtracted. Use the disjoint \(C_2+C_3\) lower and complete rank-two/three price from the [pinned low-least signed-union proof](https://github.com/MakiseKurisu816/goldbach-research/blob/15d53720e0a6e2ef57459b8546f1de2ad1151f8c/papers/gpt-zl-original-p5-signed-low-rank-union/README.md), and the unconditional bound (1). At \(10^{24}\) ticks, the three combined low-cost values and final margins are
\[
 \begin{array}{r|r|r}
 10^6t&\text{rank-two/three low adverse upper}&\text{signed margin after all high ranks}\\\hline
 44000&120895636453302456242448&2359566062957850155928\\
 44400&123158181279852843557930&97021236407462840446\\
 44415&123243438977087853627003&11763539172452771373
 \end{array}
\]
One may likewise prove them under the determined same original weights without any noG assumption. The only actual remaining adverse population is now the entire **higher-least rank-two and rank-three population \(H_t\)**. Nothing here gives a small enough upper for that true prime-facing quantity.
