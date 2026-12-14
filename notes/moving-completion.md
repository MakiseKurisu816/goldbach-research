# The moving interval: both actual ranks in the mixed term

We treat the two possible nonzero ranks on the moving interval, including the negative right triples. The argument concerns the signed strip in the actual rough-by-rough comparison of [AA](adaptive-angular-cutoff.md). It is not a statement about the sign of the product of the two original columns.

## 1. Range, bins, and original weights

Use the even target N, $L=\log N,\ \nu=\log_N,\ \mathfrak S(N)$ the full binary singular series, $H=\mathfrak S(N)N/(2L^2)$,
\[
 \begin{gathered}
 J=[N/L^8,N-N/L^8],\quad J_-=J\cap(-\infty,N/2),\quad J_+=N-J_-,\\
 B=\sqrt N/L^A,\quad A\ge10^6,\quad D=B/N^\delta,\quad
 \delta=\eta^{.999},\quad \sigma=\eta^{.9995},\quad Y=N^\sigma,\\
 \theta=\eta^{.9}\text{ or }\eta^{.99},\qquad
 \epsilon=\eta^{.6},\qquad \kappa=\eta^{.99949}.
 \end{gathered}
\]
First let $N\to\infty$ at fixed sufficiently small $\eta$, then $\eta\downarrow0$; $\ll_{\rm ls}$ refers to a uniform bound on the first limsup. Use $m$ on either specified strict half, $n=N-m$ on the other. For
\[
    \gamma=.5-\max_{v\mid m,\ v\le\sqrt N}\nu v,\qquad
                         .098<\gamma\le.1-\epsilon ,
\]
use the original [moving cells](../PROGRESS.md#reaching-the-one-tenth-boundary-of-the-rough-strip) $t\le.1-\gamma<2t$, $t=2^j\epsilon$, clipped at the endpoints. Subdivide into finitely many disjoint bins $I_i$ of widths at most $\theta$ at fixed $\eta$, assigning shared endpoints once. Let $G_i$ be the original column U on this bin, as in AA. Its nonzero values are exactly:

* $-2$ on the right-hand squarefree triples with all pairs above $\sqrt N$ and all primes below it;
* $+6$ on the squarefree five-prime rows on either half with all pairs below $\sqrt N$ and all triples above it.

In this list take the bin and the actual U support throughout. In particular all prime factors exceed $N^{.195}$. Both cases are genuine prime products, not formal measures.

Here is the support check. Primes and the semiprimes counted by $S_B$ have $U=0$; elsewhere a nonzero row requires a nonzero squarefree rough cutoff sum $M$ as defined in AA §1. For any prime $p\mid m$, pairing the divisors differing by p gives a divisor $d\mid m/p$ with $B/p<d\le B$. Both $d$ and $m/(pd)$ are at most $\sqrt N$: otherwise $pd<\sqrt N$ would exceed B, contradicting the gap. Thus $p\ge N^{2\gamma}/L^8>N^{.195}$. Since $m>B^2$, and no divisor can lie in $(B,m/B)$ by taking its smaller complementary member, exactly one divisor in each complementary pair is at most B. At even rank the two signs agree, so $M=0$. At odd rank at least three every prime must be at most B: a larger one would leave the full divisor sum of its nontrivial cofactor, hence zero. The only possibilities are ranks three and five. The rank-three pairs therefore exceed $\sqrt N$ and $M=1-3=-2$, removed in the strict left half. At rank five every pair has exponent at most $1-3(.195)<.5$, hence every triple lies above the half and $M=1-5+10=6$.

For $\mathcal R(n)=\mu^2(n)1_{P^-n>Y}$ let
\[
 C^o_i(n)=\mathcal R(n)\!\!
   \sum_{\substack{d\mid n,\ D<d\le B,\ \neg\Xi(d)\\
   \nexists\,v\mid d:\ .1-t+10\theta\le\nu v\le.1-t/2}}\mu(d).
\]
The flag $\Xi=\mathcal P_{2s}\lor\mathcal P_s^{>g}$ uses $s=\eta^{.19}$, $g=\eta^{.20}$; $\mathcal P_h$ asks for coprime divisors of positive exponents $x,y$ with $y-x\ge h,\ x+y\ge.1+h,\ y+.6x\le.1-h$, and the superscript requires all prime exponents of the witnesses above g. We prove separately for each rank and half
\[
 \boxed{\displaystyle
       \sum_i\frac1H\left|\sum_{m+n=N}G_i(m)C^o_i(n)\right|
          \ll_{\rm ls}
          \begin{cases}
             \eta^{.399},&\text{rank five},\\
             \eta^{.064},&\text{rank three}.
          \end{cases}}                                              \tag{1}
\]
The absolute values are outside the sums on actual reflected pairs. The factor $-1$ of a negative mixed term does not change these bounds.

Apply AA (2), (9) on each original rank and half before any subdivisions by elementary-slot geometry. Rank is also determined by sign here. The errors total $O_{\rm ls}(\eta^{.399}+\eta^{.8})$. In these cells
\[
  a_i=\sup I_i+10\theta<.1,\qquad
  b_i=2\inf I_i-10\theta>.195,\qquad b_i>.1-t/2.
\]
Thus the old moving angular test is subsumed: the new interval starts no later and includes its upper endpoint. We are left with regular $d=fr$, where $\nu f<a_i$ is the whole part at or below exponent $b_i$, and r is a prime or the ordered product of two primes of exponent $>b_i$. There is at least one such prime since $\nu d>a_i$, and at most two. The pair exclusion is now automatic, since a witness cannot involve such a prime and $\nu f<.1$. In particular there is **no** assumption that the f cutoff disappears when r has two factors.

## 2. Direct treatment of the five-prime terms

Write $m=p_1\cdots p_5$ in increasing prime order, $u_j=\nu p_j$. On these rows $u_4+u_5=.5-\gamma$ and
\[
   u=u_1+u_2+u_3=.5+\gamma+O(\log L/L),\quad
   l_*=u_3\ge u/3,\qquad l_*\le(.5-\gamma)/2\le.201.
\]
Consequently
\[
 \begin{split}
       l_*-(2u-1)&\ge 5\epsilon/3-O(\log L/L),\\
       u/2+1.5l_*&\le .6015+O(\log L/L).
 \end{split}
\]
This gives [TPR (1)](trilinear-pair-retention.md) with slack $\epsilon/10$, the short pair $k=p_1p_2,\ l=p_3$, and the other sequence $p_4p_5$. It handles **all** the regular d in the strip at once, with no factorization requirement on the modulus $q=dc$, where c is the auxiliary sieve factor below. The same calculation works before imposing the regular cut.

Here and below use the grouped upper and telescoped lower polynomials on $n/d$ at primes through Y not dividing N, as in AA §2. In this paragraph take the even orders $2\lfloor\theta/(100\sigma)\rfloor+2j$ on the bands $(Y^{2^{-j-1}},Y^{2^{-j}}]$ with the usual adjacent lower corrections. Then $c<N^\theta$, and
\[
                |\nu q-.5|\le\delta+\theta+o_\eta(1)=o(\epsilon).
\]
One can fix the TPR scale tolerance $\epsilon/10^6$ at sufficiently small $\eta$. For m dyads of size $X$ starting at $N/L^8$, pass to exponents base X at cost $O(\log L/L)$. To spell out the residue issue, the proof of [TL §1](trilinear-variable-lift.md) takes the shift through $X^{1+\epsilon_{\rm TL}}$ in the two dispersion errors of [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11); TPR only changes their cost. Thus $N/X\ll L^8$ is admissible even on the left half: the estimates with the multiplier itself use $\le X^{1+\epsilon_{\rm TL}}$ and the extra log powers are absorbed. No change of residue with q is introduced.

For the other hypotheses use the prime mesh of AA §2 with the constraints on the ordered indices and $u_4+u_5$ frozen. The two short factors are rough by $N^{.195}$; for the grouped Siegel–Walfisz input, holding two primes fixed leaves a free prime on an interval and the additional unit test, handled by ordinary prime Siegel–Walfisz and omission of the exceptional prime divisors as in AA. At larger moduli use the trivial count of the product progression. Each q determines c as its entire part through Y. Hence the absolute modulus sum in TPR pays for either bracket on the two signs separately. Mesh walls at relative length $L^{-P}$ cost $O_\eta(N(L^{-P}+N^{-.19}))$ rows before divisor weights by fixing the others, and Cauchy with the second divisor moment at $N-m$ absorbs the real multiplicity. The principal reciprocal costs only log powers. Both errors use the union before paying mesh counts. Removing the squares in the genuinely rough quotient and shared primes of N, taking the c rates $1/(p-1)$ for $p\nmid N$, and restoring units in the scalar are exactly as in AA §2. The two brackets differ by a superpower-small amount at these orders, even after a polynomial cost in $1/\sigma$.

We get the expression AA (4), now for **all regular occurrences** and with the same $b_{G_i}=(L/N)\sum_m G_i(m)$. To bound the scalar, use $f$ directly: its signed reciprocal cumulative, including the unit, tends to $\varrho(z/\sigma)$ through exponent z, where $\varrho$ is Dickman's function. The prescribed r integral at $z=\nu f<a_i$ is the one-prime integral at exponent $v-z$, or the ordered two-prime integral
\[
       \int_{.5-\delta}^{.5}\int_{b_i}^{(v-z)/2}
                            \frac{dx\,dv}{x(v-z-x)}
\]
with empty intervals zero. The one-prime integral means $\int_{.5-\delta}^{.5}dv/(v-z)$. Each is $O(\delta)$ and has Lipschitz constant $O(\delta)$ before the upper endpoint. Integration by parts as in [LTC §2](lower-terminal-completion.md) from $0^-$ gives $O(\delta(\sigma+\varrho(a_i/\sigma)))$. Since $a_i>.098$, the $1/\sigma$ normalization leaves $O(\delta)$. Fixed-parameter prime reciprocal limits suffice. The bin masses have bounded sum as in MT; this proves (1) for rank five after AA.

## 3. Opening only the right triples

We use [LTC](lower-terminal-completion.md) and the lemmas cited there. We specify the changes because the two small triangles of LTC (2) are **not** negligible here. On the right triples, $m=p_1p_2p_3$ in increasing prime order, $u_j=\nu p_j$, $u_3=.5-\gamma\in(.4,.402)$ and $u_1>.195$. Do not omit any triangle.

Take the two discrepancy formulas LTC (3), with the present regular masks and with no preliminary angular removals beyond AA. More explicitly, for each $j=1,2$ use
\[
 \frac1H\sum_i\sum_{r,f,c}(-1)^j\mu(f)\mu(c)
 \sum_m e_i F_i(m)
      \left(1_{rfc\mid N-m}-1_{(m,rfc)=1}/\varphi(rfc)\right),          \tag{2}
\]
where $|e_i|\le1$, $F_i$ is the actual prime triple in bin i, and the overall multiplier of the two expressions is $-2$. Put
\[
   a=\log^2(1/\eta),\qquad K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil .
\]
Use $B/Y^a<rf\le B$, $(rfc,N)=1$, $P^-f>Y$, and all squarefree c with primes through Y and band caps $K+2j'$ on $(Y^{2^{-j'-1}},Y^{2^{-j'}}]$. For $j=1$, r is prime, $\nu f\le.168$, $\neg\Xi(f)$; for $j=2$, $r=r_xr_y$ with primes $N^{b_i}<r_x<r_y$ and $\nu f<a_i$. In particular c is the entire small part of q and there is no cutoff $q=rfc>B$.

Indeed the original scalar in both cases is the one just evaluated in §2; it precedes any enlargement of f. In the one-prime discrepancy **only**, enlarge f to .168 retaining $\neg\Xi(f)$, which held automatically on the original part. The outer-gate inequalities of LTC §2 still hold since $\nu r\le u_3-10\theta$ on the new part, $u_3<.402$, $2u_3+.168+o(1)<.98$ and $7/32+u_3+.5+4(.168)+o(1)<1.8$. The whole positive and principal roughness estimates also hold with $N/(rf c' p_3)>N^{.09}$ in [SG (5)](single-high-signed-gate.md). Remove $rf\le B/Y^a$ once in each disjoint case by SG (6), with $P,U\le N^{.82}$ there and q recovering the two high primes when $j=2$. This costs $O_{\rm ls}(\eta^{.59})$ or better in all, since $(2K+4)\sigma<a\sigma<\delta$, the signed scalar costs $O_{\rm ls}(\delta)$ and the upper-polynomial error is $O_{\rm ls}((\delta/\sigma^2)\exp(-K\log K/2))$. No further low moduli will be removed. There is no short-f prepayment here.

Insert the Y-roughness tests on the actual prime slots and open the three m primes by the signed order-24 identity and mesh of [TW](trimmed-switch-wall.md), including the original log ratios. Write $t_1\ge t_2\ge t_3$ for its three largest elementary free exponents, padded by zeros if necessary. The part $t_2+t_3\le.5+100\kappa$ costs $O_{\rm ls}(\eta^{.064})$ by [MIR](maximal-short-marker.md) for $j=1$, and its two-high variant LTC §3 for $j=2$. In fact all the parent blocks still exceed .195 and are shorter than .402, and $b_i>.195$, $a_i<.1$. The ordered large primes remain unique even after the tiny-product extraction; the strict f cutoff is a prefix of the same short sum. Its principal price uses the two-high integral of §2 at width $a\sigma$. None of these arguments uses the two omitted triangles in LTC.

Retain only
\[
                         t_2+t_3>.5+100\kappa.                      \tag{3}
\]
No prime-list test from the complementary bound remains. The three slots belong to distinct original m blocks. In particular $t_3>.098$ since every block is shorter than .402.

### A preliminary small elementary slot

Before opening r or choosing any modulus group, discard on (3) **only** those descriptions with some m elementary slot in $(1,N^{.011}]$. We claim this costs $o_\eta(1)$ in (2). This is not the assertion that the slot is prime, nor that every larger smooth slot is now rough through $N^{.011}$.

Choose the first such position in the indexed term, let p be the actual least prime of its value and set $h=m/p$. We have $Y<p\le N^{.011}$, $P^-h>Y$, and $Y>\exp(L^{.005})$. We may remove nonunits of m with N: a prime above Y shared with N costs $O(NL/Y)$ rows before divisor weights; the absolute true and principal costs have at most fixed divisor and log powers. For each h enumerate its factorizations into the indexed elementary positions, multiplying the chosen position by p. If repeated primes are retained, division by the chosen least prime of that slot is still unique for each description. The least-prime condition on p is just an interval at fixed remaining factor. A chosen free position contributes the usual log or smooth weight on that interval; a Möbius position has constant sign up to a fixed factor except at primes dividing its remaining factor, where it vanishes. Roughness and the first-position rule hold by direct tests. All block-product, order, end and bin cuts are interval or finite Boolean tests in p at fixed h; the log ratios are bounded with bounded or log-power variation by the positive parent lengths. For representative choices in (3) one can subdivide by the elementary smooth mesh, at most a fixed log power, and use the elementary derivative bounds. Thus on admissible primes the resulting function of p per h has supremum plus total variation
\[
                          \ll_\eta L^{O_\eta(1)}\tau(h)^{O(1)}
\]
by the fixed number of positions and the ordered divisor bound. Its step interpolation meets [LS §1](least-slot-wide-transfer.md).

For this use fix i and j. All modulus restrictions, including $\nu f<a_i$ if applicable, are on q alone; q recovers c and the prescribed largest j primes of its residual. In particular the choice of p, position and m description is independent of q. Since $q\le BY^{2K+4}<N^{.50025}$, LS with principal units pays the whole indicated subset, with arbitrary log savings. There are finitely many bins at fixed $\eta$. The retained test concerns the **total lengths** of the elementary slots, not which primes divide them. Hence the later smooth tests remain available. Mesh edges at $N^{.011}$ may be covered with the ordinary negligible endpoint cost.

## 4. The separated and three-smooth bounds

As in LTC, choose estimates on elementary mesh representatives, permitting $.01\kappa$ total error in any fixed exponent comparison. The original filters on m or the modulus side are separated on their own meshes. The cross-comparisons only choose estimates, never a new physical filter on a progression. Use the union estimate for mesh walls before paying box counts, and no test on c beyond (2). Write $T=\nu(rf)=.5+o(\kappa)$ with $T\le.5$.

Suppose first that we have a separated Y-rough group S of exponent
\[
                  \gamma+10\kappa\le s_0\le.25                      \tag{4}
\]
on the rf side. It suffices that its complement times c be a separate group Q; no mutual coprimality assumption is added. As in LTC §4 we use [CS (3)](composite-short-slots.md) if there is an m group of exponent
\[
               A_0=.5-s_0+10\kappa\ \le u\le\
               B_0=.5-s_0/2-10\kappa.                                \tag{5}
\]
The ordered prime-list verification of the short group is made **only after** choosing CS, as in LTC. If $u_3$ itself fails (5), then $s_0>2\gamma-20\kappa>.195$ and $u_3>B_0$.

For later use, when $s_0>.195$ the following three-smooth test is allowed. Put $M_*=1-t_1-t_2-t_3$. It suffices that
\[
                M_*<\min(s_0,(.5-s_0)/2)-30\kappa .                \tag{6}
\]
We give details of its physical use with the fixed roughness threshold Y. On one mesh box and one sign of the nonsmooth factors, sum over the complete c polynomial. With $w_0=rf$ the two nonnegative kernels before subtracting are
\[
   1_{w_0\mid N-m}\,U((N-m)/w_0),\qquad
   \frac{1_{(m,w_0)=1}}{\varphi(w_0)}\bar U(m).
\]
Here U in this display denotes the even band polynomial in c, not the original high column. The principal rate on $p\le Y,\ p\nmid N$ is zero if $p\mid m$ and $1/(p-1)$ otherwise. The quotient on the true side need not be a unit at the primes of N. No variable in $w_0$ is released; it is Y-rough. We retain $(w_0,N)=1$. In particular $\bar U(m)\ll\mathfrak S(N)D_C(m)/(\sigma L)$ where $D_C(m)=\prod_{p\mid m,\ p\le Y}(1+C/p)$ for an absolute C.

Bracket the three selected Y-rough tests by [TW (7)–(9)](trimmed-switch-wall.md), with auxiliary even orders $M_0+2i,\ M_0=2\lceil a\rceil$. Namely use the product upper and subtract the sum of one upper-to-adjacent-lower difference times the other uppers for its lower. For nonnegative true and principal kernels the two comparisons use true upper minus principal lower, and principal upper minus true lower. Thus after bounding the corresponding two bracket **discrepancies**, only the principal gap remains to be paid. The gap uses $D_C(m)\le\prod_{j=1}^3 D_C(x_j)$ on the three selected values $x_j$, since the other positions are Y-rough. Pool the nonnegative partitions and drop further restrictions before estimating it. On each dyad of each $x_j$ of scale $X_j\ge N^{.09}$ use the TW tilted mean with local rates $(1+C/p)/(p+C/p)$; each upper has mean $O(1/(\sigma L))$, and each difference gains $\exp(-M_0\log M_0/2)$. At fixed other slots one may sum two of the three dyad indices at cost $O(L^2)$, and the third has boundedly many choices since $m\asymp N$. All other Y-rough factors have harmonic cost $O(1/\sigma)$ each. Thus the normalized gap is at most a fixed polynomial in $1/\sigma$ times this factorial gain. This bound does not involve prime-list multiplicities depending exponentially on $1/\sigma$.

For the discrepancies expand c and the three auxiliary sieve divisors $h_j$, write $x_j=h_j x'_j$ and group all $h_j$ into the remaining m coefficient. The increase in its exponent is at most $3(2M_0+6)\sigma=o(\kappa)$. The coefficient has a fixed divisor-power bound after dividing out at most fixed log losses. The grouped modulus coefficients are bounded at fixed parameters by rough-factor multiplicity (c itself is recovered exactly); alternatively a fixed divisor power may be absorbed using the standard moment bound. The congruence and the principal units both involve the product of all variables, with the unchanged residue N. Use [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) at $x=N$ and its $R$ at the S scale, its $Q$ at the complementary scale including c. We have $\log_N(QR)-.5=o(\kappa)$ and the new arbitrary m coefficient is shorter than both required bounds by (6), even after the fixed log losses. This proposition sums absolute discrepancies over Q and R with a supremum over unit residues; the two factors are not required to be relatively prime.

For precision in this application, choose nonnegative Gevrey meshes as in Maynard Lemma 6.3 and [the terminal opening](terminal-hb-overshoot.md), and dyads for the $h_j$. The selected weights depend smoothly on $h_j x'_j$ and have scaled derivatives bounded by $((k+1)L)^{Ck}$ for an exponent C fixed before the desired savings. Logarithm denominators of the parent blocks can be frozen on the original mesh; each log numerator is either constant after freezing to relative mesh precision, or included in the smooth weight. At each fixed divisor dyad separate this dependence by Fourier inversion in the logarithm of the normalized product, retaining a smooth dyadic cutoff on $x'_j$. The tail above $L^{C+10}$ costs every log saving by repeated integrations by parts; below that bound the log phases on $x'_j$ have the same type of derivative bound with a larger fixed C. The phases on $h_j$ go into the arbitrary grouped coefficient. Smooth dyads can be chosen supported inside the intervals $[1,2]$ after rescaling, with bounded overlap; there are only log-power costs, not a count of all $h_j$ values. Choose the log saving in Proposition 5.4 after these choices. The m-only restrictions used to select this test are constant on the elementary boxes and impose no independent prime conditions on any $x'_j$. This proves (6).

## 5. Two lower parent blocks do not survive

Here is the geometric argument after (3) and the preliminary m-only removal. Whenever (4) holds, we can choose an estimate without charging a triangle at a fixed nonvanishing width. Test (5) on each of the three parent blocks. If none works, we already saw that $u_3>B_0$ and $s_0>2\gamma-20\kappa$. All arithmetic below uses the elementary m positions before any smooth variable is released.

**Two upper blocks.** If $u_2>B_0$ then $t_3\le u_1<s_0+21\kappa$, so $t_2>.5-s_0+78\kappa$. Try (5) on that free slot as a rough group. Failure gives $t_2>B_0\ge.375-10\kappa$, hence $t_1+t_2+t_3>.875+89\kappa$. This suffices for (6) since $s_0>.195$ and $s_0\le.25$. In particular we do **not** need to extend the upper smooth length .4 of the one-smooth estimate.

**Two lower blocks.** We must have $u_1\le u_2<A_0$. Here
\[
  0<A_0-u_i\le A_0-u_1
       <.5-\gamma-2s_0+21\kappa
       <.5-5\gamma+61\kappa<.0101,\qquad i=1,2.                   \tag{7}
\]
Write $v_i$ for the selected large free exponent in the ith parent. On (3) each pair of the $v_i$ has sum above $.5+99\kappa$. Suppose one of the first two blocks has residual $y=u_i-v_i>0$. This is a product of **entire other elementary positions** in that block. It contains a nonunit and hence $y>.0109$ by §3. With j the other lower parent, $u_j+y>A_0$ by (7). This is a legitimate disjoint group in (5). Unless it succeeds we would have $y>B_0-u_j$, whence
\[
 \begin{split}
      v_i+v_j
        &\le u_i+u_j-y
          < u_i+2u_j-B_0\\
        &< .5+\gamma-s_0/2+21\kappa
          < .5+31\kappa,
 \end{split}
\]
a contradiction. Thus if these CS tests fail, the two lower blocks are **whole free slots**, meaning all their other elementary positions equal 1. This does not mean their values are constrained to be prime.

Let $k=v_3$ be the third block's free exponent. If $u_3-k<.14$, (6) holds since $s_0<.5-u_2+10\kappa\le .201+11\kappa$ (use $u_2\ge(.5+\gamma)/2-.01\kappa$) and $s_0>.195$. Otherwise use [OSM](one-smooth-merged.md) with smooth slot of exponent $u_2$ and odd nonsmooth slot of exponent k. Indeed
\[
        .2989<u_2<.305,\qquad .195<k<.2621,\qquad
                   k+u_2>.5+99\kappa .
\]
Here $k>.5-u_2+99\kappa$ by (3), and $k\le u_3-.14$ at the other end. The OSM exponent
$1.5k-.5u_2-.25+(.25-k)_+$
is below $-.005$ (below .25 use $(k-u_2)/2$). Impose coprimality to N on the nonsmooth slot only, with negligible error since its factors exceed Y. Release the $u_2$ test by the one-variable version of §4, exactly [CPT §4](cofactor-perturbation.md): the sieve divisor goes into the other coefficient and the target stays N. No factor of the selected smooth variable has been previously frozen. These bounds survive the $o(\kappa)$ loss at release. This proves the required estimates whenever (4) is available.

## 6. Existence of the modulus group and the remaining giant

For $j=2$ in (2) choose $S=r_x$. Its exponent exceeds $2\gamma-12\theta>\gamma+10\kappa$ and is at most .25. The other prime, the f and c coefficients stay on Q, with order, $rf$ range and angular comparisons handled by the ordinary separate meshes in LTC §4. Thus §§4–5 cover the two-high case with its actual f endpoint.

For $j=1$ open the actual r prime by the same order-24 Y-rough identity as in [TGW](tilted-giant-wall.md). There was no joint $(r,f)=1$ restriction besides the original automatic one, and none is inserted after opening. Count two cases.

* **All r slots at most .277 in exponent.** Include f as one more slot, and take w to be the largest exponent among these slots. If $w\ge\gamma+10\kappa$, choose $s_0=\min(w,T-w)$ in (4), since $T-w\ge.223-.01\kappa$. Otherwise, a subset in $[\gamma+10\kappa,2\gamma-30\kappa]$ would give (5) with $u=u_3$. If none exists, group the slots greedily to first reach $\gamma+10\kappa$ on each pass. Every completed group is in $(2\gamma-30\kappa,2\gamma+20\kappa)$ and its last atom is in $(\gamma-40\kappa,\gamma+10\kappa)$. There are one or two completed groups. The remainder below $\gamma+10\kappa$ cannot lie between $60\kappa$ and $\gamma-40\kappa$ inclusive, since it could be joined to the last atom of the first group. Thus $|.5-j'\gamma|<121\kappa$ for $j'=2,3,4,5$. All four are impossible since $.098<\gamma\le.1-\epsilon$ and $\kappa=o(\epsilon)$. This proves the required selection without any small-f prepayment. The f coefficient retains its internal pair test in its entirety, and no decision involves c.
* **One slot $v>N^{.277}$.** It is free and unique. Combine all other r slots into $d'=r/v$, as in LTC §5.1, giving $-\mu(d')\mu(f)\mu(c)$. Set $P=d'f,\ \alpha=.5-\nu v$, so $\nu P=\alpha+o(\kappa)$. For $\alpha\ge1/6+10\kappa$ take $S=P$ in (4), $Q=vc$. For smaller $\alpha$ use LTC §5.1's lower-$\alpha$ argument without any f exclusions. We detail the length checks here. In the tiny case $\alpha\le.01$ either switch the largest pair with v, or $u=t_1+t_2=.5+d$ for $99\kappa<d<.01+101\kappa$. Then $t_2>.25$ by (3), hence $t_2>2d+\kappa$ and $u/2+1.5t_2\le1.25u<.640625-\kappa$. Elsewhere the below-pair and small crossing estimates of TGW §2 use just the pair sums and $\alpha$, not the parent bounds .389 of the older high-terminal calculation. On a smooth switch both m lengths have exponent above .098 before release. This still gives the tilted means through $N^{.09}$ in TW §3 and the switched lower length $.03$ in [SB (2)](switched-prime-boxes.md), with v longer than $N^{.32}$. The crossing and $1/6$ transition inequalities in [MG §2](middle-giant-extension.md) are unchanged. The auxiliary orders are $M_0+2i$ as in §4.

  The surviving giant wall is chosen only on m and v, including the total-slot restriction in §3. The arguments for TGW (5)–(8) still hold with the retained elementary m ranges: these restrictions can be dropped for the absolute price, and they never constrain the small primes assigned to $d'$ or f. In particular all assignments have $\nu f\le\alpha<.168$, and the original pair test on f is constant on the tiny allocations by [ROG (4)](regular-outer-gate.md) outside its Rankin tail. Use TGW §§4–6 exactly with $b$ the complete $(Y,N^g]$ part of $n/v$ and the signed weight $(-2)^{\omega(k)}$ on $k\mid b$ in the specified size interval. This costs $O_{\rm ls}(\eta^{.19})$. No prime list from a CS test, no additional unit condition on v and no cutoff on $rfc$ survives in this wall.

This proves the right-triple part of (1) by choosing the phases after the estimates. The dominant price is that of the short m side of (3), with exponent .065175 before logarithms. Together with [LTC §6](lower-terminal-completion.md) it treats the indicated mixed strip for every $\gamma>.098$ in the two strict orientations after the earlier terminal rank-five deletion. No rank-three negative arm on the left is inserted. The lower gap bins and the full signed comparison remain separate problems.
