# A maximal divisor estimate for the merged inverse rectangle

The endpoint on a cofactor can survive **inside** the arithmetic sum even if it is not legible from the coordinates of a larger, positive upper sieve. A short-interval maximum is needed; applying an untruncated signed estimate on the restricted family is not legitimate. We give the maximum and an application to the short-marker part of the lower three-prime gap.

## 1. A reciprocal maximal inequality

Use the order $N\to\infty$ first at fixed $\eta$, followed by $\eta\downarrow0$; denote a bound for the first absolute limsup uniform in the second parameter by $\ll_{\rm ls}$. Write $L=\log N,\ \nu=\log_N$,
\[
 \sigma=\eta^{.9995},\qquad \kappa=\eta^{.99949},\qquad
 a=\log^2(1/\eta),\quad Y=N^\sigma,\quad g=\eta^{.20},\quad
 W=N^g,\quad \zeta=ga,\quad U=(\zeta+a\sigma)/\sigma .
\]
On squarefree b supported on primes in $(Y,W]$ set
\[
 A_t(b)=\sum_{\substack{k\mid b\\\log_Y k\le t}}\mu(k),\qquad
 D_u(b)=\max_{u-a\le t\le u}|A_t(b)-A_{u-a}(b)|.
\]
Thus $A_t=0$ on $t<0$. The lower endpoint is open, the variable upper endpoint closed. The same bound includes a strict upper endpoint, by taking left limits or the empty set. We claim
\[
   \boxed{\displaystyle \int_0^U\sum_b\frac{D_u(b)}b\,du
       \ll_{\rm ls}\sqrt a\,\log(2aU)\,U^{23/12}.}                    \tag{1}
\]
In particular the maximizing t can depend on b and any further variables.

Enlarge the nonnegative sum to all primes in $(Y,Y^U]$. Put $w=2/3$ and write $\mathbf E$ for independent choice of these primes with probability $w/(p+w)$. By Cauchy with weights $w^{\omega(b)}$ and its reciprocal, then in u, the left side is at most
\[
 \ll_{\rm ls} U^{(w+1/w)/2}\sqrt U\,
               \left(\int_0^U\mathbf E D_u(b)^2\,du\right)^{1/2} .   \tag{2}
\]
Here and below such products of bounds mean the corresponding inequality before taking first limsups with the indicated Euler factors bounded by Mertens.

Use the convolution measures of [TIR §5](tilted-short-marker.md),
\[
 \mathcal B_y=\delta_0+
       \sum_{j\ge1}\frac{y^j}{j!}(1_{x>1}\,dx/x)^{*j},\qquad
 C_y(t)=\mathcal B_y([0,t]),
\]
with cumulative functions extended by zero to $t<0$. For $y=\pm w$ form $A_t^\pm$ with coefficients $(\pm1)^{\omega(k)}$ in place of $\mu(k)$. For an interval $(t,t+h]$ with $t+h\le U$ the limiting mean square of its increment is
\[
     \int_{[0,U]} \big(C_{\pm w}(t+h-x)-C_{\pm w}(t-x)\big)^2
                                             \,d\mathcal B_w(x).     \tag{3}
\]
Indeed an ordered pair of divisors consists of common primes with parameter w and two disjoint remainders with parameter $\pm w$. For fixed U each divisor has at most U prime factors, and coincident primes in the resulting reciprocal integrals cost $O_U(\sum_{p>Y}p^{-2})$. Apply the reciprocal prime theorem on each finite simplex; preserve the unit explicitly, including when a threshold is 0. The second moments are uniformly bounded at fixed U by the corresponding positive Euler product, so the formula applies to integrals in u with translated interval endpoints. There is no assertion of uniformity for U growing with N.

The function $C_{-w}$ is nonnegative by $\mathcal B_{-w}=\mathcal B_{-1}*\mathcal B_{1-w}$ and $C_{-1}=\varrho$ (Dickman). For $x>1$, symmetry of the convolution gives $xC_y'(x)=y C_y(x-1)$ off the endpoints. Hence $C_{-w}$ is nonincreasing on $[0,\infty)$ with values in $[0,1]$, so its extension has variation at most 2. It follows that
\[
      \int_{\mathbb R}|C_{-w}(t+h)-C_{-w}(t)|^2dt\le2h .
\]
Also $\mathcal B_w([0,U])\le U^w$ by the exponential series, and $C_w'(x)\le w x^{w-1}\le1$ off the unit on $x>0$. Thus for $0<h\le1/U$,
\[
       \int_{-\infty}^{U-h}|C_w(t+h)-C_w(t)|^2dt
                                \le 2h+2Uh^2\le4h .
\]

