# Two large primes without an intermediate prime, through exponent 0.2769

Use the same real target, input columns, full labels and iterated limits as [MD](primitive-middle-divisor.md). We also use [TL1](primitive-two-large-one-intermediate.md) for the scale changes and the two modulus slots that may be chosen from the ordered prime list. As throughout these estimates, it matters which variables can still carry a joint sign.

## 1. Scope and preliminary boundary

Consider the \((j,m)=(2,0)\) remainder in MD §7. Let \(h\le b\) denote the exponents of the two actual primes above \(N^{.066}\), and z the exponent of the product of all other primes of the original squarefree conductor k. Here b is a **real exponent**; we will not use that letter for HC's integer cofactor. Thus
\[
 h,b>\beta=1/6-20000\kappa,\quad 0\le z<\alpha=.1+20000\kappa,
 \qquad h+b+z=\tau=\nu k,\qquad |\tau-.5|<2\chi .
\]
We prove MD (1) and (2), at cost \(O_{\rm ls}(\eta^{.93})\), on the part
\[
                              b\le .2769 .                          \tag{1}
\]
In particular this is a bound in the \(\ell^1\) norm of the signed measurement on full labels, not an absolute sum over the whole conductor. Combined with the previous deletions, the possibilities in MD (15) are now
\[
            (1,0),\quad(1,1),\quad (2,0)\text{ with }b>.2769 .
\]
All are subject to the earlier size and angular tests. No sign is asserted for this complement. In particular (1) is a partial cut of the last shape, not its removal.

If \(h\ge .25-10^6\kappa\), both large prime exponents are in \(.25+O(\kappa)\), and \(z\le 2000001\kappa\). The two prime reciprocal costs \(O_{\rm ls}(\kappa)\) and the remaining Euler cost \(O_{\rm ls}((\kappa/\sigma)^6)\) give \(O_{\rm ls}(\eta^{.9916})\) by HC (7) and MD (3), exactly as in TI (1). Henceforth
\[
                              h<.25-10^6\kappa.                      \tag{2}
\]
We take \(\eta\) sufficiently small relative to every fixed decimal margin below. In particular \(100\chi<\varepsilon=\kappa/10^7\).

## 2. The two dispersion ranges we need

All estimates concern the original columns on \(N/L^8\le r\le N-N/L^8\), \(n=N-r\). Use the order-ten Heath–Brown opening, normalized elementary boxes, roughness replacements, unit projection and low modulus procedure of MD §§2–3. The giant estimate MD §4 deals with any elementary slot of exponent at least .48. The remaining work begins with \(q>B_*\) as in MD (7) after the low estimate. Then neither large prime can be in \(w_0=k/d\), since \(w_0<N^{2\chi}\). The final absolute walls below use the measured line **without** this projection or the preliminary sieve.

**Split estimate at a shorter U.** Use [CS (3)](composite-short-slots.md) as checked for the true shift in TL1 §2: modulus groups \(Q_0,R_0,S_0\), the last two rough and with separated weights; short rough Siegel–Walfisz sequence on the integer r of length U. We allow the whole usual CS range \(0<s_*=\log_X S_0\le .2528\), with
\[
       v=\log_X(UR_0),\qquad
       v+s_*\ge .5+\kappa/2,\qquad
       2v+s_*\le1-\kappa/2,\qquad
          |\log_X(Q_0R_0S_0)-.5|\le\varepsilon .                    \tag{3}
\]
We use \(X\) comparable with N up to fixed log factors as in TL1. For the portion below .22 the proof via [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) applies with its full internal supremum, including \(N<X^{1+\varepsilon}\); here the S slot always has exponent \(>.16\). For the other portion the checks in TL1 on \(U/Q_0\), the height cutoff and the actual shift still hold. The upper endpoint .2528 in CS follows from the last exponent in its §4.

We also use the following range with \(R_0\) the unit and \(S_0\) a **prime** slot:
\[
              .2526<s_*<.277,\qquad v+s_*\ge .5+\kappa/2,\qquad
                       v+4s_*\le 1.3846,\quad v\le .277 .                            \tag{4}
\]
Here and below keep the same modulus proximity in (3). This is a consequence of the proof of [H4+](hecke-exceptional-interpolation.md), not of simply increasing the upper endpoint in CS. We give the details of the margins:

