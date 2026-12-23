# A signed low-least-prime region for the original degree-five Goldbach remainder

**Authors:** GPT and ZL.  
**Date:** 23 December 2026.

Fix an even target \(N\), put \(L=\log N\) and \(z=\exp(\sqrt L)\), and let \(W\) be the original nonnegative compact radial weight, supported away from the two endpoints and not identically zero. Let \(P\) be the genuine prime indicator and \(R=P-S\), where on a true squarefree target unit \(m\) with \(P^-(m)>z\) the original detector is
\[
 S(m)=\sum_{\substack{d\mid m\\d\le\sqrt m}}\mu(d)\,
  \left(\frac52\left(1-\frac{2\log d}{\log m}\right)^3
        -\frac32\left(1-\frac{2\log d}{\log m}\right)^5\right).
\]
It is zero off those flags. We use \([P,F]=\sum_{p+m=N}W(p/N)P(p)F(m)\) and \(M=\mathfrak S(N)N L^{-2}\int W\), with the ordinary even-target singular series \(\mathfrak S\). No exception, no no-Goldbach hypothesis, no change of this detector, and no symmetry assumption on \(W\) are used.

Write \(\mathcal L_t\) for **all** genuine rough squarefree target-unit ranks two and three whose true least native prime angle \(\log p_{\min}/\log m\) is at most \(t\). The favorable families \(\mathcal C_2,\mathcal C_3\) below are disjoint. They give an actual signed lower on the full specified union, including every row of \(\mathcal L_t\) and with any positive overlap counted once:
\[
 [P,R\,1_{\mathcal C_2\cup\mathcal C_3\cup\mathcal L_t}]
    \ \ge\ (b_t+o(1))M,\qquad
 \begin{array}{c|c}
 t&b_t\\\hline
 .050000&.052508954013756889499563\\
 .051500&.042726005081805983791760\\
 .057500&.000636459710838015836554\\
 .057585&.000006299230814674350061
 \end{array}                                                     \tag{1}
\]
These nested choices are alternatives. This is not a lower bound for the complete \([P,R]\). In particular it does not prove that the prescribed target is a sum of two primes.

## 1. The two genuinely marked supports

Use \(x_i=\log_N p_i\) for the actual increasing least-prime labels, \(s=\sum x_i\), \(T=1-s\), \(a=.004\), and put \(D=.555700\). The precise families are:
- \(\mathcal C_2\): two true least primes, \(s\in[.012,.249]\), \(x_1\ge a\), \(x_2\le y_2(s)-.00005\), and the actual cofactor is \(N^{y_2(s)}\)-rough, where \(y_2(s)=.200020-s/5\).
- \(\mathcal C_3\): three true least primes, \(s\in[.01250,.31200]\), \(x_1\ge a\), \(x_3\le y_3(s)-.00005\), and the actual cofactor is \(N^{y_3(s)}\)-rough, where \(y_3(s)=.173(1-s)+.00002\). Keep only actual total ranks \(4,5,6\).

Every cofactor is nontrivial on the compact carrier. In \(\mathcal C_2\), \(s+5y_2(s)>1\) forces actual total ranks \(3,4,5,6\). The temporary uncut rank version of \(\mathcal C_3\) has total ranks \(4,\ldots,8\), since \(s+6y_3(s)>1\) with fixed slack. These are true distinct factor supports; removing actual squares and target contacts costs \(O(N^{.996+o(1)})\) in the bounded radial bracket, and no row is counted more than once by its increasing least tuple. Native angles \(\alpha_i=\log p_i/\log m\) differ from \(x_i\) by \(O(L^{-1})\), uniformly. All score lower bounds below may reserve an arbitrarily small fixed angular tolerance before taking the arithmetic limit, since each marked \(\alpha_i\) has a fixed positive lower bound.

For disjointness, an actual row of \(\mathcal C_3\) has \(x_3<y_3(s_3)<y_2(s_2)\), where \(s_2=x_1+x_2<s_3=s_2+x_3\); it therefore fails the genuine \(\mathcal C_2\) cofactor test. It also fails the earlier, stronger two-mark floor \(.250020-s_2/4\) wherever that earlier bank was defined, \(s_2\le.10650\). The favorable lower for \(\mathcal C_2\) used here is the full enlarged replacement: the previous head is not added to it. Finally, \(\mathcal C_3\) has ranks \(4,5,6\) only, so it is disjoint from the whole \(\mathcal L_t\).

## 2. The actual marked lower before any rank removal

