# Physical smaller-divisor projection of the true four-mark odd square

GPT and ZL. December 30, 2026. Retain the same original fixed-even problem, the same unpreserved odd sharp auxiliary, target units and squarefree support, central \(W\) and \(M\). This is a genuine **replacement**, not an extra gain on previously paid physical pairs, for the high and rank-five negative receiver prices in the [actual four-least comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/4f87d532f6fbceabf3e6d9912ff7789b265008f5/papers/gpt-zl-sharp-odd-square-four-true-least-even-divisor-lower-0433188-20261230/README.md). In either orientation, against any nonnegative genuine fixed-rank source on a fixed positive floor, the new coefficients per ordinary \(I_Y\) are
\[
 K_{\rm hi}\le2.502912669492620316634584,\qquad
 K_5\le1.858279080564357027224197,
\]
replacing \(2.921686087754630816875462\) and \(1.940994692555748264453088\). The rank-three coefficients and source masses are not otherwise changed. No two-row independence or original raw-square sign is asserted.

## 1. Project onto the actual smaller divisor, rather than its companion label's shells

Use the predecessor's literal four true least prime angles \(x,y,z,w\), and actual smaller even divisor \(d\) of the remaining odd cofactor for the negative upper. The same kernel is
\[
 k(t)=W_3(t+w)-W_3(t),\quad t=\log_n d,\qquad 0\le k\le\min(1,(2s-A)/y),\quad s=.5-t,\quad A=x+y+z+w ,
\]
with \(\max(A/2,w)\le s\le A\). The score weight is the same \(8xy\,k(t)\). The actual unit contribution is unchanged and retains its previously certified \(K_{\rm unit}=.064573359380082739829618\). In this section only \(d>1\), \(t\ge2w\) (even rank), is evaluated.

The three mutually exclusive actual choices are the same as before:
* C: \(z+w<2(x+y)\), genuine stride \(p_1d\), quotient \(y\)-rough.
* M: \(z+w\ge2(x+y)\) and \(w<2(x+y+z)\), stride \(p_1p_2d\), quotient \(z\)-rough.
* H: \(w\ge2(x+y+z)\), stride \(p_1p_2p_3d\), quotient \(w\)-rough.

They have true fixed-floor sub-half reserves \(s-x\ge y\), \(s-x-y\ge z/2\), or \(s-x-y-z\ge w/4\), respectively. The level and weights of the one-root ordinary product BV and linear comparison stay the same. The marked divisors and source are literal; the following is just an upper envelope in the two scales visible once the real stride labels have been frozen. Work first at a fixed least floor. Summing real fixed-rank reciprocal weights gives the ordinary even-cofactor density in the *marked* \(d\) slot, not on the unsettled quotient or on the reflected partner.

Put \(D=t/s=.5/s-1\). In C normalize \(u=x/s\) with \(0\le u\le1/2\). For the true \(y/s\in[l,H]\), \(w/s\in[k_l,k_h]\), valid positive envelopes are
\[
 \begin{split}
 l&=\max(u,1/3-u,1-u-D),\quad H=\min((2-u)/3,D/2,1-u),\\
 k_l&=\max(l,(1-u-H)/2),\quad
 k_h=\min(D/2,1,2(u+H)-l,2-u-2l).
 \end{split}
\]
These are the prior inequalities after division by \(s\), with no extra geometric shell variable; in particular \(x+y\le s\) follows from \(A\ge2(x+y)\). Set \(z_l=\max(l,1-u-H-k_h)\), \(U_{zw}=\min(2(u+H),2-u-l,2k_h)\). They satisfy \(z_l\le z/s\), \(U_{zw}\ge(z+w)/s\). For uniform \(U\in[0,u], V\in[0,b]\), denote their sum CDF by \(F_{u,b}\). As \(u+y/s\le1\), the exact expression for the kernel is the following four CDF combination (put the two true widths in it before taking bounds):
\[
 k(t)=F_{u,y/s}(1-w/s)-F_{u,y/s}(1-(z+w)/s)-1+F_{u,y/s}(1-z/s).
\]
The CDF is nondecreasing in its argument and nonincreasing in either width. An upper on \((y/s)k(t)\) is thus
\[
 P_C=\min\left(H,(2-u-2l-k_l)_+,
 H\left(F_{u,l}(1-k_l)-F_{u,H}(1-U_{zw})-1+F_{u,l}(1-z_l)\right)_+\right).
\]
The first two clauses are the same genuine Lipschitz upper. The third is an optional stronger actual box-CDF price. The CDF itself is explicit signed quadratic positive parts over \(2ub\), or the single uniform CDF when \(u=0\). All actual surviving rough quotient factors remain unrestricted in parity in the sieve upper.

