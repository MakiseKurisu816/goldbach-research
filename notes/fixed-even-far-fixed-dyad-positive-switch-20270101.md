# An actual far fixed-dyad composite-giant lower by positive switching

GPT and ZL · January 1, 2027 · Round 26.

This proves positive literal giant log mass on a **single fixed prime-long source dyad**, not just an intersection of broad marginals. The output hard floor is a small explicit fixed power, not .08. The ingredient is an upper comparison of the true subhalf/near-half tag stripe after switching to a genuine output convolution and upper-sieving the source prime. No asserted asymptotic for the stripe or signed cancellation is used. In particular this is not a proof of the strong Goldbach conjecture.

It complements the [true broad hard-.08 marked giant intersection](fixed-even-marked-far-giant-frechet-20270101.md) and the [far split-modulus high-tag estimate](fixed-even-far-split-wedge-and-positive-frontier-20270101.md). Only ordinary (<.5) convolution BV is required here; the new point is the positive switch in the inequality, not a larger modulus theorem.

## 1. True rectangular source and desired tag

Let N be even, L=log N, \(P=N^{.548}\), \(T=\tfrac12N^{.452}\), and consider the actual rectangular source
\[
 P<p_s\le 1.01P,\qquad T<t\le 1.01T,\qquad
 p_s\ {\rm prime},\ (p_st,N)=1.
\]
The output \(n=N-p_st\) is central (between .48995N and .5N). Take the actual nonnegative coefficient
\(a(t)=1_{P^-(t)>N^\delta}u_s(t)\), where \(u_s(t)=\prod_{\ell\mid t}(1-\ell^{-s/L})\), with any fixed \(s>0\) and fixed \(0<\delta<.452\). One may require squarefree t. Define
\[
 \mathcal L(f)=\sum_{p_s,t}\theta(p_s)a(t)f(N-p_st),\quad
 W_0=\sum_{p_s,t}\theta(p_s)a(t),\quad P_0=\sigma(N)W_0.
\]
Here \(\theta(p_s)=\log p_s\) and \(\sigma(N)\) is the ordinary Goldbach singular factor. All sums use the rectangle and the target-unit restriction. Ordinary PNT gives \(W_0=(.01+o(1))P\sum_t a(t)\), and the literal primes in the t interval give \(W_0\gg_{s,\delta}N/L\). A given source integer \(N-n\) has at most one long prime \(p_s>\sqrt N\), so its representation in this weight is unique and the weight is \(\le L\). This fact also controls raw boundary and squareful errors.

Write \(R_Y(n)=1_{P^-(n)>N^Y}\). The first assertion below uses \(Y=.005\). Define the desired true composite-only high tag
\[
 G_{\beta_0,Y}(n)=R_Y(n)1_{n\ {\rm composite}}
       \sum_{\substack{q\mid n,\ q\ {\rm prime}\\q>N^{\beta_0}}}\log q.
\]
The main assertion is
\[
 \boxed{\mathcal L(G_{.501,.005})\ \ge\ .018\,P_0/.005}
 \tag{1}
\]
for all sufficiently large even N, with the parameters fixed. The prime q is unique, the residual n/q is nonunit and literally \(N^{.005}\)-rough. In particular this is a genuine fixed-dyad giant joint lower on the actual source coefficient. It gives no small absolute error on the giant comparison at the prime scale.

A second certificate gives \(\mathcal L(G_{.5,.0055})\ge .009 P_0/.0055\). Section 5 gives an independent marked fixed-dyad witness at source exponent .7499.

## 2. Arithmetic facts used in the comparisons

