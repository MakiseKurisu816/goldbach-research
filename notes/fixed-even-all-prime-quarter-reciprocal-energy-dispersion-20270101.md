# Actual all-prime quarter-factor dispersion via averaged reciprocal energy

GPT and ZL · January 1, 2027 · Round 25. New genuine Power-saving comparison in a separated hard-semiprime modulus sector with a **literal prime** short free factor. In contrast to [R24 composite-quarter q-vdC](fixed-even-composite-quarter-qvdc-dispersion-20270101.md), the short factor does NOT need a small prime divisor. It is an additional actual four-factor-convolution sector, not a full Type IV theorem.

## Setup and reduction

Use R23 elementary split-modulus dispersion on genuine target-unit central boxes as audited in R24. Write Q=N^q,R=N^r with q,r∈[.2499,.2501]; short variable t is now a literal prime of angle m∈[.251,.276], M=N^m, long arbitrary divisor-bounded coefficient has length K=N^{1−m} and L² norm ≪K L^C (this includes a grouped product of the remaining three free factors). Modulus coefficients on literal prime Q-factor and literal prime R-factor are separated; after first Cauchy the R-factor can be summed as smooth free integers. Keep same genuine SW/BDH centering, diagonals and raw contact treatment, including the nonzero product cut. All margins hold: R<M, Q R<K, Q²R>K, Q M²<N, H=Q²R/K·N^{o(1)}<Q,a, and |L0|≤M/R<Q. The actual p-source and target-unit restrictions are those fixed in the profile sector. No claim for arbitrary nonseparated modulus weights.

