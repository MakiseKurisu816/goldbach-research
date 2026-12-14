# The outside two-prime part of the true primitive band

This note continues [MD](primitive-middle-divisor.md) and [the centre calculation](primitive-two-large-centre.md), denoted TC here. We use [TL1](primitive-two-large-one-intermediate.md), [TPR](trilinear-pair-retention.md) and the new [TRP](trilinear-ramified-pair.md) at the actual shift. The result is a signed estimate with all integer labels, not an estimate for the sum of absolute values over k.

## 1. Domain, normalization and conventions

Use the original quantities and limits of MD, including the signed coefficients of MD (3), both prime columns, the lower reflected triple column and the original \(N\). In MD §7 notation select precisely
\[
       (j,m)=(2,0),\qquad b>.2769,                                  \tag{1}
\]
where \(h\le b\) are the two **prime exponents** of the squarefree conductor k above \(N^{.066}\); z is the exponent of the product of its other primes. Thus
\[
   h>1/6-20000\kappa,\quad h+b+z=\tau,\quad |\tau-.5|\le 2\chi,
       \qquad h<.2231+2\chi,\quad z<.057,\quad b<.3334 .
\]
As in TC we prove MD (1) and (2) at cost \(O_{\rm ls}(\eta^{.93})\) on (1). The consequence of this and TC, [TI](primitive-two-intermediates.md) and TL1 is that the only shapes in MD (15) still required are
\[
                     (1,0),\qquad (1,1).                           \tag{2}
\]
This classification is on the conductor, not on the other integer. No estimate of the sign in (2) is claimed.

Use \(\kappa=\eta^{.9986}\), taking \(\eta\) sufficiently small and then N sufficiently large at the fixed parameters. In particular \(100\chi<\kappa/10^9\) may be imposed. All comparisons between slot sizes refer to the unaltered rough opening and the normalized representatives of MD §2.2 (sum exactly one). We write \(a\doteq b'\) for \(a=b'+O(\kappa)\), and \(a\lesssim b'\) for \(a\le b'+O(\kappa)\). Here and below the constants are absolute, including those in deductions with this notation. These conventions describe conclusions of failed tests, not relaxed inputs to distribution theorems. One can implement the proof by scanning all eligible subsets or ordered tuples with the indicated fixed strict margins; there are at most 60 elementary positions. All approximate equalities used in the final exceptional families come from finitely many affine inequalities, addition and division by fixed nonzero rational numbers. In particular an assertion of the form “either a test with a fixed multiple of \(\kappa\) as slack applies, or these walls hold” is an ordinary finite dichotomy with fixed absolute widths.

We use a preliminary deletion depending only on k:
\[
      z\doteq 0,\qquad h\doteq h_0
           \quad\text{for one of a fixed finite list of rationals }h_0 .
                                                                    \tag{3}
\]
Any fixed widths in (3) are permitted. Both h and b now lie in fixed intervals of width \(O(\kappa)\), and the rest of k has size \(N^{O(\kappa)}\). By HC (7) and MD (3), exactly as TC §1, the cost is
\[
        O_{\rm ls}\left(\frac{\rho}{\sigma}
                             \frac{\kappa^2}{\sigma}(\kappa/\sigma)^6\right)
                  =O_{\rm ls}(\eta^{.9916}).
\]
We specify the occurrences of (3) below. Take the union of these finitely many projections and delete that **whole k part first**, not a restriction of this estimate to selected Heath-Brown boxes. For example \(b\doteq 1/3\), or \(b\ge 1/3\), already implies (3) with \(h_0=1/6\). In inequalities with fixed slack we may therefore exclude that edge by any required fixed multiple of \(\kappa\).

## 2. Available estimates on the same boxes

First use the smooth giant test of MD §4 to take every slot below .48. The following are subsequent **alternative** signed tests; use only the first successful one, retaining the earlier failures on the frozen boxes.