At each u divide $(u-a,u]$ into $2^j$ equal subintervals for $0\le j\le J=\lceil\log_2(aU)\rceil$. A prefix consists of at most one entire dyadic interval from each level plus part of one final interval. At each level bound the chosen signed increment by the square root of the sum of squares over that level. Bound the unfinished increment by the corresponding final-level quantity with **unsigned** coefficients. At level j the integral of the expected square of this level bound is $\ll_{\rm ls}2^j(a/2^j) U^w$ by (3), translating u separately for each interval. This includes the unsigned final bound, since $a2^{-J}\le1/U$. Minkowski gives
\[
       \int_0^U\mathbf E D_u(b)^2du \ll_{\rm ls}
                            (J+2)^2a U^w .
\]
Equation (1) now follows from $w+1/(2w)+1/2=23/12$. In particular the proof did not replace a maximum by the value at a fixed endpoint.

## 2. Exact input and labels

Let N be even. Use $B=\sqrt N/L^A,\ A\ge10^6,\ H=\mathfrak S(N)N/(2L^2)$ with full binary singular series, $K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil$. The following statement is for the **restored discrepancy**, not an assertion about the transition from physical divisors. With $G$ on $N/2<m\le N-N/L^8$ take the ordered prime triples $p_1<p_2<p_3$ of product m, largest prime exponent $u_3\le .402$, and bounded phases on disjoint bins of $\gamma=.5-u_3$. The total weight is bounded by one. Further whole-block interval tests as in [ROG](regular-outer-gate.md) are permitted, finitely many with fixed parameters, with disjoint support whenever phases are summed. Take precisely
\[
 -\frac{\mu(f)\mu(c)}H
       \left(1_{rfc\mid n}-\frac{1_{(m,rfc)=1}}{\varphi(rfc)}\right),
 \quad n=N-m,\quad (rfc,N)=1,\quad B/Y^a<rf\le B,                    \tag{4}
\]
with r prime, $P^-f>Y$, $\nu f\le.168$, the original $\neg\Xi(f)$ of ROG §1, and **all** squarefree c supported on primes through Y with caps $K+2j$ in its specified bands. In particular there is no additional $rfc>B$ condition. On $\nu f\le1000\kappa$ one can omit further original m-only whole-block intervals, with the same uniform bound on the total weight.

Insert the Y-rough restriction at the three original prime slots. Use the signed order-24 opening on m of [TW §1](trimmed-switch-wall.md), retaining r as a prime and writing $t_1\ge t_2\ge t_3$ for the largest free m exponents, padded by zero if necessary. We bound the **signed part**
\[
                 t_2+t_3\le.5+100\kappa                             \tag{5}
\]
by $O_{\rm ls}(\eta^{.064})$ after the normalization in (4). This does not require a two-slot distribution estimate on a long f interval.

Here are the changes to the marker argument in TIR §§1–2 and [SM](short-prime-marker.md). The three block exponents are now $\ge .196-O(1/L)$, still above .19. At fixed $\eta$ insert the ordered prime lists on the elementary slots and use the first eligible [TPR](trilinear-pair-retention.md) witness of SM (2), keeping the same order of separation. The true and principal repetition errors have a fixed power saving as in TIR, since the block exponents are bounded below and all opened slots are Y-rough. The modulus q still determines its one split into c, largest prime r and f, so both f ranges can be paid separately by the absolute q estimate. No mask involving r is applied on a free m slot. The elementary exponents, not the refined list, specify (5).

