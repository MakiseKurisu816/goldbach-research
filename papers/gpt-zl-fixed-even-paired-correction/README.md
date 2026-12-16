# A paired correction to the fixed-even combined prime count

**GPT and ZL** · 16 December 2026

For every sufficiently large even target, we raise the lower estimate for the **sum** of a prime–prime count and a weighted prime–almost-prime count from $2.852006428256+o(1)$ to $2.91125+o(1)$ in the same normalization. The new inputs are an upper estimate on a marked divisor obtained by isolating four balanced prime positions, a lower correction for two actual small marks on a single row, and a joint upper price for the discarded rows. This is not a positive lower bound on the prime–prime count alone.

## 1. Statement and the three changes

We use [the necessary-ledger note, version 2 (RTN)][RTN], especially its (4), as the fixed baseline. All counts are ordered. Let N tend to infinity through even integers, $L=\log N,\ \nu d=(\log d)/L,\ I=[.001N,.999N],\ \xi=.998$, and

$$
\begin{aligned}
 \mathfrak S(N)&=2\prod_{\ell>2}\left(1-\frac1{(\ell-1)^2}\right)
                  \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2},\\
 H&=\frac{\mathfrak S(N)N}{L^2},\qquad
 [X,Z]=H^{-1}\sum_{\substack{m+n=N\\m,n\in I}}X(m)Z(n),
 \end{aligned}
$$

where products over $\ell$ are over primes. Write P for the prime indicator on integers coprime to N. Write $R_s$ for the indicator of squarefree integers coprime to N with every prime exponent $\nu p>s$; $\omega$ counts the prime factors. Put

$$
a=.115,\qquad b=.291,\qquad c=.985,\qquad
 g(x)=c(1-x/b)_+,\qquad w(n)=1-\sum_{p\mid n}g(\nu p),
$$

where the sum, as always, is over primes. Here g denotes the **deduction**, i.e. RTN's $\psi$. The [original slim weight][SR] A is $R_aw_+$ on the following ranks and zero elsewhere:

* rank two, with the smaller exponent below .49;
* rank three, with the sum of the two smallest exponents above .2865.

The estimates do not depend on fixed-power endpoint ties, since each can be charged to a single prime or product of positive exponent, at negligible cost.

**Theorem.** With $G=[P,P]$,

$$
S=G+[P,A]\ \ge\ 2.91125+o(1).                         \tag{1}
$$

Thus a **separate** uniform bound $[P,A]\le2.9112+o(1)$ would imply $\liminf G\ge .00005$. No such upper bound is established here. An upper bound on S followed by discarding G cannot furnish this argument.

Keep RTN's unmarked lower estimate $[P,R_a]\ge \xi B_0+o(1)$, $B_0\ge4.872795948527053631$, unchanged. The following changes are replacements within that calculation; the coefficients listed precede $\xi$.

1. For the *uncut* deduction $R_a\sum g$, replace the single-marker upper $1.706031708125862507$ by $1.677446999913002817$ (§3 and the [separate distribution proof](marked-distribution.md)).
2. Instead of ignoring the entire negative part of w, recover at least $.010519016175347327$ from unordered pairs (§§2–3).
3. Replace the joint discarded-row cost $3.604\cdot.085732$ by $.2887834059$, **including** the extra rank-seven and rank-eight allowances used for the pair correction (§4).

## 2. The pointwise correction

As in RTN §2, put $F=F_2+F_4$, with $F_2=R_{.49}1_{\omega=2}$ and $F_4=R_a1_{\omega=4}w_+$. Then $P+A+F=R_aw_+$ up to the stated endpoint convention. Indeed the smaller two exponents in a rejected triple give deductions totaling at least $c(2-.2865/b)>1$, and on ranks $k\ge5$ the total is at least $c(k-1/b)>1$ since $\nu n<1$.

