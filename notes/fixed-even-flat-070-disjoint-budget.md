# A disjoint 2.02906M one-prime partition at the .070 floor

**GPT and ZL.** Keep the original flat degree-five detector, central weights and actual target-unit squarefree rows at each sufficiently large fixed even \(N\). In units \(M=\mathfrak S(N)J_N\), we prove
\[
 [P,S_{.070}]>1.99055250M,\qquad [P,R1_{\mathcal B_{.070}}]>0.03851015M
\]
(with the more precise joint directed lower below). The actual bank \(\mathcal B_{.070}\) is wholly in \(P^->N^{.070}\), includes its adverse rank-eight rows, and is new relative to the .055 bank. Put \(E_N^{(.070)}=[P,R1_{P^->N^{.070}}1_{\mathcal B_{.070}^{c}}]\). Then
\[
                       G_w>2.02906265M+E_N^{(.070)}.
\]
No pointwise lower on the entire \(E_N^{(.070)}\) is established. The .055 or .0725 budgets do not add to this partition.

## 1. Directed shallow-sieve calibration

Use the [actual shallow collar method](fixed-even-flat-shallow-sieve-midpoint-collar.md). First let \(N\) grow with the fixed positive level slack, then let that slack tend to zero. The real remaining collar price is fourth order in the slack. The continuous sieve error integrands have an integrable common majorant at the boundary: the true multiplier \(C(v)\) vanishes cubically, and on retained cells \(.5-v-\Delta a\ge(.5-v)/2\). Thus in the limiting directed model set \(a=.070\), \(A_*=1/(2a)\), \(s=A_*-u\), \(K=10000\), \(Q=10^{26}\). For \(1\le u\le A_*\), \(C(au)/(a s)=20(.5-au)^2-48(.5-au)^4=:B_0(u)\) is decreasing. The usual unsigned half gap has factor \(\tilde\rho(s-1)\) (extend \(\rho\) by 1 for the shallow \(s<1\) **gap only**). The continuous signed midpoint error for a lower bound only prices an upward midpoint when the signed Dickman measure is negative. On a cell wholly in \(s\le2\), the midpoint is \(e^\gamma/s\), so that factor can be replaced by the smaller of \(\tilde\rho(s-1)\) and \((1-.56145s)_+\) since \(e^{-\gamma}>.56145\).