1. The input in (4) has \(2v+s_*<.8311\). The first frequency cutoff is below one and the second obeys \(2F,2H'<S_0,\ FH'/S_0\ll X^{-.16}\) in H4+ §2. All sizes in its reduction through [Lichtman, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=11) allow the internal residue up to \(X^{1+\varepsilon}\), in particular N; the diagonal and zero ratios have exponents at most \(2v+s_*-1+O(\varepsilon)\) and \(2(v+s_*)-1.5+O(\varepsilon)\).
2. In H4+ §3 the length \(M\ll X^\varepsilon S_0\) still has square at most \(X^{2\varepsilon}\) times the level scale \(S_0^2\). Since \(s_*>.25>7/32\), the nonunit part of its (3) is still admissible with \(E(s_*)=0\); the opposite length \(D'\ll FH'S_0\) is strictly below the level. The exceptional step uses \(P=S_0^3\), with \(MP/(S_0^2+M)^2\ll X^\varepsilon\), on the **unweighted common interval** prior to any unit cut. Thus the hypothesis of [Lichtman (9.15)](https://arxiv.org/pdf/2309.08522#page=39) is unchanged. The Bessel scale still obeys \(Z_{\rm tr}^2\ll X/(|A|\rho_M\rho_{D'})\), with the same short-dyad absorption.
3. In H4+ (5) the multiplier \((1+3s_*)^2/(12s_*)\) is decreasing up to \(1/3\), so the exponent \(.115\) in the squared spectral bounds is still sufficient. The nonzero off-diagonal ratio is therefore
\[
                  \ll X^{(v+4s_*+.115-1.5)/2+20\varepsilon+o(1)}
                         \ll X^{-.0001}.
\]
The fixed constants do not change the small-parameter comparison in (3). We do not apply this argument at \(v=.5-s_*/2\) on the extended range.

**One smooth slot.** We also use the proof of [OSM](one-smooth-merged.md) as in TL1 §2 when the exponent T of a smooth slot and c of a separate odd slot satisfy, with the indicated margins on actual dyads,
\[
              .374<T<.481,\quad .11<c<.251,\quad
                         T+c>.5+10\kappa .                          \tag{5}
\]
To check the change in range, in the notation of MD §2.1 one now has \(B_1/K_1\ll N^{-.018},\ H_1/K_1\ll N^{-9\kappa}\). This suffices for both indices to be below the level separately, \(H_1<K_1\), and a power saving on the diagonal. The frequency-zero term has exponent \(<-.24\) before vanishing losses. The product bound and exact scale change at the true N are the same as in MD and TL1, while
\(1.5c-.5T-.25+(.25-c)_+<-.059\).
The separate odd slot is still Y-rough; remove its nonunits with N on the measured line **before** freeing the smooth slot, as in MD §5. In particular, the cutoff \(T\le .4\) in the literal OSM statement is not assumed to extend without checking this proof.

## 3. The actual angular holes on the r side

Set the following two real thresholds:
\[
 (A_0,B_0)=
  \begin{cases}
     (z+b/2,\ h),& b\le .2527,\\
     (z+h/2,\ h+z),& .2527<b\le .2769 .
  \end{cases}                                                        \tag{6}
\]
If an elementary subproduct of r has exponent u in either interval
\[
             [100\kappa,A_0-100\kappa],\qquad
             [B_0+100\kappa,.5-h/2-100\kappa],                       \tag{7}
\]
we apply one of the split estimates. We detail the coverage because a continuous variation of the product of the small primes is **not** available.

For nominal S exponent \(s_*\) and R exponent x, the open interval in (3), before taking margins, is
\[
                  .5-s_*-x < u < .5-s_*/2-x .
\]
Select x by the ordered prime list, with the changes of exponent below. In all rows use at least \(30\kappa\) inside the prescribed endpoints.
* If \(b\le .2527\), take \(s_*=b\). For the first interval take \(x=h+\) a prefix of the small part, and for the second take x equal just to such a prefix. The first family runs from nominal 0 to \(z+b/2\); the second runs from h to \(.5-b/2\). Complete the second at the top with \(s_*=h,x=0\), covering \(.5-h\) to \(.5-h/2\); here \(h-b/2>.03\).
* If \(b>.2527\), take \(s_*=h\). The same choices with a b prime instead of h in the first family give respectively 0 to \(z+h/2\), and b to \(.5-h/2\). To extend the latter at the bottom use (4) with the b prime alone as S and \(R_0=1\) in factor notation, on
\[
                 h+z+50\kappa\le u\le b+50\kappa .
\]
Here \(h+z=\tau-b\), \(v=u+o_\eta(\kappa)\), and
\(v+4s_*\le 5(.2769)+51\kappa<1.3846\).
Thus all of (4) has the required room. The interval has positive length since \(2b-\tau>.005\).

For the first two families in each case, take increasing prefixes of the primes above Z and through \(N^{.066}\) that divide d in MD (7), including the empty and entire prefixes. The maximum jump is .066, strictly below \(s_*/2-.01\), and the total exponent of the omitted list from k is at most \(2\chi+\rho R\). Rounding \(\tau\) to .5 contributes at most \(2\chi\) more. Thus the stated nominal intervals with the \(100\kappa\) margins really are covered by actual choices. One may equivalently use prefixes of the list on k before the projection and retain their intersection with d, losing the same negligible width. Use a fixed first permissible choice for each elementary box. Each filter after projection is a comparison on prime lists of the modulus at a fixed r representative, including the decision between eligible subproducts. The recovery of the complementary coefficient, the common Fourier costs for each joint threshold, the short Siegel–Walfisz check, and the full-label bound follow exactly as in TL1 §2. In particular no prime through Z is put in either separated rough group.

In the remaining boxes the total exponent of slots below \(100\kappa\) is \(<100\kappa\) by a first crossing into (7). Every other slot has exponent in one of
\[
      \mathsf C=(A_0-100\kappa,B_0+100\kappa),
                \qquad
      \mathsf D=(.5-h/2-100\kappa,.48)                               \tag{8}
\]
after the initial giant test. We record useful strict bounds on the two cases of (6):
\[
\begin{array}{c|c|c}
     &\mathsf C&\mathsf D\\ \hline
 b\le .2527 &(.124,.25-900000\kappa)&(.374,.48)\\
 b>.2527    &(.111,.2475)&(.374,.48).
\end{array}                                                         \tag{9}
\]
Indeed \(z+b/2\ge\tau/4+3z/4\); in the second case \(z+h/2=(\tau-b+z)/2\ge .11155-\chi\) and \(h+z=\tau-b<.2474\).

If there is a \(\mathsf D\) slot, there is also a \(\mathsf C\) slot: two \(\mathsf D\)'s alone are short of 1 even with the tiny slots, and three exceed 1. Apply (5) whenever one slot of each kind has sum \(\ge .5+1000\kappa\). The \(\mathsf D\) slot is free, and we choose this test before imposing any restriction on the internal prime factors of that slot. In the first case of (6), such a sum is automatic since
\[
              z+(b-h)/2=(\tau+z-2h)/2>900000\kappa .
\]
In the second case it is automatic if \(z>1300\kappa\).

## 4. Exact classification when (7) and (5) have failed

First suppose there is no \(\mathsf D\) slot. If every sum of two \(\mathsf C\) slots is at least \(B_0+100\kappa\), then every such sum exceeds \(.5-h/2-100\kappa>.375\), by absence of (7). This forces at most five slots, while four cannot reach 1 by (9). Hence there are exactly five. The first three in increasing order have exponent sum greater than \(.5625\) and at most .6. In particular the argument of TL1 §3 with \(k'=y_1+y_2,\ l'=y_3\) applies word for word: \(k'+4l'\le1+y_3\le1.25<1.27\), and the margin \(1-2u'+l'\) holds unless all five exponents lie in \(.2\pm120\kappa\).

We check carefully the alternative in which two slots have sum less than \(B_0+100\kappa\). It cannot occur for \(b\le .2527\): \(2z+b-h=\tau+z-2h>10^6\kappa\). For \(b>.2527\) it implies \(z<300\kappa\), and the two exponents are within \(300\kappa\) of \(h/2\), by (8). In this case
\[
                         .2230<h<.2475 .                             \tag{10}
\]
Add one of those two slots to any other \(\mathsf C\) slot. Its sum is at most \(1.5h+700\kappa<.5-h/2-100\kappa\) by (10). It must then be below \(B_0+100\kappa\) by (7). Thus **all** slots other than the tiny ones are within \(1000\kappa\) of \(h/2\). This is impossible: eight slots are too few, since \(4(.2475)<1\), and nine are too many, since \(4.5(.2230)>1\).

Now suppose \(\mathsf D\) is present. From §3 we have \(b>.2527,\ z\le1300\kappa\), so (10) applies again. Every cross-sum of a \(\mathsf C\) and a \(\mathsf D\) slot is below \(.5+1000\kappa\). The lower endpoints in (8) imply that every \(\mathsf C\) slot is within \(1200\kappa\) of \(h/2\), and every \(\mathsf D\) slot within \(1200\kappa\) of \(.5-h/2\). If the numbers of the two kinds are c and d, then \(d=1\) or 2, and
\[
                   (c-d)h=2-d+O(\kappa).
\]
The constant is absolute. For \(d=1\), (10) excludes every integer \(c-1\), since four times .2475 is below 1 and five times .2230 is above 1. For \(d=2\) we must have \(c=2\), with the two \(\mathsf C\) exponents denoted \(x_1,x_2\) and the two \(\mathsf D\) exponents \(y_1,y_2\). In particular
\[
                |x_1-x_2|\le2400\kappa,\qquad
                   |x_1+y_1-.5|\le2400\kappa .                      \tag{11}
\]
These are two independent walls **after dropping h**. A single near-equality between a slot and a multiple of the varying h would not give two independent savings.

## 5. The two actual wall estimates

On each remaining family, first dispose of any elementary r slot whose entire product of factors through \(N^{.001}\) exceeds \(N^{300\kappa}\). Its first crossing, taken as in TL1 §3, gives an r subproduct of exponent between \(300\kappa\) and \(.001+300\kappa\), well inside the first interval of (7). Use the same prime-list refinement and split estimates; no smooth-slot condition remains.

For the five-slot wall use TL1 §4. The only change is that the complete small part \(k_0\) of k through \(N^{.066}\) has exponent \(z<.101\) in place of .035. The fifth large rough part has exponent \(>.19\), so the true progression after fixing \(v\mid k_0\) still has length at least \(N^{.08}\). The Euler cost is still \(O_{\rm ls}((\rho/\sigma)^6\rho^{-2})\), using primes up to \(N^{.066}\) in the second product. The four independent costs \(O_{\rm ls}(\kappa)\) give the same \(O_{\rm ls}(\eta^{.9384})\) estimate.

For (11) we have \(z\le1300\kappa\). On the actual integer line take all small parts of r through \(N^{.001}\) at reciprocal cost \(O_{\rm ls}((\kappa/\sigma)^{60})\). Use the large rough part of \(y_2\) in the congruence \(v\mid N-r\) for \(v\mid k_0\) as in MD (12). Here \(k_0\le N^{1300\kappa}\) and that large part has exponent \(>.36\). After this count, hold the large part of \(x_1\) fixed; the large parts of \(x_2,y_1\) lie in **separate** intervals of width \(O(\kappa)\) by (11), each above exponent .1. They cost \(O_{\rm ls}(\kappa)\) each in the remaining reciprocal sums. The two other large primes of k are harmless at each fixed row by the upper kernel product in MD §6. The small conductor part has the same \(O_{\rm ls}((\kappa/\sigma)^6)\) Euler bound there, with \(1300\kappa\) in place of \(1000\kappa\). Including the full-label bound, the normalized result is
\[
         \ll_{\rm ls}\frac{\rho}{\sigma}\frac{\kappa^2}{\sigma}
                           (\kappa/\sigma)^{66}
                     \ll\eta^{.9374}.
\]
Both wall estimates use the absolute, bounded combinatorial multiplicities of the original opening, including the nonnegative partitions reassembled before counting, not the number of prime meshes. This completes (1). In the largest-prime range \(b>.2769\) the use of (4) all the way to \(v=b+50\kappa\) has not been justified here; the proof does not erase that complementary range.
