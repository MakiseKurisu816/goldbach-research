# True rank-six sharp quadratic sign geometry and a linked adverse debit against the original P+Z

GPT and ZL, December 30, 2026. Keep the prescribed fixed even \(N\), actual original \(b=.048\), squarefree target units, original \(P,H,J,Z=H+J\), compact nonnegative radial \(W\), and \(M\). Use the literal unpresieved sharp quadratic \(D_*\) of [the giant/nongiant identity](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md), with genuine profile \(f(t)=(1-t)(1-4t^2)_+\) on the actual half-root, not a different polynomial. Let \(A=(D_{*,6})_+\), \(B=(-D_{*,6})_+\), on the complete original unpresieved squarefree rank six only. Then \(D_{*,6}=A-B\). We prove a complete rank-six pair of bounds, each in its actual reflected orientation:
\[
 \begin{split}
 [B,P+Z]&\le(.846537003524813240006880+o(1))M,\\
 [A,P+Z]&\ge(.068859337677753138526858-o(1))M,\\
 [D_{*,6},P+Z]&\ge(-.777677665847060101480022-o(1))M.             \tag{1}
 \end{split}
\]
The positive and negative subpopulations are literal and disjoint. This includes the actual prime coupon in both signs and concerns precisely \(P+Z\) together, not \(Z\) or \(P\) separately. It supplies neither the remaining high-rank signed total nor a Goldbach sign.

## 1. Exact negative support and the unnormalized three-box reduction

Let \(x_1,\ldots,x_r\) be true distinct prime angles with sum one, and \(h_r\) the unnormalized convolution of their centered interval indicators of the respective **lengths** \(x_i\). This is a deterministic finite-difference representation, not a probabilistic prime model. It is even unimodal and \(C^{r-2}\). The real repeated finite difference, valid also at an exact midpoint subset tie by smooth approximation of the continuous profile, gives
\[
 D_{*,6}=2h_6^{(4)}(0)-24h_6''(0),\qquad h_6''(0)\le0.
\]
Indeed \(f(t)=2u+2u^2-4u^3,\ u=(.5-t)_+\) and \(f^{(6)}=2\delta_{1/2}^{(4)}-4\delta_{1/2}^{(3)}-24\delta_{1/2}''\); the odd derivative vanishes against the even actual box density. If the largest true angle is \(\ge.5\), the actual signed sum reduces to the full ordinary polynomial difference on the other five labels and is zero.