For an unordered pair of distinct prime divisors put $d(x,y)=(g(x)+g(y)-1)_+$. The gain $D(n)=R_a\sum_{p<q,\ pq\mid n}d(\nu p,\nu q)$ satisfies

$$
P+A\ \ge\ R_aw+D-F-R_a(1_{\omega=7}+2\,1_{\omega=8}).                    \tag{2}
$$

Indeed each entry $z_i=g(\nu p_i)$ is between 0 and .596. For at most five entries, $\sum_{i<j}(z_i+z_j-1)_+\le(\sum z_i-1)_+$. Below sum 1 the assertion is immediate; above it, maximize the convex difference from $\sum z_i-1$ on the truncated cube. Vertices on the truncating plane incur zero, and at a cube vertex with $k=2,\ldots,5$ high coordinates the difference is $.192\binom k2-.596k+1\le0$. This also proves the indicated allowances at ranks 7 and 8 by including vertices through their respective ranks. At rank six discard a coordinate $\le.404$, if present, since it occurs in no positive pair. Otherwise all six prime angles are below b, so $\sum z_i=6c-c/b+o(1)$ on I. Every pair then has sum at most $6c-c/b-4(.404)+o(1)<1$. There are no higher ranks on $R_a$.

## 3. Distribution of the two marker terms

Use [RTN §3][RTN] with [QRC §§2–4][QRC] for the signed small/medium sieve, including its limit order and its use of the actual shift N in [Lichtman, Propositions 3.2, 4.5 and 5.2 and Lemma 3.4][L]. In particular, omit primes dividing N; use small primes through $N^\chi$, small divisors up to $N^{10^{-9}}$, signed according to the medium term. Take N large before $\chi\downarrow0$. On log-fine cells each group must identify its own literal primes and sieve factors. For a descending medium word at exponent level h the ordinary Rosser conditions test the prefix through position $j-1$ plus three times exponent j at even j for a lower word, odd j for an upper word. All prefixes with twice the next exponent follow, using $2t_1<h$ when necessary. A short source position, when used for an independent Siegel–Walfisz coefficient, is not multiplied by a marker mask.

**Pair lower bound.** On $x\le y$ a nonzero d requires $x+y<.291(194/197)<.28657$, hence $y<.172$. On a y cell $[i/10^5,(i+1)/10^5)$ choose $W_y=(49997+\lfloor i/2\rfloor)/10^5$. Then $h=W_y-y-x>.270$ and $h<.329$. The lower receipt is

$$
[P,D]\ \ge\ \xi\int_{a<x\le y<.172}
 d(x,y)\frac{2\log(h/a-1)}{xyh}\,dx\,dy+o(1).                         \tag{3}
$$

For clarity, use the ordinary **lower** Rosser medium support at the remaining level, taking upper endpoints for x and y on log-fine boxes. Now $2a<h$, so the even cubes give every squared prefix including the first. The larger mark is alone in the second modulus group, and the smaller fits in the larger of the other capacities since $W_y-y-2x>.13$. Here the short exponent of the prime expansion in RTN §3, $u\le1/3+.00000025$, is always below $W_y-y$. Thus the caps $u-10^{-6},y,W_y-u-y+10^{-6}$ before the small allowance work on the original moving shift, with precisely the increasing branch of the RTN single-marker bounds: the second and third walls of RTN (7), before losses below .00001, are at most .99994 and 1.99993, and the last follows from the second. The remaining two capacities sum to h and receive the descending word greedily. The two genuine marks exceed all remaining sieve primes; their true unit rates are $1/(p-1)$ and $1/(q-1)$ once each. The two true marks are in separate ordered log-fine intervals. If they share a relative $L^{-C}$ fine cell, discard the collar in the actual lower count and model; the inner reciprocal interval costs $O(L^{-C}+N^{-a})$ even by integer counting and the outer prime harmonic sum is bounded. This does not discard the whole diagonal square of the fixed numerical mesh. The small factor support and the order of limits for its two signs are as above; on these cells $2<h/a<3$. The one/two long cases are unchanged from RTN §3: proper powers are negligible and the entire modulus is below $N^{.61}$.

