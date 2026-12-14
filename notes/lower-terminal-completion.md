# Completing the lower terminal interval on the actual triple

This treats a **signed mixed term** at fixed even N. All estimates below concern actual integer columns, not a model on prime-factor simplices. This does not supply a sign on the remaining terms of the Goldbach comparison.

## 1. Scope and two early positive costs

Use [AA §1](adaptive-angular-cutoff.md), with $L=\log N,\ \nu=\log_N,\ \mathfrak S(N)$ the full binary singular series, $H=\mathfrak S(N)N/(2L^2)$ and
\[
 \begin{gathered}
 B=\sqrt N/L^A,\quad A\ge10^6,\quad D=B/N^\delta,\quad
 \delta=\eta^{.999},\quad\sigma=\eta^{.9995},\quad Y=N^\sigma,\\
 \epsilon=\eta^{.6},\quad\theta=\eta^{.9}\text{ or }\eta^{.99},
 \quad\Gamma=25/224,\quad \kappa=\eta^{.99949},\quad
 s=\eta^{.19},\quad g=\eta^{.20},\quad W=N^g.
 \end{gathered}
\]
Use even $N\to\infty$ first for fixed sufficiently small $\eta$, then $\eta\downarrow0$; $\ll_{\rm ls}$ bounds the first limsup uniformly for small $\eta$.

Let $F_i$ indicate $N/2<m\le N-N/L^8$ with $m=p_1p_2p_3$ for primes $p_1<p_2<p_3$, $u_j=\nu p_j$ and $\gamma=.5-u_3$ in a disjoint bin $I_i$ of width at most $\theta$ in
\[
                        .1-\epsilon<\gamma\le\Gamma .
\]
Shared endpoints go to one bin only. This is the lower **terminal** interval, not the moving bins below it. Here $u_3<.4+\epsilon,\ u_1\ge.2-2\epsilon-O(1/L)>.19$, so a pair of factors has product above $\sqrt N$ and the original high column is $G_i=-2F_i$. Put
\[
 \mathcal R(n)=\mu^2(n)1_{P^-n>Y},\qquad
 C^o(n)=\mathcal R(n)
       \sum_{\substack{d\mid n,\ D<d\le B\\\neg\Xi(d)}}\mu(d).
\]
Here $\Xi=\mathcal P_{2s}\lor\mathcal P_s^{>g}$; $\mathcal P_h$ asks for two coprime divisors of positive exponents $x,y$ with $y-x\ge h,\ x+y\ge.1+h,\ y+.6x\le.1-h$, and the superscript requires each of their prime exponents above g. In particular there is **no** old moving one-slot exclusion on this terminal test. We prove
\[
       \boxed{\displaystyle
       \sum_i H^{-1}\left|\sum_{m+n=N}G_i(m)C^o(n)\right|
                   \ll_{\rm ls}\eta^{.064}.}                         \tag{1}
\]
The absolute values are outside the signed sums.

Apply AA (2) and (9) **first on the whole bins**. The costs are $O_{\rm ls}(\eta^{.399}+\eta^{.8})$. Here the exponents are
\[
      a_i=\sup I_i+10\theta,\qquad b_i=2\inf I_i-10\theta .
\]
The replacement requires $\nu f<a_i$ on $f=\prod_{p\mid d,\ \nu p\le b_i}p$. Thus $d=fr$, where r is either one prime or two primes $r_x<r_y$ both of exponent above $b_i>.19$. There cannot be three, nor can there be none. In both cases $\Xi(d)=\Xi(f)$. With two high primes we have
\[
                  \nu f<.5-2b_i\le .1+4\epsilon+20\theta<.1+s ,
\]
so the pair test is impossible, but **we keep** $\nu f<a_i$; it need not follow from $r_x,r_y>N^{b_i}$. With a single prime $\nu r>.38$ before any extension of f.

