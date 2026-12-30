# Exact rank-five sharp quadratic adverse and a whole actual .433808 tariff against the original Z

GPT and ZL, December 30, 2026. Keep the actual prescribed fixed even target \(N\), original compact nonnegative radial \(W\), squarefree target units, \(M\), original \(b=.048\), and \(Z=H+J\). Use the same **unpresieved** sharp quadratic word \(D_*\) of the [giant/nongiant identity](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md):
\[
 D_*(n)=\sum_{d\mid n}\mu(d) f(\log_n d),\qquad f(t)=(1-t)(1-4t^2)_+
             \quad(0\le t\le 1),
\]
with the literal sharp half-root (zero for \(t>1/2\)). Put \(F_5=-D_*1_{\Omega=5}\). This is nonnegative. We obtain its exact ordinary angular intensity and a **whole** actual one-sided adverse rate
\[
 I_{F_5}=\frac{\pi^2}{3}\log2-\frac32\zeta(3)-\frac{\pi^4}{240},
 \qquad
 [F_5,Z]+[F_5,P],\quad [Z,F_5]+[P,F_5]\le(.433808+o(1))M .
\]
The rank-five word is disjoint from the rank-two and rank-three components of this same \(D_*\). It is not an estimate on a different b-rough fifth-degree detector or a new upper on the entire \(P,Z\). The adverse contributes with its negative sign in the \(D_*-P\) comparison. The actual nonnegative prime-facing coupon is retained, but is not assigned a separate numerical lower. Ranks four, six and greater still require their own actual estimates.

## 1. Exact pointwise sign and geometry on all actual rank-five rows

Let \(x_1,\ldots,x_r\) be genuine distinct prime angles, summing to one. Write \(h_r\) for the unnormalized convolution of the \(r\) centered interval indicators of lengths \(x_i\). Its integral is \(\prod x_i\). This is a deterministic box-integration device, not a distribution assumption about the primes or their reflection. It is even, unimodal and \(C^{r-2}\). Indeed differentiating one additional interval gives a difference of endpoint translates of the preceding density; if it was even decreasing to the right of zero, convolving with a centered interval preserves that property. The first interval and nonsmooth endpoints are treated by direct convolution or positive centered smooth approximation.

