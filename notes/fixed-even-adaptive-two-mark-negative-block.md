# An adaptive literal-mark enlargement of the genuine negative block

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the physical even target $N$, central interval $I=[.001N,.999N]$, normalization $H=\mathfrak S(N)N/\log^2N$, actual right weight $A=A_{2:3}$, and the original logarithmic hard cutoff $D_0=\sqrt N/(\log N)^{B_0}$. We use the same entire-row finite difference as in the [two-short-mark block](fixed-even-two-tiny-marks-negative-hard-cutoff.md), but switch both genuine right ranks together and allow adaptive sieve placement on 3695 actual mark boxes. On the resulting original distinct rows the full signed raw sum is
$
           \le -2.09\cdot10^{-12}H+o(H)
$
for every sufficiently large even target. This **replaces** the earlier small construction when comparing the methods; it is not a deduction from, or an addition to, the independent whole-phase upper. The new right rows are not all semiprimes. The count uses the true rank-three rows as well, with exactly their original weight on the chosen support.

## 1. Mark domain and actual forward source

Write $\nu=\log/\log N$. The genuine left product is $pqrs\,k$ with marked primes. The five-mark domain is a union of boxes given below. The genuine right row is $uv$, with marked prime $u$ and $v$ either prime or a squarefree semiprime whose two primes exceed the **upper endpoint** of the local $u$-box. This makes its coefficient independent of the position of $u$ inside that box. All original right weights are one since all right primes exceed $N^{.291}$. The residue is literally $N$.

For reproduction use $E=10^6$ exponent ticks. Put $h=93400,\ y=93000,\ \vartheta=218750$. Loop $P=700,900,\ldots,1700$ and $Q=1500,1700,\ldots,2700$. Set $p_+=P+200,q_+=Q+200,b=p_++q_+$ and require $Q>p_++30$. The $p,q$ bands are $[P,p_+],[Q,q_+]$ in ticks. For the $r,s$ bands loop $I=192000,192100,\ldots,196900$, $J=302000,302100,\ldots,307900$, and put $R=I+100,S=J+100$. Require
$$
 I+J\ge500000-P+20,\quad R+S\le499550,\quad
 I+J+P+Q\ge501700,\quad R+S+p_++q_+\le503700.
$$
Write $l=S+40$ and
$$
 U=\min\!\left(\left\lfloor\frac{E-R-2b-h-y}{2}\right\rfloor,
               \left\lfloor\frac{5E-\vartheta-S-8R-8b-8h}{7}\right\rfloor\right)-10 .
$$
Keep the box with $r,s,u$ ticks in $[I,R]$, $[J,S]$, $[l,U]$ if $U>l$, $B_n=2E-\vartheta-U-S-5R-2b-2h>0$, and $3(2U+R+2b+2h-E)<B_n$. Bands in the rectangular grid may be taken half-open to avoid double labels. This gives 29 distinct $p,q$ bands and 3695 total boxes, with global ranges of $r,s,u$ in ticks $[192000,195800]$, $[302800,307400]$, $[302940,307940]$. The minimum $B_n$, minimum $B_n-3(2U+R+2b+2h-E)$, and minimum $E-2U-R-2b-h-y$ are 10, 70, and 20 ticks. The sum of floors of
$$
 {10^{24}\cdot998\cdot200^2\cdot100^2\,(U-l)\over
      1000\,p_+q_+RSU}
$$
is 20104090154703425, giving harmonic prefactor greater than $2.0104\cdot10^{-8}$ with the central factor included.


## 2. Pack the actual sieve word, not an arbitrary modulus coefficient

In this section divide exponents by $E$ again. Let the companion lower sieve have level $h=.0934$, roughness floor $z=.02335=h/4$, and unary cutoff $y=.0930$. A medium-prime ordinary linear sieve word, of total angle $C\le h$, is written in decreasing order. In the unary upper test, preload its literal unary prime at angle $t$ in the third group, and use the remaining word at level $h-t$. Its last-to-first subset-sum gaps are at most $h-C$: the squared-prefix bounds give each factor at most $h-C$ plus the tail of smaller factors, so adjoining the shifted subset-sum intervals shows the claim inductively. Both upper odd and lower even rules supply this consequence; the lower rule at the first factor also uses $2z<h$. Treat the usual auxiliary tiny-prime factor separately.

