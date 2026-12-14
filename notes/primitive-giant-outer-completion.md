# Completing the one-giant primitive band above the small-cofactor cutoff

We give a signed reduction to a *specific* three-position estimate, [PGF](primitive-giant-fold.md). The wall estimate we use is [GW](primitive-giant-two-walls.md); both are inputs rather than consequences of this note. This is about the two measurements in [MD (1)–(2)](primitive-middle-divisor.md) on a different prescribed domain of conductors, not about an arbitrary weighting of their prime factors.

## 1. Exact domain

Use MD's notation including \(N,r,n=N-r,\nu=\log_N,H,B,\sigma,\rho,\kappa=\eta^{.9986},\chi=o(\kappa),\alpha=.1+20000\kappa\) and conductor set \(\mathcal K\). As always the coefficients before projection retain the actual \(\mu^2(n)1_{P^-n>Y}\), \(Y=N^\sigma\), and the actual column on r, either of the two prime halves or the specified lower triple. Consider
\[
    k=p_* h\in\mathcal K,\qquad p_* \text{ prime},\qquad
           10^5\kappa<\nu h<\alpha .                              \tag{1}
\]
There is just one such \(p_*\), of exponent above .399. We prove that both MD measurements restricted to (1), with absolute values in exactly the positions indicated there, are
\[
                             O_{\rm ls}(\eta^{.043}).                \tag{2}
\]
In MD (15) this accounts for the whole \((1,1)\) and the indicated part of \((1,0)\), since h has at most one prime factor above \(N^{.066}\). Conversely all divisors of h are below the forbidden interval and those involving \(p_*\) are above it. A possible prior pair deletion can be restored at rapid cost by [PC (2)](primitive-split-deletion.md) **before** opening the measured weight. We do not carry a pair mask into GW.

First take out all k with some prime in h of exponent \(>.1-10^4\kappa\). Its exponent and that of \(p_*\) are within \(O(\kappa)\) of .1 and .4, and the rest of k has exponent below \(30000\kappa\). At the original unopened column, HC (7) and MD (3) give cost
\[
 \ll_{\rm ls} \frac{\rho}{\sigma}
                     \frac{\kappa^2}{\sigma}(\kappa/\sigma)^6
                      = O_{\rm ls}(\eta^{.9916}).                    \tag{3}
\]
Indeed each of the two prime intervals has harmonic mass \(O_{\rm ls}(\kappa)\), and the small part, including the label multiplicity, costs the product of \(1+6/p\) through \(N^{30000\kappa}\) above Y. In particular the remaining **whole** k condition is GW (1) with \(u_*=.1-10^4\kappa\), not a restriction on the locations of selected divisor hits on n.

Every remaining h has a divisor of exponent in
\[
                         [5000\kappa,.1-5000\kappa] .                 \tag{4}
\]
Take successive prime factors through the first crossing of the lower end; the largest allowed jump proves the upper bound. This simple fact is used only to treat the near-half case, not to define a new unconditional cancellation for arbitrary conductors.

## 2. Tests available on the original elementary positions

Use the order-ten opening and representatives of MD §2.2. All exponents used for the geometry are on the measured r side, normalized to sum to 1 on the representatives. In particular the tests in this section classify **boxes on r alone**, with a fixed deterministic order to resolve all opportunities. Use the first applicable alternative as specified below. Except at the initial projection (3), we never infer that an estimate on a signed sector bounds arbitrary restrictions of it.