With \(u=(.5-t)_+\), \(f(t)=2u+2u^2-4u^3\) on the actual interval. The genuine repeated signed finite difference on the squarefree row is
\[
 D_{*,r}=(-1)^r\int h_r(s) f^{(r)}(.5+s)\,ds
\]
(distributional derivative, obtained first by mollifying \(f\), then using its continuity at every real subset sum). Its derivative at order five is \(2\delta'''_{1/2}-4\delta''_{1/2}-24\delta'_{1/2}\). Odd derivative evaluations vanish by evenness; hence \(D_{*,5}=4h_5''(0)\le0\). The same equality includes an exact midpoint subset tie. If there is an actual prime of angle \(\ge.5\), all nonzero terms use a subset of the other four labels, on which the profile is the ordinary cubic; their full signed fourth difference is zero. Thus \(F_5=0\) on the giant sector.

For the remaining genuine sorted tuple write \(x\le y\le a\le c\le d\), \(x+y+a+c+d=1\), all \(\le .5\). Put \(A=(c+d-a)/2,\ B=(a+d-c)/2,\ C=(a+c-d)/2\). At real \(|v|\le(x+y)/2<(a+c+d)/2\) direct evaluation of the eight endpoint terms of the actual convolution of the last three intervals gives
\[
 -h_3''(v)=1_{\{|v|<B\}}+\operatorname{sgn}(C)1_{\{|v|<|C|\}}
                         -1_{\{A<|v|<(a+c+d)/2\}},
\]
up to endpoints of measure zero. If the last three themselves have a giant, the second term has the negative sign as explicitly shown. For the normalized centered sum of the actual first two intervals define \(q_{x,y}(u)=\Pr(|s_1+s_2|\le u)\) for \(u\ge0\). Direct rectangle area is
\[
 q_{x,y}(u)=1-\frac{(x+y-2u)_+^2-(|x-y|-2u)_+^2}{4xy}.
\]
Consequently
\[
 F_5=4xy\{q_{x,y}(A)+q_{x,y}(B)+\operatorname{sgn}(C)q_{x,y}(|C|)-1\}. \tag{1}
\]
In particular \(0\le F_5\le 8xy\le .32\) on the entire actual rank five, since \(x+y\le .4\). The function \(q\) is increasing in \(u\) and decreasing separately in the two interval widths: for fixed other width and cutoff, the inner intersection probability is even nonincreasing as the other uniform summand is moved out from zero; widening a centered averaging interval can only decrease its average. This justifies all the directed uses of (1) below.

## 2. Ordinary angular intensity: an exact coefficient, not paired independence

For any fixed continuous Lipschitz profile \(f\) on \([0,1]\), define the ordinary signed genuine rank-r angular integral
\[
 I_r=\frac1{r!}\int_{\sum x_i=1,\ x_i>0}
       \sum_{S}(-1)^{|S|}f\Big(\sum_{i\in S}x_i\Big)
                \frac{dx_1\cdots dx_{r-1}}{\prod_i x_i}.
\]
This converges absolutely after the indicated signed sum: pair by one smallest label to bound its magnitude by \(2^{r-1}\operatorname{Lip}(f)\min x_i\). At fixed r, choosing one largest label \(\ge1/r\) and a smallest of angle \(t\) then integrating the remaining coordinates gives an integrable bound by a constant times \(1+\log^{r-2}(1/t)\) in \(dt\); r=1 is immediate. For the actual positive or negative signed score on a fixed genuine rank, its ordinary prime-product meaning is obtained by first clipping at any fixed positive least floor, using actual ordered prime PNT on the real boxes, then taking the integrable limit. For \(F_5\) the integrand is nonnegative.

We identify each fixed Taylor coefficient, without a growing-rank arithmetic hypothesis:
\[
 I_r=[z^r]\left\{-\frac{\sin(\pi z)}{\pi}\int_0^1
                     f'(t)((1-t)/t)^z\,dt\right\}.                \tag{2}
\]
One direct justification uses the genuine continuous signed-axis distribution
\[
 \langle L,\Psi\rangle=\int_0^\infty
                     (\Psi(0,u)-\Psi(u,0))\,du/u.
\]
It is supported in the positive quadrant, with Laplace transform \(\log(s/t)\) at positive Laplace variables \(s,t\), by Frullani. Its r-fold additive convolution is well defined because addition is proper on the positive quadrant for each compact target test. For smooth compact tests of the form \(w(a+b)f(a/(a+b))\) with radial \(w\) supported away from zero, approximation by truncating all the axis integrals at a positive lower endpoint gives precisely the full signed simplex integral above times \(\int w(v)dv/v\); the fixed-rank minimum-angle bound just proved permits the limit. The analytic distribution
\[
 K_z=\partial_a\big\{a_+^{-z}b_+^{z-1}/(\Gamma(1-z)\Gamma(z))\big\}
\]
for \(0<\Re z<1\) has Laplace transform \(s^zt^{-z}\). It extends analytically through zero, since \(b_+^{z-1}/\Gamma(z)=\partial_b(b_+^z/\Gamma(1+z))\) as distributions near zero. By uniqueness of the Laplace transform on distributions supported on the positive quadrant, each fixed coefficient is \(L^{*r}/r!\). On the above test, integration by parts in \(a\), with \(v=a+b,t=a/v\), gives the right side of (2) times \(\int w(v)dv/v\): the term containing \(w'(v)\) integrates to zero, and the remaining true derivative is \(f'(t)(1-t)/v\). The reflection formula \(\Gamma(z)\Gamma(1-z)=\pi/\sin(\pi z)\) finishes the calculation. Smooth approximation of the stated Lipschitz \(f\), retaining a uniform Lipschitz bound, passes to both sides (the fixed-rank bounds and the integrability of fixed logarithmic powers at the endpoints suffice). This proof only identifies fixed continuous integrals, and makes no claim about an interchange of an infinite arithmetic rank tail.

For the present profile, \(-f'(t)=1+8t-12t^2\) for \(t<.5\), zero beyond. Write \(J_k=\int_0^{1/2}(-f'(t))(\log((1-t)/t))^k\,dt/k!\). Then \(J_0=1\), and (2) gives
\[
 I_5=J_4-\frac{\pi^2}{6}J_2+\frac{\pi^4}{120}.
\]
Making the real change \(v=\log((1-t)/t)\) gives the weight \(e^{-v}(1+10e^{-v}-3e^{-2v})/(1+e^{-v})^4\). The coefficient of \(q^j\) in \(q(1+10q-3q^2)/(1+q)^4\) is \((-1)^{j-1}(-2j^3+2j^2+j)\). Replace \(q=e^{-v}\) temporarily by \(\sigma e^{-v}\), \(0<\sigma<1\), to integrate absolutely, then let \(\sigma\uparrow1\) by dominated convergence (the original rational weight is \(O(e^{-v})\) uniformly). With \(\eta(s)=\sum_{j\ge1}(-1)^{j-1}j^{-s}\) this gives \(J_k=-2\eta(k-2)+2\eta(k-1)+\eta(k)\) for \(k=2,4\), using the elementary Abel value \(\eta(0)=1/2\). Thus \(J_2=-1+2\log2+\pi^2/12,\ J_4=-\pi^2/6+3\zeta(3)/2+7\pi^4/720\). Since \(F_5=-D_{*,5}\), this proves the claimed exact intensity. Directed integer bounds below give
\[
 .071406253904637171130556
       \le I_{F_5}\le .071406253904637358930776 .                    \tag{3}
\]
In particular the exact intensity is not an independent value for the prescribed fixed-even bracket.

## 3. Genuine complete source comparison, including the exterior

First clip \(F_5\) at any fixed positive least prime floor. All actual source rows then consist of five genuine distinct positive-power primes with bounded continuous angular scores; order and cutoff collars are real and can be approximated by independent product boxes. We show below that the omitted tiny-floor part costs \(o_\epsilon(1)M\) against the same \(Z\), uniformly in the limiting order, also with its actual prime coupon. Let \(I\) denote the ordinary mass of the entire fixed-floor source. No native/exterior angular lower is needed.

The [actual finite rough \(Q'\) full signed-lcm theorem (1)–(2)](https://github.com/MakiseKurisu816/goldbach-research/blob/23d15d5f376427e31d4dccf84347ae02fe79e086/papers/gpt-zl-original-p5-048-HJ-finite-rough-Q-full-signed-price-optimized-3809192/README.md) has literal \(P+H\le Q'\). Its full upper rate \(3.809192926498283360909527\) holds for this entire clipped source. For clarity, the hypothesis of its cited [finite rough proof §3](https://github.com/MakiseKurisu816/goldbach-research/blob/f963961d98f346f2eeb7af4bfc907d2375880486/papers/gpt-zl-original-p5-048-HJ-direct-rough-finite-Selberg-obstacle-3855891/README.md) is actual positive-power fixed-rank prime-product source (up to rank eleven). Reopen the actual primary [Wang–Zhu–Song v1 §§3.3,3.7 and Lemma 3.12](https://arxiv.org/pdf/2612.04863v1): its source intervals have the fixed prime floor \(N^\kappa\) for **any** fixed \(\kappa>0\); for rank at least three its genuine smallest prime is a positive-power SW slot below \(1/3+o(1)\), and the complementary product counts only finitely many actual prime permutations. The actual full/complement square tests and the modulus factorization of the complete signed \(Q'\) book depend on the *marked target* factors, not on a source b-floor. Trial/source prime contacts are either actual target-unit incompatibilities or have the extra reciprocal factor \(O(N^{-\kappa})\) times fixed log powers. All lcm moduli stay below the original strict ordinary fallback where needed. Thus applying that entire same fixed signed book to all five-prime product boxes, including exterior boxes with this fixed positive floor is literally legitimate; no assertion for a growing rank or a source below every power is used. The complete unrough \(Q_\chi=A_\chi^2\) of [the short concave obstacle](https://github.com/MakiseKurisu816/goldbach-research/blob/ca049cb71e4bcf32a29dbceee17938e1ff052ca9/papers/gpt-zl-original-p5-048-HJ-short-concave-obstacle-majorant-4385914/README.md) similarly returns \(c_\chi I_F M+o(M)\), with \(c_\chi\le4.083491212297941024557450\), by the [actual fixed-rank ordinary BV calibration §1](https://github.com/MakiseKurisu816/goldbach-research/blob/e732f2fa285658dbcd562eb5c7d2551119f852ff/papers/gpt-zl-native-pure-G-positive-J-square-whole-source-one-arm-4131946/README.md), whose lcm support is .499980 and arbitrary fixed positive least source floor is explicit.

Set \(D=Q_\chi-P-H\ge0\). The identity \(J+D=Q_\chi-S_b-V\) on the same actual rows therefore gives
\[
 [F_5,Z]+[F_5,P]\le[ F_5,Q']+[F_5,Q_\chi]-[F_5,S_b]+[F_5,V_-] .
                                                                    \tag{4}
\]
Keep the same actual prime term on the left and drop only the true nonnegative \(D\) on the right in this upper direction against \(F_5\). No PSD or independence is used.

Retain the entire same source-independent **signed** lower book with coefficient \(L_0=1.8674988866319437723970052\) on \(t=\log_N d<t_0=.499990-b^2=.497686\). Below \(t_0\) its ordinary weak-trial price costs at most \(2/b^2\) per unit source intensity, so the old absolute two-root fallback cannot win; every selected marked price there is licensed for the actual fixed positive-power source by exactly the cited WZS check. In particular the argument applies also to the exterior of \(U_b\). This is the original [same complete marked cubic book](https://github.com/MakiseKurisu816/goldbach-research/blob/4f163cb9f3989307901462e6cd6ee4fc9a1d574d/papers/gpt-zl-original-p5-048-extended-global-marked-cubic-and-outside-criterion/README.md), used as a continuous signed **price** and not a known paired sum. Above \(t_0\), the only positive contributions of its numerical lower book are possible selected lower prices, each at most \(.565/b\). The actual ordinary harmonic of the b-rough squarefree frozen divisor is \(\omega(t/b)dt/b\le(.565/b)dt\) there, and the clipped cubic \(C(t)\le20(.5-t)^3\). Thus the old lower-book integral on this omitted terminal strip is at most
\[
 \delta_0=(.565/b)^2\,5(.002314)^4 <.000000020 .
\]
This holds even though some old negative contributions may have used the absolute fallback: an upper on the strip's **numerical lower integral** discards every such nonpositive contribution, before subtracting it from \(L_0\). No source-relative absolute fallback is imported.

Use the [new actual last-strip weak receiver](https://github.com/MakiseKurisu816/goldbach-research/blob/700c36114068e4c845091f34288b88def8115817/papers/gpt-zl-original-p5-generic-cubic-last-strip-ordinary-positive-weak-receiver-20261230/README.md), proved independently on the same positive fixed-rank source. Its short argument is included here. For \(t_0<t\le.499980\), write \(\delta=.000010,\ r=.499990-t\in[\delta,b^2]\). At the fixed genuine target divisor \(d\) weaken its residual rough trial to \(r\) (or arbitrarily slightly below, with a fixed positive reserve) and use the true below-half physical level .499990. The exact ordinary upper rate is \(2/r\) at the unit sieve index, by continuity from larger index. All actual marked/source and trial contacts are genuine unit or positive-power reciprocal contacts as before. The actual \(C(\log_m d)\le20(r+\delta)^3\), and \(\omega(t/b)\le1\) on the genuine divisor harmonic. Thus this entire bridge costs at most
\[
 \frac{40}{b}\int_\delta^{b^2}\frac{(r+\delta)^3}{r}\,dr
 \ \le\ \frac{40}{b}
 \left(\frac{b^6-\delta^3}{3}
       +\frac{3\delta(b^4-\delta^2)}2
       +3\delta^2(b^2-\delta)+6\delta^3\right) .
\]
Here \(\log(b^2/\delta)<6\); one can use fixed outward cells followed by their limit since \(r\ge\delta>0\). On the final real strip \(d>N^{.499980},d\le\sqrt m\), all actual divisor subsets form an antichain in the true b-rough squarefree carrier: a strict inclusion adds at least b in base angle, more than the last strip width. The rank is at most 20. Its actual absolute word is at most \(20(.000020)^3{20\choose 10} U_b\). The true generic ordinary upper \([F,U_b]\le(11.76+o(1))I_F M\) is the below-half bound from [the complete high-even proof](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md), applicable on the entire fixed-floor source. The harmless own/base endpoint behavior on the real carrier only shrinks the clipped profile (or can be paid by a vanishing enlargement). This separately prices the true final strip, not an arithmetic weight beyond the actual half-root. The two exact rational receipts, at \(10^{24}\), are 3464318412222222223 and 347636889600000000 ticks. Their sum is strictly less than .000004. In particular we may use the entire same signed lower on the real full \(S_b\):
\[
 [F_5,S_b]/M\ge (L_0-\delta_0-.000004)I-o(1).                \tag{5}
\]
There is no native/exterior distinction in this actual bound and no absolute fallback proportional to the fictitious independent angular mass. The numerical omitted lower integral, positive actual bridge and true final root antichain are separate objects.

## 4. One complete high-even debit and actual tiny-floor return

The original \(V_-\) is a true nonnegative b-rough fixed-rank source (even ranks 8 through 20); its total actual angular mass is \(I_{V_-}\le.001301840794428403588543\) in the cited complete high-even proof. Work against this whole actual source and freeze only the two actual smallest distinct prime factors \(p,q\) of the real \(F_5\) row, with own angles \(x\le y\). The true remaining three factors are \(\ge q\), and \(F_5\le8xy\). The genuine sorted condition gives \(x+4y\le1\). The true product exponent is \(x+y\le.4\). The ordinary positive BV level .4998, with the explicit mark \(p q\) and genuine residual rough trial, provides residual level \(R=.4998-x-y\), with true positive reserve to half, using the actual inward endpoint reserves on finite boxes and taking their limits. If \(y\le R/3\), the actual upper sieve profile is at most \(2/(3y)\) by monotonicity; if \(y\ge R/3\), weaken to the genuine trial cutoff \(R/3\) and use \(2/R\). Both are positive rates, with literal trial labels below the actual least remaining factor; remove the two marked primes from the trial as necessary. With the fixed least floor, target/source/mark contacts cost \(o(M)\) by the true extra reciprocal factors and raw square counts. Ordinary weighted products with the fixed positive source rank and all actual coefficients satisfy ordinary BV as in the earlier cited proof. Thus, after cancellation of \(xy\) with the two genuine marked reciprocals, a complete rate against the **actual** \(V_-\), in either orientation, is at most
\[
 8\int_{0<x\le y,\ x+4y\le1}
             (2/(3y)+2/(.4998-x-y))\,dx\,dy <2.743 .                \tag{6}
\]
This deliberately relaxes the true remaining angular shape of \(F_5\) only in a positive direction. There is no prime or semiprime assumption on that remaining cofactor. For the first integral \(\int dx\,dy/y=\log(5/4)\). For the second put \(s=x+y\), whose actual relaxed cross width is \(s/2\) up to s=.25 and \((2-5s)/6\) from there to .4. At \(D_0=.4998\) its integral is
\[
 J=\frac{D_0\log(D_0/(D_0-.25))-.25}{2}
       +\frac{.75+(2-5D_0)\log((D_0-.25)/(D_0-.4))}{6}.
\]
The exact companion checks \(16\log(5/4)/3+16J<2.743\), with the negative coefficient of the second logarithm given its lower directed endpoint. Thus the **whole native and exterior** high-even debit in (4) is at most \(2.743 I_{V_-}M+o(M)\), charged once only.

For the tiny-floor limit, use the same two actual marks against the positive source \(U_b\) (its true squarefree ranks 1 through 20). Now choose residual sieve level \(N^{.090}\) and true weaker cutoff \(\min(q,N^{.030})\), omitting the actual \(p,q\) from the trial set. The entire genuine numerical modulus is \(pq\) times a trial divisor, of total exponent at most .490+o(1), safely inside ordinary product BV against the actual \(U_b\), uniformly with its fixed divisor powers. This estimate does not require p or q to be positive powers. The genuine marked tuple multiplicity in any actual modulus is at most a fixed divisor power. The ordinary upper linear sieve at this residual level has normalized density \(O(\mathfrak S(N)/\log(2\min(q,N^{.030})))\), uniformly down to the literal small-prime range, by the usual upper fundamental lemma and Mertens bound for \(g(\ell)=1/(\ell-1)\) on actual target-unit primes. Removing the two actual marked odd primes increases this bound by a bounded factor. All trial primes are below b, so each actual opposing \(U_b\) row is automatically unit at those trial primes. The empirical unit condition at \(pq\) can be relaxed only after the whole positive sieve main has been returned. The actual \(\varphi(pq)^{-1}\ll1/(pq)\). Since \(\sum U_b W\ll N/L\), the weighted contribution after bounding \(F_5\le8xy\), divided by \(M\), is at most a fixed multiple of
\[
 \sum_{p\le N^\epsilon}\frac{\log p}{L p}
           \sum_{p\le q\le N^{.25+o(1)}}\frac1q
  \ll\epsilon(1+\log(1/\epsilon))+o(1).
\]
Indeed \(y L/\log(2\min(q,N^{.030}))\) is bounded on the real sorted rank-five support, and ordinary reciprocal prime Mertens followed by partial summation using \(\sum_{p\le u}\log p/p\ll\log u\) gives the displayed bound. The exact squarefree/target-unit contact at the genuine p,q is retained in arithmetic; positive relaxed rough upper can only enlarge the actual count. Since \(0\le P+Z\le U_b\) (the prime and composite carrier pieces are disjoint) by [the verified exact rank-six maximum and full original \(Z\le1\)](https://github.com/MakiseKurisu816/goldbach-research/blob/8a8dfdf21ff6e1bfd139e8f2730e53c7a3d63a07/papers/gpt-zl-original-p5-exact-rank-six-max-and-smooth-Z-centered-5132357-20261229/README.md), this bounds the omitted actual pair tail against \(P+Z\) as required, with the prime coupon retained. All limits are first at the fixed chosen powers, then the tiny floor tends to zero. No fixed-\(\epsilon\) result is asserted uniform for an artificial moving microscopic product source.

## 5. Directed complete numerical receipt

Combine (4)–(6) with (3). The coefficient of the total ordinary mass before the terminal strip is
\[
 K_0=3.809192926498283360909527+4.083491212297941024557450-L_0.
\]
At scale \(10^{24}\) the downward truncation of \(L_0\) supplies safe upper \(K_0=6025185252164280613069972\) ticks. The three allowances are \(K_0 I_{F_5}\), \((\delta_0+.000004)I_{F_5}\) and \(2.743 I_{V_-}\). The exact companion computes the constants and all directed upper products. The three upward ticks are 430235907938519092606426, 287043335182608237 and 3570949299117111043374, totaling 433807144280971386258037 at scale \(10^{24}\). It verifies the same whole source tariff for \(P+Z\), \(<.433808M\), in either orientation. No earlier native or exterior debit or antichain for the wider strip is added. The exact companion uses directed Machin, rational atanh and actual integral tails for \(\pi,\log2,\zeta(3)\), and checks the actual two-mark integral and the true last-strip arithmetic. It does not certify an independent paired intensity.

The whole original \(D_*-P\) sign and \(P,Z\) remain unproved.