For the gap rule SM §2 the remainder after an atom above .256 now has weight at least $.5-.402=.098$, enough to form the required group in $[.03,.06]$. In the crossing rule use a step of size at most .21: the smaller excess d is at most $.105+\kappa$, and $d+3y\le.735+\kappa$ for a step y. At most one atom of each original block exceeds .21 since $2(.21)>.402$. Excluding a largest atom and an optional reserved small group of weight at most .002 leaves total weight above .59. The two remaining atoms above .21, if present, have sum at most $t_2+t_3$, the only free-slot inequality needed in the crossing argument. Thus the same two midpoint tests with and without the reserved group give total small part through $N^{.001}$ at most $N^{10^4\kappa}$. Use the marked or unmarked label of SM, now of exponent at most $.605+O(10^4\kappa)$. In particular with S that label times all the elementary small parts we have
\[
 m=SM,\quad P^-M>N^{.001},\quad .49\le\nu S\le.64,\qquad
   \sum_{\rm labels}1/S\ll_{\rm ls}\kappa(\kappa/\sigma)^{144}.       \tag{6}
\]
As in TIR (4), the width on the marked prime or on any one prime of an unmarked label gives the factor $\kappa$; the 144 small parts cost $O(\kappa/\sigma)$ each. With a deterministic label, assignments of all other primes are bounded independently of $\eta$ since they are above $N^{.001}$. We return to actual thresholds for positive counts after the separated estimates. Further masks in (4) are independent of the assignment of f, except the stated optional short-end cut.

## 3. Inverse upper counts with a merged rough factor

The principal term costs $\ll_{\rm ls}a\sigma/g^2$ in units $H/S$ per label, by TIR (7) before summing the labels. Indeed use ROG §2 with strip width $a\sigma$ at the fixed endpoint .168. The model after c summation has the coprime numerator, whose removal costs $o_\eta(1)$ by Y-roughness, and the number of possible M at each label is $O(N/(SL))$. Omitting or restoring the short f mask costs $\ll_{\rm ls}a\kappa/\sigma$ in those units, by the fixed-f true and principal upper bounds in TIR §3. For the true use there, $1.5\nu S+\nu f\le.96+1000\kappa$ so no range is lost. Restore the missing part only on surviving labels. We also remove $(m,N)>1$ and squares above Y in n on the true side as in TIR §3. Their omitted costs are $N^{1-\sigma+o(1)}$ before normalization by divisor bounds, with $m,n$ positive. The other m-only restrictions are retained.

For the larger f interval we instead merge the product $r f$ into an integer R. Its split, when admissible, is unique: $\nu r>.33$ and $\nu f\le.168$. For general use, at fixed S and a Y-rough multiplier e with $(e,SN)=(S,N)=1$ and $\nu e=o(1)$ in the iterated parameters, take
\[
   R_0<R\le2R_0,\quad 1\le z\le N/(eR_0),\qquad
   Rz\equiv N\bar e\pmod S,\quad M=(N-eRz)/S ,
\]
where both lengths lie in $[N^{.49},N^{.502}]$. In upper bounds require $P^-M>N^{.001}$ on the real rows, and $P^-R,P^-z>N^\beta$, with $\beta=\sigma$ or g. For $\beta=\sigma$, z may alternatively carry the full upper polynomial from c. The price per rectangle is
\[
             \ll \frac{\mathfrak S(N)N}{Se\,\beta^2 L^3}.           \tag{7}
\]
Replacing the full c polynomial by actual roughness on these rows costs the same bound at $\beta=\sigma$ times $O(e^{-K\log K/2})$.

To see this sieve M only through $N^{10^{-5}}$ and skip primes of Se, at a factor $1+o_\eta(1)$. Through $N^\beta$ the $R,M$ hit is $R=0$ **or** $Rz=N\bar e$ and the z hit is $z=0$ in the residue field. At primes not dividing N the survival is $(p-1)(p-2)/p^2$ and the intersection has probability $1/p^2$. At primes dividing N the $R,M$ hit alone forbids both axes and gives $(p-1)^2/p^2$ survival; omit the z test there. At larger primes through $N^{10^{-5}}$ only the M hit remains and its survival is $1-1/p+O(1/p^2)$ off N and at most $1-1/p$ on N. This gives (7), including the local factor at 2. As in TIR §3 use orders $8+2j$ on the exponent-halved bands of the M test with the additional R exclusion only below $N^\beta$; use $K+2j$ on the z bands. Each hit union has bounded reciprocal rate per band. The factorial comparison with one marked z band applies also at different band partitions: any common hit costs $p^{-2}$, and distinct primes are independent in the CRT main term. The original c has no prime dividing N, and at those primes the actual Y-rough m forces $p\nmid z$ for $\beta=\sigma$. In applying the even polynomial to the z hits keep its exact cap through Y.