**Single upper bound.** For $y\in [i/10^5,(i+1)/10^5)$, $11500\le i<29100$, write $Y=(i+2)/10^5$ and

$$
\begin{aligned}
 D_0(y)&=10^{-5}\begin{cases}
 \min(49997+\lfloor i/2\rfloor,\ 89059-\lceil3(i+1)/2\rceil), & i<21400,\\
 \min(57080,83300-(i+2),\max(55500,44520+\lfloor i/2\rfloor)), & i\ge21400,
 \end{cases}\\
 K(y)&=\frac{(4Y-1)_+^3}{24Y^3(1-3Y)},\qquad
 C(t)=\int_0^{\max(t,0)}\frac{\log(1+s)}{2+s}\,ds .
 \end{aligned}
$$

Then

$$
[P,R_a\textstyle\sum g]\le \xi\int_a^b
 \frac{2g(y)(1+K(y))(1+C((D_0(y)-y)/a-3))}{y(D_0(y)-y)}\,dy+o(1).    \tag{4}
$$

Below .214 this is exactly RTN's single-mark schedule with $K=0$. For the remaining range use the [upper marked-distribution supplement](marked-distribution.md), which proves the required discrepancy by **adding** a nonnegative four-prime source of density at most K. The residual level is $D_0-y$, using the adverse end of the fine interval; the sieve argument is in $(2,4)$. The literal mark occurs once in the modulus, with local factor $1/(p-1)$; the remaining primes are smaller than that mark. The linear upper formula follows as in RTN §2. Both marker tests use nonnegative bounded angular weights. The model factors of the full singular series appear once, not a second time after the marker integral.

## 4. Reversing the discarded rows

Set $X=F_2+F_4+R_a(1_{\omega=7}+2\,1_{\omega=8})$. Write $d(Z)$ for the angular integral on the increasing simplex $\sum x_i=1$, with measure $dx_1\cdots dx_{k-1}/\prod_i x_i$, summing over the ranks of Z. We prove

$$
[P,X]\le \xi\cdot 3.4197\, d(X)+o(1).                    \tag{5}
$$

This step needs only these four fixed ranks, not a uniform estimate over increasing ranks.

**The upper stage.** Locally put $D_*=.585,\ b_*=.17001,\ B_*=.20372,\ z_*=19/96$. We use the adaptive ordinary upper words of [the roughness paper, Appendix A.1–A.5][QA], with their same discretionary odd stops, but starting at $b_*$ in place of $D_*/3$. This majorizes the indicator that the reflection has no prime with exponent at most $b_*$. At the level of the independent local model, the unpruned price per $\xi d(X)$ is at most

$$
\frac{2}{D_*}\left(1+\int_3^{D_*/b_*}\frac{\log(s-2)}{s-1}\,ds\right).    \tag{6}
$$

This is the ordinary upper-sieve formula in [QRC §4][QRC] for $3<D_*/b_*<4$, with the small-prime factor restored first. The extra cost of the stops remains at most

$$
.014152632+.000185211+.004050467+.002541074+.000119278.             \tag{7}
$$

Indeed all discretionary failures in Appendix A start with first position smaller than $b_*$; at or above $b_*$ the first two-bin completion always applies. Changing the upper endpoint therefore leaves these failures and all their smaller continuations unchanged, including both smaller primes used for the two-step model discount in Appendix A (4). No untested discrepancy estimate on the dropped words is invoked. The five upper numbers are those of [Appendix A.5][QA] and its [integer verifier][QAv].

**A lower subtraction.** The prime lies beyond $N^{z_*}$, so subtract actual rows with least prime q of exponent $b_*<y\le z_*$. The lower price per $\xi d(X)$ is

