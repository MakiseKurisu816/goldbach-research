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


## Further extension: squarefree hard-rough short modulus group

The literal-prime restriction on the \(Q\)-factor of the modulus can also be removed on the same conservative angular rectangle, when that factor is squarefree and all its prime factors exceed \(S=N^{.08}\). Keep separated coefficients \(\lambda_q\nu_r\), squarefree target-unit short variables \(t\) with prime factors exceeding \(S\), and the genuine SW short-coefficient hypothesis from R23 (prime factors or fixed grouped products with audited SW); divisor boundedness alone does not imply the required centering. Write \(Q,R,M,K,H\) as above. We detail the additional contacts; all estimates allow \(N^{o(1)}\) factors and fixed separation losses smaller than the indicated margins.

In fact \(g=(t,t')=1\) automatically on the distinct-short-variable bank: \(g\mid(t'-t)\), \(r\mid(t'-t)/g\) after the actual unit restriction, so \(g\ll M/R\le N^{.0261+o(1)}\). A nontrivial \(g\) would exceed \(S\).

* If \(q_1,q_2\) share a prime \(p>S\), their common divisor \(c\) gives \(t\equiv t'\pmod{cr}\), since the actual rows have \((N,q_1q_2r)=1\) and \((q_i,r)=1\). Now \(cr>M\) with fixed slack, forcing \(t=t'\). The raw \(J_1\) bank is \(O(N^{1+o(1)})\), counting the divisor multiplicity of the nonzero integer \(N-tx\) for each actual pair \(t,x\). This includes \(q_1=q_2\). The number of \(q\)-pairs sharing any prime \(>S\) is \(O(Q^2/S)\), by summing over the common prime; all relevant prime divisors have size at most \(2Q\), so the integer dyadic count is \(O(Q/p)\). In \(J_2\) the one congruence in \(x\) has \(O(K/(QR))\) solutions (strict \(K>QR\)), and the second main denominator is \(1/\phi(q_2r)\ll N^{o(1)}/(QR)\). Thus its shared-\(q\) bank is \(O(KM^2/(RS)\,N^{o(1)})\). The same bound in \(J_3\) follows from its two main denominators and \(O(K)\) values of \(x\). After first Cauchy these deletions are power-small.
* For coprime \(q_1,q_2\), delete the raw \(J_1\) contact \((q_2,t)>1\). The number of \((q_2,t)\) pairs sharing a prime \(>S\) is \(O(QM/S)\); then \(O(QR)\) choices of \(q_1,r\), \(O(M/R)\) compatible \(t'\) and \(O(1)\) possible \(x\) in the CRT class, since \(Q^2R>K\). Therefore the raw cost is \(O(Q^2M^2/S\,N^{o(1)})\). Its largest exponent is \(.5002+.552-.08=.9722\), safely below the relevant variance threshold \(N\). In the zero-frequency main the same contact costs at most \(KM^2/(RS)\,N^{o(1)}\), by the factor \(K/(Q^2R)\). Other analogous exclusions can be kept exact or charged in this way.
* In \(J_2\) and \(J_3\), the ordinary unit counts use inclusion-exclusion over the composite moduli, with \(N^{o(1)}\) divisor factors. For pairwise coprime \(q_1,q_2,r\), their main coefficients are precisely the same as in the prime-modulus-factor proof: the density of the \(q_2\)-unit condition in a \(q_1r\) progression is \(\phi(q_2)/q_2\); \(J_3\) has joint unit density \(\phi(q_1q_2r)/(q_1q_2r)\). In \(J_2\) the total endpoint remainder is \(O(QM^2N^{o(1)})\), in \(J_3\) it is \(O(M^2/R\,N^{o(1)})\). The replacements of \(A_{q_i r}\) by \(A_r\) have uniform contact cost \(O(M/S\,N^{o(1)})\), since \(q_i\) has boundedly many prime divisors \(>S\). The resulting variance main is unchanged. One can restore all \(q_1,q_2\) in that main: the pairs sharing a prime \(>S\) cost \(O(KM^2/(RS)\,N^{o(1)})\) as above. For each fixed \(r\), there are \(O(Q/S)\) choices of \(q_i\) not coprime to \(r\); restoring these in the common main has the identical bound. All estimates use actual short residue-class totals, bounded individually by \(O(M/R\,N^{o(1)})\), and short SW/BDH as in R23.

On the remaining bank, \(q_1,q_2,r\) are pairwise coprime, \(t,t'\) are units where needed and \(t,t'\) are coprime off the diagonal. The same CRT reciprocity formula holds without requiring \(q_1,q_2\) to be prime. In the diagonal short-variable bank the modulus for completing \(r\) is \(t\), and the Weil estimate and divisor-summed diagonal bound from R23 use only the unit and size properties of \(q_1,q_2\). Off the diagonal, \(t=a,t'=b=a+L_0r\); \(D=aq_2\) is squarefree and all its prime factors exceed \(S\). Thus \(|h_1|<S\) and \(0<|L_0|<S\) ensure the phase multiplier is a unit, and the inverse \(r\mapsto(a+L_0r)^{-1}\bmod D\) is injective on the relevant interval.

After second Cauchy fix the other labels \(a,q_2,L_0,h_1,h_2,q_1'\). The \(q_1\)-dependent masks \((q_1,r)>1\) or \((q_1,b)>1\) have \(O(Q/S)\) choices per \(r\), since each such integer has boundedly many possible prime factors \(>S\). All \(q_1\) masks involving only the fixed labels remain in the common \(q_1\) polynomial. Even if one drops a \((q_1,q_1')>1\) bank, its count is \(O(QR/S)\); coprimality between \(q_1\) and \(q_1'\) is not required by the expanded correlation. The \(q_1'\) masks depending on \(r\) stay inside its bounded weight. Consequently the total removed contact bank per fixed labels is \(O(QR/S\,N^{o(1)})\). After summing \(a,q_2\) and multiplying by the outer count \(M^2Q\), \(M/R\) possible \(L_0\)'s, \(Q\) labels \(q_1'\) and \(H^2\) frequencies, its second square is \(O(H^2 M^4Q^4/S\,N^{o(1)})\). Relative to the energy square \(H^2M^{17/4}Q^{15/4}R^{-1/4}\), this is at most \((QR/M)^{1/4}/S\cdot N^{o(1)}\le N^{-.0177+o(1)}\).

The additive fourth moment still enjoys exactly the needed average even for general positive integers \(q_j\sim Q\). Fix an ordered pair \(q_1,q_2\) and write its positive rational reciprocal sum as \(u/v\) in lowest terms. Any pair satisfying the same rational equality obeys
\[
  (u q_3-v)(u q_4-v)=v^2.
\]
Both factors are positive integers (the reciprocal of each \(q_3,q_4\) is strictly smaller than their sum). There are \(O(\tau(v^2))=N^{o(1)}\) choices, since \(v\le 4Q^2\). Thus rational quadruples number \(O(Q^2N^{o(1)})\), replacing the earlier prime-only multiset argument. For nonzero cleared numerator, it is still \(O(Q^3)\) in absolute value and divisible by \(D\). Factoring \(D=aq_2\) costs only another divisor factor even when both labels are composite. Hence
\[
 \sum_{a,q_2}E(aq_2)\ll (MQ^3+Q^4)N^{o(1)}.
\]
The preceding fourth-moment and Hölder proof gives the same signed power-saving exponent \(.5625m+.9375q+.4375r-.5\le-.0008625\) on the rectangle. This is therefore an actual split-modulus comparison with a squarefree hard-rough composite short variable and a squarefree hard-rough composite \(Q\)-factor, with the specified genuine short SW centering and separated modulus weights. It is not a bound for arbitrary nonseparated modulus masks or an unrestricted fixed-target Type IV estimate.


## Strict asymmetric region, including an exact-quarter short-variable angle

The energy average does not require \(Q\le M\). Retaining both terms is important when \(Q>M\). In the hard-rough composite-factor setting above put \(k=1-m\) and \(s=N^Y\), where \(Y\) is a fixed positive lower bound on the prime-factor angles of \(t\) and \(q\) (the example uses \(Y=.08\)). Define
\[
 \delta_H=2q+r-k,\quad
 E_1=\tfrac9{16}m+\tfrac{15}{16}q+\tfrac7{16}r-\tfrac12,\quad
 E_2=\tfrac12 m+q+\tfrac7{16}r-\tfrac12 .
\]
One conservative sufficient open angular region for the same comparison is
\[
 \begin{gathered}
 q,m>Y,\quad r>0,\quad 0<m-r<Y,\quad q+r<k,\\
 0<\delta_H<Y/2,\qquad \delta_H<m/2,\qquad E_1<0,\quad E_2<0 .
 \end{gathered}
\]
As above, impose actual target units, short-coefficient SW/BDH, and separated modulus coefficients on genuine central boxes. All inequalities have fixed strict slack before taking the asymptotic parameter to infinity. The region may be further enlarged by paying the second contact bank relatively, rather than by the direct estimate used here.

Here are the easy-bank margins for this region. The centered variance and equal/shared-\(q\) raw bank save by \(R/M<1\) (with arbitrary-log saving from SW). The J2/J3 shared or restored-contact main estimates save \(s^{-1}\) in normalized variance. J2 endpoint error gives \(QR/K<1\), and J3 endpoint error \(1/K\). Cross \(q_2/t\) contact gives normalized variance \(Q^2R/(Ks)=N^{\delta_H-Y}\); the raw count \(O(Q^2M^2/s\,N^{o(1)})\) holds even for \(M<Q\), since the shared prime is at most \(2\min(M,Q)\) so both dyadic counts are \(O(M/p),O(Q/p)\). In the diagonal \(t=t'\) bank completion gives \(Q^2R/(K\sqrt M)=N^{\delta_H-m/2}<1\). The Poisson frequencies have \(H=N^{\delta_H+o(1)}<s\), the difference multiplier has \(|L_0|\ll M/R<s\), and any nontrivial gcd of two distinct short variables would exceed \(s\), contradicting \(g\ll M/R\). Thus all the exact reciprocal-phase units and injectivity hold.

The energy estimate now has two separate terms:
\[
 \sum_{a,q_2}(DE(D))^{1/4}
 \ll (M^{5/4}Q^{7/4}+MQ^2)N^{o(1)}.
\]
The second Cauchy square is at most
\[
 H^2 R^{-1/4}(M^{17/4}Q^{15/4}+M^4Q^4)N^{o(1)}.
\]
Following Poisson cancellation of \(H\) and the first Cauchy normalization gives signed error \(O((N^{E_1}+N^{E_2})N^{o(1)})\) relative to \(N\). The explicit second-Cauchy contact square \(H^2M^4Q^4/s\) gives the additional normalized error \(O((Q^2R/(K\sqrt{s}))^{1/2}N^{o(1)})\), power-small because \(\delta_H<Y/2\). The estimates thus do not rely on replacing the second energy term by the first.

For instance \(m=.25,\ q=.2501,\ r=.2499,\ Y=.08\) satisfies the strict region: \(\delta_H=.0001\), \(m-r=.0001\), and
\[
 E_1=-.015575,\qquad E_2=-.01556875 .
\]
This legitimately includes a short variable at exact quarter angle if the separated modulus factors are slightly asymmetric. It does **not** include the three equal angles \(q=r=m=.25\), where both the first variance margin and the positive-frequency condition lose their strict slack. No unrestricted Type IV theorem or arbitrary nonseparated modulation follows.