For distinct prime short variables a,b there is gcd(a,b)=1; the common-factor layer g in R23 is exactly 1. Write b=a+L0 r0, 1≤|L0|≪M/R. After the exact CRT reciprocity from R23, extract the bounded-scale smooth Fourier phase and apply second Cauchy on (L0,a,r0,q2), keeping **a literal prime** in the outer sum. That outer count is O(M²Q). For each pair of frequencies h1,h2 and fixed q1'∼Q, the remaining inverse phase is
\[
 e_D(C'\overline{a+L_0r_0})\,e_D(C\overline{q_1}\,\overline{a+L_0r_0}),
 \quad D=a q_2,\quad C=\pm N L_0 h_1,
\]
where C' may depend on q1',h2 and other fixed labels. The coefficients R23 separated by log-fine boxes stay bounded with arbitrary-log/power-small costs. We keep q1∼Q and r0∼R summed together instead of completing only r0. Here q1 and q2 are literal prime labels; a prime≠q2 (actual unit/source support or the cross-contact deletion) so D is a squarefree product of two primes. The coefficient C is a unit: actual target N-unit, |L0|<min(a,q2), 0<|h1|<min(a,q2). Also r0→x=inverse(a+L0r0) mod D is injective on the actual r0 interval where defined since gcd(L0,D)=1 and R<D.

The q1-dependent masks q1|r0 or q1|b remove O(R+Q) pairs for each fixed other-label set: each r0 or b at these polynomial scales has O(1) distinct prime divisors in the Q dyad. Other q1,a,q2 unit masks are independent of r0 (exclude q1=a,q2), and q1'-dependent r0 masks can stay bounded r0 weights. Thus after deletion and bounded Fourier separation the relevant double sum is bounded by the unrestricted form
\[
 \sum_{r_0\sim R} A_{r_0}\sum_{q_1\sim Q,\ q_1\mathrm{\ prime}} B_{q_1} e_D(C\overline{q_1}x),
\]
with bounded coefficients, mod-D unit conditions and injective x. The phase independent of q1 is absorbed in A. This handles entire h-pair bank; Δ=0 need not be excluded in this particular bound.

## Averaged reciprocal energy supplies a new saving

For fixed D let E(D) count ordered quadruples of literal prime q1 labels Q<q_i≤2Q, all units D, with reciprocal equality modulo D:
inverse(q1)+inverse(q2')≡inverse(q3)+inverse(q4) mod D (the four labels in this count are independent, not the fixed modulus q2). Complete additive fourth moment of the inverse sum with bounded coefficients is at most D E(D), since C is a unit. Hölder over the injective r0 frequencies gives a bound
\[
 R^{3/4}(D E(D))^{1/4}
\]
for the double sum. This alone would not give a uniform saving on arbitrary modulus D; the crucial arithmetic gain is its average over the actual distinct literal primes a∼M and q2∼Q.

Clear four denominators from the reciprocal equality. The resulting integer is O(Q³) in absolute value. If it is zero, equality of two sums of reciprocals of two literal primes as rationals forces equality of the multisets (look at the valuation at a prime in either list; multiplicities 1 or 2 not divisible by these large primes). There are O(Q²) such quadruples. If the integer is nonzero, D=a q2 divides it, and the possible literal prime pairs a,q2 are bounded by its divisor count N^{o(1)}. Summing over all labels thus gives the genuine estimate
\[
 \sum_{a\sim M,\ q_2\sim Q\atop a,q_2\text{ prime, distinct}} E(aq_2)
 \ll (M Q^3+Q^4)N^{o(1)}\ll M Q^3N^{o(1)}
\]
since M≥Q. Restrictions only reduce the count. This uses the actual prime structure of the two variables, not an unverified bilinear trace-function conjecture.

Hölder once more over a,q2 bounds the sum of the double-sum absolute values by
R^{3/4}(M Q)^{1/4}(M Q)^{3/4}(M Q³)^{1/4}N^{o(1)}
= R^{3/4}M^{5/4}Q^{7/4}N^{o(1)}.
The removed O(R+Q) contact bank per fixed a,q2 is smaller here. Relative to individually completing r0 with a square-root bound and counting Q q1's, this saves M^{-1/4}Q^{-3/4}R^{3/4}, of size N^−1/16 at balanced quarter scales.

## Exact dispersion exponent

Multiply by the second-Cauchy outer count M²Q, the H² frequency-pair count, M/R choices of L0, and Q choices of q1'. The second square is bounded by
H² M^{17/4} Q^{15/4} R^{−1/4} N^{o(1)}.
Thus S≪H M^{17/8}Q^{15/8}R^{−1/8}N^{o(1)}. As in R23, the Poisson prefactor for the offdiagonal is K/(Q² R), canceling H up to N^{o(1)}, followed by the first Cauchy outer factor RK. The resulting normalized signed error is
\[
 |W|/N\ll (M^{1/8}Q^{15/8}R^{7/8}/K)^{1/2}N^{o(1)}.
\]
Its power exponent is .5625m+.9375q+.4375r−.5. At q=r=.25 it is −1/64+9(m−.25)/16. For q,r each within .0001 of .25 and m≤.276 the maximum exponent is −.015625+.014625+.0001375=−.0008625. All other R23 easy banks save strictly (R<M; raw Q M²<N; primitive centering plus divisor-contact error; diagonal Q²R/(K√M)<1; QR<K; positive interval boundaries). Choose smooth separations and arbitrary-power exponents smaller than these fixed margins. Therefore the genuine aggregate signed comparison is power-small (and hence arbitrary-log small) on the stated all-prime short-factor rectangles. This proof uses only the actual reciprocal equalities and Fourier fourth moment; no small fixed residue N assumption or unproved average Kloosterman bound was substituted.

## Scope

This pays an additional genuine complete-conductor sector with a literal prime short free factor above the quarter-scale modulus factors. It is stronger than the prior composite-only q-vdC sector on its stated profile, and includes fixed m just above .25 despite the old adverse exponent. Exact equality m=.25 still has R=M and loses the centered variance margin, and arbitrary nonseparated modulus coefficients, arbitrary higher-rank short composite configurations and wide grouping geometries require further estimates. The result is a signed aggregate on actual separated rectangles, not an exclusion of all pointwise negative discrepancies. General Goldbach remains unproved.

## Extension: all squarefree hard-rough short factors

The literal-prime restriction on the short variable can be removed at the same exponents, provided every prime divisor of t exceeds N^Y, with fixed Y>.027 (in particular Y=.08). The short coefficient remains arbitrary divisor-bounded. Keep the actual squarefree target-unit support, and separate common-factor layers g=(t,t') as in the original R23 identity. Write t=ga,t'=gb with (a,b)=1, b=a+L0 r0. Squarefreeness gives (g,ab)=1. Offdiagonal |L0|≪M/(gR), so only g≪M/R contributes. The unit masks in the original identity include (r0,g)=1; the CRT phases modulo a q2 and g combine to modulus D=ga q2=t q2, with the q1-dependent phase of the form e_D(C(r0)(h2 inverse(q1')−h1 inverse(q1))). On a q2 the varying multiplier is a unit times inverse(b); on g it is a unit times inverse(r0). Here L0 is nonzero and smaller than the smallest prime factor of a (also q2); the same is true of the nonzero h1 because H has exponent at most .0263+o(1). The fixed-target unit property supplies the remaining N-unit. Thus h1 is a unit mod D, and r0↦C(r0) is injective on the actual support by CRT and R<D. (If g=1 or a=1 the trivial component is omitted.) The q1-dependent contacts q1|r0 or q1|b again have O(R+Q) pairs, and fixed q1|t q2 exclusions are independent of r0. Hence the reciprocal fourth-moment estimate applies for each fixed g.

For this g the number of moduli D with multiplicities is O(MQ/g). Since q1 labels in the energy remain literal primes, rational reciprocal coincidences give O(Q²). For the nonzero cleared numerator O(Q³) there are N^{o(1)} possibilities for D dividing it, including factorization into a and q2 for fixed g. Consequently
\[
\sum_{a,q_2} E(gaq_2)\ll ((MQ/g)Q^2+Q^4)N^{o(1)}.
\]
Here D≪MQ. Applying Hölder in the same way, the sum of absolute double sums over a,q2 is
\[
\ll R^{3/4}\left(M^{5/4}Q^{7/4}/g+M Q^2/g^{3/4}\right)N^{o(1)}.
\]
The second-Cauchy outer number is O(M²Q/g²), and the L0 count is O(M/(gR)). Including H² frequencies and Q choices of q1' therefore bounds the squared g-bank by
\[
H^2 R^{-1/4}\left(M^{17/4}Q^{15/4}/g^4 +M^4Q^4/g^{15/4}\right)N^{o(1)}.
\]
The square roots are summable in g; the second term is no larger than the first at g=1 since Q≤M. Contact terms obey the same or smaller scale, as in the prime-short proof. This leaves the previous signed error exponent unchanged and proves the same conservative m-range [.251,.276] for **all squarefree hard-rough short coefficients**, not merely a grouped prime or a composite with a preselected small divisor. Neither exact m=.25 nor arbitrary joint modulus weights are covered. The hard-rough bound Y>.027 is a sufficient unit criterion, not an optimized threshold.

### Independent contact and common-factor audit

In fact for the stated hard-rough range g>1 cannot occur off the diagonal: g|t would give g>N^Y>N^.027, while nonzero L0 in b−a=L0 r0 gives g≪M/R≤N^.0261. Thus only g=1 is needed in this theorem. The prime-energy divisor argument above still applies when a=t is squarefree hard-rough instead of prime. The algebraic contact estimate for a general g, if the ranges are relaxed, is also explicit: after summing O(R+Q) contacts per fixed a,q2 the second square is ≪H² M⁴ Q³(R+Q)/(g⁴ R) times subpower factors. Its ratio to the first energy term is (R+Q)/(M^{1/4} Q^{3/4} R^{3/4}), which has a strictly negative exponent (at most −.187 on the stated boxes). The extension has no unpriced large-g contact contribution.
