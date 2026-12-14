# Actual moving prefixes and the entire one-scale prime payment

This note assembles the primitive-band estimates **at the level of their proofs**. The physical upper cutoff is no longer the one in [HC](single-primitive-band.md); one cannot simply substitute a different cutoff in HC (5) or apply a previously bounded signed total to a smaller set. We verify below the enlarged test on which each input is used. No hypothesis of near-full distribution is made. The conclusions concern the specified reflected columns only, and do not give a sign for the final product of residuals.

## 1. The three columns and a maximal assertion

Use a fixed sufficiently large even N, \(L=\log N,\ \nu=\log_N\),
\(J=[N/L^8,N-N/L^8]\) on the integers, its strict halves \(J_\pm\),
\(B=\sqrt N/L^A\) for the original fixed \(A\ge10^6\), and
\[
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
       \prod_{p\nmid N}(1-1/(p-1)^2),\qquad H=\mathfrak S(N)N/(2L^2).
\]
We take \(N\to\infty\) first and then \(\eta\downarrow0\). As in [MD](primitive-middle-divisor.md), \(\ll_{\rm ls}\) bounds the first limsup with a constant uniform at sufficiently small fixed \(\eta\); a rapid error is \(O_{{\rm ls},j}(\eta^j)\) for every fixed \(j>0\). Keep **all** auxiliary scales in their original order:
\[
 \sigma=\eta^{.9995},\quad\delta=\eta^{.999},\quad
 \rho=\eta^{.9988},\quad\kappa=\eta^{.9986},\quad
 Y=N^\sigma,\ Z=N^\rho,\quad R=\log^2(1/\eta),\quad K=2\lceil R\rceil,
 \quad \xi=(2K+4)\sigma,\quad\chi=\rho R+\xi .
\]
In particular \(\xi=o(\delta),\ \delta=o(\rho),\ \chi=o(\kappa)\).
We will change the physical prefix without equating any of these scales. The letter R in these formulas is a number, not a residual function.

Take \(m+n=N,\ n\in J\), with \(G(n)\) one of the following three actual columns:

* primality restricted to \(J_-\) or to \(J_+\);
* the indicator on \(J_-\) of the triples of primes \(n=p_1 p_2 p_3\) with \(p_1<p_2<p_3\), \(\nu p_1>.012,\ \nu p_3<.5-100\kappa\), and
\(.5-\nu p_3+(49/32)\nu p_1>25/64-100\kappa\).

Thus every prime divisor of n on the support exceeds \(N^{.19}\) as in HC §1. Let \(R_Y(m)=\mu^2(m)1_{P^-m>Y}\) and \(s(m)=\prod_{Y<p\le Z,\ p\mid m}p\). Include the label 1. Write
\[
 \begin{split}
 C_s(X)&=\frac1H\sum_{m+n=N}G(n)R_Y(m)1_{s(m)=s}
                         \sum_{d\mid m,\ d\le X}\mu(d),\\
 A_s(v)&=\sum_{x\mid s}\mu(x)\varrho(v-\log_Z x),\qquad
 b_G=\frac LN\sum_nG(n),
 \end{split}
\]
where \(\varrho\) is Dickman's function, zero for negative arguments and one on \([0,1]\); sums in s are on squarefree \(s\le N\) on \((Y,Z]\), including 1, prime to N. Other possible labels on the actual support would require \(p\mid n,\ p\mid N,\ Y<p\le Z\), which is impossible. Let \(\gamma_E\) be Euler's constant. We claim
\[
 \boxed{\displaystyle
    \sum_s\ \sup_{1\le X\le B}
       \left| C_s(X)-\frac{2e^{-\gamma_E} b_G}{\rho s}
                                   A_s(\log_Z X)\right|
                                    \ll_{\rm ls}\eta^{.043}.}         \tag{1}
\]
In particular
\[
 \boxed{\displaystyle
        \sum_s\ \sup_{N^{.1}\le X\le B}|C_s(X)|
                                    \ll_{\rm ls}\eta^{.043}.}         \tag{2}
\]
The cuts can depend on N and on the exact **integer** label independently for every s. They may not depend on which occurrence of the same s is used. At very small X the main term cannot be left out: for example \(A_s(0)=1\) even for \(s>1\).

## 2. Enlarged band and a separated family of multipliers

For squarefree k prime to N with \(P^-k>Y\) set
\[
 \partial_k(n)=\prod_{p\mid k}\left(1_{p\mid m}
                       -\frac{1_{p\nmid n}}{p-1}\right),\qquad
 \Theta_G(k)=H^{-1}\sum_{m+n=N}G(n)R_Y(m)\partial_k(n).
\]
For \(k=1\), use \(\partial_1=1\). Throughout, each k has the **forced** split \(k=ab\) at Z. Put
\[
 \mathcal K^+=\{k:\quad
       p\mid a\ \Rightarrow\ Y<p\le Z,\quad
       a\le N^{\rho R},\quad P^-b>Z,\quad b\le B,\quad k>B/N^\xi\}.
\]
Use the preceding squarefree and coprimality conditions. The unit \(a=1\) is allowed; unlike HC (1) we do not require \(a>N^{\delta-\xi}\) or \(b\le B/N^\delta\). However
\[
           B/N^\xi<k\le BN^{\rho R},\qquad |\nu k-.5|<2\chi,        \tag{3}
\]
and at fixed a the physical support in \(\nu b\) has width at most \(\chi\).