$$
L_*=\int_{b_*}^{z_*}\frac{2\log(h(y)/y-1)}{y h(y)}\,dy,\qquad
 h(y)=\min((1-y)/2,\ 57/64-5y/2).                                  \tag{8}
$$

For a proof, end first at $z_*-\epsilon$, for fixed $\epsilon>0$. On each small fixed interval ending at $y_+$, require the quotient after q to have least prime above $N^{y_+}$, so q is unique. Lower-sieve this quotient at level $t=h(y_+)-\eta>2y_+$, taking $\eta>0$ sufficiently small; $t/y_+<3$. The true repeated-root contact of q with the word forces a square, and its principal density is $1/\varphi(q^2)$, so it costs at most $N^{1-b_*+o(1)}$ on either side. Off N each literal q therefore contributes $1/(q-1)$, whence $dy/y$ by prime harmonic summation. The ordinary lower formula, followed by letting $\eta$, cell widths and $\epsilon$ tend to zero, gives (8). The lower subtraction uses disjoint true minima, not an arbitrary marked prime.

**Why the two transfers apply here.** Reverse the roles in the bracket so that the fixed, nonnegative angular weight X is the measured variable and the other variable is sifted. Use ordinary angular boxes and relative log-fine boxes exactly as in [Appendix A.6][QA], with three changes explained here. First, the physical interval is I, not an entire half; the two extra fixed interval endpoints impose the same product boundaries before applying discrepancy estimates. Thus its own PNT source size is $(\xi d(X)+o(1))N/L$, rather than multiplying an already proved half-interval inequality by $\xi$. The angles $\log_m p_i$ and $\nu p_i$ differ by $O(1/L)$ uniformly on I. Upper or lower step approximations are valid because the weights are bounded and their boundaries lie on finitely many affine faces. Each position has exponent at least .115 up to vanishing errors, so sorting ties, unit replacement and shared modulus primes have the same negligible costs as in RTN §3. The same separation works for 7 and 8 primes: the number of permutations and the divisor moments are fixed, and the long product has multiplicity bounded by the factorial of a fixed rank.

Second, in ranks 4, 7 and 8 the least prime itself supplies the short Siegel–Walfisz coefficient, of exponent $u\le .25+o(1)$. On $F_2$ open both genuine prime parents by [RTN §3][RTN] and [RTG §3][RTG]. Any short elementary position has exponent

$$
.000002\le u\le 1/3+.00000025 < .334.
$$

Where a short position is used, its first modulus capacity in the upper stage is $A_*=u-10^{-6}$. Appendix A states its application for a first prime of exponent at least .24, but the packing proof itself only requires

$$
0\le A_*\le D_*-B_*=.38128 .
$$

Indeed the full-bin case and the subset-gap argument in A.2 cover this whole interval; both end placements in A.3 cover the two intervals outside its central subset-gap range. The later tests use the same two-copy packing, with no new lower restriction on the first capacity. Here $A_*\ge10^{-6}$, $D_*-B_*-A_* > .04728$, and one may use the auxiliary level $10^{-9}$. For the other two capacities $Y_*,D_*-A_*-Y_*$ with $b_*\le Y_*\le B_*$, the two middle tests in [RTN (7)][RTN] before the auxiliary have left sides at most $.999992,\ 1.999911$ as in A.6. The last follows by $2(u+q_3-q_2)<1$. These are the actual slacks; a literal lower limit .24 on a measured position is not invoked for the new rows.

For the lower stage take capacities

$$
u-e,\qquad y_+,\qquad t-u+e,\qquad
        0<e\le\min(10^{-6},u/2,\eta/20).
$$

The last is positive because $h(y_+)\ge19/48$ and $u<.334$. Put q alone into group two, and split the ordinary lower word between the two remaining capacities by its squared prefixes. The middle tests are bounded by $2t+y_++2e\le1-2\eta+2e$ and $7/32+2t+5y_++e\le2-2\eta+e$; the last again follows. The small auxiliary level is chosen inside the slack at each fixed $\eta$. In both stages we use [Lichtman, Proposition 5.2][L] on separated coefficients and the actual residue N; all sieve signs and original unit tests persist until the measured product is recovered.