For rounding, exactly as in TIR §3, the monomial support has exponent at most $20\cdot10^{-5}+(2K+6)\beta<.0004$. It is coprime to S. The inverse congruence has unit target. Both nonzero frequencies cost $S^{1/2+o(1)}$ per residue pair by [IR (6)](inverse-rough-labels.md); the two Ramanujan axes and endpoint errors cost at most $N^{.013+o(1)}$. The residue-pair cost summed over support moduli is $N^{.0012+o(1)}$, absorbed per rectangle since $1.5\nu S+\nu e\le.96+o(1)$. No distribution assumption on primes in this inverse congruence has been used.

Apply (7) first to $R=rf,e=1$ over $O(1+a\sigma L)$ dyads. Uniqueness handles even the absolute replacement cost of the z polynomial, now $\ll_{\rm ls}(a/\sigma)e^{-K\log K/2}$ in units $H/S$. For actual rough rows put $b=\prod_{p\mid n,\ Y<p\le W}p$. If $b>N^\zeta$ then R or z contains a divisor e in this band product with $\zeta/2<\nu e\le\zeta/2+g$, by first crossing. Extract it from that variable and use (7) at $\beta=\sigma$ on the two remaining variables with this e as multiplier. At fixed e the R dyads still number $O(1+a\sigma L)$ and all displayed length conditions hold. The reciprocal e price is at most
\[
       e^{-a/2}\prod_{Y<p\le W}(1+p^{-1+1/(gL)}),
\]
where the exponential uses the natural base. This is rapidly small since the product is polynomial in $1/\sigma$. These estimates hold before any dependent divisor regrouping.

## 4. The unknown sharp cutoff after regrouping

Keep $b\le N^\zeta$. Write $f=jk$ with $P^-j>W$ and $k\mid b$. At fixed m tuple and b, now merge only $R=rj$ and write
\[
                         n=R b z',\quad P^-R,P^-z'>W .
\]
On a squarefree row there is at most one possible r in R since $\nu R\le.5$ and $\nu r>.33$. The variable R is not itself asserted to be prime. Whenever one split is present, the remaining cutoff on f is precisely $\nu(jk)\le.168$. The test $\Xi(jk)$ is constant in k by [ROG (4)](regular-outer-gate.md), since $\nu k\le\zeta<s/3$. Every divisor k of b with the two size inequalities is really available. The coefficient at this R, up to the fixed sign $-\mu(j)$ and the common pair and m tests, is therefore
\[
       \sum_{\substack{k\mid b\\ u-a<\log_Y k\le u\\
                      \log_Y k\le(.168-\nu j)/\sigma}}\mu(k),
                        \qquad u=\log_Y(B/R).                       \tag{8}
\]
If the upper bound is below the lower one the sum is empty. Thus its absolute value is at most $D_u(b)$ regardless of the now unobserved j, and $0\le u\le U$ on its support. This is where the maximum, rather than a fixed-time estimate, is useful.

Use (7) with $e=b,\beta=g$ and dyads meeting $0\le u\le U$. The two lengths satisfy its bounds since $\nu R=.5+O(\zeta+a\sigma+\log L/L)$ and $\nu b\le\zeta$. Use the supremum of $D_u(b)$ on each such dyad. As u grows a jump occurs only at the entry or exit of a divisor; each entry or exit changes the maximum by at most one, since either a new prefix extends the earlier ones by one term or their origin moves by one. Thus the discrepancy between the sum of dyadic suprema and the integral divided by the mesh $\log(2)/(\sigma L)$ is $O(2^{\omega(b)+2})$. After the reciprocal b sum with fixed parameters this gives $O_\eta(1)$, negligible against L. Now (1), (6) and (7) give a total normalized price
\[
 \ll_{\rm ls}
       \kappa(\kappa/\sigma)^{144}\frac{\sigma}{g^2}
          \sqrt a\,\log(2aU)\, U^{23/12}
 \ll(\kappa/\sigma)^{145}a^{29/12}\log(2aU)(\sigma/g)^{1/12}
 \ll\eta^{.064}.
\]
The power before logarithms is $.065175$. The other prices above are smaller. This proves the claimed signed estimate for (5). It does not open r or bound the other m branch, and does not assert a sign on the remaining integer sum.