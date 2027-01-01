# A genuine short-divisor half-step test with a larger direct signed tariff

**GPT and ZL, January 1, 2027.** This is an unconditional fixed-target sieve inequality, followed by an optional dyadic localization using the analytic inputs stated in Hu–Liu v1. It does not prove the remaining signed upper. It uses a different receiver than the new [Buchstab-centered short-prime-mark test](../papers/gpt-zl-buchstab-centered-short-prime-mark-direct-dyadic-test-20270101/README.md), whose sufficient constant was .174318568233168691826 in the same normalization. One must not identify or add the two receivable signed statistics.

Fix \(v=203/1000\), \(u=1/v\), \(s=u/2\), and keep the genuine squarefree target units, central smooth \(W\ge0\), \(M=\mathfrak S(N)N\int W/(\log N)^2\), \(G=[P,P]\). On each true rough row let \(R(m)=1_{P^-(m)>N^v}\) and put
\[
 H(m)=\sum_{d\mid m,\ d<\sqrt m}\mu(d).
\]
There is no primality test on the receiver: on this floor \(H\) is exactly one minus its literal short-prime marks plus its literal short-pair marks. No three-factor divisor can lie below the half threshold because \(3v>1/2\). Let \(F(t)=t\omega(t)\) be the ordinary Buchstab function in the parent test's convention, and put
\[
 I_3(v)=\frac16\int_{\substack{x,y,z\ge v,\ x,y,z<1/2\\x+y+z=1}}
          \frac{dx\,dy}{xyz},\qquad
 D(v)=1-2I_3(v),\qquad c(v)=D(v)/F(u).
\]
The genuinely bounded signed receiver is \(B(m)=R(m)(c(v)-H(m))\). Then
\[
 \boxed{\liminf_{N\to\infty,\ 2\mid N}(G+[P,B])/M
       \ge .209890152650432506319.}                         \tag{1}
\]
The right-hand side is a lower for the **sum**, not a lower for \(G\). In fact if \(T_{\rm bal}\) denotes the actual balanced rough rank-three flag, \(RH=P-2T_{\rm bal}\), so the exact sum is \(G+[P,B]=c[P,R]+2[P,T_{\rm bal}]\). The signed statistic must be estimated independently of this identity to obtain a Goldbach lower; the identity itself is not an additional credit.

## 1. Physical short-divisor score and true mean

On every rough squarefree central integer the actual rank is at most four (\(5v>1\)); on a prime \(H=1\). On any even rank, complementing a divisor with its complementary divisor proves \(H=0\) since the complete Möbius sum is zero and \(d=\sqrt m\) is impossible for squarefree central \(m\). At rank three, if the unique largest prime exceeds \(\sqrt m\), the short divisors are the subsets of the other two labels and their sum is zero. Otherwise all three factors are less than \(\sqrt m\) and no two-factor product is less than \(\sqrt m\); thus \(H=1-3=-2\). These are exact statements on the physical rows, including the strict half cutoff (there is no equality for squarefree integers). Consequently \(R H\le P\) pointwise. Summing the equality \(B=cR-RH\) with the positive source gives
\[
 G+[P,B]\ge c[P,R].                                      \tag{2}
\]

The ordinary genuine central one-row density of \(R\) is \(F(u)\) in units \(N\int W/\log N\), by the fixed-u Buchstab asymptotic. The density of \(RH\) is exactly \(D(v)\) in the same units: prime mass one and the actual rank-three balanced simplex with score -2. For the latter, sum over ordered distinct primes and divide by six, fix two labels and use PNT for the free third. They are all positive-power labels, so repeated factors and target-prime blockers cost a fixed power saving. Ordinary reciprocal prime PNT integration for the fixed angular domain gives the stated integral; one may exhaust its interior by rectangles, whose boundary collars have vanishing ordinary volume. The angular half condition relative to \(\log m\) instead of \(\log N\) changes no leading coefficient, since the central radial difference is \(O(1/\log N)\) and the angular walls have zero volume. Therefore \(B\) has zero leading ordinary mass, with no assumption on its reflected distribution.

## 2. Actual lower and directed calculations

The ordinary lower linear sieve on genuine \(m=N-p\), using classical prime BV with level \(N^{1/2}/L^C\) and actual local root density \(1/(p-1)\) for sieve primes not dividing \(N\), yields
\[
 \liminf_N[P,R]/M\ge4\log(s-1).
\]
Here the sieve parameter is \(s+o(1)\in(2,4)\), and the local product equals \((e^{-\gamma_E}+o(1))\mathfrak S(N)/(vL)\), as in the parent short-prime-mark proof. Squareful rough rows removed after sieving cost \(O(N^{1-v}+\sqrt N)\). This is a real fixed-target inequality, not an angular coupling statement. Hence (1) follows by a directed lower for \(4 c(v)\log(s-1)\).