* Apply the smooth giant estimate of MD §4 if any elementary position has exponent \(\ge.48\). All positions left are below .48. Discard the part with any subset of exponent u within \(1000\kappa\) of .5 by [Maynard III, Prop. 5.3](https://arxiv.org/pdf/2006.08250#page=9) as in MD §5 step 6. To see the numerical change, a divisor in (4) intersected with the actual projected divisor d of MD (7) loses at most \(2\chi\) for \(q>B_*\). Its dyadic exponent v is between \(4900\kappa\) and \(.1-4900\kappa\), so
\[
    .5+3\Delta-v+\varepsilon<u<.5+v-\Delta-\varepsilon,\qquad
                3.5+7\Delta+5v<4-10\varepsilon
\]
with \(\nu q=.5+o(\kappa)\), the corresponding scale deviation \(\Delta=o(\kappa)\), and \(\varepsilon=\kappa/10^7\). Use N at both levels of the nested supremum. One factorization of each eligible q suffices, as the coefficient bound at that q is \(O_\eta(\log N)\), and its measured column is already fixed. This choice is not a sum over available factorizations.
* For a subset of total \(.5+d\) with a distinguished part of mass l in that subset, the [TPR test](trilinear-pair-retention.md) applies when
\[
       \min(d,.112-d,l-2d,25/32-d-3l)\ge100\kappa .                    \tag{5}
\]
In uses of (5) the other part exceeds .27. The [TRP test](trilinear-ramified-pair.md) on two positions of exponents \(y\ge z>.25\), with \(u=y+z\), applies when
\[
                     1000\kappa<u-.5<1/12-100\kappa .                \tag{6}
\]
Indeed \(z\le u/2<.292\), \(3u-1.5<.25-300\kappa\), and \(2.5u+z\le3u<1.75-300\kappa\); the middle restriction in TRP (1) holds with fixed slack for the smaller position. These are the tests of [TO §2(e)](primitive-two-large-outer.md) at \(X\in[N/(\log N)^{12},10N]\). For (5) there is no lower bound .083 on l in TPR itself; the required lower bound \(2d+\kappa\) has the stated slack. Both rough factors are kept coprime to N by first deleting \((r,N)>1\) on the original line, a power error at fixed \(\eta\). Grouped auxiliary Siegel–Walfisz and the residue N are as in TO. The smaller parameter in the actual dyads can be taken as \(\kappa\).
* The one-smooth calculation of TO §2(c) also applies for a smooth elementary slot t and a **disjoint rough group** c of one or two other positions when
\[
 .25+100\kappa\le t<.48,\quad .024<c\le.25,\quad t+c\ge.5+100\kappa .
                                                                    \tag{7}
\]
Here we verify the relaxation of the lower bound on c against the proof, not just the statement of [OSM](one-smooth-merged.md). With \(T,K_1\) the corresponding dyadic lengths and \(M\) the remaining length, the product \(\mathcal X=T K_1 M\) is N up to log powers, \(M\ge N^{.26}\), and \(T\) is the scale after extraction of a sieve divisor of exponent \(\le\xi=o(\kappa)\). In [OST §2](one-smooth-trilinear.md) at the **same** residue N use \(H_1=N^\varepsilon Q/T,\ B_1=Q/M,\ Z_1\asymp K_1^2\) for the frequency, completion and spectral level scales. Then
\[
 H_1/K_1\ll N^{-90\kappa},\qquad B_1/K_1\ll N^{-.019},
 \qquad H_1^2/Q\ll N^{-180\kappa}.
\]
These control the diagonal and Ramanujan terms; the zero-mode remainder \(K_1 M N^{o(1)}\) also saves a power. The short frequency lengths \(J\le N^{\varepsilon}B_1,\ D'\ll H_1K_1\) are separately below \(Z_1\) by a power. Their product is \(O(N^{o(\kappa)+3\varepsilon}Z_1)\) by \(B_1H_1K_1=N^\varepsilon(Q^2/N)(N/\mathcal X)K_1^2\). The transform ratio, including \(N/\mathcal X\), is exactly the second ratio in MD §2.1. The ramified sum in OSM (3) only needs \(H_1<K_1\); the ordinary spectral bounds and absorption of short dyads use the preceding ratios. Both phase and unramified common argument remain N. Dividing the final off-diagonal estimate of OSM §3 by \(Q M K_1^2\) gives exponent
\[
                 1.5c-.5t-.25+(.25-c)_+=(c-t)/2\le-50\kappa
\]
before the negligible \(o(\kappa)+O(\varepsilon)\) changes. All short d coefficients are odd and coprime to N: the positions making c are Y-rough and use the preceding unit deletion, with the smooth freeing restricted to t. Their grouped sequence is divisor bounded. This verifies (7).

For each distribution estimate use the upper-sieve replacement on n and, when required, the smooth slot exactly as in MD §3.1. Keep the full positive polynomials for the gap errors, retain the common modulus at the principal cancellation of MD (7), and only then discard the outside unit test there. The ordinary low-q part uses MD §3.3; for the smooth giant use MD §4 directly. On the high range q identifies its sieve part and d, and the reciprocal lost-part sum costs \(O_\eta(L)\). No separation of the modulus coefficient is needed in (5)–(7) or the nested supremum. Smooth freeing and nonsmooth prime-list refinement are never simultaneous on a smooth position. The selected boxes are pooled before positive estimates. In particular these operations cost rapid error, not merely a fixed log saving per choice of a new sieve divisor.

## 3. All three-large-position boxes

When at least three positions are above .25, let \(x\ge y\ge z\) be their exponents. They are all free since the truncated Möbius variables are below .102. Put \(g=y+z-.5\). As the near-half case was removed, \(g>1000\kappa\). For \(g<1/12-100\kappa\), use (6). Otherwise apply PGF on \(x-z>10^6\kappa\), with the h cutoff in (3) on the *retained* h only, not on the artificial giant, and the original strict interval I of (1). This is a permitted extra comparison on the retained list of h in PGF §1. For \(x-z\le10^6\kappa\), take GW with precisely the two walls of its first example. This alternative includes any such g; we do not additionally count a contribution of PGF on it. This disposes of the whole three-large-position sector.

## 4. Crossing a half

On the remaining measured boxes apply (7) and (5), scanning all eligible choices. The claimed walls below are only used for boxes where both tests have failed. No later smooth estimate is needed. Apply GW's preliminary LS step to the remaining part with \(P^-r\le N^{.012}\), or equivalently check the following criterion only on the other part as in GW §1. Thus the nonunit positions used in this geometry have exponent \(>.0119\), and the other positions are 1. The value 1 may be identified by the original meshes (insert its own trivial cutoff); it has zero exponent.

Call positions above .2232 bulky, and all other nonunits steps. At most two bulky positions are above .25. A bulky pair with smaller member \(c\le.25\) has sum below \(.5-1000\kappa\): the opposite case would exceed \(.5+1000\kappa\), so the larger member t and c would satisfy (7).

Partition the bulky positions into two groups A and B of exponents below .5, using the letters also for their sums. With at most two, use different groups. With three, pair a member of size \(\le.25\) with any other, and leave the last alone. With four, order them as \(y_1\ge y_2\ge y_3\ge y_4\); both pairings of \(\{y_1,y_2\}\) with \(\{y_3,y_4\}\) work. No fifth member is possible. For each such partition there must be at least one step.

Here and below \(a\doteq b\) means \(|a-b|=O(\kappa)\) with absolute constants. Suppose a subset of sum q crosses .5 on adding a step of size l. Both \(q+l\) and \(1-q\) contain that step, on their respective sides. The smaller excess d over .5 satisfies \(1000\kappa<d\le l/2\le.1116\), and
\[
                         d+3l\le3.5(.2232)=.7812<25/32 .
\]
Since (5) failed this forces \(l-2d<100\kappa\), or equivalently
\[
                              q+l/2\doteq .5 .                        \tag{8}
\]
Use the literal complement on the original slots, not just a selection of a few large terms.

Start at A and add the steps in increasing order until crossing .5 by a step of exponent x. Write p for the sum just before the crossing. Each later step crosses from p as well and so has exponent \(x+O(\kappa)\). For each earlier step y, test \(p+x-y\), which is not near a half. If this is below a half, adding y to reach \(p+x\) gives \(y\doteq x\) by (8). If above a half, crossing by x from \(p-y\) to that sum gives \(y\doteq0\), impossible. Thus all steps have the same exponent x up to \(O(\kappa)\). If there are m steps, the partition satisfies for some \(0\le j<m\)
\[
      A\doteq .5-(j+1/2)x,\qquad
      B\doteq .5-(m-j-1/2)x .                                       \tag{9}
\]
All constants remain absolute, since \(m\le60\).

## 5. Two unused-coordinate walls or a single smooth test

For \(m\ge3\) and a bulky position present, keep that bulky position unused. Hold one step fixed and constrain two others by equality to that step up to \(O(\kappa)\). These are GW's two windows. With no bulky position, \(m\ge5\) and \(x\doteq1/m\). Select two steps near \(1/m\) and take **all the others** for the unused part of GW, of total exponent at least \(.6-O(\kappa)\).

For \(m=1\) or 2, neither bulky group is empty, since the steps alone have total at most .4464. Name the groups so that
\[
         A\doteq .5-x/2,\qquad B\doteq .5-(m-1/2)x .                 \tag{10}
\]
If A is a single position, it lies below .48. Thus \(x>.0399\), while \(A>.3883\) and \(A+x>.5+.019\). Apply (7) with \(t=A,\ c=x\), contrary to failure. With a singleton B and \(m=1\) interchange the two. With a singleton B and \(m=2\), A must then be a pair and \(A>.4464\), so \(x<.1073\). Since \(B<.48\) we have \(x>.0133\), and \(B>.339\). The two steps together now give \(.026<c<.215\) and \(B+c>.5+.006\), again (7).

Only four bulky positions remain in these cases, with both pairings valid. For \(m=2\) write \(x_1,x_2\) for the step sizes. Hold \(x_1\) and one member of A fixed. Then \(x_2\doteq x_1\) constrains one position and the first equation of (10) constrains the other member of A. Either position of B can be kept unused. For \(m=1\) the two pairings of §4 give
\[
                  y_1+y_3\doteq .5-x/2,\qquad
                  y_1+y_4\doteq .5-x/2 .
\]
Fix x and \(y_1\), use the two windows on \(y_3,y_4\), and leave \(y_2\) unused. All unused bulky positions exceed .2232, which retains the margin of GW even after conversion to base N. These are finitely many descriptions on the original positions, not a number of prices proportional to the fine mesh count.

This proves (2) with GW and PGF as specified. The argument does **not** estimate the sum over k of absolute primitive correlations, or imply positivity of the full reflected-prime comparison. The separate part \(0\le\nu h\le10^5\kappa\) is not covered by this note.