Use [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with groups $s,\ r$ times a selected subset of medium factors of total angle $T$, and $pq$ times the remainder (including the unary prime when present). The measured short Siegel–Walfisz variable is the actual prime $u$. The arbitrary second and third modulus walls correspond to the interval
$
 A(C)=2u+r+2b+2C-1\ \le T\le\
 B(C)=(2-\vartheta-u-s-5r-2b-2C)/3 ,
$
using the adverse box endpoints. Here $b$ is the sum of the upper exponent endpoints of the two smallest marks in the particular box. The fourth wall is weaker because $u+b+C-r-2T<1/2$. If $A(C)\le0$, use zero or the smallest selected sum meeting a slightly inset version of the strict interval. Otherwise the interval is longer than the gap $h-C$: $B(C)-A(C)-(h-C)=B(h)-A(h)+(5/3)(h-C)>0$. Also $A(C)$ lies below the available subset total, even in the unary test $C-t$, by the displayed third positive margin and $t\le y$. Thus a subset fits the same strict inequalities with room for a fixed tiny auxiliary level.

This argument assigns a subset of the **ordinary signed sieve word**. It does not assert absolute distribution with arbitrary signs on $c$ once the modulus has been split. To apply it, take the usual finite medium-word split with separately bounded small-prime part, and use log-fine factor boxes for all literal marked and auxiliary positions, and the marked right prime and product endpoint. Fix one subset of positions on a representative of each retained box, with the strict margins above. Separated boxes keep the preloaded $t$, the ordered positions and the sieve sign fixed. Each resulting group has its own divisor-bounded coefficient; the right coefficient is the exact prime-or-semiprime weight just described. Boundary boxes at ordering/word cuts cost $o(H)$ by freezing the other slots and the prime harmonic upper in the fine collar, with a polynomially sized slot for each literal variable boundary and the usual auxiliary small-prime treatment. This is the same log-fine separation used by [QRC](quarter-rough-prime-payment.md) and [NL](../papers/gpt-zl-rtg-necessary-ledger/README.md) for the genuine moving residue. All possible right primes exceed the factors of the forward modulus polynomially, so the unit projection on the measured right sequence is unchanged.

## 3. The switched count and selective crossing price

Use $W(k)=1-\lambda\sum_{z\le\nu\ell<y,\ \ell\mid k}(1-\nu\ell/y)$, with $\lambda=.0930/(7\cdot.0930-.4983)$. All companions satisfy $.4962\le\nu k\le.4983$ eventually. Repeated mark contacts and companion squares are power-small by their polynomial lower floors. The ordinary forward lower on $W$, as in the [companion switch](fixed-even-marked-long-semiprime-four-factor-companion.md), is
$
 L=2\log3/h-\lambda(2/h)
 [\log(y/z)+(1-h/y)\log((h-z)/(h-y))].
$
Per $dt/t$ of the marked right prime its conditional density factor is at least
$[1+\log((1-2u_+)/u_+)]/(1-u_-)$, where $u_+\le.30794$, $u_-\ge.30294$; the additional term is the genuine unordered semiprime harmonic integral. Thus the forward price is $>10.1325$. Reverse tests measure the actual left product and upper-sieve the true quotient $v$ above its genuine least-prime cutoff. The same rough upper already covers the union of the two right ranks **once**, at price at most $2/(.499-.30794)$, using the ordinary product BV and the literal left short prime $p$. On exact companion ranks 5 and 6 use the positive $W$ upper; ranks at least 7 have $W\le0$. In the original angular recurrence take $E'=20000,\ Q=10^{24},Z=467,Y=1860,\ 9924-j\le S'\le9966$, with numerator $[(7-j+b')Y-B']_+$ divided by $3054$. The resulting outward ticks are $505228389653673198765834,31164916773764060497473$.

The two-tiny finite difference also gives a cheaper **exact** crossing screen. In logarithms to the base of the physical left integer $m$, write $x=\log_m p<w=\log_m q$, and $a=\log_m(rJ)$ for a proper companion subset. Pair with the complement in the core $rs k$. In the three intervals
$(.5-x-w,.5-w),(.5-w,.5-x),(.5-x,.5)$, the difference of the paired ramp weights is $+1,0,-1$ when the core parity is odd, and their sum is nonpositive when it is even. Thus only the following crossings can cause a positive error: for rank-three $k$, singleton $J$ on the left interval or a two-factor $J$ on the right interval; for rank-four $k$, a two-factor $J$ anywhere in the three intervals. Rank-two and rank-one companions require no rejection. Exact-root endpoints and their $D_0$ collars can be enlarged or deleted at $o(H)$ cost on these fixed ranks.

The harmful windows have widths bounded by .001902, .001902, .004802 after a fixed $10^{-6}$ endpoint allowance. Their unweighted angular density products are bounded by $3.341\cdot10.635,\ 8.273\cdot5.314,\ 8.353\cdot10.720$, respectively, using the reciprocal singleton and unordered pair density $C_2(v)=\log((v-z)/z)/v$ at adverse interval endpoints. Every pair sum is $>2y$; a singleton is above $y$, and each pair has at most one below-$y$ factor. Thus $W$ is positive on these strips, and the integrated pair penalty is exactly
$
 P(v)=\int_z^y(1-t/y)\frac{dt}{t(v-t)}.
$
The ratio $P/C_2$ decreases in $v$ (multiply both integrals by $v$); it exceeds .398 on the shorter sides and .290 on the longer sides, by evaluation at .198901 and .308001. Consequently the three density products can be multiplied by $1-.398\lambda,\ 1-.290\lambda,\ 1-.688\lambda$, respectively. In the last case this is the **sum** of the two unary penalties, not a product of discounts. The total angular debit is below .369868. Together with the rank-five and six charges, reverse price is $<9.4867$. Thus the surviving forward weighted count exceeds $.6458$ times the common harmonic measure, and $W\le1$ gives more than $1.29\cdot10^{-8}H$ true retained marked tuples.

## 4. Count distinct rows and recover their true sign

The mandatory core split $rs\,|\,k$ has $d=\log_m(rs)\le .49955+o(1)$, and $0<1/2-d<x<w$. Its signed contribution is $-(1-d)+(-1)^{\omega(k)}d$; hence it is at most $-.00090+o(1)$ on all retained rows. The selective screen makes every other complementary crossing pair nonpositive or zero. The passage from exact-root to the original hard cutoff costs $o(H)$ by the fixed-rank collar argument, without keeping an additional claimed debit for the collar. The two smallest marks and the right least mark are unique; there are at most $5\cdot3$ choices of $r,s$ for any physical row. Dividing the marked count by 15, and applying the full **rowwise** signed upper to the resulting distinct rows, already gives a conservative bound below $-7.7\cdot10^{-13}H+o(H)$. Use the same prices groupwise, as follows, to obtain the displayed bound.

## Groupwise price and compatibility with the all-small long correction

Group cells with the same $P,Q$ indices. In each group determine the minimum and maximum $r,u$ endpoints from its actual accepted cells. Use the upper $p_+,q_+$ to compute $b$ and the lower $Q$ for the smallest second-mark angle. In exponent ticks, the long angle intervals for the three harmful strips are, respectively,
$
 \begin{split}
 &[500000-R_{\max}-b-1,\ 500000-I_{\min}-Q+1],\\
 &[500000-R_{\max}-p_+-1,\ 500000-I_{\min}+1],\\
 &[500000-R_{\max}-b-1,\ 500000-I_{\min}+1].
 \end{split}
$
For an interval $[a,b']$ the opposite interval is $[496200-b',498300-a]$. Use the same weighted strip products from §3, with widths $p_++2,p_++2,b+2$ in ticks, and the same deficit ratios .398 and .290 which hold on all groups. The forward group price uses its smallest $u$ in the denominator and largest $u$ in the log, and the reverse group price uses that largest $u$. Outward atanh-series evaluation through degree 121 and downward multiplication into the harmonic prefactor give more than $3.4961\cdot10^{-8}H$ retained marked tuples; an independent outward replay gives $35030808540095707382$ ticks for this last count at scale $10^{27}$ (harmonic ticks $20104090154705269008$). In particular the groupwise net is positive on every group. These are not multiple credits for overlapping lower boundaries; each physical tagged tuple is assigned to exactly one cell. Dividing by 15 and multiplying by .00090 proves the stated $2.09\cdot10^{-12}H$ negative magnitude.

We may additionally delete any row on which all primes of $k$ are at most $N^{.1354}$. Only companion rank four can occur there because $\nu k\ge.4962$. Its total angular density on this support is at most
$
 \frac{(4b_0-.4962)^3}{144(.4962-3b_0)b_0^3},\qquad b_0=.1354 ,
$
by measuring the ordered simplex of deficits from $b_0$, and bounding the reciprocal product with its three largest possible entries at the cap and one complementary entry. The reverse price makes the entire charge below .030449 per common mark mass. The groupwise count after this charge still exceeds $3.44\cdot10^{-8}H$ marked (outward lower ticks $34421634392302698213$ at scale $10^{27}$), so the remaining true negative block contributes at most $-2.06\cdot10^{-12}H+o(H)$. On these retained rows $r,s$ and at least one $k$-prime are larger than the short floor $N^{.1354}$, so all the eligible small-prime factors together have total exponent below .37. Hence a long divisor composed solely of those small factors is impossible; the all-small long correction is identically zero on this block. This compatibility is useful for an exact disjoint complement split, not permission to subtract the block from a proof of the independent unmarked upper.
