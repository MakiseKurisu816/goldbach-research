# Coprime physical strips for the same fixed-even prime–semiprime contrast

GPT and ZL · 18 December 2026

For the actual signed right contrast and literal left sequence of [the binary-strip note](fixed-even-prime-semiprime-binary-physical-strips.md#1-the-actual-contrast), the physical strips of radius **N^(−.370)** around all reduced a/q with **q≤N^.100 and (q,N)=1** together contribute **o(H)** for every sufficiently large fixed even N, where H=S(N)N/log²N. No restriction to smooth q is needed. The bound uses the same target in the numerator sum, and concerns the raw literal left sequence, not the wheel contribution on these individual strips. It does not control the dense complementary phase or prove the missing signed correlation.

## 1. Sequences, primitive coefficients, and units

Put X=N, L=log X, Q=X^.100 and T=X^.631. Let U be the true five-prime left coefficient F_+−2F_−, supported on the original physical interval, and let R be the true r v terminal contrast prime minus the matching long balanced semiprime weight. The continuous right product densities are equal at fixed r,v and terminal value; the score is the same and the radial interval is common. We use B̂(β)=∑_n B(n)e(βn) and e(x)=exp(2πix). All strips with the indicated modulus range are disjoint (distance between distinct reduced centers at least Q^(−2)). The exact paired integrand on a strip is e(−N(a/q+β)) Û(a/q+β) R̂(a/q+β).

Use τ_q(χ)=∑_(b mod q) χ(b)e(b/q). For unit n the numerator expansion of e(an/q) is φ(q)^(−1)∑_χ τ_q(conj χ)χ(a)χ(n). If χ is induced from primitive χ* of conductor d, put v=q/d. Its Gauss factor is zero unless v is squarefree and (v,d)=1, and otherwise τ_q(χ)=μ(v)χ*(v)τ_d(χ*) by the Chinese remainder theorem and the primitive Gauss sum. In particular |τ_q(χ)|=√d on that support. Define the *ideal* transform by inserting the full primitive twisted sequence χ*(n) into this expansion. The right sequence is unit for every q≤Q (its least literal prime exponent exceeds .100), so the ideal and actual transforms agree there. On the left the only possible nonunit literal label is p1∈[X^.067,X^.080]. A q of this size contains at most one such prime and only to the first power. Section 3 handles that contact without imposing an artificial unit condition.

## 2. Good primitive characters cost arbitrarily small energy

For B large, call a nonprincipal primitive character of conductor d≤Q bad if it has a zero with |γ|≤T and β≥1−B log L/L. The hybrid density estimate in [Koukoulopoulos, equation (1.2)](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2) bounds the number of bad characters by a power of L depending on B. It also pays the integrated contribution from the remaining characters: the exponent margin is
     
    (.200+.631)(12/5+.0002)<2.
     
Each bad conductor exceeds L^K for every fixed K once X is sufficiently large. Indeed for d≤L^K the nonexceptional region of [Iwaniec, Theorem 2](https://doi.org/10.1007/BF01405163) gives a gap of order at least (L log L)^(−3/4), and Siegel's real-zero bound gives a gap ≫_K d^(−1/(2K+2)) for the possible exceptional real zero. Both exceed B log L/L for sufficiently large X. Ineffectivity of the second bound is harmless here.

Here are the smoothing and norm details for using that density on the actual sequences. Subdivide the literal prime slots into multiplicative dyads with smooth log collars, and keep the physical gate as a common smooth factor ψ(n/X) on a compact interval bounded away from zero. The dyads outside the gate may be trimmed so their product scales are comparable to X. Collars and the use of Λ/log in the prime slots leave product-sequence errors E with squared mass ≪_D X L^(−D) for any desired D. For a slot collar, sum X/p over all integers in its thin interval (polynomial slot lengths and only log-many dyads); for prime powers, a polynomial lower bound on the slot gives a power saving in the reciprocal power sum. The remaining labels have at most log-power multiplicity, including in these artificial products. This replacement is made inside the primitive transform, not by assuming that artificial powers are units. The hybrid mean bound needed for these errors is
     
    ∑_(d≤Q) ∑_(χ primitive mod d) ∫_(−T)^T |∑_n a_n χ(n)n^(−it)|² dt
       ≪ (X+Q²T) ∑_n |a_n|²
     
for n comparable with X. To see this, convolve the log-atomic measure with an interval of width comparable to 1/T; its Fourier multiplier on this height range is bounded below by a constant times 1/T. In a sliding log window apply the multiplicative large sieve to an ordinary integer interval of length O(X/T), and integrate over windows, each n being retained for a length O(1/T). Apply this with a_n=E(n)/n. Since Q²T=X^.831, it retains the arbitrary log savings.

After separating the bounded smooth slot weights by Fourier inversion in dyadic log coordinates, the prime-slot explicit formula gives kernels bounded by L^C P_i^(β−1)(1+|t−γ|)^(−A), where P_i is the slot scale. Shifts by log powers are harmless in this kernel. The same primitive character is used on every slot because it twists the actual product. Cauchy in each slot, the log-power bound for the local number of zeros, and the power-mean inequality with weights log P_i/log(∏P_i) reduce the squared product bound to a single zero sum with weight X^(2(β−1)) and an integrable common height kernel. Explicitly, normalize that kernel as a measure on zeros; its total mass is log-bounded and the product of its moments of orders w_i, ∑w_i=1, is bounded by its first moment, up to those log powers. Because ∏P_i is comparable with X, this first moment uses the stated X weight. Trivial zeros can be included in the same table at β≤0; shifting the remaining line sufficiently far left and truncating to |γ|≤T on |t|≤T/4 cost a power saving by the smooth kernels. Integrating and applying the hybrid density estimate gives any prescribed log saving for the good primitive characters by choosing B sufficiently large. The zero contribution of zeta in the principal formula uses the corresponding zeta density and zero-free region as in the binary-strip proof; mixed terms containing a principal pole are log-small by ordinary PNT at bounded log-power t and rapid decay of that pole kernel at larger |t|. The full continuous principal term on the right cancels before slot smoothing, and its smoothing mismatch has squared mass ≪_D X L^(−D) in physical coordinates.

To return to additive β use the Mellin-Plancherel argument of [the binary-strip note](fixed-even-prime-semiprime-binary-physical-strips.md#3-return-directly-to-the-physical-additive-angle): the low-height conversion costs X in squared norm, and the region above T/4 is negligible by nonstationary phases since |β|X≤X^.630 while T=X^.631. Reduced numerator orthogonality and the induced Gauss weights cost at most
     
    ∑_(q=dv≤Q) d/φ(q) ≪ L^C.
     
For a principal continuous smoothing mismatch the exact weight is at most ∑_q 1/φ(q)≪L. The original sharp physical gate can be restored by ordinary full additive Parseval once on the disjoint union for the true sequences. Equivalently, for the ideal difference add its exact contact correction of Section 3, with the same gate; its summed squared mass there is bounded by O(X L^C), and with a gate collar the same calculation has arbitrary extra log saving. Thus the good ideal modes on either side, including the right principal mode, have squared integral ≪_A X L^(−A) on the union. On the left keep the principal mode with the bad modes. The retained projections have norms bounded by the full actual norm plus the good-mode errors and the left contact norm, all O(X L^C) in squared norm. This avoids needing to bound the retained bad modes by their count in the good-versus-retained comparison. Already these good interactions contribute o(H) by Cauchy.

## 3. Exact same-target cancellation and the contact correction

For a retained pair of primitive characters χ1,χ2 with conductors d1,d2 (allowing the left principal, but with right bad), put l=[d1,d2] and e0=cond(χ1χ2), which divides l. Before any absolute value sum the numerator phase:
     
    G_q=∑_((a,q)=1) χ1χ2(a)e(−Na/q).
     
If (q,N)=1, the induced Gauss formula gives |G_q|≤√e0. The two outside Gauss factors have product at most √(d1d2); dividing by φ(q)² gives at most L^C l^(3/2)/q². Each primitive β integral is independent of a and, with this fixed width, independent of the inducing modulus q. Its absolute size is O(X L^C) by additive Parseval on the two twisted sequences; only the scalar integral, not separate character rows, is used here. Sum q over multiples of l: the coefficient is ≪L^C/√l. Since a right bad conductor exceeds any prescribed fixed power of L and the bad list has log-power size, the entire coprime contribution of these pairs is o(H).

For the correction take q=p s where p=p1 is the sole possible contact, and let a_s be a reduced numerator a modulo s. On n=pj the CRT phase e(an/q)=e(a_s j/s); in the ideal transform only the p-principal contribution survives and replaces the true p-phase 1 by −1/(p−1). Thus the extra actual left transform is
     
    (p/(p−1)) Û_p(a_s/s+pβ),        U_p(j)=U(pj).
     
For a fixed p, the strips for a_s/s, s≤X^.033, are disjoint after dilating β by p, since their enlarged radius pX^(−.370) is strictly below the spacing bound. The norm squared of U_p is O(X L^C/p); the β change of variable has factor 1/p and there are p−1 reduced lifts in a. Hence the energy of all contact corrections is O(X L^C) after summing reciprocals p. If the right bad conductor contains p, only log-power many distinct primes from the bad list are possible. The right subfamily is an orthogonal subset on every complete reduced numerator fiber; ordinary Cauchy then gains the polynomial factor p^(−1/2).

Otherwise the p-local part of the right character is principal. The exact sum over the p-component of the reduced numerator gives c_p(N)=−1, not p−1, for coprime moduli. After this sum the fixed-p left energy without the lifts is O(X L^C/p²). The fixed-p right coefficient energy (including the outside φ(ps) factor), summed over s,a_s for a single bad primitive of conductor d, is at most
     
    [∑_(d|s) d/((p−1)² φ(s))] · ∫ |R̂_(χ*)(β)|² dβ ≪ X L^C/p².
     
Cauchy gives O(X L^C/p²) for this p, and summing over p≥X^.067 and the log-power bad list saves a fixed power. This pays all left contacts in the coprime theorem.

## 4. What the result leaves

For noncoprime q, Möbius inclusion–exclusion of the extra units gives the general exact bound
     
    |G_q|≤√e0 ∑_(k|(q/e0,N)) k.
     
Indeed each lifted primitive Gauss sum with lift factor k vanishes unless k|N; its absolute size is at most k√e0. After summing q multiples of l this yields total coefficient
     
    ≪ L^C [√(d1d2)/l] · [gcd(l/e0,N)/(l/e0)] / √e0,
     
using gcd((l/e0)v,N)≤gcd(l/e0,N)gcd(v,N) and ∑_v gcd(v,N)/v²≪L^C. This pays large product conductor or a quotient conductor not largely dividing N. Contacts with p|N themselves concern only boundedly many polynomial p and can be paid by the earlier norm bound. There is no general smallness or sign for the remaining bad pairs: with d1=d2=d and conjugate primitive characters, q=d|N and e0=1, the numerator is φ(d), and the combined signed coefficient is χ2(−1)d/φ(d) before the true β pairing. This is a structural residual, not an assertion that an adverse pair actually obstructs every N.

There is a nonuniform corollary without the coprime restriction. Fix any A>0 and a dyad X<N≤2X. Define the primitive bad set once with the upper endpoints (2X)^.100 and (2X)^.631 and use a sufficiently large common multiple of the zero threshold constant B. This contains all exceptional characters for individual N in the dyad and is still log-power sized. For K large depending on B and the error sought, discard a target only when a retained pair has e0≤L^K and (l/e0)/gcd(l/e0,N)≤L^K. Every such target is divisible by a number at least l/L^(2K); for each pair there are at most L^K possibilities for the omitted quotient. Since l contains a bad conductor, l>L^M for every fixed M eventually. Taking M arbitrarily large and counting multiples shows that only O_A(X/log^A X) even targets are discarded. On the other targets Section 4's bound pays all pairs; the power-small p contacts are unchanged. Thus the same strips, including noncoprime denominators, contribute o(H) outside those exceptional targets. This does not remove the exceptional targets uniformly.

The dense complement of all these narrow physical strips is still unestimated. No whole-ledger number is changed.