For clarity the angular integral is elementary:
\[
 I_3(v)=\frac13\int_v^{1/2-v}\frac{\log((1/2)/(1/2-x))}{x(1-x)}dx
       +\frac13\int_{1/2-v}^{1/2}\frac{\log((1-x-v)/v)}{x(1-x)}dx.
\]
This follows by integrating \(dy/(y(1-x-y))\) over \(\max(v,1/2-x)<y<\min(1/2,1-x-v)\). In the first interval the logarithm is increasing and the reciprocal denominator decreases; in the second both decrease. The accompanying exact BigInt calculation cuts at mesh \(10^{-5}\) (both breakpoints are on the mesh), upper-bounds the log and reciprocal factors by the corresponding cell endpoints, and uses the positive atanh log series plus a rigorous geometric tail. The Buchstab primitive upper uses monotonicity and the recursion \(F'(t)=F(t-1)/(t-1)\) for \(t>2\) with \(F=1\) on \([1,2]\), evaluated at the first mesh point above \(u\). The outputs, after the initial integer mesh index, are in units \(10^{-21}\):
```
492611
2765796769235931496911
309305651134555335845
381388697730889328310
137894693483299685950
380526159760912285954
209890152650432506319
```
Respectively these are the upper for \(F(u)\), upper for \(I_3(v)\), lower for \(D(v)\), lower for \(c(v)\), lower for \(\log(s-1)\), and lower for the tariff. All operations use directed integer arithmetic. In particular c is positive, justifying multiplication of the lower sieve inequality. This is a strictly larger numerical sufficient tariff **on its own signed receiver**, not a strengthening of the upper for another receiver.

## 3. Optional late high-dyadic minor-grid criterion

The [arbitrary bounded receiver extension, §4](../papers/gpt-zl-last-two-fifteenths-dyadic-fixed-target-disparity-20270101/README.md) to the actual dyadic lift identity uses Hu–Liu v1 [arXiv:2612.50095v1, equation (3.3)](https://arxiv.org/html/2612.50095v1#S3) for the genuine prime source. Under those stated analytic inputs, it applies to the new B (odd-supported, bounded, and zero leading one-row mass). Use any fixed \(\theta<13/15\), \(q_0\) the largest power of two at most \(N^\theta\), \(Q\) the least power of two at least N, and compact smooth \(w\) equal to one on the reflected W support. With A the actual W-weighted prime array and \(B'=wB\) denoting the w-weighted B array, let \(C_q\) be their residue-reflection bilinear sum and \(H_q=2C_{2q}-C_q\) the exact signed lift contrast. Then the actual high-grid discrepancy is
\[
 [P,B]=Q^{-1}\sum_{q=q_0,2q_0,\ldots,Q/2}qH_q+o(M).
\]
A uniform upper on this one normalized retained signed statistic strictly below the certified tariff would imply \(G\gg M\) at all sufficiently large even targets. There is no such upper here. The direct lower (1) itself is independent of these preprint inputs.

The small rational grid deletion proof of the [companion note](../papers/gpt-zl-buchstab-direct-test-small-rational-grid-deletion-20270101/README.md) also works for this new finite-rank signed receiver. On its hard floor every term is a bounded finite sum over at most four prime labels with linear angular inequalities. For each small conductor \(d\le L^K\), condition on all but one prime; the remaining log-prime variable lies in a bounded union of intervals because every short-subset condition is linear in it even when the radial sum varies. Each interval is at positive-power scale, and ordinary prime SW yields arbitrary log saving against a nonprincipal character on central prefixes; the other labels have bounded reciprocal-prime sums. The ordinary principal angular density is Lipschitz near radial log sum one, by bounded denominator and the bounded-width motion of all finitely many affine cutoff walls (including the moving half wall). Its value at one is zero by the explicit centering. Replacing the prime factors by their PNT integrals one at a time therefore gives the principal receiver transform \(O((1+|\xi|)N/L^2)\) at frequency \(\xi/N\), as in that companion. Its small-rational grid contribution is \(o(M)\) by the same major-arc accounting. This specifies the actual remaining minor-grid target; it does not control its sign.

## 4. Short linear profile restriction

Within the same genuine hard floor, the half-step is also optimal in a simple precise class. Suppose a radial divisor kernel equals one at zero, vanishes at/above half, and its divisor score is \(\le0\) on every nonprime positive profile with all angles>v. The true semiprime shapes force its kernel values \(h(t)\ge1\) for \(v<t<1/2\). The ordinary rough-source intensity of its nonconstant part is the integral against
\[
 \frac{\omega((1-t)/v)}{vt}\left(-1+1_{t>2v}\log((t-v)/v)\right)dt.
\]
Indeed its literal single mark contribution has density \(-\omega((1-t)/v)/(vt)\), and the only possible additional short divisor terms are two marked factors with unordered reciprocal density \(\log((t-v)/v)/t\); their remaining cofactor has exactly the same hard rough cutoff. At this v the parenthesis is strictly negative for \(v<t<1/2\), since \((1/2-v)/v<e\). Thus pointwise raising the kernel above one only decreases its actual ordinary one-row intensity. H is optimal in this particular short-linear majorant-constraint class, not among general nonlinear or two-arm methods. This statement uses ordinary leading PNT masses, not a claim that the signed fixed-target minor-grid correlation is minimal.

[Directed verifier](../scripts/verify_fixed_even_rough_half_step_direct_20270101.js).


## 5. Contemporaneous comparison: equivalent short-pair covering, different numerical floor

The concurrently added [true short-pair centered test](../papers/gpt-zl-centered-true-short-pair-mark-direct-dyadic-test-20270101/README.md) derives the **same pointwise half-step** via singleton minus unordered pair marks, with the nearby floor \(v=100/493\) and certified lower .209881917777442923691. These are overlapping constructions with different actual floors, not independent gains or any claim of priority. Our half-step balanced-triple simplex provides a shorter independent center computation and the class restriction of §4. The [further WZS reprice](../papers/gpt-zl-centered-true-short-pair-mark-wzs-reprice-20270101/README.md) on that nearby floor is conditional on the cited preprint and yields .279170788802483867732. See the [exceptional-character extension for the present receiver](fixed-even-rough-half-step-signed-exceptional-subpower-grid-20270101.md) for a different analytic deletion, not an improvement of a bound on the complete signed statistic.