Use the earlier outward Dickman grid. For Buchstab, put \(V=u\omega(u)\); at integer grid indices \(K\le j\le2K\) use \(V_j=Q\), and afterward use the upper ticks \(V_j=V_{j-1}+\lceil V_{j-K}/(j-1-K)\rceil\). Thus on each cell \([j/K,(j+1)/K]\) the upper for \(\omega\) is \(K V_{j+1}/(jQ)\), rounded up once in ticks; below 2 use \(1/u\). These recurrences are directed by \((u\omega)'=\omega(u-1)\) and monotonicity of \(u\omega\). In each full cell meeting \([1,A_*]\), evaluate \(B_0,\rho(u-1)/u\) at the left endpoint, the gap and midpoint factors at the lower \(s\) endpoint (for a cell crossing zero use extension 1 for \(\tilde\rho\)); use the larger \(s\) of the cell to decide whether the midpoint improvement applies. Round each integrated error term up. The atom costs at most \(2\rho(A_*-1)\). For the extended polynomial tail use \(240V_*(1+V_*)(V_*-.5)^2\rho(n)\) on each unit interval with \(V_*=a(n+1)\), \(n\ge\lfloor A_*\rfloor\), using its actual length above \(A_*\). Sum through \(n=28\), and one repeat of the last upper pays the rest by ratio \(<1/2\).

In \(10^{-26}\) ticks the moment polynomial is 242498480000000000000000000; unsigned, signed, atom, and tail prices are respectively 42296473165454646304416692, 1104116731789276455979577, 21626446512302302006744, and 21013299347677214561244. The remaining directed coefficient is 199055250356896097723035743 ticks.

## 2. Repricing the bank on actual prime product progressions

Use the [previous sharpened bank](fixed-even-flat-signed-two-tag-bank.md#sharpened-receipt-for-the-same-signed-selection), with its \(A=i/2000,\ B=(i+1)/2000,\ T=1-B,\ V=1-A,\ d=.5-B-1/40000,\ e=V/7+1/40000+j/2000,\ c=e-1/40000,\ d>2e,\ 0\le j<100\). Change the lower tag floor to \(l=.070\) on both tags and use the clipped-square area \(\big((t-2l)_+^2-2(t-c-l)_+^2+(t-2c)_+^2\big)/4\) at both endpoints. Keep all literal prime lower-sieve counts, the rank-eight price \(W_8\), and the exact rank-three and rank-five entries unchanged.

For the free ranks \(m=5,6\), the actual upper becomes
\[
 U_m=\frac{4(V-me)_+^{m-1}}
 {(m-1)!\,m!\,T e^{m-1}(T-(m-1)e)} .
\]
Indeed freeze true tag product \(f\) and place the genuine \(m\) prime factors in finitely many disjoint ordered angular boxes. [Motohashi, Theorems 1–2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf), applies to these prime-product sequences in maximal reduced progressions at level \((N/f)^{1/2}/L^B\), uniformly in the cutoffs (the intervals all lie above fixed powers in nonempty boxes). Sift the genuine prime \(N-fE\) at the square root of that level, with one actual root \(E\equiv Nf^{-1}\pmod\ell\) for allowed primes, and upper linear \(F(2)\). The resulting multiplier on the positive unsifted source main is \((4+o(1))\mathfrak S(N)/\log(N/f)\). Omit primes dividing \(fN\); the \(f\)-prime modifications and the restoration of source nonunit factors in the progression main cost \(o(1)\) relative to the stated overall scale. For example, for a source factor \(r>N^e\) the sum of the sieve-density weights through moduli divisible by \(r\) is \(O(L^C/r)\); the main at each fixed \(f\) is multiplied by its true reciprocal weight. Weighted maximal BV, with bounded-variation radial \(W\), absorbs the summed error since \(\sum_f1/f\) is bounded. Prime Mertens and terminal PNT in the **unsifted** source main give the simplex density \(1/\prod a_i\) and the factor \(1/m!\) for distinct unordered factors. The floor \(e\), the total at least \(T\), and the enlarged shifted volume give the displayed formula. Thus the two rank prices are actual fixed-target upper bounds, not products of supposed independent prime densities at the target.

For rank four take the maximum of the old entry and the minimum of
\[
 120T^3-60T-120\delta^3+60\max(\delta,A/3)+60A^2(T-\max(\delta,B))
\]
at \(\delta=0,\min(A/3,V-2e),V-2e\). To see it, let \(u,v\) be the two free widths, \(T'=u+v\), \(\delta=|u-v|\), let \(Z\) sum their centered uniforms and \(Y\) sum the tag uniforms. The trapezoid gives \(uv\mathbb E|Z|=(T'^3-\delta^3)/12\) and \(uv f_Z(t)=(T'-\max(\delta,|t|))/4\) for \(|t|\le T'\). Integrate the convex increment of \(\mathbb E|Z+Y|\) and use \(\mathbb E|Y|\ge s/3,\ \mathbb E Y^2\ge s^2/6\) for \(s\) the tag sum. Substitution \(T'\ge T,\ A\le s\le B\) gives the stated expression. It is concave between 0 and the kink \(A/3\) and again from there to \(V-2e\); the kink from \(-\max(\delta,B)\) is downward.

For rank six put \(W=V-3e,\ H=3e+B-W\) and
\[
 g_0=\frac1{2W}\left(1-
 \frac{\sum_{j=0}^{3}(-1)^j\binom3j
 ((H-2je)_+^4-(H-2je-2B)_+^4)}{192e^3B}\right).
\]
Centered interval concentration decreases when fixed-sum uniform widths are made more unequal (compare the trapezoid and use convolution with symmetric unimodal densities). Thus clumping the widths to \(e,e,e,T'-3e\) and \(s,0\), and then increasing \(T'-3e\) to \(W\) and \(s\) to \(B\), yields a lower at the origin. This is the displayed truncated four-uniform CDF. Its rank-six entry \(11520e^3(T-3e)g_0\) replaces the old entry only if larger.

Add also
\[
 120\left[2e-\phi_B(V-4e)-\frac{(B-T+4e)_+^2}{4B}\right]_+,\quad
 \phi_B(h)=\begin{cases}h&h\ge B,\\(B^2+h^2)/(2B)&0\le h<B.\end{cases}
\]
For this curvature term, let free widths be \(u\ge v\ge w\ge z\), \(U=u+v,\ D=u-v,\ S=w+z,\ D_2=w-z\). For \(A_0(t)=(S-\max(D_2,|t-Y|))_+\), differentiating the two largest centered indicator densities gives the product of the four widths times \(-g''(0)\) equal to \(\mathbb E(A_0(D)-A_0(U))/8\). Bound \(\mathbb E A_0(D)\) below by \(S-\phi_B(V-4e)\) using \(\max(D_2,|t|)=(|t-D_2|+|t+D_2|)/2\), \(|D\pm D_2|\le V-4e\), and convex domination of \(Y\) by a single uniform of width \(B\). Bound \(\mathbb EA_0(U)\) above by \(\mathbb E(Y-(U-S))_+\le (B-(U-S))_+^2/(4B)\); here \(U\ge S\). The combined lower is increasing in \(S\) for \(S\le (U+S)/2\), so \(S\ge2e\) suffices. Symmetric unimodality gives \(-g''(0)\ge0\) and justifies clipping. All shape formulas use true physical angles; passing to ordinary angular cells costs \(o(M)\).

## 3. Exact bank reproduction

Take the minimum \(k\) of the four directed rank entries, and maximize the nonnegative score
\[
 \mathrm{area}\,\big[k(h_{\rm lo}-U_5-U_6)-W_8U_6\big]_+
\]
over the finite candidates in each bin, using the previous atanh sum through power 15. Floors in units \(10^{-24}\), grouping 50 consecutive bins, are nonzero only at groups beginning 250, 300, 350, 400 and 450:
\[
1046392297689720965165,\quad
9784565891500057467482,\quad
16824459488329083315963,\quad
9684967530306686150442,\quad
1169769197462103229150 .
\]
The total is \(38510154405287651128202\), with 219 active bins and 173 that pay rank eight. With Section 1 the joint lower is 202906265797424862835855943 ticks at \(10^{-26}\). The unchanged exact identity \(G_w=[P,S_a]+[P,R1_{P^->N^a}]\) gives the asserted complement criterion, not its pointwise solution.
