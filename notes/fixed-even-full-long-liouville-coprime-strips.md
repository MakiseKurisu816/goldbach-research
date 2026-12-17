# Coprime physical strips for the full native long Liouville pairing

GPT and ZL · 18 December 2026

Take the original fixed-K=18 positive left source and the **entire** actual long right chart, not just the smaller prime-versus-balanced-semiprime branch. After subtracting its exact continuous principal profile by a small prime compensator, the paired physical strips of radius **N^(−.170)/q²** around every reduced a/q with **q≤N^.100 and (q,N)=1** contribute **o(H)** at each sufficiently large fixed even N. Here H=S(N)N/log²N. The new issue is that the denominator may contain genuine prime factors of **both** measured products. We remove those contacts by summing the fixed-target numerator phase. No lower bound is asserted on the complementary integral.

## 1. Exact native compensation

Use the [original long gate](fixed-even-adaptive-long-rough-and-signed-target.md) z_*=(.59766−r_native−v_native)/3 fixed in each right carrier cell. As before n=rvw, and retain the true primes r,v, physical interval [.001N,.999N], score ρ(r,n), and all actual terminal factors above N^z_*. The right coefficient is the signed Liouville weight on those terminals plus
     
    ρ_D(log w/(z_* log N)−1)·1_(w prime),
     
with the very same carrier score. Here ρ_D is the Dickman function, not the carrier score. For each fixed r,v and radial value of w, the true rank-j continuous terminal density is s_j(log w/(z_*log N))/log w, by the unordered literal prime simplex and a change of logarithmic variables. The delay equation
     
    s′_j(t)=s_(j−1)(t−1)/(t−1)
     
and the initial value −1 of the alternating sum on 1<t<2 imply ∑_(j≥1)(−1)^j s_j(t)=−ρ_D(t−1). The compensator therefore cancels the whole right continuous principal profile pointwise, not just its dyadic average.

The **whole actual** compensation is nonnegative and less than **1.16×10^(−11) H+o(H)**. Indeed t>10+o(1) on the whole chart, ρ_D(t−1)≤1/9!, and the actual forward prime upper uses D≥.08490, ∫ρ/(rv)<.0183, the positive left angle mass <9.746×10^(−6), and coefficient 2/D. This bound concerns the full fixed-N convolution, not a sign or smallness for the prime compensator on individual frequency strips.

Use the raw true positive five-prime sequence A on the left. One can impose both side unit masks at N; if a polynomial prime belongs to both physical summands at m+n=N it divides N, so the cross contact adds no restriction there. Removing the individual masks changes each physical sequence only on O(N^(1−c)) rows for a fixed c>0, harmless by Parseval. The same is true of repeated polynomial primes; in the proof take both measured products squarefree. Carrying these masks separately inside a different rowwise frequency projection is not claimed equivalent to this physical arc decomposition. The native chart has max terminal rank 16 for large N, every literal prime factor exceeds N^.029, and any product of frozen contacts of size ≤N^.100 leaves polynomial prime slots. In particular r,v cannot themselves be denominator contacts on this range.

## 2. Primitive spectra after freezing actual contacts

Write X=N, L=log X, Q=X^.100. In a dyad S≤q<2S use T_S=X^.831/S² and b_S=X^(−.170)/S² as a common height and upper physical width. Each exact width is b_q=X^(−.170)/q². Distinct reduced centers are at least 1/(q q′) apart, and (b_q+b_q′)q q′≤2X^(−.070), so the physical arcs are disjoint. For either raw additive sequence V (left or compensated right), an integer h supported on literal contacts, and primitive character χ*, put
     
    V_(h,χ*)(β)=∑_(h|n) V(n)χ*(n/h)e(βn).
     
