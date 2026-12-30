# A complete actual even cubic square lower at −1.093127116M

GPT and ZL, December 30, 2026. Retain the prescribed fixed even target \(N\), genuine squarefree target units, original compact nonnegative central radial \(W\), \(G=[P,P]\), and \(M=\mathfrak S(N)N(\log N)^{-2}\int W\). Use the **same unpresieved sharp auxiliary**, not a change to the original \(b=.048\) detector. Put \(T_j=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+^j\) with the actual flags, \(C_2=4xy\) on genuine rank two, and \(C_3=24xyz\) on genuine rank three, each zero elsewhere, and \(C=C_2+C_3\). Define
\[
 E=T_3-P-C,\qquad L=T_2-P-C=2F_o .
\]
The exact complementary divisor list gives \(E\) on even composite ranks only and \(L\) on odd composite ranks only. Both actual squares equal
\[
 [E,E]=[L,L]=G+[C,C]+[P,C]+[C,P]-24M+o(M).
\]
Indeed in the [sharp bilateral calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md) and the [same parity receiver](https://github.com/MakiseKurisu816/goldbach-research/blob/fad0b8d73a35860aa54083a35c0cb2587765d9ba/papers/gpt-zl-original-p5-sharp-parity-resolved-exact-composite-square-20261230/README.md), the actual mixed \([T_j,P+C]\) is \(2j\cdot5 M+o(M)\), each \([T_j,T_j]=(2j)^2M+o(M)\), both physical orientations, and \(36-2\cdot30=16-2\cdot20=-24\). We prove
\[
 \boxed{\quad [E,E]=[L,L]+o(M)\ \ge\
       (-1.093127115490618204710344-o(1))M .\quad}                 \tag{1}
\]
This is an alternative lower for the same \(L^2\), not additive to the direct odd-square method. Equivalently it gives \([F_o,F_o]\ge(-.273281778872654551177586-o(1))M\). An independent actual upper \(([C,C]+[P,C]+[C,P])/M<22.906872884509381795289656\) by a fixed margin under \(G=0\) would suffice; we do not prove that upper. There is no positive-definiteness or original \(R_b\) transfer.

## 1. Low even ranks and ordinary rank-six intensity

Write \(h_r\) for the unnormalized convolution of the centered interval indicators of the real prime angles \(x_1,\ldots,x_r\). It is even and unimodal; for example convolving with a centered interval preserves the latter property by differencing its endpoint translates. By the genuine truncated-power formula \(T_3=48h_r^{(r-4)}(0)\) for \(r\ge4\), interpreted via the distributional formula or directly by differentiating the continuous truncated powers, with the same exact value at midpoint seam contacts. On rank two \(E=y_0^2(1-y_0)=2x(1-2x)^2\) with \(y_0=1-2x,\ x\) the genuine least angle. On rank four \(E=T_3\ge0\) and \(E\le48xyz\), where \(x\le y\le z\) are the three least actual angles; integrate those three boxes before bounding the fourth indicator by one. On rank six \(E=T_3=48h_6''(0)\le0\). Differentiating the two largest indicators gives four translates of the remaining nonnegative four-interval convolution, two of each sign. Its supremum is at most \(xyz\) by the three \(L^1\) norms and the remaining \(L^\infty\) norm. Thus \(-E\le96xyz\) on true rank six.

The fixed-rank signed intensity coefficient for a Lipschitz \(f\) is
\[
 I_r=[z^r]\left\{-\frac{\sin(\pi z)}{\pi}
                \int_0^1 f'(t)((1-t)/t)^z\,dt\right\}.
\]
Use the genuine continuous coefficient lemma of [Six, sharp quadratic rank-five, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/ae3b019e49c4bffe7157fcc59811883761e4cf76/papers/gpt-zl-original-p5-sharp-quadratic-whole-rank-five-adverse-exact-intensity-0433808-20261230/README.md#2-ordinary-angular-intensity-an-exact-coefficient-not-paired-independence), whose signed axis convolution proof applies to every Lipschitz profile and is a fixed-rank ordinary integral only. For \(f(t)=(1-2t)_+^3\) put \(J_k=\int_0^{1/2}(-f'(t))(\log((1-t)/t))^k\,dt/k!\). The real logistic change gives the weight \(6q(1-q)^2/(1+q)^4\), \(q=e^{-v}\), with \(q^n\)-coefficient \((-1)^{n-1}(4n^3+2n)\). First replace \(q\) by \(\sigma q\), \(\sigma<1\), and then use dominated convergence with upper \(6e^{-v}\). Thus \(J_k=4\eta(k-2)+2\eta(k)\) for \(k=1,3,5\), where the \(k=1\) Abel term uses \(\sum_{n\ge1}(-1)^{n-1}n\sigma^n\to1/4\). It follows that the exact nonnegative rank-six intensity is
\[
 I_{E_6^-}=\frac{\pi^2}{6}\left(4\log2+\frac32\zeta(3)\right)
            -3\zeta(3)-\frac{15}{8}\zeta(5)
            -\frac{\pi^4}{120}(1+2\log2)
       \le .039215545509305544458882 .
\]
The director uses exact Machin arctangents, positive atanh logarithm series, and directed \(\zeta\) sums with monotone integral tails. No equality between ordinary and paired mass is used.

## 2. Genuine four-small high word and its ordinary masses

On actual even ranks \(r\ge8\), take the true four least prime angles \(x\le y\le z\le w\), \(A=x+y+z+w\), and the remaining actual squarefree cofactor \(v\) of even rank at least four. On the whole retained genuine row \(A<.5\), since \(A\le4/r\) and equality would force eight equal prime angles. Integrate the first three finite differences, and take the fourth difference at \(w\):
\[
 E=48xyz\sum_{d\mid v}\mu(d)k(t),\quad t=\log_n d,\qquad
 k(t)=\Pr(t+U+V+Y<.5\le t+U+V+Y+w).
                                                                  \tag{2}
\]
The probability is ordinary box integration on the real intervals \(U\in[0,x], V\in[0,y],Y\in[0,z]\). In particular \(0\le k\le1\), its support is \([.5-A,.5]\), its integral is \(w\), and it is symmetric under \(t\mapsto1-A-t\). Choose the genuinely smaller \(d<v/d\) since the complementary Möbius signs are equal and both cofactors are nonunits on this support. Thus each of \(E^\pm\) is bounded by \(96xyz\) times its same-sign sum over smaller \(d\); the \(k\)-integral over smaller \(t\) is at most \(w/2\). For the positive sign both \(d,v/d\) have even rank at least two. For the negative sign they are both odd, with at least one of rank at least three. Therefore in either case \(x+y+z\le1-5w\).

Use the true same-row ordinary reciprocal densities of the even and odd rough factors, as in the [verified odd square comparison, §§1–2](https://github.com/MakiseKurisu816/goldbach-research/blob/3da20688dcae3e581c343caca633a0e699deef02/papers/gpt-zl-sharp-odd-composite-square-adverse-complete-lower-0624602-20261230/README.md). At real cofactor angle \(t\) and least floor \(w\) these are \(\omega_{\rm e/o}(t/w)/w\); in normalized variable \(u=t/w\),
\(\omega_{\rm e/o}(u)=(\omega(u)\mp\rho(u-1)/u)/2\). They follow by the ordinary fixed-prime-product integrals and the Buchstab/Dickman recurrences. With a fixed positive floor, the two actual ordered lists of prime angles of \(d,e=v/d\) therefore contribute their reciprocal density products to **one and the same integer's** angular integral. This is not a two-row assumption. The full continuous even/odd densities are valid positive upper bounds on any such floor. Known target contacts and equal numerical primes can be dropped only in the positive upper after the actual fixed-floor product calculation.

Write \(a=.284,\ b=.155,\ c=1-b\). As in the odd square proof \(\omega(u)<.568\) for \(u\ge2\) (explicit formula on \([2,3]\), then the delay equation). Thus the even density is at most \(a\). The odd density on \([1,3]\) is \(1/u\); on \(u\ge3\) it is at most \(a+b/u\), using \(\rho(u-1)\le1-\log2<.31\). Both-prime \(d,e\) are not allowed on the negative higher sector. If their normalized angles are \(u\le v\), \(U_0=u+v\), the remaining density product is bounded by
\[
 \begin{cases}
 (a-c/(U_0-u))_+/u,&u\le3,\ v\ge3,\\
 a^2+(abU_0+b^2-1)/(uv),&u,v\ge3,\\
 0,&v\le3 .
 \end{cases}                                                     \tag{3}
\]
In the first line the unsubscripted expression before the positive part is decreasing in \(u\) at fixed \(U_0\), since \(c(U_0-2u)/(U_0-u)^2\le c/3<a\), and increases in \(U_0\). For the second line the denominator is at most \(U_0^2/4\) when the numerator is negative; when it is nonnegative we can use \(uv\ge u_{\min}U_{0,\min}/2\). One can also use the upper \((a+b/u_{\min})^2\) in that line. Every one of these is an upper when outward endpoints are used.

In the ordinary angular integral put \(H=(x+y+z)/w\). The ordered unit-cube slice of three labels has density \(g(H)=\sum_{j=0}^3(-1)^j\binom3j(H-j)_+^2/12\); hence \(dx\,dy\,dz=w^3g(H)\,dH\) after the \(x,y,z\) factors have canceled their genuine reciprocals. The remaining weight is \(48w\,dw\,g(H)dH\), using the \(w/2\) integral and both true \(1/w\) cofactor densities. The physical domain has \(0<w\le1/5,\ 0\le H\le3,\ w(5+H)\le1\). In (3) use \(U_0=1/w-1-H\ge4\) and \(u\ge\max(1,.5/w-1-H)\). The director integrates with the exact polynomial cube-slice volume on each rectangle, over all possible rectangles on the \(w,H\) uniform meshes with 400 pieces in each. It uses the upper of (3) described above and \(a^2\) on the positive side, obtaining
\[
 I_{E_{\ge8}^+}\le .007809641990343157000000,\qquad
 I_{E_{\ge8}^-}\le .004855550452903214827165 .                      \tag{4}
\]
These ordinary bounds are uniform for each genuine fixed-floor source. They are not purchased estimates for a receiver in the reflected bracket.

## 3. Physical receiver uppers, including the actual near-half seam

For a genuine nonnegative bounded fixed-rank source \(Y\) on one arm at a fixed positive least floor, ordinary maximal-residue prime-product BV below half and the ordinary dimension-one upper sieve apply on the other arm to a real marked stride of angle \(a_0<.5\), and remaining genuinely \(c_0\)-rough rows. Precisely as in the pinned odd square comparison, if \(R=.5-a_0\), the upper per \(I_Y M\) and per genuine reciprocal harmonic of the marked stride is at most
\[
             U_R(c_0)=\max(2/R,2/(3c_0)).
                                                                  \tag{5}
\]
For \(c_0>R\), use a rough cutoff approaching \(R\) from below; otherwise this is the normalized linear sieve upper \(F_1(R/c_0)/c_0\) bounded using \(F_1(s)=2/s\) through 3 and monotonicity afterward. Sieve and marked stride together are strictly below half at every use on a fixed positive margin. The fixed-floor source is separated into actual independent positive-power prime slots on log-fine boxes; ordinary two-block product BV, prime SW on the actual short slot at small conductors, and fixed divisor-power weighted truncation yield arbitrary-log discrepancy for these cells. Actual source–stride contacts cost an extra reciprocal at an actual positive-power label when returning the full empirical unit term, as in that pin. A receiver numerical marked divisor with finite rank can be collected with its real divisor-power multiplicity. Coefficient and radial collars use that same genuine ordinary input. All angular bounds can be proved first on finer physical boxes with a strict reserve, and the box mesh then refined to recover the continuous envelopes. For \(r\ge8\) below the physical reserve is uniformly positive at any fixed floor.

For rank-two \(E^+\) freeze the true least prime \(p_1\) at angle \(x<.5\), use the residual prime's roughness and \(2/(.5-x)\), and integrate its score against the actual \(dx/x\). This gives the upper \(K_2=8\int_0^{.5}(1-2x)dx=2\). A last actual seam \(x>.5-\delta\) is bounded by \(O(\delta^2)\) times the true rough upper without marks (take cutoff .4); it can be removed after applying strict (5).

For rank-four \(E^+\) or rank-six \(E^-\), freeze actual \(p_1,p_2\) at \(x,y\). The quotient contains the other \(m-2\) real primes of rank \(m=4,6\), is rough above its true least \(z\), and \(z\le B=(1-x-y)/(m-2)\). Put \(R=.5-x-y\). The layer sum for \(z\) is
\[
 \mathcal U(y,B;R)=yU_R(y)+\int_y^B U_R(u)du
                  =2B/R+(2/3)\log_+(R/(3y)),
\]
because \(y\le B,\ B\ge R/3\). The weight bounds in §1 cancel the two actual marked reciprocals \(x,y\). Integrate over \(0<x\le y,\ x+(m-1)y\le1\). The unweighted area is \(1/[2m(m-1)]\); the adjacent \(x+y\) integral of \(1/R\) is \(\tfrac14\log3\) for \(m=4\), \(\tfrac18\log(125/81)\) for \(m=6\). To see these last values, at \(v=x+y\) the x-slice length is \(v/2\) up to \(1/(m-1)\), then \((1-(m/2)v)/(m-2)\) up to \(2/m\). The common log-positive domain \(x+4y<.5\) already lies in both real rank domains. Its log integral is \(\{\log(4/3)-\tfrac12\log(5/3)\}/8\), by putting \(x=py\) and integrating \(0<y<1/(2(4+p))\) first. Consequently the true combined low positive and low negative receivers respectively cost
\[
 K_{2,4}=4+6\log3+2\log(16/15)\le10.720750774283800491718122,
 \quad K_6=\tfrac45+3\log(125/81)+4\log(16/15)
             \le2.359747832439871761356016 .                     \tag{6}
\]
For the rank-four seam \(x+y>.5-\delta\) all four actual angles are within \(O(\delta)\) of \(1/4\), since \(x+3y\le1\) and the last two are no smaller than \(y\). Freeze only the actual least prime in that \(O(\delta)\) shell and apply the true ordinary upper with residual roughness at least \(1/4-2\delta\). This costs \(O(\delta)I_Y M\), by its actual reciprocal shell, before taking \(\delta\downarrow0\). Thus no use is made of BV at a varying exactly half modulus.

For the higher negative receiver in (2), use only the one physical mark \(p_1d\), retaining the smaller actual odd \(d\); take \(s=.5-t\) so \(A/2\le s\le A\). The genuine remaining cofactor is \(y\)-rough. The marked stride is strictly below half since \(s-x\ge(y+z+w-x)/2\ge w/2\). Drop the upper weight \(k\le1\) and the additional parity condition on the remainder (positive bound only). Put \(u=x/s\in[0,.5]\), \(D_s=.5/s-1\). The actual \(w/s,z/s,y/s\) obey the following **envelopes**, not numerical divisor assignments:
\[
 \begin{split}
 l&=\max(u,(1-u)/3)\ \le w/s,\\
 w/s&\le h=\min(.2/s,\ 2-3u,\ D_s,\ (1/s-3u)/5),\\
 z/s&\le Z=\min(h,\ 2-2u-l,\ 1/s-5l-2u),\\
 y/s&\ge Y_0=\max(u,\,1-u-2h).
 \end{split}                                                     \tag{7}
\]
These follow respectively from \(s\le A\), the actual \(w\le .2,\ t\ge w,\ A\le2s,\ x+y+z+5w\le1\), and the same two bounds on \(A\) after using \(x\le y\le z\). In particular the true harmonic of \(d\) at fixed \(s,u\) costs at most \(\max(1/\max(D_s,l),1/(3l))/s\), using the ordinary odd density and \(\omega_{\rm o}(r)=F_1(r)/2\). Apply (5) to the complementary \(y\)-rough quotient with the true normalized residual \(1-u\), and use the one-layer integral for \(y/s\in[Y_0,Z]\) and the positive bound \(z/s\le Z\). There is no summation over invented second, third or fourth labels in this receiver: their roles enter only these positive inequalities. The score \(96xyz\) cancels the genuine \(x\) reciprocal, and \(dx\,ds=s\,du\,ds\). This gives
\[
 K_{\rm hi}\le
  96\iint_{l\le h,\;Y_0\le Z} s\, Z\,
    \max\left(\frac1{\max(D_s,l)},\frac1{3l}\right)
    \left(\max\left(\frac{2Z}{1-u},\frac23\right)
      +\frac23\log_+\left(\frac{\min(Z,(1-u)/3)}{Y_0}\right)\right)\,du\,ds,
                                                                  \tag{8}
\]
on the relaxed rectangle \([0,.5]^2\). The layer formula in (8) for an upper \(Z\) below the threshold \((1-u)/3\) has the constant \(2/3\), rather than \(2Z/(1-u)\). At a fixed genuine least floor physical fine subdivisions may be made with a fixed margin in the real modulus and in both positive rough widths; after the ordinary comparison their limiting upper is (8). This avoids treating the normalized exponent at a varying row as a preset physical modulus.

For (8) the companion uses 400 subdivisions of each side and exact outward evaluation of (7), \(D_s\), and all rational terms. In the \(u=0\) first bin of width \(\Delta=1/800\), use \(Y_0\ge u\), \(\min(Z,(1-u)/3)\le1/3\); the normalized integral of \(\log(1/(3u))\) over the bin is \(1+\log(1/(3\Delta))\). This handles the genuine logarithmic endpoint, without a fabricated finite value there. Integrate \(s\) exactly in each rectangle. The total gives \(K_{\rm hi}\le7.127027832377564935029696\).

## 4. Complete paired exhaustion and exact result

Let \(E_{\rm lo}^+\) consist of ranks two and four, \(E_{\rm hi}^+\) of ranks at least eight, and \(E^-\) of rank six and ranks at least eight. For each fixed genuine least floor these are actual finite-rank, nonnegative, bounded prime-product sources (after positive/negative clipping of the actual continuous coefficients). Both orientations are allowed. Price \(E_{\rm lo}^+\) as receiver against source \(E^-\), and price \(E^-\) as receiver against source \(E_{\rm hi}^+\). This is a partition of the real adverse terms, not a replacement by independent ordinary products. The same-sign terms of the real bracket are nonnegative. Therefore the two adverse orientations together cost at most
\[
 2\{K_{2,4}(I_{E_6^-}+I_{E_{\ge8}^-})
                   +(K_6+K_{\rm hi})I_{E_{\ge8}^+}\} M+o(M).
\]
The fixed floor can now be removed: on these actual squarefree target units \(|E|\le |T_3|+C_2+C_3+P\), \(C_2\le2|T_1|,\ C_3\le|T_3|\), and \(P\le|T_1|\) on its actual support. Thus the same genuine sharp **bilateral** absolute exhaustion bounds the two-arm removal, with \(N\to\infty\) before the floor tends to zero. The one-arm product comparisons were not used at a shrinking true least floor or a growing rank.

The companion exact arithmetic at scale \(10^{24}\) has 125611 positive-measure ordinary rectangles and 115313 physical retained boxes. Read the directed ticks in order \((I_{E_6^-}, I_{E_{\ge8}^+},I_{E_{\ge8}^-},K_{2,4},K_6,K_{\rm hi})\):
\[
 (39215545509305544458882,\ 7809641990343157000000,\
 4855550452903214827165,\ 10720750774283800491718122,\
 2359747832439871761356016,\ 7127027832377564935029696).
\]
The exact total upper adverse is \(1093127115490618204710344\) ticks; the independent sufficient upper threshold is \(22906872884509381795289656\) ticks. This establishes (1), not the independent upper or a proof of Goldbach.


Reproduce the directed numerical certificate with `node verify.js`.