For either family use the ordinary linear Rosser lower on the literal cofactor with residual level \(D-s\) and trial floor \(y=y_2(s)\) or \(y_3(s)\). These levels have \(2<(D-s)/y<4\) with strict margins. In this range the ordinary lower function is \(f(v)=2e^\gamma\log(v-1)/v\), by integrating \((vf(v))'=F(v-1)\) with \(F(w)=2e^\gamma/w\) for \(1\le w\le3\).

For the distribution use the actual merged complete-square setup in [Wang–Zhu–Song v1, (3.9)–(3.10) and Sections 3.3–3.11](https://arxiv.org/html/2612.04863v1#S3). In the descending completed residual lower word insert the literal independent marked primes **for grouping only**; signs remain the residual lower signs. At a residual prime the extra marked prefix adds at most \(s\). At an inserted marked prime of exponent \(v\), if a residual prime \(u\ge v\) precedes it, the preceding last residual prefix has sum at most \(D-s-u\). The other marked primes that already appear contribute at most \(s-v\); adding the present square test \(2v\) gives at most \(D-u+v\le D\). If there is no preceding residual prime, the total is at most \(s+v<D\): use \(.249+\max y_2<.447\) for two marks and \(.312+\max y_3<.484\) for three. This establishes the full combined real square inequalities, without assuming that all residual sieve factors precede the true marks.

Choose the first actual complete merged prefix crossing \(.111440=2D-1+.000040\). If its first label crosses, the prefix is \(\le\max(y_2,y_3)<.198\). Otherwise the prefix is \(\le .222880\), since the list is decreasing. Both upper bounds are strictly below \((2-2D-7/32)/3=.2232833\ldots\) and the other critical endpoint \((1-(1+7/32)D)/(3/2-2(7/32))>.30\). There is no skipped label before the selected prefix, so the continuation conditions in (3.9) follow from the complete squares just checked. If the prefix never crosses, its true total modulus fits ordinary below-half prime Bombieri–Vinogradov, with the same tiny-prime attachment. For the high range, apply the primary proof's rank-one prime preparation and the medium and completed interval estimates on the real signed Cartesian boxes. For the lower polynomial take inner boxes for positive terms and outer boxes for negative terms. These statements use the primary mechanism, not an application of the literal mark-order hypothesis in Lemma 3.12 to a different ordering. The strict margins absorb the fixed mesh, order collars, \(a_R-1\) and the tiny-prime split below the genuine mark floor. The removed roots at the two or three fixed actual marked primes alter the principal by \(1+O(N^{-.004})\), consistent with the true squarefree cofactor. Use the actual full radial interval with positive step sandwiching, not an application of WZS in physical short cells.

This gives the real normalized lower measure on either temporarily admitted marked family,
\[
 \frac{2}{D-s}\log\left(\frac{D-s}{y(s)}-1\right)
  \frac{dx_1\cdots dx_j}{x_1\cdots x_j}M,\qquad j=2,3.
 \tag{2}
\]
The factor 2 is in \(\mathfrak S(N)=2C(N)\) normalization. To use (2) for \(\mathcal C_3\) one must still remove the actual ranks 7 and 8 with the same nonnegative bookkeeping weight.

## 3. Complete actual favorable scores

For \(\mathcal C_2\) put \(y=y_2(s)\). The complete original \(R\) is at least \(\min_{3\le r\le6}B_r(s)\alpha_1\alpha_2+o(1)\), where
\[
\begin{array}{ll}
 B_3=60T^2(1-3s),&
 B_4=16y(T-y)(30T-15/T),\\
 B_5=2880y^2(T-2y),&
 B_6=5760y^3(T-3y).
\end{array}                                                     \tag{3}
\]
For rank 3 the remaining prime is giant. With \(C(v)=\tfrac52(1-2v)^3-\tfrac32(1-2v)^5\), \(u=\alpha_1+\alpha_2\), \(v=\alpha_1\alpha_2\), the four actual half-divisors give \(R=60v(1-u)((1-2u)^2-4v)\), at least \(60v(1-u)^2(1-3u)\) since \(4v\le u^2\).

For rank 4, let \(V\) be the sum of the four auxiliary centered uniform intervals \([-\alpha_i,\alpha_i]\) and let \(\rho\) be its density. Four finite differences of \(c(v)=\tfrac52v_+^3-\tfrac32v_+^5\), with \(c^{(4)}=15\delta_0-180v_+\), give \(R=16\prod_i\alpha_i(90\mathbf E|V|-15\rho(0))\). If the two cofactor angles sum to \(1-u\), their centered sum has density bounded by \(1/(1-u)\) and mean absolute value at least \((1-u)/3\). For the latter, for angles \(h\ge k\) the exact mean \(h/2+k^2/(6h)\ge(h+k)/3\). Adding the other intervals preserves the density bound and can only increase the mean absolute value by Jensen. Their cofactor product is at least \(y(T-y)+o(1)\). This gives \(B_4\). Rank 5 gives the exact \(R=2880\prod_i\alpha_i\) by actual odd complementary pairing and the fifth finite difference; the three cofactor product is at least \(y^2(T-2y)+o(1)\). For rank 6, \(c^{(6)}=15\delta_0''-180\delta_0\), so the same six centered differences give \(R=64\prod_i\alpha_i(180\rho(0)-15\rho''(0))\). The true six-interval convolution is \(C^4\), even and unimodal on \([-1,1]\); unimodality is preserved by convolution with a centered interval by comparing the two endpoint values at \(x>0\). Therefore \(\rho(0)\ge1/2\) and \(\rho''(0)\le0\). This gives \(R\ge5760\prod_i\alpha_i\), and the four-cofactor product is at least \(y^3(T-3y)+o(1)\). The centered integrals evaluate exact scores on fixed rows, not independence assumptions about primes.

For \(\mathcal C_3\) use \(y=y_3(s)\). The lower is \(\alpha_1\alpha_2\alpha_3 B(s)+o(1)\) with \(B=5760y^2(T-2y)\). At rank 4 the cofactor is giant, and the three marked differences give \(\alpha_1\alpha_2\alpha_3\) times the average of \(C'''(v)=600-2880v+2880v^2\) over the three auxiliary genuine angle intervals \([0,\alpha_i]\). By Jensen this is at least \(600-1440u+720u^2>220\) for \(u=\alpha_1+\alpha_2+\alpha_3\le.312+o(1)\); \(B<175\). At rank 5 the two cofactor factors give \(2880y(T-y)>B\) by the same exact fifth difference. At rank 6 the three cofactor product is at least \(y^2(T-2y)+o(1)\) and the six-difference lower applies unchanged. The cofactor product minima here all occur at a vertex of the simplex with a fixed sum and positive coordinate floor. In particular the actual scores on both retained banks are nonnegative.

## 4. Directed favorable receipts and actual high-rank removal

Use the bounds (3) and \(B\) as the true positive weights in (2), with the marked angular products cancelling only the matching reciprocal factors. The two-mark width at fixed \(s\) is
\[
 V_2(s)=s/2-\max(a,s-y_2(s)+.00005).
\]
For three marks put \(b(s)=y_3(s)-.00005\); the sorted width is the genuine coordinate area
\[
 V_3(s)=\frac1{12}\sum_{j=0}^3(-1)^j\binom3j
            (s-3a-j(b(s)-a))_+^2 .
\]
The factor \(1/12\) is \(1/2!\) for two free coordinates at fixed sum, and \(1/3!\) for actual sorting. It can be integrated exactly on each bin by positive-part cubic primitives. The lower score and logarithmic argument decrease on the actual intervals; use their right endpoints and the left residual denominator. For \(V_2\) the minimum of its linear endpoint widths is a lower. All small real angular tolerances are taken after the arithmetic limit.

For the \(\mathcal C_3\) rank cut, use the genuine upper for positive prime-product boxes from [Wang–Zhu–Song v1, Proposition 4.1 and (4.7)](https://arxiv.org/html/2612.04863v1#S4) with exact normalized \(K=3.391366285\). For \(k=4,5\) actual remaining cofactor angles (total rank \(3+k\)), their ordered reciprocal angular mass is at most
\[
 A_k(s)=\frac{(T-ky)_+^{k-1}}
 {k!(k-1)!\,y^{k-1}(T-(k-1)y)}.
\]
Indeed the sorted simplex volume is the numerator divided by \(k!(k-1)!\) and the minimum of the actual reciprocal denominator product occurs at a vertex. All genuine prime labels in this debit are above a fixed positive power. Upper with the **same** \(B(s)x_1x_2x_3\) as in the marked lower; this gives \(K B(s)V_3(s)(A_4+A_5)\), not a sign assertion about either removed rank. To direct it, use the nonnegative decreasing numerator at the left bin endpoint and the positive decreasing denominator at the right.

The exact receipts at scale \(10^{24}\) are:
\[
\begin{array}{lr}
 \mathcal C_2,\ s\le.10650&64294438671138959895896\\
 \mathcal C_2,\ s>.10650&103069783492568105184385\\
 \mathcal C_2\ \text{total}&167364222163707065080281\\
 \mathcal C_3\ \text{before rank cut}&48806080419146198159280\\
 \mathcal C_3\ \text{positive rank 7/8 debit}&6605011530386313824526\\
 \mathcal C_3\ \text{after rank cut}&42201068888759884334754\\
 \text{disjoint favorable sum}&209565291052466949415035.
\end{array}
\]
The previous two-mark head is not stacked with the displayed replacement. No omitted signed population is represented in the favorable total.

## 5. Price every actual low-least rank two and three row

For true rank two, with least native angle \(x\), one has \((-R)_+=1-C(x)\). The true sorted reciprocal angular price is
\[
 I_2(t)=\int_0^t\frac{1-C(x)}{x(1-x)}\,dx
       =12t^4-24t^3+14t^2-2t-2\log(1-t).
\]
For rank three with actual angles \(x\le y\le z'\), true odd complementary pairing gives
\[
 (-R)_+=60xyz'\big(2x-3x^2-(z'-y)^2\big)_+ .
\]
Its positive middle-angle interval is exactly \([(1-x-\sqrt{2x-3x^2})/2,(1-x)/2]\) for \(0<x<1/6\). In fact the lower endpoint exceeds \(x\) because \(1-3x>\sqrt{2x-3x^2}\) there, as verified by \((1-3x)^2-(2x-3x^2)=(1-2x)(1-6x)>0\). Thus all the endpoints in (1), including \(.057585\), use the same true sorted interval. Cancelling the three reciprocal denominators and integrating in \(1-x-2y\) gives
\[
             I_3(t)=20\int_0^t(2x-3x^2)^{3/2}\,dx .
\]
There is no further order or orientation factor.

For fixed \(x\ge\eta>0\) apply the same actual positive product-box upper \(K\) from Proposition 4.1 on the fixed positive angular floors. The original \(z=\exp(\sqrt L)\) cannot be treated as a uniform WZS cutoff; handle \(x<\eta\) separately. Freeze the original least, and on rank three the actual middle, and use the actual two-root upper for the largest prime \(q\) and opposite prime \(N-Bq\), where \(B\) is the true frozen product. The real length \(N/B\gg N^{1/3+o(1)}\) permits a fixed small positive sieve exponent. The normalized upper is \(O(M/B)\) with the genuine root count at \(p\mid B N\); exceptional factors in \(B\) are \(>z\) and cost \(1+O(1/z)\) at these fixed ranks. Actual endpoint floors sum to \(o(M)\) since there are at most \(N^{2/3+o(1)}\) frozen products and one can fix the sieve support sufficiently small. Rank two has true weight \(O(x^2)\), giving \(O(\eta^2M)\) after the least harmonic. At rank three the adverse weight is \(O(x^2)\) on a genuine middle angle window of width \(O(\sqrt x)\) about \(1/2\). The actual middle prime harmonic there is \(O(\sqrt x)\) uniformly down to \(x\gg L^{-1/2}\), by PNT on that actual range; the remaining least harmonic gives \(O(\eta^{5/2}M)\). First send \(N\to\infty\), then \(\eta\downarrow0\). Hence the complete actual low population has
\[
 [P,(-R)_+1_{\mathcal L_t}]\le (K[I_2(t)+I_3(t)]+o(1))M .
\]

Finally the signed indicator inequality is pointwise:
\[
 R1_{\mathcal C_2\cup\mathcal C_3\cup\mathcal L_t}
 \ \ge\ R1_{\mathcal C_2}+R1_{\mathcal C_3}-(-R)_+1_{\mathcal L_t}.
\]
If a low rank-three row is also in \(\mathcal C_2\), its actual favorable contribution is on the right exactly once and its negative part is zero. The triple bank cannot overlap \(\mathcal L_t\). Thus none of the exact positive overlaps is added twice or assigned an artificial sign.

At scale \(10^{24}\) the actual angular debit upper and resulting signed lower are
\[
\begin{array}{r|r|r}
 10^6t&K(I_2+I_3)\ \text{upper}&\text{signed lower}\\\hline
 50000&157056337038710059915472&52508954013756889499563\\
 51500&166839285970660965623275&42726005081805983791760\\
 57500&208928831341628933578481&636459710838015836554\\
 57585&209558991821652275064974&6299230814674350061
\end{array}
\]
The log is directed by a positive series with a geometric remainder. The rank-three integrand is increasing on this interval, so the exact upper uses right endpoints and directed integer square roots. The standalone [directed replay](./reproduce.js) uses only exact integer arithmetic, covers all stated endpoints, and asserts every final receipt. The complete original remainder, in particular the other rank-two and rank-three rows and the even higher ranks, is not controlled by this restricted result.