Let \(F_a(j)\) be arbitrary complex sequences on integers \(1\le j\le B\), allowed to depend on N. Use the ordinary discrete variation in **increasing numerical order**, extending by zero outside the interval. The common estimate we need is
\[
 \begin{split}
  &\|F_a\|_\infty+{\rm Var}(F_a)
                  \ll J_a:=(\rho/\sigma)3^{\omega(a)},\\
  &\boxed{\displaystyle\left|
     \sum_{k=ab\in\mathcal K^+}\mu(k)F_a(b)\Theta_G(k)
                    \right|\ll_{\rm ls}\eta^{.043}.}                \tag{4}
 \end{split}
\]
A fixed multiplicative constant in the first line is allowed. Sections 4–5 give the proof. The following separability observation applies throughout it.

By zero extension,
\[
 F_a(b)=\sum_{j=1}^{\lfloor B\rfloor}
       (F_a(j)-F_a(j+1))\,1_{b\le j}.
\]
At fixed a the sum of the absolute coefficients is \(\le {\rm Var}(F_a)\). For a product comparison \(b\le j\), use the cutoff \(\log(j+1/2)\) in \(\log b\) on one common period of length \(O(L)\) as in MD §3.2. The second edge is outside the argument range. All samples are integers before separation, of polynomial size, so a single Fourier truncation at \(N^{C_1}\) with a sufficiently large fixed exponent works for all j simultaneously: use the lower spacing \(N^{-O(1)}\) at either edge and summation by parts to make the pointwise error \(O(N^{-20})\). At each frequency l, the **sum** of coefficients after the j sum is \(O(J_a/(1+|l|))\), by the interval Fourier formula. All a-dependence may therefore be carried by a single modulus factor knowing a. The other groups see only the usual multiplicative phase of the b factors and no change in any measured prime sequence. These phases separate also when there are three modulus groups. Product and ordering tests on the original lists still cost \(L^{O_\eta(1)}\) by MD. This is not an assertion for arbitrary conductor phases.

When a smooth integer variable v is released inside b, keep the integer function as a step function of the corresponding whole product, with values fixed by the integer samples. At fixed values of the other factors and fixed a, the variation in v is at most the variation in (4), also after restriction to one interval up to an absolute factor. On a relative mesh \(L^{-T_0}\) on \(v\asymp V\), the reciprocal sum of the oscillations over integer samples costs
\(O((L^{-T_0}+1/V)J_a)\): charge the boundedly overlapping cells by their variations and use the elementary count in each cell. This is used before release on the switch branch, not by assigning a non-smooth phase to a released variable.

## 3. Actual labels, including the unit at small cutoffs

Assume (4) for the moment. Choose an arbitrary \(1\le X_s\le B\) and a phase \(|\theta_s|\le1\) for each s. We derive the bound **for the simultaneous choice**, not separately for each s.