Before separating the discrepancy omit the two closed boxes of sup-norm radius $1000\epsilon$ about
\[
                   (.30,.30,.40),\qquad (.20,.40,.40)                \tag{2}
\]
in $(u_1,u_2,u_3)$. These are paid on the **actual** m, with absolute divisor weights. Common factors with N cost $N^{1-.19+o(1)}$ on this support. Fix $S=p_1p_2$; its reciprocal price is $O_{\rm ls}(\epsilon^2)$ by the two prime intervals. Apply the inverse count [MIR (7)](maximal-short-marker.md) with $m=SM$, $M=p_3$, $R=d,\ z=n/d,\ e=1$, and both R,z rough through Y. Indeed $\nu S=.60+O(2000\epsilon)$ is in $[.49,.64]$, $1.5\nu S<.96$, and an R dyad of scale $R_0$ has $\nu R_0=.5+O(\delta)+o(1)$ and $z\le N/R_0$. Enlarging the z range introduces no further dyad count. With $O(1+\delta L)$ dyads the normalized price of (2) is
\[
                  O_{\rm ls}(\epsilon^2\delta/\sigma^2)
                         =O_{\rm ls}(\eta^{.20}).
\]
No restriction on d's representation remains in this upper bound; each d contributes once. Retain the complement of (2) as an original-block mask **throughout**. In particular $u_2<.4-\epsilon$, since otherwise $u_2,u_3=.4+O(\epsilon)$ and $u_1=.2+O(2\epsilon+1/L)$.

## 2. The two signed gates

Let $G=\sum_i e_i F_i$ with $|e_i|\le1$ and the two boxes removed; for clarity use $G^{(i)}$ for its restriction to bin i. Set
\[
 a=\log^2(1/\eta),\quad K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil,
 \quad\lambda=1000\kappa,\qquad
 \Delta_G(q)=\sum_mG(m)\left(1_{q\mid N-m}
                  -1_{(m,q)=1}/\varphi(q)\right).
\]
Let c always run over squarefree Y-smooth integers with at most $K+2j$ factors in $(Y^{2^{-j-1}},Y^{2^{-j}}]$ for each $j\ge0$. Then $c\le Y^{2K+4}$, $(a+K)\sigma=o(\kappa)$, $a\sigma<\delta$. Suppressing the common multiplier $-2$, what remains in (1), up to $O_{\rm ls}(\eta^{.59})$, consists of
\[
 \frac1H \sum_i\ 
   \sum_{\substack{B/Y^a<rf\le B,\ (rfc,N)=1,\ P^-f>Y\\
                    r,f\ {\rm as\ below}}}
       (-1)^j\mu(f)\mu(c)\Delta_{G^{(i)}}(rfc),                       \tag{3}
\]
where the sum includes c, and j now counts the high primes:

* $j=1$: r is prime, $\nu f\le.168,\ \neg\Xi(f)$. The enlargement applies only to the discrepancy.
* $j=2$: $r=r_xr_y$ with $N^{b_i}<r_x<r_y$ both prime and $\nu f<a_i$.

Here is the verification of this change of range.

First keep $D<rf\le B$ and the original regular f in both cases. Use the real upper polynomial of [SG §2](single-high-signed-gate.md) as in [ROG §2](regular-outer-gate.md). Removing common factors with N costs $N^{1-.19+o(1)}$, and repetitions on the Y-rough n cost $N^{1-\sigma+o(1)}$; f itself stays squarefree. For marked errors of the polynomial keep all unmarked bands sieved. At fixed marked product $c'\le Y^{2K+6}$ the progression after fixing $p_3$ has scale $N/(rf c' p_3)>N^{.09}$, enough for the $N^{.04+o(1)}$ rounding in SG (5). Omitted roots at primes of rf cost $1+o_\eta(1)$. For each f the last prime in r costs $O_{\rm ls}(\delta)$ harmonically, with at most a bounded reciprocal sum for the other high prime. The price on f is $O_{\rm ls}(1/\sigma)$. Thus the error and the relative error of the principal c product together cost
$O_{\rm ls}((\delta/\sigma^2)\exp(-K\log K/2))$, smaller than the stated allowance. These costs are pooled before counting bins, retaining a given bin's eligibility for each triple or using the enlarged $r_x,r_y>N^{.19}$ and $\nu f<.112$. The usual coprime numerator may be replaced in this scalar by the full sum, since all original m factors exceed $N^{.19}$. The same reciprocal estimates as ROG allow $1/\varphi(rf)$ to be replaced by $1/(rf)$ and the N-units restored in the scalar.