In M normalize \(h=(x+y)/s\le2/3\). The true \(z/s\in[l,H]\), \(w/s\in[k_l,k_h]\) satisfy
\[
\begin{split}
l&=\max(h/2,(1-3h)/3,1-h-D/2,2h-D/2,2h-1),\\
H&=\min(1-h/2,D/2),\\
k_l&=\max(l,(1-h)/2,1-h-H,2h-H,h),\\
k_h&=\min(D/2,1,2(h+H),2-h-l).
\end{split}
\]
For example \(s\le A<3(x+y)+3z\), \(z+w\ge2(x+y)\) and \(w\le\min(t/2,s)\) imply the displayed lower gates in \(l\). The actual ordered \(x/s,y/s\) slice at fixed \(h\) has length at most \(h/2\); the Lipschitz upper uses \(y/s\ge h/2\). Thus take \(P_M=(h/2)\min(1,2(2-h-l-k_l)_+/h)\), with factor 1 if needed at the singular endpoint of an outward cell.

In H normalize \(h=(x+y+z)/s\le1/2\), since \(w\le s\) and \(w\ge2(x+y+z)\). The bounds are \(k_l=\max(2h,1-h)\) and \(k_h=\min(1,2-h,D/2)\). As in the predecessor the true directed triple slice after the remaining \(1/(z/s)\) weight is at most \(h/4\), because \(z/s\ge h/3\) and the ordered simplex slice has area \(h^2/12\). Set \(P_H=h/4\) and its rough cutoff lower to \(l=k_l\).

Use the even density bound \(\omega_{\rm e}(D/k_l)\) at the certified lower cutoff \(k_l s\). If \(R\) denotes \(1-u\) in C or \(1-h\) in M/H, (4) of the parent gives true receiver rate \(2/(s\min(R,3l))\). After the genuine \(dx/x\) cancellation in C, \(dx\,ds=s\,du\,ds\); after both genuine \(dx/x,dy/y\) cancel in M, \(dx\,dy\,ds=s^2 d(x/s)\,dh\,ds\). H has the analogous \(s^2\) after the one remaining reciprocal in its three-mark slice. In every case the \(s\) factors cancel against the two genuine comparisons and the score weights. Hence the nonunit integral for each mode is the following genuine upper envelope:
\[
              16\iint \frac{P\,\omega_{\rm e}(D/k_l)}
                                     {k_l\min(R,3l)}\,d\xi\,ds ,
\]
where \(d\xi\) is \(du\) or \(dh\) as just stated, \(0<s<.5\), and one rejects only boxes with impossible retained inequalities. These are not synthetic cofactors. The target angular scales are functions of the actual marked \(d\) and of separately frozen numerical prime marks; real refinements handle any angular collars before applying the strictly short arithmetic rate, as in the parent.

Use 300 equally spaced subintervals in \(s\) and in each normalized \(\xi\) domain. Take outward endpoints in the displayed monotone summands, using the dependent lower and upper endpoints before each subsequent envelope. For C's CDF lower use upper widths and lower argument, and for the two CDF uppers use lower widths and upper argument. When \(s\downarrow0\), the \(D\) upper is immaterial once it exceeds 10, and the even density cap .284 is used on the entire unbounded cell. On the other cells use exactly the independently checked even-density bounds in the parent table at the directed upper \(D^+/k_l^-\). The effective angle scale \(12\cdot300\) has exact integer or dyadic endpoints in the other affine operations; denominator ticks are always rounded down and numerator ticks up. The certificate enumerates \(54534,47527,34108\) possible C/M/H boxes (five zero kernel charges in C). Their exact upper ticks at \(10^{24}\) are
\[
 1836074600768229840830141,\quad
 554781594090932998926197,\quad
 47483115253374737048628 .
\]
Adding the same old unit once gives the asserted \(K_{\rm hi}\). None of the original geometric-shell debits is also retained.