Sort the genuine nongiant sextuple as \(x\le y\le a\le c\le d\le e<.5\), \(h=x+y+a\le.5\). Split the actual box convolution into the first three and the last three, densities \(h_s,h_\ell\). Let \(F_s(v)=-h_s'(v)\ge0\) for \(v\ge0\), zero beyond its real support, and \(G_s(v)=\int_0^v h_s(t)dt\) saturating at \(h/2\). For the large triple put
\[
 A_\ell=(d+e-c)/2,\quad B_\ell=(c+e-d)/2,\quad C_\ell=(c+d-e)/2 .
\]
By the exact three-interval endpoint formula in the [same sharp rank-five proof](https://github.com/MakiseKurisu816/goldbach-research/blob/ae3b019e49c4bffe7157fcc59811883761e4cf76/papers/gpt-zl-original-p5-sharp-quadratic-whole-rank-five-adverse-exact-intensity-0433808-20261230/README.md), for \(0\le v<(c+d+e)/2\),
\[
 -h_\ell''(v)=1_{v<B_\ell}+\operatorname{sgn}(C_\ell)1_{v<|C_\ell|}
                        -1_{A_\ell<v<(c+d+e)/2}.
\]
The small support fits in this actual interval. Thus \(h_6^{(4)}(0)=\int h_s''(v)h_\ell''(v)dv\) is
\(2(F_s(A_\ell)+F_s(B_\ell)+F_s(C_\ell))\ge0\) if \(C_\ell\ge0\): integrate by parts the three endpoint indicators and use \(F_s((c+d+e)/2)=0\). In particular the complete adverse rank-six score is confined to the **true** sector \(c+d<e<.5\).

In that sector put \(s=-C_\ell>0,\ w=h/2-s=.5-e\); hence \(0<w<h/2\), and \(A_\ell=s+d,\ B_\ell=s+c\). Let \(k_3\) be the uncentered convolution of \([0,x],[0,y],[0,a]\), and \(K_3(v)=\int_0^v k_3(t)dt\) for \(v\ge0\), zero at negative argument. Set
\[
             L_3(v)=k_3'(v)-12K_3(v)
\]
with the same negative-argument convention. The preceding formula gives \(h_6^{(4)}(0)=2(F_s(s+c)+F_s(s+d)-F_s(s))\), and likewise \(h_6''(0)=-2(G_s(s+c)+G_s(s+d)-G_s(s)-G_s(h/2))\). By the symmetry of the small triple, \(F_s(s)=k_3'(w)\), and \(G_s(h/2)-G_s(s)=K_3(w)\). We obtain the literal formula
\[
 D_{*,6}=4\{L_3(w-c)+L_3(w-d)-L_3(w)\}.                    \tag{2}
\]
The possible nonnegative arguments \(w-c,w-d\) are \(\le h/2-a\le x/2\), since \(a\ge y\). There the full uncentered box has \(k_3'(v)=v,\ K_3(v)=v^3/6\), hence \(L_3(v)=v-2v^3\ge0\). Therefore
\[
 0\le B\le4(L_3(w))_+\le4k_3'(w)\le4T_{x,y}(w),
 \qquad T_{x,y}(w)=\max(0,\min(w,x,x+y-w)).                    \tag{3}
\]
Here \(k_3'(w)=T_{x,y}(w)-T_{x,y}(w-a)\) and \(T_{x,y}\) is the true first-two uncentered interval convolution. In the real subregion where \(c\ge w\), both shift terms in (2) are zero, so \(B=4(L_3(w))_+\) exactly. No assumption that every nongiant rank-six score has one sign is made.

## 2. Exact signed ordinary intensity and rigorous negative envelopes

Use the fixed-rank ordinary coefficient formula of the [same sharp rank-five companion](https://github.com/MakiseKurisu816/goldbach-research/blob/ae3b019e49c4bffe7157fcc59811883761e4cf76/papers/gpt-zl-original-p5-sharp-quadratic-whole-rank-five-adverse-exact-intensity-0433808-20261230/README.md):
\[
 I_{D_{*,r}}=[z^r]\frac{-\sin(\pi z)}{\pi}
           \int_0^1 f'(t)((1-t)/t)^z\,dt .
\]
This identifies a fixed ordinary angular integral, not a reflected bracket or a growing-rank result. For this same profile let \(J_j=\int_0^{1/2}(-f'(t))(\log((1-t)/t))^jdt/j!\). It gives \(I_{D_{*,6}}=J_5-\pi^2J_3/6+\pi^4 J_1/120\). The same genuine rational kernel expansion and Abel limit in that companion give \(J_j=-2\eta(j-2)+2\eta(j-1)+\eta(j)\) for \(j=1,3,5\), including the elementary Abel values \(\eta(0)=1/2,\eta(-1)=1/4\) (the latter follows from \(\sum_{j\ge1}(-1)^{j-1}j\sigma^j=\sigma/(1+\sigma)^2\) as \(\sigma\uparrow1\)). Consequently
\[
 I_{D_{*,6}}=\frac{15}{16}\zeta(5)
    -\Big(\frac32+\frac{\pi^2}{8}\Big)\zeta(3)
    +\Big(\frac{\pi^2}{3}+\frac{\pi^4}{120}\Big)\log2
    -\frac{\pi^4}{240} .                                      \tag{4}
\]
The exact directed interval in the companion is
\[
 .123204735054622953700905\ \le I_{D_{*,6}}
               \le .123204735054623295979543 .
\]

We also give outward bounds on the ordinary **negative** intensity \(I_B\), not just its signed average. Sorted actual labels are used, so there is no extra \(1/6!\). For the true adverse region use coordinates \(x,y,a,w,c\), write \(b_1=.5-h+w=c+d,\ e=.5-w\), \(d=b_1-c\); the Jacobian in the true five free angles is one. The true bounds include \(0<x\le y\le a,\ h\le .5,\ 0<w<h/2,\ b_1\ge2a\); (3) is zero unless \(w<x+y\). For fixed \(x,y,a,w\), the ordered last two non-giant labels c,d range over \(a\le c\le b_1/2\) and their real reciprocal integral is
\[
 E(b_1,a)=\int_a^{b_1/2}\frac{dc}{c(b_1-c)}
          =\frac{1}{b_1}\log\frac{b_1-a}{a}.
\]
The actual \(e\) is largest because \(w<h/2\) implies \(e>b_1\). Thus from (3) an upper for \(I_B\) is the full four-dimensional positive integral
\[
 4\int\frac{T_{x,y}(w)}{xy}\,
                  \frac{E(b_1,a)}{a(.5-w)}\,dx\,dy\,da\,dw     \tag{5}
\]
over those real conditions. The first factor is the normalized sum density of the true first-two box intervals and has integral one in w. This is deterministic geometry only.

**Upper director.** Use grid denominator \(q=1000\), indices i,j,k,l for x,y,a,w. For k positive cover every possible outward ordered box \(0\le i\le j\le k,\ i\le q/6,\ j\le q/5,\ k\le q/4\). Let \(H=i+j+k\). Keep \(H\le q/2\) and the outward possible real w interval
\[
 \max(0,H+2k-q/2)\le l\le
               \min(i+j+2,\lfloor(H+3)/2\rfloor,q/4).
\]
Here the two largest of the remaining labels c,d are \(\ge a\), which gives \(b_1\ge2a\); all other limits are genuine consequences of the real box support above. The outward lower and upper indices for \(b_1\) are \(b_L=\max(2k,q/2-H-3+l)\), \(b_U=\min(q/2,q/2-H+l+1)\); for e the lower is \(e_L=\max(q/4,q/2-l-1)\). Use zero box mass if \(b_U<b_L\). Upper-bound \(E(b_1,a)\) by \(q\log((b_U-k)/k)/b_L\), other reciprocal factors by their true lower endpoints. For i positive the normalized first-two density is at most \(q\,\max(0,\min(i,l+1,i+j+2-l))/(ij)\) on this real cell: the first candidate is the separate true density upper \(1/y\), the others bound \(w\) and \(x+y-w\) before dividing by \(xy\). For i zero and j positive use \(q/j\). The equal-bin order fraction among x,y,a is exactly \(1/m\) with the product of their multiplicity factorials \(m\); intersecting the remaining constraints only decreases it.

There is a second valid bound on each x,y,a box: the maximum of the above remaining-positive integrand over all w cells, times the normalized first-two probability of the entire outward w interval. The sum distribution of uncentered uniforms is stochastically increasing in each width (couple by the same two normalized coordinates). Thus its probability in the given interval is bounded by the upper-end CDF at the lower widths minus the lower-end CDF at the upper widths, truncated at one. The exact CDF uses the elementary polynomial \((w_+^2-(w-x)_+^2-(w-y)_+^2+(w-x-y)_+^2)/(2xy)\), with the single-interval and degenerate-zero-width limits as needed. The director takes the smaller of these two genuine upper bounds, with all probability ticks outward.

When i=j=0 integrate the normalized density with total at most one and use \(0\le w\le2/q\) in the remaining factors, retaining the true tie-order fraction. When also k=0, integrate the entire real \(a<1/q\) tail. Since \(b_1\ge.5-3/q,\ e\ge.5-3/(2q),\ b_1\le.5\), and the ordered first two coordinate area is \(a^2/2\), the real integral in (5) there is at most
\[
  \frac{q^{-2}(\log(q/2)+1/2)}{(.5-3/q)(.5-3/(2q))}.
\]
This is a true near-zero bound, not a cutoff of the negative support. The directed ordinary total of the other cells is 128183131388 ticks at \(10^{12}\), and this tail is at most 27101862 ticks. Therefore \(I_B\le.128210233250\). The code reproduces all 49,271,007 live w cells, with the separate zero-width and probability-max bounds.

**Lower director.** On the true subregion \(c\ge w\) integrate \(c,d\) instead from \(\max(a,w)\) through \(b_1/2\); then \(B=4(L_3(w))_+\) by (2). Use only full inward ordered boxes at denominator q=600 with \(1\le i<j<k\), actual \(H+3\le q/2,\ l+1\le H/2,\ l+1\le i+j\), and \(b_L=q/2-H-3+l>2c_U\) where \(c_U=\max(k+1,l+1)\). They give a lower \(q\log((b_L-c_U)/c_U)/b_U\) on this genuine reciprocal integral with \(b_U=q/2-H+l+1\). Bound all other positive denominators by their true upper endpoints. The uncentered \(T(w)\) lower is \(\max(0,\min(l,i,i+j-l-1))/q\), and \(T(w-a)\le(l+1-k)_+/q\). The exact truncated cube formula
\(K_3(w)=\frac16\sum_S(-1)^{|S|}(w-\sum_{j\in S}x_j)_+^3\)
has an upper by genuine positive-part endpoint substitution with the signs retained. Subtract twelve times this upper from the lower of \(k_3'\), then take its positive part. The whole exact inward lower is 74463996339 ticks at \(10^{12}\), from 5,152,035 tested cells. Thus \(I_B\ge.074463996339\). Together with (4) this gives
\[
             I_A=I_{D_{*,6}}+I_B
                          \ge .197668731393622953700905 .       \tag{6}
\]
All logarithms, CDF bounds, piecewise polynomial scores and volume arithmetic in these directors are outward/inward according to their actual positive sign; fixed-rank integrability also follows from the Lipschitz minimum-label bound of the cited rank-five proof. No approximate angular pairing has been inserted.

## 3. A genuine generic price for the original high-even adverse

For an actual fixed-floor positive-power prime-product source \(X\) of rank at most eleven, we will need an upper for the same original \(V_-\) without assuming the source is b-rough. Use the actual pointwise high-rank bound of [the complete high-even proof, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md):
\[
 (V_r)_-\le B_r U_{b,r},\quad
 B_r=2^{r-1}(5/r^3+49.5/r^5),\quad r=8,10,\ldots,20 .
\]
Use a real subset counting coupon on each such actual row. Put \(k=r/2-1\), \(T=.452=(1-2b)/2\). Any two disjoint k-subsets of the actual prime labels of base-angle total \(>T\) would give together with the remaining two factors above b a total \(>1\), impossible. The family of larger subsets is intersecting, so by the elementary cyclic-order proof of the Erdős–Ko–Rado bound it has at most \({r-1\choose k-1}\) members. Explicitly, in a cyclic order take one occurring k-block starting at 0; other intersecting blocks start in \([-k+1,k-1]\), with disjoint-block pairs \((-k+j,j)\), \(1\le j<k\). At most k occurring blocks are possible; averaging all cyclic orders proves the stated bound. Therefore at least \({r-1\choose k}\) genuine marked subsets have base sum \(\le T\). This gives the literal positive inequality
\[
 U_{b,r}(m)\le {r-1\choose k}^{-1}
              U_b(m)\sum_{\substack{d\mid m,\Omega(d)=k\\ d\le N^T}}1.
\]
On the actual fixed-power source the genuine ordinary .499800 total level prices each actual mark product \(d\) and the remaining b-rough quotient (with the weaker root if necessary). The true residual rough upper at sum t is at most
\(\max(2/(3b),2/(.499800-t))\) in \(M\) normalization, by the monotone index-three upper, choosing the weaker real trial cutoff \(\min(b,(.499800-t)/3)\). All trial factors below the actual marked labels, and actual target/source unit contacts, are treated by the same ordinary positive-source BV on true fixed angular boxes. This lower support threshold is a selection of actual marks, not a claimed distribution for arbitrary factorability.

For the ordinary angular price of the real subset coupon, use labelled bins of denominator 2000 starting at the actual b-floor index 96, and total lower-index at most 904. True bin reciprocal harmonics are bounded above by the alternating log series through degree five at \(10^{20}\). Their k-fold positive convolution gives all real possible labels, including outward boundary cells, divided by k! for the genuinely distinct unordered prime set. The residual rate uses the actual total upper endpoint, and the exact pointwise \(B_r\) and guaranteed marked count above. The resulting upward source-relative units in \(10^{24}\) ticks are, in increasing r,
\[
 514294756712979170536135,\ 
 59415210119782146761382,\ 
 3722885163661445654707,\ 
 102744962376126265958,\ 
 841356450063726319,\ 
 767962667426758,\ 
 875747688 .
\]
Every actual rank is charged once in an upper direction, notwithstanding relaxed overlap on the positive right. Thus
\[
 [X,V_-]\le(.577536439083212496118947\,I_X+o(1))M .              \tag{7}
\]
This is a generic actual source-relative upper, not the sharper native absolute or rank-specific two-marker bounds from the other proofs. It need not be used where those are better.

## 4. Tiny-floor limit on the actual rank-six adverse

For every fixed positive least floor, the verified [same sharp exterior generic upper (3)](https://github.com/MakiseKurisu816/goldbach-research/blob/a542465d1fc6e0fd868d7a7fa19e20b3d25d3a/papers/gpt-zl-original-p5-sharp-rank-three-extended-WZS-exterior-debit-2632864-20261230/README.md) gives \([X,P+Z]\le6.025189272164280613069972\, I_X M+[X,V_-]+o(M)\) for a positive actual rank-six source (rank at most eleven, genuine fixed positive power). To remove the actual fixed floor from the **adverse** source B, we prove a direct absolute rank-six microscopic bound. This is not a uniform growing-rank assertion for linear midpoint words.

Keep \(P+Z\le U_b\) on the true central carrier. Take \(\epsilon<.002\) fixed, and suppose that the true smallest prime of the squarefree rank-six row n is below \(N^\epsilon\). Freeze its first at most two distinct actual prime labels \(p\le q\) below \(N^{.002}\). If there is only one, the remaining cofactor is truly \(N^{.002}\)-rough. A single genuine finite difference of the Lipschitz profile (and the fixed remaining rank at most five) bounds the whole score by \(O(\log_n p)\). The genuine ordinary two-affine rough upper on the free \(n/p\) and the original \(b\)-rough opposite form gives \(O(N\mathfrak S(N)/(p L^2))\) here up to bounded local corrections. Summing the actual weighted p harmonic gives \(O(\epsilon M)\).

If both tiny labels occur, take the real q dyad \(N^{t/2}<q\le N^t\), \(t\le .004\), with \(t\gg1/L\) for a nonempty dyad, and write \(n=pq u\) with u a genuine q-rough product of four remaining primes. Split the same sharp profile into \(2u_0+2u_0^2-4u_0^3\), \(u_0=(.5-\text{angle})_+\). The two non-linear terms have uniformly bounded weak second derivatives, so their genuine first-two signed differences followed by the remaining fixed-rank differences are \(O(xy)\), \(x=\log_n p,\ y=\log_n q\). Freeze the actual p,q and use the genuine rough upper on the free u and the original b-rough opposite. The relative local upper is \(O(N\mathfrak S(N)/(pq L^2 t))\) as in the same corrected one-affine Henriot calculation of [the sharp kink proof §1](https://github.com/MakiseKurisu816/goldbach-research/blob/adeaf2a92dd5270e7ca4b978cfa7ed4600da7c33/papers/gpt-zl-original-p5-sharp-quadratic-midpoint-kink-tail-exact-PZ-20261229/README.md). Here the actual arguments have positive-power length and the two p,q factors cost only a bounded local product. The two angle-weighted prime harmonics give per t-dyad \(O(\min(\epsilon,t))M\).

For the linear term, its genuine second difference vanishes unless the actual divisor interval \([v,v+x+y]\) crosses the true midpoint, and otherwise is \(O(x)\) since \(x\le y\). Thus this score is bounded absolutely by
\[
 O(x)\sum_{\substack{d\mid u\\
             .5-x-y \le\log_n d\le .5}}1 .                    \tag{8}
\]
Both actual factors \(d,e=u/d\) are genuinely q-rough and on fixed positive-power scales \(\gg N^{.480}\). On the e-variable, after freezing the real \(p q d\), the two true affine forms are \(e,N-pqd\,e\). The coefficient heights, parameter bounds and actual central intervals satisfy exactly the same corrected Henriot conditions as the cited kink proof (4). At primes dividing \(pqd\) the extra local factor is at most \(\prod_{\ell\mid pqd}(1+C/\ell)\), bounded because here p,q are two labels and d has **at most three** actual distinct prime labels (u has four, both d,e nonunits). We therefore have an upper \(O(N\mathfrak S(N)/(p q d\,L^2 t))\) on this actual e interval. This uses the genuine rough opposite \(U_b\), and does not assert an unfiltered Möbius-shift correlation.

Unlike a general growing-rank word, here we can save the small t in the real d-harmonic. In each true numerical dyad \(D\asymp d\), freeze all but the largest of the at most three actual prime labels of d. That largest prime has scale at least \(N^{.480/3}\), so a dyadic prime upper gives \(O(D/(m_0 L))\) after fixing the complementary product \(m_0\). The reciprocal harmonic of the at most two other real prime labels above q is \(O((1+\log(1/t))^2)\) by ordinary reciprocal prime Mertens; ties only reduce the count. Thus the literal fixed-rank q-rough d count in this dyad is \(O(D(1+\log(1/t))^2/L)\). The actual collar in (8) has \(O(1+t L)\) such dyads, including the central radial constants, giving a true reciprocal harmonic \(O(t(1+\log(1/t))^2)\). Multiply the e upper by this harmonic, the x-weighted genuine p harmonic \(O(\min(\epsilon,t))\), and the q-dyad prime reciprocal \(O(1)\). The per-scale bound in units M is \(O(\min(\epsilon,t)(1+\log(1/t))^2)\). The dyadic sum is \(O(\epsilon(1+\log^3(1/\epsilon)))+o(1)\). This proves that the actual omitted rank-six B tail against \(P+Z\) vanishes, in the order first fixed floor then its removal. No unproved linear arbitrary-rank exhaustion has been used. 

## 5. Actual linked six-rank receipt

Apply (7) and the verified same sharp upper in §4 first to the fixed-floor B, then use the explicit tiny-floor return. Equations (5) and (7) supply the exact per-source adverse coefficient
\[
         K=6.025189272164280613069972+.577536439083212496118947 .
\]
At the positive source A use the genuine [generic P+Z lower: .120 carrier with rank-resolved defects](https://github.com/MakiseKurisu816/goldbach-research/blob/2b790d1e45ed888643c8557361990a975d33f834/papers/gpt-zl-original-p5-genuine-generic-positive-PZ-carrier-rank-defects-0348357-20261230/README.md), coefficient .348357260110258535828328, established in its companion exact proof. Apply it only to fixed positive-power rank-six source boxes, and enlarge to the full A by actual positivity while its ordinary angular masses tend to (6). This lower direction does not need any uniform positive-mass arithmetic at a microscopic cutoff. The actual \(P\) term is retained in both rates; do not transfer either to \(Z\) alone.

The exact companion verifies the signed angular coefficient and the two directed four-dimensional grids, the full marked-subset upper (7), the upward product \(846537003524813240006880\) and downward product \(68859337677753138526858\) ticks at \(10^{24}\). Their difference is \(777677665847060101480022\) ticks, which proves (1). This is the same full rank six once, not an additive credit with another decomposition of \(D_{*,6}\). Higher nongiant ranks of the sharp residual and the genuine whole \(P,Z\) sign are still unpaid.