**(a) Short factor of the conductor.** Put
\[
       A=z+h/2,\qquad T_*=\max(.5-h/2,1-3h).
\]
The CS estimate of TL1 §2 with short modulus slot of exponent h removes any subproduct of the measured r slots with exponent in
\[
     [100\kappa,A-100\kappa]\quad\text{or}\quad
                       [b+100\kappa,.5-h/2-100\kappa].               \tag{4}
\]
Indeed the auxiliary exponent is the b prime plus a prefix of the small primes in the first family and just such a prefix in the second. Their available intervals have endpoints \(.5-h-x,\ .5-h/2-x\) for auxiliary exponent x. As in TC §3 each jump is at most .066, strictly smaller than \(h/2-.01\). Use only primes above Z in the auxiliary group. After intersecting with the actual projected divisor the lost exponent together with the omitted label part is at most \(2\chi+\rho R\); in particular the b prime and the h prime both remain. These inequalities have the same slack as in TC.

In the second interval one may replace the upper endpoint by \(T_*-1000\kappa\), up to the earlier cutoff .48. For the additional part use ADL in MD §2.1 at \(s_*=h\) with \(u\ge .5-h/2-100\kappa,\ u<.48\) and \(u\le1-3h-1000\kappa\). For \(h\ge1/6\) the two terms in its exponent are \(2.5h-.5\) and \(u+3h-1\); both are \(\le-800\kappa\) since this extra interval requires \(.5-2.5h\ge900\kappa\). For \(h<1/6\) the terms \(h-.25,\ u+1.5h-.75\) are both below \(-.019\). Also \(u+h>.5+.08\), \(u<.48\). The sole separated factor in this extra use is the h prime.

The total exponent of all elementary slots below \(100\kappa\) is now \(<100\kappa\), by a first crossing of (4). Call them the tiny slots. All other slots are either
\[
  \begin{array}{ll}
   \text{ordinary:}& z+h/2-100\kappa< x < b+100\kappa,\\
   \text{high:}& T_*-1000\kappa < y < .48 .
  \end{array}                                                       \tag{5}
\]
In particular each non-tiny slot is above \(.083+z\), and the high slots are above .38844. **Any subproduct** of exponent strictly above \(b+100\kappa\) has exponent at least \(T_*-1000\kappa\), if the latter threshold is below .48. If \(T_*\ge.48\), the same implication still holds through \(T_*-1000\kappa\) for a subproduct bounded away from .5 by the required margin in ADL: more precisely we may use the threshold
\[
                 T=\min(T_*,.5-2000\kappa).
\]
In the added range \(u\le .5-2000\kappa\) the same proof works: when \(h<1/6\) use \(u+1.5h-.75\le-2000\kappa\), not the constant \(-.019\). This gives the consequence used below:
\[
 \text{for every subproduct exponent }v,\qquad
              v\lesssim b\quad\text{or}\quad v\gtrsim T_* .          \tag{6}
\]
Indeed \(T_*\le .5+60000\kappa\). The fixed lower bound .38844 for the latter alternative holds for sufficiently small parameters.