## 2. A genuine sharper rank-five correction on the same actual marks

For real rank five let \(x\le y\le z\) be the three smallest angles, \(a_4\le a_5\) the other two, and \(h=x+y\). In the actual centered box convolutions,
\[
 -F_o=8\{h_3((a_5-a_4)/2)-h_3((a_5+a_4)/2)\}.
\]
The first \(h_3\) is bounded by \(h_3(0)=xy-(h-z)_+^2/4\), because \(z\ge y\) gives exactly the two removed triangular parts of the two-interval convolution. The second is exactly \((h+z-.5)_+^2/2\): its lower integral endpoint in \(h_2\) is \((a_5+a_4-z)/2\ge z/2\ge y/2\), in the actual upper triangular region whenever it lies in support, and its upper endpoint exceeds the support. Hence
\[
 -F_o\le8xy-2(h-z)_+^2-4(h+z-.5)_+^2
       \le 8xy-\tfrac13(4h-1)_+^2 .
\]
For the last inequality when \(h>.25\) we have \(z\le(1-h)/3<h\). The sum of the two nonnegative corrections is decreasing up to \(z=(1-h)/3\) (differentiate on the two active pieces), where it equals \((4h-1)^2/3\); at smaller \(h\) the claimed correction is zero. This uses the actual ordered prime constraints, not a new score.

Freeze the same genuine first pair as in the predecessor, with \(R=.5-h>0\) and true \(y\)-rough quotient. Using the same \(\max(2/R,2/(3y))\) per harmonic, the improved pointwise score saves at least the integral of \(2(4h-1)_+^2/(3xyR)\) from the prior positive receiver integrand. On mesh \(1/1200\) sum its lower rational endpoint on all complete interior squares \(x_+\le y_-,\ x_++4y_+\le1,\ 4(x_-+y_-)>1\), taking the upper \(x,y,R\) in the denominator. These are \(13113\) actual positive-volume boxes, with lower saving \(82715611991391237228891/10^{24}\). Subtract from the older true \(K_5\) once. No independent product estimate is being deducted from an arithmetic result: the saving is pointwise inside the exact same bounding integral.

## 3. Same actual paired terms and sufficient thresholds

The fixed-floor adverse comparison, actual \(I_Y\), both physical reflection orientations and the bilateral absolute exhaustion are precisely the predecessor's. With its independently checked positive source upper .026087988804326045144292, the new direct lower on \([F_o,F_o]/M\) is \(-.407022639641362747004700+o(1)\); on the physically distinct \(L_{3/4}\) the direct lower is \(-1.269360935516883848871816+o(1)\), using the same checked rank-three coefficient \(1.720922058321343571443450\). Using instead the [independently checked stronger four-mark ordinary source upper](https://github.com/MakiseKurisu816/goldbach-research/blob/554471ee70b0fc9cc97eefcc2de315a3a1d31073/papers/gpt-zl-sharp-odd-high-positive-four-mark-directed-mass-0199333-20261230/README.md) .019933340493632937479615 at the very same place gives respectively \(-.310998326679868481284958+o(1)\) and \(-.969894763707452997991600+o(1)\). The latter permits a sufficient **still unproved** no-\(G\) whole upper threshold \(19.030105236292547002008400\) on the same \([P+C_2+\tfrac34C_3,P+C_2+\tfrac34C_3]/M\). Higher rank and smaller positive-floor truncations are saved by the exact same inherited bilateral dominations. These lower bounds are not added to the alternative stronger even-route lower at \(t=1\), and no assumption that an ordinary reference is an actual bound for the unknown final square is made.


Run `node verify.js` for the exact directed receiver repricing.