For $j=1$ the scalar is bounded by ROG §2 with $a_i>.099$ in place of $>.11$ for the unit atom. The cumulative signed tiny-product weight on primes in $(Y,W]$ at exponent t is $\varrho(t/\sigma)+O(\sigma/g)$, with $\varrho$ the Dickman function. Its truncation at $\zeta=ga<s/3$ is rapid in the tail, and the pair flag is unchanged by those tiny factors in the retained part, by ROG (4). The residual rough harmonic density is at most $1/g$ away from the unit atom. The last-prime integral and its derivative cost $O(\delta)$ since its exponent exceeds .38. Thus after the $1/\sigma$ normalization, the total is $O_{\rm ls}(\delta/g^2)=O_{\rm ls}(\eta^{.599})$.

For $j=2$ use the **entire** signed harmonic f measure with cumulative $\varrho(t/\sigma)$ including its unit atom, since there is no pair flag. If the exponent width of the rf strip is h, the multiplier on $t=\nu f$ in the limiting integral is
\[
 1_{t<a_i}\int_{.5-h}^{.5}\!
        \int_{b_i}^{(v-t)/2}\frac{dx\,dv}{x(v-t-x)} ,
\]
with empty intervals zero. This is the ordered-prime integral without a further factorial. It is $O(h)$ and piecewise Lipschitz of constant $O(h)$ before the endpoint, since both high exponents are $>.19$. Integration by parts from $0^-$ therefore costs $O(h(\sigma+\varrho(a_i/\sigma)))$ using $\int\varrho<\infty$. After the $1/\sigma$ normalization this is $O_{\rm ls}(h)$; take $h=\delta$, or $h=a\sigma$ when using the surviving labels in §3. The integral approximations are in the fixed-parameter limit by ordinary prime reciprocal sums; $b_{|G|}=(L/N)\sum_m |G(m)|\ll1$ and the bin masses add.

Only for $j=1$ enlarge the f endpoint in the discrepancy. Apply ROG §3 with [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) on the whole prime $p_3$ and modulus slots $(r,f,c)$: for $x=\nu f\in[a_i,.168],\ y=\nu c,\ u=.5-\gamma$,
\[
 \nu r\le u-10\theta,\qquad 2u+x+2y<.98,\qquad
 7/32+u+\nu r+5x+2y\le7/32+u+.5+4x+2y<1.8 .
\]
The residue is N. The original triangle cuts are only interval cuts on the three prime slots after a fixed finite partition. All f tests stay on f.

For both disjoint cases discard $rf\le B/Y^a$ **once** by SG (6) on the original masked prime triple. Then $q=rfc\le B$, and q specifies c, the largest j prime factors and the residual f. In the second case keep i fixed for this estimate, and use the triangle inequality over the finitely many bins at fixed $\eta$. The mesh proof there works with $P,U\le N^{.82}$ since every original prime has exponent above .19; the large-conductor cross terms are still power-saving and the log budgets unchanged. Order or equality walls can be treated using symmetrization of the prime intervals after partition, subtracting repeated primes with power saving. This proves (3); **no condition $q>B$ remains**.

On the single-prime side only, and only for $\nu f\le\lambda$, omit also $|\gamma-.1|\le1000\kappa$ on the true m **before** opening it. With the full c polynomial, SG (5) now has reciprocal $p_3$ price $O_{\rm ls}(\kappa)$, f price $O_{\rm ls}(\kappa/\sigma)$ and r price $O_{\rm ls}(a\sigma)$. The principal rate and the true upper estimate each give $O_{\rm ls}(a\kappa^2/\sigma)$ after normalization. This short mask is restored only where explicitly stated below. It is separate from the permanent original cuts (2).

## 3. The short m side, with both forms of the high factor

Use [TW §1](trimmed-switch-wall.md) on the three actual m primes in (3). Insert $P^->Y$ **before** each order-24 Heath–Brown identity and use its signed log-ratio weights. Prime powers and coincidences on rough coordinates have power-saving error at fixed parameters; the modulus still has a unique original description. Let $t_1\ge t_2\ge t_3$ be the three largest free m-slot exponents, padded by zero if needed.

Keep r unopened. For $t_2+t_3\le.5+100\kappa$ use MIR directly when $j=1$, including the optional short f exclusion of §2, with price $O_{\rm ls}(\eta^{.064})$. We record the extension to $j=2$, rather than assuming a signed bound may be restricted to new r weights.

