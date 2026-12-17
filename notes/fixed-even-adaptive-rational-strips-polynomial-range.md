# Adaptive physical strips beyond the small-denominator range

GPT and ZL · 18 December 2026

For the actual full native Dickman-compensated pairing, the deletion of physical strips of radius **N^(−.170)/q²** extends from coprime q≤N^.100 to **all coprime q≤N^A**, for any fixed A. In addition, **all denominators N^.416≤q≤N^A**, including noncoprime ones, are harmless in absolute value. One may also delete the noncoprime denominators satisfying **gcd(q,N)≤q^(1−ε)** for any fixed ε>0, together with all q≤(log N)^B for any fixed B. This concerns the Lebesgue integral of the actual centered pairing at each sufficiently large fixed even N. It does not estimate the sign of the complementary integral.

The proof transfers to the actual joint native composite reduction and to the direct prime contrast: a finite linear combination with zero **joint** continuous product at the target suffices; individual profiles need not be centered. See the [native starting proof](fixed-even-full-long-liouville-coprime-strips.md) and [joint composite reduction](fixed-even-joint-long-composite-refund.md#4-stronger-alternative-center-both-arms-against-the-native-rough-anchor).

## 1. Bridge the hybrid density and the additive large sieve

Write X=N, L=log X, δ=X^(-.170), and b_q=δ/q². All sequences below consist of boundedly many literal prime slots per term with each prime >X^c, c>0 fixed, on the same compact physical interval. Their literal multiplicities are bounded. The allowed finite-rank native weights have bounded smooth log-coordinate extensions after the usual log-small collar; the statement also applies to a fixed smaller polynomial roughness floor. Keep the hard physical intervals in the result. Repeated polynomial factors or factors of N in the measured products can be removed with square norm O(X^(1−c)L^C), which is negligible for the fixed-target Fourier integral and for the dyadic estimates below.

For q in a dyad S≤q<2S below X^.416, use the common primitive height
     
    T_S = max(X^.831/S², X^.0005).
     
A literal frozen squarefree contact h≤q changes the remaining product scale to X_h=X/h and the primitive conductor cap to F≤2S/h. The rescaled frequency is hβ, so its phase slope stays ≤X^.830/S². Consequently the height exceeds the slope by a fixed power. The two inequalities required in the [native primitive estimate](fixed-even-full-long-liouville-coprime-strips.md#2-primitive-spectra-after-freezing-actual-contacts) hold throughout:
     
    F²T_S ≪ X^.8325/h² ≪ X_h,
    2 log X_h − (12/5+.0002) log(F²T_S)
       ≥ [2−.8325(12/5+.0002)] L
          + [2(12/5+.0002)−2] log h − O(1).
     
The bracket multiplying L is positive. This invokes the hybrid density bound in [Koukoulopoulos, equation (1.2)](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2), not a density statement only averaged over the targets. A frozen product always has at least one remaining polynomial prime slot: h≤X^.416, whereas the complete product is comparable to X. Even carrier slots may now be frozen; their fixed angles merely restrict the remaining smooth weights and gates. The primitive estimate supplies arbitrary log savings in energy for good nonprincipal modes and O(X L^C/h²) total energy at each frozen h. Its global bad list, taken up to conductor X^.416 and height X^.831 times a constant, contains only a log-power number of characters; every nonprincipal conductor on the list exceeds any fixed log power for sufficiently large X, as in the original proof.

For q≥X^.416 use only the ordinary additive large sieve. In each modulus dyad, with b_S=δ/S², the sum over the complete numerator fibers of the integrated squared transforms is at most
     
    O(b_S (X+S²) ||V||²₂) ≪ X^.998 L^C.
     
Indeed for every common β the centers in that dyad are separated by ≫S^(−2); enlarging the individual integrals to |β|≤b_S costs no cancellation for a nonnegative square. Cauchy handles the paired integrals even on any clipped subset of this union. Summing O_A(L) dyads pays the entire high-denominator union in absolute value.

## 2. Contact clearing and overlap clipping

Apply the exact d=(n,q), h=de Möbius/primitive expansion from the [native proof](fixed-even-full-long-liouville-coprime-strips.md#3-exact-contact-expansion-and-energy). For each fixed d,e its summed squared energy is ≪XL^C/(de³); each q has boundedly many active contact choices. This first removes the e>1 pieces and good nonprincipal pieces by Cauchy, including on any clipped subset. Discard also contacts containing a prime in a retained bad conductor or a prime of N. Only log-power many such primes are possible, and each active contact prime is >X^c; the reciprocal d factor gives a power saving. For contacts d1,d2 remaining in a retained pair write P=[d1,d2]. At p|P both numerator characters are principal and p∤N. The complete numerator sum on this CRT component is zero for exponent at least two and −1 for exponent one. Relative to complete-fiber energy, the latter removes φ(P) lifts. The resulting debt for each nontrivial pair is
     
    O(X L^C / (φ(P) √(d1 d2))).
     
Summing it over all nontrivial contact pairs saves a power: an individual contact prime costs p^(−3/2) on one side and p^(−2) on both. This calculation applies to the **complete** lower-denominator arcs even when q is noncoprime to N.

Only a clipped union, not the sum of complete arcs, is desired. Within a dyad the arcs are disjoint; between dyads give overlaps to the smaller denominator. For fixed q'<q two distinct reduced centers can overlap only if the nonzero cyclic integer difference a q'−a' q has absolute value at most 2δq/q'. With g=(q,q'), there are at most 2⌊2δq/(gq')⌋ nonzero multiples of g to check; for each there are at most g residue pairs. Hence for fixed q at most O(δq L) reduced numerators are clipped. This estimate has no additive floor-error term.

For fixed retained d_i,f_i (contact and primitive conductor), additive Parseval after β↦d_iβ bounds each per-numerator β product, including the two Gauss factors, by XL^C√(f1f2)/q². For this Parseval step 2d_i b_q<1, giving squared energy O(X L^C/d_i²) from one period of the rescaled sum. The clipped debt summed over q multiple of [d1 f1,d2 f2] is at most Xδ L^C times √(f1f2)/[d1 f1,d2 f2]. The contact primes were cleared from all retained bad conductors, so this denominator is [d1,d2][f1,f2]. The conductor ratio is at most one after canceling [f1,f2]; the contact sum of reciprocals of [d1,d2] is log-bounded (over the polynomial prime bands its Euler product is in fact bounded). Summing over the bad list and principals proves total clipping debt O(X^.830 L^C). One can thus use complete numerator sums for retained pairs before taking the physical union. Intersection of this lower-denominator union with the separately deleted high-denominator union has already been paid by the absolute high estimate.

## 3. Precisely which unfrozen noncoprime pairs survive

For d1=d2=1 let l=[f1,f2], and let e0 be the primitive conductor of the product numerator character ψ. The complete numerator sum is G_q. Write q=q_e q_o, where q_e contains exactly the prime-power factors of q supported on the primes of e0, and k=q_e/e0. Then G_q=0 unless v_p(N)=v_p(k) at every prime p|e0; if this condition holds,
     
    G_q = k · τ_(e0)(ψ) · ψ(q_o) · conjugate(ψ(−N/k)) · c_(q_o)(N).
     
This is ordinary CRT, followed by summing the k lifts of each unit residue at e0 and then the primitive Gauss sum. The formula for e0=1 is the Ramanujan sum. In particular the familiar coprime estimate is |G_q|≤√e0. The β integral for each q is independent of the numerator and at most XL^C. Thus, when at least one retained mode is nonprincipal, the earlier coprime summation gives O(XL^C/√l), negligible on summing the log-power bad list.

For noncoprime q use the [induced Gauss bound](fixed-even-prime-semiprime-coprime-physical-strips.md#4-what-the-result-leaves)
     
    |G_q| ≤ √e0 ∑_(j|(q/e0,N)) j.
     
After summing q over multiples of l with its outside two Gauss factors divided by φ(q)² this gives O(L^C/√e0); here ∑_(v≥1) gcd(v,N)/v²≤L^C and √(f1f2)≤l. On the subfamily gcd(q,N)≤q^(1−ε), the simpler bound |G_q|≤√e0 gcd(q,N)L^C instead gives O(L^C √e0/l^ε). The minimum of the two bounds is O(L^C l^(−ε/2)). This pays all pairs with a bad mode by their super-logarithmic l. The same reasoning gives uniform deletion for q/gcd(q,N)≥L^B with sufficiently large fixed B, taking the minimum of L^C/√e0 and L^(C−B)√e0. The log exponent B in this version must be chosen after setting up the bad list; it is not an assertion for every B. All separately included polylogarithmic moduli have no bad nonprincipal mode.

There is also a sharper restriction on the surviving **conductor**, not just on q. At a prime p|l write a=v_p(l), b_i=v_p(f_i), c=v_p(e0), and ν=v_p(N). The outside induced Gauss factors force the exponent of q there to be exactly a; each b_i=a except that b_i=0 is allowed when a=1. If c>0, the exact numerator formula requires ν=a−c. The local coefficient after multiplication by the two outside Gauss factors and division by φ(p^a)² is bounded by
     
    (1−1/p)^(−2) p^((b1+b2)/2−a−c/2)
       ≤ (1−1/p)^(−2) p^(−(a−ν)/2).
     
For c=0 the exact Ramanujan sum vanishes unless a≤ν+1, and at a=ν+1 it gives a factor p^(−1) in place of p^(−1/2); at a≤ν there is no loss needed. Extra primes of q outside l can occur only to exponent one, and the sum of their absolute coefficients is bounded by the Euler product with local additions |c_p(N)|/(p−1)², of size L^C. Thus the entire inducing-modulus coefficient of the pair is at most L^C √(gcd(l,N)/l). Together with the previous product-conductor bound, one may retain only pairs with both e0 and l/gcd(l,N) at most a sufficiently large fixed log power; any polynomial-size missing prime of l outside N creates a power saving, even if the two local characters are conjugate.

Finally the unfrozen principal–principal term has the coefficient μ(q)²c_q(N)/φ(q)² times the truncated continuous radial convolution. For q≤X^.100 extend β to the whole real line with a power-saving error by the bounded variation of the continuous physical profiles. For q>X^.100 bound the integrated principal product by O(X/L²) and use the absolute series tail: the absolute Euler weights have total O(S(N)) and mean log q=O(log L), as in the native note. Markov bounds their tail by O(S(N) log L/L). Thus the joint continuous identity suffices, without pretending the smallest β width exceeds X^(−1). A uniformly unestimated part still includes coherent high-density bad conductor pairs for which l/e0 almost divides N, as well as the dense complement away from these thin strips. For instance conjugates with q=f|N have the exact coefficient χ(−1) f/φ(f) before radial integration; the arithmetic estimate does not force it small. No whole-phase bound improves merely by deleting these strips.

## 4. The remaining bad pairs only need low zero heights

For this reduction work with the complete lower-q arcs: the clipping error in Section 2 was already paid without sign. In the primitive explicit-formula product, expand each prime-slot factor as a pole (if principal) plus its zero contributions. Let λ_i be the log-scale fraction of a prime slot; for the finitely many slots there is a fixed positive lower bound on each λ_i. In a term with some slot zero β₀<1−B log L/L, split the squared weight in that slot by
     
    X_h^(2 λ_i (β₀−1))
       ≤ L^(−c₁ B) X_h^((2−η₀) λ_i (β₀−1)),
     
where η₀>0 is fixed small relative to the strict density gap, and c₁>0 uses the least literal exponent and log X_h/log X. Weaken the other slots to the same exponent 2−η₀; the common-height Hölder estimate of the original primitive proof still lies strictly inside the density margin. This discards all such terms with arbitrary log savings by choosing B. Pole terms in a slot are naturally included as β=1, γ=0. What remains is a log-power number of tuples whose every actual zero has real part at least 1−B log L/L. This argument also pays mixed high/low-real-part choices, not just tuples made entirely from low-real-part zeros.

These surviving tuples have continuous product profiles obtained by inserting the individual zero densities u^(β₀−1+iγ) du/log u in the literal prime slots, with the actual weights and gates. One may reconstruct each finite profile under the same Mellin-to-additive transform: the smoothed profile on the physical product scale has nonstationary Mellin probe for |t|>T_S/4 because X|β|≪T_S by a power. Fourier separation in the log coordinates and explicit-formula kernels localize each input at its zero height; putting back the finite continuous profile therefore has arbitrarily log-small error on these physical frequencies. The number of tuples and smoothness factors cost fixed log powers. This is a replacement within the integrated smooth proof, not a pointwise prime approximation.

For a retained pair of tuples, freeze all but one prime slot on each side; choose a slot with maximum G=|γ| on the side that has it. In the physical product variables m,n their oscillatory factors are m^(iγ₁) n^(iγ₂), times constant phases from the frozen slots. For every total y=m+n, the phase in the overlap interval is γ₁ log m+γ₂ log(y−m). For opposite signs its first derivative has magnitude ≫G/X and is monotone on at most two pieces. For the same sign its second derivative has magnitude ≫G/X². Both variables are bounded above and below by positive constant multiples of X. The continuous convolution at every y is therefore O(XL^C/(1+G)^.5) by the derivative estimates for oscillatory integrals. Indeed the remaining scores and the amplitude powers have bounded variation with log-power bounds, and the frozen variables have bounded total harmonic mass. The same bound applies after integrating the convolution against the exact symmetric-β kernel
     
    sin(2π b_q(y−N)) / (π(y−N)),
     
at a further log-power cost, since this kernel has L¹ norm O(L) on the compact y-range. This avoids replacing β by a full integral in widths smaller than 1/X. The absolute inducing-modulus coefficients of each retained character pair are at most L^C by Section 3, even at noncoprime q. Summing the log-power tuple list shows that every contribution with G>L^K is o(H) once K is chosen sufficiently large. Thus the only unfrozen bad pairs still needed are formed from near-one zeros of **polylogarithmic height**, with the conductor restrictions above. For the exact coherent low-zero terms no sign is asserted.

### A dyadic exceptional-target refinement

On X<N≤2X use a single enlarged log-power near-one/low-height bad list for the whole dyad. Let Y=exp(c₀ log X/loglog X), with c₀ sufficiently small for the chosen near-one cutoff. The classical zero-free region and [Landau–Page](https://doi.org/10.1112/plms/s2-39.1.116) leave at most one surviving zero among primitive conductors below Y, a simple real zero of a real character. If l≥Y and l/gcd(l,N)≤L^B, N must be divisible by one of the integers l/j≥Y/L^B with integer j≤L^B. Counting multiples over the log-power list of pairs excludes at most O(X exp(−c log X/loglog X)) targets in this dyad for some c>0. Outside that sparse family a surviving nonprincipal pair can only be the diagonal of the single possible small real character: a cross with a principal has e0=l and is already negligible. This reduction does not assert that the real zero exists or that its coherent diagonal has a favorable sign. The zero-free, real-diagonal-free case deletes the entire thin rational union outside the stated exceptional targets, not the dense complement.

More explicitly, for the full thin rational union on those targets, the sole remaining character, if present, has conductor f<Y and real zero β₀. All slots of each of its surviving tuples must choose that same zero. Its continuous profile for a rank-j product at x is exactly (−1)^j x^(β₀−1) times the ordinary rank-j profile: the product of the literal slot powers is the physical product power. Write M_L for an ordinary left rank-five profile, and M_R^alt=Σ_j(−1)^j M_(R,j) for the alternating literal-rank profile of the weighted right term. The resulting real diagonal for each paired term is
     
    −χ(−1) B_f(N) ∫ x^(β₀−1) (N−x)^(β₀−1) M_L(x) M_R^alt(N−x) dx,
     
where B_f(N)/S(N) is the product of −1/(p−2) over odd p|f with p∤N, multiplied by an even local factor. This factor is 1 if f is odd or v₂(N)≥v₂(f), −1 if v₂(N)=v₂(f)−1 with f even, and zero otherwise. To verify this, q=fm with (m,f)=1 and squarefree m, so the coefficient before radial integration is χ(−1) f c_f(N)c_m(N)/(φ(f)²φ(m)²). Since f=X^o(1), the tail q>X^.100 is negligible by the same absolute Euler-weight log-moment estimate applied to m, while for the small q the β integral can be extended with the same bounded-variation estimate (the zero is real). Taking the local factors at f gives the displayed formula, using the actual odd-squarefree and 2-adic form of a primitive real conductor. For f|N the coefficient B_f is exactly S(N), so the explicit form is not a smallness assertion. The formula is applied linearly when the left and right profiles differ across the two arms.

## 5. A bilateral subterm at the natural width near the square root

A separate estimate works on a **single** dyad X^(.5)≤S≤2X^(.5), q∈[S,2S), |β|≤.01/X. Keep on each arm only the exact actual terms with d=(n,q)≥X^.145, not an artificial primitive approximation to them. Their fixed-target bilateral pairing is o(H), uniformly for these dyads even without (q,N)=1. This width is of order 1/X, rather than δ/q², but the two large contacts are indispensable to the present estimate.

For every frozen h=de≥X^.145 take T=X^.001. The additive phase slope is bounded, while primitive conductors are capped by F≤2S/h. Now the uniform density gap is
     
    2(1−u) − (12/5+.0002)(1.001−2u) > .0034,    u=log h/log X≥.145.
     
The hybrid mean inequality is again at scale X/h. The bands in this one dyad are disjoint, so no clipping error occurs. Remove e>1, good modes, and the boundedly many polynomial primes dividing a bad conductor or N by the same energy estimates. Every retained pair has P=[d1,d2]>1; the complete numerator phase and the convergent contact debt from Section 2 finish the proof. This does not control any of the remaining pieces with d<X^.145 on at least one side and is not a bound on the entire natural-width annulus.


## 6. A one-contact sector with a logarithmic buffer below the square root

There is a complementary window with prime q∼S, X^.49≤S≤X^(.5)/L^B, and |β|≤.01/X, for B sufficiently large. Keep the true right terms divisible by q and the full true five-prime left sequence. Every left literal prime slot is smaller than q, so the left product is a unit. A right term divisible by q has rational phase one and its transform at β is O(X/q), by bounded literal multiplicity. If q|N, each left product is a unit so the complete numerator sum is exactly −Â(β) by the Ramanujan sum. Combining the trivial left transform with the right bound and the physical width costs O(X/q); there are O(1) such q.

For q∤N exactly sum the numerator phase on the left:
     
    Σ_(a mod q, a≠0) Â(a/q+β)e(−Na/q)
      = q Σ_(m≡N mod q) A(m)e(βm) − Â(β).
     
Its principal discrepancy is only Â(β)/(q−1); the other part is bounded by q times the ordinary genuine residue error E_q on the left. The paired integral therefore costs O(E_q) per q, apart from the summable principal contribution O(X/q²). To sum E_q, split the true five-prime product into two genuine independent dyadic blocks M,K with MK comparable to X and each <X^(1−c) for fixed c>0. Since the q are prime, all nonprincipal characters are primitive. Character orthogonality and Cauchy followed by the multiplicative large sieve give
     
    Σ_(q∼S prime) E_q
      ≪ (1/S) [(M+S²)(K+S²) MK]^.5 L^C
      ≪ S√X L^C.
     
The literal hard product endpoints can be kept with truncated Perron at half-integral cutoff, height X^C for a sufficiently large fixed C; its kernel costs a log and does not affect the large-sieve coefficient norms. The estimate holds uniformly in the cutoff and in the allowed β, by partial summation for the latter. The dyadic sums and all logarithms are absorbed by the buffer B. Hence this is another genuine o(H) projection at width comparable to 1/X. It neither reaches unbuffered prime q∼√X with one contact nor provides the sign on the rest of the annulus.