**(b) Near a half.** Any subproduct of exponent \(\doteq .5\) forces \(z\doteq0\) on the remaining boxes. If not, use [Maynard III, Proposition 5.3](https://arxiv.org/pdf/2006.08250#page=9) exactly as in MD §5 step 6, with the full small part of k as chosen divisor, intersected with the projected d. It loses at most \(2\chi\) in exponent, so the second modulus has size exponent \(v=z+O(\chi)+o_\eta(1)\). The conditions there are satisfied for z greater than a sufficiently large fixed multiple of the given near-half width plus \(\kappa\), since \(3.5+5z<3.79\). Take N at both levels of the nested supremum. Equivalently, one can test all subsets with \(|u-.5|\le z/2-100\kappa\) first.

**(c) One free slot.** Use the one-smooth argument whenever a free elementary slot of exponent t and an ordinary slot of exponent c satisfy
\[
   .25+100\kappa\le t<.48,\quad .083<c<.334,\quad
      t+c\ge.5+100\kappa,\qquad 3c\le .5+t-100\kappa .               \tag{7}
\]
Here the final c range is slightly wider than TC's stated use. Directly in the proof, \(B_1/K_1\ll N^{-.019}\), \(H_1/K_1\ll N^{-90\kappa}\), the Ramanujan exponent \(.5-2t\) is at most \(-200\kappa\), and the product of the two frequency lengths divided by the level has exponent \(o(\kappa)\) as small as desired relative to \(\kappa\). The direct exponent is
\[
  1.5c-.5t-.25+(.25-c)_+
        \le\begin{cases}-.5(t-.25)&c\le.25,\\-50\kappa&c>.25.\end{cases}
\]
The remaining group has exponent \(>.18\). Thus the argument of MD §2.1 with the actual N, TC §2 and its partial summation works unchanged. Here and throughout, the frees are the original smooth positions of the elementary opening. The smooth one is freed by MD §3.1 **only after** the selection on representatives; the other is kept rough, odd and coprime to N as in MD §5. Every slot above .25 is free since the truncated positions are below .102.

**(d) Three free slots.** For three such positions use [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10) whenever the sum of all other exponents is below
\[
                       (.5-h)/2-10^5\kappa .                         \tag{8}
\]
Indeed choose the h prime for R and the remaining modulus for Q, so the two upper bounds in exponents, apart from the negligible shifts, are \(h,\ (.5-h)/2\). The difference \((.5-h)/2-h\le30000\kappa\) is allowed for in (8). The three smooth positions, the sieve divisors in the remaining group and the actual progression \(N\bmod q\) are as in MD §5.

**(e) Two measured groups.** We also have TPR and TRP. If a subset has mass \(.5+d\) and one subcollection has mass l, TPR applies for
\[
   \min\{d,.112-d,l-2d,25/32-d-3l\}\ge100\kappa.                     \tag{9}
\]
In using this test both pieces have to be nonempty; the instances below have \(l>.083\) and the other piece has mass \(>.27\). For TRP take the smaller of two disjoint nonempty groups as the l group, their sum denoted by u. Besides \(.18\le l\le.31,\ .5<u\le.60\), we use strict margins in
\[
              3u-1.5< l,\qquad
              2.5u+l+(.25-l)_+<1.75.                                \tag{10}
\]
For instance take \(100\kappa\) slack on the lower endpoint of u and in the two inequalities. The middle inequality of TRP (1) is automatic as checked there since l is the smaller group. The remaining lower bound on both groups follows from \(3u-1.5>2u-1\). In our uses u will be bounded away from .60 and l from .18,.31, by fixed margins. All tests are on actual groups, not artificial divisors of a projected modulus.

For the analytic interfaces use the scale checks of TL1 §2 and MD §§2–3. In particular the test in (10) takes \(X=UV\) with the two group product on U and its complement on V, so \(N/(\log N)^{12}\le X\le10N\) by the original intervals and a bounded subdivision. Both short components are kept coprime to N by deleting \((r,N)>1\) on the original measured line before any replacements, at negligible cost as in MD §5. These components consist of Y-rough factors, bounded in multiplicity at fixed \(\eta\); their sequences are bounded and supported above \(X^{\sigma/2}\) in least prime. For their grouped Siegel--Walfisz condition use MD §2.2: in the fixed prime-list refinement one prime can carry the distribution uniformly with the auxiliary coprimality, with the other factors fixed. Signs and any rotations not required in that refinement are not put on the short coefficient. The steps freeing a smooth position in (c),(d) do **not** occur on branches treated by (9),(10). Use the smaller slack \(\lambda=\kappa\) and exponent tolerance \(\epsilon=\kappa/10^7\) in TRP; the exponent of the true projected modulus differs from .5 by \(O(\chi)+o_\eta(1)\). Tests for (9) have the same slack and the two factors required there are rough.

All decisions can be made at fixed elementary representatives, including the decisions on the r side of joint comparisons. The remaining k conditions are a bounded list at fixed \(\eta\) of log-linear tests on prime lists, including the first successful choice. When separated modulus coefficients are needed in (a), the factors through Z and the entire label-dependent weight are recovered from the remaining modulus group and the lost w as in MD §3.2; neither selected group contains a prime through Z. The label sum and the Dickman comparison use the same common Fourier factoring there. In (b)–(e) the modulus bounds are absolute or use the indicated nested supremum. All logarithmic box costs are at fixed \(\eta\) against the logarithmic discrepancy savings. In particular these selections are not charged as independent estimates for arbitrarily restricted pieces of a previously removed signed sum.

## 3. Reduction to two or four walls

Here is the criterion used to finish exceptional boxes. The non-tiny exponents, denoted collectively by \(x_i\), sum to \(1+O(\kappa)\). It is sufficient to have either

* \(z\doteq0\) and **two** independent width-\(O(\kappa)\) constraints, or
* **four** independent width-\(O(\kappa)\) constraints without the z condition.

The constraints used in this criterion involve **only r exponents** after eliminating h and b. They hold in a finite union of affine systems with fixed rational coefficients; the nonzero inverses needed below are bounded independently of \(\eta\). The indicated number of different coordinates can each be put in an interval of length \(O(\kappa)\) once the other coordinates are given, with at least one non-tiny slot left **out** of these equations. This last slot will be used for the actual congruence. In particular the sum of all coordinates is not itself credited as a wall. The arithmetic proof of this criterion is given in §7.

Suppose first there is a high slot y. There must be at least one ordinary slot: two high ones alone with tiny slots cannot reach 1, and three exceed 1. For any ordinary x, failure of (7) gives one of the following:
\[
 \begin{array}{ll}
  x\le .25:& x\doteq h/2,\quad y\doteq .5-h/2,\quad z\doteq0,\\
  x>.25:& x\doteq .5-h,\quad y\doteq1-3h,\quad z\doteq0 .
 \end{array}                                                        \tag{11}
\]
For the first line the upper test \(3x<.5+y\) has constant slack, so \(x+y\lesssim .5\); now use (5). For the second line the lower test has constant slack, hence \(3x\gtrsim .5+y\ge1.5-3h-O(\kappa)\), whereas \(x\lesssim b\doteq.5-h-z\). This proves (11) simultaneously for all such pairs.

With at least four non-tiny slots, leave any one high slot for the congruence. Of the others choose one ordinary x, which determines h to \(O(\kappa)\) by (11); at least two other positions are now in intervals of that width. This gives two walls. With exactly three non-tiny slots there is a nonconstant affine equation for h from their total. Indeed with one high slot the possible slopes of the ordinary slots are \(1/2,-1\), and that of the high slot is \(-1/2\) in the first line or \(-3\) in the second. For two ordinary slots of the first kind the total slope is \(1/2\), and in the other cases the presence of the second kind makes the total slope strictly negative. With two high slots and one ordinary it is always negative. This gives (3), with a finite rational list. There cannot be fewer slots since an ordinary and a high alone have total below .814. This disposes of all high slots.

## 4. Four ordinary positions

At least four ordinary slots are now needed, since three times b can approach 1 only in (3). Consider exactly four, with exponents
\[
                          a\le x\le y\le w .
\]
If \(x\le .25\) we have \(x+w\lesssim .5\), since otherwise \(w>.25+100\kappa\) and (7) applies with \(c=x\). The complementary sum \(a+y\) is therefore at least \(.5-O(\kappa)\), while \(a+y\le x+w\). Thus \(a\doteq x,\ x+w\doteq .5,\ y\doteq w\). Test (b) forces \(z\doteq0\), and \(a\doteq x,\ x+w\doteq .5\) give two walls leaving y out.

If \(x>.25\), first use (8) on \(x,y,w\) whenever possible. Otherwise \(a\gtrsim(.5-h)/2>.1384\) for sufficiently small parameters, and
\[
                x\le (1-a)/3,\qquad u=x+y\le 2(1-a)/3<.5745.
\]
Whenever \(u\ge .5+100\kappa\) take \(l=x\) in (10). Then \(3u-1.5<.224\), \(2.5u+l\le2(1-a)<1.724\), with \(l<.288\). If \(u<.5+100\kappa\), then \(x,y\doteq .25\); (7) with \(c=x,\ t=w\) works unless \(w\doteq .25\) as well. This leaves the same two walls and small z as before.

## 5. At least five ordinary positions: the large steps

Call an ordinary position **bulky** if its exponent exceeds \(p_0=.2232\); write \(j_0\) for the number of such positions. The rest will be called steps. The choice is strict on purpose:
\[
         3.5p_0=.7812<25/32,\qquad
                     (1-p_0)/2=.3884<.38844.                       \tag{12}
\]
There are at most four bulky positions. If there are three or four, let x be the smallest step, and \(y_1\le y_2\le\cdots\) the bulky exponents. A step always exists. With three bulky positions there are at least two steps, so \(2x+3y_1\le1\), giving \(x+y_1\le(1-y_1)/2<.3884\). With four, \(x+y_1\le1-3y_1<.331\). Consequently \(x+y_1\lesssim b\) by (6). For **every** bulky position,
\[
             x+y_i\lesssim 2b-y_1\le1-2h-y_1+O(\kappa)
                               <1-3h-.00009 ,
\]
since \(h<.2231+2\chi\). Again (6) gives \(x+y_i\lesssim b\), and hence \(y_i\lesssim .5-1.5h-2z\). On the other hand every sum of two bulky positions exceeds .4464, hence exceeds b by a fixed amount and is at least \(1-3h-O(\kappa)\) by (6). The two bounds force
\[
          z\doteq0,\qquad x\doteq h/2,\qquad y_i\doteq .5-1.5h .
\]
This yields two walls \(y_1+3x\doteq .5,\ y_2+3x\doteq .5\) without using \(y_3\).

## 6. At least five ordinary positions: the midpoint argument

There remain \(j_0\in\{0,1,2\}\) bulky positions and \(s\ge5-j_0\) steps \(x_1\le\cdots\le x_s\) in \((.083,p_0]\). Fix a base made up of no slot when \(j_0=0\), the bulky slot when \(j_0=1\), or the **smaller** bulky slot when \(j_0=2\). Keep the other bulky slot, if present, on the complement. The tiny slots may all stay in the complement. The base has size below .334 and adding all steps gives size above .665. A subset consisting of the base and some steps will be called anchored. Any anchored subset of size \(\doteq .5\) has at least one step on either side.

Here is a precise crossing rule. Adding a step x to a subset of exponent q crosses a half if \(q<.5<q+x\). If both distances to the half are at least \(100\kappa\), the two sums \(q+x\) and \(1-q\) both contain x on their respective sides. The smaller excess d satisfies \(100\kappa\le d\le x/2\le.1116\), \(d+3x\le.7812\). Thus (9) with \(l=x\) applies unless
\[
                           q+x/2\doteq .5 .                         \tag{13}
\]
For example the error in (13) may be taken at most \(50\kappa\) if the test fails. The complement is literal on the original positions; throwing away a small slot in constructing the complement is not necessary.

If there is an anchored subset of exponent within \(10^4\kappa\) of .5, then \(z\doteq0\) by (b). Compare any step x on this side and any step y on the other. If \(y>x+3\cdot10^4\kappa\), remove x and add y: this crosses the half with both required endpoint distances. By (13), \(y\doteq 2x\). If x is larger by this amount apply the same argument on the complement. Otherwise \(y\doteq x\). Hence, holding any step fixed, all the others are in a finite union of intervals of width \(O(\kappa)\) at ratios among
\[
                         1/4,\quad 1/2,\quad1,\quad2,\quad4 .
\]
Indeed each same-side comparison uses just one intermediate step on the other side. With a bulky position use it for the congruence and keep two of these step walls. Without a bulky position there are at least five steps, so two walls can still be kept after leaving one step out. This argument also applies to any other fixed-multiple near-half width, with the obvious change in the comparison margin.

Suppose now that there is no such nearby anchored subset. Add the steps in increasing order up to the first crossing, by x say. If the terminal sum is q, (13) gives \(q\doteq .5+x/2\). All earlier steps y satisfy \(y\doteq x\): if \(q-y<.5\), crossing by y to q proves it. If \(q-y>.5\), crossing by x instead from \(q-x-y\) to \(q-y\) would imply \(y\doteq0\), impossible. For later steps \(y\ge x\), cross by y from \(q-x\) to see \(y\doteq x\). All uses of the rule are on anchored subsets or their complements, so the endpoint distances are available. This proves that **all steps have exponent \(x+O(\kappa)\)**.

When \(j_0=0\), the total then fixes \(x\doteq1/s\), giving four walls and one unused position. When \(j_0>0,\ s\ge5\), keep one bulky position out and use any four step comparisons to one fixed step. The remaining cases are as follows.

* \(j_0=1,\ s=4\). With y the bulky exponent, \(2x\doteq(1-y)/2<.3884\) up to \(O(\kappa)\). Thus \(2x\lesssim b\) by (6), giving \(1\doteq 4x+y\lesssim 3b\). This implies (3).
* \(j_0=2,\ s=4\). Write \(y_1\le y_2\) for the two bulky exponents and \(d=y_2-y_1<.1102\). Then \(y_1+2x\doteq .5-d/2\), \(y_1+3x\doteq .5+x-d/2\); the latter exceeds .5 by a fixed amount. If \(d\doteq0\), an anchored subset is within \(O(\kappa)\) of .5, so use (b) and the already available step walls. Otherwise the step between those two sums crosses and (13) gives \(d\doteq x\). Hence \(y_2\doteq .5-1.5x\), which forces \(x\gtrsim(.5-b)/1.5>.111\), impossible.
* \(j_0=2,\ s=3\). The same d now satisfies \(1/9-O(\kappa)\le x\le (1-2p_0)/3+O(\kappa)<.185\). In fact \(1-3x\doteq y_1+y_2\lesssim 2b\). We have \(y_1+x\doteq .5-(x+d)/2\) and \(y_1+2x\doteq .5+(x-d)/2\), so the crossing is strict with fixed margins. Thus \(d\doteq0\) by (13), and \(y_1,y_2\doteq .5-1.5x\). As \(2x<.37\), (6) gives \(2x\lesssim b\). We may take \(x<1/6\) with any needed fixed multiple of \(\kappa\) to spare, since otherwise (3) applies. Use (10) on one bulky slot and two steps grouped together:
\[
                u\doteq .5+x/2,\qquad l\doteq \min(2x,.5-1.5x).
\]
Here \(u<.584,\ .22<l<.287\). The first margin in (10) is positive with the required slack by \(1.5x<2x\) and \(3x<.5\). For the second, if \(l\le.25\) it suffices that \(u<.60\). Otherwise its left side is \(\lesssim 1.25+1.25x+.5-1.5x=1.75-.25x\). Both groups have the coprimality, roughness and grouped Siegel--Walfisz checks of §2(e).

This completes the finite geometric classification. The fractions here do not describe independent random prime sizes. They are necessary conditions on the actual remaining boxes.

## 7. Costs on actual integers

We justify §3's criterion with the original squarefreeness, kernel and label weights, before expanding the projection. As in TC §5, take the entire part \(b_i\) through \(N^{.001}\) of each elementary position of r. Whenever this part exceeds \(N^{300\kappa}\), apply the first-crossing test from that section inside the position. The subproduct has exponent in \([300\kappa,.001+300\kappa]\), strictly inside (4). No free-position hypothesis is used after this refinement. What remains has at most 60 such parts, all at most \(N^{300\kappa}\), with combined upper reciprocal cost \(O_{\rm ls}((\kappa/\sigma)^{60})\). This count is from the original ordered positions; the 60 stands for the maximum number before allowing empty ones, not the number of prime factors after mesh refinement.

For each remaining position write its integer as \(b_i w_i\), with \(P^-w_i>N^{.001}\). All non-tiny positions have \(\nu w_i>.082+z\) eventually. Terms where a tiny position has a nontrivial \(w_i\) are impossible. In each of the finitely many wall descriptions, use the unused position for MD §6's true count: with all other factors fixed and \(r=g w_i\), sum over \(w_i\) satisfying \(v\mid N-r\), \(v\mid k_0\), where \(k_0\) is the complete part of k through \(N^{.066}\). We have \((g,v)=1\) on these terms since \((N,v)=1\); the available length \(N/(gv)\) is at least \(N^{.08}\) since \(r\in J\) and \(v\le k_0=N^z\). Thus the same two-root upper bound is \(O(H/(\sigma gv))\) at fixed g,v, including \(v=1\). In taking this upper bound the discarded prime restrictions on a position are relaxed only to a count of integers rough through \(N^{.001}\), with the opposite integer still rough through Y. The full label coefficient may first be bounded by MD (3), including \(3^{\omega(a)}\) on primes through Z and \(\rho/\sigma\) outside. The two large primes of k may be summed at each actual row at bounded absolute cost by MD §6. If a relaxed count no longer imposes the original z restriction on the unused position, keep \(w_i>N^{.082}k_0\) as a necessary lower bound when deciding whether the length is sufficient. No coefficient has been reinserted as though the large primes were independent of r.

At the other positions the exponents of \(b_i\) can be translated into the widths. For each of the two or four selected coordinates, the genuine \(w_i\) is confined to an interval of exponent length \(O(\kappa)\), once the free coordinates are held fixed. Above exponent .082 the \(N^{.001}\)-rough harmonic sum in any such interval is \(O_{\rm ls}(\kappa)\) by dyadic rough counting, uniformly in the endpoint. The remaining such harmonic sums are bounded. The original coefficients and any boundedly many combinatorial choices are paid before box counting, exactly as in TC. In the cases of (11) the ordinary coordinate held fixed may itself determine the two windows, so there is no sum over h boxes.

Finally MD (12)–(14) give the small-conductor reciprocal cost \(O_{\rm ls}((\kappa/\sigma)^6)\) with \(z\doteq0\); without this restriction it is \(O_{\rm ls}((\rho/\sigma)^6\rho^{-2})\), with the second product extended to \(N^{.066}\) as in TC §5. Thus the two alternatives of §3 cost respectively
\[
 \begin{split}
    &O_{\rm ls}\left((\kappa/\sigma)^{60}
              \frac{\rho}{\sigma}\frac{\kappa^2}{\sigma}
                                  (\kappa/\sigma)^6\right)
                                              =O_{\rm ls}(\eta^{.9374}),\\
    &O_{\rm ls}\left((\kappa/\sigma)^{60}
              \frac{\rho}{\sigma}\frac{\kappa^4}{\sigma}
                          (\rho/\sigma)^6\rho^{-2}\right)
                                              =O_{\rm ls}(\eta^{.9384}).
 \end{split}
\]
We used \(N\to\infty\) first at fixed parameters. The two wall alternatives are upper bounds on what remains after the disjoint signed tests, not two independent credits against any previously paid term. This proves the asserted cut on (1), leaving (2) within the actual previous restrictions.