Use [HC §§2–5](single-primitive-band.md). For each s the exact inclusion-exclusion before restriction of the factors is
\[
 R_Y(m)1_{s(m)=s}\sum_{d'\mid m,\ d'\le X_s}\mu(d')
   = R_Y(m)\!\!\sum_{\substack{fd\mid m,\ s\mid f\\
                      p\mid f\Rightarrow Y<p\le Z\\P^-d>Z,\ d\le B}}
         \mu(fd)\mu(s)
               \sum_{\substack{x\mid s\\dx\le X_s}}\mu(x).          \tag{5}
\]
Indeed the sum over f supplies \(1_{s=s(m)}\) and the remaining divisor is \(dx\). The common bound \(d\le B\) causes no loss since \(x\ge1\). Discard common prime exceptions as in HC §2; their cost is \(N^{.81+o(1)}\) with fixed divisor powers. Restrict \(f\le N^{\rho R}\) at rapid total cost by HC §4's first crossing: the multiplicity in \(f,d,s,x\) is bounded by \(\tau(m)^4\) **before** testing the new thresholds. The same lcm proof there costs \(e^{-R}\sigma^{-O(1)}\), since \(x\le s\le f\) on every term.

Use HC (13) on \(fd\), dropping only its exterior unit at the stated \(o_\eta(1)\) cost. The endpoints \(d\le B\) and \(a\le N^{\rho R}\) leave \(fd\le N^{.51}\) and the split at Z unique. Set \(k=ab,\ f=au,\ d=bv\). The coefficient of \(\Theta_G(k)\) in \(C_s(X_s)\), before extending the u sum, is
\[
 \mu(k)\mu(s)
 \sum_{\substack{au\le N^{\rho R},\,s\mid au\\
          p\mid u\Rightarrow Y<p\le Z,\ (u,aN)=1}}
       \frac{\mu(u)}{\varphi(u)}
       \sum_{x\mid s}\mu(x)
       \sum_{\substack{v\le X_s/(bx),\,P^-v>Z\\(v,bN)=1}}
                                     \frac{\mu(v)}{\varphi(v)} .     \tag{6}
\]
All errors here and in the next paragraph are in the summed absolute norm over s.

By HC (8),(15) the terms \(1<k\le B/N^\xi\) have rapid total cost: the extra label price \(3^{\omega(a)}\) is handled by Cauchy with the weighted estimate (15), not a pointwise polynomial bound in \(1/\eta\). Retain \(k=1\). Extend u past its bound by HC §5's \(e^{-R}\) tail with \(3^{\omega(au)}\), keeping \(a\le N^{\rho R}\). In the v sum replace the cumulative by
\(\varrho(\log_Z(X_s/(bx)))\) uniformly, including zero when \(bx>X_s\) and exactly the unit weight when the ceiling is 1. The reciprocal-square and excluded-prime errors are \(o_\eta(1)\) uniformly by HC §5; at fixed parameters the remaining reciprocal products and (15) are bounded. The only discontinuity of the limiting cumulative is the unit, which has been retained literally. Evaluating the u sum as in that section gives, up to rapid total error, the coefficient
\[
  \frac{\sigma}{\rho}\,\mu(k)\frac{\mu((s,a))}{s/(s,a)}\,
                     A_s(\log_Z(X_s/b)).                           \tag{7}
\]
Indeed \(s/(s,a)\mid u\) is the residual condition. This argument used neither the sign in HC (5) nor the inequality \(f/T>N^{\delta-\xi}\) behind HC (16), which need not hold here.

After multiplying (7) by \(\theta_s\) and summing over s, the positive k other than 1 that remain are exactly on the allowed support (3), with zeros permitted. Each Dickman translate has supremum at most one and variation at most two as a function of integer b, including its final jump to zero. Thus the coefficient divided by \(\mu(k)\) satisfies the first line of (4) since
\[
 \frac{\sigma}{\rho}\sum_s
        \frac{\tau(s)}{s/(s,a)}
   \le \frac{\sigma}{\rho}3^{\omega(a)}
                          \prod_{Y<p\le Z}(1+2/p)
                  \ll_{\rm ls}J_a .                                 \tag{8}
\]
All labels, including 1, were in this single sum. In particular the different \(X_s\) cannot leak onto another factor in a separated progression estimate. Apply (4) only to this assembled coefficient.

For \(k=1\), (7) gives \((\sigma/(\rho s)) A_s(\log_Z X_s)\). The remaining scalar is
\[
                \Theta_G(1)=2e^{-\gamma_E} b_G/\sigma
                                  +\text{rapid error}.              \tag{9}
\]
Indeed use HC (9) solely on m, with \(e\le N^\xi<B\), and HC §3 for the total nonprincipal error. Since \(P^-n>N^{.19}\), the principal unit at e is automatic. The complete even polynomials at the independent rates \(1/(p-1)\) for \(p\le Y,\ p\nmid N\) have expectation their no-hit product times \(1+O(e^{-cK\log K})\), by the factorial comparison of HC §2. That product equals
\(\mathfrak S(N)\prod_{p\le Y}(1-1/p)(1+o_\eta(1))\):
the omitted singular factors have total error \(O(\sum_{p>Y}p^{-2}+\sum_{p\mid N,\ p>Y}1/p)\). Mertens and \(b_G=O(1)\) give (9). Its error may be multiplied by (8) at \(a=1\).

Taking the phases and the thresholds to optimize the sum of errors now proves (1); approximate optimizers suffice. For \(X_s\ge N^{.1}\), when \(s\le N^{\rho R}\) every Dickman argument in \(A_s\) is at least \(.09/\rho\). Its factorial bound and (8) at \(a=1\) give a rapid contribution. For \(s>N^{\rho R}\), use \(|A_s|\le\tau(s)\) and
\[
       \sum_{s>N^{\rho R}}\frac{\tau(s)}s
          \le e^{-R}\prod_{Y<p\le Z}(1+2e/p).
\]
This proves (2) with a genuine choice of an endpoint for each label. In contrast, merely knowing a bound on one fixed endpoint after summation would not give (1) or (2).


## 4. Proof of (4): common interface and the first four shapes

We spell out the changes to MD and its successors; this is a joint rerun with (3), not an inference from separate scalar inequalities on the old band. In references using r as the measured column instead of n, interchange the names of the two endpoints. No prime or triple on the measured side has been added or removed. The inequalities below precede taking a first limsup, with the conventions of §1.

**Initial price and actual projections.** The HC (7),(8),(15) bounds are on all eligible k through the stated ceilings, not just on the old \(\mathcal K\); in particular (3) lies below \(N^{.51}\). The new envelope in (4) is exactly MD (3), so the divisor bound MD (6) and the absolute replacement estimate MD §3.1 are unchanged. Its error, even for selections between finitely many tests, is bounded by a fixed polynomial in \(1/\sigma\) times \(\exp(-K\log K/2)\), after reassembly of nonnegative partitions. This handles actual roughness, shared roots at primes of N, output squares, and the freeing of smooth slots before the tests requiring them. All initial opening errors are estimated on the measured line with \(G\), powers and mesh boundaries as in MD §2.2. In particular the through-Y low part is not removed on a hard wall by an identity proved after sieving. All the following branch estimates use the unmodified original masks on the measured column; no refinement into a prime list is imposed on a slot later needed to be smooth.

With \(d\mid k,\ w=k/d\), let e be a squarefree sieve divisor supported through Y away from N, \(q=de\). For \(k>1\) use the exact projection
\[
 \partial_k(n)1_{e\mid m}
  =\sum_{d\mid k}\frac{\mu(w)1_{(w,n)=1}}{\varphi(w)}
       \left(1_{q\mid m}-\frac{1_{(q,n)=1}}{\varphi(q)}\right).       \tag{10}
\]
The principal subtraction sums to zero **before** any terms are removed, since \((k,e)=1\). Drop just the outer unit as in MD §3.2: a lost common prime of w and n is above Y, costing \(O(L^2/Y)\) in reciprocal w mass, and the absolute progression and principal tests summed in \(d,e\) cost \(O(\tau(m)+L)\) because e is the complete through-Y part of q. This is a power saving at fixed parameters even with the bounded-at-fixed-\(\eta\) envelope of (4) and fixed divisor powers. No approximation to \(1_{(n,q)=1}\) is made here. In particular the coefficient after the Möbius factors is \(\mu(d)F_a(b)/\varphi(w)\), times the sieve sign.

The new high endpoint is **literally** \(q\le BN^\chi\), since \(ke\le BN^{\rho R+\xi}\). For \(q>B_*=B/L^{A_*}\) we still have \(w\le N^\chi L^{A_*}<N^{2\chi}\). For \(q\le B_*\) the total absolute coefficient at q is \(O_\eta(L)\), as \(q\) fixes \(d,e\) and \(\sum_{w\le N}1/\varphi(w)\ll L\). The ordinary small-modulus argument of MD §3.3 therefore applies with the same extra log exponent chosen last, after all mesh expenses. The giant smooth position is handled by MD §4. This auxiliary proof cutoff \(B_*\) never changes B in (1)–(4). In tests requiring a complete sieve polynomial on m, we use the version discarding **only** \(w>N^{2\chi}\), whose \(q\le BN^{-\chi}\) is within the low range. All smaller w then retain the full polynomial; there is no \(q>B_*\) restriction on that complement. The small-complement giant uses its own omission specified below.

Whenever a separated modulus estimate is needed on a selected subproduct of k, retain only its primes above Z in d. The maximum exponent lost is \(2\chi+\rho R=o(\kappa)\). Fix w. The original a is determined by w and the complementary modulus group after removing e, **including when \(a=1\)**. The new comparisons are \(a\le N^{\rho R},\ k>B/N^\xi,\ b\le B\), and \(q>B_*\) where used. All separate as in MD §3.2, using §2 above for the entire \(F_a(b)\). This remains true of a first successful choice and a bounded list at fixed parameters of earlier failures on the ordered positions. The additional arithmetic tests (squarefree, order, assigned colors, unit at N) are those of the source proof, with equality decisions unchanged. No modulus phase appears on a genuine Siegel–Walfisz prime. In the estimates requiring only a bound on the pair or modulus coefficient, the above per-q bound is sufficient; no factor for the number of possible labels is incurred. The scale inputs of MD §2.1 use \(N/L^{10}\le X\ll N,\ |\log_X q-.5|=o(\kappa)\) in the high range, and \(100\chi<\kappa/10^7\) eventually. All hold by (3). Tests using a smooth variable are made only with their separated n boxes and the small sieve divisors already aggregated as in MD §3.3.

**Disjoint shapes.** Write \(\alpha=.1+20000\kappa,\ \beta=1/6-20000\kappa\). Use the following partition on k **before** any estimate. No extra pair mask or prime cutoff is imposed on k.

1. On any k admitting a divisor of exponent in the closed \([\alpha,\beta]\), use MD §§4–6. The first split obeys §4's loss bound above. Near the half the second group in MD §5 step 6 may now be absent; in this case that proof charges the actual two walls, with the entire low part \(k_0<N^{1000\kappa}\) by first crossing. It contains a even if a is empty. The reciprocal estimate on \(k_0\) pays \((\kappa/\sigma)^6\), and the remaining endpoints and positions are as in MD (11)–(13). No lower bound for \(\nu a\) occurs. Thus this part costs \(O_{\rm ls}(\eta^{.93})\).
2. For the other k let j count the primes of exponent above \(\beta\), and i those of exponent in \((.066,\alpha)\). Formula (3) ensures \(|\nu k-.5|<2\chi<\kappa\). The geometry of MD §7 applies including the sharp endpoints. In particular the through-.066 product has exponent z with \(z<\alpha\), each intermediate exponent t satisfies \(z+t<\alpha\), and each pair of intermediate exponents sums to more than \(\beta\). The thin shapes \(2j+i=6\) and \((0,5)\) cost at most \(O_{\rm ls}(\eta^{.93})\) by the same unopened estimate using \(|F_a|\ll J_a\) and \(a\mid k_0\) (here \(k_0\) denotes the through-.066 product). This leaves MD (15).
3. For \((1,2),(1,3)\), apply [TI §§1–3](primitive-two-intermediates.md). Its two selected primes exceed \(N^{.066}\), so neither is lost to w, and neither enters a. The cost of a pair of actual thin windows is unchanged with (4). For \((2,1)\) use [TL1 §§1–4](primitive-two-large-one-intermediate.md). Its groups for the three-way separated test are either individual primes above \(N^{.066}\) or lists from d above Z. The remaining factor retains a jointly with w, so §2 supplies the three-way separation as well. The near-.1 and four-position wall estimates use only (3) and the same absolute envelope. These two steps cost \(O_{\rm ls}(\eta^{.99})\) and \(O_{\rm ls}(\eta^{.93})\) respectively.
4. For \((2,0)\) split at .2769 for the larger prime exponent, with equality in [TC](primitive-two-large-centre.md) and the strict upper part in [TO](primitive-two-large-outer.md). The prefixes used in TC §3 and TO §2(a) are the primes above Z through exponent .066. Their lost part is bounded as above, including when a or the selected prefix is empty. The complete small part in TO §2(b) is used with an absolute pair bound; no arbitrary split of \(F_a\) is made. Both actual wall calculations use \(a\mid k_0\), the same pointwise majorant and \(|\nu k-.5|<2\chi\), not the old \(b\le B/N^\delta\). Each costs \(O_{\rm ls}(\eta^{.93})\).

No previous estimate on an absolute k sum has been assumed in these steps. The original \(N\), the prescribed half, and the measured supports (rough primes or the three original prime positions) remain unchanged in the source proofs.

## 5. Proof of (4): the two remaining shapes

For \((1,0),(1,1)\) equivalently write \(k=rh\), r a prime and \(0\le\nu h<\alpha\). Indeed all divisors of h are too small to lie in the forbidden interval, r has exponent \(>.399\) by (3), and h contains at most one prime above exponent .066. Conversely the inequalities just obtained for z and \(z+t\) force the entire complement h to lie here. Throughout this section n remains the measured variable. On this branch a is the whole part of h through Z; write \(h=a d_0\), so \(b=r d_0\).

**Small complement.** For \(\nu h\le10^5\kappa\) use the proof of *Full integer labels on the small-complement single giant* (FLSG) §§2–3, with \(C_0=10^5\). Replace the r coefficient there, including its physical support, by
\[
     1_{B/(hN^\xi)<r\le B/d_0}\ F_a(d_0r).
\]
Its support has exponent width \(\xi+\nu a\le\chi\); its supremum and total variation at fixed h are \(O(J_a)\), including the two jumps. For the arithmetic comparison on r one may extend it as a step function in \(d_0r\), with the samples at integers unchanged. This is exactly the input to FLSG (4), with (8) already paid if starting from actual s. It covers \(h=1\), in which case no nontrivial small prime has been manufactured. The term of (10) missing r has \(q\le N^{10^5\kappa+\xi}\); delete it by the low estimate, retaining the complete e sum when r is present. With \(h=fw\), the retained projection \(d=rf\) has coefficient
\(-\mu(f)F_a(d_0 r)/\varphi(w)\) apart from the sieve weight. Its physical dependence on r in the switch can be frozen by §2. After the switch the color identifying f and all of w still determines a, and the entire f remains in the unrestricted group whenever the large artificial variable is split as in FLSG. The common Fourier argument of §2 replaces the old cutoff \(D/(d_0x)\).

The high dyads in this argument have offset \(O(10^5\kappa+\chi+\log L/L)\), smaller than the working \(\eta^{.99855}\) in the indicated order of limits. FLSG (5) costs at most \((\kappa/\sigma)^6\) up to an absolute constant for this \(C_0\). Thus the pure-wall calculation there gives
\[
       \ll_{\rm ls}\eta^{.99855}\,(\chi/\sigma)(\rho/\sigma)
                                (\kappa/\sigma)^6
                              \ll\eta^{.99}.
\]
Use [GPF §8](giant-prime-fold.md) on the **original smooth positions**, before any refinement to true prime lists there. All terms on this part are consequently bounded by \(O_{\rm ls}(\eta^{.99})\). This argument uses the retained exponent of a only as an upper bound and does not rely on \(D<B\).

**Larger complement.** Take \(10^5\kappa<\nu h<\alpha\). We follow *Completing the one-giant primitive band above the small-cofactor cutoff* (PGC), with the following input checks for the enlarged band.

* PGC §1 first removes a prime in h of exponent above \(.1-10^4\kappa\). This still costs \(O_{\rm ls}(\eta^{.9916})\): two actual primes lie in intervals of width \(O(\kappa)\) around .1 and .4 and the remaining exponent is at most \(30000\kappa\). The upper kernel estimate HC (7) and \(|F_a|\ll J_a\) suffice. Consequently the remaining h is the **whole** interval of exponents with this upper prime cutoff; no mask testing a particular assignment within its primes is imposed.
* For the distributions in PGC §2 a divisor with exponent between \(5000\kappa\) and \(.1-5000\kappa\) still exists by first crossing. Its loss after projection is at most \(2\chi\). Use the original near-half, trilinear and one-smooth tests on the same elementary representatives, with the per-q bounds and the complete roughness prices in §4 above. Neither the choice of this divisor nor the angular classification uses \(F_a\).
* For the actual walls of PGC §§3–5 use *Two independent walls against one genuine large conductor prime* (GW). With \(h=ac\) and the actual giant r, fix a, r, and the measured row n. In the sum over c, \(P^-c>Z,\ P^+c\le N^{.1-10^4\kappa}\), the entire remaining weight apart from \(\mu(c)\partial_c(n)\) and constant factors is \(F_a(rc)\) with the stipulated interval conditions. As a function of \(\nu c\) it has variation and supremum \(O(J_a)\) and support of width at most \(\xi+\nu a\le\chi\). This is GW (3), including when \(c=1\) or \(a=1\); the zero atom in GW (5) is retained. In particular GW (4) still sums **all** eligible c before estimating the signed divisor maximum; a mask distinguishing particular factors of c would not work. GW §§3–4 use the same \(a\le N^{\rho R}\), actual two-root upper and fixed two independent walls, so charge \(O_{\rm ls}((1+R)\eta^{.04394})=O_{\rm ls}(\eta^{.043})\). The least-slot estimate there is applied to an n-only selection and \(q\le BN^\chi<N^{.50025}\), with no dependence of the least-prime variation on an individual modulus.
* On the three-free-slot switch use *A single large prime on the primitive band: folding at the three free slots* (PGF). Keep the original restrictions on h and take out only \(w>N^{2\chi}\) in (10). The remaining r coefficient is the same physical weight displayed above at fixed \(h=fw\). Extend off the primes **holding \(a\) fixed from h**, without reading it anew from artificial prime factors of r. The sign is still \(-\mu(f)\), not \(\mu(rf)\). Freeze the weight on the free v mesh in \(r=d'v\) by §2; the principal gap uses the envelope \(J_a\), as in PGF §3. All product exponents \(rfe\) differ from .5 by \(O(\chi)+o_\eta(1)\). In PGF §4's scan take all prime factors of the artificial r (even through Z) but only factors of f above Z. Thus a is read from w and the **f-colored** primes through Z in the unrestricted group. The frequency expansion of §2 now uses the artificial total \(r d_0\), not a complementary factor read from a new split of the artificial conductor. This keeps the entire coefficient on its permitted group and no phase on a measured variable. The exponent loss from the omitted f part is at most \(\rho R\); uniqueness of the artificial prime above \(.25+3\chi\) in the last case still follows from \(\nu(rf)\le.5+\rho R\). Hence the same complete-divisor cancellation in PGF holds on that case.

This uses every conductor on exactly one original arithmetic piece. In particular neither a previous pair deletion nor a post hoc restriction of GW or PGF is necessary. The triangle inequality over the fixed number of pieces in §§4–5 proves (4), and hence (1)–(2).


## 6. What this settles in the original one-scale and two-small formulas

**One scale.** In the notation of [DG (1)](one-scale-dickman-gap.md), take any sufficiently small fixed \(t>0\) and set \(\eta=t^{1/.9995}\), so \(\sigma=t\), with the rest of the hierarchy unchanged. For an interval I equal to J or either strict half, take the corresponding prime column on its reflection. Omitting the midpoint costs \(O(N^{o(1)}/H)\), also in the sum of the absolute kernels since \(\sum_{k\le B}|\partial_k(N/2)|\ll L\tau(N/2)\). With all the original k in DG (1), including 1, and a their through-Z part, we have
\[
 \boxed{\displaystyle
 \sum_a\left|\sum_{\substack{k=ab\le B\\ P^-b>Z}}
       \mu(k)\varrho(\log_Y(B/k))\Theta_t(k)\right|
                 \ll_{\rm ls} t^{.043/.9995},\qquad
           |\Phi_I(t)|\ll_{\rm ls}t^{.043/.9995}.}                   \tag{11}
\]
Here \(\Theta_t\) and \(\Phi_I\) use I on m and primality on \(n=N-m\). In particular these are **not** bounds for a sum of absolute values over individual conductors k.

Indeed the terms \(k\le B/N^\xi\) have a rapid bound in the first expression by
\(\sum_k|\Theta_t(k)|\ll_{\rm ls}t^{-3}\) from DG (2), and
\(\varrho(\xi/t)\le1/\lfloor 2K+4\rfloor!\).
For \(a>N^{\rho R}\) insert \(e^{-R}a^{1/\log Z}\) in the absolute kernel estimate; this costs at most
\(O_{\rm ls}(t^{-1}e^{-R}\prod_{Y<p\le N}(1+2e/p))\), also rapid. For the rest take
\[
          F_a(b)=\theta_a1_{ab\le B}\varrho(\log_Y(B/(ab)))
\]
with any \(|\theta_a|\le1\). This has bounded discrete variation and fits (4). Optimizing proves the first inequality. DG (1) gives the second; it also follows by adding the labels in (2). No special selection of two values of t is needed. The label a in the first inequality is part of a conductor, not \(s(m)\).

**Original unpurified residual.** Use [RD §1](raw-double-small.md) with the same fixed B and write
\[
 M_B(m)=\mu^2(m)\sum_{d\mid m,\ d\le B}\mu(d),\qquad
 \mathcal R=V-V1_{\mathcal T_2(a_*)},\qquad V=M_B-P-S_B.
\]
Here \(S_B\) indicates products of two distinct primes both above B, and the marker at \(c_2(a_*)=2\) is the entire one in RD, not a purified or linearized replacement. To avoid confusion with the functions \(A_s(v)\) of §1 call the RD rows \(U_s=\mathcal R1_{P^->Y,\ s(m)=s}\) for \(s>1\).
They equal \(M_B1_{P^->Y,\ s(m)=s}\) exactly: the mark requires \(p_0\le L^{2A}<Y\), and neither P nor \(S_B\) can have this label. Thus by (2)
\[
             H^{-1}\sum_{s>1}|\langle U_s,P\rangle_I|
                          \ll_{\rm ls}\eta^{.043},                   \tag{12}
\]
where \(\langle U,G\rangle_I=\sum_{m\in I}U(m)G(N-m)\). This also bounds \(H^{-1}\sum_{1<s\le T}|\mathcal B_s|\) and \(H^{-1}|\sum_{q\in\mathcal Q}\mu(q)\mathcal D(q)|\) by RD (11)–(12), without the stronger assumption RD (14). There is no absolute sum over q here.

Use **RD's** threshold \(T=N^{\eta^{.995}}\), not \(N^\chi\) from (3). For
\[
 F=1_I\left(\sum_{1<s\le T}\theta_s U_s+\theta_*\sum_{s>T}U_s\right),
        \qquad |\theta_s|,|\theta_*|\le1,
\]
RD (1)–(4) now imply, for the same ordered Goldbach count as there,
\[
 \boxed{\displaystyle
      \frac{g(N)}H=2+\frac{\langle\mathcal R-F,\mathcal R-F\rangle_J}H
                             +O_{\rm ls}(\eta^{.043}).}              \tag{13}
\]
The product is bilinear, not Hermitian. The payment (12) allows **all** integer labels, but in (13) the mixed term of RD (3) still has one pooled overflow. There is no assertion that the product on the right of (13) is small, or even that it has a lower bound strictly above \(-2H\).

**A check of the sign still needed.** Within the actual sums in (2), replacing B by \(\sqrt m\) costs \(o_\eta(1)\) in summed absolute error at that fixed endpoint B. In fact \(B<\sqrt m\) on J. Count \(m=dj,\ B<d\le\sqrt N\), with d squarefree and \(P^-d>Y\). For \((m,N)=1\) the two-root upper bound in the proof of HC (7) costs \(O(H/(\sigma d))\); the exceptions have the negligible bound in §3. The dyadic one-root upper sieve gives
\(\sum_{B<d\le\sqrt N,\ P^-d>Y}1/d\ll A\log L/(\sigma L)=o_\eta(1)\).
Each m has just one label. This argument also works for arbitrary endpoints in \([B,\sqrt N]\), but not for arbitrary endpoints below B depending on the row.

In particular use \(s=1\), so \(P^-m>Z\). For squarefree \(m>1\) the sum up to \(\sqrt m\) is zero at even rank by pairing complementary divisors. It is 1 for a prime and \(-2\) for a triple whose three primes are all below \(\sqrt m\); it vanishes on the other triples. More generally a composite with a prime factor above \(\sqrt m\) has sum zero by summing over divisors of its cofactor. Let \(T_{3,Z}\) denote just those squarefree triples with \(P^-m>Z,\ P^+m<\sqrt m\), **not** the restricted third column G. With \(g_J=\langle P,P\rangle_J\), either strict half I gives
\[
 \frac{g_J}{2H}=\frac{2\langle T_{3,Z},P\rangle_I}{H}
   -\frac1H\!\!\sum_{\substack{m\in I,\ \mu^2(m)=1,\ P^-m>Z,\ P^+m<\sqrt m\\
                                      \omega(m)\ge5\ {\rm odd}}}
             P(N-m)\sum_{\substack{d\mid m\\d\le\sqrt m}}\mu(d)
   +O_{\rm ls}(\eta^{.043}).                                        \tag{14}
\]
The possible midpoint is absorbed in the error. Formula (14) is a signed comparison, not an inequality in favor of the triple term. The estimates above do not establish a strict positive lower bound for its difference.


## 7. A genuinely different cutoff: the quotient after fixing the whole label

Write \(u=m/s\) **only on the rows of label s**. There \(m=su\) is squarefree and \(P^-u>Z\), so \((s,u)=1\). Define
\[
 C^{\rm quo}_s(X)=
  \frac1H\sum_{\substack{m+n=N\\s(m)=s}}G(n)R_Y(m)
                             \sum_{\substack{d\mid u\\d\le X}}\mu(d).
\]
Under exactly the hypotheses of §1,
\[
 \boxed{\displaystyle
 \sum_s\tau(s)\sup_{1\le X\le B}
   \left|C^{\rm quo}_s(X)-\frac{2e^{-\gamma_E}b_G}{\rho s}
                                     \varrho(\log_Z X)\right|
                         \ll_{\rm ls}\eta^{.043}.}                    \tag{15}
\]
This does not follow by formal deconvolution of (1) with bounded inverse norm. Instead, repeat (5) with the last sum in x replaced by \(1_{d\le X_s}\). Indeed \(d\mid u\) is precisely the part of a divisor required to be supported strictly above Z. The f inversion on s is unchanged. The extra phase multiplier \(\tau(s)\) now uses exactly the price formerly allowed for the x divisors. Thus all absolute error estimates in §3, including the \(f>N^{\rho R}\) tail and the \(\Theta\)-projection, use the very same bounds. In (6) remove x and put \(v\le X_s/b\); in (7) replace \(A_s(\log_Z(X_s/b))\) by \(\varrho(\log_Z(X_s/b))\). The extra multiplier \(\tau(s)\) is allowed by (8), including in the unit term (9). This proves (15) directly from (4).

Here is a capacity identity on actual integer rows. For squarefree \(u>1\) set
\[
                 M^*(u)=\sum_{d\mid u,\ d\le\sqrt u}\mu(d).
\]
For each \(s>1\), within the rows counted by \(G(n)R_Y(m)1_{s(m)=s}\), form the following three **unnormalized** sums:
* \(P_s\) counts rows where u is prime;
* \(D_s^+\) and \(D_s^-\) sum \((M^*(u))_+\) and \((-M^*(u))_+\), respectively, on rows with \(\omega(u)\ge3\) odd and \(P^+u<\sqrt u\).

The two sides of the comparison use the same s, and the same G:
\[
 \boxed{\displaystyle
       \frac1H\sum_{s>1}\tau(s)|P_s+D_s^+-D_s^-|
                               \ll_{\rm ls}\eta^{.043}.}              \tag{16}
\]
To prove this, labels \(s>N^{\rho R}\) have rapid absolute contribution, even with \(\tau(s)\tau(u)\), by the overloading argument of §3: use the complete small-part crossing and \(\tau(s)\tau(u)=\tau(m)\) on the actual rough squarefree support. This also covers \(u=1\). For the other labels take \(X_s=\sqrt{N/s}\); for \(s>1\) it lies in \([N^{.1},B]\) eventually because \(s>Y\) and \(N^{\sigma/2}>L^A\). The main term in (15) costs a rapid error in this weighted total by the factorial bound.

Replace this endpoint by \(\sqrt{m/s}\) on each actual row. The intervening divisors lie in
\[
        \sqrt{N/s}/L^4\le d\le\sqrt{N/s},\qquad P^-d>Z.
\]
Here \(sd\le\sqrt{Ns}\le N^{.51}\), with \(P^-(sd)>Y\). After the common nonunit exception from §3, the fixed-divisor positive bound in the proof of HC (7) applies to \(sd\) with cost \(O(H/(\sigma sd))\). The one-root dyadic upper estimate in §6 now gives a summed error after normalization of
\[
             \ll \frac{\log L}{\sigma\rho L}\!
                     \sum_s\frac{\tau(s)}s
             \ll \frac{\log L}{\sigma\rho L}
                            \left(\frac{\rho}{\sigma}\right)^2
             =o_\eta(1).
\]
The complement argument in §6 applied to u gives exactly (16). A central triple of u contributes two units to \(D_s^-\); higher odd ranks may contribute on either side. For each label these integer capacities can be paired up to their smaller total, with the indicated absolute discrepancy left. This alone gives **no** lower bound on the extent of the matching: in particular it does not prove that the prime rows in \(P_s\) exist for any prescribed s when the other column G is also primality. There is no inference of a sign in (13) or (14).