* MIR §2 is an m-only choice. The separated [TPR](trilinear-pair-retention.md) estimates use arbitrary coefficients on q. Here q recovers c and its two largest primes, as $\nu f<a_i<.112$. Thus the same estimates apply after fixing the original bin at fixed $\eta$. The surviving labels of MIR (6) have $m=SM$, $.49\le\nu S\le.64$, $P^-M>N^{.001}$, with reciprocal cost $O_{\rm ls}(\kappa(\kappa/\sigma)^{144})$. The weights on their original m descriptions are independent of every assignment to f.
* Sum the complete c polynomial on these labels. The principal bound per label follows from §2 with $h=a\sigma$, now in units $H/S$ since $M\ll N/S$ is rough through $N^{.001}$. Restoring the numerator's units costs $o_\eta(1)$ in total since m is Y-rough. For the true term use $R=rf$ and $n=Rz$. At fixed $R$ the two high primes are unique if they exist; dropping their test and the f cutoff in the **positive** upper bound now costs nothing. Thus the marked-error argument MIR §3 for replacing c by true roughness applies without a representation factor. The same holds for the exceptional squares and the Rankin tail of $b=\prod_{p\mid n,\ Y<p\le W}p$ above $N^\zeta$: in the tail the first crossing is taken inside R or z **after** counting $R$ only once.
* On the remaining squarefree rows, write $f=Jk$, $P^-J>W$, $k\mid b$, and now merge $R'=rJ$, so $n=R'bz'$ with $R',z'$ rough through W. At fixed $R'$ and m the two high primes are again uniquely specified by the cutoff $b_i$. Their eligibility is independent of k: all primes of k have exponent at most $g<b_i$. If a split exists, a divisor k of b occurs exactly when
\[
           u-a<\log_Y k\le u,\qquad
           \log_Y k<(a_i-\nu J)/\sigma,\qquad
           u=\log_Y(B/R').
\]
There is no extra test on $r_x,r_y$ involving k, and the pair flag is impossible on these assignments by §1. Hence up to the fixed coefficient $\mu(J)$ the signed sum is a prefix of the very sum in MIR (8); a strict prefix is allowed by taking its last included divisor. In particular its absolute value is at most the maximal quantity $D_u(b)$, **without** recovering J in the inverse count. The dyadic supremum cost from the at most $2^{\omega(b)+2}$ variation is $o_\eta(1)$ there. Use MIR (7) with multiplier b and roughness exponent g, and MIR (1) with $U=(\zeta+a\sigma)/\sigma$. The resulting normalized bound is
\[
 \ll_{\rm ls}(\kappa/\sigma)^{145} a^{29/12}\log(2aU)(\sigma/g)^{1/12}
                 \ll\eta^{.064}.
\]
In these positive estimates one sums disjoint bins at fixed m tuple first. The exponents and the surviving labels, not an arbitrary absolute sum over signed divisor terms, give the bound.

## 4. A large separated factor, including all remaining two-high terms

Henceforth $t_2+t_3>.5+100\kappa$. There are three distinct parent blocks for these positions: any two sum to above .5 and each block is shorter than .402. Thus $t_3\le u_1$, $t_2\le u_2<.4-\epsilon$, $t_3>.10+\epsilon$. Use elementary mesh representatives with all relevant exponent sums within $.01\kappa$ of the true ones. For a new cut choosing an estimate, only the representatives are used; the original masks stay exact except for negligible crossing boxes as in [CPT §2](cofactor-perturbation.md). In particular on a changing wall, fixing all but one participating rough coordinate costs $O_\eta(L^{-P}+Y^{-1})$ harmonically for a relative $L^{-P}$ mesh, on the union before counting boxes. On m use the original integer and divisor norms of TW. Both high primes in the two-high case are $>N^{.19}$, so their order comparison and product boundary obey the same estimate. No new cut ever involves c. Multiplicities depending on fixed $\eta$ are admissible against arbitrary log savings, not in the positive estimates.

First remove just the m configuration
\[
                t_2>.375-10\kappa,\qquad t_3\le.25+25\kappa .         \tag{4}
\]
Use the one-smooth calculation CPT §4 before any opening of r. The proof there needs $.10<k=t_3<.31,\ .25+\kappa<t'<.4$, where $t'=t_2-o(\kappa)$ is the released length, $k+t'>.5+90\kappa$, and
\[
                   1.5k-.5t'-.25+(.25-k)_+<-.06 .
\]
For $k\le.25$ the last expression is $(k-t')/2$ and for $k>.25$ use (4). These checks use the second triangle in (2), not a relaxed smooth exponent. To apply this to either high-prime count fix signs by factor, keep the entire c polynomial on the true and principal sides, and apply the one-variable sandwich of CPT §4 with auxiliary even orders $M_0+2j,\ M_0=2\lceil a\rceil$. Both kernels are nonnegative with $(rf,N)=1$; the principal correction at a small prime dividing the released variable has rate zero. The sieve multiplier h goes into the other m factor, leaving the original residue N in [OSM (1)](one-smooth-merged.md). The coefficient on q is separated in both cases after freezing the prime intervals; the released slot has no prime-list conditions. The pooled positive gap has at most polynomial costs in $1/\sigma$ from all other rough slots, times $\exp(-M_0\log M_0/2)$; two high primes contribute bounded harmonic costs. As in CPT this error is rapid. Do not remove the configurations attaining (4) a second time below.

Let $T=\nu(rf)=.5+o(\kappa)$, $T\le.5$. Suppose a separated Y-rough modulus group of exponent $s_0$ can be chosen with
\[
                 \gamma+10\kappa\le s_0\le.25 .                    \tag{5}
\]
Write S for that group; the complement times c is Q, with third factor 1. By [CS (3)](composite-short-slots.md) a short m group of exponent u suffices when
\[
                 .5-s_0+10\kappa\le u\le.5-s_0/2-10\kappa .         \tag{6}
\]
Here use CS parameter $\kappa$ and scale error $\kappa/20000$. Masks on S and Q are separated as in CPT §2, retaining the N-unit condition but not inserting a cross-unit condition. The short m group is refined to ordered prime lists at fixed parameters **after** choosing a separated estimate. One prime of positive exponent supplies the short Siegel–Walfisz condition with any logarithmic savings on product boxes, exactly as in [NG §3](complete-short-single-high.md). The lists used below are attached only to Y-rough factors; equalities and repeated prime errors have the same power-saving estimates as in CPT. This test allows a composite S.

Try (6) on the whole third block $u_3=.5-\gamma$. If it fails, $s_0>2\gamma-20\kappa$ and $u_3$ is above the upper threshold. Try the other two blocks. If both are below the lower threshold, then
\[
   1-.01\kappa\le u_1+u_2+u_3
              <1.5-2s_0-\gamma+20\kappa
              <1.5-5\gamma+60\kappa.
\]
It follows that $\gamma<.1+13\kappa$ and $.2-3\epsilon<s_0<.2+2\epsilon$. Consequently $u_3=.4+O(2\epsilon)$, both lower exponents are $<.3+4\epsilon$, and by the total both are $>.3-7\epsilon$. This is excluded by the **first** triangle in (2). Thus after failure on all three blocks, two are above the upper threshold in (6), and $t_3\le u_1<s_0+21\kappa$. Then $t_2>.5-s_0+78\kappa$ so either (6) holds at $u=t_2$ or $t_2>.375-10\kappa$ and $t_3\le.25+21\kappa$, already in (4). This proves availability of an estimate whenever (5) holds.

For $j=2$ take $S=r_x$, $Q=f r_y c$. Since $\nu r_x>b_i\ge 2\gamma-12\theta$ and $\nu r_x\le.25$, (5) holds with surplus. The restrictions $\nu f<a_i$ and $r_y>N^{b_i}$ are retained, and the order and physical bounds separated as above. This disposes of the entire remaining two-high contribution.

## 5. The opened single high prime

Only $j=1$ remains, on $t_2+t_3>.5+100\kappa$ outside (4). Now open r as in TW, with the original Y-rough test and no new $(r,f)=1$ condition after opening. In particular the terminal triple is no longer required to have all its blocks below .389. The changes from the higher terminal proof are as follows.

### 5.1 A giant free slot

If an r slot v exceeds $N^{.277}$, it is unique and free. Write $d'=r/v,\ P=d'f,\ \alpha=.5-\nu v$. As in [TGW §1](tilted-giant-wall.md), at fixed v combine **all** other positions before choosing further cuts. The order-24 identity gives precisely $\mu(d')$ after the log and ordinary positions are added and divided by $\log r$, since $\nu d'<.223<23(.025)$. Hence the coefficient is $-\mu(d')\mu(f)\mu(c)$, with $B/Y^a<Pv\le B$ and $\nu P=\alpha+o(\kappa)$. Neither (4) nor the short-f omission limits any complementary r position.

For $\alpha\ge1/6+10\kappa$ use **§4 here**, not the earlier whole-block inequalities at $\Gamma$. The group $S=P$ has exponent between $1/6+9\kappa$ and .223; it satisfies (5) with fixed surplus. Its weights, including the optional f range at fixed m box, reside on P, and $Q=vc$. For lower $\alpha$ the following checks permit [TGW §§2–6](tilted-giant-wall.md) with the same $C=.168$.

* The first three free m slots all exceed $N^{.10}$ on this branch, so the smooth switches with v still meet the lower length bounds. For $\alpha\le.01$, either $t_1+t_2>.5+\alpha+100\kappa$ gives the smooth switch, or TPR with $u=t_1+t_2=.5+d$ and distinguished length $t_2$ applies: $99\kappa<d<.01+101\kappa$, $t_2\ge.10+d-\epsilon-o(\kappa)>2d+\kappa$ and $u/2+1.5t_2\le1.25u<.640625-\kappa$. For $.01<\alpha<1/6+10\kappa$ the tests of TW §2 and [MG §2](middle-giant-extension.md) depend only on the pair sums and $\alpha$. Below $.5+\alpha-100\kappa$ take the complementary m group against P, above $.5+\alpha+100\kappa$ switch the pair with v. In the common wall use the small-prime crossings of TW with threshold exponent $1000\kappa$ and primes through $N^{10^{-5}}$, on m and v only. The cross-over through $1/6$ is exactly MG §2, not MG §1. The three-variable positive sandwich uses the full c polynomial and $M_0$ as in §4.
* The retained wall is selected by m and v only, not by the allocation to $d',f$. There $t_i=.25+\alpha/2+O(\kappa)$ for the three slots, $\nu G_0=.25-1.5\alpha+O(\kappa)$ on the rest, and all 145 small parts are bounded as in TGW (5). The permanent triangles and the omission (4) involve m only, and may be kept. At fixed $G_0$ the width on P is $O(\kappa)$, and the real two-root step uses a marker of exponent $.5-\alpha+O(10^4\kappa)<.491$. Thus the absolute budgets TGW (6)–(8) apply, replacing the polynomial on c by true roughness at its stated cost. Restore the optional $\nu f\le\lambda$ omission of §2 **only on this wall**, by the short-end bound following TGW (8), which uses $O((\kappa/\sigma)^2)$ instead of $O(\kappa/\sigma^2)$ for the reciprocal $d',f$ cost. Unlike the permanent triangles, that mask must be filled back in before moving primes between the two factors.
* On the squarefree part of the quotient take b to be the full $(Y,W]$ part of $n/v$, not of n. With the negligible Rankin tail removed, write $P=Jk$, $P^-J>W,\ k\mid b$. Here every prime of k has both assignments: $\nu f\le\nu(Jk)\le\alpha<.168$, the pair exclusion sees only the large part of f by ROG (4), and $\nu d'<.223$ is automatic. The signed short sum at $u=\log_Y(B/(Jv))$ is exactly over $u-a<\log_Y k\le u$ with weights $(-2)^{\omega(k)}$ as in TGW §4. Its tilted estimate gives the same bound $O_{\rm ls}(\eta^{.19})$ for this giant case. There is no restriction on the r prime list left over from the estimate in §3.

### 5.2 No giant

Treat f as one extra slot of exponent $x=\nu f$, keeping all its internal cuts. Let w be the largest exponent among the elementary r slots and x, so $w\le.277$. If $w\ge\gamma+10\kappa$ choose the smaller of that slot and its complement in rf. Since $T-w\ge.223-.01\kappa$, (5) holds. We are left with $w<\gamma+10\kappa$.

Only here refine all r slots into their prime lists, leaving f intact. Test (6) on all m and modulus subsets as in CPT §3.2. Failure implies that no modulus subset has exponent in
\[
                    [\gamma+10\kappa,\,2\gamma-30\kappa],            \tag{7}
\]
since it would give (6) at $u=u_3$ and is below .25. Form a first greedy bundle using only r, up to the first sum A reaching $\gamma+10\kappa$. This exists since $\nu r>.331$. By (7),
\[
   2\gamma-30\kappa<A<2\gamma+20\kappa,\qquad
   \gamma-40\kappa<A_0,y<\gamma+10\kappa
\]
for the preceding sum $A_0$ and last atom y. Continue greedily with all remaining atoms including f. There are at most two completed bundles since $2\gamma-30\kappa>.19$. A final remainder in $[60\kappa,\gamma-40\kappa]$ combined with y would satisfy (7). Hence the remainder is within $60\kappa$ of 0 or of $\gamma$, and $|.5-j'\gamma|<121\kappa$ with $j'=2,3,4,5$.

**Here the surviving case is five**, not three or four. In particular $|\gamma-.1|<25\kappa$. The short mask of §2 is in force on this branch, so $x>\lambda$; combining $A_0$ with f forces $\gamma-40\kappa<x<\gamma+10\kappa$. Any r group of small primes through $N^{.0005}$ of exponent in $[100\kappa,.001]$ would then give (7) with f. A first crossing shows that the full small part of r has exponent at most $100\kappa$.

Similarly, a small m group of exponent $\omega\in[1000\kappa,.001]$ outside the third parent would give (6) with $u=u_3+\omega,\ s_0=x$, since $u+s_0>.5+960\kappa$ and $2u+s_0<.91$. For a group in the third parent use $u=u_3-\omega,\ s_0=A$; then $u+s_0>.59$ and $2u+s_0\le1-1980\kappa$. First crossing on each part shows that the complete small part of m has exponent at most $2000\kappa$. In positive upper bounds double the widths to cover mesh displacement.

We now apply the **counting argument** CPT §5 with $x=.1+O(\kappa)$, $u_3=.4+O(\kappa)$ in place of its higher-gap walls. Sum over c first: both the actual upper polynomial and the principal one are nonnegative. The 192 complete small parts cost $O_{\rm ls}((\kappa/\sigma)^{192})$. All remaining assignments have absolutely bounded multiplicity, since their primes exceed $N^{.0005}$, and the other masks can be dropped after pooling the positive partitions. At fixed small parts the large part of the third parent costs $O_{\rm ls}(\kappa)$ harmonically. The Y-rough f in its narrow window costs $O_{\rm ls}(\kappa/\sigma)$, using $\nu f>.09$ instead of .11. The remaining large part of r has exponent $>.30$ and costs $O_{\rm ls}(a\sigma)$ at fixed f and small parts. No primality of r is used here. With $g_0$ the product of the marked third large part and all m small parts, $\nu g_0<.401$, whence $N/(g_0rf c')>N^{.09}$ for the same first-omitted band products $c'\le Y^{2K+6}$. The two-root count with $m/g_0$ rough through $N^{.0005}$ has the same rounding $N^{.016+o(1)}$; the principal integer length is at least $N^{.599}$. Both upper bounds therefore cost $O(H/(\sigma g_0rf))$ after the c sum. In units H this gives
\[
       \ll_{\rm ls}(\kappa/\sigma)^{192}
                    \,\kappa\,(\kappa/\sigma)\,(a\sigma)/\sigma
               = a\eta^{.99756}.
\]
This did not add the short-f mask back into a signed no-giant sum.

## 6. What is removed

The smallest power before logarithmic costs is MIR's
$(.9995-.20)/12-145(.00001)=.065175$. All prices above give (1) after taking phases to align the original signed bin sums. This is a bound on the mixed term even with the original minus sign, where $-G_i=+2F_i$. It does not use a second copy of the left prime payment.

For $\gamma>\Gamma$ use AA (2), then the disjoint [complete regular estimate](complete-regular-terminal.md) and [overshooting estimate](complete-terminal-overshoot.md). Indeed the nonregular d surviving AA has the sum of its middle exponents above $b_i$: if that sum reached $a_i-\nu f_{\rm small}$ but not above $b_i$, either it would already be in the forbidden interval or one could append small primes one at a time until first reaching $a_i$, with the last increment at most $b_i-a_i$. (Here $f_{\rm small}$ is the part through $N^{b_i-a_i}$.) Refinements for these two estimates can be merged by the triangle inequality, keeping the original $a_i,b_i$. Thus the whole **right terminal three-prime mixed strip** of AA with $\gamma>.1-\epsilon$ has the same bound in aggregate. The remaining moving and fixed tests, the product of the original columns and the net fixed-target lower bound are not settled here.