Here h is squarefree and h≤Q. Freeze its literal slots before smoothing. Remaining multiplicities are bounded; the remaining product scale is X_h=X/h and the physical frequency is βh. In a modulus dyad q∼S the primitive conductors encountered for this frozen product are at most 2S/h. The good/bad estimates of [the earlier coprime-strip proof](fixed-even-prime-semiprime-coprime-physical-strips.md#2-good-primitive-characters-cost-arbitrarily-small-energy) apply uniformly at that scale:
     
    ∑_(f≤2S/h, χ* primitive) ∫_(|β|≤b_S) |V_(h,χ*)(β)|² dβ
       ≪ (X/h²)L^C.
     
For the good nonprincipal characters the bound has arbitrary logarithmic savings instead of L^C. Here is why the replacement of scale is legitimate. The physical phase slope is still at most X^.830/S², independent of h, so the same height T_S is available. The change β↦hβ costs 1/h after the primitive Plancherel factor X_h. With the hybrid density exponent 12/5+ε from [Koukoulopoulos, equation (1.2)](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2), the margin at h=1 is 2−(.831)(12/5+ε)>0, and at h>1 it increases by (2(12/5+ε)−2)log h/L. Indeed the density argument uses log((2S/h)²T) in place of log(Q²T), while the common-height zero weight uses X_h. Use a single global bad list: conductors f≤Q, zeros |γ|≤X^.831 and β_zero≥1−B log L/L. It has log-power cardinality, and each nonprincipal bad conductor exceeds L^K for any fixed K, by the zero-free and Siegel argument in the earlier proof. For this near-one count the generous global height still gives a log-power list; the estimates for the good modes use the smaller T_S. This global list contains the exceptional characters needed in each frozen estimate.

For errors from smoothing or Λ/log replacements on remaining slots, the hybrid mean inequality costs X_h+(2S/h)²T_S≪X_h; the standard log-window proof or [Koukoulopoulos, Lemma 3.1](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=8) suffices. The product errors have arbitrary logarithmic savings in squared coefficients uniformly over h. Frozen literal angles are not perturbed; any constraints with these now-constant angles just clip another genuine interval. Principal f=1 in the frozen products may be retained with its full Parseval norm. In the unfrozen right product, the exact whole continuous compensation instead makes this principal contribution negligible on the arcs. Mollify the bounded Dickman score to log-small precision before taking derivatives; after freezing other slots its Lipschitz error has the same log-small continuous and discrete size. Mixed pole-and-zero terms at low Mellin heights are paid by ordinary prime distribution, and at higher heights by decay of the pole kernel, as in the earlier proof. These estimates use the same character on every remaining genuine slot. No average over N is used.

## 3. Exact contact expansion and energy

To avoid treating a nonunit as unit, group the squarefree n in V̂(a/q+β) by d=(n,q), so d is squarefree. With m=n/d, expand e(am/(q/d)) on the units modulo q/d. For a character χ modulo q/d use its primitive χ*, conductor f. Unfold the restriction that m is a unit after taking the primitive twist. The exact contribution with this d is
     
    1/φ(q/d) ∑_(χ mod q/d) τ_(q/d)(conj χ) χ(a)
       ∑_(e|q/d, (e,d)=1) μ(e)χ*(e) V_(de,χ*)(β).
     
Here the symbol e in the inner divisor sum is an integer. The formula follows because squarefree n gives (m,d)=1 and n=de·(n/de); the remaining restrictions on m are Möbius inclusion–exclusion. A nonzero summand has squarefree de dividing the actual product, with all its primes ≥X^.029; for each q the number of supported (d,e) is bounded by a constant. If χ*(e)≠0 then (f,e)=1.

Fix d,e, let h=de, and sum squared energy over reduced numerators and q in a dyad. The lift from mod q/d costs at most d, reduced numerator orthogonality costs φ(q/d), and |τ_(q/d)|≤√f. Necessarily q is a multiple of h f; the weighted sum of f/(q/d) over these moduli is O(1/e). Thus the total transfer factor for a given primitive spectrum in Section 2 is O(L^C d/e). Combining the frozen estimate, the squared energy for fixed d,e is
     
    ≪ XL^C/(d e³).
     
Summing the energies for e>1 saves a fixed power because e contains at least one polynomial prime; for d the reciprocal sum is at most logarithmic, and each modulus has boundedly many active choices. Hence all e>1 terms are harmless even before any target-phase cancellation. For e=1 retain the principal and bad primitive modes only: the good nonprincipal terms have arbitrary log savings even after summing d. Any product with a discarded piece is negligible by Cauchy and the full actual additive norms, together with the above bounds for the retained projections.

## 4. Sum the same-target phase before absolute values

The pair of retained **unfrozen** terms d1=d2=1 is exactly the primitive conductor-pair calculation of [the earlier coprime theorem](fixed-even-prime-semiprime-coprime-physical-strips.md#3-exact-same-target-cancellation-and-the-contact-correction). On the right the exact compensated principal is negligible; a right bad conductor therefore divides the lcm of the two primitives and is larger than any fixed power of L. For each inducing modulus the β integral in its own interval is at most the product of the two full additive Parseval norms, so the widths need not be equal across moduli. Summing the exact numerator Gauss factors over the inducing moduli pays these pairs.

For the contact terms first remove any d containing a prime dividing any of the log-power many retained bad conductors. Its squared energy from Section 3 is at most XL^C/p for that polynomial p, summed over the other factors of d. A Cauchy estimate pays this power-saving part. For any remaining pair d1,d2 with P=[d1,d2]>1, both primitive numerator characters are independent of the CRT components at every p|P. Summing e(−Na/q) over those components gives c_(p^ν)(N), p^ν∥q, which is 0 if ν>1 and −1 if ν=1 because (q,N)=1. The β spectra themselves do not depend on the numerator. Thus the only contributing q are squarefree at P; after the exact sum, the remaining numerator fiber has no φ(P) repeated lifts. The Section 3 energy on each side is consequently divided by φ(P). Summed Cauchy for this fixed pair gives
     
    ≪ XL^C/[φ(P)√(d1 d2)].
     
Summing these debts over all nontrivial pairs saves a fixed power: a prime p≥X^.029 occurs on one side with cost ≪p^(−3/2), or both with cost ≪p^(−2). The factors P/φ(P) are log-bounded; extending the positive sum to an Euler product gives a power-saving excess above its empty term. This handles distinct simultaneous denominator contacts as well as shared ones, and proves the stated full coprime strip deletion.

The result is an exact arithmetic reduction:
     
    Λ_* = (fixed-N physical complementary integral of the compensated contrast)
          − (whole actual nonnegative prime compensation) + o(H).
     
The second item is bounded above in Section 1. The first still includes noncoprime denominators and the dense remainder. In particular a uniform lower of −1.80598×10^(−6)H for the complementary pairing would suffice for Λ_*≥−1.806×10^(−6)H; this lower is not proved. This result does not change the fixed-even ledger or claim Goldbach.

## 5. A positive projected main for the genuine rank-four detector

The same contact proof applies without principal compensation when one **retains both principal modes** and pays every other pair. For example let the right sequence instead be the actual W4 score in [the joint-divisor note](fixed-even-long-joint-divisor-rank-detectors.md#1-two-subset-tests-isolate-rank-four), with the identical original carriers, score and native floor. It is a bounded smooth function of the literal rank-4 prime angles; neither the freezing nor the nonprincipal estimates change. In the contact argument both unfrozen principals are included in the retained lists. On the same adaptive coprime union, the only additional surviving interaction is principal against principal of the **unfrozen** products.

Write M_A, M_4 for the two exact continuous physical product profiles. The projected integral is
     
    [∏_(p∤N)(1−1/(p−1)^2)] · ∫ M_A(x) M_4(N−x) dx + o(H).
     
For squarefree q coprime to N, the principal Gauss factors and complete numerator sum give μ(q)^2 c_q(N)/φ(q)^2; the omitted series tail is absolutely power-small. Extend the principal β integrals to the real line: the exact continuous profiles have suprema and total variation O(1/L) on the common bounded physical interval after factoring its scale, as seen by freezing all but one literal slot. The omitted Fourier tails outside even the smallest b_q are negligible using ordinary integration by parts (including the two hard endpoint jumps). In particular this is a positive same-target principal main with size
     
    (φ(N)/N) H · (native W4 angular mass + o(1)).
     
The coefficient φ(N)/N arises by removing the p|N local factors p/(p−1) from the full binary singular series. The spectral errors above can be taken smaller than any fixed reciprocal power of log N (times X), so the principal contribution is positive for large N on this restricted union. The total W4 pairing may still include a negative complementary contribution; this is not a uniform full rank-four lower. One can make this projected contribution a fixed fraction of H for **every** sufficiently large even N by adding all reduced q≤L^B, whether or not coprime, with the same width and any fixed B. All true labels are units there and those primitive characters are good by the small-conductor zero-free and real-zero bounds. For the compensated contrast the added strips still contribute o(H). For W4 their principal coefficients instead extend the small-modulus part to the binary singular series. To bound the omitted tail, put a(q)=μ(q)^2 c_q(N)/φ(q)^2. Then ∑|a(q)|≤3 S(N), by the local factors for p not dividing N and ∑_(p odd)1/(p−1)^2≤π²/24. The mean log q under the normalized absolute Euler weights is
     
    ∑_(p|N) (log p)/p + O(1) ≤ log L+O(1)
     
by the prime harmonic estimate below L and ∑_(p|N) log p≤L above L. Markov gives ∑_(q>L^B)|a(q)|≤(3.03/B)S(N) for all sufficiently large N. The coprime part at larger q only includes a subcollection of this tail. Taking B=10000 and the directed rank-four angular lower therefore gives a strictly positive **projected W4 contribution >.1772×10^(−6) H+o(H)** on the union of coprime and small-denominator strips. No sign is asserted outside that union. In particular this band credit is not a bound for the entire W4 count.

The same calculation applies to the fixed-rank terms of the nonnegative combined detector when retaining their principal profiles separately.