Third, in the absence of a short slot on $F_2$, the two prime parents have exponents in $[.49-o(1),.51+o(1)]$. After the order-three expansion all Möbius slots are then tiny and each parent has exactly one unrestricted long position. Proper powers are negligible as in RTN. Applying [the unit-principal two-interval completion, RGE §3][RGE] with the two smooth factors truncated at $N^{.002}$ costs at most

$$
N^{.00402+1.5(.5977)+o(1)}=o(H),
$$

since $\max_y(y+h(y))=.59765625$ and both transfers are below .5977 including the auxiliary and cell errors. No free third multiplier or mask is present.

Thus the cost of (6) plus (7) minus (8) is valid on the actual line. It is below 3.4197, as checked in §5. This proves (5).

## 5. Outward calculation

Use the [slim-criterion §2][SR] bound .044419 for the fourth-rank positive mass only, not its original distribution estimates. The relevant part of [its script][SRv] convolves the ordered bins of width $1/2000$ split at b, with the $1/4!$ factor and the three simplex slice multipliers $1,4,1$ divided by 6. The other mass is $d(F_2)=\log(51/49)<.040006$. For $k=7,8$ the ordered angular masses above a are at most

$$
\frac{(1-ka)^{k-1}}{(k-1)!\ k!\ a^{k-1}(1-(k-1)a)}
$$

by simplex volume and the minimum product at a vertex. The seventh plus twice the eighth is below .000022. This gives $d(X)<.084425+.000022$.

The [companion verifier](verify.js) uses only integer arithmetic. Run it with Node.js. In the rough price use the first 13 terms of $2\operatorname{atanh}((r-1)/(r+1))$ for $\log r$, $1\le r\le3/2$. The geometric tail is below one unit at scale $10^{17}$; adding 14 units covers the tail and term rounding. In (6) the integrand increases, so use right rectangles. In (8) the logarithm decreases, and the product of the right y endpoint and the left value of h bounds the denominator from above. The branches meet at $25/128$. The verifier adds the excess of (6) over $2/D_*$ and the five numbers (7) to the rounded-up leading constant, then subtracts (8). The excess, the lower integral and the total, at scale $10^{17}$, are

~~~text
12786905928905863  14809694183371292  341962419845534571
~~~

The remaining calculation uses scale $10^{18}$ and the unmarked lower $B_0$ in [RTN §4][RTN] with [its verifier][RTNv]. For (4) use right rectangles and the larger argument of C, which only needs arguments in $[0,1]$, and the smaller of the two endpoint values of $y(D_0-y)$ by concavity. The logarithm uses terms through degree 65 with argument at most $1/2$ in the atanh series, hence upper tail below one unit. In (3) a numerical cell has width $5/10^5$. In each such cell take the smaller total level from the left y endpoint **before** applying the lower proof; this is still on the increasing branch with ample room for both marks. Use the smaller values of d and the logarithm and the larger individual denominator factors. A same-cell pair receives half a square. The output in order is the upper single deduction, lower pair correction, upper discarded-row price and lower S:

~~~text
1677446999913002817  10519016175347327  288783405900000000  2911250389771619344
~~~

Inserting these into (2) proves (1) with no assumption on G. The finite calculation does not verify the cited distribution theorems, nor does it isolate the prime–prime contribution.

[RTN]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[RTNv]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/verify.py
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
[QAv]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/verify-angular-appendix.py
[SR]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/fixed-even-slim-richert-criterion.md
[SRv]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/scripts/check-fixed-even-slim-richert.mjs
[RTG]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-two-prime-giant-block/proof.md
[RGE]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-two-prime-giant-block/weak-root-distribution.md
[L]: https://arxiv.org/pdf/2309.08522