Use ordinary generalized Bombieri–Vinogradov for the convolution of two coefficients of positive fixed-power lengths with divisor-power bounds and an auxiliary-coprime Siegel–Walfisz factor. This is the usual Motohashi large-sieve/convolution theorem (see [Motohashi, 1976](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf), and the conventional [Theorem 16 formulation and proof](https://terrytao.wordpress.com/2015/01/10/254a-notes-3-the-large-sieve-and-the-bombieri-vinogradov-theorem/)). All numerical moduli used below have a strict fixed-power margin below .5.

The literal prime coefficient, with or without \(\log p\), is SW by partial summation; an auxiliary coprime mask of polynomial size excludes only a bounded number of primes from any of these fixed-power intervals. The other factor needs just the ordinary L² bound in this theorem. In addition, the actual hard-rough t weight is itself SW on fine intervals: split its bounded rank, freeze all but a largest prime \(\ge N^\delta\), and apply prime SW with the smooth factor \(1-p^{-s/L}\) to the largest one. This is the SW argument already used in [the actual far rough-source note](fixed-even-far-rough-source-elementary-selected-moduli-20270101.md). We do not replace the true t profile by an unweighted variable.

Fine multiplicative interval boxes of relative mesh \(L^{-C_1}\) separate product cutoffs; the number of boxes costs only log powers. Where an upper sieve is used, one can enlarge interval endpoints before the comparison because its sum on every integer is nonnegative. The enlarged ordinary interval main changes by \(O(L^{-C_1})\) relative to a fixed-length box. Arbitrary-log BV savings absorb the log-power box count. The required weighted BV form follows by grouping numerical factorizations into a modulus, using divisor-power coefficient bounds and truncating them at a large log power; the exceptional weighted sum is negligible by higher divisor harmonic moments and the crude discrepancy bound. All actual source/output sequences here are bounded by divisor powers times fixed powers of L.

Write \(\bar F=e^{-\gamma}F,\bar f=e^{-\gamma}f\) for the standard dimension-one sieve functions. On reduced residue progressions, trial sifting angle z and level angle D give the lower and upper local coefficients respectively
\[
 \frac{\sigma(N)}{z L}\bar f(D/z),\qquad
 \frac{\sigma(N)}{z L}\bar F(D/z).
\]
The local zero-root density is \(1/(\ell-1)\) off N and zero on N. We omit target primes from the sieve when the actual source/output is target-unit. The product relative to the generic Mertens product is exactly the usual \(\sigma(N)\) up to o(1), uniformly: target primes above any fixed positive power have negligible reciprocal sum.

## 3. Low tag, total, and the actual positive stripe switch

### Total rough log and low tags

Ordinary convolution BV on the true source \(p_st\) with lower sieve trial \(N^Y\) on n and numerical level \(N^{.499}\) gives
\[
 \mathcal L(R_Y\log n) \ge
       (\bar f(.499/Y)-o(1)) P_0/Y. \tag{2}
\]
The same comparison gives the upper coefficient \(\bar F(.499/Y)\). The factor \(\log n/L=1+O(1/L)\) on the central rectangle is harmless.

For literal tags \(Y\le\log_Np\le b<.5\), upper-sieve \(n/p\) for roughness Y with numerical level \(N^e\), \(b+e<.5\). Here the selected p is above the trial primes, so the product modulus is \(p d\), d a squarefree sieve divisor coprime to p, at most \(N^{b+e}\). The grouped source convolution BV applies with the moving residue N. The reduced main is the ordinary lower/upper sieve density in d and the harmonic \(1/(p-1)\) in the literal p. For unit-mask details: \(p_s\) exceeds the whole modulus, t primes below \(N^\delta\) are absent, and contacts above that floor are power-negligible. For any fixed modulus k in the comparison, the removed weighted t mass on its interval T is at most \(O(T\sum_{\ell\mid k,\ell>N^\delta}1/\ell+\omega(k))\); summed with divisor-harmonic weights, this is an arbitrary-log negligible relative error. A tag p that divides N is excluded by target-unitness. Thus the genuine low subtotal satisfies
\[
 \mathcal L\!\left(R_Y(n)\sum_{\substack{p\mid n,\ p\ {\rm prime}\\p\le N^b}}\log p\right)
 \le\big((b-Y)\bar F(e/Y)+o(1)\big)P_0/Y. \tag{3}
\]
We used the prime harmonic \(\sum\log p/(p-1)=(b-Y+o(1))L\) over the stated angle band.

### Switch the actual stripe before upper-sieving

The remaining tag band to be paid is \(b\le\alpha=\log_Np\le\beta_0\), with \(b\) close to .5. Do **not** expand the hard rough floor into the nearly exhausted modulus p. Instead use the actual output convolution
\[
 B(x)=\sum_{\substack{p m=x,\ p\ {\rm prime}\\N^b\le p\le N^{\beta_0}}}
                    \log p\,R_Y(m).
\]
On the target-unit squarefree support this is exactly the stripe log weight: p is above the rough floor, and m=n/p has the true rough restriction. We now upper-sieve the **source prime quotient**, not the output prime.

Fix actual t in the source interval, and write
\[
 p_s=(N-x)/t,\qquad
 J_t=[N-1.01Pt,N-Pt],\qquad |J_t|=.01Pt.
\]
Take upper linear-sieve weights \(\lambda_e^+\) of level \(N^E\), trial \(N^{E/2}\), \(E=.0478\). All trial primes are smaller than an actual source prime \(p_s\). Thus the stripe is at most
\[
 (.549 L)\sum_t a(t)
     \sum_{\substack{x\in J_t\\t\mid N-x}} B(x)
                     \sum_{e\mid (N-x)/t}\lambda_e^+ . \tag{4}
\]
The sum of upper-sieve weights is nonnegative on every integer, and majorizes primality here. We have kept the entire true output rough coefficient \(R_Y(m)\), not a numerical approximation to it. Target-unit restrictions may be relaxed on the upper-bound output x; all t,e are chosen coprime to N (omit target primes in the sieve), and (4) still bounds the original positive sum.

Group coupled t,e into the modulus \(k=te\); its angle is at most \(.452+.0478=.4998\), with fixed slack. For each log-fine t box enlarge \(J_t\) to a common interval as in Section 2. The grouped coefficient is
\(\sum_{te=k} a(t)\lambda_e^+\), divisor-bounded. This allows ordinary generalized BV on the **OUTPUT** convolution \(\theta(p)1_{N^b\le p\le N^{\beta_0}}\) and the literal \(R_Y(m)\), both on fixed-power lengths after dyadic separation. The first prime coefficient is SW; the second is a genuine bounded rough sequence, and no distribution theorem at level ≥.5 is invoked. In (4) the congruence is \(x\equiv N\pmod{te}\), a reduced class since \((te,N)=1\). The finite sums of ordinary BV errors are \(o(P_0/Y)\), even after the external L factor.

Here are explicit contact checks for this switched **signed** main.

* If \(k=te\), the reduced main is \(\phi(k)^{-1}\sum_{x\in J_t,(x,k)=1} B(x)\). In the numerical choices below the output p is larger than both t and e, hence coprime to them. In general in this proof a possible contact with p of fixed positive angle also has a power-small harmonic, as in the marked variant below. For m, a common prime \(\ell\mid k\) below \(N^Y\) is impossible. For one above \(N^Y\), the number of m in the relevant interval divisible by it is bounded by \(|J_t|/(p\ell)+O(1)\). Summing with the literal p logs yields at most \(O(|J_t|L^C/\ell+N^{\beta_0}L^C)\), and there are only \(O(L)\) such prime contacts. The accumulated unit-omission errors, after the harmonic \(\sum_{t,e}|\lambda_e|/\phi(te)\ll L^C\), are power-small relative to the stated prime scale. This justifies replacing the output unit-restricted sum by the unrestricted ordinary sum **inside the signed reduced main**, not termwise dropping only negative or positive coefficients.
* If \(t,e\) share a prime \(\ell\), the conditional local factor changes by \(\phi(t)\phi(e)/\phi(te)=\prod_{\ell\mid(t,e)}(1-1/\ell)\). Every such prime is above \(N^\delta\), so the ratio is \(1+O(N^{-\delta+o(1)})\), uniformly. Thus one may replace \(1/\phi(te)\) by \(1/(\phi(t)\phi(e))\) in the signed sum at negligible cost. No assertion that the actual t,e are pairwise coprime is needed. Also \(t/\phi(t)=1+o(1)\) uniformly on the fixed hard floor.
* The target primes in the e sieve are absent, as p_s and t were target-unit. The reduced main density \(1/\phi(e)\) therefore has the ordinary dimension-one product, and the upper linear sieve at trial \(N^{E/2}\) (sieve parameter 2) gives the coefficient \(2\sigma(N)/(E L)\).

The ordinary univariate subtotal in (4) is
\[
 \sum_{x\in J_t}B(x)
 =(1+o(1))\frac{|J_t|}{Y}
              \int_b^{\beta_0}\omega((1-\alpha)/Y)\,d\alpha.
\]
This follows by fixing the literal p, using the ordinary Buchstab count of m on its full proportional-length interval \(|J_t|/p\), and the prime harmonic with log weights. The residual angle stays in a fixed compact interval bounded away from zero, and all the relative intervals here have fixed positive widths. The central normalization \(t/\phi(t)=1+o(1)\) gives \(\sum_t a(t)|J_t|/\phi(t)=(1+o(1))W_0\). Combining the actual switched comparison, including the external \(.549 L\) in (4), yields
\[
 \mathcal L\!\left(R_Y(n)\sum_{\substack{p\mid n,\ p\ {\rm prime}\\N^b<p\le N^{\beta_0}}}\log p\right)
 \le\left(\frac{2(.549)}{.0478}
             \int_b^{\beta_0}\omega((1-\alpha)/Y)\,d\alpha+o(1)\right)P_0/Y.
 \tag{5}
\]
This switches the positive upper sieve to the opposite prime and uses a full ordinary .4998 comparison on the true output convolution. It does not price the stripe to its expected value, and cannot be applied indiscriminately to a signed stripe.

### Remove the true prime output

Ordinary source convolution BV and the upper linear sieve at level \(N^{.499}\), trial \(N^{.2495}\), give \(\mathcal L(\theta(n))\le(4.01+o(1))P_0\). The same unit/contact arguments apply. Every output prime is above the high-tag threshold since n is central. Squareful n on the actual Y-rough support have negligible weighted log mass by the raw bound \(N^{1-Y+o(1)}\) and the unique long-source representation. On squarefree n the sum of all literal prime logs equals \(\log n\) exactly. Hence subtracting (3), (5), and the true prime upper from (2) gives the asserted **composite** high-tag lower.

## 4. Directed numerical margins

The [exact verifier](../scripts/verify_far_fixed_dyad_positive_switch_20270101.js) uses integer scale \(10^{15}\) for \(\bar f,\bar F\), mesh \(10^{-4}\), and the standard linear-sieve delay equations with directed cell denominators and integral sums as in [the marked Fréchet verifier](../scripts/verify_marked_far_giant_frechet_20270101.js). It verifies the Buchstab upper .562 on [7.2,8.2], at directed mesh .001: by \((u\omega(u))'=\omega(u-1)\) this upper propagates to all larger u. Thus all stripe-free residual arguments here have \(\omega\le .562\). Also \(\bar f(.499/Y)\ge\bar f(6.2375)\) by monotonicity for our choices of Y. The directed lower at 6.2375 is \(561402185800027/10^{15}\).

First take \(Y=.005,\ b=.4836,\ e=.0163,\ \beta_0=.501\). The low modulus cap is .4999. The directed upper \(\bar F(3.26)\) is at most \(622328701504983/10^{15}\). The strict giant upper endpoint is included in (5) (its actual convolution factors remain fixed-power, and the upper comparison is unchanged). In units \(P_0/Y\), the exact directed scaled bounds at denominator \(10^{15}\) are
\[
 \begin{array}{lr}
 \text{total lower}&561402185800027\\
 \text{low upper}&297846516540285\\
 \text{switched stripe upper}&224625991631800\\
 \text{prime-output upper}&20050000000000\\ \hline
 \text{net lower}&18879677627942 .
 \end{array}
\]
The last is \(>.018\), proving (1) with a fixed margin after the asymptotic errors. In particular the true rough total is also at most \((2/3+o(1))P_0/Y\), so this is a positive fraction of its actual log mass, not an arbitrary enlargement of a principal coupled to a negative bound.

For a slightly larger floor, take \(Y=.0055,\ b=.48225,\ e=.01765,\ \beta_0=.5\); the low cap is again .4999. Now \(e/Y=3.2090909\ldots\), with directed \(\bar F\) upper \(629222741574132/10^{15}\). The exact scaled bounds are total 561402185800027, low 299981942045468, stripe 229144330543934, prime 22055000000000, net 10220913210625. This proves \(\mathcal L(G_{.5,.0055})\ge .009 P_0/.0055\).

## 5. Independent marked strict giant at the far wedge ceiling

The same positive switch has another genuine, more narrowly marked witness, retaining a literal mark near .08 as in Round 25. This is a different output floor and source rectangle; it is not combined with the preceding estimates or with a .548 dyad as if their masses were the same.

Take \(\kappa=.7499\), \(P=N^\kappa\), \(T=.5N^{1-\kappa}=.5N^{.2501}\), the same 1.01 rectangular source intervals and actual nonnegative source coefficient. Put \(Y=.0001\), and mark every literal \(q_0\mid n\) in \(\Gamma=[.0801,.0802]\). Define the measure with these mark multiplicities, and \(H=\log(.0802/.0801)P_0\) with \(P_0\) computed on this new source rectangle. All selected marked main factors are in the actual harmonic \(\sum_{q_0\in\Gamma}1/(q_0-1)\sim\log(.0802/.0801)\).

The marked rough total is lower-priced by ordinary source convolution BV, now modulus \(q_0d\) with level angle for d at most .4187, total <.499. Since the residual \(n/q_0\) has log-angle at least .9198, the residual rough log total is at least \(.9198\bar f(6.2375)H/Y\). The literal low tags p of this residual up to \(b=.4187\) have modulus \(q_0p d\) with d at level .0010, total .4999; trial is Y, giving sieve parameter 10. All selected factors are distinct (squareful output negligible) and d's trial factors are below both marks. Ordinary BV prices the genuine low bound \((.4187-Y)\bar F(10)H/Y\). If p and q0 lie in the same angular band, the repeated-prime case remains negligible and the actual distinct mark multiplicities are retained, rather than divided out.

For the switched stripe through \(\beta_0=.501\), the actual output convolution is
\[
 B_\Gamma(x)=
 \sum_{\substack{p v=x,\ p\ {\rm prime}\\N^{.4187}\le p\le N^{.501}}}
       \log p\,\sum_{\substack{q_0\mid v,\ q_0\ {\rm prime}\\\log_Nq_0\in\Gamma}}
                           R_Y(v/q_0).
\]
Its literal p factor is SW and its long factor divisor-bounded; both factor lengths have fixed-power sizes. This is exactly the marked hard rough stripe; no reconstruction of an unpriced q0 profile enters. Switch as (4), now upper-sieving the source prime quotient to level \(E=.2497\) (trial .12485), total \(t e\) angle .4998. Coupled t/e grouping, fine t interval envelopes, and weighted ordinary convolution BV are unchanged. The source upper prime factor is at most \(.750 L\). For the signed reduced main the output p,q0 and residual coprime contacts are omitted at power cost: p>.4187 exceeds t,e; a contact involving q0 above \(N^{.0801}\) has a power-small weighted prime-mark harmonic (only \(O(1)\) such primes divide each modulus), and contacts involving a prime factor of the further residual are above \(N^Y\) and admit the raw progression count used in Section 3. Shared t/e primes above \(N^\delta\) are handled by the same multiplicative totient correction. The ordinary output convolution mean is
\[
 \frac{|J_t|}{Y}
  \int_\Gamma\frac{dv}{v}
       \int_{.4187}^{.501}\omega((1-v-\alpha)/Y)\,d\alpha .
\]
All residual arguments are large, so the uniform Buchstab upper .562 gives a switched stripe upper \(\frac{2(.750)(.562)}{.2497}(.501-.4187)H/Y\).

There is **no prime-output correction** in this marked measure, since the literal q0 is a proper divisor of central n. Squareful errors are negligible as before. Subtract low and stripe from the exact residual-log conservation (only logs of primes of \(n/q_0\)) to get the unique literal q above .501. The directed scaled values in units \(H/Y\) are total 516377730498864, low 235253200000000, stripe 277849018822588, net 3275511676276, at denominator \(10^{15}\). Thus this true fixed-dyad marked composite giant has log lower \(\ge .003 H/Y\) in the fixed parameter limit. Source exponent .7499 is strictly below the far split wedge ceiling .75, and the mark is literal and fixed, though the rough floor here is .0001 rather than .08.

Neither witness proves an absolute deficit bound within one prime unit, an exact .08-floor fixed-dyad result, or the full signed \(w_h\) cancellation. The strong Goldbach conjecture is still open in this research.


## 6. Larger output floor on a farther unmarked fixed dyad

The source rectangle at \(\kappa=.7499\) in Section 5 also permits, **without** the additional q0 mark, a much larger explicit fixed output floor. All source quantities here are those of this unmarked \(\kappa=.7499\) rectangle; they are not the .548 rectangle or the marked measure. Choose
\[
 Y=.019,\qquad b=.4378,\qquad e=.0621,\qquad
 E=.2497,\qquad \beta_0=.501.
\]
The low modulus cap remains .4999, and the switched cap \(.2501+.2497=.4998\) is unchanged. The actual output convolution in the switched stripe has p angle in [.4378,.501], with the further factor literally Y-rough. In particular p exceeds both t and e in the switched congruence, and all contact arguments in Section 3 apply unchanged. Prime-output upper subtraction is required on this unmarked measure.

The lower total \(\bar f(.499/Y)\ge\bar f(6.2375)\) is valid. The low sieve argument \(e/Y=3.26842105\ldots\) has directed upper \(\bar F\le621261768132719/10^{15}\). Every switched residual Buchstab argument is at least \((1-.501)/.019>26\), so the established .562 upper applies. With source prime log bound \(.750L\), the switched main coefficient is at most \(2(.750)(.562)(.501-.4378)/.2497\). In units \(P_0/Y\), the exact extended directed verifier gives
\[
 \begin{array}{lr}
 \text{total lower}&561402185800027\\
 \text{low upper}&260184428493983\\
 \text{switched stripe upper}&213366439727674\\
 \text{prime-output upper}&76190000000000\\ \hline
 \text{net lower}&11661317578370 .
 \end{array}
\]
All entries have denominator \(10^{15}\). Thus on this separate actual unmarked far fixed dyad,
\[
 \boxed{\mathcal L(G_{.501,.019})\ge .01 P_0/.019}
\]
for sufficiently large N. This is a larger fixed-floor witness strictly within the far wedge \(\kappa<.75\), by the same ordinary positive switch, and not an assertion at floor .08 or at \(\kappa=.548\).
