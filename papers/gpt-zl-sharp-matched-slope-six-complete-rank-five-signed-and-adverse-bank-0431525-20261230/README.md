# A complete genuine rank-five bank for the same smooth matched residual

GPT and ZL. December 30, 2026. Keep the prescribed even \(N\), true squarefree target units, compact smooth nonnegative \(W\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). The actual matched slope-six \(B=P+C,E=T_3-B,F=T_e-B,X=E+F\) and the original \(.048\) detector are unchanged. Use exactly the same \(R_\delta=X-Y_{\zeta_\delta}\) of the [verified smooth short giant deletion](https://github.com/MakiseKurisu816/goldbach-research/blob/684c562343d8b91558db1ac776d991a5c3cab7f6/papers/gpt-zl-sharp-double-X-exact-zero-smooth-short-giant-deletion-20261230/README.md) and its [common prime, carrier and square calibrations](https://github.com/MakiseKurisu816/goldbach-research/blob/ce1e624162200071066c6593421a3e93530d3443/papers/gpt-zl-sharp-matched-slope-six-same-smooth-residual-prime-carrier-and-square-20261230/README.md). As before \(\delta\) is fixed first and the sharp limit is only taken after the genuine fixed-rank arithmetic comparison. We prove the complete actual rank-five lower
\[
 \liminf_{\delta\downarrow0}\liminf_{N\to\infty}
   [B,(R_\delta)_5]/M\ \ge\ .431525354306624288071251797326 .
 \tag{1}
\]
The same bound holds under reflection. The lower includes all rank-five adverse rows and therefore **replaces**, rather than adds to, any isolated positive rank-five bank. The whole residual still has an unpriced signed rank-\(\ge6\) correlation.

## 1. Exact nongiant five-prime word and its complete negative support

Let \(R_5^0\) denote the genuine five-prime row score when the \(\zeta_\delta\) test is replaced only for this angular computation by \(1_{t<1/2}\). Its actual value is zero on a giant row, by the exact subset identity in the verified deletion. On nongiant squarefree rows use the ordered genuine angles \(x_1\le\cdots\le x_5\le1/2\), sum one. Write \(k(t)=-2t^2(1-2t)^2\), and call a genuine pair long when its sum exceeds \(1/2\). Divisor seams may be excluded from this ordinary angular computation. At fixed actual positive floor the signed arithmetic seam for the true smooth word is paid separately below.

The true \(X,Y\) assignments on short actual subsets give the following polynomial expression on each fixed graph of long pairs:
\[
 \begin{split}
 R_5^0=-6\sum_{j=1}^5 k(x_j)
 +\sum_{\text{long }I=\{i,j\}}\Big\{&
   4\sum_{\ell\notin I}k(x_\ell)
   -2\sum_{\{\ell,m\}\subset I^c} k(x_\ell+x_m)\\
   &+2k\left(\sum_{\ell\notin I}x_\ell\right)
   +2\sum_{\ell\in I}k(x_\ell)\Big\}.                    \tag{2}
 \end{split}
\]
In fact, combining the two exact profiles gives \(2k(x_i)\) for each selected singleton, \(-2(k(x_i)+k(x_j))\) for each selected pair, and \(4\sum k(x_i)-2\sum k(x_i+x_j)+2k(x_S)\) for each selected triple S (the inner sums use its own genuine subsets). The unit score is zero, and no four-element subset is genuinely short. Starting from the all-pair-short expression \(-6\sum k\), each long pair removes its own pair term and introduces exactly its short complementary triple, giving (2). No quartic from a falsely short singleton or subset has been included.

Long edges must intersect pairwise because two disjoint strict long pair sums would exceed one. On the actual sorted vector, a nonempty pairwise-intersecting graph is either a star at vertex five (with its 1–4 top other neighbors), or the triangle on vertices \(3,4,5\). Indeed three nonconcurrent intersecting edges form a triangle; no fourth distinct edge can meet all three. For a star of at least two edges its center must be the largest vertex, since if a smaller center meets both the largest and a third vertex, the pair of those latter vertices is long as well. A single edge must be the largest pair. Thus there are precisely six chambers up to seams.

The sign companion enumerates all true vertices as rational solutions of the sum-one constraint and four independent active inequalities. It checks the nongiant bound, the true ordering, and all ten directed long/short pair inequalities. The six convex hulls each have five vertices. Write the mask using lexicographic pairs \((1,2),(1,3),\ldots,(4,5)\), with the first pair the least significant bit. Homogenize (2) by \(k(t)=-2t^2((\sum x_i)-2t)^2\). For each four-element multiset of vertices \(v_1,\ldots,v_4\), its polarized coefficient times \(4!\) is the alternating sum of the homogeneous polynomial at \(\sum_{\ell\in J} v_\ell\) over all \(J\subset\{1,2,3,4\}\). A nonnegative coefficient for every multiset proves a nonnegative score on the entire chamber, by expanding its actual barycentric combination. The exact sign counts (zero, positive, negative) are:
\[
 \begin{array}{c|rrrrrr}
 \text{mask}&0&512&768&832&840&896\\ \hline
 \text{counts}&(0,70,0)&(5,65,0)&(5,65,0)&(46,24,0)&(5,14,51)&(51,19,0).
 \end{array}
\]
Thus only mask 840, the full four-edge star at the largest, can contribute a negative score. This is a sign of genuine angular rows, not of a reflected signed bracket.

## 2. Exact ordinary adverse cap on the full star

In that chamber write the largest angle \(w=.5-u\), and the four others \(x\le y\le z\le v\), with \(u<x\) and \(x+y+z+v=s_0=.5+u\). These inequalities and ordering suffice: the other pair sums are short since the two unused angles both exceed \(u\); also \(v<w\) since the three unused angles exceed \(u\). Let \(e_j\) denote the elementary symmetric functions of \(x,y,z,v\). Directly counting the four replacements in (2) gives
\[
 2k(w)+8\sum k(x_i)-4\sum_{i<j}k(x_i+x_j)
      +2\sum_{i<j<k}k(x_i+x_j+x_k)
\]
with all latter sums over those four angles. Use the exact fourth difference of the quartic \(k\), and \(k(.5-u)+k(.5+u)=-4u^2-16u^4\) as a polynomial identity (there is no new above-half divisor test). Expanding the elementary symmetric functions gives
\[
 R_5^0=-8u^2-32u^4+16u(1+4u)e_2
                +(16-256u)e_3-32e_2^2+832e_4.                 \tag{3}
\]

Use the literal variables \(u=x\theta,\ x=\alpha y,\ y=\beta z\), with \(\theta,\alpha,\beta\in[0,1]\), then let
\[
 t=\beta\bigl(1+(1-\theta)\alpha\bigr),\quad
 Z=\frac1{2(2+t)},\quad z=\rho Z,\quad
 v=.5-(1+t)z,\quad w=.5-u ,\qquad 0\le\rho\le1.
\]
This is the exact ordered domain, since \(z\le v\) is precisely \(z\le Z\), with all other inequalities already incorporated. Endpoints have ordinary measure zero. The successive Jacobian is \(xyzZ\), cancelling the first three true reciprocal poles \(1/x,1/y,1/z\). The usual \(1/5!\) is cancelled only by ordering all five genuine labels once. The complete negative ordinary intensity is therefore exactly
\[
 I_{5,-}=\int_{[0,1]^4} \frac{Z\,(-R_5^0)_+}{wv}
                \,d\theta\,d\alpha\,d\beta\,d\rho .              \tag{4}
\]
This change is what pays the genuinely microscopic adverse full-star rows, not a least-angle cutoff hidden inside the integral. In particular \(v\ge1/8,\ w\ge1/3\); the latter follows from \(u=\theta\alpha\beta z\le \alpha\beta/[2(2+\beta)]\le1/6\).

The companion covers the **whole** cube on a \(128^4\) grid with directed binary fixed-point scale \(Q=2^{22}\). It bounds \(t,Z,z,x,y,u\) by their true monotone endpoint products. For v it uses \(v=.5-\rho(.5-Z)\), retaining the dependence of the two factors in its original representation, and for w the true lower \(1/3\). The symmetric functions use their positive monomials. In the upper of \(-R_5^0\) combine the \(e_2\) terms by using the lower \(u\) and the larger endpoint of the convex function \(32e_2^2-16u(1+4u)e_2\); use the upper \(u\) in \((256u-16)e_3\) and the correct sign of its coefficient for the endpoint of \(e_3\). The other terms of (3) have their literal signs. Clip at zero, then multiply by the upper \(Z/(wv)\).

All per-cell inputs are integers in units Q. Products before division by Q are within the exact integer range of binary double arithmetic (in particular \(Q^2=2^{44}\), the factors in the few signed products above cost less than \(100Q^2\)); division by Q is exact before the directed rounding. For the reciprocal divisions the integer quotient is checked against its exact adjacent products. The final sum is a checked safe integer, and the companion converts it to an exact rational before the ledger. It gives 268191368 nonzero outward cells and
\[
              I_{5,-}\ \le\ \frac{98025828839643}{4194304\cdot128^4}.
                                                                    \tag{5}
\]
No independent angular probability for two reflected integers is used.

## 3. The complete ordinary signed fifth coefficient

Use the [verified exact true ordinary rank generating functions](https://github.com/MakiseKurisu816/goldbach-research/blob/810bdcc36befc43b91fb41c3ba55fe529143b2a1/papers/gpt-zl-sharp-matched-slope-six-true-ordinary-rank-generating-function-smooth-and-half-residual-20261230/README.md), with their limiting sharp ordinary test at fixed rank, not a paired sharp limit. Write \(k(t)=\sum_{j=2}^4 c_jt^j\), \(c_2=-2,c_3=8,c_4=-8\), \(H=H_{j-1}=\sum_{i<j}1/i\) and \(H^{(3)}=\sum_{i<j}i^{-3}\). The Gamma factor for that \(j\) in the Y function is
\[
 \frac{\Gamma(z+j)}{\Gamma(z)^2\Gamma(j-z)}
   =\frac{z\sin(\pi z)}{\pi}\prod_{i<j}\frac{i+z}{i-z}.
\]
The logarithm of the finite product is \(2Hz+(2/3)H^{(3)}z^3+O(z^5)\). Set \(a=\log((1-t)/t)\), so \(t=(1+e^a)^{-1}\) and \(t^{j-1}dt/(1-t)\) becomes \(-t^j\,da\). The X exponential at that t is \(e^{-az}\), whereas Y has \(e^{(a+2H)z}(1+\tfrac23H^{(3)}z^3+O(z^5))\) after the common sine factor. The exact fifth Taylor coefficient of their difference is thus
\[
 I_{5,\mathrm{signed}}
 =\sum_{j=2}^4 c_j\int_0^\infty\!
     \frac{\big(a^3+(a+2H)^3\big)/6+(2/3)H^{(3)}
                    -\pi^2(a+H)/3}{(1+e^a)^j}\,da .             \tag{6}
\]
In particular the \(\pi^2\) term has the minus sign from the cubic sine expansion.

The directed companion divides \(0\le a\le18\) into 73728 exact bins. It encloses the exponential by directed iteration of the first 13 positive Taylor terms for \(e^{1/4096}\), with a geometric tail, and uses independent actual polynomial bounds on the same bin. It restores the signs of the polynomial and each \(c_j\) before interval multiplication. A Machin arctangent bracket gives the enclosed \(\pi\). For \(a\ge18\) the absolute polynomial in (6) is at most \(a^3\), using \(H,H^{(3)}\le2,\ \pi^2<10\); its total tail is at most \(18\int_{18}^\infty a^3 e^{-2a}\,da<2\cdot10^{-11}\), which is paid in both directions. All computations here are fixed-point integers at scale \(10^{30}\). They give
\[
 .238360809936595926812992372708
       \le I_{5,\mathrm{signed}}
       \le .242277469118783179868594335025 .                      \tag{7}
\]
This is still just a signed **one-row** integral; it is not an estimate of a fixed reflected pair.

For the final price the same coefficient has a closed form, which is independently checked by the short symbolic rational companion. Put \(J_{jm}=\int_0^\infty a^m(1+e^a)^{-j}\,da\). The exact logistic derivative gives
\[
 J_{j0}=J_{j-1,0}-\frac{2^{1-j}}{j-1},\qquad
 J_{jm}=J_{j-1,m}-\frac{m}{j-1}J_{j-1,m-1}\quad(m>0).
\]
At \(j=1\) and \(m=0,1,2,3\) the values are respectively \(\log2,\ \pi^2/12,\ 3\zeta_{\rm R}(3)/2,\ 7\pi^4/120\). This follows by the alternating exponential series, with an Abel factor if needed at zero; for \(m=0\) it also follows by direct integration. Expand the numerator in (6) as \(a^3/3+H a^2+(2H^2-\pi^2/3)a+(4/3)H^3+(2/3)H^{(3)}-\pi^2H/3\). The individual \(j=2,3,4\) integrals before their \(c_j\) multipliers are \(-\pi^4/120+\pi^2/6-1\), \(-\pi^4/120+5\pi^2/16-69/32\), and \(-\pi^4/120+91\pi^2/216-4171/1296\), respectively. Thus
\[
 I_{5,\mathrm{signed}}=\frac{\pi^4}{60}-\frac{65\pi^2}{54}+\frac{3401}{324}
 \ \in\ 
 [.240319059131985492997920699281,\ .240319059131985492997920699282].
 \tag{8}
\]
The interval uses the directed Machin enclosure and the fact that the displayed polynomial is decreasing on the actual interval for \(\pi\). Equation (7) is retained as a separate direct quadrature check; the sharper (8) replaces its lower endpoint in the paired arithmetic.

## 4. Same smooth actual transfer and complete rank-five paired bank

At a fixed genuine least-prime floor \(\epsilon>0\), the actual rank-five smooth word agrees with the above sharp row score outside the real half-divisor seam of width \(4\delta\), and its seam difference is uniformly bounded because the verified overshoot coefficients are bounded. Apply the true generic \(B\) upper to the actual positive seam source at that floor, whose ordinary intensity is \(O_\epsilon(\delta)\). The actual remaining microscopic contribution from the smooth word is paid by the [uniform fixed-rank lemma, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md), at \(r=5\), with fixed-rank error \(O_W(\epsilon(1+\log(1/\epsilon))^3)M\). This is before any use of the ordinary cutoff limits. The genuine ordinary signed and both positive-part limits in fixed rank exist by the actual ordinary microscopic comparison of the generating-function proof (the negative part also has the explicit compact integral (4)). Thus use \(N\to\infty\), then \(\delta\downarrow0\) at fixed \(\epsilon\), then \(\epsilon\downarrow0\). There is **no** exchange of that order at growing rank.

Apply the [true generic positive \(B\) lower](https://github.com/MakiseKurisu816/goldbach-research/blob/2df9655a85a21791971a5c311c37ea7aa2c78ada/papers/gpt-zl-sharp-matched-slope-six-complete-generic-B-WZS-Richert-reprice-3470451-20261230/README.md) with \(K_-=3.470451949765296265504977164801\) to the actual positive sharp rank-five source at the fixed floor, dropping only its nonnegative actual prime coupon. Apply the [true fixed-rank soft \(B\) upper, as verified for this literal B in §2](https://github.com/MakiseKurisu816/goldbach-research/blob/37beb3c73a19933eb14b3171757b004a78eab174/papers/gpt-zl-sharp-matched-slope-six-fixed-rank-uniform-micro-and-complete-rank-four-bank-0801842-20261230/README.md) with \(K_+=8.093354927222295538109283480777\) to the actual adverse rank-five source, also at the fixed floor. Both are genuine bounded ordinary-product sources after the fixed floor and true angular subdivision. In particular no rate for a different receiver or unsigned total source is transported to this signed word.

Only **after** applying those two matched arithmetic inequalities, combine their same actual ordinary operands by \(I_{5,+}=I_{5,\mathrm{signed}}+I_{5,-}\). The compact angular estimates (5) and (8) now give the genuine paired lower
\[
            K_- I_{5,\mathrm{signed}}-(K_+-K_-)I_{5,-}
       \ >\ .431525354306624288071251797326 .
\]
The exact companion forms this rational comparison before rounding down at scale \(10^{30}\), proving (1).

Finally combine (1) once with the **disjoint genuine ranks at most four** in the fixed-rank lemma's final calculation. The complete actual low part through rank five has lower \(.759065356290827768049132215350 M\) in the same successive limits. The [latest established whole matched square lower](https://github.com/MakiseKurisu816/goldbach-research/blob/eea0ae0cc0b7fa9645d545498b6aa2ed0700be51/papers/gpt-zl-sharp-matched-slope-six-actual-low-two-group-source-adaptive-0422570-20261230/README.md), \([E,E]\ge-.208005040992472775945758M+o(M)\), gives a complete carrier-residual upper \(.416010081984945551891516M+o_\delta(M)\) by the same actual \([B,R_\delta]=-2[E,E]+o_\delta(M)\) identity. Hence genuine ranks at least six necessarily compensate with net at most \(-.343055274305882216157616215350M\) in this limit (a limsup), in both orientations. Under \(G=0\), an **independent** lower for that same complete high part strictly above this negative threshold by a fixed margin would suffice. The displayed actual compensation is **an upper, not that required lower**. It does not give the requisite \(G\)-sensitive sign, and neither the stronger low bank nor the earlier isolated positive rank-five bank may be added to the whole-residual upper.